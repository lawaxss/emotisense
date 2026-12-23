// Pıt pıt: beş kısa soru, yüze dokunarak cevap. Puan ve risk hesabı yoktur, yalnızca öğrencinin söylediğini ona geri gösterir.
// Cevaplar kaydedilmez ve gönderilmez; pencere kapanınca silinir.
(function () {
  const C = window.EMOTISENSE || {}, O = window.Ortak, S = window.SENARYOLAR;
  if (C.NABIZ === false || !O || !S) return;
  const SORU = [
    { k: 'okul', s: 'Okul nasıl gidiyor?', ad: 'Okul' }, { k: 'arkadas', s: 'Arkadaşlarınla aran nasıl?', ad: 'Arkadaşlar', kaynak: 'Arkadaş ilişkileri' },
    { k: 'ders', s: 'Dersler ne âlemde?', ad: 'Dersler', kaynak: 'Ders / sınav' }, { k: 'ev', s: 'Evde hava nasıl?', ad: 'Ev', kaynak: 'Aile' }, { k: 'uyku', s: 'Uykun, enerjin nasıl?', ad: 'Uyku ve enerji' }
  ];
  const YUZ = [['happy', 'Güzel'], ['neutral', 'İdare eder'], ['sad', 'Üzüyor'], ['angry', 'Kızdırıyor'], ['fearful', 'Geriyor']];
  const OZEL = {
    okul: { baslik: 'Okulda kendine bir köşe bul', govde: 'Koca bir okulda her şeyin iyi gitmesi gerekmez. Bir kişi, bir yer ya da bir saat bile günü değiştirebilir.', adimlar: ['Okulda kendini en rahat hissettiğin yer neresi? Bugün oraya bir uğra.', 'Seni zorlayan şeyi tek cümleyle yaz: ders mi, ortam mı, bir kişi mi?', 'O cümleyi güvendiğin bir öğretmene ya da rehber öğretmenine söyle.'] },
    uyku: { baslik: 'Yorgunken her şey daha ağır gelir', govde: 'Uykusuzluk sabrı da dikkati de azaltır. Belki de sorun sende değil, pilin bitmiştir.', adimlar: ['Bu gece telefonu yatağından uzağa koy.', 'Yarım saat erken yatmayı yalnızca bir gece dene.', 'Haftalardır böyleyse ailene ve bir doktora söyle.'] }
  };
  const $ = id => document.getElementById(id);
  function el(tag, cls, txt) { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function dugme(cls, txt, fn) { const b = el('button', cls, txt); b.type = 'button'; b.onclick = fn; return b; }
  let cevap = {}, i = 0, d, g, bekle = null;

  function sor() {
    g.innerHTML = ''; const q = SORU[i];
    const n = el('div', 'nb-nokta'); SORU.forEach((x, j) => n.appendChild(el('i', j <= i ? 'dolu' : ''))); n.appendChild(el('span', '', (i + 1) + ' / ' + SORU.length)); g.appendChild(n);
    const h = el('h2', 'nb-soru', q.s); h.tabIndex = -1; g.appendChild(h); const r = el('div', 'nb-yuzler'); let secildi = false;
    YUZ.forEach(y => { const b = dugme('nb-yuz', null, () => { if (secildi) return; secildi = true; cevap[q.k] = y[0]; b.classList.add('secili'); bekle = setTimeout(() => { i++; if (i < SORU.length) sor(); else ozet(); }, 380); }); b.innerHTML = O.yuz(y[0], 58); b.appendChild(el('span', '', y[1])); r.appendChild(b); });
    g.appendChild(r); const a = el('div', 'nb-alt'); a.appendChild(dugme('dugme hayalet', 'Bunu geç', () => { if (secildi) return; i++; if (i < SORU.length) sor(); else ozet(); })); if (i) a.appendChild(dugme('dugme hayalet', 'Geri', () => { if (secildi) return; i--; delete cevap[SORU[i].k]; sor(); })); g.appendChild(a); h.focus();
  }
  function tablo() {
    const t = el('div', 'nb-ozet'); SORU.filter(q => cevap[q.k]).forEach(q => { const s = el('div', 'nb-satir'); s.innerHTML = O.yuz(cevap[q.k], 40); s.appendChild(el('b', '', q.ad)); s.appendChild(el('span', '', YUZ.find(y => y[0] === cevap[q.k])[1])); t.appendChild(s); }); return t;
  }
  function ozet() {
    g.innerHTML = ''; const zor = SORU.filter(q => cevap[q.k] && cevap[q.k] !== 'happy'), dolu = SORU.some(q => cevap[q.k]);
    const h = el('h2', '', dolu ? 'Bugün senin için böyle' : 'Hiçbirini seçmedin, o da olur'); h.tabIndex = -1; g.appendChild(h); g.appendChild(tablo());
    if (zor.length) { g.appendChild(el('p', 'nb-ara', 'Hangisinin üstünde biraz duralım?')); const c = el('div', 'nb-secim'); zor.forEach(q => c.appendChild(dugme('dugme ikincil', q.ad, () => oneri(q)))); g.appendChild(c); }
    else if (dolu) { g.appendChild(el('p', 'nb-ara', 'Hepsine gülen yüz koydun. Bu hissi bir kenara yaz, zor bir günde işine yarar.')); if (window.EmotiOda) g.appendChild(dugme('dugme', 'Işık Odası\'na gir', () => { d.close(); EmotiOda.ac('happy'); })); }
    son(); h.focus();
  }
  function oneri(q) {
    const y = cevap[q.k], s = OZEL[q.k] || S[y].senaryo[q.kaynak]; g.innerHTML = '';
    const h = el('h2', '', s.baslik); h.tabIndex = -1; g.appendChild(h); g.appendChild(el('p', '', s.govde)); const u = el('ul', 'nb-adim'); s.adimlar.forEach(x => u.appendChild(el('li', '', x))); g.appendChild(u);
    if (s.guvenlik) g.appendChild(el('p', 'destek-guvenlik', s.guvenlik));
    const c = el('div', 'nb-secim'); if (window.EmotiOda) c.appendChild(dugme('dugme', EmotiOda.ad(y) + '\'na gir', () => { d.close(); EmotiOda.ac(y); })); c.appendChild(dugme('dugme ikincil', 'Ötekilere dön', ozet)); g.appendChild(c); son(); d.scrollTop = 0; h.focus();
  }
  function son() {
    const a = el('div', 'nb-alt'), r = $('rehberBtn'); if (r && !r.disabled) a.appendChild(dugme('dugme hayalet', 'Rehber öğretmene bildirim gönder', () => { d.close(); r.click(); }));
    a.appendChild(dugme('dugme hayalet', 'Kapat', () => d.close())); g.appendChild(a);
  }
  function stil() {
    const s = el('style'); s.textContent = '.nb-davet{max-width:1080px;width:calc(100% - 40px);margin:10px auto 4px;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px 12px 18px;border:1.5px solid rgba(143,169,255,.6);border-radius:16px;background:rgba(20,38,130,.7);color:#fff;font:400 15px/1.35 var(--yazi);text-align:left;cursor:pointer}.nb-davet:hover{background:rgba(35,71,217,.85)}.nb-davet b{display:block;font:800 19px/1.2 var(--baslik)}.nb-davet .nb-mini{display:flex;flex:none}.nb-davet .nb-mini svg{margin-left:-10px;background:#fff;border-radius:50%;color:#14213D!important}#nabizDlg h2{font-size:26px;font-weight:800;outline:none}.nb-nokta{display:flex;align-items:center;gap:6px;font-size:14px;color:var(--soluk)}.nb-nokta i{width:30px;height:6px;border-radius:3px;background:#DCE4F4}.nb-nokta i.dolu{background:#2347D9}.nb-soru{margin:16px 0 18px}.nb-yuzler{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}.nb-yuz{padding:10px 2px;border:2px solid transparent;border-radius:16px;background:#F0F4FF;color:#14213D;font:700 14px/1.2 var(--yazi);cursor:pointer;display:grid;justify-items:center;gap:6px;transition:transform .15s}.nb-yuz svg{max-width:100%}.nb-yuz:hover{border-color:#8FA9FF}.nb-yuz.secili{border-color:#2347D9;background:#FFF1B8;transform:scale(1.08)}@media(max-width:480px){.nb-yuzler{grid-template-columns:repeat(3,minmax(0,1fr))}.nb-davet .nb-mini svg:nth-child(n+4){display:none}}.nb-alt{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:14px}.nb-alt .dugme{padding-left:0}.nb-ozet{display:grid;gap:8px;margin-top:14px}.nb-satir{display:grid;grid-template-columns:44px 1fr auto;align-items:center;gap:10px;padding:6px 14px 6px 8px;border-radius:12px;background:#F0F4FF}.nb-satir span{color:var(--soluk)}.nb-ara{margin:18px 0 10px;font-weight:700}.nb-secim{display:flex;flex-wrap:wrap;gap:10px;margin-top:10px}.nb-adim{margin:14px 0 0;padding-left:20px;display:grid;gap:8px}';
    document.head.appendChild(s);
  }
  try {
    stil(); d = el('dialog'); d.id = 'nabizDlg'; d.setAttribute('aria-label', 'Beş kısa soru'); g = el('div'); d.appendChild(g); d.appendChild(el('p', 'dialog-not', 'Cevapların kaydedilmez, kimseye gitmez. Bu bir test değil, puanı da yok. Acil bir durumda yakınındaki bir yetişkine söyle ya da 112\'yi ara.')); document.body.appendChild(d);
    d.addEventListener('close', () => { clearTimeout(bekle); cevap = {}; g.innerHTML = ''; });
    const b = dugme('nb-davet', null, () => { cevap = {}; i = 0; d.showModal(); sor(); }); b.id = 'nabizBtn'; b.innerHTML = '<span><b>Pıt pıt pıt</b>5 soru, 5 dokunuş. Okul, arkadaşlar, dersler nasıl?</span><span class="nb-mini" aria-hidden="true">' + ['happy', 'neutral', 'sad', 'angry', 'fearful'].map(k => O.yuz(k, 38)).join('') + '</span>';
    const m = document.querySelector('main.sahne'); m.parentNode.insertBefore(b, m);
  } catch (e) { if (window.console) console.warn('nabiz', e); }
})();
