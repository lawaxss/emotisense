// EmotiSense ayarları. Başka hiçbir dosyayı değiştirmeden buradan yönetilir.
window.EMOTISENSE = {
  // 'yerel'   : Firebase gerekmez. Öğrenci sayfası ile rehber paneli aynı tarayıcıda (iki sekme) birlikte çalışır. Sunumlar ve deneme için.
  // 'firebase': Gerçek kullanım. Öğrenci ve rehber farklı cihazlardan bağlanır. KURULUM.md dosyasına bak.
  MOD: 'firebase',

  // true yaparsan öğrenciye bildirim öncesi isteğe bağlı "Kaçıncı sınıfsın?" sorulur.
  // Danışman öğretmenin onayıyla açıldı. Öğrenci istemezse "Söylemek istemiyorum" seçer.
  SINIF_DUZEYI_SOR: true,

  // Açık (deneme sürecinde). Öğrenci, aldığı kodla rehber öğretmene adını yazmadan yazılı soru ya da dilek gönderebilir.
  // Ekranda "rehber öğretmen her okul günü bakar" yazar: panel her okul günü kontrol edilmeli. KURULUM.md "Yazılı soru" bölümüne bak.
  // Kapatmak için false yap; öğrenci ekranında yazı kutusu çıkmaz, rehber paneli mesaj dinlemez.
  YAZILI_SORU: true,

  // Açık (deneme sürecinde). Rehber öğretmen panelden "katılım kodu" üretir; öğrenci isterse bildirim gönderirken yazar (boş bırakabilir).
  // Aynı kodla gelen bildirimler rehber panelinde birbirine bağlanır ve kötüye kullanılan kod engellenebilir.
  // Kod ad göstermez; hangi kodun kime verildiği sisteme yazılmaz. KURULUM.md "Katılım kodu" bölümüne bak.
  KATILIM_KODU: true, OTOMATIK_KOD: true, // true olunca her cihaza rastgele bir etiket verilir (ör. ghost-4f7k). Once firebase-kurallari.json Firebase'de yayinlanmali.

  // Sayfanın üstünde ve oda çıkışında "Rehberine yaz" daveti, bildirimle birlikte yazı gönderme.
  // DİKKAT: Paneli her okul günü okuyan bir rehber öğretmen yokken AÇMA. Protokol ve veli bilgilendirmesi tamamlanınca true yap.
  // Kapalıyken nasıl göründüğünü denemek için adresin sonuna ?davet=1 ekle.
  REHBER_DAVET: false,

  // Duygu odaları (kapıdan girilen etkinlikler) ve kamerayla oynanan oyunlar. Danışman öğretmen istemezse false yap, ekranda görünmezler.
  ODALAR: true,
  OYUNLAR: true,

  // Sayfa açılır açılmaz görünen turuncu "Acil mi?" kutusu (güven ekranının üstünde de görünür). Kapatmak için false yap.
  ACIL_KUTUSU: true,

  // Rehber panelinde son 8 haftanın isimsiz talep sayısını gösteren küçük grafik. Yalnızca sayı gösterir. Kapatmak için false yap.
  HAFTALIK_GRAFIK: true,

  // Çocuğun kendi cihazında tuttuğu duygu günlüğü (son 7 günün yüz şeridi). Hiçbir şey sunucuya gitmez, rehber öğretmen görmez.
  // KAPALI GELİR. Açmadan önce danışman öğretmenin onayı gerekir; true yapınca güven ekranına da bir cümle eklenir.
  DUYGU_GUNLUGU: true,

  // Yüz modeli dosyaları sırayla denenir. Okul ağı bunlardan birini engellerse diğerine geçer.
  // Okul internetinde sorun olursa model dosyalarını kendi sitene koyup buraya './models' ekle.
  KUTUPHANE_ADRESLERI: [ 'js/face-api.min.js',
    'https://cdn.jsdelivr.net/npm/face-api.js@0.22.2/dist/face-api.min.js',
    'https://unpkg.com/face-api.js@0.22.2/dist/face-api.min.js'
  ],
  MODEL_ADRESLERI: [ 'models',
    'https://cdn.jsdelivr.net/gh/justadudewhohacks/face-api.js@0.22.2/weights',
    'https://raw.githubusercontent.com/justadudewhohacks/face-api.js/master/weights',
    'https://cdn.jsdelivr.net/npm/@vladmandic/face-api/model'
  ],

  // Firebase konsolundan aldığın web uygulaması ayarları (MOD: 'firebase' ise gerekli).
  firebase: {
    apiKey: 'AIzaSyAM4vGjG0henwnFP-0Pih1VmrvbqK8mZ8o',
    authDomain: 'emotisense-7bc5d.firebaseapp.com',
    databaseURL: 'https://emotisense-7bc5d-default-rtdb.europe-west1.firebasedatabase.app',
    projectId: 'emotisense-7bc5d',
    appId: '1:500790743405:web:5c2e63a5b9d16dc4320a64'
  }
};
