// Duygu günlüğü: yalnızca çocuğun kendi cihazında
// Çocuk istediği gün bir yüz seçer, son yedi günün şeridini görür. Kayıt yalnızca bu tarayıcının localStorage alanında durur:
// sunucuya, rehber paneline ya da başka bir yere hiçbir şey gönderilmez. "Hepsini sil" ile tamamen silinir.
// Kapalı gelir. Açmak için js/config.js içinde DUYGU_GUNLUGU: true yap (önce danışman öğretmenin onayı gerekir).
// Açılınca güven ekranındaki "Tam olarak ne gider, ne gitmez?" bölümüne de günlükle ilgili bir cümle eklenir (js/guven.js).
(function () {
  'use strict';
  var C = window.EMOTISENSE || {};
  if (C.DUYGU_GUNLUGU !== true) return;

  var ANAHTAR = 'emotisense_gunluk_v1';
  var EN_FAZLA_GUN = 90;
  var SIRA = ['happy', 'neutral', 'sad', 'angry', 'fearful', 'surprised', 'disgusted'];
  var AD = { happy: 'Mutlu', neutral: 'Sakin', sad: 'Üzgün', angry: 'Kızgın', fearful: 'Kaygılı', surprised: 'Şaşkın', disgusted: 'Rahatsız' };
  var RENK = { happy: '#2E9E6B', neutral: '#3F7FBF', sad: '#6C63C9', angry: '#C93B52', fearful: '#D98A1F', surprised: '#1B9AAA', disgusted: '#8A6A3B' };
  var GUN = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];

  var kayit = {};   // { '2026-12-26': 'happy', ... }
  var E = {};

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt) e.textContent = txt;
    return e;
  }
  function iki(n) { return (n < 10 ? '0' : '') + n; }
  function anahtarGun(d) { return d.getFullYear() + '-' + iki(d.getMonth() + 1) + '-' + iki(d.getDate()); }

  // Tarayıcı saklamaya izin vermiyorsa (gizli sekme gibi) günlük hiç görünmez; başka bir yere yedeklenmez.
  function saklamaVar() {
    try { localStorage.setItem('_gunluk_deneme', '1'); localStorage.removeItem('_gunluk_deneme'); return true; } catch (e) { return false; }
  }
  function oku() {
    try {
      var d = JSON.parse(localStorage.getItem(ANAHTAR));
      if (d && d.g && typeof d.g === 'object') {
        var temiz = {};
        Object.keys(d.g).forEach(function (k) { if (/^\d{4}-\d{2}-\d{2}$/.test(k) && SIRA.indexOf(d.g[k]) >= 0) temiz[k] = d.g[k]; });
        return temiz;
      }
    } catch (e) { }
    return {};
  }
  function yaz() {
    var gunler = Object.keys(kayit).sort();
    while (gunler.length > EN_FAZLA_GUN) delete kayit[gunler.shift()];
    try {
      if (Object.keys(kayit).length) localStorage.setItem(ANAHTAR, JSON.stringify({ s: 1, g: kayit }));
      else localStorage.removeItem(ANAHTAR);
      return true;
    } catch (e) { return false; }
  }

  function yuzCiz(anahtar, boyut) {
    var O = window.Ortak;
    if (O && O.yuz) return O.yuz(anahtar, boyut);
    return '<span style="display:inline-block;width:' + boyut + 'px;height:' + boyut + 'px;border-radius:50%;background:' + RENK[anahtar] + '"></span>';
  }

  function stil() {
    if (document.getElementById('gunlukStil')) return;
    var s = el('style');
    s.id = 'gunlukStil';
    s.textContent = [
      '.gunluk summary{cursor:pointer;font:800 20px/1.3 var(--baslik,"Bricolage Grotesque",system-ui,sans-serif);color:var(--murekkep,#14213D);padding:10px 0}',
      '.gunluk > div{margin-top:10px}',
      '.gunluk-secim{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px;margin-top:12px}',
      '.gunluk-dugme{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;min-height:44px;padding:8px 6px;border:1.5px solid var(--sinir,#C6D0E2);border-radius:14px;background:#fff;color:var(--murekkep,#14213D);font:700 14px/1.2 var(--yazi,system-ui,sans-serif);cursor:pointer}',
      '.gunluk-dugme .yuz{display:block}',
      '.gunluk-dugme[aria-pressed="true"]{border-width:3px;padding:6.5px 4.5px;border-color:var(--c);background:#F3F6FF}',
      '.gunluk-dugme[aria-pressed="true"]::after{content:"\\2713";position:absolute;top:2px;right:6px;font:800 15px/1 var(--yazi,system-ui,sans-serif);color:var(--murekkep,#14213D)}',
      '.gunluk-durum{min-height:1.4em;margin:10px 0 0;font-weight:700;color:var(--murekkep,#14213D)}',
      '.gunluk-baslik-kucuk{margin:14px 0 6px;font-size:14px;color:var(--soluk,#566580)}',
      '.gunluk-serit{display:flex;gap:3px;justify-content:space-between;max-width:440px}',
      '.gunluk-hucre{flex:1;min-width:0;text-align:center;font-size:12px;color:var(--soluk,#566580)}',
      '.gunluk-hucre .yuz{display:block;margin:0 auto}',
      '.gunluk-hucre .gunluk-bos{display:block;width:34px;height:34px;margin:0 auto;padding:0;border:2px dashed var(--sinir,#C6D0E2);border-radius:50%;box-sizing:border-box}',
      '.gunluk-hucre b{display:block;margin-top:2px;color:var(--murekkep,#14213D)}',
      '.gunluk-hucre span.gun{display:block;margin-top:2px}',
      '.gunluk-gizlilik{margin-top:14px;font-size:15px;line-height:1.5;color:var(--murekkep,#14213D)}',
      '.gunluk-not{font-size:14px;line-height:1.5;margin-top:6px}',
      '.gunluk-sil{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:14px}',
      '.gunluk-sil p{margin:0;font-weight:700}',
      '.gunluk-sil .dugme{min-height:44px}'
    ].join('');
    document.head.appendChild(s);
  }

  function seritCiz() {
    var yer = E.serit;
    while (yer.firstChild) yer.removeChild(yer.firstChild);
    var bugun = new Date(), parcalar = [];
    for (var i = 6; i >= 0; i--) {
      var d = new Date(bugun.getTime());
      d.setDate(d.getDate() - i);
      var a = kayit[anahtarGun(d)], h = el('div', 'gunluk-hucre');
      var kutu = el('span');
      if (a) { kutu.innerHTML = yuzCiz(a, 34); kutu.setAttribute('title', AD[a]); } else { kutu.className = 'gunluk-bos'; }
      h.appendChild(kutu);
      h.appendChild(i === 0 ? el('b', '', 'Bugün') : el('span', 'gun', GUN[d.getDay()]));
      yer.appendChild(h);
      parcalar.push((i === 0 ? 'Bugün' : GUN[d.getDay()]) + ' ' + (a ? AD[a] : 'kayıt yok'));
    }
    yer.setAttribute('aria-label', 'Son yedi günün yüzleri: ' + parcalar.join(', ') + '.');
  }

  function dugmeleriGuncelle() {
    var bugun = kayit[anahtarGun(new Date())];
    SIRA.forEach(function (k) { E.dugmeler[k].setAttribute('aria-pressed', bugun === k ? 'true' : 'false'); });
  }

  function sec(k) {
    var gun = anahtarGun(new Date()), onceki = kayit[gun];
    if (onceki === k) {
      delete kayit[gun];
      E.durum.textContent = yaz() ? 'Bugünün yüzünü kaldırdın.' : 'Bu tarayıcı günlüğü saklayamadı.';
    } else {
      kayit[gun] = k;
      E.durum.textContent = yaz()
        ? (onceki ? 'Bugünün yüzünü değiştirdin: ' : 'Bugünün yüzü: ') + AD[k] + '. Yalnızca bu cihazda duruyor.'
        : 'Bu tarayıcı günlüğü saklayamadı.';
    }
    dugmeleriGuncelle();
    seritCiz();
  }

  function silmeGoster(goster) {
    E.silSor.hidden = !goster;
    E.silBtn.hidden = goster;
    if (goster) E.silEvet.focus(); else E.silBtn.focus();
  }

  function tumunuSil() {
    kayit = {};
    try { localStorage.removeItem(ANAHTAR); } catch (e) { }
    silmeGoster(false);
    dugmeleriGuncelle();
    seritCiz();
    E.durum.textContent = 'Günlüğün silindi.';
  }

  function kur() {
    var yer = document.getElementById('kodPaneli');
    if (!yer || !saklamaVar()) return;
    stil();
    kayit = oku();

    var bolum = el('div', 'ayrac');
    bolum.id = 'gunlukBolum';
    var det = el('details', 'gunluk');
    det.appendChild(el('summary', '', 'Günlüğüm'));
    var ic = el('div');

    ic.appendChild(el('p', 'ipucu', 'Bugün hangi yüz sana yakın? İstersen seç, istemezsen geç.'));
    var grup = el('div', 'gunluk-secim');
    grup.setAttribute('role', 'group');
    grup.setAttribute('aria-label', 'Bugünün yüzü');
    E.dugmeler = {};
    SIRA.forEach(function (k) {
      var b = el('button', 'gunluk-dugme');
      b.type = 'button';
      b.style.setProperty('--c', RENK[k]);
      b.setAttribute('aria-pressed', 'false');
      b.innerHTML = yuzCiz(k, 40);
      b.appendChild(el('span', '', AD[k]));
      b.addEventListener('click', function () { sec(k); });
      E.dugmeler[k] = b;
      grup.appendChild(b);
    });
    ic.appendChild(grup);
    E.durum = el('p', 'gunluk-durum');
    E.durum.setAttribute('aria-live', 'polite');
    ic.appendChild(E.durum);

    ic.appendChild(el('p', 'gunluk-baslik-kucuk', 'Son 7 gün'));
    E.serit = el('div', 'gunluk-serit');
    E.serit.setAttribute('role', 'img');
    ic.appendChild(E.serit);

    var gizli = el('p', 'gunluk-gizlilik');
    gizli.appendChild(el('b', '', 'Yalnızca bu cihazda kalır; rehber öğretmen dahil kimse görmez. '));
    gizli.appendChild(document.createTextNode('Hiçbir yere gönderilmez.'));
    ic.appendChild(gizli);
    ic.appendChild(el('p', 'ipucu gunluk-not', 'Bu cihazı başkalarıyla kullanıyorsan onlar da günlüğü görebilir. İstediğin zaman silebilirsin. Bu bir tanı ya da takip aracı değildir; yalnızca senin için.'));

    var sil = el('div', 'gunluk-sil');
    E.silBtn = el('button', 'dugme hayalet kucuk', 'Hepsini sil');
    E.silBtn.type = 'button';
    E.silBtn.addEventListener('click', function () { silmeGoster(true); });
    E.silSor = el('div', 'gunluk-sil');
    E.silSor.hidden = true;
    E.silSor.style.margin = '0';
    E.silSor.appendChild(el('p', '', 'Günlüğün silinsin mi? Bu geri alınamaz.'));
    E.silEvet = el('button', 'dugme kucuk', 'Evet, sil');
    E.silEvet.type = 'button';
    E.silEvet.addEventListener('click', tumunuSil);
    var vazgec = el('button', 'dugme ikincil kucuk', 'Vazgeç');
    vazgec.type = 'button';
    vazgec.addEventListener('click', function () { silmeGoster(false); });
    E.silSor.appendChild(E.silEvet);
    E.silSor.appendChild(vazgec);
    sil.appendChild(E.silBtn);
    sil.appendChild(E.silSor);
    ic.appendChild(sil);

    det.appendChild(ic);
    bolum.appendChild(det);
    yer.parentNode.insertBefore(bolum, yer.nextSibling);
    dugmeleriGuncelle();
    seritCiz();
  }

  function basla() {
    try { kur(); } catch (e) { if (window.console) console.warn('günlük', e); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', basla); else basla();
})();
