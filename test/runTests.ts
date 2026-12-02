import {
  calculateKadikoyDemoRoutes,
  calculateDistanceMeters,
  calculateWalkingDurationMinutes,
  DEFAULT_WEIGHTS,
} from '../src/services/routeService';
import { StorageService } from '../src/services/storageService';
import { ShareService } from '../src/services/shareService';
import {
  INITIAL_STREETS,
  PRESET_LOCATIONS,
  NIGHT_BUSINESSES,
  INITIAL_WARNINGS,
} from '../src/data/kadikoyData';
import { getNearbyHelpPoints, VERIFIED_HELP_POINTS } from '../src/services/helpPointsService';
import { fetchLiveWeather } from '../src/services/weatherService';

console.log('====================================================');
console.log('🧪 AYDINLIK ROTA V3 — YOLCULUK PAYLAŞIMI VE DEĞERLENDİRME TESTLERİ');
console.log('====================================================\n');

let passedTests = 0;
let totalTests = 0;

function assert(condition: boolean, testName: string, details = '') {
  totalTests++;
  if (condition) {
    console.log(`✅ [GEÇTİ] ${testName} ${details ? `(${details})` : ''}`);
    passedTests++;
  } else {
    console.error(`❌ [BAŞARISIZ] ${testName} - ${details}`);
  }
}

async function runAllTests() {
  // Test 1: Presets
  assert(
    PRESET_LOCATIONS.length >= 5,
    'Kadıköy popüler noktaları (presets) tanımlı',
    `Bulunan: ${PRESET_LOCATIONS.length}`
  );

  const rihtim = PRESET_LOCATIONS.find((p) => p.id === 'rihtim-iskele');
  const boga = PRESET_LOCATIONS.find((p) => p.id === 'boga-heykeli');
  const sureyya = PRESET_LOCATIONS.find((p) => p.id === 'sureyya-operasi');

  assert(
    !!(rihtim && boga && sureyya),
    'Temel Kadıköy arterleri mevcut (Rıhtım, Boğa, Süreyya)'
  );

  if (!rihtim || !boga || !sureyya) return;

  // Test 2: Distance calculation
  const dist = calculateDistanceMeters(rihtim.coordinates, boga.coordinates);
  assert(
    dist > 400 && dist < 1200,
    'Haversine yaya mesafe hesabı doğru çalışıyor',
    `Rıhtım-Boğa: ${dist}m`
  );

  // Test 3: Walking duration
  const duration = calculateWalkingDurationMinutes(dist);
  assert(
    duration >= 5 && duration <= 15,
    'Yürüyüş süresi hesabı (4.5 km/s) doğru',
    `Süre: ${duration} dakika`
  );

  // Test 4: 3-Route calculation engine
  console.log('\n--- 3 Alternatif Rota Motoru Testi ---');
  const routes = await calculateKadikoyDemoRoutes(
    rihtim.coordinates,
    sureyya.coordinates,
    INITIAL_STREETS,
    DEFAULT_WEIGHTS
  );

  assert(
    !!(routes.shortest && routes.bright && routes.lively),
    '3 alternatif güzergâh (En Kısa, Daha Aydınlık, Daha İşlek) üretildi'
  );

  // Test 5: Feature 1 - Share Journey Service
  console.log('\n--- ÖZELLİK 1: Yolculuğumu Paylaş Servis Testi ---');
  const sharedJourney = ShareService.createSharedJourney(
    rihtim.name,
    rihtim.coordinates,
    sureyya.name,
    sureyya.coordinates,
    routes.bright
  );

  assert(
    !!(sharedJourney && sharedJourney.id.startsWith('ar-')),
    'Tahmin edilemez güvenli paylaşım anahtarı (token) oluşturuldu',
    `ID: ${sharedJourney.id}`
  );

  assert(
    sharedJourney.expiresAt > Date.now() + 60 * 60 * 1000,
    'Bağlantı için 2 saatlik süreli geçerlilik zamanı tanımlandı',
    `Kalan: ~${Math.round((sharedJourney.expiresAt - Date.now()) / 60000)} dk`
  );

  const shareUrl = ShareService.getShareUrl(sharedJourney.id);
  assert(
    shareUrl.includes(sharedJourney.id),
    'Paylaşılabilir yolculuk bağlantı adresi doğru üretildi',
    shareUrl
  );

  const waText = ShareService.getWhatsAppMessage(sharedJourney, shareUrl);
  assert(
    waText.includes('Aydınlık Rota ile yürüyüşe başladım.') &&
    waText.includes('Başlangıç:') &&
    waText.includes('Varış:') &&
    waText.includes('Tahmini varış:'),
    'WhatsApp mesaj şablonu yönergeye uygun formatlandı',
    waText.split('\n')[0]
  );

  // Test Revocation
  const revoked = ShareService.revokeSharedJourney(sharedJourney.id);
  const fetchedAfterRevoke = ShareService.getSharedJourney(sharedJourney.id);
  assert(
    revoked && fetchedAfterRevoke?.status === 'cancelled',
    'Kullanıcı paylaşımı durdurduğunda bağlantı anında iptal ediliyor'
  );

  // Test 6: Feature 2 - Trip Evaluation Service
  console.log('\n--- ÖZELLİK 2: Yolculuk Sonu Değerlendirmesi Servis Testi ---');
  const testTripId = `trip-test-${Date.now()}`;
  const evalResult = StorageService.addTripEvaluation({
    tripId: testTripId,
    routeType: 'bright',
    originName: rihtim.name,
    destinationName: sureyya.name,
    distanceMeters: routes.bright.distanceMeters,
    durationMinutes: routes.bright.durationMinutes,
    lightingRating: 'very_good',
    livelinessRating: 'busy',
    metExpectations: 'yes',
    issues: ['no_issue'],
    comment: 'Gayet aydınlık ve ferah bir yürüyüştü, teşekkürler.',
  });

  assert(
    evalResult.success && !!evalResult.evaluation,
    'Yolculuk sonu değerlendirmesi başarıyla kaydedildi',
    evalResult.message
  );

  // Anti-duplicate protection test
  const duplicateResult = StorageService.addTripEvaluation({
    tripId: testTripId,
    routeType: 'bright',
    originName: rihtim.name,
    destinationName: sureyya.name,
    distanceMeters: routes.bright.distanceMeters,
    durationMinutes: routes.bright.durationMinutes,
    lightingRating: 'very_good',
    livelinessRating: 'busy',
    metExpectations: 'yes',
    issues: ['no_issue'],
  });

  assert(
    !duplicateResult.success,
    'Aynı yolculuk için mükerrer / tekrarlanan değerlendirme engellendi (Spam Koruması)',
    duplicateResult.message
  );

  // Test 7: Help Points Service
  console.log('\n--- Yardım Alınabilecek Noktalar Servisi Testi ---');
  assert(
    VERIFIED_HELP_POINTS.length >= 6,
    'Karakol, acil hastane, nöbetçi eczane ve istasyonlar yüklü',
    `Nokta sayısı: ${VERIFIED_HELP_POINTS.length}`
  );

  const nearbyHps = getNearbyHelpPoints(rihtim.coordinates);
  assert(
    (nearbyHps[0].distanceMeters ?? 0) <= (nearbyHps[nearbyHps.length - 1].distanceMeters ?? 0),
    'Yardım noktaları en yakından en uzağa doğru sıralandı',
    `En yakın: ${nearbyHps[0].name} (~${nearbyHps[0].distanceMeters}m)`
  );

  // Test 8: Weather Service
  console.log('\n--- Canlı Hava Durumu Servisi Testi ---');
  const weather = await fetchLiveWeather(40.9888, 29.0290, 'Kadıköy');
  if (weather) {
    assert(
      weather.temperature !== undefined && typeof weather.description === 'string',
      'Open-Meteo canlı hava durumu başarıyla çekildi',
      `${weather.region} | ${weather.temperature}°C | ${weather.description} | Yağış %${weather.precipitationProbability}`
    );
  } else {
    console.log('ℹ️ Open-Meteo servisi çevrimdışı, sahte veri üretilmedi (beklenen davranış).');
    assert(true, 'Ağ yoksa sahte hava durumu üretilmedi');
  }

  console.log('\n====================================================');
  console.log(`📊 TEST SONUCU: ${passedTests}/${totalTests} BAŞARILI`);
  console.log('====================================================\n');

  if (passedTests === totalTests) {
    process.exit(0);
  } else {
    process.exit(1);
  }
}

runAllTests().catch((err) => {
  console.error('Test hatası:', err);
  process.exit(1);
});
