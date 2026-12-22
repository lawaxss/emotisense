// Ortak veri katmanı. Sayfalar yalnızca window.Store'u kullanır, hangi modda olduğunu bilmez.
// Saklanan tek şey: rastgele kod, zaman, durum ve rehberin yazdığı mesajlar.
// Ad, sınıf numarası (ayar kapalıysa), duygu etiketi, görüntü ya da ses ASLA saklanmaz.
(function () {
  const CFG = window.EMOTISENSE || {};
  const MOD = CFG.MOD === 'firebase' ? 'firebase' : 'yerel';
  const ALFABE = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // I, O, 0, 1 yok: karışmasın
  const KOD_DESENI = /^K-[A-HJ-NP-Z2-9]{4}$/;

  function rastgeleKod() {
    const b = new Uint32Array(4);
    crypto.getRandomValues(b);
    let k = 'K-';
    for (let i = 0; i < 4; i++) k += ALFABE[b[i] % ALFABE.length];
    return k;
  }

  // ---------------------------------------------------------------- YEREL MOD
  const YEREL_ANAHTAR = 'emotisense_yerel_v1';
  const yerelDinleyiciler = new Set();

  function yerelOku() {
    try {
      const d = JSON.parse(localStorage.getItem(YEREL_ANAHTAR));
      if (d && d.talepler) return d;
    } catch (e) {}
    return { talepler: {}, mesajlar: {}, ayarlar: {} };
  }
  function yerelYaz(d) {
    localStorage.setItem(YEREL_ANAHTAR, JSON.stringify(d));
    yerelDinleyiciler.forEach(f => f());
  }
  window.addEventListener('storage', e => {
    if (e.key === YEREL_ANAHTAR) yerelDinleyiciler.forEach(f => f());
  });
  function yerelAbone(hesapla, cb) {
    const calistir = () => cb(hesapla(yerelOku()));
    yerelDinleyiciler.add(calistir);
    calistir();
    return () => yerelDinleyiciler.delete(calistir);
  }

  const yerel = {
    async init() {},
    async talepOlustur(kod, ekstra) {
      const d = yerelOku();
      if (d.talepler[kod]) return false;
      const t = { olusturma: Date.now(), durum: 'bekliyor' };
      if (ekstra && ekstra.sinif) t.sinif = ekstra.sinif;
      d.talepler[kod] = t;
      yerelYaz(d);
      return true;
    },
    talepDinle(kod, cb) { return yerelAbone(d => d.talepler[kod] || null, cb); },
    talepleriDinle(cb) {
      return yerelAbone(d => Object.keys(d.talepler).map(k => Object.assign({ kod: k }, d.talepler[k]))
        .sort((a, b) => b.olusturma - a.olusturma), cb);
    },
    async durumGuncelle(kod, durum) {
      const d = yerelOku();
      if (!d.talepler[kod]) return;
      d.talepler[kod].durum = durum;
      d.talepler[kod].guncelleme = Date.now();
      yerelYaz(d);
    },
    async mesajGonder(kod, metin) {
      const d = yerelOku();
      (d.mesajlar[kod] = d.mesajlar[kod] || []).push({ metin, zaman: Date.now() });
      yerelYaz(d);
    },
    mesajlariDinle(kod, cb) { return yerelAbone(d => (d.mesajlar[kod] || []).slice(), cb); },
    ayarlarDinle(cb) { return yerelAbone(d => d.ayarlar || {}, cb); },
    async ayarlariKaydet(a) { const d = yerelOku(); d.ayarlar = a; yerelYaz(d); },
    // Yerel modda giriş yoktur; panel demo olarak açılır.
    oturumDinle(cb) { cb({ demo: true }); return () => {}; },
    async girisYap() {},
    async cikisYap() {}
  };

  // ------------------------------------------------------------- FIREBASE MODU
  let db = null, auth = null, FB = null;
  const SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';

  function betikYukle(src) {
    return new Promise((res, rej) => {
      const s = document.createElement('script');
      s.src = src; s.onload = res; s.onerror = () => rej(new Error('Yüklenemedi: ' + src));
      document.head.appendChild(s);
    });
  }
  function dizi(snapVal) {
    return Object.keys(snapVal || {}).map(id => Object.assign({ id }, snapVal[id]));
  }

  const fire = {
    async init() {
      const c = CFG.firebase || {};
      if (!c.apiKey || !c.databaseURL) {
        throw new Error('Firebase ayarı eksik. js/config.js dosyasındaki firebase bölümünü doldur (KURULUM.md).');
      }
      await betikYukle(SDK + 'firebase-app-compat.js');
      await Promise.all([betikYukle(SDK + 'firebase-database-compat.js'), betikYukle(SDK + 'firebase-auth-compat.js')]);
      FB = window.firebase;
      FB.initializeApp(c);
      db = FB.database();
      auth = FB.auth();
    },
    async talepOlustur(kod, ekstra) {
      const t = { olusturma: FB.database.ServerValue.TIMESTAMP, durum: 'bekliyor' };
      if (ekstra && ekstra.sinif) t.sinif = ekstra.sinif;
      try { await db.ref('talepler/' + kod).set(t); return true; }
      catch (e) {
        if (e && /PERMISSION_DENIED/i.test(e.code + e.message)) return false; // kod çakışması: kural reddetti
        throw e;
      }
    },
    talepDinle(kod, cb) {
      const r = db.ref('talepler/' + kod);
      const f = r.on('value', s => cb(s.val()));
      return () => r.off('value', f);
    },
    talepleriDinle(cb) {
      const r = db.ref('talepler');
      const f = r.on('value', s => {
        const v = s.val() || {};
        cb(Object.keys(v).map(k => Object.assign({ kod: k }, v[k])).sort((a, b) => b.olusturma - a.olusturma));
      }, err => cb(null, err));
      return () => r.off('value', f);
    },
    async durumGuncelle(kod, durum) {
      await db.ref('talepler/' + kod).update({ durum, guncelleme: FB.database.ServerValue.TIMESTAMP });
    },
    async mesajGonder(kod, metin) {
      await db.ref('mesajlar/' + kod).push({ metin, zaman: FB.database.ServerValue.TIMESTAMP });
    },
    mesajlariDinle(kod, cb) {
      const r = db.ref('mesajlar/' + kod);
      const f = r.on('value', s => cb(dizi(s.val()).sort((a, b) => a.zaman - b.zaman)));
      return () => r.off('value', f);
    },
    ayarlarDinle(cb) {
      const r = db.ref('ayarlar');
      const f = r.on('value', s => cb(s.val() || {}));
      return () => r.off('value', f);
    },
    async ayarlariKaydet(a) { await db.ref('ayarlar').set(a); },
    oturumDinle(cb) { return auth.onAuthStateChanged(u => cb(u ? { email: u.email } : null)); },
    async girisYap(email, sifre) { await auth.signInWithEmailAndPassword(email, sifre); },
    async cikisYap() { await auth.signOut(); }
  };

  const arka = MOD === 'firebase' ? fire : yerel;

  window.Store = Object.assign({}, arka, {
    mod: MOD,
    kodDesenineUyar: k => KOD_DESENI.test(k),
    // Çakışma olursa yeni kod dener. Başarılı olunca kodu döndürür.
    async yeniTalep(ekstra) {
      for (let i = 0; i < 6; i++) {
        const kod = rastgeleKod();
        if (await arka.talepOlustur(kod, ekstra)) return kod;
      }
      throw new Error('Kod üretilemedi, tekrar dene.');
    }
  });
})();
