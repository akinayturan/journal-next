const DEFAULT_SITE_KEY = 'ucbad';

export const siteConfigs = {
  ucbad: {
    key: 'ucbad',
    lang: 'tr',
    locale: 'tr-TR',
    brandName: 'UCBAD',
    fullName: 'Ulusal Cevre Bilimleri Arastirma Dergisi',
    displayName: 'Ulusal Çevre Bilimleri Araştırma Dergisi',
    domain: 'https://ucbad.com',
    logo: {
      type: 'local',
      src: '/logo-ucbad.png',
      width: 100,
      alt: 'UCBAD',
      extension: 'png'
    },
    favicon: {
      icon: '/favicon-ucbad.ico',
      png: '/favicon-ucbad.png',
      dir: '/favicon-ucbad',
      hasSet: true
    },
    sitemaps: {
      documents: '/sitemap_document-ucbad.xml'
    },
    seo: {
      publisher: 'Zeynep Cansu Ayturan',
      issn: '2636-7483',
      keywords: [
        'UCBAD',
        'Ulusal Cevre Bilimleri Arastirma Dergisi',
        'cevre bilimleri dergisi',
        'akademik dergi',
        'DergiPark',
        'environmental sciences journal'
      ]
    },
    metadata: {
      title: 'UCBAD - Ulusal Çevre Bilimleri Araştırma Dergisi',
      description: 'Ulusal Çevre Bilimleri Araştırma Dergisi (UCBAD), ISSN-2636-7483',
      yandex: 'c428f1aafb4a49a3'
    },
    topBar: {
      issnLabel: 'ISSN-2636-7483',
      issnUrl: 'https://portal.issn.org/resource/issn/2636-7483',
      submissionLabel: 'Makale Gönder',
      submissionUrl: 'https://dergipark.org.tr/tr/journal/2662/submission/step/manuscript/new'
    },
    headerSocialLinks: [
      { href: 'https://dergipark.org.tr/tr/pub/ucbad/indexes', icon: 'fas fa-book', label: 'Indexes' },
      { href: 'https://dergipark.org.tr/tr/pub/ucbad/page/12797', icon: 'fas fa-history', label: 'History' }
    ],
    navigation: [
      { label: 'Anasayfa', href: '/', internal: true },
      { label: 'Ciltler', href: 'https://dergipark.org.tr/tr/pub/ucbad/archive' },
      { label: 'Editör Kurulu', href: 'https://dergipark.org.tr/tr/pub/ucbad/board' },
      { label: 'Amaç ve Kapsam', href: 'https://dergipark.org.tr/tr/pub/ucbad/aim-and-scope' },
      { label: 'İletişim', href: '/contact/', internal: true }
    ],
    labels: {
      home: 'Anasayfa'
    },
    notFound: {
      message: 'Üzgünüz, bir hata oluştu, istenen sayfa bulunamadı!'
    },
    home: {
      titleUrl: 'https://dergipark.org.tr/tr/pub/ucbad',
      introText: [
        'UCBAD (Ulusal Çevre Bilimleri Araştırma Dergisi), su kirliliği, atık su kirliliği, hava kirliliği, katı atık yönetimi, biyoteknoloji, toprak kirliliği, yüzey ve yer altı suları, yenilenebilir enerji, enerji yönetimi, mikrobiyoloji, sürdürülebilirlik, atık geri kazanım ve dönüşüm, bulanık mantık ve yapay sinir ağları gibi birçok alanda çevre araştırmacıları için önde gelen bir dergidir.',
        'Dergi yüksek kaliteli makaleler için uygundur. Özellikle orijinal araştırmalar, üst seviye derleme makaleler ve kaliteli teknik notları yayınlamaktan memnuniyet duyarız.'
      ],
      cta: {
        label: 'Makale Gönder',
        href: 'https://dergipark.org.tr/tr/journal/2662/submission/step/manuscript/new'
      },
      features: [
        {
          icon: 'fas fa-envelope-open',
          title: 'Online Gönderme Sistemi',
          text: 'Etkili, kolay ve kullanıcı dostu çevrim içi gönderme sistemi, gönderimden yayınlamaya kadar olan zamanı azaltır.'
        },
        {
          icon: 'fas fa-rocket',
          title: 'Hızlı Yayın',
          text: 'Online gönderi ve eş zamanlı hakem değerlendirmesi, makalenin yayınlanmasını basit ve verimli hale getirir.'
        },
        {
          icon: 'fas fa-newspaper',
          title: 'Sınırsız Alan İmkânı',
          text: 'Çevrimiçi yayın; görseller, kapsamlı veri setleri ve yüksek çözünürlüklü içerikler için daha esnek alan sunar.'
        }
      ]
    },
    footer: {
      stats: [
        { label: 'Başlangıç', value: '2018' },
        { label: 'Yayın Aralığı', value: 'yılda 2 sayı' },
        { label: 'Anahtar başlığı', value: 'Ulusal Çevre Bilimleri Araştırma Dergisi' }
      ],
      primaryButton: {
        label: 'Yazarlar İçin Rehber',
        href: 'https://dergipark.org.tr/tr/pub/ucbad/writing-rules'
      },
      info: [
        { label: 'e-ISSN', value: '2636-7483' },
        { label: 'Website', value: 'https://dergipark.org.tr/tr/pub/ucbad' },
        { label: 'Yayıncı', value: 'Zeynep Cansu Ayturan' }
      ],
      secondaryButton: {
        label: 'Etik İlkeler ve Yayın Politikası',
        href: 'https://dergipark.org.tr/tr/pub/ucbad/aim-and-scope'
      },
      aboutTitle: 'Hakkında',
      aboutText: "Ulusal Çevre Bilimleri Araştırma Dergisi, 2018'den bu yana her üç ayda bir yayınlanan hakemli dergidir.",
      actionButtons: [
        { label: 'Ciltler', href: 'https://dergipark.org.tr/tr/pub/ucbad/archive' },
        { label: 'İletişim', href: '/contact/', internal: true }
      ],
      socialLinks: [
        { href: 'https://www.facebook.com/ucbad', icon: 'fab fa-facebook-square', label: 'Facebook' },
        { href: 'https://dergipark.org.tr/tr/pub/ucbad/indexes', icon: 'fas fa-book', label: 'Indexes' },
        { href: 'https://dergipark.org.tr/tr/pub/ucbad/page/12797', icon: 'fas fa-history', label: 'History' }
      ]
    },
    contactPage: {
      metaTitle: 'İletişim',
      metaDescription: 'İletişim için buradan bize ulaşabilirsiniz.',
      form: {
        fields: {
          name: 'İsim Soyisim',
          email: 'E-Mail',
          subject: 'Konu',
          message: 'İçerik'
        },
        validatorNames: {
          name: 'İsim Soyisim',
          email: 'E-Mail',
          subject: 'Konu',
          message: 'Mesaj'
        },
        submitLabel: 'Gönder',
        successMessage: 'Mesajınız için teşekkürler!',
        loadingMessage: 'Lütfen bekleyiniz.'
      },
      cards: [
        {
          icon: 'fas fa-envelope',
          title: 'Yayıncı',
          lines: ['Zeynep Cansu Ayturan, Ankara, Türkiye', 'ucbad@ucbad.com']
        },
        {
          icon: 'fas fa-tools',
          title: 'Destek İletişim',
          lines: ['Yasin Akın Ayturan', 'ucbad@ucbad.com']
        }
      ]
    }
  },
  ijepem: {
    key: 'ijepem',
    lang: 'en',
    locale: 'en-US',
    brandName: 'IJEPEM',
    fullName: 'International Journal of Environmental Pollution and Environmental Modelling',
    displayName: 'International Journal of Environmental Pollution and Environmental Modelling',
    domain: 'https://ijepem.com',
    logo: {
      type: 'local',
      src: '/logo-ijepem.png',
      width: 100,
      alt: 'IJEPEM',
      extension: 'png'
    },
    favicon: {
      icon: '/favicon-ijepem.ico',
      png: '/favicon-ijepem.png',
      dir: '/favicon-ijepem',
      hasSet: true
    },
    sitemaps: {
      documents: '/sitemap_document-ijepem.xml'
    },
    seo: {
      publisher: 'Yasin Akın Ayturan',
      issn: '2618-6128',
      keywords: [
        'IJEPEM',
        'International Journal of Environmental Pollution and Environmental Modelling',
        'environmental modelling journal',
        'environmental pollution journal',
        'academic journal',
        'DergiPark'
      ]
    },
    metadata: {
      title: 'IJEPEM - International Journal of Environmental Pollution and Environmental Modelling',
      description: 'International Journal of Environmental Pollution and Environmental Modelling (IJEPEM), Int. j. environ. pollut. environ. model., ISSN-2618-6128',
      yandex: 'eb0ce401d7cd2df6'
    },
    topBar: {
      issnLabel: 'ISSN-2618-6128',
      issnUrl: 'https://portal.issn.org/resource/issn/2618-6128',
      submissionLabel: 'MAKE A SUBMISSION',
      submissionUrl: 'https://dergipark.org.tr/en/journal/2661/submission/step/manuscript/new'
    },
    headerSocialLinks: [
      { href: 'https://dergipark.org.tr/en/pub/ijepem/page/15703', icon: 'fas fa-book', label: 'Indexes' },
      { href: 'https://dergipark.org.tr/en/pub/ijepem/page/12117', icon: 'fas fa-history', label: 'History' }
    ],
    navigation: [
      { label: 'Homepage', href: '/', internal: true },
      { label: 'Volumes', href: 'https://dergipark.org.tr/en/pub/ijepem/archive' },
      { label: 'Editorial Team', href: 'https://dergipark.org.tr/en/pub/ijepem/board' },
      { label: 'Aim and Scope', href: 'https://dergipark.org.tr/en/pub/ijepem/aim-and-scope' },
      { label: 'Contact', href: '/contact/', internal: true }
    ],
    labels: {
      home: 'Home'
    },
    notFound: {
      message: 'Sorry, an error has occured, requested page not found!'
    },
    home: {
      titleUrl: 'https://dergipark.org.tr/en/pub/ijepem',
      introText: [
        'IJEPEM (International Journal of Environmental Pollution and Environmental Modelling) is a leading journal for environmental researchers in several areas such as water pollution, wastewater pollution, air pollution, solid waste management, biotechnology, soil pollution, surface and groundwater, renewable energy, energy management, microbiology, sustainability, waste recovery and transformation, fuzzy logic, artificial neural networks.',
        'The journal welcomes high-quality papers. Original research papers, review papers and technical notes are invited for publication.'
      ],
      cta: {
        label: 'Send Paper',
        href: 'https://dergipark.org.tr/en/journal/2661/submission/step/manuscript/new'
      },
      features: [
        {
          icon: 'fas fa-envelope-open',
          title: 'Online Submission System',
          text: 'An efficient, easy and user-friendly online submission system reduces the overall time from submission to publication.'
        },
        {
          icon: 'fas fa-rocket',
          title: 'Rapid Publication',
          text: 'Online submission and simultaneous peer review help move accepted articles to publication in a simpler and more efficient way.'
        },
        {
          icon: 'fas fa-newspaper',
          title: 'No Space Constraints',
          text: 'Publishing online means flexible space for figures, extensive data and high-resolution visual material.'
        }
      ]
    },
    footer: {
      stats: [
        { label: 'Start', value: '2018' },
        { label: 'Period', value: 'Continuous' },
        { label: 'Abbreviated key-title', value: 'Int. j. environ. pollut. environ. model.' }
      ],
      primaryButton: {
        label: 'Guide for Authors',
        href: 'https://dergipark.org.tr/en/pub/ijepem/writing-rules'
      },
      info: [
        { label: 'e-ISSN', value: '2618-6128' },
        { label: 'Website', value: 'https://dergipark.org.tr/en/pub/ijepem' },
        { label: 'Publisher', value: 'Yasin Akın Ayturan' }
      ],
      secondaryButton: {
        label: 'Ethics and Malpractice Statement',
        href: 'https://dergipark.org.tr/en/pub/ijepem/policy'
      },
      aboutTitle: 'About',
      aboutText: 'International Journal of Environmental Pollution and Environmental Modelling is a peer reviewed quarterly journal since 2018.',
      actionButtons: [
        { label: 'Volumes', href: 'https://dergipark.org.tr/en/pub/ijepem/archive' },
        { label: 'Contact', href: '/contact/', internal: true }
      ],
      socialLinks: [
        { href: 'https://www.facebook.com/', icon: 'fab fa-facebook-square', label: 'Facebook' },
        { href: 'https://dergipark.org.tr/en/pub/ijepem/page/15703', icon: 'fas fa-book', label: 'Indexes' },
        { href: 'https://dergipark.org.tr/en/pub/ijepem/page/12117', icon: 'fas fa-history', label: 'History' }
      ]
    },
    contactPage: {
      metaTitle: 'Contact',
      metaDescription: 'Contact us for more information',
      form: {
        fields: {
          name: 'Name surname',
          email: 'E-Mail',
          subject: 'Subject',
          message: 'Content'
        },
        validatorNames: {
          name: 'Name',
          email: 'E-Mail',
          subject: 'Subject',
          message: 'Message'
        },
        submitLabel: 'Submit',
        successMessage: 'Thanks for your message!',
        loadingMessage: 'Please wait.'
      },
      cards: [
        {
          icon: 'fas fa-envelope',
          title: 'Publisher',
          lines: ['Yasin Akın Ayturan, Konya, Turkey', 'ijepem@ijepem.com']
        },
        {
          icon: 'fas fa-tools',
          title: 'Support Contact',
          lines: ['Yasin Akın Ayturan', 'ijepem@ijepem.com']
        }
      ]
    }
  },
  jieas: {
    key: 'jieas',
    lang: 'en',
    locale: 'en-US',
    brandName: 'JIEAS',
    fullName: 'Journal of International Environmental Application and Science',
    displayName: 'Journal of International Environmental Application and Science',
    domain: 'https://jieas.com',
    logo: {
      type: 'local',
      src: '/logo-jieas.jpg',
      width: 85,
      alt: 'JIEAS',
      extension: 'jpg'
    },
    favicon: {
      icon: '/favicon-jieas.ico',
      hasSet: false
    },
    sitemaps: {
      documents: null
    },
    seo: {
      publisher: 'Şükrü Dursun',
      issn: '2636-7661',
      keywords: [
        'JIEAS',
        'Journal of International Environmental Application and Science',
        'environmental science journal',
        'academic journal',
        'DergiPark'
      ]
    },
    metadata: {
      title: 'JIEAS - Journal of International Environmental Application and Science',
      description: 'Journal of International Environmental Application and Science (JIEAS), ISSN-2636-7661'
    },
    topBar: {
      issnLabel: 'ISSN-2636-7661',
      issnUrl: 'https://portal.issn.org/resource/issn/2636-7661',
      submissionLabel: 'MAKE A SUBMISSION',
      submissionUrl: 'https://dergipark.org.tr/en/journal/759/submission/step/manuscript/new'
    },
    headerSocialLinks: [
      { href: 'https://dergipark.org.tr/en/pub/jieas/indexes', icon: 'fas fa-book', label: 'Indexes' }
    ],
    navigation: [
      { label: 'Volumes 1 to 10', href: 'https://1drv.ms/f/c/78284884f34ed664/EmTWTvOESCgggHhG3RIAAAABKtXYQhVVpKbju_z-WQo_0g?e=qygBhy' },
      { label: 'after Volume 10', href: 'https://dergipark.org.tr/en/pub/jieas/archive' },
      { label: 'Editorial Team', href: 'https://dergipark.org.tr/en/pub/jieas/board' },
      { label: 'Aim and Scope', href: 'https://dergipark.org.tr/en/pub/jieas/aim-and-scope' },
      { label: 'Contact', href: 'https://dergipark.org.tr/en/pub/jieas/contacts' }
    ],
    labels: {
      home: 'Home'
    },
    notFound: {
      message: 'Sorry, an error has occured, requested page not found!'
    },
    home: {
      titleUrl: 'https://dergipark.org.tr/en/pub/jieas',
      introText: [
        'JIEAS (Journal of International Environmental Application and Science) is a leading journal for environmental researchers in several areas such as water pollution, wastewater pollution, air pollution, solid waste management, biotechnology, soil pollution, surface and groundwater, renewable energy, energy management, microbiology, sustainability, waste recovery and transformation, fuzzy logic, artificial neural networks.',
        'The journal welcomes high-quality papers. Original research papers, state-of-the-art reviews and high quality technical notes are invited for publication.'
      ],
      cta: {
        label: 'Send Paper',
        href: 'https://dergipark.org.tr/en/journal/759/submission/step/manuscript/new'
      },
      features: [
        {
          icon: 'fas fa-envelope-open',
          title: 'Online Submission System',
          text: 'An efficient, easy and user-friendly online submission system reduces the overall time from submission to publication.'
        },
        {
          icon: 'fas fa-rocket',
          title: 'Rapid Publication',
          text: 'Online submission and simultaneous peer review help move accepted articles to publication in a simpler and more efficient way.'
        },
        {
          icon: 'fas fa-newspaper',
          title: 'No Space Constraints',
          text: 'Publishing online means flexible space for figures, extensive data and high-resolution visual material.'
        }
      ]
    },
    footer: {
      stats: [
        { label: 'Start', value: '2006' },
        { label: 'Period', value: 'Quarterly' },
        { label: 'Abbreviated key-title', value: 'J. Int. Environmental Application & Science' }
      ],
      primaryButton: {
        label: 'Guide for Authors',
        href: 'https://dergipark.org.tr/en/pub/jieas/writing-rules'
      },
      info: [
        { label: 'e-ISSN', value: '2636-7661' },
        { label: 'Website', value: 'https://dergipark.org.tr/en/pub/jieas' },
        { label: 'Publisher', value: 'Şükrü Dursun' }
      ],
      secondaryButton: {
        label: 'Ethics and Malpractice Statement',
        href: 'https://dergipark.org.tr/en/pub/jieas/policy'
      },
      aboutTitle: 'About',
      aboutText: 'Journal of International Environmental Application and Science is a peer reviewed quarterly journal since 2006.',
      actionButtons: [
        { label: 'Volumes', href: 'https://dergipark.org.tr/en/pub/jieas/archive' },
        { label: 'Contact', href: 'https://dergipark.org.tr/en/pub/jieas/contacts' }
      ],
      socialLinks: [
        { href: 'https://dergipark.org.tr/en/pub/jieas/indexes', icon: 'fas fa-book', label: 'Indexes' },
        { href: 'https://dergipark.org.tr/en/pub/jieas/archive', icon: 'fas fa-archive', label: 'Archive' }
      ]
    },
    contactPage: {
      metaTitle: 'Contact',
      metaDescription: 'Contact us for more information',
      form: {
        fields: {
          name: 'Name surname',
          email: 'E-Mail',
          subject: 'Subject',
          message: 'Content'
        },
        validatorNames: {
          name: 'Name',
          email: 'E-Mail',
          subject: 'Subject',
          message: 'Message'
        },
        submitLabel: 'Submit',
        successMessage: 'Thanks for your message!',
        loadingMessage: 'Please wait.'
      },
      cards: [
        {
          icon: 'fas fa-envelope',
          title: 'Publisher',
          lines: ['Şükrü Dursun, Konya, Turkey', 'info@jieas.com']
        },
        {
          icon: 'fas fa-tools',
          title: 'Support Contact',
          lines: ['Şükrü Dursun', 'info@jieas.com']
        }
      ]
    }
  }
};

export function getSiteKey(siteKey = process.env.NEXT_PUBLIC_SITE_KEY || process.env.SITE_KEY) {
  if (siteKey && siteConfigs[siteKey]) {
    return siteKey;
  }

  return DEFAULT_SITE_KEY;
}

export function getSiteConfig(siteKey) {
  return siteConfigs[getSiteKey(siteKey)];
}

export function getLogoSrc(siteKey) {
  const site = getSiteConfig(siteKey);

  if (!site.logo || !site.logo.src) {
    return '';
  }

  return site.logo.src;
}

export function getSiteIcons(siteKey) {
  const site = getSiteConfig(siteKey);

  if (!site.favicon) {
    return {
      icon: '/favicon.ico',
      shortcut: '/favicon.ico'
    };
  }

  const icons = {
    icon: site.favicon.icon,
    shortcut: site.favicon.icon
  };

  if (site.favicon.png) {
    icons.apple = site.favicon.png;
    icons.other = [
      {
        rel: 'icon',
        url: site.favicon.png,
        type: 'image/png'
      }
    ];
  }

  return icons;
}

export function getManifestPath(siteKey) {
  const site = getSiteConfig(siteKey);

  if (!site.favicon?.hasSet || !site.favicon?.dir) {
    return null;
  }

  return `${site.favicon.dir}/manifest.json`;
}

export function getDocumentSitemapPath(siteKey) {
  const site = getSiteConfig(siteKey);

  return site.sitemaps?.documents || null;
}
