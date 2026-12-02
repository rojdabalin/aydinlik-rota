import { calculateAlternativeRoutes, calculateDistanceMeters, calculateWalkingDurationMinutes, DEFAULT_WEIGHTS } from '../src/services/routeService.js';
import { StorageService } from '../src/services/storageService.js';
import { INITIAL_STREETS, PRESET_LOCATIONS, NIGHT_BUSINESSES } from '../src/data/kadikoyData.js';

console.log('====================================================');
console.log('🧪 AYDINLIK ROTA — OTOMATİK ENTEGRASYON VE MANTIK TESTLERİ');
console.log('====================================================\n');

let passedTests = 0;
let totalTests = 0;

function assert(condition, testName, details = '') {
  totalTests++;
  if (condition) {
    console.log(`✅ [GEÇTİ] ${testName}`);
    passedTests++;
  } else {
    console.error(`❌ [BAŞARISIZ] ${testName} - ${details}`);
  }
}

async function runAllTests() {
  // Test 1: Preset locations exist and have coordinates
  assert(
    PRESET_LOCATIONS.length >= 5,
    'Kadıköy popüler noktaları (presets) tanımlı',
    `Bulunan nokta sayısı: ${PRESET_LOCATIONS.length}`
  );

  const rihtim = PRESET_LOCATIONS.find(p => p.id === 'rihtim-iskele');
  const boga = PRESET_LOCATIONS.find(p => p.id === 'boga-heykeli');
  const sureyya = PRESET_LOCATIONS.find(p => p.id === 'sureyya-operasi');
  assert(rihtim && boga && sureyya, 'Temel Kadıköy arterleri mevcut (Rıhtım, Boğa, Süreyya)');

  // Test 2: Distance calculation
  const dist = calculateDistanceMeters(rihtim.coordinates, boga.coordinates);
  assert(
    dist > 400 && dist < 1200,
    'Mesafe hesaplama formülü (Haversine) gerçekçi sonuç üretiyor',
    `Rıhtım-Boğa mesafesi: ${dist}m`
  );

  // Test 3: Walking duration calculation
  const duration = calculateWalkingDurationMinutes(dist);
  assert(
    duration >= 5 && duration <= 15,
    'Yürüyüş süresi hesabı (4.5 km/s) doğru çalışıyor',
    `Hesaplanan süre: ${duration} dakika`
  );

  // Test 4: Route calculation engine returns both Shortest and Bright routes
  console.log('\n--- Rota Hesaplama Motoru Testi ---');
  const routes = await calculateAlternativeRoutes(
    rihtim.coordinates,
    sureyya.coordinates,
    INITIAL_STREETS,
    DEFAULT_WEIGHTS
  );

  assert(
    routes.shortest && routes.bright,
    'Her iki alternatif rota (En Kısa ve Aydınlık) üretildi'
  );

  assert(
    routes.shortest.coordinates.length > 2,
    'En Kısa Rota gerçek sokak koordinat geometrisi içeriyor',
    `Nokta sayısı: ${routes.shortest.coordinates.length}`
  );

  assert(
    routes.bright.coordinates.length > 2,
    'Aydınlık Rota gerçek sokak koordinat geometrisi içeriyor',
    `Nokta sayısı: ${routes.bright.coordinates.length}`
  );

  assert(
    routes.bright.lightingScore >= routes.shortest.lightingScore,
    'Aydınlık Rota aydınlatma skoru en kısa rotaya eşit veya daha yüksek',
    `Aydınlık: ${routes.bright.lightingScore} vs Kısa: ${routes.shortest.lightingScore}`
  );

  assert(
    routes.bright.diffMinutes >= 0,
    'Süre farkı hesaplaması negatif değil',
    `Fark: ${routes.bright.diffMinutes} dakika`
  );

  // Test 5: Night Businesses data integrity
  console.log('\n--- Gece Açık İşletmeler Katmanı Testi ---');
  assert(
    NIGHT_BUSINESSES.length >= 6,
    'Gece açık işletmeler katmanı yüklü',
    `İşletme sayısı: ${NIGHT_BUSINESSES.length}`
  );

  const soupPlace = NIGHT_BUSINESSES.find(b => b.category === 'soup');
  const dorm = NIGHT_BUSINESSES.find(b => b.category === 'dorm');
  const sponsored = NIGHT_BUSINESSES.find(b => b.isSponsored);

  assert(soupPlace && dorm, 'Farklı işletme kategorileri (çorbacı, yurt) mevcut');
  assert(
    sponsored && sponsored.sponsorNote,
    'Sponsorlu işletme şeffaf olarak etiketlenmiş',
    sponsored ? sponsored.name : ''
  );

  // Test 6: Streets ratings and data sufficiency
  console.log('\n--- Sokak Verisi ve Yeterlilik Testi ---');
  const insufficientStreet = INITIAL_STREETS.find(s => !s.isSufficientData);
  assert(
    insufficientStreet !== undefined,
    'Değerlendirmesi az sokak "Yeterli Veri Yok" olarak işaretlenmiş (Otomatik tehlikeli sayılmıyor)',
    insufficientStreet ? insufficientStreet.name : ''
  );

  console.log('\n====================================================');
  console.log(`📊 TEST SONUCU: ${passedTests}/${totalTests} BAŞARILI`);
  console.log('====================================================');

  if (passedTests === totalTests) {
    process.exit(0);
  } else {
    process.exit(1);
  }
}

runAllTests().catch(err => {
  console.error('Test hatası:', err);
  process.exit(1);
});

