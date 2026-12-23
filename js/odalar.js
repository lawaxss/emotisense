// Duygu odaları: ifade bir kapı açar, girip girmemek öğrencinin kararıdır.
// Kim olduğuna bakmaz, yüz tanıma yapmaz. Odada yazılan hiçbir şey kaydedilmez ve gönderilmez.
(function () {
  const O = window.Ortak, $ = id => document.getElementById(id);
  const HAREKET = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  function el(tag, cls, txt) { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function dugme(cls, txt, fn) { const b = el('button', cls, txt); b.type = 'button'; b.onclick = fn; return b; }
  let temizlik = [], cikis = null, acikOda = null;
  const soyle = t => { $('odaSoz').textContent = t; };
  const sonra = (fn, ms) => { const z = setTimeout(fn, ms); temizlik.push(() => clearTimeout(z)); };

  // Yazılan söz sahnede belirir, sonra kaybolur.
  function yaziKutusu(etiket, dugmeAdi, birak) {
    const f = el('form', 'oda-form'); f.autocomplete = 'off';
    const l = el('label', '', etiket); l.htmlFor = 'odaYazi';
    const i = el('input'); i.id = 'odaYazi'; i.maxLength = 40;
    const b = el('button', 'dugme', dugmeAdi); b.type = 'submit';
    const s = el('div', 'oda-form-satir'); s.append(i, b); f.append(l, s, el('p', 'oda-ipucu', 'Kaydedilmez, kimse görmez. Birinin bilmesini istersen aşağıdan rehber öğretmene bildirim gönderebilirsin.'));
    f.onsubmit = e => { e.preventDefault(); const t = i.value.trim(); if (!t) { i.focus(); return; } i.value = ''; birak(t); };
    $('odaAlt').appendChild(f);
  }

  const ODALAR = {
    happy: { ad: 'Işık Odası', giris: 'Karanlık bir oda ve beş fener. Dokun, yak.', kur(s) {
      const sorular = ['Bugün seni kim güldürdü?', 'Bu hafta neyi iyi yaptın?', 'Hangi şarkı seni hep iyi yapar?', 'Kime teşekkür etmek istersin?', 'Bu anı kiminle paylaşırdın?'];
      let yanan = 0; const sira = el('div', 'fenerler'); s.appendChild(sira);
      sorular.forEach((q, i) => { const b = dugme('fener', '', () => { if (!b.classList.contains('yandi')) { b.classList.add('yandi'); yanan++; s.style.setProperty('--isik', yanan / 5); } soyle(yanan === 5 ? q + ' Bütün oda aydınlandı.' : q); }); b.setAttribute('aria-label', (i + 1) + '. fener'); b.appendChild(el('i')); sira.appendChild(b); });
    } },
    neutral: { ad: 'Gökyüzü Odası', giris: 'Acele yok. Yıldızlara dokun, kendi takımyıldızını çiz.', kur(s) {
      const NS = 'http://www.w3.org/2000/svg';
      const kur = () => { s.innerHTML = ''; const v = document.createElementNS(NS, 'svg'), c = document.createElementNS(NS, 'polyline'); v.setAttribute('viewBox', '0 0 100 100'); v.setAttribute('preserveAspectRatio', 'none'); v.setAttribute('aria-hidden', 'true'); v.appendChild(c); s.appendChild(v); const n = [];
        for (let i = 0; i < 12; i++) { const x = 12 + (i % 4) * 25 + Math.random() * 10 - 5, y = 16 + Math.floor(i / 4) * 32 + Math.random() * 14 - 7;
          const b = dugme('yildiz', '★', () => { if (b.classList.contains('secili')) return; b.classList.add('secili'); n.push(x + ',' + y); c.setAttribute('points', n.join(' ')); soyle(n.length < 5 ? 'Bir tane daha seç.' : n.length === 12 ? 'Bütün gökyüzünü bağladın.' : 'Bu artık senin takımyıldızın. Adını sen koy.'); });
          b.style.left = x + '%'; b.style.top = y + '%'; b.setAttribute('aria-label', (i + 1) + '. yıldız'); s.appendChild(b); } };
      kur(); $('odaAlt').appendChild(dugme('dugme ikincil', 'Yeni gökyüzü', () => { kur(); soyle('Yeni bir gökyüzü.'); }));
    } },
    sad: { ad: 'Yağmur Odası', giris: 'Dışarıda yağmur var, içerisi sıcak. Cama bir şey yaz, silinip gitsin.', kur(s) {
      if (HAREKET) for (let i = 0; i < 36; i++) { const d = el('i', 'damla'); d.style.left = Math.random() * 100 + '%'; d.style.animationDuration = 1 + Math.random() * 1.2 + 's'; d.style.animationDelay = -Math.random() * 2 + 's'; s.appendChild(d); }
      const cam = el('p', 'cam-yazi'); s.appendChild(cam); let z = 0;
      yaziKutusu('Cama ne yazmak istersin?', 'Yaz', t => { cam.textContent = t; cam.classList.remove('siliniyor'); void cam.offsetWidth; if (HAREKET) cam.classList.add('siliniyor'); soyle('Yağmur yavaş yavaş siliyor.'); const benim = ++z; sonra(() => { if (benim !== z) return; cam.textContent = ''; soyle('Cam temiz. Yağmurlar da durur.'); }, 9000); });
    } },
    angry: { ad: 'Soğuma Odası', giris: 'Elinde kızgın bir taş var. Basılı tut ve nefesini yavaşça ver, soğusun.', kur(s) {
      let isi = 100, basili = false, bitti = false; const t = dugme('tas', '', null); t.setAttribute('aria-label', 'Taşı soğutmak için basılı tut'); const y = el('span', '', '100°'); t.appendChild(y); s.appendChild(t);
      const bas = e => { if (e.type === 'keydown' && e.key !== ' ' && e.key !== 'Enter') return; if (e.type === 'keydown') e.preventDefault(); basili = true; }, birak = () => { basili = false; };
      ['pointerdown', 'keydown'].forEach(k => t.addEventListener(k, bas)); ['pointerup', 'pointercancel', 'pointerleave', 'keyup', 'blur'].forEach(k => t.addEventListener(k, birak)); t.addEventListener('contextmenu', e => e.preventDefault());
      const iv = setInterval(() => { if (bitti) return; isi = Math.max(0, Math.min(100, isi + (basili ? -0.75 : 0.2))); y.textContent = Math.round(isi) + '°'; t.style.setProperty('--isi', isi / 100);
        if (isi <= 0) { bitti = true; soyle('Buz gibi oldu. Şimdi ne söylemek istediğini daha rahat bulabilirsin.'); } else soyle(basili ? 'Yavaşça ver... Bitince nefes al, bırakma.' : 'Basılı tut, nefesini yavaşça ver.'); }, 100);
      temizlik.push(() => clearInterval(iv));
    } },
    fearful: { ad: 'Bulut Odası', giris: 'Aklını kurcalayan tek bir şeyi buluta koy, biraz uzaklaşsın.', kur(s) {
      yaziKutusu('Aklındaki şey ne?', 'Buluta koy', t => { const b = el('div', 'bulut' + (HAREKET ? ' ucuyor' : ''), t); s.appendChild(b); soyle('Bir nefes al ve gidişini izle.'); sonra(() => { b.remove(); soyle('Şimdilik biraz uzağa gitti. Geri gelirse birine de anlat, iki kişi daha kolay taşır.'); }, 9000); });
    } },
    surprised: { ad: 'Merak Odası', giris: 'Altı kutu var. Hangisinde ne olduğunu biz de bilmiyoruz.', kur(s) {
      const g = el('div', 'kutular'); s.appendChild(g);
      for (let i = 0; i < 6; i++) { const b = dugme('kutu-s', '?', () => { if (b.classList.contains('acildi')) { soyle(b.dataset.t); return; } const k = window.EmotiOyun ? EmotiOyun.cek(false) : ['Minik görev', 'Bugün hiç denemediğin küçük bir şey dene.']; b.classList.add('acildi'); b.textContent = { 'Şaşırtıcı bilgi': '!', 'Minik görev': '✓', 'Bir soru': '…' }[k[0]] || '✓'; b.dataset.t = k[0] + ': ' + k[1]; soyle(b.dataset.t); }); b.setAttribute('aria-label', (i + 1) + '. kutu'); g.appendChild(b); }
    } },
    disgusted: { ad: 'Sınır Odası', giris: 'Ortadaki daire senin alanın. İstemediğin şeye dokun, dışarı çıksın.', kur(s) {
      s.appendChild(el('div', 'alan', 'Senin alanın')); const L = ['Israr', 'Kötü şaka', 'Dedikodu', 'Gürültü', 'Baskı', 'Lakap'], yer = [[22, 16], [76, 18], [15, 50], [85, 52], [25, 84], [74, 84]]; let k = L.length;
      L.forEach((t, i) => { const b = dugme('istemem', t, () => { b.disabled = true; b.style.setProperty('--x', (yer[i][0] - 50) * 8 + 'px'); b.style.setProperty('--y', (yer[i][1] - 50) * 6 + 'px'); b.classList.add('gitti'); k--; soyle(k ? '"' + t + '" dışarıda. Hayır demek hakkın.' : 'Alanın sana kaldı. Gerçek hayatta zorlanırsan bir yetişkinden destek iste.'); }); b.style.left = yer[i][0] + '%'; b.style.top = yer[i][1] + '%'; s.appendChild(b); });
    } }
  };

  function kur() {
    const d = el('dialog'); d.id = 'odaDlg'; d.setAttribute('aria-labelledby', 'odaAd');
    d.innerHTML = '<div class="oda-ust"><h2 id="odaAd"></h2><button type="button" class="dugme ikincil kucuk" id="odaCik">Odadan çık</button></div><p id="odaGiris"></p><div class="oda-sahne" id="odaSahne"></div><p id="odaSoz" aria-live="polite"></p><div id="odaAlt"></div><button type="button" class="dugme hayalet" id="odaRehber">Rehber öğretmene bildirim gönder</button><div class="kanat sol" aria-hidden="true"></div><div class="kanat sag" aria-hidden="true"></div>';
    document.body.appendChild(d);
    $('odaCik').onclick = () => d.close();
    $('odaRehber').onclick = () => { cikis = null; d.close(); const r = $('rehberBtn'); if (r && !r.disabled) r.click(); };
    d.addEventListener('close', () => { temizlik.forEach(f => f()); temizlik = []; $('odaSahne').innerHTML = ''; $('odaAlt').innerHTML = ''; acikOda = null; const c = cikis; cikis = null; if (c) c(); });
  }
  function ac(key, bitince) {
    const o = ODALAR[key]; if (!o || acikOda) return; acikOda = key; cikis = bitince;
    const d = $('odaDlg'), s = $('odaSahne'); d.dataset.oda = key; d.style.setProperty('--oda', O.RENK[key]);
    $('odaAd').textContent = o.ad; $('odaGiris').textContent = o.giris; soyle(''); s.innerHTML = ''; s.removeAttribute('style'); $('odaAlt').innerHTML = '';
    const r = $('rehberBtn'); $('odaRehber').hidden = !r || r.disabled;
    o.kur(s); d.showModal(); d.scrollTop = 0;
    d.classList.remove('aciliyor'); void d.offsetWidth; d.classList.add('aciliyor');
  }
  const acikMi = (window.EMOTISENSE || {}).ODALAR !== false;
  try { if (acikMi) { kur(); window.EmotiOda = { ac, ad: k => (ODALAR[k] || {}).ad }; } } catch (e) { if (window.console) console.warn('odalar', e); }
})();
