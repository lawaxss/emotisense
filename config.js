// EmotiSense ayarları. Başka hiçbir dosyayı değiştirmeden buradan yönetilir.
window.EMOTISENSE = {
  // 'yerel'   : Firebase gerekmez. Öğrenci sayfası ile rehber paneli aynı tarayıcıda (iki sekme) birlikte çalışır. Sunumlar ve deneme için.
  // 'firebase': Gerçek kullanım. Öğrenci ve rehber farklı cihazlardan bağlanır. KURULUM.md dosyasına bak.
  MOD: 'firebase',

  // true yaparsan öğrenciye bildirim öncesi isteğe bağlı "Kaçıncı sınıfsın?" sorulur.
  // MEB onaylı metinde sınıf düzeyi yok. Hocadan ve gerekirse MEB'den onay gelmeden true yapma.
  SINIF_DUZEYI_SOR: false,

  // Yüz modeli dosyaları sırayla denenir. Okul ağı bunlardan birini engellerse diğerine geçer.
  // Okul internetinde sorun olursa model dosyalarını kendi sitene koyup buraya './models' ekle.
  KUTUPHANE_ADRESLERI: [
    'https://cdn.jsdelivr.net/npm/face-api.js@0.22.2/dist/face-api.min.js',
    'https://unpkg.com/face-api.js@0.22.2/dist/face-api.min.js'
  ],
  MODEL_ADRESLERI: [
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
