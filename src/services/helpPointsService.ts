import { HelpPoint } from '../types';
import { calculateDistanceMeters, calculateWalkingDurationMinutes } from './routeService';

export const VERIFIED_HELP_POINTS: HelpPoint[] = [
  {
    id: 'hp-police-rihtim',
    name: 'İskele Polis Merkezi Amirliği',
    category: 'police',
    categoryLabel: 'Polis Merkezi',
    address: 'Rıhtım Cad. No: 28, Caferağa / Kadıköy (Vapur İskelesi Karşısı)',
    openStatus: 'open_24h',
    openStatusLabel: '24 Saat Açık & Görevli Mevcut',
    coordinates: [40.9915, 29.0238],
    phone: '0216 336 01 50',
    description: 'Resmi polis karakolu. Gece boyunca aydınlatmalı, güvenlikli ve nöbetçi memurlar bulunmaktadır.'
  },
  {
    id: 'hp-police-moda',
    name: 'Moda Polis Noktası & Devriye Birimi',
    category: 'police',
    categoryLabel: 'Polis Noktası',
    address: 'Moda Cad. No: 82, Moda / Caferağa',
    openStatus: 'open_24h',
    openStatusLabel: '24 Saat Açık & Görevli Mevcut',
    coordinates: [40.9832, 29.0276],
    phone: '112',
    description: 'Moda ana caddesi üzerinde sabit devriye ve güvenlik noktası.'
  },
  {
    id: 'hp-hospital-florence',
    name: 'Kadıköy Florence Nightingale Hastanesi (Acil Servis)',
    category: 'hospital',
    categoryLabel: 'Hastane / Acil Servis',
    address: 'Bağdat Cad. No: 63, Kızıltoprak / Kadıköy',
    openStatus: 'open_24h',
    openStatusLabel: '7/24 Kesintisiz Acil Servis',
    coordinates: [40.9855, 29.0410],
    phone: '0216 450 03 03',
    description: '7/24 açık acil servis, ambulans girişi, güvenlik personeli ve sürekli ışıklandırılmış alan.'
  },
  {
    id: 'hp-hospital-haydarpasa',
    name: 'Haydarpaşa Numune Eğt. ve Arş. Hastanesi (Acil)',
    category: 'hospital',
    categoryLabel: 'Devlet Hastanesi Acil',
    address: 'Tıbbiye Cad. No: 23, Üsküdar / Kadıköy Sınırı',
    openStatus: 'open_24h',
    openStatusLabel: '7/24 Kesintisiz Acil Servis',
    coordinates: [40.9990, 29.0235],
    phone: '0216 542 32 32',
    description: 'Bölgenin en büyük kamu hastanesi acil servisi; 24 saat aktif personel ve polis noktası.'
  },
  {
    id: 'hp-pharmacy-sogutlucesme',
    name: 'Söğütlüçeşme Nöbetçi Eczanesi',
    category: 'pharmacy',
    categoryLabel: 'Nöbetçi Eczane',
    address: 'Söğütlüçeşme Cad. No: 114, Osmanağa',
    openStatus: 'open_24h',
    openStatusLabel: 'Gece Nöbetçi (Teyitli)',
    coordinates: [40.9902, 29.0275],
    phone: '0216 345 12 34',
    description: 'Ana cadde üzerinde ışıklı nöbetçi eczane. Kapısında aydınlatma ve kamera sistemi mevcuttur.'
  },
  {
    id: 'hp-gas-sogutlucesme',
    name: 'Shell Söğütlüçeşme 7/24 İstasyonu & Market',
    category: 'gas_station',
    categoryLabel: '24 Saat Açık İstasyon',
    address: 'Fahrettin Kerim Gökay Cad. No: 12, Söğütlüçeşme',
    openStatus: 'open_24h',
    openStatusLabel: '24 Saat Açık Hizmet',
    coordinates: [40.9912, 29.0385],
    phone: '0216 418 00 20',
    description: 'Gece boyunca personeli bulunan, projektör aydınlatmalı ve güvenlik kameralı akaryakıt istasyonu.'
  },
  {
    id: 'hp-dorm-ataturk',
    name: 'Kadıköy Atatürk KYK Kız Öğrenci Yurdu Nizamiyesi',
    category: 'dorm_security',
    categoryLabel: 'Öğrenci Yurdu Güvenlik',
    address: 'Dr. Esat Işık Cad. No: 28, Caferağa',
    openStatus: 'open_24h',
    openStatusLabel: '24 Saat Güvenlik Personeli',
    coordinates: [40.9842, 29.0305],
    phone: '0216 414 10 20',
    description: '24 saat resmi güvenlik personeli olan nizamiyeli kamu yurdu; ön cephesi güçlü projektörlerle aydınlatılmıştır.'
  },
  {
    id: 'hp-cafe-rihtim',
    name: 'Kadıköy Rıhtım 7/24 Çorbacısı & Dinlenme',
    category: 'cafe_24h',
    categoryLabel: '7/24 Açık Restoran',
    address: 'Rıhtım Cad. No: 14, Caferağa / Kadıköy',
    openStatus: 'open_24h',
    openStatusLabel: '24 Saat Açık',
    coordinates: [40.9909, 29.0240],
    phone: '0216 330 40 50',
    description: 'Gece boyunca müşteri ve personel sirkülasyonu yüksek, cadde üzeri açık ve ışıklı işletme.'
  },
  {
    id: 'hp-espressolab-moda',
    name: 'EspressoLab Moda Açık Çalışma Alanı',
    category: 'cafe_24h',
    categoryLabel: 'Gece Açık Kafe',
    address: 'Moda Cad. No: 104, Moda',
    openStatus: 'open_verified',
    openStatusLabel: 'Gece 01:30\'a Kadar Açık',
    coordinates: [40.9822, 29.0276],
    phone: '0216 550 12 34',
    description: 'Üniversite öğrencilerinin yoğun bulunduğu açık çalışma salonu ve aydınlık bahçe.'
  },
  {
    id: 'hp-unverified-venue',
    name: 'Moda Çıkmazı Büfe & Dinlenme Noktası',
    category: 'cafe_24h',
    categoryLabel: 'Büfe / İşletme',
    address: 'Ferit Tek Sok. No: 8, Moda',
    openStatus: 'unverified_hours',
    openStatusLabel: 'Açılış Bilgisi Doğrulanamadı',
    coordinates: [40.9818, 29.0288],
    description: 'Gece saatlerindeki çalışma durumu belediye veya işletme tarafından doğrulanmamıştır.'
  }
];

// Calculate sorted help points based on distance from user coordinates
export function getNearbyHelpPoints(
  userCoord: [number, number],
  categoryFilter: string = 'all'
): HelpPoint[] {
  const pointsWithDist = VERIFIED_HELP_POINTS.map((hp) => {
    const distanceMeters = calculateDistanceMeters(userCoord, hp.coordinates);
    const walkingMinutes = calculateWalkingDurationMinutes(distanceMeters);
    return {
      ...hp,
      distanceMeters,
      walkingMinutes,
    };
  });

  // The supplied places are Kadıköy demo records, not a city-wide verified directory.
  // Never surface remote sample points as if they were nearby verified services.
  const localPilot = pointsWithDist.filter((hp) => hp.distanceMeters <= 3000);
  const filtered = categoryFilter === 'all'
    ? localPilot
    : localPilot.filter((hp) => hp.category === categoryFilter);

  // Sort by closest distance first
  return filtered.sort((a, b) => (a.distanceMeters ?? 0) - (b.distanceMeters ?? 0));
}

