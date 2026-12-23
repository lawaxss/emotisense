// Duygu odaları: ifade bir kapı açar, girip girmemek öğrencinin kararıdır. Her oda üç duraktır: yap, düşün, yanına al.
// Kim olduğuna bakmaz, yüz tanıma yapmaz. Odada yazılan ve seçilen hiçbir şey kaydedilmez ve gönderilmez.
(function () {
  const O = window.Ortak, $ = id => document.getElementById(id);
  const HAREKET = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  function el(tag, cls, txt) { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function dugme(cls, txt, fn) { const b = el('button', cls, txt); b.type = 'button'; b.onclick = fn; return b; }
  let temizlik = [], cikis = null, acikOda = null;
  const soyle = t => { $('odaSoz').textContent = t; };
  const sonra = (fn, ms) => { const z = setTimeout(fn, ms); temizlik.push(() => clearTimeout(z)); };
  const alt = () => { const a = $('odaAlt'); a.innerHTML = ''; return a; };
  function durak(n) { $('odaDurak').innerHTML = [1, 2, 3].map(i => '<i class="' + (i <= n ? 'dolu' : '') + '"></i>').join('') + '<span>' + n + ' / 3</span>'; }

  function yaziKutusu(etiket, dugmeAdi, birak, en) {
    const f = el('form', 'oda-form'); f.autocomplete = 'off';
    const l = el('label', '', etiket); l.htmlFor = 'odaYazi';
    const i = el('input'); i.id = 'odaYazi'; i.maxLength = en || 40;
    const b = el('button', 'dugme', dugmeAdi); b.type = 'submit';
    const s = el('div', 'oda-form-satir'); s.append(i, b); f.append(l, s, el('p', 'oda-ipucu', 'Kaydedilmez, kimse görmez. Birinin bilmesini istersen aşağıdan rehber öğretmene bildirim gönderebilirsin.'));
    f.onsubmit = e => { e.preventDefault(); const t = i.value.trim(); if (!t) { i.focus(); return; } birak(t); };
    alt().appendChild(f);
  }
  function secim(soru, liste, fn) {
    durak(2); soyle(soru); const c = el('div', 'cipler');
    liste.forEach(x => c.appendChild(dugme('cip', x, () => fn(x)))); alt().appendChild(c);
  }
  // Son durak: öğrencinin yanında götüreceği tek cümle.
  function yaninaAl(metin, mesaj, ek) {
    durak(3); soyle(mesaj ? 'İstersen bu cümleyi kullan, kendine göre değiştir.' : 'Bunu yanına al.');
    const a = alt(), k = el('p', 'al-kart', metin); a.appendChild(k); const s = el('div', 'veda-dugmeler');
    if (mesaj && navigator.clipboard) { const b = dugme('dugme', 'Kopyala', () => navigator.clipboard.writeText(metin).then(() => { b.textContent = 'Kopyalandı'; }, () => { b.textContent = 'Kopyalanamadı'; })); s.appendChild(b); }
    (ek || []).forEach(x => s.appendChild(dugme('dugme ikincil', x[0], x[1])));
    s.appendChild(dugme('dugme ikincil', 'Baştan', () => baslat(acikOda))); a.appendChild(s);
  }

  // Büyüyüp küçülen daireyle nefes: 4 saniye al, 6 saniye ver.
  function nefes(s, cls, tekrar, bitince) {
    const m = el('div', cls); s.appendChild(m); let i = 0;
    const tur = () => { if (i >= tekrar * 2) { m.remove(); bitince(); return; } const al = i % 2 === 0; i++; m.style.transitionDuration = (al ? 4 : 6) + 's'; m.classList.toggle('dolun', al); soyle(al ? 'Büyürken nefes al' : 'Küçülürken yavaşça ver'); sonra(tur, al ? 4000 : 6000); };
    sonra(tur, 400);
  }
  function onceNefes(s, devam) {
    soyle('Önce iki yavaş nefes.'); let gecti = false; const git = () => { if (gecti) return; gecti = true; temizlik.forEach(f => f()); temizlik = []; s.querySelectorAll('.nefes-top').forEach(x => x.remove()); alt(); devam(); };
    alt().appendChild(dugme('dugme ikincil', 'Nefesi geç', git)); nefes(s, 'ay nefes-top', 2, git);
  }

  // ---------------------------------------------------------------- GÖKYÜZÜ
  const DEGER = {
    'Arkadaşlık': 'Bir arkadaşına bugün "Nasılsın?" de ve cevabını gerçekten dinle.', 'Aile': 'Evden birine on dakika ayır, telefon yanında olmasın.',
    'Özgürlük': 'Bu hafta bir saatini yalnızca senin seçtiğin bir şeye ayır.', 'Merak': 'Hep merak ettiğin bir şeyi bugün on dakika araştır.',
    'Müzik': 'Sevdiğin bir şarkıyı başka hiçbir şey yapmadan dinle.', 'Spor': 'Bugün on dakika hareket et, ne olduğu fark etmez.',
    'Adalet': 'Haksızlık gördüğün bir yerde bu hafta bir cümle söyle.', 'Başarı': 'Büyük hedefinin en küçük parçasını seç ve bugün onu bitir.',
    'Huzur': 'Gün içinde beş dakikanı sessiz bir yerde geçir.', 'Cesaret': 'Ertelediğin bir şeyi bu hafta bir kez dene.',
    'Mizah': 'Bugün birini güldür.', 'Üretmek': 'Bir şey yap: çiz, yaz, kodla, pişir. Kötü olması serbest.'
  };
  function gokyuzu(s) {
    const NS = 'http://www.w3.org/2000/svg', v = document.createElementNS(NS, 'svg'), c = document.createElementNS(NS, 'polyline'), n = [], secilen = [], hepsi = [];
    v.setAttribute('viewBox', '0 0 100 100'); v.setAttribute('preserveAspectRatio', 'none'); v.setAttribute('aria-hidden', 'true'); v.appendChild(c); s.appendChild(v);
    soyle('Her yıldız hayattan bir şey. Senin için en önemli 5 tanesini seç.');
    Object.keys(DEGER).forEach((ad, i) => {
      const x = 17 + (i % 3) * 33 + Math.random() * 6 - 3, y = 11 + Math.floor(i / 3) * 24 + Math.random() * 6 - 3;
      const b = dugme('yildiz', '', () => {
        if (secilen.length >= 5 || secilen.includes(ad)) return;
        b.classList.add('secili'); b.setAttribute('aria-pressed', 'true'); secilen.push(ad); n.push(x + ',' + (y - 2)); c.setAttribute('points', n.join(' '));
        if (secilen.length < 5) { soyle(5 - secilen.length + ' yıldız daha.'); return; }
        hepsi.forEach(h => { if (!h.classList.contains('secili')) h.classList.add('sonuk'); });
        soyle('Bu takımyıldız sana özel. Yolunu kaybedince bakacağın yer burası.');
        yaziKutusu('Takımyıldızına bir ad ver', 'Adını koy', t => { s.appendChild(el('p', 'gok-ad', t)); ikinci(); }, 18);
      });
      b.append(el('span', '', '★'), el('small', '', ad)); b.style.left = x + '%'; b.style.top = y + '%'; hepsi.push(b); s.appendChild(b);
    });
    function ikinci() { secim('Bu beşinden hangisine son zamanlarda en az zaman ayırdın?', secilen, d => {
      hepsi.forEach(h => h.classList.toggle('parlak', h.querySelector('small').textContent === d)); yaninaAl(d + ': ' + DEGER[d], false, [['Ayla nefes al', ay]]); }); }
    function ay() { alt(); nefes(s, 'ay', 4, () => yaninaAl('Gökyüzü hep orada. Sen de istediğin zaman dönebilirsin.')); }
    // Kayan yıldız: yakalayana kısa bir not
    const kay = () => { const k = dugme('kayan', '✦', () => { k.remove(); const q = window.EmotiOyun ? EmotiOyun.cek(true) : null; if (q) { const p = el('p', 'gok-not', q[0] + ': ' + q[1]); s.appendChild(p); sonra(() => p.remove(), 8000); } }); k.setAttribute('aria-label', 'Kayan yıldızı yakala'); s.appendChild(k); sonra(() => k.remove(), 5000); sonra(kay, 16000); };
    if (HAREKET) sonra(kay, 9000);
  }

  const ODALAR = {
    happy: { ad: 'Işık Odası', tur: 'Minnet egzersizi, 2 dakika', giris: 'İyi hissettiğin an, zor günler için ışık toplama zamanı.', kur(s) {
      const sorular = ['Bugün seni kim güldürdü?', 'Bu hafta neyi iyi yaptın?', 'Hangi şarkı seni hep iyi yapar?', 'Kime teşekkür etmek istersin?', 'Bu anı kiminle paylaşırdın?'];
      soyle('Beş fener var. Birini yak, sorusuna içinden cevap ver. Acele etme.');
      let yanan = 0; const sira = el('div', 'fenerler'); s.appendChild(sira);
      sorular.forEach((q, i) => { const b = dugme('fener', '', () => { if (s.classList.contains('bekle')) return; if (!b.classList.contains('yandi')) { b.classList.add('yandi'); yanan++; s.style.setProperty('--isik', yanan / 5); s.classList.add('bekle'); sonra(() => { s.classList.remove('bekle'); if (yanan === 5) ikinci(); }, 4000); } if (yanan < 5 || $('odaDurak').textContent[0] === '1') soyle(q); }); b.setAttribute('aria-label', (i + 1) + '. fener'); b.appendChild(el('i')); sira.appendChild(b); });
      const M = { 'Bir arkadaşıma': 'Bugün aklıma geldin. İyi ki varsın.', 'Aileden birine': 'Bugün güzel bir gün geçirdim, bunu bil istedim. Teşekkür ederim.', 'Bir öğretmenime': 'Hocam, emeğiniz için teşekkür ederim. İşe yaradı.', 'Gelecekteki bana': 'Zor bir günde bunu oku: Bugün iyiydin. Yine olursun.' };
      function ikinci() { secim('Oda aydınlandı. Bu ışığın birazını kime göndermek istersin?', Object.keys(M), k => yaninaAl(M[k], true)); }
    } },
    neutral: { ad: 'Gökyüzü Odası', tur: 'Değerler egzersizi, 3 dakika', giris: 'Sakin bir an, nereye gittiğine bakmak için iyi bir an.', kur: gokyuzu },
    sad: { ad: 'Yağmur Odası', tur: 'Duyguyu yazma egzersizi, 2 dakika', giris: 'Dışarıda yağmur var, içerisi sıcak. Acelen yok.', kur(s) {
      if (HAREKET) for (let i = 0; i < 36; i++) { const d = el('i', 'damla'); d.style.left = Math.random() * 100 + '%'; d.style.animationDuration = 1 + Math.random() * 1.2 + 's'; d.style.animationDelay = -Math.random() * 2 + 's'; s.appendChild(d); }
      const cam = el('p', 'cam-yazi'); s.appendChild(cam);
      onceNefes(s, () => { soyle('İçinden geçen bir şeyi buğulu cama yaz. Tek kelime de olur.');
      yaziKutusu('Cama ne yazmak istersin?', 'Yaz', t => { cam.textContent = t; if (HAREKET) cam.classList.add('siliniyor'); alt(); soyle('Yağmur yavaş yavaş siliyor. Sadece izle.'); sonra(() => { cam.textContent = ''; ikinci(); }, 8000); }); });
      const M = { 'Biri beni dinlesin': 'Güvendiğin birine şunu yaz: "Biraz moralim bozuk. Çözmene gerek yok, dinler misin?"', 'Biraz yalnız kalayım': 'Kendine yarım saat ver. Sonra bir kişiye kısacık yaz, nasıl olduğunu bilsin.', 'Kafam dağılsın': 'Yerinden kalk, on dakika yürü ya da seni güldüren bir şey aç. Kaçmak değil, mola vermek bu.', 'Yardım lazım': 'Bunu fark etmek önemli. Bugün bir yetişkine söyle. Aşağıdaki düğmeyle rehber öğretmene de haber verebilirsin.', 'Bilmiyorum': 'Bilmemek de olur. Su iç, biraz dinlen, yarın bir daha bak. Birkaç gün sürerse birine anlat.' };
      function ikinci() { secim('Cam temizlendi. Şu an sana en çok ne iyi gelir?', Object.keys(M), k => yaninaAl(M[k])); }
    } },
    angry: { ad: 'Soğuma Odası', tur: 'Nefesle sakinleşme egzersizi, 2 dakika', giris: 'Kızmakta sorun yok. Önce soğutalım, sonra ne diyeceğine bakalım.', kur(s) {
      let isi = 100, basili = false, bitti = false; const t = dugme('tas', '', null); t.setAttribute('aria-label', 'Taşı soğutmak için basılı tut'); const y = el('span', '', '100°'); t.appendChild(y); s.appendChild(t);
      const bas = e => { if (e.type === 'keydown' && e.key !== ' ' && e.key !== 'Enter') return; if (e.type === 'keydown') e.preventDefault(); basili = true; }, birak = () => { basili = false; };
      ['pointerdown', 'keydown'].forEach(k => t.addEventListener(k, bas)); ['pointerup', 'pointercancel', 'pointerleave', 'keyup', 'blur'].forEach(k => t.addEventListener(k, birak)); t.addEventListener('contextmenu', e => e.preventDefault());
      const iv = setInterval(() => { if (bitti) return; isi = Math.max(0, Math.min(100, isi + (basili ? -0.75 : 0.2))); y.textContent = Math.round(isi) + '°'; t.style.setProperty('--isi', isi / 100);
        if (isi <= 0) { bitti = true; ikinci(); } else soyle(basili ? 'Nefesini yavaşça ver... Bitince al, bırakma.' : 'Taşa basılı tut, nefesini yavaşça ver.'); }, 100);
      temizlik.push(() => clearInterval(iv));
      const M = { 'Haksızlık': 'Bana haksızlık yapıldığını düşünüyorum. Bir de benim tarafımı dinlemeni istiyorum.', 'Kırgınlık': 'Bu beni kırdı. Önemsiz gibi görünebilir ama benim için değil.', 'Yorgunluk': 'Şu an çok yorgunum, konuşursak kötü konuşurum. Biraz dinlenip geleyim.', 'Utanç': 'Herkesin önünde olunca zor geldi. Bir dahaki sefere bana ayrı söyle.', 'Çaresizlik': 'Ne yapacağımı bilemedim, o yüzden kızdım. Bana yardım eder misin?' };
      function ikinci() { secim('Buz gibi oldu. Kızgınlığın altında en çok ne vardı?', Object.keys(M), k => yaninaAl(M[k], true)); }
    } },
    fearful: { ad: 'Bulut Odası', tur: 'Kaygıyı ayırma egzersizi, 2 dakika', giris: 'Kafanın içinde dönüp duran şeyi dışarı çıkaralım.', kur(s) {
      onceNefes(s, () => { soyle('Aklını en çok kurcalayan tek şeyi yaz.');
      yaziKutusu('Aklındaki şey ne?', 'Buluta koy', t => { const b = el('div', 'bulut', t); s.appendChild(b);
        secim('Bu ne kadar senin elinde?', ['Elimde', 'Biraz elimde', 'Elimde değil'], k => { if (k === 'Elimde değil' && HAREKET) { b.classList.add('ucuyor'); sonra(() => b.remove(), 9000); } else if (k === 'Elimde değil') b.remove(); else b.classList.add('parca');
          yaninaAl({ 'Elimde': 'O zaman küçült. Bugün yapabileceğin on dakikalık ilk parça ne? Yalnızca onu yap.', 'Biraz elimde': 'İkiye ayır: Elimde olan ve olmayan. Bugün yalnızca birinciye bak.', 'Elimde değil': 'Elinde olmayan bir şeyi taşımak yorar. Bırak biraz uzaklaşsın. Geri gelirse birine anlat, iki kişi daha kolay taşır.' }[k]); }); }); });
    } },
    surprised: { ad: 'Merak Odası', tur: 'Dikkat egzersizi, 2 dakika', giris: 'Şaşırınca dikkat dağılır. Onu yavaşça geri toplayalım.', kur(s) {
      soyle('Işığı yalnızca gözlerinle takip et. Yarım dakika sürecek, kaç kez parladığını içinden say.');
      const isik = el('div', 'odak-isik'); s.appendChild(isik); const hedef = 4 + Math.floor(Math.random() * 4), adim = 12, parla = new Set();
      while (parla.size < hedef) parla.add(1 + Math.floor(Math.random() * (adim - 1)));
      let i = 0; const git = () => { if (i >= adim) { bitti(); return; } isik.style.left = 15 + Math.random() * 70 + '%'; isik.style.top = 18 + Math.random() * 64 + '%';
        if (parla.has(i)) sonra(() => { isik.classList.add('parladi'); sonra(() => isik.classList.remove('parladi'), 700); }, 1200); i++; sonra(git, 2700); };
      alt().appendChild(dugme('dugme', 'Başla', () => { alt(); soyle('Aklın başka yere giderse sorun değil, ışığa geri dön.'); git(); }));
      function bitti() { const c = el('div', 'cipler'); soyle('Kaç kez parladı?'); [4, 5, 6, 7].forEach(x => c.appendChild(dugme('cip', String(x), () => { soyle((x === hedef ? 'Evet, ' : 'Bu sefer ') + hedef + ' kez parladı. Aklın kaydıysa bu normal. Dikkati geri getirmek egzersizin kendisi.'); alt().appendChild(dugme('dugme', 'Devam', ikinci)); }))); alt().appendChild(c); }
      function ikinci() { secim('Şimdi sakin kafayla: Seni bugün ne şaşırttı?', ['Bir insan', 'Bir haber', 'Kendim', 'Bilmiyorum'], x => yaninaAl({ 'Bir insan': 'İnsanlar tek bir hâllerinden ibaret değil. Merak ettiğini ona sor.', 'Bir haber': 'Tepki vermeden önce tek soru sor: Bunu kim söylüyor, nereden biliyor?', 'Kendim': 'Kendine şaşırmak güzel. Demek ki hâlâ keşfedilecek bir yerin var.', 'Bilmiyorum': 'Bir isim bulman gerekmiyor. Dağılınca yarım dakika tek bir noktaya bakmak yeter.' }[x])); }
    } },
    disgusted: { ad: 'Sınır Odası', tur: 'Hayır deme egzersizi, 2 dakika', giris: 'Ortadaki daire senin alanın. İçeri kimin, neyin gireceğine sen karar verirsin.', kur(s) {
      s.appendChild(el('div', 'oda-alan', 'Senin alanın')); const yer = [[22, 16], [76, 18], [15, 50], [85, 52], [25, 84], [74, 84]];
      const M = { 'Israr': 'Hayır dedim. Tekrar sorman cevabımı değiştirmiyor.', 'Kötü şaka': 'Bu bana komik gelmiyor. Bir daha yapma.', 'Dedikodu': 'O burada yokken onun hakkında konuşmak istemiyorum.', 'Baskı': 'Şimdi karar vermek zorunda değilim. Düşünüp söylerim.', 'Lakap': 'Bana adımla seslen.', 'Karışılması': 'Fikrini duydum. Bu konuda kararı ben vereceğim.' }, L = Object.keys(M); let k = L.length;
      soyle('Alanında istemediğin şeylere dokun, dışarı çıksınlar.');
      L.forEach((t, i) => { const b = dugme('istemem', t, () => { b.disabled = true; b.style.setProperty('--x', (yer[i][0] - 50) * 8 + 'px'); b.style.setProperty('--y', (yer[i][1] - 50) * 6 + 'px'); b.classList.add('gitti'); k--; if (k) soyle('"' + t + '" dışarıda. Kaldı ' + k + '.'); else { soyle('Alanın sana kaldı.'); sonra(() => secim('Gerçek hayatta hangisine "hayır" demek en zor?', L, x => yaninaAl(M[x], true)), 1200); } }); b.style.left = yer[i][0] + '%'; b.style.top = yer[i][1] + '%'; s.appendChild(b); });
    } }
  };

  function kur() {
    const d = el('dialog'); d.id = 'odaDlg'; d.setAttribute('aria-labelledby', 'odaAd');
    d.innerHTML = '<div class="oda-ust"><div><h2 id="odaAd"></h2><span class="oda-tur" id="odaTur"></span></div><button type="button" class="dugme ikincil kucuk" id="odaCik">Odadan çık</button></div><p id="odaGiris"></p><div class="oda-sahne" id="odaSahne"></div><div class="oda-durak" id="odaDurak"></div><p id="odaSoz" aria-live="polite"></p><div id="odaAlt"></div><button type="button" class="dugme hayalet" id="odaRehber">Rehber öğretmene bildirim gönder</button><div class="kanat sol" aria-hidden="true"></div><div class="kanat sag" aria-hidden="true"></div>';
    document.body.appendChild(d);
    $('odaCik').onclick = () => d.close();
    $('odaRehber').onclick = () => { cikis = null; d.close(); const r = $('rehberBtn'); if (r && !r.disabled) r.click(); };
    d.addEventListener('close', () => { sil(); acikOda = null; const c = cikis; cikis = null; if (c) c(); });
  }
  function sil() { temizlik.forEach(f => f()); temizlik = []; $('odaSahne').innerHTML = ''; $('odaSahne').className = 'oda-sahne'; $('odaSahne').removeAttribute('style'); $('odaAlt').innerHTML = ''; }
  function baslat(key) { sil(); durak(1); ODALAR[key].kur($('odaSahne')); }
  function ac(key, bitince) {
    const o = ODALAR[key]; if (!o || acikOda) return; acikOda = key; cikis = bitince;
    const d = $('odaDlg'); d.dataset.oda = key; d.style.setProperty('--oda', O.RENK[key]);
    $('odaAd').textContent = o.ad; $('odaTur').textContent = o.tur; $('odaGiris').textContent = o.giris;
    const r = $('rehberBtn'); $('odaRehber').hidden = !r || r.disabled;
    baslat(key); d.showModal(); d.scrollTop = 0;
    d.classList.remove('aciliyor'); void d.offsetWidth; d.classList.add('aciliyor');
  }
  const acikMi = (window.EMOTISENSE || {}).ODALAR !== false;
  try { if (acikMi) { kur(); window.EmotiOda = { ac, ad: k => (ODALAR[k] || {}).ad }; } } catch (e) { if (window.console) console.warn('odalar', e); }
})();
