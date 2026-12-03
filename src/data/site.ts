// Merkezi site metadata ve sabitleri.
// Destek e-postası 1 Aralık 2026 itibarıyla destek@veresiyepro.com.tr olarak ayarlandı.

export const SITE = {
  name: 'Veresiye Pro',
  title: 'Veresiye Programı — Veresiye Pro | Windows Veresiye Takip',
  description:
    'Windows için akıllı veresiye programı: bekleyen işlemler, taksitli takip, QR iletişim ve finansal radar. İnternet kesintilerinde temel işlemler sürer.',
  url: 'https://veresiyepro.com.tr',
  locale: 'tr_TR',
  defaultImage: '/images/general/og-default.png',
  defaultImageAlt: 'Veresiye Pro — Windows için akıllı veresiye programı tanıtım görseli',
  defaultImageWidth: 1200,
  defaultImageHeight: 630,
  platformSummary: 'Windows 10/11 x64 uyumlu veresiye ve cari takip programı',
} as const;

export const LINKS = {
  download: 'https://veresiyepro.com.tr/indir/VeresiyePro-setup.exe',
  downloadPage: '/indir/',
  panelSignup: 'https://panel.veresiyepro.com.tr/#/giris?mode=kayit',
  panelLogin: 'https://panel.veresiyepro.com.tr/#/giris',
  contactEmail: 'destek@veresiyepro.com.tr',
  phoneDisplay: '0553 088 00 37',
  phoneHref: 'tel:+905530880037',
  whatsapp: 'https://wa.me/905530880037',
} as const;

export const CONTACT = {
  addressLine1: 'Kurtşeyh Mah. Demirciler Cad. No: 9',
  addressLine2: 'Devrekani / Kastamonu',
  addressFull: 'Kurtşeyh Mah. Demirciler Cad. No: 9, Devrekani / Kastamonu',
} as const;

export const PRICING = {
  firstYear: '5.000₺',
  renewal: '3.000₺',
  renewalBase: '5.000₺',
  discountPercent: 40,
  refundDays: 30,
  refundLabel: '30 gün iade garantisi',
  note: 'Tek lisansla tüm premium avantajlar. Yenilemelerinizde %40 indirim uygulanır.',
} as const;

export type NavLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type NavGroup = {
  title: string;
  links: NavLink[];
};

/** Header birincil navigasyon. Blog bağlantısı yalnızca yazı varsa Fiyatlar'dan önce eklenir. */
export const HEADER_NAV: NavLink[] = [
  { label: 'Özellikler', href: '/#ozellikler' },
  { label: 'Belgeler', href: '/belgeler/' },
  { label: 'Referanslar', href: '/referanslar/' },
  { label: 'Fiyatlar', href: '/#premium' },
];

export const FOOTER_GROUPS: NavGroup[] = [
  {
    title: 'Ürün',
    links: [
      { label: 'Özellikler', href: '/#ozellikler' },
      { label: 'Premium Lisans', href: '/#premium' },
      { label: 'Windows için İndir', href: LINKS.downloadPage },
      { label: 'Panel Girişi', href: LINKS.panelLogin, external: true },
      { label: 'Sürüm Notları', href: '/surum-notlari/' },
      { label: 'Hakkımızda', href: '/hakkimizda/' },
    ],
  },
  {
    title: 'Kaynaklar',
    links: [
      { label: 'Yardım Merkezi', href: '/yardim/' },
      { label: 'Belgeler', href: '/belgeler/' },
      { label: 'Referanslar', href: '/referanslar/' },
      { label: 'İş Ortaklığı', href: '/is-ortakligi/' },
      { label: 'Referans Elçisi', href: '/referans-elcisi/' },
      { label: 'Sıkça Sorulan Sorular', href: '/#sss' },
      { label: 'İletişim', href: '/iletisim/' },
    ],
  },
  {
    title: 'Yasal',
    links: [
      { label: 'KVKK Aydınlatma Metni', href: '/yasal/kvkk-aydinlatma-metni/' },
      { label: 'Gizlilik Politikası', href: '/yasal/gizlilik-politikasi/' },
      { label: 'Çerez Politikası', href: '/yasal/cerez-politikasi/' },
      { label: 'Kullanım Koşulları', href: '/yasal/kullanim-kosullari/' },
      { label: 'Fikri Mülkiyet Hakları', href: '/yasal/fikri-mulkiyet-haklari/' },
    ],
  },
];
