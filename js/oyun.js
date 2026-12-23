// Kamerayla oynanan üç oyun, canlı ifade paneli ve sürpriz kartları.
// Hiçbir şey kaydetmez ve göndermez: puanlar sayfa kapanınca silinir. Hata olursa sayfanın geri kalanını etkilemez.
(function () {
  const O = window.Ortak, S = window.SENARYOLAR, $ = id => document.getElementById(id);
  const SIRA = ['happy', 'neutral', 'sad', 'angry', 'fearful', 'surprised', 'disgusted'];
  const KOMUT = { happy: 'Kocaman gülümse', surprised: 'Çok şaşır, ağzını aç', angry: 'Kaşlarını çat', neutral: 'Hiç renk verme' };
  const HAREKET = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const karistir = d => { d = d.slice(); for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; } return d; };
  const rekor = { yaris: 0, hafiza: 0 };

  // ------------------------------------------------------------ KATMAN
  let katman = null, oyun = null, saat = null, bekle = null;
  function el(tag, cls, txt) { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function dugme(cls, txt, fn) { const b = el('button', cls, txt); b.type = 'button'; b.onclick = fn; return b; }
  function katmanKur() {
    katman = el('div', 'oyun'); katman.hidden = true;
    katman.innerHTML = '<div class="oyun-ust"><span id="oyunBilgi"></span><button type="button" class="oyun-cik" id="oyunCik">Çık</button></div>' +
      '<div class="oyun-orta" id="oyunOrta"></div>' +
      '<div class="oyun-alt"><p id="oyunKomut" aria-live="polite"></p><div class="oyun-cubuk"><i id="oyunDolgu"></i></div></div>';
    document.querySelector('.kamera-cerceve').appendChild(katman);
    $('oyunCik').onclick = bitir;
  }
  const yaz = (bilgi, komut) => { if (bilgi != null) $('oyunBilgi').textContent = bilgi; if (komut != null) $('oyunKomut').textContent = komut; };
  const doldur = o => { $('oyunDolgu').style.width = Math.round(Math.max(0, Math.min(1, o)) * 100) + '%'; };
  const yuzKoy = (k, b) => { $('oyunOrta').innerHTML = k ? '<div class="oyun-yuz">' + O.yuz(k, b || 96) + '</div>' : ''; };
  function sonra(fn, ms) { clearTimeout(bekle); bekle = setTimeout(fn, ms); }
  function konfeti() {
    if (!HAREKET) return;
    const renk = ['#FFCF33', '#6F8DFF', '#2E9E6B', '#FF7A8A', '#FFFFFF'];
    for (let i = 0; i < 36; i++) {
      const p = el('i', 'konfeti'); p.style.left = Math.random() * 100 + '%'; p.style.background = renk[i % renk.length];
      p.style.animationDelay = Math.random() * .35 + 's'; p.style.setProperty('--kay', (Math.random() * 120 - 60) + 'px');
      katman.appendChild(p); setTimeout(() => p.remove(), 2200);
    }
  }
  function sonuc(baslik, alt, tekrar, kutla) {
    clearInterval(saat); clearTimeout(bekle); oyun = { kare() {} };
    katman.classList.add('bitti'); yaz('', ''); 
    const k = el('div', 'oyun-sonuc'); k.setAttribute('role', 'status');
    k.appendChild(el('b', '', baslik)); k.appendChild(el('p', '', alt));
    const s = el('div', 'oyun-dugmeler'); s.appendChild(dugme('dugme kucuk', 'Bir daha', tekrar)); s.appendChild(dugme('dugme ikincil kucuk', 'Bitir', bitir)); k.appendChild(s);
    $('oyunOrta').innerHTML = ''; $('oyunOrta').appendChild(k);
    if (kutla) konfeti();
  }
  function bitir() {
    clearInterval(saat); clearTimeout(bekle); oyun = null;
    if (katman) katman.hidden = true;
    document.querySelector('.kamera-cerceve').classList.remove('oynuyor');
  }
  async function basla(kur) {
    const K = window.EmotiKamera; if (!K) return;
    if (!K.acik()) { await K.ac(); if (!K.acik()) return; }
    clearInterval(saat); clearTimeout(bekle);
    document.querySelector('.kamera-cerceve').classList.add('oynuyor'); katman.hidden = false; katman.classList.remove('bitti'); doldur(0); yuzKoy(null);
    document.querySelector('.kamera-cerceve').scrollIntoView({ behavior: HAREKET ? 'smooth' : 'auto', block: 'center' });
    oyun = { kare() {} };
    let n = 3; yaz('Hazırlan', 'Yüzünü kameraya ver');
    const say = () => { if (!n) { kur(); return; } $('oyunOrta').innerHTML = ''; $('oyunOrta').appendChild(el('div', 'oyun-sayi', n--)); sonra(say, 700); };
    say();
  }
  // Hedef ifade kısa süre tutulunca geçer.
  function tutucu(esik, sure) { let bas = 0; return v => { const t = Date.now(); if (v < esik) { bas = 0; return false; } if (!bas) bas = t; return t - bas >= sure; }; }

  // -------------------------------------------------------- 1. MİMİK YARIŞI
  function yaris() {
    const hedefler = karistir(['happy', 'surprised', 'angry', 'neutral']); hedefler.push(hedefler[3] === 'happy' ? 'surprised' : 'happy');
    let i = 0, puan = 0, son = 0, tut = null, gecis = false; const SURE = 8000;
    function tur() {
      if (i >= hedefler.length) {
        const y = puan > rekor.yaris; if (y) rekor.yaris = puan;
        const soz = puan >= 400 ? 'Oyuncu musun sen?' : puan >= 250 ? 'Yüz kasların formda.' : puan > 0 ? 'Isındın sayılır, bir daha dene.' : 'Işığa dön, yüzünü biraz yaklaştır.';
        return sonuc(puan + ' puan', soz + (y && puan ? ' Bugünün en iyisi bu.' : rekor.yaris ? ' En iyin: ' + rekor.yaris + '.' : ''), () => basla(yaris), puan >= 250);
      }
      gecis = false; son = Date.now() + SURE; tut = tutucu(.6, 350);
      yaz((i + 1) + ' / ' + hedefler.length, KOMUT[hedefler[i]]); yuzKoy(hedefler[i]); doldur(0);
    }
    function gec(ok) {
      if (gecis) return; gecis = true;
      if (ok) puan += 40 + Math.round(60 * Math.max(0, son - Date.now()) / SURE);
      yaz(puan + ' puan', ok ? 'Oldu!' : 'Süre bitti, sıradaki'); katman.classList.toggle('oldu', ok);
      sonra(() => { katman.classList.remove('oldu'); i++; tur(); }, 800);
    }
    oyun = { kare(e) { if (gecis) return; const v = e ? e[hedefler[i]] || 0 : 0; doldur(v / .6); if (tut(v)) gec(true); } };
    saat = setInterval(() => { if (!gecis && Date.now() > son) gec(false); }, 200);
    tur();
  }

  // ----------------------------------------------------- 2. GÜLÜMSEME BALONU
  function balon() {
    let hava = 0, son = Date.now(), bas = son, bitti = false;
    $('oyunOrta').innerHTML = '<svg class="balon" id="balon" viewBox="0 0 100 130" aria-hidden="true"><path d="M50 104C22 90 10 66 10 44a40 40 0 0 1 80 0c0 22-12 46-40 60z" fill="#FFCF33"/><path d="M44 104h12l4 9H40z" fill="#E5B51E"/><path d="M50 113q-8 8 0 16" fill="none" stroke="#fff" stroke-width="2"/><circle cx="37" cy="44" r="4" fill="#14213D"/><circle cx="63" cy="44" r="4" fill="#14213D"/><path d="M33 58q17 18 34 0" fill="none" stroke="#14213D" stroke-width="4" stroke-linecap="round"/></svg>';
    yaz('Gülümseme balonu', 'Gülümsedikçe şişer. Patlat!');
    const olcek = () => { $('balon').style.transform = 'scale(' + (.35 + hava * .75) + ')'; };
    olcek();
    oyun = { kare(e) {
      if (bitti) return; const t = Date.now(), dt = Math.min(t - son, 700); son = t;
      const v = e ? e.happy || 0 : 0;
      hava = Math.max(0, hava + (v > .5 ? v * dt / 5000 : -dt / 9000)); olcek(); doldur(hava);
      yaz(null, v > .5 ? (hava > .7 ? 'Az kaldı, bırakma!' : 'Şişiyor, devam!') : 'Gülümse, hava kaçıyor');
      if (hava >= 1) { bitti = true; const sn = ((t - bas) / 1000).toFixed(1).replace('.', ','); $('oyunOrta').innerHTML = '<div class="oyun-sayi">Pat!</div>'; konfeti();
        clearInterval(saat); sonra(() => sonuc('Balonu patlattın', sn + ' saniyede. Numaradan gülmek bile bazen gerçeğini getirir.', () => basla(balon), true), 700); }
    } };
    saat = setInterval(() => { if (!bitti && Date.now() - bas > 30000) { bitti = true; sonuc('Balon indi', 'Bugün gülesin yoksa sorun değil. O da olur.', () => basla(balon), false); } }, 300);
  }

  // -------------------------------------------------------- 3. YÜZ HAFIZASI
  function hafiza() {
    const H = ['happy', 'surprised', 'angry']; let dizi = [], adim = 0, dinle = false, son = 0, tut = null, tamam = 0; const SURE = 7000;
    const ekle = () => { const s = H.filter(x => x !== dizi[dizi.length - 1]); dizi.push(s[Math.floor(Math.random() * s.length)]); };
    function goster() {
      dinle = false; ekle(); if (dizi.length < 2) ekle();
      yaz(dizi.length + ' yüz', 'İyi bak, sırayı aklında tut'); doldur(0);
      let k = 0; const sira = () => { if (k >= dizi.length) { yuzKoy(null); adim = 0; hazirla(); return; } yuzKoy(dizi[k++], 120); sonra(() => { yuzKoy(null); sonra(sira, 250); }, 950); };
      sonra(sira, 500);
    }
    function hazirla() { tut = tutucu(.6, 350); son = Date.now() + SURE; dinle = true; yaz('Sıra sende', (adim + 1) + '. yüz neydi? Yap!'); doldur(0); }
    oyun = { kare(e) {
      if (!dinle) return; const v = e ? e[dizi[adim]] || 0 : 0; doldur(v / .6);
      if (!tut(v)) return;
      dinle = false; yuzKoy(dizi[adim], 96); katman.classList.add('oldu'); adim++;
      sonra(() => { katman.classList.remove('oldu'); yuzKoy(null); if (adim < dizi.length) return hazirla(); tamam = dizi.length; if (tamam > rekor.hafiza) rekor.hafiza = tamam; if (tamam >= 7) return bitti(); yaz(null, 'Doğru! Bir tane daha geliyor'); konfeti(); sonra(goster, 1000); }, 600);
    } };
    function bitti() { sonuc(tamam ? tamam + ' yüzü aklında tuttun' : 'Isınma turuydu', (tamam < 7 && dizi[adim] ? 'Sıradaki "' + S[dizi[adim]].ad + '" idi. ' : 'Hepsini bildin! ') + (rekor.hafiza ? 'En iyin: ' + rekor.hafiza + '.' : 'Bir daha dene.'), () => basla(hafiza), tamam >= 3); }
    saat = setInterval(() => { if (dinle && Date.now() > son) { dinle = false; bitti(); } }, 200);
    goster();
  }

  // ------------------------------------------------------- CANLI İFADE PANELİ
  let satir = {}, zamanlar = [];
  function panelKur() {
    const kok = $('canliSatirlar');
    SIRA.forEach(k => { const d = el('div', 'canli-satir'); d.appendChild(el('span', '', S[k].ad)); const c = el('div', 'canli-cubuk'), i = el('i'); i.style.background = O.RENK[k]; c.appendChild(i); d.appendChild(c); const y = el('span', 'canli-yuzde', '0%'); d.appendChild(y); kok.appendChild(d); satir[k] = { i, y }; });
  }
  function panelGuncelle(e) {
    const t = Date.now(); zamanlar.push(t); zamanlar = zamanlar.filter(x => t - x <= 3000);
    if (!$('canliPanel').open) return;
    SIRA.forEach(k => { const v = Math.round((e ? e[k] || 0 : 0) * 100); satir[k].i.style.width = v + '%'; satir[k].y.textContent = v + '%'; });
    const sn = zamanlar.length > 1 ? (zamanlar.length - 1) * 1000 / (t - zamanlar[0]) : 0;
    $('canliHiz').textContent = e ? 'Bu cihazda saniyede yaklaşık ' + sn.toFixed(1).replace('.', ',') + ' kez bakıyor.' : 'Şu an yüz görmüyor.';
  }

  // ---------------------------------------------------------- SÜRPRİZ KARTLARI
  const B = 'Şaşırtıcı bilgi', G = 'Minik görev', Q = 'Bir soru', Y = 'Sana bir not';
  const NESELI = [
    [B, 'Ahtapotun üç kalbi var ve kanı mavi.'], [B, 'Wombatın kakası küp şeklinde. Evet, küp.'], [B, 'Venüs\'te bir gün, bir yıldan uzun sürer.'],
    [B, 'Kelebekler tadı ayaklarıyla alır.'], [B, 'Şimşeğin ısıttığı hava, Güneş\'in yüzeyinden daha sıcak olabilir.'], [B, 'Botanikte muz bir üzümsü meyvedir, çilek değildir.'],
    [B, 'Bal arıları insan yüzlerini ayırt etmeyi öğrenebiliyor.'], [B, 'Deniz samurları uyurken bazen el ele tutuşur.'],
    [G, 'Bugün birine hiç beklemediği bir anda güzel bir şey söyle.'], [G, 'Sıradaki teneffüste hiç oturmadığın bir yere otur.'], [G, 'Yanındakine 3 kelimeyle bugününü anlattır.'],
    [G, 'Kullanmadığın elinle adını yaz. Sonucu sakla.'], [G, 'Bir dakika boyunca kimseye telefonla bakma. Zor, değil mi?'],
    [Q, 'Bugün bir filmin sahnesi olsaydı, arkada hangi şarkı çalardı?'], [Q, 'Bir günlüğüne okul müdürü olsan ilk neyi değiştirirdin?'], [Q, 'Son bir haftada seni en çok güldüren şey neydi?'], [Q, 'On yıl sonraki sen, bugünkü sana ne derdi?']
  ];
  const YUMUSAK = [
    [Y, 'Bugün her şeyi halletmek zorunda değilsin. Bir tane yeter.'], [Y, 'Yardım istemek zayıflık değil, iyi bir karardır.'], [Y, 'Böyle hissetmen seni zor biri yapmaz.'], [Y, 'Yavaş gitmek de gitmektir.'],
    [G, 'Bir bardak su iç. Yavaş yavaş, tadına vararak.'], [G, 'Pencereden bak ve en uzaktaki şeyi bul.'], [G, 'Avuçlarını birbirine sürt, ısınınca yüzüne koy.'], [G, 'Sevdiğin bir şarkıyı baştan sona, başka bir şey yapmadan dinle.'],
    [B, 'Deniz samurları uyurken bazen el ele tutuşur, birbirlerinden uzaklaşmasınlar diye.'], [B, 'İneklerin de yakın arkadaşları olur. Yanındayken daha sakindirler.'],
    [Q, 'Yanında kendini en rahat hissettiğin kişi kim?'], [Q, 'Bugün sana en iyi gelecek küçük şey ne olurdu?']
  ];
  const deste = {};
  function cek(agir) {
    const ad = agir ? 'y' : 'n'; if (!deste[ad] || !deste[ad].length) deste[ad] = karistir(agir ? YUMUSAK : NESELI);
    return deste[ad].pop();
  }

  window.EmotiOyun = {
    kare(e) { try { panelGuncelle(e); if (oyun) { oyun.kare(e); return true; } } catch (x) { bitir(); } return false; },
    bitir, cek
  };
  try {
    katmanKur(); panelKur();
    $('oyunYaris').onclick = () => basla(yaris); $('oyunBalon').onclick = () => basla(balon); $('oyunHafiza').onclick = () => basla(hafiza);
    if (new URLSearchParams(location.search).get('demo') === '1' || (window.EMOTISENSE || {}).OYUNLAR === false) { $('oyunBolum').hidden = true; $('canliPanel').hidden = true; }
  } catch (e) { if (window.console) console.warn('oyun', e); }
})();
