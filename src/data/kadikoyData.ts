import { Street, Business, PresetLocation, StreetEvaluation, CommunityWarning } from '../types';

export const KADIKOY_CENTER: [number, number] = [40.9888, 29.0290];

export const PRESET_LOCATIONS: PresetLocation[] = [
  {
    id: 'rihtim-iskele',
    name: 'Kadıköy Rıhtım & Vapur İskelesi',
    district: 'Caferağa / Rıhtım',
    coordinates: [40.9912, 29.0225],
    category: 'transport'
  },
  {
    id: 'boga-heykeli',
    name: 'Kadıköy Boğa Heykeli (Altıyol)',
    district: 'Osmanağa',
    coordinates: [40.9898, 29.0305],
    category: 'landmark'
  },
  {
    id: 'sureyya-operasi',
    name: 'Süreyya Operası (Bahariye)',
    district: 'Caferağa',
    coordinates: [40.9868, 29.0322],
    category: 'landmark'
  },
  {
    id: 'moda-sahil',
    name: 'Moda Sahil Parkı',
    district: 'Moda',
    coordinates: [40.9785, 29.0245],
    category: 'park'
  },
  {
    id: 'marmara-haydarpasa',
    name: 'Marmara Üni. Haydarpaşa Yerleşkesi',
    district: 'Rasimpaşa',
    coordinates: [40.9972, 29.0228],
    category: 'campus'
  },
  {
    id: 'sogutlucesme',
    name: 'Söğütlüçeşme Marmaray & Metrobüs',
    district: 'Hasanpaşa',
    coordinates: [40.9910, 29.0375],
    category: 'transport'
  }
];

export const INITIAL_STREETS: Street[] = [
  {
    id: 'bahariye-cad',
    name: 'Bahariye Caddesi (Gen. Asım Gündüz)',
    neighborhood: 'Caferağa',
    lightingStatus: 'bright',
    lightingScore: 94,
    livelinessStatus: 'busy',
    livelinessScore: 92,
    ratingCount: 128,
    lastReportedAt: '20 dakika önce',
    isSufficientData: true,
    isDemoData: true,
    tags: ['Tarihi Tramvay Yolu', 'Geniş Yaya Yolu', 'Yüksek Aydınlatma'],
    coordinates: [
      [40.9898, 29.0305],
      [40.9882, 29.0315],
      [40.9868, 29.0322],
      [40.9852, 29.0332],
      [40.9838, 29.0338]
    ]
  },
  {
    id: 'moda-cad-1',
    name: 'Moda Caddesi (Kuzey Bölümü)',
    neighborhood: 'Caferağa',
    lightingStatus: 'bright',
    lightingScore: 88,
    livelinessStatus: 'busy',
    livelinessScore: 85,
    ratingCount: 94,
    lastReportedAt: '45 dakika önce',
    isSufficientData: true,
    isDemoData: true,
    tags: ['Açık Kafeler', 'Sürekli Yaya Trafiği'],
    coordinates: [
      [40.9895, 29.0275],
      [40.9875, 29.0278],
      [40.9855, 29.0282],
      [40.9835, 29.0278]
    ]
  },
  {
    id: 'moda-cad-2',
    name: 'Moda Caddesi (Güney & Sahil Yolu)',
    neighborhood: 'Moda',
    lightingStatus: 'bright',
    lightingScore: 82,
    livelinessStatus: 'moderate',
    livelinessScore: 74,
    ratingCount: 67,
    lastReportedAt: '1 saat önce',
    isSufficientData: true,
    isDemoData: true,
    tags: ['Aydınlık Konut Bölgesi', 'Açık Fırınlar'],
    coordinates: [
      [40.9835, 29.0278],
      [40.9815, 29.0272],
      [40.9798, 29.0260],
      [40.9785, 29.0245]
    ]
  },
  {
    id: 'sogutlucesme-cad',
    name: 'Söğütlüçeşme Caddesi',
    neighborhood: 'Osmanağa',
    lightingStatus: 'bright',
    lightingScore: 91,
    livelinessStatus: 'busy',
    livelinessScore: 89,
    ratingCount: 110,
    lastReportedAt: '15 dakika önce',
    isSufficientData: true,
    isDemoData: true,
    tags: ['Ana Ticari Aks', 'LED Direkleri', 'Nöbetçi Marketler'],
    coordinates: [
      [40.9904, 29.0232],
      [40.9902, 29.0255],
      [40.9900, 29.0280],
      [40.9898, 29.0305]
    ]
  },
  {
    id: 'halitaga-cad',
    name: 'Halitağa Caddesi',
    neighborhood: 'Osmanağa',
    lightingStatus: 'bright',
    lightingScore: 86,
    livelinessStatus: 'busy',
    livelinessScore: 82,
    ratingCount: 73,
    lastReportedAt: '30 dakika önce',
    isSufficientData: true,
    isDemoData: true,
    tags: ['Öğrenci Kafeleri', 'Kitapçılar', 'Sürekli Aydınlatma'],
    coordinates: [
      [40.9918, 29.0260],
      [40.9912, 29.0285],
      [40.9905, 29.0308]
    ]
  },
  {
    id: 'serasker-cad',
    name: 'Serasker Caddesi',
    neighborhood: 'Caferağa',
    lightingStatus: 'bright',
    lightingScore: 84,
    livelinessStatus: 'busy',
    livelinessScore: 80,
    ratingCount: 52,
    lastReportedAt: '1 saat önce',
    isSufficientData: true,
    isDemoData: true,
    tags: ['Yaya Bölgesi', 'Açık Dükkanlar'],
    coordinates: [
      [40.9898, 29.0260],
      [40.9885, 29.0270],
      [40.9875, 29.0285]
    ]
  },
  {
    id: 'muvakkithane-cad',
    name: 'Muvakkıthane Caddesi',
    neighborhood: 'Caferağa',
    lightingStatus: 'bright',
    lightingScore: 90,
    livelinessStatus: 'busy',
    livelinessScore: 93,
    ratingCount: 88,
    lastReportedAt: '10 dakika önce',
    isSufficientData: true,
    isDemoData: true,
    tags: ['İskele Bağlantısı', '24 Saat Hareketli'],
    coordinates: [
      [40.9908, 29.0232],
      [40.9900, 29.0248],
      [40.9895, 29.0260]
    ]
  },
  {
    id: 'sakiz-gulu-sok',
    name: 'Sakız Gülü Sokak',
    neighborhood: 'Caferağa',
    lightingStatus: 'bright',
    lightingScore: 83,
    livelinessStatus: 'busy',
    livelinessScore: 81,
    ratingCount: 46,
    lastReportedAt: '40 dakika önce',
    isSufficientData: true,
    isDemoData: true,
    tags: ['Butik Kafeler', 'Sokak Lambaları İyi'],
    coordinates: [
      [40.9875, 29.0285],
      [40.9870, 29.0302],
      [40.9868, 29.0322]
    ]
  },
  {
    id: 'dr-esat-isik-cad',
    name: 'Dr. Esat Işık Caddesi',
    neighborhood: 'Caferağa',
    lightingStatus: 'bright',
    lightingScore: 85,
    livelinessStatus: 'moderate',
    livelinessScore: 76,
    ratingCount: 58,
    lastReportedAt: '1 saat önce',
    isSufficientData: true,
    isDemoData: true,
    tags: ['Öğrenci Yurtları Çevresi', 'Nizamı Aydınlatma'],
    coordinates: [
      [40.9868, 29.0322],
      [40.9845, 29.0312],
      [40.9835, 29.0278]
    ]
  },
  // Dark / Low liveliness streets (Shortcuts, quiet back alleys)
  {
    id: 'resit-efendi-sok',
    name: 'Reşit Efendi Çıkmazı & Yan Sokaklar',
    neighborhood: 'Osmanağa',
    lightingStatus: 'dim',
    lightingScore: 38,
    livelinessStatus: 'deserted',
    livelinessScore: 25,
    ratingCount: 31,
    lastReportedAt: '3 saat önce',
    isSufficientData: true,
    isDemoData: true,
    tags: ['Düşük Aydınlatma', 'Issız Ara Sokak', 'Dar Kaldırım'],
    coordinates: [
      [40.9902, 29.0255],
      [40.9888, 29.0260],
      [40.9875, 29.0270]
    ]
  },
  {
    id: 'bademalti-sok',
    name: 'Bademaltı & Karakol Yan Sokağı',
    neighborhood: 'Caferağa',
    lightingStatus: 'moderate',
    lightingScore: 54,
    livelinessStatus: 'deserted',
    livelinessScore: 35,
    ratingCount: 22,
    lastReportedAt: '5 saat önce',
    isSufficientData: true,
    isDemoData: true,
    tags: ['Bazı Lambalar Yanmıyor', 'Akşam Saatlerinde Sessiz'],
    coordinates: [
      [40.9882, 29.0315],
      [40.9865, 29.0295],
      [40.9855, 29.0282]
    ]
  },
  {
    id: 'ferit-tek-sok',
    name: 'Ferit Tek Sokak',
    neighborhood: 'Moda',
    lightingStatus: 'dim',
    lightingScore: 41,
    livelinessStatus: 'deserted',
    livelinessScore: 29,
    ratingCount: 19,
    lastReportedAt: 'Dün gece',
    isSufficientData: true,
    isDemoData: true,
    tags: ['Ağaç Altı Gölgeli', 'Az Yaya'],
    coordinates: [
      [40.9835, 29.0278],
      [40.9820, 29.0295],
      [40.9805, 29.0285]
    ]
  },
  {
    id: 'dalga-sok',
    name: 'Dalga Sokak (Kıyı Bağı)',
    neighborhood: 'Moda',
    lightingStatus: 'moderate',
    lightingScore: 50,
    livelinessStatus: 'deserted',
    livelinessScore: 32,
    ratingCount: 14,
    lastReportedAt: '2 gün önce',
    isSufficientData: false, // demonstrates insufficient data display!
    isDemoData: true,
    tags: ['Yeterli Veri Yok', 'Kıyı Geçişi'],
    coordinates: [
      [40.9815, 29.0272],
      [40.9802, 29.0250],
      [40.9785, 29.0245]
    ]
  }
];

export const INITIAL_EVALUATIONS: StreetEvaluation[] = [
  {
    id: 'eval-1',
    streetId: 'bahariye-cad',
    streetName: 'Bahariye Caddesi',
    lighting: 'bright',
    liveliness: 'busy',
    comment: 'Tramvay yolu boyunca dükkanlar ve lambalar açık, gece 01:00 civarı da oldukça hareketli.',
    createdAt: '2026-11-07 22:15',
    isSampleData: true
  },
  {
    id: 'eval-2',
    streetId: 'resit-efendi-sok',
    streetName: 'Reşit Efendi Çıkmazı',
    lighting: 'dim',
    liveliness: 'deserted',
    comment: '2 sokak lambası yanmıyor, inşaat iskelesi gölge yapıyor. Bahariye tarafından dolaşmak daha rahat.',
    createdAt: '2026-11-07 19:40',
    isSampleData: true
  },
  {
    id: 'eval-3',
    streetId: 'moda-cad-1',
    streetName: 'Moda Caddesi (Kuzey)',
    lighting: 'bright',
    liveliness: 'busy',
    comment: 'Açık fırınlar ve kahveciler sayesinde kaldırım aydınlık ve insanlar var.',
    createdAt: '2026-11-07 21:05',
    isSampleData: true
  },
  {
    id: 'eval-4',
    streetId: 'halitaga-cad',
    streetName: 'Halitağa Caddesi',
    lighting: 'bright',
    liveliness: 'busy',
    comment: 'Ders çalışan öğrenciler ve açık mekanlar çok, ferah hissediliyor.',
    createdAt: '2026-11-07 21:50',
    isSampleData: true
  }
];

export const NIGHT_BUSINESSES: Business[] = [
  {
    id: 'biz-1',
    name: 'Kadıköy Rıhtım 7/24 Çorbacısı & Dürüm',
    category: 'soup',
    address: 'Rıhtım Cad. No: 14, Caferağa / Kadıköy',
    openHours: '24 Saat Açık',
    isVerifiedOpen: true,
    isSponsored: false,
    coordinates: [40.9909, 29.0240],
    phone: '0216 330 XX XX',
    description: 'Sabaha kadar açık, personel ve müşteri sirkülasyonu yüksek, önü aydınlatmalı.'
  },
  {
    id: 'biz-2',
    name: 'Moda Gece Fırını & Taş Fırın Simit',
    category: 'bakery',
    address: 'Moda Cad. No: 62, Caferağa',
    openHours: '24 Saat Açık (03:00 taze simit)',
    isVerifiedOpen: true,
    isSponsored: false,
    coordinates: [40.9848, 29.0280],
    phone: '0216 345 XX XX',
    description: 'Gece boyunca vitrin ışıkları açık, fırın çalışanları mevcut.'
  },
  {
    id: 'biz-3',
    name: 'Kahve Dünyası — Bahariye Sanat Durağı',
    category: 'cafe',
    address: 'Bahariye Cad. No: 48, Caferağa',
    openHours: '07:30 – 01:30',
    isVerifiedOpen: true,
    isSponsored: false,
    coordinates: [40.9872, 29.0319],
    phone: '0216 418 XX XX',
    description: 'Süreyya Operası karşısı. Geniş aydınlatmalı teras alanı.'
  },
  {
    id: 'biz-4',
    name: 'GetirÇarşı / 7-24 Şok Market Ekspres',
    category: 'market',
    address: 'Söğütlüçeşme Cad. No: 88, Osmanağa',
    openHours: '24 Saat Açık',
    isVerifiedOpen: true,
    isSponsored: false,
    coordinates: [40.9901, 29.0272],
    phone: '0216 349 XX XX',
    description: '24 saat nöbetçi açık market, güvenlik kamerası ve cadde aydınlatması.'
  },
  {
    id: 'biz-5',
    name: 'Kadıköy Atatürk Kız Öğrenci Yurdu (KYK)',
    category: 'dorm',
    address: 'Dr. Esat Işık Cad. No: 28, Caferağa',
    openHours: '24 Saat Güvenlik & Danışma',
    isVerifiedOpen: true,
    isSponsored: false,
    coordinates: [40.9842, 29.0305],
    phone: '0216 414 XX XX',
    description: '24 saat açık güvenlik nizamiye noktası, çevre aydınlatması ve kameralı bölge.'
  },
  {
    id: 'biz-6',
    name: 'EspressoLab Moda (Kültür & Çalışma)',
    category: 'cafe',
    address: 'Moda Cad. No: 104, Moda',
    openHours: '08:00 – 01:00',
    isVerifiedOpen: true,
    isSponsored: true,
    sponsorNote: 'Topluluk Destekçisi İşletme (Rota puanlamasını etkilemez)',
    coordinates: [40.9822, 29.0276],
    phone: '0216 550 XX XX',
    description: 'Gece geç saatlere kadar üniversite öğrencileri için açık çalışma salonu ve aydınlık bahçe.'
  },
  {
    id: 'biz-7',
    name: 'Kadıköy Nöbetçi Çiçekçi & Büfe',
    category: '24h',
    address: 'Altıyol Boğa Meydanı No: 2',
    openHours: '24 Saat Açık',
    isVerifiedOpen: true,
    isSponsored: false,
    coordinates: [40.9896, 29.0301],
    description: 'Meydanda 24 saat açık ve ışıklandırılmış büfe noktası.'
  },
  {
    id: 'biz-8',
    name: 'Özel Kadıköy Üniversite Erkek Konukevi',
    category: 'dorm',
    address: 'Halitağa Cad. No: 42, Osmanağa',
    openHours: '24 Saat Güvenlikli Giriş',
    isVerifiedOpen: true,
    isSponsored: false,
    coordinates: [40.9914, 29.0278],
    description: 'Öğrenci yurdu girişinde sürekli görevli ve dış aydınlatma.'
  }
];

export const INITIAL_WARNINGS: CommunityWarning[] = [
  {
    id: 'warn-1',
    category: 'broken_light',
    categoryLabel: 'Sokak lambası çalışmıyor',
    streetName: 'Reşit Efendi Çıkmazı',
    coordinates: [40.9888, 29.0260],
    description: 'Köşe başındaki 2 sokak lambası yanmıyor, ara sokak gölgede kalıyor.',
    createdAt: '35 dakika önce',
    timestamp: Date.now() - 35 * 60 * 1000,
    confirmationsCount: 4,
    isVerified: false,
    isSampleData: true,
  },
  {
    id: 'warn-2',
    category: 'roadwork',
    categoryLabel: 'Yol çalışması var',
    streetName: 'Bademaltı Sokak',
    coordinates: [40.9865, 29.0295],
    description: 'Kaldırımda İSKİ altyapı kazısı mevcut, yaya geçişi daralmış.',
    createdAt: '2 saat önce',
    timestamp: Date.now() - 2 * 60 * 60 * 1000,
    confirmationsCount: 6,
    isVerified: true,
    isSampleData: true,
  },
  {
    id: 'warn-3',
    category: 'deserted',
    categoryLabel: 'Sokak çok ıssız',
    streetName: 'Ferit Tek Sokak',
    coordinates: [40.9820, 29.0295],
    description: 'Gece 23:00 sonrasında dükkanlar kapalı ve yaya akışı yok.',
    createdAt: '4 saat önce',
    timestamp: Date.now() - 4 * 60 * 60 * 1000,
    confirmationsCount: 3,
    isVerified: false,
    isSampleData: true,
  },
  {
    id: 'warn-4',
    category: 'bright_positive',
    categoryLabel: 'Olumlu aydınlatma bildirimi',
    streetName: 'Bahariye Caddesi',
    coordinates: [40.9868, 29.0322],
    description: 'Tarihi tramvay hattı boyunca LED aydınlatmalar ve vitrinler açık.',
    createdAt: '15 dakika önce',
    timestamp: Date.now() - 15 * 60 * 1000,
    confirmationsCount: 12,
    isVerified: true,
    isSampleData: true,
  },
  {
    id: 'warn-5',
    category: 'closed_sidewalk',
    categoryLabel: 'Kaldırım kapalı',
    streetName: 'Dalga Sokak Kıyı Geçişi',
    coordinates: [40.9802, 29.0250],
    description: 'Bina tadilat iskelesi nedeniyle yaya kaldırımı geçici olarak kapalı.',
    createdAt: '3 gün önce',
    timestamp: Date.now() - 3 * 24 * 60 * 60 * 1000, // Demonstrates older / decay display!
    confirmationsCount: 2,
    isVerified: false,
    isSampleData: true,
  }
];


