#!/usr/bin/env node
/**
 * İçerik kapısı (content gate) — dist/ ve src/content/ üzerinde içerik denetimi.
 *
 * Kullanım:  npm run build && npm run content:check
 * Bağımlılık yoktur; yalnızca Node.js çekirdek modülleri kullanılır.
 *
 * Amaç: gerçek müşteri verisi ve hukuki metinler yayına hazır olmadan dağıtımı
 * engellemek. Bu betik bilinçli olarak "reviewed"/"consent" alanları `true`
 * yapılmamış yayın içeriklerini ve yer tutucuları hata olarak bildirir.
 *
 * Hata (exit 1) veren kontroller:
 *  - dist/ yoksa (önce build gerekir)
 *  - dist HTML ve llms.txt içinde yer tutucu / örnek içerik işaretleri
 *  - eski destek e-postası (veresiyepro@gmail.com)
 *  - yayındaki (draft: false) içeriklerde `reviewed: true` eksikliği
 *  - yayındaki referanslarda `consent: true` eksikliği
 *  - llms.txt varlığı, "örnek"/"doldurulmalı" içermemesi, iletişim bilgileri
 *  - robots.txt içinde Sitemap satırı, sitemap-index.xml varlığı
 *  - JSON-LD içinde Review / AggregateRating (gerçek yorum yokken yasak)
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { basename, join, relative, sep } from 'node:path';

const ROOT = process.cwd();
const DIST = join(ROOT, 'dist');
const CONTENT = join(ROOT, 'src', 'content');

const errors = [];
const fail = (file, message) => errors.push(`${file}: ${message}`);

if (!existsSync(DIST)) {
  console.error('dist/ bulunamadı. Önce npm run build çalıştırın.');
  process.exit(1);
}

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });

const relDist = (file) => relative(DIST, file).split(sep).join('/');
const relRoot = (file) => relative(ROOT, file).split(sep).join('/');

const decodeEntities = (value) =>
  value
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ');

/** Latin/Türkçe büyük-küçük harf farkını güvenli biçimde eşitle. */
const lower = (value) => value.toLocaleLowerCase('tr-TR');

// ---------- Yasaklı içerik işaretleri ----------
/** Köşeli parantezli yer tutucular. */
const BRACKET_MARKERS = [
  '[ŞİRKET ÜNVANI]',
  '[TEBLİGAT ADRESİ]',
  '[E-POSTA]',
  '[VERGİ DAİRESİ / VERGİ NO]',
  '[TELEFON]',
  '[ADRES]',
  '[TELEFON NUMARASI]',
];

/** Örnek/şablon içerik ifadeleri. "demo" bilinçli olarak yasaklanmaz:
 *  "demo modu" ve "temsili demo verisi" meşru ürün anlatımıdır. */
const TEXT_MARKERS = [
  'örnek içerik',
  'kurgusal',
  'şablon içerik',
  'placeholder',
  'lorem ipsum',
  'TODO',
  'FIXME',
];

const OLD_EMAIL = 'veresiyepro@gmail.com';

/** HTML'i görünür metne çevir; script/style ve etiketleri ayıkla. */
const toVisibleText = (html) =>
  decodeEntities(
    html
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' '),
  ).replace(/\s+/g, ' ');

/** Bir metin parçasında bulunan işaretleri döndür (tekrarsız). */
const findMarkers = (haystack, markers) => {
  const hay = lower(haystack);
  return markers.filter((marker) => hay.includes(lower(marker)));
};

// ---------- dist/ HTML ve llms.txt taraması ----------
const allDistFiles = walk(DIST);
const htmlFiles = allDistFiles.filter((file) => file.endsWith('.html')).sort();
const llmsPath = join(DIST, 'llms.txt');

for (const file of htmlFiles) {
  const id = relDist(file);
  const raw = readFileSync(file, 'utf8');

  const bracketHits = BRACKET_MARKERS.filter((marker) => raw.includes(marker));
  if (bracketHits.length > 0) {
    fail(id, `yer tutucu alan(lar): ${bracketHits.join(', ')}`);
  }

  if (raw.includes(OLD_EMAIL)) {
    fail(id, `eski destek e-postası kullanılıyor: ${OLD_EMAIL}`);
  }

  const textHits = findMarkers(toVisibleText(raw), TEXT_MARKERS);
  if (textHits.length > 0) {
    fail(id, `örnek/yer tutucu ifade(ler): ${textHits.join(', ')}`);
  }

  if (/"@type"\s*:\s*"Review"/.test(raw)) {
    fail(id, 'JSON-LD içinde Review şeması var; gerçek yorum yokken yayınlanmamalı.');
  }
  if (/"@type"\s*:\s*"AggregateRating"/.test(raw)) {
    fail(id, 'JSON-LD içinde AggregateRating şeması var; gerçek puan verisi yokken yayınlanmamalı.');
  }
}

// ---------- llms.txt ----------
if (!existsSync(llmsPath)) {
  fail('llms.txt', 'dist/llms.txt yok.');
} else {
  const content = readFileSync(llmsPath, 'utf8');
  const normalized = lower(content);

  const bracketHits = BRACKET_MARKERS.filter((marker) => content.includes(marker));
  if (bracketHits.length > 0) {
    fail('llms.txt', `yer tutucu alan(lar): ${bracketHits.join(', ')}`);
  }
  const textHits = findMarkers(content, TEXT_MARKERS);
  if (textHits.length > 0) {
    fail('llms.txt', `örnek/yer tutucu ifade(ler): ${textHits.join(', ')}`);
  }
  if (content.includes(OLD_EMAIL)) {
    fail('llms.txt', `eski destek e-postası kullanılıyor: ${OLD_EMAIL}`);
  }

  // Genel "örnek" kelimesi yasak değildir: meşru yardım metinlerinde
  // "örnek şema", "örnek veri" gibi ifadeler geçebilir. Yalnızca yukarıdaki
  // özel işaretler (ör. "örnek içerik") hata sayılır.
  if (normalized.includes('doldurulmalı')) {
    fail('llms.txt', '"doldurulmalı" ifadesini içermemeli.');
  }

  if (!content.includes('destek@veresiyepro.com.tr')) {
    fail('llms.txt', 'gerçek destek e-postası (destek@veresiyepro.com.tr) yok.');
  }
  const digits = content.replace(/\D/g, '');
  if (!digits.includes('5530880037')) {
    fail('llms.txt', 'telefon/WhatsApp numarası (0553 088 00 37) yok.');
  }
}

// ---------- robots.txt / sitemap ----------
const robotsPath = join(DIST, 'robots.txt');
if (!existsSync(robotsPath)) {
  fail('robots.txt', 'dist/robots.txt yok.');
} else if (!/^\s*Sitemap:/im.test(readFileSync(robotsPath, 'utf8'))) {
  fail('robots.txt', 'Sitemap: satırı yok.');
}

if (!existsSync(join(DIST, 'sitemap-index.xml'))) {
  fail('sitemap', 'dist/sitemap-index.xml yok.');
}

// ---------- src/content frontmatter ----------
/** Basit YAML frontmatter ayrıştırıcı (bağımlılık yok).
 *  Yalnızca üst düzey `anahtar: değer` çiftlerini okur; listeleri yok sayar.
 *  Tırnaklı/tırnaksız değerleri ve satır içi yorumları destekler. */
const parseFrontmatter = (source) => {
  const text = source.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  const match = text.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
  if (!match) return null;

  const data = {};
  for (const line of match[1].split('\n')) {
    const pair = line.match(/^([A-Za-z0-9_-]+)\s*:\s*(.*)$/);
    if (!pair) continue;

    let value = pair[2].trim();
    // Tırnak içinde olmayan değerlerde satır içi yorumu kırp.
    if (!/^['"]/.test(value)) value = value.replace(/\s+#.*$/, '').trim();
    if (
      (value.startsWith("'") && value.endsWith("'")) ||
      (value.startsWith('"') && value.endsWith('"'))
    ) {
      value = value.slice(1, -1);
    }
    data[pair[1]] = value;
  }
  return data;
};

const isTrue = (data, key) => data?.[key] === 'true';

const contentFiles = walk(CONTENT)
  .filter((file) => file.endsWith('.md'))
  // `_` önekli dosyalar (ör. blog/_ornek-haber.md) Astro loader tarafından
  // yüklenmez; bunlar bilinçli olarak yayın dışı örneklerdir.
  .filter((file) => !basename(file).startsWith('_'))
  .sort();

for (const file of contentFiles) {
  const id = relRoot(file);
  const data = parseFrontmatter(readFileSync(file, 'utf8'));

  if (!data) {
    fail(id, 'frontmatter bulunamadı (--- ile başlamalı).');
    continue;
  }

  // Yayın dışı (taslak) içerik kapıdan muaf tutulur.
  if (isTrue(data, 'draft')) continue;

  if (!isTrue(data, 'reviewed')) {
    fail(id, 'yayındaki içerik için `reviewed: true` gerekli (gerçek ürün davranışı doğrulanmadı).');
  }

  const collection = relative(CONTENT, file).split(sep)[0];
  if (collection === 'testimonials' && !isTrue(data, 'consent')) {
    fail(id, 'yayındaki referans için `consent: true` gerekli (müşteri izni yok).');
  }
}

// ---------- Rapor ----------
console.log('');
console.log('İçerik kapısı — dist/ ve src/content/');
console.log('────────────────────────────────────────');
console.log(`Taranan HTML dosyası: ${htmlFiles.length}`);
console.log(`Taranan içerik dosyası: ${contentFiles.length}`);
console.log(`Hata: ${errors.length}`);

if (errors.length > 0) {
  console.log('\nHatalar:');
  errors.forEach((message) => console.log(`  ✗ ${message}`));
  console.log('');
  console.log('İçerik kapısı başarısız: yayından önce yukarıdaki içerikler düzeltilmeli.');
  console.log('(Yayına hazır olmayan içerikler `draft: true` olarak bırakılmalı.)');
  console.log('');
  process.exit(1);
}

console.log('\n✓ Tüm içerik kontrolleri geçti.\n');
