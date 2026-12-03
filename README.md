# Veresiye Pro — Resmî Tanıtım Sitesi

[veresiyepro.com.tr](https://veresiyepro.com.tr) alan adının kaynak kodudur. Windows için geliştirilen **Veresiye Pro** veresiye programının tanıtım sitesi; Astro ile üretilen, tamamen statik (SSG) bir sitedir.

> İşlem geçmişine değil, yapılacak işlemlere odaklanan Windows veresiye programı. Akıllı bekleyen işlemler, QR iletişim ve 5 boyutlu finansal radar ile veresiye yönetiminize rehberlik eder.

## Teknolojiler

- [Astro](https://astro.build) 7.x — statik site üretimi (SSG)
- TypeScript (strict)
- `@astrojs/sitemap` — otomatik site haritası
- Bağımlılıklar bilinçli olarak minimum tutulur; React/Vue/Tailwind kullanılmaz.

## Gereksinimler

- **Node.js >= 22.23.4** (önerilen: Node 24 LTS)
- npm

> Windows PowerShell'de script execution policy nedeniyle npm komutlarını `cmd /c "npm ..."` biçiminde çalıştırmanız gerekebilir.

## Yerel geliştirme

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # dist/ altına statik çıktı üretir
npm run preview    # dist/ çıktısını önizler
npm run check      # astro check — TypeScript/Astro doğrulaması
npm run audit      # dist/ üzerinde SEO/metadata/JSON-LD/bağlantı denetimi (build sonrası)
npm run content:check # dist/ ve src/content üzerinde içerik kapısı denetimi (build sonrası)
```

## Proje yapısı

```
.
├── public/                    # Statik varlıklar (favicon, logo, görseller, robots.txt)
│   └── images/
│       ├── general/           # Logo ve genel görseller
│       └── testimonials/      # Referans görselleri (henüz boş)
├── src/
│   ├── components/
│   │   ├── content/           # ReleaseCard, HelpSidebar, TestimonialCard, PostCard
│   │   ├── seo/               # SEO, StructuredData (JSON-LD)
│   │   ├── site/              # Header, Footer, Logo, SiteBrand
│   │   └── ui/                # Button, Badge, PageHero, Toc, Prose, vb.
│   ├── content/               # Markdown içerik koleksiyonları
│   │   ├── releases/          # Sürüm notları
│   │   ├── help/              # Yardım makaleleri (şu an boş)
│   │   ├── legal/             # Yasal belgeler
│   │   ├── testimonials/      # Referanslar
│   │   └── blog/              # Blog yazıları (başlangıçta boş)
│   ├── content.config.ts      # Koleksiyon şemaları (Zod)
│   ├── data/site.ts           # Site metadata, bağlantılar, fiyatlar, menüler
│   ├── layouts/BaseLayout.astro
│   ├── pages/                 # Sayfa rotaları
│   ├── styles/global.css      # Tasarım token'ları + global stiller
│   └── utils/format.ts        # Tarih biçimlendirme, kategori etiketleri, sıralama
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## İçerik düzenleme

Tüm içerik `src/content/` altındaki Markdown dosyalarındadır. Dosyaları GitHub arayüzünden de düzenleyebilirsiniz.

**Dosya adı = URL adresi (slug).** Ayrı bir `slug` alanı yoktur; dosya adı kebab-case ve Türkçe karaktersiz olmalıdır. Örnek: `src/content/releases/1-5-0.md` → `/surum-notlari/1-5-0/`. Dosya adını değiştirmek URL'yi değiştirir; yayınlanmış bir dosyayı yeniden adlandırırsanız eski adres için sunucuda 301 yönlendirmesi tanımlayın.

Ortak isteğe bağlı SEO alanları (koleksiyona göre değişir): `description` (kısa meta açıklaması, hedef 120–160 karakter), `updated` (gerçek güncelleme tarihi), `image`/`imageAlt`, `canonicalURL`, `noindex`. `noindex: true` sayfada canonical üretilmez; sayfanın sitemap dışında kalması için `astro.config.mjs` içindeki `sitemap.filter` listesine yolun eklenmesi gerekir — `npm run audit`, noindex bir URL'i sitemap'te görürse hata verir.

### Sürüm notu ekleme

`src/content/releases/1-5-0.md`:

```markdown
---
title: 'Sürüm 1.5.0: ...'
version: '1.5.0'
date: 2026-11-20
summary: 'En fazla 280 karakterlik özet.'
highlights:
  - 'Öne çıkan yenilik'
draft: false
---

Markdown gövde...
```

Sürümler tarihe göre otomatik sıralanır; en yeni sürüm sürüm notları sayfasında tam olarak gösterilir. Gelecek tarihli sürümler, tarih gelene kadar taslak gibi davranır ve siteye/sitemap'e dahil edilmez.

### Yardım makalesi ekleme

`src/content/help/` altına Markdown ekleyin. Yardım Merkezi hub’ı açıktır; şu an yayında makale yoktur. Makaleler gerçek ürün davranışıyla doğrulanıp `reviewed: true` yapıldıktan sonra aşama aşama eklenir; örnek/kurgusal içerik yayınlanmaz. Kategori şunlardan biri olmalı:

`baslangic`, `cari-islemleri`, `veresiye-takibi`, `tahsilat-odeme`, `analiz-raporlar`, `yedekleme-guvenlik`

### Yasal belge ekleme

`src/content/legal/` altına ekleyin. Yeni belgelerde şirket ünvanı, adres, vergi bilgileri, telefon ve e-posta alanlarını gerçek bilgilerle doldurun. Mevcut 5 yasal metnin künyesi doldurulmuş ve hukuki incelemesi tamamlanmıştır; yeni metinlerde aynı süreç uygulanmalıdır.

### Görsel ekleme

- Genel görseller: `public/images/general/`
- Markdown içinde: `![Açıklayıcı alt metin](/images/general/dosya-adi.svg)`

Görseller mutlaka anlamlı `alt` metniyle birlikte kullanılmalıdır.

**Görsel politikası**

| Konu | Kural |
| --- | --- |
| Format | Vektörler için SVG; fotoğraf/ekran görüntüsü için WebP (gerekirse AVIF), zorunlu değilse PNG kullanılmaz |
| Paylaşım görseli | Varsayılan `public/images/general/og-default.png`, **1200×630** |
| Logo | `logo.svg` birincil; `logo.png` **512×512** (JSON-LD ve yedek kullanım) |
| Boyutlar | Her `<img>` etiketinde gerçek `width`/`height` verilmeli (CLS önlemi) |
| Lazy loading | İlk ekran dışındaki tüm görsellerde `loading="lazy"`; LCP görselinde asla lazy yok |
| Dosya adı | Kebab-case, Türkçe karaktersiz, konuyla ilişkili: `cari-hesap-ekrani.webp` |
| Boyut sınırı | Tek görsel için hedef ≤ 150 KB (SVG hariç); 1600 px'ten geniş raster yüklenmez |
| Decorative | Süsleme amaçlı görsellerde `alt=""` veya `aria-hidden="true"` |

Markdown içinde boyut vermek için HTML kullanın:

```html
<img src="/images/general/ornek-ekran.svg" alt="Ürün ekranı" width="720" height="420" loading="lazy">
```

Sürüm notu görseli eklerseniz frontmatter'da `image`, `imageAlt` ile birlikte `imageWidth` ve `imageHeight` alanlarını da verin (varsayılan 1200×675).

## Blog bölümü

Blog **başlangıçta kapalıdır**. Menüde Blog bağlantısı görünmez ve `/blog/` rotası hiç üretilmez.

Hazır örnek yazı `src/content/blog/_ornek-haber.md` dosyasındadır. Blog koleksiyonu, dosya adı `_` ile başlayan Markdown dosyalarını yüklemeyecek şekilde yapılandırılmıştır (`src/content.config.ts` içindeki `glob` deseni). Blog'u etkinleştirmek için dosyayı yeniden adlandırın:

```
src/content/blog/_ornek-haber.md  →  src/content/blog/ornek-haber.md
```

Bir yazı yayında olduğu sürece Blog menüde görünür ve `/blog/` indeksi oluşur. Tüm yazılar `draft: true` ise blog yine kapalı kalır. Gelecek tarihli yazılar da tarih gelene kadar yayınlanmaz; yalnızca gelecek tarihli yazı varsa blog kapalı kalır.

## Yayından önce değiştirilmesi gerekenler

| Konu | Dosya | Not |
| --- | --- | --- |
| Destek e-postası | `src/data/site.ts` (`LINKS.contactEmail`) | `destek@veresiyepro.com.tr` |
| Telefon / WhatsApp | `src/data/site.ts` (`LINKS.phoneDisplay`, `LINKS.whatsapp`) | `0553 088 00 37` / `+90 553 088 00 37` |
| Yasal şirket bilgileri | `src/content/legal/*.md` | Dolduruldu: Huma Bilişim - Dursun Sarıahmet, Kurtşeyh Mah. Demirciler Cad. No: 9, Devrekani / Kastamonu, Devrekani Vergi Dairesi — 7470163370, 0553 088 00 37 |
| Yasal metinlerin hukuki kontrolü | `src/content/legal/*.md` | Tamamlandı (1 Aralık 2026); 5 yasal metin `reviewed: true` |
| Referanslar | `src/content/testimonials/*.md` | Kurgusal örnekler `draft: true`; yayında gösterilmez. Gerçek ve izinli yorumlar `reviewed: true` + `consent: true` ile yayınlanır |
| Sürüm notları | `src/content/releases/*.md` | `reviewed: true`; gerçek sürüm geçmişiyle doğrulandı |
| Yardım Merkezi | `src/content/help/*.md` | Hub açık; şu an 0 makale. Yeni makaleler gerçek içerikle ve `reviewed: true` ile eklenecek |
| Görseller | `public/images/general/` | Gerçek ekran görüntüleri henüz yok |

> **Örnek içerik uyarısı:** Kurgusal referanslar `draft: true` olarak tutulur ve yayında gösterilmez. Sürüm notları gerçek ürün davranışıyla doğrulanmıştır. Yardım makaleleri gerçek ürün davranışıyla doğrulanıp `reviewed: true` yapılmadan yayınlanmaz. Gerçek yorum ve puan verisi olmadığı sürece sitede `Review` veya `AggregateRating` yapılandırılmış verisi **yayınlanmaz**.

## İçerik kapısı

Yayına alınacak içeriğin gerçek ve doğrulanmış olmasını zorunlu kılan `npm run content:check` betiği (`scripts/content-check.mjs`) build sonrası `dist/` ve `src/content/` üzerinde çalışır:

- Yayındaki (`draft: false`) her içerik kaydında `reviewed: true` bulunmalıdır; gerçek ürün davranışı doğrulanmadan yayına alınmamalıdır.
- Yayındaki her referansta `consent: true` bulunmalıdır (müşterinin açık izni).
- `dist/` HTML ve `llms.txt` içinde `[ŞİRKET ÜNVANI]` gibi yer tutucular, "örnek içerik"/"kurgusal"/"placeholder"/"TODO" gibi işaretler ve eski destek e-postası aranır; bulunursa betik sıfırdan farklı kodla çıkar.
- `llms.txt`, `robots.txt` (Sitemap satırı) ve `sitemap-index.xml` varlığı doğrulanır.
- Gerçek yorum ve puan verisi olmadığı sürece JSON-LD içinde `Review` veya `AggregateRating` bulunamaz.

Yayına hazır olmayan veya örnek içerikler, gözden geçirilip `reviewed: true` yapılana (referanslarda ayrıca `consent: true`) kadar **`draft: true` olarak bırakılmalıdır**. Dağıtım için GitHub Actions Variables bölümünde ayrıca `CONTENT_APPROVED=true` tanımlanmalıdır; bu değişken olmadan deploy işi çalışmaz.

## SEO, GEO ve Performans

Site, arama motorları ve yapay zekâ arama sistemleri için statik HTML üzerinden okunabilir olacak şekilde üretilir:

- Her sayfada benzersiz `title`, meta description, canonical, Open Graph ve Twitter Card metaverileri bulunur.
- JSON-LD: `Organization`, `WebSite`, `SoftwareApplication`, `BreadcrumbList`, `Article` (sürüm notu), `TechArticle` (yardım), `BlogPosting` (blog), `WebPage` (yasal ve hakkımızda) ve yalnızca görünür SSS bulunan ana sayfada `FAQPage`. `Review`/`AggregateRating` kullanılmaz.
- Görünür breadcrumb'lar ile `BreadcrumbList` JSON-LD aynı hiyerarşiyi paylaşır; `/hakkimizda/` sayfası ürün yaklaşımını ve veri sahipliğini açıklar.
- `sitemap-index.xml` build sırasında otomatik üretilir; `robots.txt` arama motorları ve AI botları için bilinçli erişim politikası içerir.
- `public/llms.txt` ürünün kamuya açık, makine tarafından okunabilir özetini sunar. Bu bir sıralama garantisi değildir.
- Görsellerde anlamlı `alt`, mümkün olduğunda WebP/AVIF/SVG ve boyut bilgisi; ilk ekran dışındaki görsellerde `loading="lazy"` kullanılır.
- Fontlar kendi sunucumuzdan gelir; harici font/CDN isteği yapılmaz, `font-display: swap` kullanılır.
- JavaScript minimumda tutulur; etkileşimsiz sayfalar statik HTML olarak sunulur.

Kabul hedefleri (Lighthouse, mobil ve masaüstü): Performance ≥ 95, SEO = 100, Accessibility = 100, Best Practices = 100. Core Web Vitals hedefleri: LCP ≤ 2,5 sn, INP ≤ 200 ms, CLS ≤ 0,1. Bu hedefler ölçümle doğrulanır; ölçülmemiş sonuç başarı sayılmaz.

`npm run build` sonrasında `npm run audit` ile üretilen HTML'de metadata, başlık hiyerarşisi, canonical, iç bağlantı, görsel, JSON-LD ve sitemap kontrolleri yapılır. Denetim hata bulursa sıfırdan farklı kodla çıkar; CI (`deploy.yml`) build adımından sonra bu komutu çalıştırır.

### Denetlenen başlıca kurallar

- `<html lang="tr-TR">`; benzersiz `title` ve (indekslenebilir sayfalarda) benzersiz meta description.
- Canonical zorunlu; 404 ve `noindex` sayfalarda canonical üretilmez.
- Her sayfada tek `h1`, başlık seviyesi atlaması yok, yinelenen `id` yok.
- Kırık iç bağlantı ve `#çapa` hedefi yok.
- Görsellerde `alt` + `width`/`height`.
- JSON-LD parse edilebilir; sayfa türüne göre beklenen tipler mevcut; `Review`/`AggregateRating` yasak.
- `sitemap-index.xml`, `robots.txt` (sitemap satırı) ve `llms.txt` mevcut; sitemap'te noindex URL yok.
- İndekslenebilir sayfalarda description ≤ 160 karakter; `og:image` zorunlu.

Sunucu tarafındaki HTTPS, WWW/non-WWW yönlendirmesi, gerçek 404 durum kodu, sıkıştırma (Brotli/Gzip), `Cache-Control` ve güvenlik başlıkları (CSP, `X-Content-Type-Options`, `Referrer-Policy`) bu depodaki statik dosyaların dışında yapılandırılır; ayrıntılar yerel proje dokümantasyonundadır. Bu maddeler depo içi denetimle PASS sayılmaz.

## Dağıtım

GitHub Actions iki aşamalı çalışır:

1. **Build** — her `push` ve `pull_request` üzerinde `npm ci`, `npm run check`, `npm run build`, `npm run audit` ve `npm run content:check` çalışır; `dist/` artifact olarak yüklenir. SEO denetimi veya içerik kapısı başarısızsa artifact yüklenmez.
2. **Deploy** — yalnızca `main` dalına `push` olduğunda **ve** `DEPLOY_ENABLED` ile `CONTENT_APPROVED` değişkenlerinin ikisi de `true` ise SFTP ile yayınlanır.

Dağıtım varsayılan olarak **kapalıdır** (build-only). Etkinleştirmek için:

- Repository → Settings → Secrets and variables → Actions → Variables bölümünde `DEPLOY_ENABLED=true` ve `CONTENT_APPROVED=true` tanımlayın.
- Aşağıdaki secret'ları ekleyin.

### Dağıtım secret'ları

| Secret | Zorunlu | Açıklama |
| --- | --- | --- |
| `SFTP_HOST` | Evet | Sunucu adresi |
| `SFTP_PORT` | Hayır | Varsayılan `22` |
| `SFTP_USER` | Evet | SFTP kullanıcısı |
| `SFTP_PASSWORD` | Birini seçin | Parola ile kimlik doğrulama |
| `SFTP_SSH_KEY` | Birini seçin | Özel anahtar (parolasız) |
| `SFTP_REMOTE_DIR` | Evet | Hedef dizin (örn. `/var/www/site/`) |
| `SFTP_KNOWN_HOSTS` | Evet | Sunucunun `known_hosts` satırı; host doğrulaması için zorunlu |

Notlar:

- `SFTP_PASSWORD` ve `SFTP_SSH_KEY`'den en az biri tanımlanmalıdır. **Üretimde SSH anahtarı önerilir**; anahtar varsa parola kullanılmaz. Parola modu `sshpass -e` ile desteklenir ve parola komut satırına yazılmaz.
- Deploy işi yalnızca `push` ile çalışır; **fork PR'ları secret alamaz** ve deploy tetiklemez.
- `StrictHostKeyChecking=yes` kullanılır; `SFTP_KNOWN_HOSTS` olmadan bağlantı kurulmaz. Port 22 dışındaysa `known_hosts` satırı `[host]:port` biçiminde olmalıdır.
- `mirror --delete` kullanıldığı için `SFTP_REMOTE_DIR` yalnızca siteye ait dosyaların bulunduğu dizin olmalıdır.
- Secret değerleri hiçbir zaman log'a yazılmaz.

## Güvenlik

- Depoya **asla** gizli anahtar, parola, sunucu IP'si veya gerçek kişisel veri eklemeyin.
- `.env` dosyaları `.gitignore` ile dışlanır; yalnızca `.env.example` takip edilir ve yalnızca placeholder değer içerir.
- Güvenlik açığı bildirimi için [SECURITY.md](./SECURITY.md) dosyasına bakın.

## Notlar

- Referanslar bölümündeki isim, işletme ve yorumlar **kurgusal örneklerdir**; gerçek kişi ve işletmelerle ilişkisi yoktur.
- Tasarım token'ları `src/styles/global.css` içindeki CSS değişkenlerindedir (`--color-primary`, `--radius-*`, `--space-*`, `--text-*` vb.). Görsel katman bu değişkenler üzerinden değiştirilmelidir.
- Ayrıntılı teknik ve operasyon dokümantasyonu bu depo dışında tutulur.
