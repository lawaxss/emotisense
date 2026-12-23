// 28 sistem senaryosu: 7 duygu x 4 kaynak. Metinler 23 Aralık 2026'da yenilendi.
// soru: kaynak sorusu. etiket: bir seçeneğin ekranda görünen adı. guvenlik: ek güvenlik satırı. veda: ayrılırken gösterilen kısa sözler.
window.SENARYOLAR = {
 "happy": {
  "ad": "Mutlu",
  "renk": "#1AAE74",
  "aciklama": "Yüzün gülüyor gibi. Doğru mu?",
  "agir": false,
  "soru": "Ne güzel! Seni ne mutlu etti?",
  "etiket": {
   "Bilmiyorum": "Sebepsiz, öyle işte"
  },
  "senaryo": {
   "Arkadaş ilişkileri": {
    "baslik": "İyi ki varlar",
    "govde": "Yanında rahat ettiğin insanlar olması güzel şey. Bunu onlara söylemek çoğu zaman aklımıza gelmez.",
    "adimlar": [
     "Seni bugün güldüren kişiye tek cümle yaz: \"İyi ki varsın\" yeter.",
     "Bir dahaki buluşma için küçük bir plan at ortaya.",
     "Kenarda kalan biri varsa onu da çağır."
    ]
   },
   "Ders / sınav": {
    "baslik": "Emeğin karşılık bulmuş",
    "govde": "Bir şeyi başarmak ya da sonunda anlamak iyi hissettirir. Hemen sıradakine koşma, biraz tadını çıkar.",
    "adimlar": [
     "Bu sefer neyi iyi yaptın? Bir cümleyle not al, sonra işine yarar.",
     "Kendine küçük bir ödül ver: bir şarkı, bir mola, sevdiğin bir atıştırmalık.",
     "Anladığın konuyu takılan bir arkadaşına anlat."
    ]
   },
   "Aile": {
    "baslik": "Evden gelen güzel his",
    "govde": "Bazen bir sofra, bir şaka ya da kısa bir sohbet bütün günü değiştirir.",
    "adimlar": [
     "Bu anı yaşatan kişiye teşekkür et, kısa olsun, içten olsun.",
     "Bugünden bir fotoğraf ya da tek cümle sakla.",
     "Aynı şeyi bir daha ne zaman yaparsınız? Sen teklif et."
    ]
   },
   "Bilmiyorum": {
    "baslik": "Sebep şart değil",
    "govde": "Bazen sadece iyi hissedersin. Açıklaman gerekmiyor.",
    "adimlar": [
     "Şu an çalsa en iyi gidecek şarkıyı aç.",
     "Bugün iyi giden üç küçük şey say.",
     "Karşına çıkan ilk kişiye gülümse."
    ]
   }
  },
  "veda": [
   "Bu gülümseme sana yakışmış. Birine de bulaştır.",
   "Bugünü bir kenara yaz, lazım olur.",
   "Böyle devam. Bugün birini güldürmek de senden olsun."
  ]
 },
 "neutral": {
  "ad": "Sakin",
  "renk": "#00A8E8",
  "aciklama": "Sakin görünüyorsun. Öyle mi?",
  "agir": false,
  "soru": "Şu an aklın daha çok nerede?",
  "etiket": {
   "Bilmiyorum": "Hiçbir yerde, öylesine"
  },
  "senaryo": {
   "Arkadaş ilişkileri": {
    "baslik": "Ortalık sakin",
    "govde": "Arada bir şey olması gerekmiyor. Böyle zamanlar, uzun süredir konuşmadığın birini hatırlamak için güzel.",
    "adimlar": [
     "Bir süredir yazmadığın bir arkadaşına \"Naber?\" de.",
     "Teneffüste telefonu cebinde bırak, birinin anlattığını sonuna kadar dinle.",
     "Yalnız kalmak istiyorsan o da olur. Kendine zaman ayırmak ayıp değil."
    ]
   },
   "Ders / sınav": {
    "baslik": "Kafan rahatken başla",
    "govde": "Zihin sakinken işe başlamak daha kolaydır. Büyük plan gerekmez.",
    "adimlar": [
     "En çok ertelediğin işi seç ve yalnızca 10 dakika bak.",
     "Telefonu başka bir odaya ya da çantana koy.",
     "Bitince dur ve bitirdiğinin üstünü çiz."
    ]
   },
   "Aile": {
    "baslik": "Evde her zamanki gibi",
    "govde": "Sıradan günler de değerlidir. Küçük bir soru, güzel bir sohbet açabilir.",
    "adimlar": [
     "Evdekilerden birine sor: \"Bugün en komik ne oldu?\"",
     "Bu akşam küçük bir işi sen üstlen, kimse söylemeden.",
     "Birlikte bir şey seçin: bir dizi bölümü, bir çay, kısa bir yürüyüş."
    ]
   },
   "Bilmiyorum": {
    "baslik": "Öylesine de güzel",
    "govde": "Her an bir şey hissetmek zorunda değilsin. Sakinlik de bir duygu.",
    "adimlar": [
     "Bir dakika pencereden bak, hiçbir şey yapma.",
     "Omuzlarını bırak, çeneni gevşet.",
     "Bugün kendin için yapacağın tek bir şey seç."
    ]
   }
  },
  "veda": [
   "Sakin bir gün de güzel bir gündür.",
   "Bu dinginliği cebine koy, gün içinde lazım olur.",
   "Uğradığın iyi oldu. Günün böyle rahat geçsin."
  ]
 },
 "sad": {
  "ad": "Üzgün",
  "renk": "#7F77DD",
  "aciklama": "Biraz keyifsiz görünüyorsun. Yanılıyor olabilirim.",
  "agir": true,
  "soru": "Seni üzen şey neyle ilgili olabilir?",
  "senaryo": {
   "Arkadaş ilişkileri": {
    "baslik": "Arkadaş meselesi can yakar",
    "govde": "Dışarıda kalmak, kırılmak ya da araya mesafe girmesi gerçekten üzer. Abartmıyorsun.",
    "adimlar": [
     "Olanı güvendiğin birine anlat. Çözmesi gerekmiyor, dinlesin yeter.",
     "Konuşmak istersen \"Sen hep...\" yerine \"Ben şöyle hissettim\" diye başla.",
     "Cevabı hemen yazma. Mesajını yaz, beklet, sonra yeniden oku."
    ]
   },
   "Ders / sınav": {
    "baslik": "Bir not, sen değilsin",
    "govde": "Çalışıp karşılığını alamamak insanın içini burkar. Tek bir sonuç, ne kadar değerli olduğunu göstermez.",
    "adimlar": [
     "Bugün sadece dinlen ya da sadece tek bir konuya bak. İkisi de olur.",
     "Nerede takıldığını tek cümleyle yaz.",
     "O cümleyi dersin öğretmenine göster: \"Buradan sonrasını anlamadım.\""
    ]
   },
   "Aile": {
    "baslik": "Evdeki üzüntü ağır gelir",
    "govde": "Evde olan bir şeyi okulda da taşırsın. Büyüklerin sorunlarını çözmek senin görevin değil.",
    "adimlar": [
     "İçinden geçenleri bir kağıda yaz. Kimseye göstermek zorunda değilsin.",
     "Evde en rahat konuştuğun kişiyi ve sakin bir zamanı seç.",
     "Rehber öğretmenine anlatabilirsin. Nereden başlayacağını bilmesen de olur."
    ],
    "guvenlik": "Evde kendini güvende hissetmiyorsan bunu tek başına taşıma. Rehber öğretmenine ya da güvendiğin bir yetişkine söyle. Acil durumda 112'yi ara."
   },
   "Bilmiyorum": {
    "baslik": "Nedenini bilmemek de olur",
    "govde": "Üzüntünün her zaman bir adı olmaz. Yorgunluk, uykusuzluk ya da biriken küçük şeyler de yapar bunu.",
    "adimlar": [
     "Bir bardak su iç, biraz temiz hava al.",
     "Kendine bir arkadaşına davrandığın gibi davran.",
     "Birkaç gündür böyleyse bunu bir yetişkinle paylaş."
    ]
   }
  },
  "veda": [
   "Buraya bakman bile kendin için bir şey yapmak demek. Yanında biri olsun istersen rehber öğretmenin orada.",
   "Bugün zor geçmiş olabilir. Kendine biraz yumuşak davran.",
   "Hepsini bugün çözmek zorunda değilsin. Konuşmak istersen bir kapı açık."
  ]
 },
 "angry": {
  "ad": "Kızgın",
  "renk": "#E8354A",
  "aciklama": "Yüzün biraz gergin görünüyor. Öyle mi?",
  "agir": true,
  "soru": "Seni ne kızdırmış olabilir?",
  "senaryo": {
   "Arkadaş ilişkileri": {
    "baslik": "Önce biraz zaman kazan",
    "govde": "Haksızlığa uğramak ya da kırılmak insanı kızdırır. Kızmakta sorun yok. Sıcağı sıcağına yazılan mesaj ise çoğu zaman işi büyütür.",
    "adimlar": [
     "O mesajı şimdi gönderme. Notlara yaz, bir saat sonra oku.",
     "Bulunduğun yerden çık, koridorda bir tur at.",
     "Sakinleşince ne istediğini söyle: \"Bunu yapman beni kırdı, bir daha olmasın.\""
    ]
   },
   "Ders / sınav": {
    "baslik": "Emek verip olmayınca",
    "govde": "Uğraşıp istediğini alamamak sinir bozucu. Kızgınlığın, bu işi önemsediğini gösteriyor olabilir.",
    "adimlar": [
     "Kitabı kapat, beş dakika hareket et.",
     "Sonra tek soruya bak: Tam olarak nerede koptu?",
     "Haksızlık olduğunu düşünüyorsan öğretmeninle sakin bir anda konuş, örneğini de götür."
    ]
   },
   "Aile": {
    "baslik": "Evde sesler yükselince",
    "govde": "Evde kızmak çok kişinin yaşadığı bir şey. Kızgınken anlatmak da dinlemek de zordur.",
    "adimlar": [
     "\"Şu an konuşamıyorum, biraz sonra\" de ve başka bir odaya geç.",
     "Yüzünü yıka, birkaç yavaş nefes al.",
     "Sakinleşince tek bir konuyu konuş, eskileri açma."
    ],
    "guvenlik": "Evde kendini güvende hissetmiyorsan bunu tek başına taşıma. Rehber öğretmenine ya da güvendiğin bir yetişkine söyle. Acil durumda 112'yi ara."
   },
   "Bilmiyorum": {
    "baslik": "Altında ne var?",
    "govde": "Kızgınlığın altında bazen kırgınlık, yorgunluk ya da açlık olur. Hangisi olduğunu bulmak biraz rahatlatır.",
    "adimlar": [
     "Kendine sor: Aç mıyım, yorgun muyum, kırgın mıyım?",
     "Yumruklarını sık, beşe kadar say, bırak. Üç kez.",
     "Aklına gelen ilk şeyi bir kağıda yaz, sonra istersen yırt at."
    ]
   }
  },
  "veda": [
   "Durup bakabildin, bu kolay iş değil.",
   "Bir bardak su, birkaç adım. Gerisi bekleyebilir.",
   "Kızgınlık geçer. Söyleyeceklerin sakinken daha iyi duyulur."
  ]
 },
 "fearful": {
  "ad": "Kaygılı",
  "renk": "#F5A623",
  "aciklama": "Biraz tedirgin görünüyorsun. Yanılıyor olabilirim.",
  "agir": true,
  "soru": "Aklını kurcalayan ne olabilir?",
  "senaryo": {
   "Arkadaş ilişkileri": {
    "baslik": "Ya yanlış anladılarsa?",
    "govde": "Başkalarının ne düşündüğünü merak etmek çok yaygın. Çoğu kişi o sırada kendini düşünüyordur.",
    "adimlar": [
     "Kendine sor: Bunu biliyor muyum, yoksa tahmin mi ediyorum?",
     "Kalabalık zor geliyorsa tek bir kişinin yanına git.",
     "İçini kemiren şeyi güvendiğin bir arkadaşına sor."
    ]
   },
   "Ders / sınav": {
    "baslik": "Sınav yaklaşırken",
    "govde": "Kalbinin hızlanması, bedeninin hazırlandığını gösterir. Biraz heyecan normaldir, çok fazlaysa onu azaltmanın yolları var.",
    "adimlar": [
     "Aşağıdaki nefes egzersizini yap, bir dakikadan biraz uzun sürüyor.",
     "Bugün için tek konu seç, gerisini listeye yaz ve bırak.",
     "Sınavda bildiğin sorudan başla. Takılırsan geç, sonra dön."
    ]
   },
   "Aile": {
    "baslik": "Onları üzmekten korkmak",
    "govde": "Sevdiklerini hayal kırıklığına uğratma düşüncesi ağır gelir. Değerin notlarına ya da başarına bağlı değil.",
    "adimlar": [
     "Seni en çok korkutan cümleyi yaz: \"Şunu derlerse diye korkuyorum.\"",
     "Evde sana en yakın kişiye oradan başla: \"Bir şey var, kızmadan dinler misin?\"",
     "Tek başına zor geliyorsa rehber öğretmeninle birlikte planlayabilirsin."
    ],
    "guvenlik": "Evde kendini güvende hissetmiyorsan bunu tek başına taşıma. Rehber öğretmenine ya da güvendiğin bir yetişkine söyle. Acil durumda 112'yi ara."
   },
   "Bilmiyorum": {
    "baslik": "İçinde bir huzursuzluk",
    "govde": "Bazen neye kaygılandığını bilemezsin. Önce bedenini rahatlatmak işe yarayabilir.",
    "adimlar": [
     "Ayaklarını yere bas, gördüğün 5 şeyi say.",
     "\"Biraz mola\" düğmesinde 5-4-3-2-1 topraklama var, onu dene.",
     "Sık sık böyle oluyorsa bunu rehber öğretmenine anlat."
    ]
   }
  },
  "veda": [
   "Bir nefes, bir adım. Şimdilik bu yeter.",
   "Kaygı bazen çok konuşur. Her söylediği doğru değildir.",
   "Yalnız uğraşmak zorunda değilsin. İstersen rehber öğretmenin yanında."
  ]
 },
 "surprised": {
  "ad": "Şaşkın",
  "renk": "#00A8E8",
  "aciklama": "Şaşırmış gibisin. Bir şey mi oldu?",
  "agir": false,
  "soru": "Seni ne şaşırttı?",
  "etiket": {
   "Bilmiyorum": "Kamera şaşırttı"
  },
  "senaryo": {
   "Arkadaş ilişkileri": {
    "baslik": "Bunu beklemiyordun",
    "govde": "İyi ya da kötü, beklemediğin bir şey olunca hemen tepki vermek zorunda değilsin.",
    "adimlar": [
     "Güzel bir sürprizse sevindiğini söyle, karşındaki de bilsin.",
     "Kafanı karıştırdıysa sor: \"Bunu nasıl demek istedin?\"",
     "Karar vermen gerekiyorsa biraz zaman iste."
    ]
   },
   "Ders / sınav": {
    "baslik": "Aaa, öyle miymiş!",
    "govde": "Şaşırdığın şey aklında daha iyi kalabilir. Merakını takip et.",
    "adimlar": [
     "Seni şaşırtan şeyi bir cümleyle not al.",
     "Öğretmenine bir \"Neden?\" sorusu sor.",
     "Beklemediğin bir notsa kağıdına bak, nedenini gör."
    ]
   },
   "Aile": {
    "baslik": "Evden bir haber",
    "govde": "Aileden gelen beklenmedik haberler sevindirebilir de, kafanı karıştırabilir de.",
    "adimlar": [
     "Merak ettiğin şeyi doğrudan sor.",
     "Güzel bir haberse birlikte kutlayın, küçük de olsa.",
     "Seni tedirgin ettiyse güvendiğin biriyle konuş."
    ]
   },
   "Bilmiyorum": {
    "baslik": "Yakalandın!",
    "govde": "Belki de sadece kendini ekranda görünce şaşırdın. Olur öyle.",
    "adimlar": [
     "Bir komik surat yap, bakalım ne diyecek.",
     "Sonra yüzünü serbest bırak.",
     "Bugün hiç denemediğin küçük bir şey dene."
    ]
   }
  },
  "veda": [
   "Günün sürprizleri güzel çıksın.",
   "Merakını kaybetme, sana yakışıyor.",
   "Bugün bir sürpriz de sen yap birine."
  ]
 },
 "disgusted": {
  "ad": "Rahatsız",
  "renk": "#854F0B",
  "aciklama": "Bir şey hoşuna gitmemiş gibi. Doğru mu?",
  "agir": true,
  "soru": "Seni rahatsız eden ne olabilir?",
  "senaryo": {
   "Arkadaş ilişkileri": {
    "baslik": "İçine sinmeyen bir şey",
    "govde": "Bir şaka, bir söz ya da bir davranış seni rahatsız ettiyse bu hissi önemse. \"Hayır\" demek kabalık değildir.",
    "adimlar": [
     "Kısa ve net söyle: \"Bundan hoşlanmadım, yapma.\"",
     "O ortamda kalmak zorunda değilsin, uzaklaşabilirsin.",
     "Devam ederse güvendiğin bir yetişkine anlat. Bu ispiyonculuk değildir."
    ],
    "guvenlik": "Biri sana istemediğin bir şey yapıyor ya da seni zorluyorsa bu senin suçun değil. Rehber öğretmenine ya da güvendiğin bir yetişkine söyle."
   },
   "Ders / sınav": {
    "baslik": "Dersten soğuduysan",
    "govde": "Sürekli zorlamak insanı dersten soğutur. Belki konu değil, çalışma şeklin sana uymuyordur.",
    "adimlar": [
     "Bugünlük o dersi bırak, başka bir işle devam et.",
     "Yöntemi değiştir: video izle, birine anlat, kağıda çiz.",
     "Seni en çok bezdiren şeyi öğretmenine ya da rehber öğretmenine söyle."
    ]
   },
   "Aile": {
    "baslik": "Evde içine sinmeyen bir şey",
    "govde": "Evde seni rahatsız eden bir şeyi söylemek zor olabilir. Hissettiğin şeyin bir nedeni var.",
    "adimlar": [
     "Neyin rahatsız ettiğini kendin için bir cümleyle yaz.",
     "Güvendiğin bir yetişkini seç ve o cümleyi ona söyle.",
     "Söylemesi zorsa yazıp verebilirsin."
    ],
    "guvenlik": "Evde kendini güvende hissetmiyorsan bunu tek başına taşıma. Rehber öğretmenine ya da güvendiğin bir yetişkine söyle. Acil durumda 112'yi ara."
   },
   "Bilmiyorum": {
    "baslik": "Bir şey ters geldi",
    "govde": "Gürültü, koku, kalabalık ya da kötü bir gün... Bazen önce ortamı değiştirmek gerekir.",
    "adimlar": [
     "Yerini değiştir ya da bir pencere aç.",
     "Yüzünü yıka, su iç.",
     "His geçmiyorsa ne zaman başladığını düşün, istersen birine anlat."
    ]
   }
  },
  "veda": [
   "Rahatsız olduğun şeyi fark etmek önemli. Hissine güven.",
   "İçine sinmeyen bir şeye \"hayır\" diyebilirsin.",
   "Biraz hava al. Anlatmak istersen rehber öğretmenin orada."
  ]
 }
};
