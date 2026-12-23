// Ortak veri katmanı. Sayfalar yalnızca window.Store'u kullanır, hangi modda olduğunu bilmez.
// Saklanan tek şey: rastgele kod, zaman, durum ve rehberin yazdığı mesajlar
// (YAZILI_SORU açıksa öğrencinin yazdığı mesajlar da; varsayılan kapalı).
// Ad, sınıf numarası (ayar kapalıysa), duygu etiketi, görüntü ya da ses ASLA saklanmaz.
(function () {
  const CFG = window.EMOTISENSE || {};
  const MOD = CFG.MOD === 'firebase' ? 'firebase' : 'yerel';
  const ALFABE = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // I, O, 0, 1 yok: karışmasın
  const KOD_DESENI = /^K-[A-HJ-NP-Z2-9]{4}(-[A-HJ-NP-Z2-9]{4})?$/, KOD_UZUN = CFG.KOD_UZUNLUGU === 4 ? 4 : 8; // yeni kodlar K-XXXX-XXXX (8 karakter). Eski K-XXXX kodları da geçer.

  function rastgeleKatilimKodu() {
    const b = new Uint32Array(5);
    crypto.getRandomValues(b);
    let k = 'P-';
    for (let i = 0; i < 5; i++) k += ALFABE[b[i] % ALFABE.length];
    return k;
  }
  // Cihaz etiketi: kelime + 4 karakter (ör. ghost-4f7k). 128 kelime x 31^4 = yaklaşık 118 milyon etiket.
  // Karışmasın diye i, l, o, 0, 1 yok. Ad değildir, tamamen rastgele verilir.
  const ETIKET_KELIMELER = ['ghost', 'nova', 'zero', 'void', 'glitch', 'pixel', 'byte', 'echo', 'rift', 'volt', 'hex', 'drift', 'ping', 'boss', 'loot', 'spawn', 'combo', 'turbo', 'neon', 'orbit', 'comet', 'laser', 'matrix', 'cyber', 'vector', 'binary', 'kernel', 'shader', 'render', 'buffer', 'cache', 'quest', 'rogue', 'arena', 'patch', 'skin', 'bonus', 'boost', 'dash', 'sprint', 'glide', 'hover', 'lava', 'frost', 'storm', 'blaze', 'onyx', 'cobalt', 'ember', 'zenith', 'flux', 'quartz', 'cosmo', 'galaxy', 'meteor', 'pulsar', 'quasar', 'nebula', 'aurora', 'eclipse', 'solar', 'lunar', 'polar', 'arctic', 'tundra', 'canyon', 'summit', 'ridge', 'delta', 'omega', 'alpha', 'beta', 'gamma', 'kappa', 'theta', 'lambda', 'vertex', 'prism', 'pulse', 'wave', 'spark', 'flash', 'bolt', 'surge', 'shadow', 'phantom', 'mirage', 'cipher', 'enigma', 'mystic', 'zephyr', 'vortex', 'helix', 'atlas', 'titan', 'orion', 'vibe', 'mood', 'chill', 'flow', 'aura', 'lucid', 'zen', 'karma', 'magic', 'legend', 'rebel', 'ninja', 'pilot', 'racer', 'rider', 'rocket', 'stealth', 'cosmic', 'fusion', 'plasma', 'photon', 'proton', 'radar', 'sonar', 'hyper', 'ultra', 'mega', 'giga', 'nano', 'prime', 'jet', 'crystal'];
  const ETIKET_ALFABE = 'abcdefghjkmnpqrstuvwxyz23456789';
  const ETIKET_DESENI = /^[a-z]{3,8}-[a-hj-km-np-z2-9]{4}$/;
  const ETIKET_YASAK = ['fuck', 'cunt', 'twat', 'crap', 'damn', 'amck', 'sktr', 'yrrk', 'meme']; // tesadüfen küfür çıkmasın
  function rastgeleEtiket() {
    for (;;) {
      const b = new Uint32Array(5);
      crypto.getRandomValues(b);
      let son = '';
      for (let i = 1; i < 5; i++) son += ETIKET_ALFABE[b[i] % ETIKET_ALFABE.length];
      if (ETIKET_YASAK.indexOf(son) === -1) return ETIKET_KELIMELER[b[0] % ETIKET_KELIMELER.length] + '-' + son;
    }
  }
  // Yazılanı etikete çevirir: büyük küçük harf, boşluk, nokta ve alt çizgi fark etmez. Geçersizse boş döner.
  function etiketDuzelt(s) {
    const v = String(s || '').trim().replace(/[İı]/g, 'i').toLocaleLowerCase('en-US').replace(/[\s._]+/g, '-');
    return ETIKET_DESENI.test(v) ? v : '';
  }
  function rastgeleKod(n) {
    n = n || KOD_UZUN; const b = new Uint32Array(n);
    crypto.getRandomValues(b);
    let k = 'K-';
    for (let i = 0; i < n; i++) k += (n === 8 && i === 4 ? '-' : '') + ALFABE[b[i] % ALFABE.length];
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
      if (ekstra && ekstra.katilim) {
        const k = (d.katilimKodlari || {})[ekstra.katilim];
        if (k ? k.durum !== 'aktif' : !(CFG.OTOMATIK_KOD && (ETIKET_DESENI.test(ekstra.katilim) || /^T-[A-HJ-NP-Z2-9]{5}$/.test(ekstra.katilim)))) throw new Error('KATILIM_GECERSIZ');
        t.katilim = ekstra.katilim;
      }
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
    async ogrenciMesajiYaz(kod, metin) {
      const d = yerelOku();
      if (!d.talepler[kod] || d.talepler[kod].durum === 'kapandi') throw new Error('Talep yok ya da kapalı.');
      (d.mesajlar[kod] = d.mesajlar[kod] || []).push({ metin, zaman: Date.now(), yazan: 'ogrenci' });
      yerelYaz(d);
    },
    tumMesajlariDinle(cb) { return yerelAbone(d => d.mesajlar || {}, cb); },
    async katilimKodlariUret(adet, haric) {
      const d = yerelOku(), k = d.katilimKodlari = d.katilimKodlari || {}, yeni = [];
      while (yeni.length < adet) {
        const kod = rastgeleKatilimKodu();
        if (k[kod] || (haric && haric.has(kod))) continue;
        k[kod] = { olusturma: Date.now(), durum: 'aktif' }; yeni.push(kod);
      }
      yerelYaz(d); return yeni;
    },
    katilimKodlariniDinle(cb) {
      return yerelAbone(d => Object.keys(d.katilimKodlari || {}).map(k => Object.assign({ kod: k }, d.katilimKodlari[k]))
        .sort((a, b) => b.olusturma - a.olusturma || (a.kod < b.kod ? -1 : 1)), cb);
    },
    async katilimDurumu(kod, durum) {
      const d = yerelOku();
      d.katilimKodlari = d.katilimKodlari || {}; if (d.katilimKodlari[kod]) d.katilimKodlari[kod].durum = durum; else d.katilimKodlari[kod] = { olusturma: Date.now(), durum }; yerelYaz(d);
    },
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
      if (ekstra && ekstra.katilim) t.katilim = ekstra.katilim;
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
    async ogrenciMesajiYaz(kod, metin) {
      await db.ref('mesajlar/' + kod).push({ metin, zaman: FB.database.ServerValue.TIMESTAMP, yazan: 'ogrenci' });
    },
    async katilimKodlariUret(adet, haric) {
      const yeni = [], upd = {};
      while (yeni.length < adet) {
        const kod = rastgeleKatilimKodu();
        if (upd[kod] || (haric && haric.has(kod))) continue;
        upd[kod] = { olusturma: FB.database.ServerValue.TIMESTAMP, durum: 'aktif' }; yeni.push(kod);
      }
      await db.ref('katilimKodlari').update(upd); return yeni;
    },
    katilimKodlariniDinle(cb) {
      const r = db.ref('katilimKodlari');
      const f = r.on('value', s => {
        const v = s.val() || {};
        cb(Object.keys(v).map(k => Object.assign({ kod: k }, v[k])).sort((a, b) => b.olusturma - a.olusturma || (a.kod < b.kod ? -1 : 1)));
      }, err => cb(null, err));
      return () => r.off('value', f);
    },
    async katilimDurumu(kod, durum) { const r = db.ref('katilimKodlari/' + kod), s = await r.once('value'); if (s.exists()) await r.update({ durum }); else await r.set({ olusturma: FB.database.ServerValue.TIMESTAMP, durum }); },
    tumMesajlariDinle(cb) {
      const r = db.ref('mesajlar');
      const f = r.on('value', s => {
        const v = s.val() || {}, o = {};
        Object.keys(v).forEach(k => { o[k] = dizi(v[k]).sort((a, b) => a.zaman - b.zaman); });
        cb(o);
      }, err => cb(null, err));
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

  // Yazılı soru özelliği: ayar kapalıyken hiçbir yazma yolu açık değildir.
  const YAZILI = CFG.YAZILI_SORU === true;
  const KATILIM = CFG.KATILIM_KODU === true;
  window.Store = Object.assign({}, arka, {
    mod: MOD,
    yaziliSoru: YAZILI,
    ogrenciMesajiYaz: YAZILI
      ? async (kod, metin) => {
          metin = String(metin || '').trim();
          if (!metin || metin.length > 500) throw new Error('Mesaj boş ya da 500 karakterden uzun.');
          return arka.ogrenciMesajiYaz(kod, metin);
        }
      : () => Promise.reject(new Error('Yazılı soru özelliği kapalı.')),
    tumMesajlariDinle: YAZILI ? arka.tumMesajlariDinle : () => () => {},
    katilimKodu: KATILIM, cihazKodu: () => { const A = 'emotisense_cihaz_kodu'; try { const v = localStorage.getItem(A); if (ETIKET_DESENI.test(v)) return v; } catch (e) {} const k = rastgeleEtiket(); try { localStorage.setItem(A, k); } catch (e) {} return k; },
    etiketDuzelt,
    katilimKodlariUret: KATILIM
      ? async (adet, haric) => arka.katilimKodlariUret(Math.min(100, Math.max(1, Math.floor(Number(adet) || 0))), haric)
      : () => Promise.reject(new Error('Katılım kodu özelliği kapalı.')),
    katilimKodlariniDinle: KATILIM ? arka.katilimKodlariniDinle : () => () => {},
    katilimDurumu: KATILIM ? arka.katilimDurumu : () => Promise.reject(new Error('Katılım kodu özelliği kapalı.')),
    kodDesenineUyar: k => KOD_DESENI.test(k), kodDuzelt: s => { let v = String(s || '').trim().toUpperCase(); const onEk = /^K[-\s_.]/.test(v); v = v.replace(/[^A-Z0-9]/g, ''); if (onEk || ((v.length === 5 || v.length === 9) && v.charAt(0) === 'K')) v = v.slice(1); return (v.length === 4 || v.length === 8) ? 'K-' + (v.length === 8 ? v.slice(0, 4) + '-' + v.slice(4) : v) : ''; }, // yazım toleransı: küçük harf, boşluk, tiresiz yazım
    // Çakışma olursa yeni kod dener. Başarılı olunca kodu döndürür.
    async yeniTalep(ekstra) {
      if (!KATILIM && ekstra && ekstra.katilim) { ekstra = Object.assign({}, ekstra); delete ekstra.katilim; }
      const katilimli = !!(ekstra && ekstra.katilim);
      for (let i = 0; i < (katilimli ? 3 : 6); i++) {
        const kod = rastgeleKod(i < 2 ? KOD_UZUN : 4); // ilk iki deneme uzun kod; Firebase kuralı henüz güncellenmediyse eski kısa koda döner
        if (await arka.talepOlustur(kod, ekstra)) return kod;
      }
      // Katılım koduyla denerken kuralın reddetmesi, kod çakışmasından çok geçersiz ya da engelli kod demektir.
      throw new Error(katilimli ? 'KATILIM_GECERSIZ' : 'Kod üretilemedi, tekrar dene.');
    }
  });
})();
