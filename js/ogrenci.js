// Öğrenci sayfası: kamera, yüz ifadesi tahmini, destek kartı, rehbere bildirim, nefes egzersizi.
// Görüntü yalnızca tarayıcıda işlenir. Hiçbir kare kaydedilmez ya da gönderilmez.
(function () {
  const CFG = window.EMOTISENSE || {}, S = window.SENARYOLAR, O = window.Ortak;
  const $ = id => document.getElementById(id);
  const SIM = new URLSearchParams(location.search).get('demo') === '1';
  const POZITIF = ['happy', 'surprised'];
  const SIRA = ['happy', 'neutral', 'sad', 'angry', 'fearful', 'surprised', 'disgusted'];

  let modeller = false, stream = null, zamanlayici = null, gecmis = [];
  let mevcut = null;          // ekranda gösterilen duygu
  let akisAcik = false;       // öğrenci kaynak seçtiyse destek akışı sabitlenir
  let yuzGorulduZaman = 0;

  const video = $('video'), kutu = $('kutu'), cx = kutu.getContext('2d');

  // ------------------------------------------------------------------ MODEL
  function betikYukle(src) {
    return new Promise((res, rej) => {
      const s = document.createElement('script');
      const z = setTimeout(() => rej(new Error('zaman aşımı')), 20000);
      s.src = src; s.onload = () => { clearTimeout(z); res(); }; s.onerror = () => { clearTimeout(z); rej(new Error('yüklenemedi')); };
      document.head.appendChild(s);
    });
  }
  function sureli(p, ms) { return Promise.race([p, new Promise((_, r) => setTimeout(() => r(new Error('zaman aşımı')), ms))]); }

  async function modelYukle() {
    const d = $('modelDurum');
    d.textContent = 'Duygu modeli yükleniyor…';
    if (!window.faceapi) {
      for (const a of CFG.KUTUPHANE_ADRESLERI || []) {
        try { await betikYukle(a); if (window.faceapi) break; } catch (e) {}
      }
    }
    if (!window.faceapi) return modelHata('Yüz kütüphanesi yüklenemedi.');
    for (const m of CFG.MODEL_ADRESLERI || []) {
      try {
        await sureli(Promise.all([faceapi.nets.tinyFaceDetector.loadFromUri(m), faceapi.nets.faceExpressionNet.loadFromUri(m)]), 25000);
        modeller = true; break;
      } catch (e) {}
    }
    if (!modeller) return modelHata('Model dosyaları yüklenemedi.');
    d.textContent = 'Model hazır. Kamerayı açabilirsin.';
    $('kameraAc').disabled = false;
  }
  function modelHata(neden) {
    const d = $('modelDurum');
    d.innerHTML = O.esc(neden) + ' İnternet bağlantını kontrol et. ';
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'dugme ikincil kucuk'; b.textContent = 'Tekrar dene';
    b.onclick = modelYukle; d.appendChild(b);
  }

  // ----------------------------------------------------------------- KAMERA
  async function kameraAc() {
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480, facingMode: 'user' }, audio: false });
    } catch (e) {
      O.toast(e && e.name === 'NotFoundError' ? 'Kamera bulunamadı.' : 'Kamera izni gerekiyor. Adres çubuğundan izin ver.');
      return;
    }
    video.srcObject = stream; video.hidden = false; kutu.hidden = false;
    $('kameraBos').hidden = true; $('kameraAc').hidden = true; $('kameraKapat').hidden = false;
    $('rozet').hidden = false; $('rozet').textContent = 'Yüz aranıyor';
    video.onloadedmetadata = () => { kutu.width = video.videoWidth; kutu.height = video.videoHeight; };
    yuzGorulduZaman = Date.now(); gecmis = [];
    dongu();
  }
  function kameraKapat() {
    clearTimeout(zamanlayici); zamanlayici = null;
    if (stream) stream.getTracks().forEach(t => t.stop());
    stream = null; video.srcObject = null; video.hidden = true; kutu.hidden = true;
    cx.clearRect(0, 0, kutu.width, kutu.height);
    $('kameraBos').hidden = false; $('kameraAc').hidden = false; $('kameraKapat').hidden = true; $('rozet').hidden = true;
    akisSifirla(); ekraniSifirla();
  }

  async function dongu() {
    if (!stream) return;
    try {
      if (!video.paused && video.videoWidth) {
        const det = await faceapi.detectSingleFace(video, new faceapi.TinyFaceDetectorOptions({ inputSize: 224, scoreThreshold: 0.5 })).withFaceExpressions();
        cx.clearRect(0, 0, kutu.width, kutu.height);
        if (det) {
          const b = det.detection.box;
          cx.strokeStyle = '#FFCF33'; cx.lineWidth = 3; cx.strokeRect(b.x, b.y, b.width, b.height);
          gecmis.push(det.expressions); if (gecmis.length > 8) gecmis.shift();
          const ort = {};
          gecmis.forEach(g => SIRA.forEach(k => ort[k] = (ort[k] || 0) + (g[k] || 0) / gecmis.length));
          const ust = SIRA.slice().sort((a, c) => ort[c] - ort[a])[0];
          yuzGorulduZaman = Date.now();
          $('rozet').textContent = 'Yüz bulundu';
          if (gecmis.length >= 4) { const g = (mevcut && mevcut !== ust && ort[ust] - (ort[mevcut] || 0) < 0.12) ? mevcut : ust; duyguGoster(g, Math.round(ort[g] * 100)); }
        } else {
          /* gecmis korunur */
          if (Date.now() - yuzGorulduZaman > 3000) { gecmis = []; $('rozet').textContent = 'Yüz görünmüyor, kameraya bak'; }
        }
      }
    } catch (e) { /* tek kare hatası: bir sonrakini dene */ }
    zamanlayici = setTimeout(dongu, 900);
  }

  // ------------------------------------------------------------ DUYGU EKRANI
  function ekraniSifirla() {
    mevcut = null;
    const sahne0 = document.querySelector('.sahne'); if (sahne0) { sahne0.style.removeProperty('--duygu'); delete sahne0.dataset.duygu; }
    $('yuz').innerHTML = '';
    $('duyguAd').textContent = 'Bugün nasılsın?';
    $('duyguAciklama').textContent = 'Kamerayı açınca ifadene bakıp bir tahmin yapalım.';
    $('guven').hidden = true;
    $('nefesBtn').hidden = true;
    $('rehberBtn').className = 'dugme';
  }

  function duyguGoster(key, pct) {
    const E = S[key]; if (!E) return;
    if (akisAcik) return;                       // akış sabit: ekran ortasında değişmesin
    const degisti = mevcut !== key;
    $('yuz').innerHTML = O.yuz(key, 84);
    if (degisti) {
      const svg = $('yuz').firstElementChild; if (svg) svg.classList.add('pop');
      const sahne = document.querySelector('.sahne'); if (sahne) { sahne.style.setProperty('--duygu', O.RENK[key] || ''); sahne.dataset.duygu = key; }
    }
    $('duyguAd').textContent = E.ad;
    $('duyguAciklama').textContent = E.aciklama;
    $('guven').hidden = false;
    $('guvenDolgu').style.width = pct + '%'; $('guvenYuzde').textContent = pct + '%';
    if (!degisti) return;
    mevcut = key;
    arduinoGonder(key);
    kaynakSecimiAc(key);
  }

  function kaynakSecimiAc(key) {
    const E = S[key];
    $('destekBolum').hidden = true;
    $('iyiyimBtn').hidden = true;
    $('nefesBtn').hidden = !E.agir;
    $('rehberBtn').className = E.agir ? 'dugme' : 'dugme ikincil';
    if (POZITIF.indexOf(key) >= 0) { $('kaynakBolum').hidden = true; destekGoster('Bilmiyorum'); akisAcik = false; return; }
    const izgara = $('kaynakIzgara');
    izgara.innerHTML = '';
    ['Arkadaş ilişkileri', 'Ders / sınav', 'Aile', 'Bilmiyorum'].forEach(k => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'kaynak'; b.textContent = k; b.setAttribute('aria-pressed', 'false');
      b.onclick = () => { akisAcik = true; izgara.querySelectorAll('.kaynak').forEach(x => x.setAttribute('aria-pressed', String(x === b))); destekGoster(k); };
      izgara.appendChild(b);
    });
    $('kaynakBolum').hidden = false;
  }

  function destekGoster(kaynak) {
    const E = S[mevcut]; if (!E) return;
    const s = E.senaryo[kaynak] || E.senaryo['Bilmiyorum'];
    $('destekBaslik').textContent = s.baslik;
    $('destekGovde').textContent = s.govde;
    $('destekAdimlar').innerHTML = s.adimlar.map(a => '<li>' + O.esc(a) + '</li>').join('');
    $('destekBolum').hidden = false;
    $('duraklatNotu').hidden = !akisAcik;
    $('iyiyimBtn').hidden = false;
  }

  function akisSifirla() {
    akisAcik = false;
    $('kaynakBolum').hidden = true; $('destekBolum').hidden = true; $('iyiyimBtn').hidden = true;
    mevcut = null;       // aynı duygu yeniden algılanırsa akış yeniden başlasın
  }

  // ------------------------------------------------------------- REHBER BİLDİRİMİ
  const dlg = $('rehberDlg');
  function rehberAc() {
    $('rehberSor').hidden = false; $('rehberTamam').hidden = true; $('rehberHata').hidden = true;
    $('rehberGonder').disabled = false; $('sinifAlani').hidden = !CFG.SINIF_DUZEYI_SOR;
    $('sinifSec').value = ''; /* her açılışta varsayılan: söylemek istemiyorum */
    $('katilimAlani').hidden = !CFG.KATILIM_KODU; $('katilimNotu').hidden = !CFG.KATILIM_KODU; $('katilimGiris').value = ''; if (CFG.KATILIM_KODU && CFG.OTOMATIK_KOD) { $('katilimGiris').value = Store.cihazKodu(); $('katilimNotu').textContent = 'Bu cihaza rastgele bir kod verildi, ad değildir. Rehber öğretmen aynı kodla gelen bildirimleri birbirine bağlayabilir ama kodun kime ait olduğunu bilmez. İstersen kodu silip kodsuz gönderebilirsin.'; document.querySelector('label[for=katilimGiris]').textContent = 'Bu cihazın rastgele kodu (silersen bildirimin kodsuz gider)'; $('katilimAlani').querySelector('.ipucu').textContent = 'Kendiliğinden verildi. Silip boş gönderirsen bildirim hiçbir koda bağlanmaz.'; }
    dlg.showModal();
  }
  async function rehberGonder() {
    const btn = $('rehberGonder'), hata = $('rehberHata');
    let katilim = '';
    if (CFG.KATILIM_KODU) {
      const yazilan = $('katilimGiris').value.trim(), etiket = Store.etiketDuzelt(yazilan);
      katilim = etiket || yazilan.toUpperCase();
      if (/^[A-Z2-9]{5}$/.test(katilim)) katilim = 'P-' + katilim;
      // Boş bırakmak serbest: kodsuz bildirim tamamen anonim gider.
      if (katilim && !etiket && !/^[PT]-[A-HJ-NP-Z2-9]{5}$/.test(katilim)) { hata.hidden = false; hata.textContent = 'Kod bu biçimde değil. Örnek: ghost-4f7k ya da P-7QX4M. İstersen boş bırakıp gönderebilirsin.'; return; }
    }
    btn.disabled = true; hata.hidden = true;
    try {
      const ekstra = CFG.SINIF_DUZEYI_SOR && $('sinifSec').value ? { sinif: Number($('sinifSec').value) } : {};
      if (katilim) ekstra.katilim = katilim;
      const kod = await Store.yeniTalep(ekstra);
      $('biletKod').textContent = kod;
      $('rehberSor').hidden = true; $('rehberTamam').hidden = false;
      kodPaneli.goster(kod);
    } catch (e) {
      const h = $('rehberHata'); h.hidden = false;
      h.textContent = e && e.message === 'KATILIM_GECERSIZ'
        ? (CFG.OTOMATIK_KOD ? 'Bu kod şu an geçmiyor. Kodu silip boş bırakarak gönderebilirsin.' : 'Katılım kodu geçmiyor. Kodu kontrol et ya da boş bırakıp gönder.')
        : 'Bildirim gönderilemedi. İnternet bağlantını kontrol edip tekrar dene.';
      btn.disabled = false;
    }
  }

  // ------------------------------------------------------------------- NEFES
  const FAZLAR = [{ ad: 'Nefes al', sn: 4, olcek: 1 }, { ad: 'Tut', sn: 4, olcek: 1 }, { ad: 'Ver', sn: 6, olcek: 0.62 }];
  const TUR = 5;
  let nTimer = null, nFaz = 0, nKalan = 0, nTur = 0;
  function nefesFaz() {
    const f = FAZLAR[nFaz], d = $('nefesDaire');
    d.style.transition = 'transform ' + f.sn + 's linear, background-color .6s, border-color .6s, box-shadow .6s'; d.style.transform = 'scale(' + f.olcek + ')';
    $('nefesAsama').textContent = f.ad; nKalan = f.sn; $('nefesSayac').textContent = nKalan;
    d.classList.remove('faz-al', 'faz-tut', 'faz-ver'); d.classList.add(['faz-al', 'faz-tut', 'faz-ver'][nFaz]);
    // gözün kapalıyken de evreyi hisset (Android'de çalışır; olmayan cihazda sessizce atlanır)
    try { if (navigator.vibrate) navigator.vibrate(nFaz === 1 ? 18 : 40); } catch (e) {}
  }
  function nefesBasla() {
    nFaz = 0; nTur = 0; $('nefesTur').textContent = '0 / ' + TUR + ' tur';
    $('nefesBasla').hidden = true; $('nefesDur').hidden = false;
    nefesFaz();
    nTimer = setInterval(() => {
      nKalan--; $('nefesSayac').textContent = Math.max(nKalan, 0);
      if (nKalan > 0) return;
      nFaz = (nFaz + 1) % FAZLAR.length;
      if (nFaz === 0) {
        nTur++; $('nefesTur').textContent = nTur + ' / ' + TUR + ' tur';
        if (nTur >= TUR) { nefesDur(true); return; }
      }
      nefesFaz();
    }, 1000);
  }
  function nefesDur(bitti) {
    clearInterval(nTimer); nTimer = null;
    $('nefesBasla').hidden = false; $('nefesDur').hidden = true;
    $('nefesAsama').textContent = bitti ? 'Bitti' : 'Hazır'; $('nefesSayac').textContent = bitti ? '✓' : '·';
    $('nefesDaire').style.transition = 'transform .6s, background-color .6s, border-color .6s, box-shadow .6s'; $('nefesDaire').style.transform = 'scale(.62)';
    $('nefesDaire').classList.remove('faz-al', 'faz-tut', 'faz-ver');
    $('nefesBasla').textContent = bitti ? 'Bir tur daha' : 'Başla';
    if (bitti) O.toast('Güzel, beş tur bitti.');
  }

  // ----------------------------------------------------------------- ARDUINO
  const ARDUINO_HARF = { happy: 'M', neutral: 'M', sad: 'U', angry: 'K', fearful: 'Y', surprised: 'M', disgusted: 'U' };
  let yazici = null;
  async function arduinoBagla() {
    if (!('serial' in navigator)) { O.toast('Arduino için Chrome veya Edge kullan.'); return; }
    try {
      const port = await navigator.serial.requestPort();
      await port.open({ baudRate: 9600 });
      yazici = port.writable.getWriter();
      $('arduinoBtn').textContent = 'Arduino bağlı'; O.toast('Arduino bağlandı.');
    } catch (e) { O.toast('Arduino bağlanamadı. USB kablosunu kontrol et.'); }
  }
  function arduinoGonder(key) {
    if (!yazici || !ARDUINO_HARF[key]) return;
    yazici.write(new TextEncoder().encode(ARDUINO_HARF[key])).catch(() => {});
  }

  // -------------------------------------------------------- SİMÜLASYON (?demo=1)
  function simKur() {
    const b = $('simBanner');
    b.hidden = false;
    b.textContent = 'Simülasyon modu: kamera analizi yok. Aşağıdaki düğmelerle ekranları dene. Bu mod sunum içindir, gerçek analiz değildir.';
    $('modelDurum').textContent = 'Simülasyon modu açık.';
    $('kameraBos').querySelector('span').textContent = 'Simülasyon modunda kamera kullanılmaz.';
    $('simAraclar').hidden = false;
    SIRA.forEach(k => {
      const x = document.createElement('button');
      x.type = 'button'; x.className = 'kaynak'; x.textContent = 'Simüle et: ' + S[k].ad;
      x.onclick = () => { akisSifirla(); duyguGoster(k, 80); };
      $('simAraclar').appendChild(x);
    });
  }

  // -------------------------------------------------------------------- BAŞLAT
  const kodPaneli = O.kodPaneliKur($('kodPaneli'));
  $('kodPaneli').insertAdjacentHTML('afterbegin', '<h2 style="margin-bottom:12px">Rehber öğretmenden mesaj var mı?</h2>');

  $('kameraAc').onclick = kameraAc; $('kameraKapat').onclick = kameraKapat;
  $('arduinoBtn').onclick = arduinoBagla;
  // Aynı duygu yeniden algılansa da soru tekrar açılmaz; duygu değişince akış yeniden başlar.
  $('iyiyimBtn').onclick = () => { akisAcik = false; $('kaynakBolum').hidden = true; $('destekBolum').hidden = true; $('iyiyimBtn').hidden = true; };
  $('rehberBtn').onclick = rehberAc;
  $('rehberVazgec').onclick = () => dlg.close();
  $('rehberGonder').onclick = rehberGonder;
  $('rehberKapat').onclick = () => { dlg.close(); $('kodPaneli').scrollIntoView({ behavior: 'smooth', block: 'center' }); };
  $('nefesBtn').onclick = () => $('nefesDlg').showModal();
  $('nefesBasla').onclick = nefesBasla; $('nefesDur').onclick = () => nefesDur(false);
  $('nefesKapat').onclick = () => { nefesDur(false); $('nefesDlg').close(); };
  $('nefesDlg').addEventListener('close', () => nefesDur(false));

  Store.init().catch(e => {
    $('rehberBtn').disabled = true;
    const h = document.createElement('p'); h.className = 'uyari'; h.textContent = e.message;
    $('eylemBolum').appendChild(h);
  });

  if (SIM) simKur(); else modelYukle();
})();
