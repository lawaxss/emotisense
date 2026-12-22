// 28 sistem senaryosu: 7 duygu x 4 kaynak. Metinler eski demodan aynen alındı;
// yalnızca iki düzeltme yapıldı (yazım hatası ve anlamsız bir yan cümle).
window.SENARYOLAR = {
 "happy": {
  "ad": "Mutlu",
  "renk": "#1AAE74",
  "aciklama": "Harika bir an yaşıyorsun!",
  "agir": false,
  "senaryo": {
   "Arkadaş ilişkileri": {
    "baslik": "Arkadaşlık enerjisi yüksek",
    "govde": "Bu olumlu enerji çok değerli. Paylaşmak onu daha da büyütür.",
    "adimlar": [
     "Bu iyi hissi bir arkadaşınla paylaş",
     "Bugün birine teşekkür et",
     "Bu anı hatırla — zor günlerde işe yarar"
    ]
   },
   "Ders / sınav": {
    "baslik": "Çalışma motivasyonu yüksek",
    "govde": "Bu enerjiyle çok verimli çalışabilirsin.",
    "adimlar": [
     "Önceliklerini belirle",
     "25 dk çalış, 5 dk mola (Pomodoro)",
     "Küçük başarılarını fark et"
    ]
   },
   "Aile": {
    "baslik": "Aile bağı güçlü",
    "govde": "Bu güvenli bağ seni güçlü kılıyor.",
    "adimlar": [
     "Bu hissi içinde tut",
     "Minnettarlığını ifade et"
    ]
   },
   "Bilmiyorum": {
    "baslik": "Genel iyi hissediş",
    "govde": "Her şey yolunda görünüyor.",
    "adimlar": [
     "Bu anı sev",
     "Bugün biri için bir iyilik yap"
    ]
   }
  }
 },
 "neutral": {
  "ad": "Sakin",
  "renk": "#00A8E8",
  "aciklama": "Dengeli ve sakin bir hal.",
  "agir": false,
  "senaryo": {
   "Arkadaş ilişkileri": {
    "baslik": "Günlük sosyal ritim",
    "govde": "Arkadaş ilişkilerin şu an nötr seyrediyor.",
    "adimlar": [
     "Bir arkadaşınla kısa bir sohbet et",
     "Grup ortamında kendin ol"
    ]
   },
   "Ders / sınav": {
    "baslik": "Odaklanma zamanı",
    "govde": "Sakin bir zihin çalışmak için idealdir.",
    "adimlar": [
     "Küçük hedefler belirle",
     "Bir konuya odaklan, dağılma"
    ]
   },
   "Aile": {
    "baslik": "Aile rutini normal",
    "govde": "Her şey normal seyrinde.",
    "adimlar": [
     "İletişimi açık tut",
     "Akşam aileni gör"
    ]
   },
   "Bilmiyorum": {
    "baslik": "Denge hali",
    "govde": "Şu an iyi bir denge içindesin.",
    "adimlar": [
     "Bu sakinliği koru",
     "Kısa bir yürüyüş iyi gelir"
    ]
   }
  }
 },
 "sad": {
  "ad": "Üzgün",
  "renk": "#7F77DD",
  "aciklama": "Zor bir an yaşıyor olabilirsin.",
  "agir": true,
  "senaryo": {
   "Arkadaş ilişkileri": {
    "baslik": "Sosyal üzüntü — normal ve geçici",
    "govde": "Arkadaş ilişkilerinde yaşanan zorluklar çok yaygındır. Yalnız değilsin.",
    "adimlar": [
     "Güvendiğin bir arkadaşınla konuş",
     "Dürüst olmaktan korkma — gerçek arkadaş anlar",
     "Şu an yalnız değilsin"
    ]
   },
   "Ders / sınav": {
    "baslik": "Akademik baskı ağır gelebilir",
    "govde": "Bu baskı altında üzgün hissetmek çok insani.",
    "adimlar": [
     "Her şeyi bir anda çözmeye çalışma — küçük adımlar at",
     "Bir öğretmenden yardım iste",
     "Bu duygu geçici"
    ]
   },
   "Aile": {
    "baslik": "Aile ilişkileri bazen yorar",
    "govde": "En yakın ilişkiler bazen en ağır yükü taşır.",
    "adimlar": [
     "Duygularını güvenli bir yere yaz",
     "Sakin bir anda konuşmayı dene",
     "Rehber öğretmenine danışmayı düşün"
    ]
   },
   "Bilmiyorum": {
    "baslik": "Kaynağı belirsiz üzüntü",
    "govde": "Bazen neden üzgün olduğumuzu bilmeyiz. Bu da tamam — duygunun geçerliliği için sebep gerekmez.",
    "adimlar": [
     "Kendine karşı nazik ol",
     "3 derin nefes al",
     "Bir yetişkinle paylaşmayı düşün"
    ]
   }
  }
 },
 "angry": {
  "ad": "Kızgın",
  "renk": "#E8354A",
  "aciklama": "Yoğun bir his yaşıyorsun.",
  "agir": true,
  "senaryo": {
   "Arkadaş ilişkileri": {
    "baslik": "Sosyal çatışma — önce dur",
    "govde": "Öfke anında verilen kararlar kalıcı hasara yol açabilir. Bir bekle.",
    "adimlar": [
     "Şu an cevap verme",
     "10 saniye sessizce say",
     "Sakinleşince konuş — öfkeyle değil"
    ]
   },
   "Ders / sınav": {
    "baslik": "Hayal kırıklığı öfkesi",
    "govde": "Emek verip sonuç alamamak öfkelendirici. Bu haklı bir duygu.",
    "adimlar": [
     "Bu duyguyu yargılama",
     "Fiziksel bir mola ver",
     "Sonra yeniden bak — farklı görünür"
    ]
   },
   "Aile": {
    "baslik": "Aile içi öfke — çok yaygın",
    "govde": "Sevdiklerimizle en çok çatışırız. Bu ilişkinin derinliğinin işaretidir.",
    "adimlar": [
     "Fiziksel olarak uzaklaş — odana git",
     "En az 10 dakika bekle",
     "Sakinleşince geri dön ve konuş"
    ]
   },
   "Bilmiyorum": {
    "baslik": "Öfkenin kaynağını bul",
    "govde": "Öfke çoğunlukla başka bir duygunun maskesidir — üzüntü, korku ya da hayal kırıklığı.",
    "adimlar": [
     "Dur ve nefes al",
     "\"Aslında ne hissediyorum?\" diye sor kendine",
     "Gerekirse rehbere git"
    ]
   }
  }
 },
 "fearful": {
  "ad": "Kaygılı",
  "renk": "#F5A623",
  "aciklama": "Kaygı veya stres hissediyorsun.",
  "agir": true,
  "senaryo": {
   "Arkadaş ilişkileri": {
    "baslik": "Sosyal kaygı — çok yaygın",
    "govde": "Başkalarının ne düşündüğü konusundaki kaygı neredeyse herkesin yaşadığı bir duygu.",
    "adimlar": [
     "Herkes zaman zaman böyle hisseder",
     "Kendini olduğun gibi göster",
     "Güvendiğin biriyle konuş"
    ]
   },
   "Ders / sınav": {
    "baslik": "Sınav kaygısı yönetilebilir",
    "govde": "Sınav kaygısı performansı etkiler ama üstesinden gelinebilir.",
    "adimlar": [
     "Şimdi nefes egzersizi yap",
     "Sadece bir sonraki adıma odaklan",
     "Her şeyi bir anda çözmeye çalışma"
    ]
   },
   "Aile": {
    "baslik": "Aile baskısı kaygısı",
    "govde": "Sevdiklerini hayal kırıklığına uğratma korkusu çok ağır bir yük.",
    "adimlar": [
     "Sen yeterlisin — olduğun gibi",
     "Beklentileri konuşmak mümkün",
     "Rehber öğretmen bu konuda çok yardımcı olabilir"
    ]
   },
   "Bilmiyorum": {
    "baslik": "Genel kaygı — 5-4-3-2-1 tekniği",
    "govde": "Bu teknik seni şu ana getirir ve kaygıyı azaltır.",
    "adimlar": [
     "5 şey gör — etrafına bak",
     "4 şeye dokun — hissederek",
     "3 şey duy — şu an güvendesin"
    ]
   }
  }
 },
 "surprised": {
  "ad": "Şaşkın",
  "renk": "#00A8E8",
  "aciklama": "Beklenmedik bir şey yaşandı!",
  "agir": false,
  "senaryo": {
   "Arkadaş ilişkileri": {
    "baslik": "Sürpriz sosyal an",
    "govde": "Beklenmedik şeyler bazen güzel.",
    "adimlar": [
     "Bu anı yaşa",
     "Merakını takip et"
    ]
   },
   "Ders / sınav": {
    "baslik": "Yeni bir keşif",
    "govde": "Şaşkınlık öğrenmenin işaretidir.",
    "adimlar": [
     "Bu merakı koru",
     "Daha fazlasını araştır"
    ]
   },
   "Aile": {
    "baslik": "Beklenmedik aile anı",
    "govde": "Bu anı yaşa, tadını çıkar.",
    "adimlar": [
     "Orada ol, tam dikkatinle"
    ]
   },
   "Bilmiyorum": {
    "baslik": "Sürpriz duygu",
    "govde": "Şaşkınlık merakın kardeşidir.",
    "adimlar": [
     "Keşfet",
     "Açık kal"
    ]
   }
  }
 },
 "disgusted": {
  "ad": "Rahatsız",
  "renk": "#854F0B",
  "aciklama": "Bir şey seni rahatsız ediyor.",
  "agir": true,
  "senaryo": {
   "Arkadaş ilişkileri": {
    "baslik": "Sınır ihlali sinyali",
    "govde": "Rahatsızlık hissi önemli bir sinyal — sınırların ihlal edilmiş olabilir. Bu duyguyu ciddiye al.",
    "adimlar": [
     "Bu hissi ciddiye al",
     "Güvendiğin biriyle paylaş",
     "Sınır koymak hakkındır, bencillik değil"
    ]
   },
   "Ders / sınav": {
    "baslik": "Tükenmişlik sinyali",
    "govde": "Zorla yapmak verimsizlik getirir ve motivasyonu öldürür.",
    "adimlar": [
     "Kısa bir mola ver",
     "Ne işe yaramıyor, tespit et",
     "Farklı bir yöntem dene"
    ]
   },
   "Aile": {
    "baslik": "Aile içi rahatsızlık",
    "govde": "Bu duyguyu içinde tutma — ifade edilmeyen duygular büyür.",
    "adimlar": [
     "Güvendiğin biriyle konuş",
     "Duygularını yaz",
     "Uygun bir anda ifade et"
    ]
   },
   "Bilmiyorum": {
    "baslik": "Ortam değişikliği gerekebilir",
    "govde": "Bazen ortam bizi etkiler — biz değil, ortam sorunludur.",
    "adimlar": [
     "Kısa yürüyüş yap",
     "Farklı bir ortama geç",
     "Taze hava al"
    ]
   }
  }
 }
};
