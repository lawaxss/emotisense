// "Acil mi?" kutusu
// Sayfa açılır açılmaz görünen, sakin, turuncu bir hatırlatma. Kapatmak için js/config.js içinde ACIL_KUTUSU: false yap.
// Başka hiçbir dosyanın içine dokunmaz. Güven ekranı (dialog) açıkken arkadaki sayfa karartılır ve tıklanamaz;
// bu yüzden kutunun kısa bir kopyası güven ekranının en üstüne de konur.
(function () {
  'use strict';
  var C = window.EMOTISENSE || {};
  if (C.ACIL_KUTUSU === false) return;

  var BASLIK = 'Acil mi?';
  var METIN_1 = 'Şu an kendini güvende hissetmiyorsan beklemeden ';
  var METIN_VURGU = '112’yi ara';
  var METIN_2 = ' ya da yakınındaki bir yetişkine söyle.';
  var NOT = 'Bu sayfa acil müdahale hattı değildir. Mesajlara rehber öğretmen her okul günü bakar; hafta sonu ve tatilde bakılmaz.';

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt) e.textContent = txt;
    return e;
  }

  // Renkler: zemin #FFB067, yazı #1F1300 (kontrast yaklaşık 10:1, WCAG AA ve AAA'yı geçer).
  function stil() {
    if (document.getElementById('acilStil')) return;
    var s = el('style');
    s.id = 'acilStil';
    s.textContent = [
      '.acil-sarmal{max-width:1120px;margin:10px auto 0;padding:0 20px;box-sizing:border-box}',
      '.acil-kutu{display:block;box-sizing:border-box;background:#FFB067;color:#1F1300;border-left:8px solid #E8590C;border-radius:14px;padding:12px 16px 12px 14px;font:400 16px/1.45 var(--yazi,"Atkinson Hyperlegible","Segoe UI",system-ui,sans-serif)}',
      '.acil-baslik{display:block;margin:0 0 2px;color:#1F1300;font:800 19px/1.2 var(--baslik,"Bricolage Grotesque","Atkinson Hyperlegible",system-ui,sans-serif);letter-spacing:-.01em}',
      '.acil-metin{margin:0;color:#1F1300}',
      '.acil-metin b{font-weight:800}',
      '.acil-not{margin:6px 0 0;color:#1F1300;font-size:14px;line-height:1.4}',
      '.acil-kisa{margin:0 0 14px;padding:10px 14px 10px 12px;border-radius:12px;font-size:15px}',
      '.acil-kisa .acil-baslik{font-size:17px}',
      '@media (max-width:420px){.acil-sarmal{padding:0 14px}}'
    ].join('');
    document.head.appendChild(s);
  }

  function kutu(kisa) {
    var k = el('div', 'acil-kutu' + (kisa ? ' acil-kisa' : ''));
    k.setAttribute('role', 'note');
    k.setAttribute('aria-label', 'Acil durum');
    k.appendChild(el('b', 'acil-baslik', BASLIK));
    var p = el('p', 'acil-metin');
    p.appendChild(document.createTextNode(METIN_1));
    p.appendChild(el('b', '', METIN_VURGU));
    p.appendChild(document.createTextNode(METIN_2));
    k.appendChild(p);
    if (!kisa) k.appendChild(el('p', 'acil-not', NOT));
    return k;
  }

  function sayfayaKoy() {
    if (document.getElementById('acilSarmal')) return;
    var sar = el('div', 'acil-sarmal');
    sar.id = 'acilSarmal';
    sar.appendChild(kutu(false));
    var ust = document.querySelector('header.ust') || document.querySelector('header');
    if (ust && ust.parentNode) ust.parentNode.insertBefore(sar, ust.nextSibling);
    else document.body.insertBefore(sar, document.body.firstChild);
  }

  function dialogaKoy() {
    var dl = document.getElementById('guvenDlg');
    if (!dl || dl.querySelector('.acil-kutu')) return;
    dl.insertBefore(kutu(true), dl.firstChild);
  }

  function basla() {
    try {
      stil();
      sayfayaKoy();
      dialogaKoy();
    } catch (e) {
      if (window.console) console.warn('acil', e);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', basla);
  else basla();
  // Güven ekranı bir an sonra kurulursa diye bir kez daha bakılır.
  window.addEventListener('load', function () { try { dialogaKoy(); } catch (e) { } });
})();
