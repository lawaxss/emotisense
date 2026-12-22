# EmotiSense kurulum

Üç sayfa var:

- `index.html`: öğrenci sayfası (kamera, duygu tahmini, destek, rehbere bildirim, nefes egzersizi)
- `rehber.html`: rehber paneli (bekleyen talepler, anonim mesaj, servis saatleri, CSV)
- `randevu.html`: rehberlik servisi sayfası (saatler, kodlu randevu, mesaj kontrolü)

## 1. Hemen denemek için (Firebase gerekmez)

`js/config.js` içinde `MOD: 'yerel'` yazıyor. Bu modda öğrenci sayfası ile rehber paneli aynı tarayıcıda, iki ayrı sekmede birlikte çalışır.

1. Klasörde terminal aç ve `python3 -m http.server 8000` yaz.
2. Bir sekmede `http://localhost:8000/rehber.html`, diğerinde `http://localhost:8000/index.html` aç.
3. Öğrenci sayfasında bildirim gönder, rehber panelinde talebi gör, mesaj yaz.

Kameranın olmadığı yerde ya da sunumda `index.html?demo=1` adresini aç. Kırmızı bir uyarı çıkar ve duygular düğmelerle gösterilir. Bu gerçek analiz değildir, sadece ekranları göstermek içindir.

Dosyaya çift tıklayıp açmak (`file://`) bazı tarayıcılarda sekmeler arası bağlantıyı bozar. Yukarıdaki yöntemi ya da GitHub Pages'i kullan.

## 2. Gerçek kullanım (Firebase)

Öğrenci ve rehber farklı cihazlardan bağlanacaksa Firebase gerekir. Ücretsiz plan yeter.

1. https://console.firebase.google.com adresinde **Proje ekle**. Adı `emotisense` olsun, Google Analytics'i kapat.
2. **Realtime Database** oluştur. Konum olarak Avrupa'yı seç, **kilitli mod** ile başlat.
3. Realtime Database içinde **Kurallar** sekmesine `firebase-kurallari.json` dosyasının tamamını yapıştır ve **Yayınla**'ya bas.
4. **Authentication** bölümünü aç, **E-posta/Şifre** yöntemini etkinleştir. **Kullanıcılar** sekmesinde rehber öğretmen için bir kullanıcı ekle. Ayarlardan yeni kayıt oluşturmaya izin veren seçeneği kapat, böylece kimse kendine hesap açamaz.
5. Authentication ayarlarında **Yetkili alan adları** listesine `lawaxss.github.io` ekle.
6. Proje ayarlarında **Web uygulaması** (`</>`) ekle. Çıkan `apiKey`, `authDomain`, `databaseURL`, `projectId`, `appId` değerlerini `js/config.js` içindeki `firebase` bölümüne yaz ve `MOD: 'firebase'` yap.
7. Dosyaların hepsini GitHub'daki `emotisense` deposuna yükle. Pages zaten açık.

`apiKey`'in kodda görünmesi normaldir. Asıl koruma 3. adımdaki kurallardır.

## 3. Veri ne saklıyor?

Firebase'e yalnızca şunlar yazılır: rastgele kod (K-7QX4 gibi), zaman, durum (bekliyor, görüldü, kapandı) ve rehberin yazdığı mesajlar. Ad, sınıf (ayar kapalıysa), duygu etiketi, görüntü ve ses yazılmaz. Kurallar başka alan yazılmasına izin vermez.

Sınıf düzeyi sorusu `js/config.js` içinde `SINIF_DUZEYI_SOR: false` ile kapalıdır. Hocadan ve gerekirse MEB'den onay gelmeden açma.

## 4. Okul interneti CDN'i engellerse

Yüz modeli dosyaları internetten iner. Okul engellerse:

1. `face-api.min.js` dosyasını `js/` klasörüne, model dosyalarını (`tiny_face_detector_*` ve `face_expression_*`) `models/` klasörüne koy.
2. `js/config.js` içinde `KUTUPHANE_ADRESLERI` listesinin başına `'js/face-api.min.js'`, `MODEL_ADRESLERI` listesinin başına `'models'` ekle.

## 5. Bilinen sınırlar

- Gerçek yüz modeli bu ortamda denenemedi (internet yoktu). Kamera akışı ve ekran mantığı sahte modelle, Firebase akışı sahte SDK ile doğrulandı. Gerçek kamerayla ve gerçek Firebase hesabıyla bir kez denemek gerekir.
- Aynı öğrenci birden çok bildirim gönderirse her biri ayrı kod alır. Sistem kimlik tutmadığı için "bildirim gönderen farklı öğrenci sayısı" kesin bilinemez, talep sayısı bilinir. Rapordaki H3 hesabında bunu belirt.
- Kod üretmeyi sınırlayan bir koruma yok. Birisi sürekli bildirim gönderirse panel dolar. Gerekirse sonradan eklenir.
- Seans sonu öz bildirim formu MEB onaylı kâğıt form olarak kalıyor, uygulamada yok.
- Arduino bağlantısı yalnızca Chrome ve Edge'de çalışır.
