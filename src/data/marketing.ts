// Ana sayfa pazarlama içerikleri.
// Tüm sayısal değerler yalnızca örnek arayüz (demo) verisidir.
// Fiyat bilgisi tek kaynaktan (site.ts → PRICING) okunur.

import { PROGRAM_LINKS } from './programs';

export const TRUST_ITEMS = [
  {
    icon: 'download' as const,
    title: 'Ücretsiz deneme',
    text: 'Lisans almadan deneyin.',
  },
  {
    icon: 'shield' as const,
    title: '30 gün iade',
    text: 'İlk yıl alımlarında 30 gün iade garantisi.',
  },
  {
    icon: 'database' as const,
    title: 'Veriniz sizde',
    text: 'Şifreli yerel veritabanı; lisans bitse de veri erişimi.',
  },
  {
    icon: 'chat' as const,
    title: 'Türkçe arayüz',
    text: 'Türkçe arayüz ve destek.',
  },
];

export const PENDING_POINTS = [
  {
    icon: 'panel' as const,
    title: 'Ana ekranda günün planı',
    text: 'Gecikmiş ve bugün beklenen işlemler, program açıldığında ilk sırada listelenir.',
  },
  {
    icon: 'user' as const,
    title: 'Müşteri kartında öncelik',
    text: 'Gecikmiş veya bugünkü işlemi olan müşteride bu kayıtlar, diğer borçların önüne geçer.',
  },
  {
    icon: 'ledger' as const,
    title: 'Hazır listeler',
    text: 'En yüksek bakiye, bakiyesi artanlar, gecikmiş borçlar, uzun süredir tahsilat alınamayanlar, uzun süredir işlem yapılmayanlar ve gelecek tarihliler hazır listelerde.',
  },
];

export const PENDING_LISTS = [
  { icon: 'chart' as const, title: 'En yüksek bakiye', tone: 'default' as const },
  { icon: 'trend' as const, title: 'Bakiyesi artanlar', tone: 'default' as const },
  { icon: 'alert' as const, title: 'Gecikmiş borçlar', tone: 'danger' as const },
  {
    icon: 'clock' as const,
    title: 'Uzun süredir tahsilat alınamayanlar',
    tone: 'default' as const,
  },
  {
    icon: 'user' as const,
    title: 'Uzun süredir işlem yapılmayanlar',
    tone: 'default' as const,
  },
  { icon: 'calendar' as const, title: 'Gelecek tarihliler', tone: 'default' as const },
];

export const COVERAGE_ITEMS = [
  {
    id: 'vadesiz',
    group: 'familiar',
    title: 'Vadesiz',
    text: 'Vade belirtmeden borç kaydı oluşturun.',
  },
  {
    id: 'vadeli',
    group: 'familiar',
    title: 'Vadeli',
    text: 'Belirlediğiniz tarihte ödenecek borçları kaydedin.',
  },
  {
    id: 'taksitli',
    group: 'familiar',
    title: 'Taksitli',
    text: 'Girilen tutara göre otomatik oluşturulan, elle düzenlenebilen taksitler.',
  },
  {
    id: 'tekrarlayan',
    group: 'standout',
    title: 'Tekrarlayan vadeler',
    tag: 'Periyodik borç',
    icon: 'repeat',
    text: 'Aidat, kira gibi tutarı sabit ya da fatura gibi tutarı değişen işlemler için tekrarlayan vadeler kullanın.',
    benefit: 'Unutulan düzenli tahsilatı önler.',
  },
  {
    id: 'dinamik',
    group: 'standout',
    title: 'Dinamik vade',
    tag: 'Sezonluk borç',
    icon: 'calendar',
    text: 'Fındık parası gibi dönemi belli, ancak tarihi netleşmemiş işlemleri, tarihi netleştiğinde girilecek şekilde kaydedin.',
    benefit: 'Tarih belli olmasa da kayıt takipte kalır.',
  },
] as const;

export const PAYMENT_METHODS = [
  {
    id: 'nakit',
    name: 'Nakit',
    tag: 'Kasa',
    icon: 'wallet',
    text: 'Nakit tahsilat/ödemeler',
  },
  {
    id: 'havale',
    name: 'Havale/EFT',
    tag: 'Banka hesabı',
    icon: 'arrow-right',
    text: 'Banka bilgisi ile kayıt ve izleme',
  },
  {
    id: 'pos',
    name: 'POS / kredi kartı',
    tag: 'Banka hesabı',
    icon: 'card',
    text: 'Kartlı tahsilatı ayrı ödeme türü olarak kaydedin',
  },
  {
    id: 'cek',
    name: 'Çek',
    tag: 'Vade + banka',
    icon: 'document',
    text: 'Vade ve banka bilgileriyle ayrıntılı çek kayıtları',
  },
] as const;

export const DIRECT_BENEFITS = [
  {
    icon: 'ledger' as const,
    title: 'Muhasebe bilgisi gerekmez',
    text: 'Veresiye, tahsilat ve vade gibi tanıdık kavramlarla çalışın; muhasebe bilgisi gerekmez.',
  },
  {
    icon: 'windows' as const,
    title: 'Teknik bilgi gerekmez',
    text: 'Kurulumdan günlük kullanıma kadar bilgisayar uzmanı olmanız gerekmez.',
  },
  {
    icon: 'spark' as const,
    title: 'Sezgisel arayüz',
    text: 'Ne yapmak istiyorsanız, ihtiyaç duyduğunuz ekranda anlaşılır biçimde karşınızda.',
  },
  {
    icon: 'panel' as const,
    title: 'Menüye ihtiyaç duymadan',
    text: 'Menü var; ancak günlük işlemleri tamamlamak için menüler arasında dolaşmanız gerekmez. İhtiyaç duyduğunuz işlemi bulunduğunuz ekrandan yapın.',
  },
];

export const COMPARISON = {
  old: {
    label: 'Eski yöntem',
    title: 'Defter, Excel ve dağınık notlar',
    items: [
      'Geciken vadeler gözden kaçar.',
      'Kimin ne kadar borcu olduğu net değildir.',
      'Aynı müşteriye hem alacak hem borç karışır.',
    ],
  },
  modern: {
    label: 'Veresiye Pro',
    title: 'Tek ekranda, yapılacak işe odaklı düzen',
    items: [
      'Bekleyen işlemler açılışta önünüzde hazır.',
      'Gecikmiş tahsilatlar öncelikli listelenir.',
      'Net bakiye, çift yönlü cariyle görünür.',
    ],
  },
};

export type RadarDimension = {
  id: string;
  label: string;
  description: string;
  metric: string;
};

export const RADAR_DIMENSIONS: RadarDimension[] = [
  {
    id: 'yuksek',
    label: 'Yüksek',
    description: 'Bakiyesi, riski ve limit doluluğu en yüksek cariler.',
    metric: '₺18.400',
  },
  {
    id: 'artan',
    label: 'Artan',
    description: 'Dönem içi bakiye, risk ve limit kullanım artışları.',
    metric: '+₺28.500',
  },
  {
    id: 'geciken',
    label: 'Geciken',
    description: 'Vade tarihi geçmiş kayıtlar.',
    metric: '₺16.350',
  },
  {
    id: 'uzayan',
    label: 'Uzayan',
    description:
      'Uzun süredir ödeme alınmayan veya işlem yapılmayan cariler (özellikle vadesiz).',
    metric: '14 cari',
  },
  {
    id: 'gelecek',
    label: 'Gelecek',
    description: 'Gelecek tarihli alacak ve ödemeler.',
    metric: '₺54.000',
  },
];

export type AnalysisFeature = {
  no: string;
  title: string;
  text: string;
  /** true ise özelliğin altında beş boyut listesi gösterilir. */
  dimensions?: boolean;
};

export type AnalysisGroup = {
  id: string;
  title: string;
  features: AnalysisFeature[];
};

export const ANALYSIS_GROUPS: AnalysisGroup[] = [
  {
    id: 'cari',
    title: 'Her müşterinizin veresiye performansına hâkim olun.',
    features: [
      {
        no: '01',
        title: 'Cari ön analiz',
        text: 'İşlem öncesinde carinin mevcut durumunu, bakiye eğilimini ve risk göstergelerini görün.',
      },
      {
        no: '02',
        title: 'Cari detaylı analiz',
        text: 'Müşterinin geçmiş performansını, finansal hareketlerini ve zaman içindeki değişimini inceleyin.',
      },
    ],
  },
  {
    id: 'isletme',
    title: 'Veresiye alacaklarınızın genel yapısını ve risk dağılımını keşfedin.',
    features: [
      {
        no: '03',
        title: 'Beş boyutlu finansal analiz',
        text: 'Yüksek, artan, geciken ve uzayan boyutların dağılımını, gelişimini ve işletmenize etkisini inceleyin. Gelecek finansal durumu öngörün.',
        dimensions: true,
      },
      {
        no: '04',
        title: 'Yoğunlaşma ve risk',
        text: 'Alacakların ilk 10 / %10–20 dilimlerinde nasıl dağıldığını görün.',
      },
    ],
  },
  {
    id: 'degisim',
    title: 'Değişimi görün',
    features: [
      {
        no: '05',
        title: 'Dönemsel değişim',
        text: 'Müşteri ve genel analizlerinizi geçmiş dönemlerle karşılaştırarak finansal gelişimi ve değişimleri takip edin.',
      },
    ],
  },
];

export const SECURITY_CARDS = [
  {
    icon: 'wifi-off' as const,
    title: 'İnternetten bağımsız çalışma',
    text: 'İnternet kesintisi veya yavaşlaması işletmenizin faaliyetini etkilemesin. Veresiye, tahsilat ve benzeri finansal işlemlerinizi ve analizlerinizi sürdürün.',
  },
  {
    icon: 'lock' as const,
    title: 'Şifreli yerel veri güvenliği',
    text: 'Veresiye kayıtlarınız bilgisayarınızdaki şifreli veritabanında saklanır. Finansal verileriniz kendi cihazınızda kalır.',
  },
  {
    icon: 'cloud' as const,
    title: 'Otomatik yedekleme ve veri kurtarma',
    text: 'Belirlediğiniz klasöre veya harici belleğe otomatik yerel yedek alınır; yedekleme sıklığını siz belirlersiniz. Gün sonu yedekleriniz uzak sunucuda saklanır. Bilgisayarınız arızalansa bile yeni cihazınıza verilerinizi geri yükleyebilirsiniz.',
  },
];

export type PartnerProgram = {
  icon: 'user' | 'spark' | 'users';
  /** Kart üstündeki kısa rol etiketi. */
  role: string;
  title: string;
  text: string;
  linkLabel: string;
  /** Bağlantının erişilebilir adı; rol adını içerir. */
  linkAria: string;
  /** Programın kendi tanıtım sayfası. */
  href: string;
};

export const PARTNER_PROGRAMS: PartnerProgram[] = PROGRAM_LINKS.map((program) => ({
  icon: program.icon,
  role: program.role,
  title: program.title,
  text: program.text,
  linkLabel: 'Programı incele',
  linkAria: `${program.role} programı — Programı incele`,
  href: program.href,
}));

export const FAQ_ITEMS = [
  {
    question: 'Akıllı Bekleyen İşlemler Sistemi nasıl çalışır ve işletmeme nasıl rehberlik eder?',
    answer:
      "Veresiye Pro'nun en önemli avantajı işlem geçmişine değil, yapılacak işlemlere odaklanmasıdır. Ana ekranı açtığınızda veya bir müşterinin kartına girdiğinizde, geçmiş satırlar yerine öncelikle gecikmiş ve bugün gerçekleşmesi beklenen işlemler listelenir.",
  },
  {
    question: 'İnternet kesintisinde Veresiye Pro çalışmaya devam eder mi?',
    answer:
      'Evet. Temel kayıt, tahsilat, taksit ve analiz işlemleri internet kesintisinde yerel olarak devam eder; internet yavaşlığı veya kesintisi bu işlemleri durdurmaz. Lisans kontrolü/aktivasyonu, dosya sağlığı kontrolü ve sunucu yedeği internet gerektirir. Program tamamen internetsiz bir cihazda kullanım senaryosu için değil, internet kesintilerine dayanıklılık için tasarlanmıştır.',
  },
  {
    question: 'QR ile iletişim özelliği nasıl çalışır, ekstra SMS ücreti öder miyim?',
    answer:
      'Ek SMS gateway veya paket ücreti yoktur; SMS ve arama kendi operatör tarifenize tabidir. Müşterinizin cari ekranındaki akıllı QR kodu telefonunuzun kamerasıyla okutarak doğrudan telefonunuz üzerinden WhatsApp mesajı gönderebilir, SMS atabilir veya tek dokunuşla arama başlatabilirsiniz.',
  },
  {
    question: 'Aynı kişiye hem veresiye borcu hem de mal alımı kaydedebilir miyim?',
    answer:
      "Evet. Veresiye Pro'da müşteri, tedarikçi veya personel ayrımı olmadan tek bir cari karta hem sizin veresiye alacağınızı hem de kendi borcunuzu girebilirsiniz. Sistem iki hareketi otomatik mahsuplaştırarak net bakiyeyi kuruşu kuruşuna gösterir.",
  },
  {
    question: 'Lisans süresi bittiğinde verilerime ne olur?',
    answer:
      "Veresiye Pro'da verileriniz asla kilitlenmez. Lisans süreniz bitse dahi mevcut verilerinize her zaman erişebilir, yeni kayıtlarınızı girmeye devam edebilir ve verilerinizi dışa aktarabilirsiniz.",
  },
  {
    question: 'Bilgisayarıma bir şey olursa veresiye kayıtlarımı kaybeder miyim?',
    answer:
      'Hayır. Veresiye Pro iki katmanlı güvenlik sağlar. Belirlediğiniz yerel klasöre otomatik yedek alınır; yedekleme sıklığını siz ayarlarsınız. Son günlük yedekleriniz sunucumuzda uçtan uca şifrelenmiş olarak depolanır.',
  },
  {
    question: 'İade nasıl işler?',
    answer:
      'İlk yıl lisans alımlarında 30 gün iade garantisi geçerlidir; yenilemeler iade kapsamı dışındadır. Talebinizi sipariş numaranızla e-posta veya WhatsApp üzerinden iletin. Lisans devre dışı bırakılır, verilerinize erişim ve dışa aktarma sürer. İade, talebin onaylanmasından sonra 14 iş günü içinde yapılır.',
  },
  {
    question: 'Lisans süresi bitince ne olur?',
    answer:
      'Temel finansal ve cari işlemler çalışmaya devam eder; yeni kayıt girebilirsiniz. Verim artırıcı premium özellikler ile otomatik ve sunucu yedeği durur. Verilerinize erişim ve dışa aktarma sürer.',
  },
  {
    question: 'Dinamik vade nedir?',
    answer:
      'Fındık parası gibi dönemi belli, ancak tarihi netleşmemiş işlemleri, tarih netleştiğinde girilecek şekilde kaydetmenizi sağlar. Sezonluk veya tarihi belirsiz tahsilatları kaybetmeden takip etmek için kullanılır.',
  },
  {
    question: 'Konsantrasyon analizi nedir?',
    answer:
      'En yüksek bakiye, en hızlı artan, risk puanı yüksek ve benzeri carilerin ilk 10 / %10–20 dilimlerinde nasıl dağıldığını gösterir. Riskin hangi carilerde yoğunlaştığını görmenizi sağlar.',
  },
  {
    question: 'QR ile gönderdiğim mesajı düzenleyebilir miyim?',
    answer:
      'Ödeme isteme ve ödeme hatırlatma mesajları hazır şablonlar olarak gelir; gönderim anında düzenleyebilirsiniz. Harici SMS gateway veya paket ücreti yoktur; SMS ve arama kendi operatör tarifenize tabidir.',
  },
];
