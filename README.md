# Aydınlık Rota — İstanbul geneli yaya rota prototipi

İstanbul genelinde GPS, haritadan seçme ve **Ara** ile adres/mekân seçme; Valhalla pedestrian API üzerinden gerçek yol ağına dayalı güzergâh.

## Başlat

```bash
npm ci
npm run dev -- -p 3001
```

Tarayıcıdan http://localhost:3001 adresine gidin. Başlangıç ve varış seçtikten sonra **Yaya Rotası Oluştur** seçin.

## Şeffaflık ve sınırlar

- Valhalla FOSSGIS genel demo sunucusu yalnızca test/eğitim amaçlıdır. Kota, kesinti ve değişen yollar mümkündür. Production için `VALHALLA_URL` ortam değişkeni ile yönetilen veya öz barındırılan sunucu önerilir.
- Nominatim arama servisi sadece kullanıcı **Ara** dediğinde çağrılır, otomatik tamamlama yapılmaz. Tek süreç içinde istek limiti vardır. Üretim için bağımsız geocoding hizmeti gerekir.
- Aydınlık, kalabalıklık ve güvenlik verileri İstanbul çapında doğrulanmamıştır. Gerçek rotalar bu etiketlerle sıralanmaz. Kadıköy pilot verileri önceki prototipten gelir ve haritada varsayılan olarak gizlidir.
- Açık/yürünebilir/güvenli yol garantisi yoktur. Gerçek rota bulunmazsa sahte çizgi gösterilmez.
- Mevcut `Yolculuğumu Paylaş` işlevinin kayıtları localStorage üzerinde olduğundan cihazlar arası canlı paylaşım garantisi yoktur; sunucu veritabanı olmadan prod için kullanılmamalıdır.
- Şehir sınırları koordinat kutusudur; birebir idari sınır değildir.
- npm bağımlılıklarını yayın öncesinde bağımsız güvenlik kontrolünden geçirin.

## Test

`npm run test:istanbul` ve `npx tsc --noEmit`.

© OpenStreetMap contributors / Nominatim. Walking routing: Valhalla (FOSSGIS demo).
