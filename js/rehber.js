// Rehber paneli: bekleyen talepler (yalnızca kod), anonim mesaj, durum, servis ayarları.
(function () {
  const O = window.Ortak, $ = id => document.getElementById(id);
  const DURUM_AD = { bekliyor: 'Bekliyor', goruldu: 'Görüldü', kapandi: 'Kapandı' };
  const HAZIR = [
    'Talebini gördüm. Uygun olduğunda servise gelip kodunu söylemen yeterli.',
    'Servis saatlerimiz Rehberlik servisi sayfasında yazıyor. Müsait olduğunda kodunla uğrayabilirsin.',
    'Seninle konuşmak isterim. İstersen bir teneffüste servise gel, kodunu söylemen yeterli.'
  ];

  let talepler = [], secili = null, seciliDurum = null, filtre = 'bekleyen';
  let bilinen = null, yeniKodlar = new Set(), iptalListe = null, iptalAyar = null, iptalMesaj = null;
  let ayarlar = {};
  let ses = localStorage.getItem('emotisense_ses') !== '0';

  // ------------------------------------------------------------------ OTURUM
  function giris(u) {
    const yerel = Store.mod === 'yerel';
    $('girisBolum').hidden = !!u;
    $('panelBolum').hidden = !u;
    $('demoNotu').hidden = !yerel;
    if (!u) {
      if (iptalListe) iptalListe(); if (iptalAyar) iptalAyar();
      iptalListe = iptalAyar = null; bilinen = null; secili = null;
      return;
    }
    $('oturumBilgi').textContent = u.email || '';
    $('cikisBtn').hidden = yerel;
    if (!iptalListe) {
      iptalListe = Store.talepleriDinle(listeGeldi);
      iptalAyar = Store.ayarlarDinle(a => { ayarlar = a || {}; });
    }
  }

  function listeGeldi(liste, hata) {
    const h = $('panelHata');
    if (hata || !liste) { h.hidden = false; h.textContent = 'Talepler okunamadı. Giriş yetkini ve Firebase kurallarını kontrol et.'; return; }
    h.hidden = true;
    talepler = liste;
    if (bilinen === null) bilinen = new Set(liste.map(t => t.kod));
    else {
      const yeni = liste.filter(t => !bilinen.has(t.kod));
      if (yeni.length) { yeni.forEach(t => { bilinen.add(t.kod); yeniKodlar.add(t.kod); }); bip(); O.toast(yeni.length === 1 ? 'Yeni talep geldi: ' + yeni[0].kod : yeni.length + ' yeni talep geldi.'); }
    }
    sayimCiz(); listeCiz();
    const t = talepler.find(x => x.kod === secili);
    if (t && t.durum !== seciliDurum) detayCiz();   // yalnızca durum değiştiyse yeniden çiz: yazılan mesaj silinmesin
  }

  // ------------------------------------------------------------------ LİSTE
  function sayimCiz() {
    const bekleyen = talepler.filter(t => t.durum === 'bekliyor').length;
    const bugun = new Date(); bugun.setHours(0, 0, 0, 0);
    $('sBekleyen').textContent = bekleyen;
    $('sBugun').textContent = talepler.filter(t => t.olusturma >= bugun.getTime()).length;
    $('sToplam').textContent = talepler.length;
    document.title = (bekleyen ? '(' + bekleyen + ') ' : '') + 'Rehber paneli | EmotiSense';
  }
  function listeCiz() {
    const ul = $('satirlar');
    const goster = talepler.filter(t => filtre === 'hepsi' || t.durum === 'bekliyor');
    if (!goster.length) {
      ul.innerHTML = '<li class="bos">' + (filtre === 'hepsi' ? 'Henüz talep yok.' : 'Bekleyen talep yok. Yeni bir talep gelince burada görünür.') + '</li>';
      return;
    }
    ul.innerHTML = goster.map(t => `<li><button type="button" class="satir${yeniKodlar.has(t.kod) && t.durum === 'bekliyor' ? ' yeni' : ''}" data-kod="${O.esc(t.kod)}" aria-current="${t.kod === secili}">
        <span class="k">${O.esc(t.kod)}</span><span class="z">${O.esc(O.gorece(t.olusturma))}</span>
        <span class="d">${O.esc(DURUM_AD[t.durum] || '')}${t.sinif ? ', ' + O.esc(t.sinif) + '. sınıf' : ''}</span></button></li>`).join('');
  }
  $('satirlar').addEventListener('click', e => {
    const b = e.target.closest('.satir'); if (!b) return;
    sec(b.dataset.kod);
  });
  function sec(kod) {
    secili = kod; yeniKodlar.delete(kod);
    listeCiz(); detayCiz();
    if (window.innerWidth < 880) $('detay').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function filtreyiAyarla(f) {
    filtre = f;
    $('fBekleyen').setAttribute('aria-pressed', String(f === 'bekleyen'));
    $('fHepsi').setAttribute('aria-pressed', String(f === 'hepsi'));
    listeCiz();
  }
  $('fBekleyen').onclick = () => filtreyiAyarla('bekleyen');
  $('fHepsi').onclick = () => filtreyiAyarla('hepsi');

  // ------------------------------------------------------------------ DETAY
  function detayCiz() {
    if (iptalMesaj) { iptalMesaj(); iptalMesaj = null; }
    const d = $('detay');
    const t = talepler.find(x => x.kod === secili);
    if (!t) {
      seciliDurum = null;
      d.innerHTML = '<p class="bos" style="padding:0">Soldan bir talep seç. Burada kodu, durumu ve mesaj yazma alanı görünür.</p>';
      return;
    }
    seciliDurum = t.durum;
    const dugmeler = t.durum === 'bekliyor'
      ? '<button class="dugme ikincil kucuk" data-durum="goruldu" type="button">Görüldü olarak işaretle</button><button class="dugme ikincil kucuk" data-durum="kapandi" type="button">Görüşme tamamlandı</button>'
      : t.durum === 'goruldu'
        ? '<button class="dugme ikincil kucuk" data-durum="kapandi" type="button">Görüşme tamamlandı</button><button class="dugme hayalet kucuk" data-durum="bekliyor" type="button">Yeniden beklemeye al</button>'
        : '<button class="dugme ikincil kucuk" data-durum="bekliyor" type="button">Yeniden aç</button>';
    d.innerHTML = `
      <div class="bilet"><div class="bilet-ust">Randevu kodu</div><div class="bilet-kod" style="font-size:52px">${O.esc(t.kod)}</div>
        <div class="bilet-alt">Gönderildi: ${O.esc(O.zamanYaz(t.olusturma))}. Durum: ${O.esc(DURUM_AD[t.durum] || '')}.${t.sinif ? ' Sınıf düzeyi: ' + O.esc(t.sinif) + '.' : ''}</div></div>
      <div class="durum-dugmeler">${dugmeler}</div>
      <div>
        <h2>Mesajlar</h2>
        <ul class="mesajlar" id="mesajListe"><li>Yükleniyor…</li></ul>
      </div>
      <form id="yazForm">
        <div class="alan"><label for="yazMetin">Öğrenciye anonim mesaj yaz</label>
          <textarea id="yazMetin" maxlength="500" placeholder="Mesaj kodla gider. Öğrenci kodunu girince bu sayfada görür."></textarea></div>
        <div class="hazir" style="margin-top:10px" aria-label="Hazır yanıtlar">${HAZIR.map((h, i) => `<button type="button" data-hazir="${i}">${O.esc(h)}</button>`).join('')}</div>
        <div class="dialog-dugmeler" style="margin-top:14px"><button class="dugme" type="submit">Mesajı gönder</button></div>
      </form>`;
    iptalMesaj = Store.mesajlariDinle(t.kod, m => {
      const ul = $('mesajListe'); if (!ul) return;
      ul.innerHTML = m.length ? m.map(x => `<li><span>${O.esc(x.metin)}</span><time>${O.esc(O.zamanYaz(x.zaman))}</time></li>`).join('') : '<li>Henüz mesaj yok.</li>';
    });
  }
  $('detay').addEventListener('click', async e => {
    const dd = e.target.closest('[data-durum]'), hz = e.target.closest('[data-hazir]');
    if (dd) { try { await Store.durumGuncelle(secili, dd.dataset.durum); } catch (x) { O.toast('Durum güncellenemedi.'); } }
    if (hz) { const ta = $('yazMetin'); ta.value = HAZIR[Number(hz.dataset.hazir)]; ta.focus(); }
  });
  $('detay').addEventListener('submit', async e => {
    e.preventDefault();
    const ta = $('yazMetin'), metin = ta.value.trim();
    if (!metin) { O.toast('Önce mesajı yaz.'); return; }
    try {
      await Store.mesajGonder(secili, metin); ta.value = '';
      const t = talepler.find(x => x.kod === secili);
      if (t && t.durum === 'bekliyor') await Store.durumGuncelle(secili, 'goruldu');
      O.toast('Mesaj gönderildi.');
    } catch (x) { O.toast('Mesaj gönderilemedi.'); }
  });

  // ------------------------------------------------------------ SES + CSV + AYAR
  let actx = null;
  function bip() {
    if (!ses) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const o = actx.createOscillator(), g = actx.createGain();
      o.connect(g); g.connect(actx.destination); o.frequency.value = 660; o.type = 'sine';
      g.gain.setValueAtTime(0.0001, actx.currentTime); g.gain.exponentialRampToValueAtTime(0.08, actx.currentTime + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + 0.35);
      o.start(); o.stop(actx.currentTime + 0.4);
    } catch (e) {}
  }
  $('sesAcik').checked = ses;
  $('sesAcik').onchange = e => { ses = e.target.checked; localStorage.setItem('emotisense_ses', ses ? '1' : '0'); if (ses) bip(); };

  $('csvBtn').onclick = () => {
    const iki = n => String(n).padStart(2, '0');
    const satirlar = [['kod', 'tarih', 'durum', 'sinif']].concat(talepler.slice().reverse().map(t => {
      const d = new Date(t.olusturma);
      return [t.kod, d.getFullYear() + '-' + iki(d.getMonth() + 1) + '-' + iki(d.getDate()) + ' ' + iki(d.getHours()) + ':' + iki(d.getMinutes()), DURUM_AD[t.durum] || t.durum, t.sinif || ''];
    }));
    const blob = new Blob(['\ufeff' + satirlar.map(s => s.join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a'); const b = new Date();
    a.href = URL.createObjectURL(blob);
    a.download = 'emotisense-talepler-' + b.getFullYear() + '-' + iki(b.getMonth() + 1) + '-' + iki(b.getDate()) + '.csv';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };

  $('ayarBtn').onclick = () => {
    $('ayYer').value = ayarlar.yer || ''; $('aySaat').value = ayarlar.saatler || ''; $('ayDuyuru').value = ayarlar.duyuru || '';
    $('ayarDlg').showModal();
  };
  $('ayVazgec').onclick = () => $('ayarDlg').close();
  $('ayKaydet').onclick = async () => {
    try {
      await Store.ayarlariKaydet({ yer: $('ayYer').value.trim(), saatler: $('aySaat').value.trim(), duyuru: $('ayDuyuru').value.trim() });
      $('ayarDlg').close(); O.toast('Kaydedildi.');
    } catch (e) { O.toast('Kaydedilemedi.'); }
  };

  // ------------------------------------------------------------------ BAŞLAT
  $('girisForm').addEventListener('submit', async e => {
    e.preventDefault();
    const h = $('girisHata'); h.hidden = true;
    try { await Store.girisYap($('eposta').value.trim(), $('sifre').value); }
    catch (x) { h.hidden = false; h.textContent = 'Giriş yapılamadı. E-posta ya da şifre yanlış.'; }
  });
  $('cikisBtn').onclick = () => Store.cikisYap();
  setInterval(() => { if (talepler.length) listeCiz(); }, 60000);     // "3 dk önce" yazıları güncellensin

  Store.init().then(() => Store.oturumDinle(giris)).catch(e => {
    $('girisBolum').hidden = false;
    const h = $('girisHata'); h.hidden = false; h.textContent = e.message;
  });
})();
