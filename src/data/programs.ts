// İş ortaklığı programlarının içerikleri.
// Başvurular telefon, WhatsApp, e-posta veya adres ziyareti üzerinden alınır.
// Program koşulları görüşmede paylaşılır.

export type ProgramHighlight = {
  label: string;
  text: string;
};

export type ProgramStep = {
  title: string;
  text: string;
};

export type ProgramBenefit = {
  title: string;
  text: string;
};

export type ProgramFaq = {
  question: string;
  answer: string;
};

export type Program = {
  slug: string;
  role: string;
  shortTitle: string;
  /** Ana sayfa ve hub kartlarındaki kısa özet. */
  summary: string;
  icon: 'user' | 'spark' | 'users';
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heroTitle: string;
  heroDescription: string;
  heroMeta: string;
  intro: {
    title: string;
    paragraphs: string[];
    highlights: ProgramHighlight[];
  };
  steps: ProgramStep[];
  benefits: ProgramBenefit[];
  audience: {
    title: string;
    intro: string;
    items: string[];
    note: string;
  };
  terms: {
    title: string;
    items: string[];
  };
  faqs: ProgramFaq[];
  closing: {
    title: string;
    text: string;
  };
  contactSubject: string;
  whatsappMessage: string;
};

export const PROGRAMS: Program[] = [
  {
    slug: 'freelancer',
    role: 'Freelancer',
    shortTitle: 'Getir, kazan',
    summary:
      'Serbest satış temsilcimiz olun. Satışa dönüşen müşterilerden hak ediş kazanın.',
    icon: 'user',
    metaTitle: 'Freelancer Satış Temsilciliği — Veresiye Pro',
    metaDescription:
      "Freelancer satış temsilciliği: Veresiye Pro'yu işletmelere tanıtın, doğrulanan satışlardan hak ediş kazanın. Başvuru için bize ulaşın.",
    eyebrow: 'Freelancer programı',
    heroTitle: 'Freelancer satış temsilciliği',
    heroDescription:
      "Çevrenizdeki işletmelere Veresiye Pro'yu tanıtın; doğrulanan satışlardan hak ediş kazanın.",
    heroMeta: 'Telefon, WhatsApp, e-posta veya adres ziyareti ile başvurabilirsiniz.',
    intro: {
      title: 'Kendi düzeninizi kurun, çevrenizi kazanca dönüştürün',
      paragraphs: [
        "Veresiye Pro'yu çevrenizdeki esnafa ve işletmelere tanıtarak ek gelir oluşturabilirsiniz. Serbest satış temsilciliği, bir mağazaya bağlı kalmadan kendi çalışma düzeninizi kurduğunuz bir iş ortaklığı modelidir.",
        'Uygun gördüğünüz işletmelerle görüşür, günlük işlerinde işlerine yarayacak çözümü anlatır ve satış sürecini bize iletirsiniz. Veresiye Pro kullanıcısı olmanız gerekmez.',
      ],
      highlights: [
        {
          label: 'Kendi temponuz',
          text: 'Çalışma saatlerinizi ve hedef bölgenizi siz belirleyin.',
        },
        {
          label: 'Kod bazlı takip',
          text: 'Size özel temsilci bilgisiyle satış ilişkisi doğrulanır.',
        },
        {
          label: 'Satışa bağlı kazanç',
          text: 'Yalnızca tamamlanan ve geçerliliğini koruyan satışlar hak edişe dönüşür.',
        },
      ],
    },
    steps: [
      {
        title: 'Bize ulaşın',
        text: 'Telefon, WhatsApp, e-posta veya adres ziyareti ile freelancer programına başvurmak istediğinizi belirtin.',
      },
      {
        title: 'Çalışma şeklinizi konuşalım',
        text: 'Hedef bölgenizi, çevrenizi ve program koşullarını birlikte netleştirelim.',
      },
      {
        title: 'Temsilci bilginiz tanımlansın',
        text: 'Size özel bir temsilci adı veya kodu tanımlanır. Görüşmelerin bu bilgiyle ilişkilendirilmesi sağlanır.',
      },
      {
        title: 'Tanıtın ve süreci bildirin',
        text: "İşletmelere Veresiye Pro'yu tanıtın; ilgilenen müşterileri ve satış sürecini bize iletin.",
      },
      {
        title: 'Satış doğrulanınca hak ediş',
        text: 'Satış tamamlandığında ve iade veya iptal olmadan geçerliliğini koruduğunda, program koşullarına göre hak ediş oluşur.',
      },
    ],
    benefits: [
      {
        title: 'Kendi çalışma düzeninizi oluşturun',
        text: 'Tam zamanlı bir düzene bağlı kalmadan, kendi zamanınızı ve temponuzu belirleyin.',
      },
      {
        title: 'Çevrenizi kazanca dönüştürün',
        text: 'Esnaf ve işletme ilişkilerinizi, ihtiyaç duydukları bir çözümle buluşturun.',
      },
      {
        title: 'Satış yaptıkça kazanın',
        text: 'Kazancınız, aracılığınızla tamamlanan ve doğrulanan satışlar üzerinden oluşur.',
      },
      {
        title: 'Anlaşılır bir ürünü tanıtın',
        text: 'Veresiye, tahsilat ve cari takibi gibi günlük işlere odaklanan bir Windows programı.',
      },
    ],
    audience: {
      title: 'Kimler başvurabilir?',
      intro:
        "Veresiye Pro'yu çevresine tanıtabilecek ve işletmelerle iletişim kurabilecek herkes başvurabilir.",
      items: [
        'Esnaf ve işletmelerle iletişimi olanlar',
        'Kendi müşteri çevresine ve iş bağlantılarına sahip olanlar',
        'Sahada işletme ziyareti yapabilecek kişiler',
        'Satış ve pazarlama alanında deneyimi olanlar',
        'Ek gelir için serbest çalışma fırsatı arayanlar',
      ],
      note:
        "Veresiye Pro kullanıcısı olmak veya belirli bir bölgede yaşamak gerekmez. Başvurular, program koşullarına uygunluk açısından görüşmede değerlendirilir.",
    },
    terms: {
      title: 'Hak ediş ve program koşulları',
      items: [
        'Hak ediş; satın alma tamamlandığında, satışın sizin yönlendirmenizle gerçekleştiği doğrulandığında ve satış iade veya iptal edilmediğinde oluşur.',
        'Sadece müşteri yönlendirmek veya ürün tanıtımı yapmak tek başına hak ediş doğurmaz.',
        'Hak ediş oranı, ödeme takvimi ve diğer koşullar başvuru görüşmesinde paylaşılır.',
      ],
    },
    faqs: [
      {
        question: 'Freelancer programı nedir?',
        answer:
          "Veresiye Pro'nun potansiyel müşterilere tanıtılmasını ve yeni satışlar elde edilmesini sağlayan serbest çalışma modelidir. Temsilciler kendi çevrelerini ve satış çalışmalarını kullanır.",
      },
      {
        question: 'Başvuruyu nasıl iletebilirim?',
        answer:
          'Telefon, WhatsApp, e-posta veya adres ziyareti ile bize ulaşabilirsiniz. Hangi programa başvurduğunuzu belirtmeniz süreci hızlandırır.',
      },
      {
        question: 'Veresiye Pro kullanıcısı olmam gerekir mi?',
        answer:
          'Hayır. Program için Veresiye Pro lisansına sahip olmanız gerekmez.',
      },
      {
        question: 'Nasıl hak ediş kazanırım?',
        answer:
          'Aracılığınızla tamamlanan, sizinle ilişkisi doğrulanan ve iade veya iptal edilmeyen satışlardan hak ediş kazanırsınız. Satışın geçerliliğini koruması gerekir.',
      },
      {
        question: 'Her müşteri yönlendirmesi hak ediş doğurur mu?',
        answer:
          'Hayır. Hak ediş yalnızca satın alma tamamlanan ve belirlenen koşulları sağlayan satışlar için oluşur.',
      },
      {
        question: 'Satış iade edilirse ne olur?',
        answer: 'İade veya iptal edilen satışlar hak ediş kapsamına girmez.',
      },
      {
        question: 'Çalışma saatlerim ve bölgem sınırlı mı?',
        answer:
          'Serbest çalışma modelinde zamanınızı ve hedef bölgenizi kendiniz belirlersiniz.',
      },
      {
        question: 'Hak ediş oranı nedir?',
        answer:
          'Hak ediş oranı ve ödeme takvimi, başvuru görüşmesinde paylaşılan program koşullarında belirtilir.',
      },
    ],
    closing: {
      title: 'Başvurunuzu yapın, kazanmaya başlayın',
      text: 'Hangi bölgede çalıştığınızı ve deneyiminizi kısaca paylaşın; program koşullarını birlikte konuşalım.',
    },
    contactSubject: 'Freelancer programı başvurusu',
    whatsappMessage:
      'Merhaba, freelancer satış temsilciliği programına başvurmak istiyorum.',
  },
  {
    slug: 'influencer',
    role: 'Influencer',
    shortTitle: 'Tanıt, kazan',
    summary:
      'İçerik üreticisi iş ortaklığımıza katılın. Kodunuzla yapılan satışlardan komisyon alın.',
    icon: 'spark',
    metaTitle: 'Influencer İş Ortaklığı — Veresiye Pro',
    metaDescription:
      "Influencer ve içerik üreticisi iş ortaklığı: Veresiye Pro'yu kitlenize tanıtın, promosyon kodunuzla yapılan satışlardan komisyon kazanın.",
    eyebrow: 'Influencer programı',
    heroTitle: 'İçerik üretin, kazanın',
    heroDescription:
      "Veresiye Pro'yu kendi kitlenize tanıtın; promosyon kodunuzla yapılan satışlardan komisyon kazanın.",
    heroMeta: 'Telefon, WhatsApp, e-posta veya adres ziyareti ile başvurabilirsiniz.',
    intro: {
      title: 'Kendi tarzınızla tanıtın, satıştan komisyon kazanın',
      paragraphs: [
        'YouTube, TikTok, Instagram, blog veya kendi web sitenizde içerik üretiyorsanız Veresiye Pro için yeni bir gelir kanalı oluşturabilirsiniz.',
        'Size özel promosyon kodunu içeriklerinizde paylaşır; kod üzerinden tamamlanan satışlardan komisyon kazanırsınız. Belirli bir yayın takvimi, zorunlu içerik formatı veya sponsorlu yayın anlaşması şart değildir.',
        'Kendi kitlenize, kendi dilinizle ulaşırsınız. Tek önemli nokta, Veresiye Pro hakkında yanıltıcı veya gerçeğe aykırı bilgi paylaşmamaktır.',
      ],
      highlights: [
        {
          label: 'İçerik özgürlüğü',
          text: 'Format, senaryo veya yayın takvimi zorunluluğu yok.',
        },
        {
          label: 'Kod bazlı takip',
          text: 'Satışlar, size özel promosyon koduyla ilişkilendirilir.',
        },
        {
          label: 'Münhasırlık yok',
          text: 'Başka markalarla çalışmaya devam edebilirsiniz.',
        },
      ],
    },
    steps: [
      {
        title: 'Bize ulaşın',
        text: 'Telefon, WhatsApp, e-posta veya adres ziyareti ile influencer programına başvurmak istediğinizi belirtin.',
      },
      {
        title: 'Kanallarınızı konuşalım',
        text: 'Hangi platformlarda içerik ürettiğinizi ve kitlenizi kısaca paylaşın.',
      },
      {
        title: 'Promosyon kodunuz tanımlansın',
        text: 'Size özel kod, satışların takibi için kullanılır.',
      },
      {
        title: 'İçeriğinizde tanıtın',
        text: 'Kendi tarzınızda, istediğiniz zaman ve formatta anlatın.',
      },
      {
        title: 'Satış doğrulanınca komisyon',
        text: 'Kodunuzla tamamlanan ve iade veya iptal edilmeyen satışlardan komisyon oluşur.',
      },
    ],
    benefits: [
      {
        title: 'Ne zaman isterseniz tanıtın',
        text: 'Belirli bir kampanya veya yayın takvimi beklemeniz gerekmez.',
      },
      {
        title: 'Nasıl isterseniz anlatın',
        text: 'Video, kısa video, sosyal medya gönderisi, blog yazısı veya web sitesi içeriği; format sizin.',
      },
      {
        title: 'Başka markalarla çalışmaya devam edin',
        text: 'Veresiye Pro ile iş ortaklığı, başka iş birliklerine engel değildir.',
      },
      {
        title: 'Gerçek bilgiyle tanıtın',
        text: 'Yanıltıcı özellik veya vaat kullanılmadığı sürece içeriklerinize müdahale edilmez.',
      },
    ],
    audience: {
      title: 'Kimler başvurabilir?',
      intro:
        "Veresiye Pro'yu kendi kitlesine tanıtabilecek içerik üreticileri, yayıncılar ve dijital platform sahipleri başvurabilir.",
      items: [
        'YouTube içerik üreticileri ve yayıncıları',
        'TikTok, Instagram ve diğer sosyal medya içerik üreticileri',
        'Blog yazarları ve bağımsız yazarlar',
        'Web sitesi ve içerik platformu sahipleri',
        'Esnaf, işletme ve teknoloji konularında içerik hazırlayanlar',
        'Ürün incelemesi ve yazılım tanıtımı yapan içerik üreticileri',
      ],
      note:
        "Büyük bir takipçi kitlesi veya profesyonel içerik üreticisi olmak zorunlu değildir. Önemli olan, Veresiye Pro'yu tanıtabileceğiniz bir kanalınızın olmasıdır. Uygunluk görüşmede değerlendirilir.",
    },
    terms: {
      title: 'Komisyon ve program koşulları',
      items: [
        'Komisyon; promosyon kodunuzla tamamlanan, iş ortaklığınızla ilişkilendirilen ve iade veya iptal edilmeyen satışlar için oluşur.',
        'İade veya iptal edilen satışlar komisyon kapsamına girmez.',
        'Komisyon oranı, ödeme takvimi ve diğer koşullar başvuru görüşmesinde paylaşılır.',
      ],
    },
    faqs: [
      {
        question: 'Belirli bir platform kullanmam gerekiyor mu?',
        answer:
          'Hayır. YouTube, TikTok, Instagram, blog, web sitesi veya benzeri dijital yayın kanallarında içerik üretebilirsiniz.',
      },
      {
        question: 'Belirli aralıklarla paylaşım yapmam gerekir mi?',
        answer:
          "Hayır. Belirlenmiş bir paylaşım takvimi veya düzenli içerik üretme zorunluluğu yoktur. Veresiye Pro'yu istediğiniz zaman, istediğiniz içerikte tanıtabilirsiniz.",
      },
      {
        question: 'Sponsorlu içerik hazırlamam gerekiyor mu?',
        answer:
          'Hayır. Normal içeriklerinizde de ürünümüzden bahsedebilir ve size özel promosyon kodunuzu paylaşabilirsiniz.',
      },
      {
        question: 'İçeriklerimin nasıl olması gerekiyor?',
        answer:
          'Belirli bir içerik formatı, senaryo veya konsept zorunluluğu yoktur. Ürünü kendi deneyiminize, anlatım tarzınıza ve kitlenizin ilgi alanlarına göre tanıtabilirsiniz. Tek şartımız yanıltıcı veya gerçeğe aykırı bilgi paylaşılmamasıdır.',
      },
      {
        question: 'Başka markalarla çalışabilir miyim?',
        answer:
          'Evet. Veresiye Pro ile iş ortaklığı yapmanız başka markalarla çalışmanıza engel değildir. Münhasırlık şartı aranmaz.',
      },
      {
        question: 'Komisyonu nasıl kazanırım?',
        answer:
          'Size özel promosyon kodunuzla tamamlanan, iş ortaklığınızla ilişkilendirilen ve iade veya iptal edilmeyen satışlardan komisyon kazanırsınız. Satışın geçerliliğini koruması gerekir.',
      },
      {
        question: 'İade edilen satışlardan komisyon kazanır mıyım?',
        answer:
          'Hayır. İade veya iptal edilen satın alma işlemleri komisyon kapsamına girmez.',
      },
      {
        question: 'Çok sayıda takipçim olması gerekiyor mu?',
        answer:
          'Hayır. Belirli bir takipçi sayısı şartı aranmaz. İçeriklerinizin ulaştığı kitle ve tanıtım potansiyeli değerlendirilir.',
      },
      {
        question: 'Başvuruyu nasıl iletebilirim?',
        answer:
          'Telefon, WhatsApp, e-posta veya adres ziyareti ile bize ulaşabilirsiniz. Hangi programa başvurduğunuzu belirtmeniz süreci hızlandırır.',
      },
    ],
    closing: {
      title: 'İçerik üretmeye devam edin, yeni bir kazanç kanalı oluşturun',
      text: 'Kanalınızı ve kitlenizi kısaca paylaşın; promosyon kodu ve program koşullarını birlikte konuşalım.',
    },
    contactSubject: 'Influencer programı başvurusu',
    whatsappMessage:
      'Merhaba, influencer ve içerik üreticisi iş ortaklığı programına başvurmak istiyorum.',
  },
  {
    slug: 'bayilik',
    role: 'Bayi',
    shortTitle: 'Bayimiz olun',
    summary:
      "Ürünleriniz arasına Veresiye Pro'yu ekleyin; lisans satışlarından hak ediş kazanın.",
    icon: 'users',
    metaTitle: 'Veresiye Pro Bayiliği — Bayilik Programı',
    metaDescription:
      "Veresiye Pro bayiliği: ürün portföyünüze veresiye takip yazılımı ekleyin, lisans satışlarından hak ediş kazanın. Başvuru için bize ulaşın.",
    eyebrow: 'Bayilik programı',
    heroTitle: 'Veresiye Pro bayiliği',
    heroDescription:
      "Ürün portföyünüze Veresiye Pro'yu ekleyin; lisans satışlarından hak ediş kazanın.",
    heroMeta: 'Telefon, WhatsApp, e-posta veya adres ziyareti ile başvurabilirsiniz.',
    intro: {
      title: 'Hazır bir ürünü portföyünüze ekleyin',
      paragraphs: [
        'Yazılım, bilişim, bilgisayar veya elektronik alanında faaliyet gösteriyorsanız Veresiye Pro\'yu mevcut ürün portföyünüze ekleyebilirsiniz.',
        'Yeni bir ürün geliştirmek, üretim yapmak veya teknik altyapı kurmak zorunda kalmadan müşterilerinize farklı bir yazılım çözümü sunarsınız.',
        'Ürünün geliştirilmesi, güncellenmesi ve teknik operasyonları Veresiye Pro tarafından yürütülür. Siz kendi işinizin yanında ürünün tanıtımına ve satışına odaklanırsınız.',
      ],
      highlights: [
        {
          label: 'Hazır ürün',
          text: 'Yeni bir yazılım geliştirmeniz gerekmez.',
        },
        {
          label: 'Teknik yük yok',
          text: 'Geliştirme, bakım ve güncelleme bizde.',
        },
        {
          label: 'Mevcut müşteriler',
          text: 'Var olan ticari ilişkilerinizi değerlendirin.',
        },
      ],
    },
    steps: [
      {
        title: 'Bize ulaşın',
        text: 'Telefon, WhatsApp, e-posta veya adres ziyareti ile bayilik programına başvurmak istediğinizi belirtin.',
      },
      {
        title: 'İşletmenizi tanıyalım',
        text: 'Faaliyet alanınızı, müşteri profilinizi ve satış yapınızı konuşalım.',
      },
      {
        title: 'Bayilik koşullarını netleştirelim',
        text: 'Hak ediş, ödeme ve destek süreçlerini birlikte ele alalım.',
      },
      {
        title: 'Ürünü portföyünüze ekleyin',
        text: 'Müşterilerinize tanıtın ve lisans satışını gerçekleştirin.',
      },
      {
        title: 'Satış doğrulanınca hak ediş',
        text: 'Tamamlanan ve iade veya iptal edilmeyen lisans satışlarından hak ediş oluşur.',
      },
    ],
    benefits: [
      {
        title: 'Ürün portföyünüzü genişletin',
        text: 'Mevcut ürün ve hizmetlerinizin yanına yeni bir yazılım çözümü ekleyin.',
      },
      {
        title: 'Üretim ve geliştirme yükü üstlenmeyin',
        text: 'Yazılımın geliştirilmesi ve teknik sorumluluğu bize aittir.',
      },
      {
        title: 'Mevcut müşterilerinize yeni bir çözüm sunun',
        text: 'Hizmet verdiğiniz işletmeler Veresiye Pro için de potansiyel müşteri olabilir.',
      },
      {
        title: 'Ek bir gelir kanalı oluşturun',
        text: 'Mevcut faaliyetlerinizi sürdürürken lisans satışlarından hak ediş kazanın.',
      },
      {
        title: 'Teknik operasyonlarla uğraşmayın',
        text: 'Bakım, güncelleme ve teknik altyapı süreçleri Veresiye Pro tarafından yürütülür.',
      },
    ],
    audience: {
      title: 'Kimler bayi olabilir?',
      intro:
        'Program öncelikle yazılım, bilişim ve teknoloji alanında faaliyet gösteren işletmelere yöneliktir.',
      items: [
        'Yazılım ve bilişim firmaları',
        'Bilgisayar satış ve teknik servis işletmeleri',
        'Bilgisayar donanımı ve çevre birimleri satıcıları',
        'Elektronik ürün ve teknoloji mağazaları',
        'Yazılım satışı ve lisanslama hizmeti sunan işletmeler',
        'Bilgi teknolojileri ve teknoloji danışmanlığı firmaları',
        'İşletmelere teknoloji ve dijital çözüm sağlayan firmalar',
        'Benzer alanlarda faaliyet gösteren diğer işletmeler',
      ],
      note:
        "Benzer alanlarda faaliyet gösteren ve ürünü müşterilerine sunabilecek işletmeler de başvurabilir. Uygunluk görüşmede değerlendirilir.",
    },
    terms: {
      title: 'Hak ediş ve bayilik koşulları',
      items: [
        'Hak ediş; bayiliğiniz aracılığıyla tamamlanan, doğrulanan ve iade veya iptal edilmeyen lisans satışları için oluşur.',
        'Hak ediş oranı, ödeme takvimi, destek kapsamı ve diğer bayilik koşulları başvuru görüşmesinde paylaşılır.',
        'Ürünün geliştirme, bakım ve güncelleme süreçleri Veresiye Pro tarafından yürütülür.',
      ],
    },
    faqs: [
      {
        question: 'Veresiye Pro bayiliği nedir?',
        answer:
          "Veresiye Pro'nun satışını gerçekleştirmek üzere işletmelere sunulan iş ortaklığı modelidir. Bayiler ürünü mevcut ürün ve hizmet portföylerine ekleyerek müşterilerine sunabilir.",
      },
      {
        question: 'Bayilik için yazılım geliştirme veya teknik bilgi gerekir mi?',
        answer:
          "Hayır. Veresiye Pro'nun geliştirilmesi, bakımı, güncellenmesi ve teknik operasyonları tarafımızdan yürütülür. Bayilerin temel faaliyeti ürünün tanıtımı ve satışıdır.",
      },
      {
        question: "Kendi ürünlerimin yanında Veresiye Pro'yu da satabilir miyim?",
        answer:
          "Evet. Veresiye Pro'yu mevcut ürün ve hizmetlerinizle birlikte sunabilir, ürün portföyünüzü genişletebilirsiniz.",
      },
      {
        question: 'Yalnızca Veresiye Pro ürününü mü satmam gerekiyor?',
        answer:
          "Hayır. Bayilik, başka ürün veya markalarla çalışmanıza engel değildir. Kendi ticari faaliyetlerinizi sürdürürken Veresiye Pro'yu da portföyünüzde bulundurabilirsiniz.",
      },
      {
        question: 'Nasıl kazanç elde ederim?',
        answer:
          'Bayiliğiniz aracılığıyla tamamlanan ve doğrulanan lisans satışlarından, belirlenen hak ediş koşulları kapsamında gelir elde edersiniz.',
      },
      {
        question: 'Ürünün teknik desteğini kim sağlar?',
        answer:
          "Yazılımın geliştirilmesi, bakım ve güncelleme çalışmaları ile ürünün teknik operasyonları Veresiye Pro tarafından yürütülür. Bayiler ürünün satışına odaklanabilir.",
      },
      {
        question: 'Bayilik için belirli bir sektör zorunluluğu var mı?',
        answer:
          'Program öncelikle yazılım, bilişim, bilgisayar ve elektronik sektörlerinde faaliyet gösteren işletmelere yöneliktir. Benzer alanlarda faaliyet gösteren ve ürünü müşterilerine sunabilecek işletmeler de başvurabilir.',
      },
      {
        question: 'Başvuruyu nasıl iletebilirim?',
        answer:
          'Telefon, WhatsApp, e-posta veya adres ziyareti ile bize ulaşabilirsiniz. Hangi programa başvurduğunuzu belirtmeniz süreci hızlandırır.',
      },
    ],
    closing: {
      title: 'İşinizi büyütmek için yeni bir ürün ekleyin',
      text: 'İşletmenizi ve müşteri profilinizi kısaca paylaşın; bayilik koşullarını birlikte konuşalım.',
    },
    contactSubject: 'Bayilik başvurusu',
    whatsappMessage:
      'Merhaba, Veresiye Pro bayilik programına başvurmak istiyorum.',
  },
];

export type ProgramLink = {
  slug: string;
  role: string;
  title: string;
  text: string;
  icon: Program['icon'];
  href: string;
};

export const PROGRAM_LINKS: ProgramLink[] = PROGRAMS.map((program) => ({
  slug: program.slug,
  role: program.role,
  title: program.shortTitle,
  text: program.summary,
  icon: program.icon,
  href: `/is-ortakligi/${program.slug}/`,
}));
