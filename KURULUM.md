# Aydınlık Rota İstanbul sürümü — Mac için kurulum

**Önce çalışan uygulamanın Terminal ekranında Control + C yapın.** 

1. İndirilen ZIP'i `İndirilenler` klasörüne koyun.
2. Terminal'i açıp aşağıdaki üç komutu sırayla çalıştırın. Var olan Aydınlık Rota dosyalarınızdan bir yedek alınır ve GitHub `.git` klasörü korunur.

```bash
cd ~/Documents
cp -R aydinlik-rota-github aydinlik-rota-github-eski-yedek
unzip -o ~/Downloads/aydinlik-rota-istanbul.zip -d ~/Documents/aydinlik-rota-github
```

3. Antigravity'de `~/Documents/aydinlik-rota-github` klasörünü açın.
4. Terminal'de şu komutu çalıştırın:

```bash
npm ci
npm run dev -- -p 3001
```

5. Safari'den `http://localhost:3001` açın. Başlangıç/varış kutusundan adres arayın, GPS kullanın veya **Haritaya dokunarak seç** seçeneğini kullanın.
6. **Yaya Rotası Oluştur** seçeneğine basın. Örneğin Şile Merkez → Şile'deki başka bir sokak veya Üsküdar Meydanı → Kadıköy Rıhtım deneyin.

Not: İstanbul içindeki bütün noktalar seçilebilir; yaya rota sunucusu gerçek bir yürüyüş yolu bulamazsa hatalı düz çizgi çizmez. Üretim kullanımı için demo servisler yerine profesyonel altyapı gerekir.

Değişiklikleri doğruladıktan sonra GitHub Desktop'ta commit ve Push origin yapabilirsiniz.
