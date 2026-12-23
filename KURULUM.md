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

Firebase'e yalnızca şunlar yazılır: rastgele kod (K-7QX4-M2PA gibi), zaman, durum (bekliyor, görüldü, kapandı), rehberin yazdığı mesajlar, öğrencinin yazdığı mesajlar (yazılı soru açıksa), rehberin ürettiği katılım kodları (P-7QX4M gibi) ve öğrenci yazarsa bildirimdeki katılım kodu. Ad, duygu etiketi, görüntü ve ses yazılmaz. Sınıf düzeyi yalnızca öğrenci kendisi seçerse yazılır (isteğe bağlı). Kurallar başka alan yazılmasına izin vermez.

Sınıf düzeyi sorusu danışman öğretmenin onayıyla açıldı (`js/config.js` içinde `SINIF_DUZEYI_SOR: true`). Öğrenci "Söylemek istemiyorum"u seçerse hiçbir şey yazılmaz. Kapatmak istersen `false` yap.

## 4. Okul interneti CDN'i engellerse

Yüz modeli dosyaları internetten iner. Okul engellerse:

1. `face-api.min.js` dosyasını `js/` klasörüne, model dosyalarını (`tiny_face_detector_*` ve `face_expression_*`) `models/` klasörüne koy.
2. `js/config.js` içinde `KUTUPHANE_ADRESLERI` listesinin başına `'js/face-api.min.js'`, `MODEL_ADRESLERI` listesinin başına `'models'` ekle. Bu iş yapıldı: dosyalar depoda, adresler listenin başında, internet adresleri yedek olarak sonda kaldı. Yazı tipleri de `fonts/` klasöründen yüklenir (Google Fonts kullanılmaz). Lisanslar `fonts/` ve `js/` içindeki metin dosyalarındadır.

## 5. Bilinen sınırlar

- Gerçek yüz modeli bu ortamda denenemedi (internet yoktu). Kamera akışı ve ekran mantığı sahte modelle, Firebase akışı sahte SDK ile doğrulandı. Gerçek kamerayla ve gerçek Firebase hesabıyla bir kez denemek gerekir.
- Aynı öğrenci birden çok bildirim gönderirse her biri ayrı kod alır. Sistem kimlik tutmadığı için "bildirim gönderen farklı öğrenci sayısı" kesin bilinemez, talep sayısı bilinir. Rapordaki H3 hesabında bunu belirt.
- Kod üretmeyi sınırlayan bir koruma yok. Birisi sürekli bildirim gönderirse panel dolar. Gerekirse sonradan eklenir.
- Seans sonu öz bildirim formu MEB onaylı kâğıt form olarak kalıyor, uygulamada yok.

## 6. Yazılı soru ya da dilek (açık, deneme sürecinde)

Öğrenci, aldığı kodla rehber öğretmene adını yazmadan yazılı soru ya da dilek gönderebilir, rehber öğretmen de aynı kodun altından cevap yazar (`js/config.js` içinde `YAZILI_SORU: true`).

**Bu özellik öğrenciye söz verir.** Ekranda "mesajlar anlık izlenmiyor ama rehber öğretmen her okul günü bakar" yazıyor. Bu yüzden panel her okul günü kontrol edilmeli, bir yedek görevli olmalı ve anonim yazıda risk görülürse izlenecek adımlar yazılı olmalı (`EmotiSense_Yazili_Soru_ve_Ihbar_Protokolu`). Protokol rehberlik servisinin onayından geçene kadar özellik deneme amaçlıdır; gerçek öğrencilere duyurulmamalıdır.

Ekranda ayrıca "Adını ya da seni tanıtacak bir bilgi yazma" ve "acil durumda 112" uyarıları görünür. Kapanmış bir talebe yazı gönderilemez.

**Veli formuyla ilişkisi:** İmzalı veli onam formu "yalnızca 'yönlendirme talebi var' bildirimi iletilir" diyor. Yazılı mesaj bu kapsamın dışında kalır; pilotta kullanılacaksa okul ve danışman öğretmenle netleştirilir.

**Kapatmak için:** `js/config.js` içinde `YAZILI_SORU: false` yap ve dosyaları yükle. Öğrenci ekranında yazı kutusu çıkmaz, panel mesaj dinlemez. Yazmanın kurallardaki yolunu da kapatmak için Firebase Kurallar bölümüne `ek-kurallar/onceki-kurallar-ozellikler-yokken.json` içeriğini yapıştırıp yayınla (katılım kodu da kapanır).

## 7. Katılım kodu (açık, deneme sürecinde)

Rehber öğretmen panelden "Katılım kodları" ile rastgele kodlar (P-7QX4M gibi) üretir ve katılımcılara dağıtır. Öğrenci bildirim gönderirken kodunu yazar. Böylece aynı kodla gelen bildirimler panelde birbirine bağlanır (takip), kodun kaç talep gönderdiği görünür ve kötüye kullanılan kod tek tuşla engellenir. **Kod isteğe bağlıdır:** boş bırakan öğrenci kodsuz, tamamen anonim bildirim gönderir. Böylece korkan bir çocuk ya da bir arkadaşı için haber veren öğrenci hiçbir zaman engellenmez. Bedeli: kodsuz kanaldaki sahte bildirimler koda göre engellenemez, panelde "kodsuz" görünür ve elle kapatılır.

**Otomatik cihaz etiketi (`OTOMATIK_KOD: true`):** Kod dağıtmadan da çalışır. Öğrencinin cihazına rastgele bir etiket verilir (ghost-4f7k gibi: bir kelime ve 4 karakter, yaklaşık 118 milyon olasılık) ve bildirime kendiliğinden yazılır. Öğrenci isterse silip kodsuz gönderir. Etiket o cihaza ait olduğu için ortak kullanılan bir cihazda birden fazla öğrencinin bildirimi aynı etikete bağlanabilir. Bu özelliği açmadan önce `firebase-kurallari.json` içeriği Firebase'de yayınlanmalıdır (kural hem P-7QX4M hem ghost-4f7k biçimini kabul eder).

**Kod ad göstermez.** Sisteme öğrenci adı ya da numarası girilmez. Hangi kodun kime verildiği sistemde tutulmaz. Kodları kâğıda yazıp karıştırarak dağıtın ve bir liste tutmayın. Liste tutulursa anonimlik biter.

**Veli formuyla ilişkisi:** İmzalı formlarda bildirimin "anonim" olduğu yazıyor. Katılım koduyla aynı öğrencinin bildirimleri birbirine bağlanır; yani kodlu bildirim anonim yerine takma adlı olur. Bu fark okul ve danışman öğretmenle netleştirilir.

**Kullanım:** Rehber panelinde "Katılım kodları" ile kodları üret ve dağıt. Kural gereği bildirime yazılan kodun geçerli ve aktif olması gerekir; kod yazılmazsa bildirim kodsuz kabul edilir. Önceden gönderilmiş taleplere dokunulmaz.

**Kapatmak için:** `js/config.js` içinde `KATILIM_KODU: false` yap ve dosyaları yükle. Öğrenci ekranında kod alanı çıkmaz, panelde düğme görünmez.

## 8. Randevu kodunun uzunluğu

Yeni randevu kodları 8 karakterlidir (K-7QX4-M2PA gibi, yaklaşık 1,1 trilyon olasılık). Kod, mesajları okumanın tek anahtarı olduğu için 4 karakterlik kodlar tahmin edilebilirdi. Eski kodlar (K-7QX4) çalışmaya devam eder.

- Uygulama önce uzun kodu dener. Firebase kuralı henüz güncellenmediyse sessizce kısa koda döner, yani güncelleme sırası fark etmez. Kuralları güncellemek için `firebase-kurallari.json` içeriğini Firebase'de yayınla.
- Geri almak için `js/config.js` içine `KOD_UZUNLUGU: 4,` ekle.
- İsteğe bağlı sıkılaştırma (yeni sayfalar yayılınca, örneğin bir hafta sonra): Firebase Kurallar'da `talepler` altındaki `$kod` için `.validate` satırını aşağıdakiyle değiştir. Bundan sonra yeni 4 karakterlik kod oluşturulamaz, eskiler çalışır.

```
".validate": "($kod.matches(/^K-[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$/) || (data.exists() && $kod.matches(/^K-[A-HJ-NP-Z2-9]{4}$/))) && newData.hasChildren(['olusturma', 'durum'])",
```

- Firebase Authentication ayarlarında yeni hesap oluşturmanın kapalı olduğunu kontrol et. Kurallar, giriş yapmış herkesi rehber sayar.
