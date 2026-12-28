// Haftalık isimsiz talep grafiği (rehber paneli)
// Yalnızca sayı gösterir: kod, isim, mesaj, sınıf düzeyi ve katılım kodu kullanılmaz.
// Kapatmak için js/config.js içinde HAFTALIK_GRAFIK: false yap. Panelin geri kalanına dokunmaz.
(function () {
  'use strict';
  var C = window.EMOTISENSE || {};
  if (C.HAFTALIK_GRAFIK === false) { window.TalepGrafigi = { ciz: function () { } }; return; }

  var HAFTA = 8;
  var AY = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
  var NS = 'http://www.w3.org/2000/svg';
  var kutu = null;

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt) e.textContent = txt;
    return e;
  }
  function sv(tag, attrs, txt) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (txt != null) e.textContent = txt;
    return e;
  }
  function gunAy(d) { return d.getDate() + ' ' + AY[d.getMonth()]; }

  // Haftalar pazartesi başlar. Yaz saati değişse bile doğru kalsın diye gün sayısı setDate ile ilerletilir.
  function haftaBasi(ms) {
    var d = new Date(ms);
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    return d;
  }
  function hesapla(talepler) {
    var buHafta = haftaBasi(Date.now()), dilimler = [];
    for (var i = HAFTA - 1; i >= 0; i--) {
      var bas = new Date(buHafta.getTime());
      bas.setDate(bas.getDate() - 7 * i);
      var son = new Date(bas.getTime());
      son.setDate(son.getDate() + 7);
      dilimler.push({ bas: bas, son: son, sayi: 0, buHafta: i === 0 });
    }
    (talepler || []).forEach(function (t) {
      var ms = Number(t && t.olusturma);
      if (!ms) return;
      for (var j = 0; j < dilimler.length; j++) {
        if (ms >= dilimler[j].bas.getTime() && ms < dilimler[j].son.getTime()) { dilimler[j].sayi++; break; }
      }
    });
    return dilimler;
  }

  function stil() {
    if (document.getElementById('talepGrafikStil')) return;
    var s = el('style');
    s.id = 'talepGrafikStil';
    s.textContent = [
      '.grafik-kutu{background:#fff;color:#14213D;border:1.5px solid #C6D0E2;border-radius:18px;padding:20px 24px 18px;margin-top:22px}',
      '.grafik-ust{display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:4px 16px}',
      '.grafik-kutu h2{margin:0;font:800 21px/1.2 var(--baslik,"Bricolage Grotesque",system-ui,sans-serif);color:#14213D}',
      '.grafik-ozet{margin:0;color:#566580;font-size:15px}',
      '.grafik-kutu svg{display:block;width:100%;height:auto;max-width:720px;margin:10px 0 0}',
      '.grafik-not{margin:10px 0 0;color:#566580;font-size:14.5px;line-height:1.5;max-width:72ch}'
    ].join('');
    document.head.appendChild(s);
  }

  function kur() {
    if (kutu) return kutu;
    var yer = document.querySelector('.araclar');
    if (!yer) return null;
    stil();
    kutu = el('section', 'grafik-kutu');
    kutu.id = 'talepGrafik';
    kutu.setAttribute('aria-labelledby', 'talepGrafikBaslik');
    var ust = el('div', 'grafik-ust');
    var h = el('h2', '', 'Haftalık talep sayısı');
    h.id = 'talepGrafikBaslik';
    ust.appendChild(h);
    var ozet = el('p', 'grafik-ozet');
    ozet.id = 'talepGrafikOzet';
    ust.appendChild(ozet);
    kutu.appendChild(ust);
    var yerSvg = el('div');
    yerSvg.id = 'talepGrafikCizim';
    kutu.appendChild(yerSvg);
    kutu.appendChild(el('p', 'grafik-not', 'Bu grafikte yalnızca sayılar var: kod, isim ve mesaj görünmez. Yalnızca uygulamadan gelen talepler sayılır; uygulamayı kullanmayan öğrenciler, maalesef, bu sayıya girmez. Bu bir risk ya da puan değildir; küçük sayılardan büyük sonuçlar çıkarmamak gerekir.'));
    yer.parentNode.insertBefore(kutu, yer);
    return kutu;
  }

  var sonVeri = null;

  function ciz(talepler) {
    try {
      sonVeri = talepler;
      if (!kur()) return;
      var d = hesapla(talepler), toplam = 0, maks = 3;
      d.forEach(function (x) { toplam += x.sayi; if (x.sayi > maks) maks = x.sayi; });
      document.getElementById('talepGrafikOzet').textContent = toplam
        ? 'Son ' + HAFTA + ' haftada toplam ' + toplam + ' talep'
        : 'Son ' + HAFTA + ' haftada talep gelmedi';

      // Çizim, kutunun gerçek genişliğine göre yapılır; böylece telefonda yazılar küçülmez.
      var yerSvg = document.getElementById('talepGrafikCizim');
      var W = Math.round(yerSvg.clientWidth || 640);
      if (W > 720) W = 720;
      if (W < 280) W = 280;
      var dar = W < 480;
      var SOL = dar ? 6 : 20, SAG = dar ? 6 : 20, TABAN = dar ? 150 : 172, YUKSEK = dar ? 100 : 118;
      var H = TABAN + (dar ? 62 : 56);
      var yuva = (W - SOL - SAG) / HAFTA, genislik = Math.min(46, yuva - (dar ? 8 : 14));
      var SAYI_PUNTO = dar ? 16 : 20, ETIKET_PUNTO = dar ? 12.5 : 14;
      var FONT_BASLIK = 'Bricolage Grotesque, Atkinson Hyperlegible, system-ui, sans-serif';
      var FONT_YAZI = 'Atkinson Hyperlegible, system-ui, sans-serif';

      var svg = sv('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', focusable: 'false' });
      var etiketler = [];
      svg.appendChild(sv('line', { x1: SOL, y1: TABAN, x2: W - SAG, y2: TABAN, stroke: '#C6D0E2', 'stroke-width': 2 }));
      d.forEach(function (x, i) {
        var h = Math.round(x.sayi / maks * YUKSEK), cx = SOL + yuva * i + yuva / 2;
        var son = new Date(x.son.getTime()); son.setDate(son.getDate() - 1);
        var ad = gunAy(x.bas) + ' – ' + gunAy(son) + ' haftası' + (x.buHafta ? ' (bu hafta, devam ediyor)' : '');
        etiketler.push(gunAy(x.bas) + ' haftası ' + x.sayi);
        var g = sv('g', {});
        g.appendChild(sv('title', {}, ad + ': ' + x.sayi + ' talep'));
        if (h > 0) {
          g.appendChild(sv('rect', x.buHafta
            ? { x: cx - genislik / 2, y: TABAN - h, width: genislik, height: h, rx: 5, fill: '#FFCF33', stroke: '#14213D', 'stroke-width': 2, 'stroke-dasharray': '5 4' }
            : { x: cx - genislik / 2, y: TABAN - h, width: genislik, height: h, rx: 5, fill: '#2347D9' }));
        }
        g.appendChild(sv('text', { x: cx, y: TABAN - h - 8, 'text-anchor': 'middle', 'font-size': SAYI_PUNTO, 'font-weight': 800, fill: '#14213D', 'font-family': FONT_BASLIK }, String(x.sayi)));
        if (dar) {
          // Dar ekranda tarih iki satıra bölünür: gün sayısı ve ay.
          g.appendChild(sv('text', { x: cx, y: TABAN + 20, 'text-anchor': 'middle', 'font-size': ETIKET_PUNTO, fill: '#566580', 'font-family': FONT_YAZI }, String(x.bas.getDate())));
          g.appendChild(sv('text', { x: cx, y: TABAN + 36, 'text-anchor': 'middle', 'font-size': ETIKET_PUNTO, fill: '#566580', 'font-family': FONT_YAZI }, AY[x.bas.getMonth()]));
          if (x.buHafta) g.appendChild(sv('text', { x: W - SAG, y: TABAN + 56, 'text-anchor': 'end', 'font-size': ETIKET_PUNTO, 'font-weight': 700, fill: '#14213D', 'font-family': FONT_YAZI }, 'bu hafta'));
        } else {
          g.appendChild(sv('text', { x: cx, y: TABAN + 24, 'text-anchor': 'middle', 'font-size': ETIKET_PUNTO, fill: '#566580', 'font-family': FONT_YAZI }, gunAy(x.bas)));
          if (x.buHafta) g.appendChild(sv('text', { x: cx, y: TABAN + 44, 'text-anchor': 'middle', 'font-size': ETIKET_PUNTO, 'font-weight': 700, fill: '#14213D', 'font-family': FONT_YAZI }, 'bu hafta'));
        }
        svg.appendChild(g);
      });
      svg.setAttribute('aria-label', 'Son ' + HAFTA + ' haftanın haftalık talep sayıları. ' + etiketler.join(', ') + '.');
      while (yerSvg.firstChild) yerSvg.removeChild(yerSvg.firstChild);
      yerSvg.appendChild(svg);
    } catch (e) {
      if (window.console) console.warn('talep grafiği', e);
    }
  }

  // Ekran döndürülünce ya da pencere boyu değişince aynı veriyle yeniden çizilir.
  var bekle = null;
  window.addEventListener('resize', function () {
    if (!kutu || !sonVeri) return;
    clearTimeout(bekle);
    bekle = setTimeout(function () { ciz(sonVeri); }, 200);
  });

  window.TalepGrafigi = { ciz: ciz };
})();
