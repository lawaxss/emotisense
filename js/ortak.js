// Üç sayfanın ortak parçaları: yüz çizimleri, sistem notu, kod paneli, küçük yardımcılar.
(function () {
  const AY = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  const iki = n => String(n).padStart(2, '0');

  function saat(ms) { const d = new Date(ms); return iki(d.getHours()) + ':' + iki(d.getMinutes()); }
  function zamanYaz(ms) {
    if (!ms) return '';
    const d = new Date(ms), b = new Date();
    const gun = x => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
    const fark = Math.round((gun(b) - gun(d)) / 864e5);
    if (fark === 0) return 'bugün ' + saat(ms);
    if (fark === 1) return 'dün ' + saat(ms);
    return d.getDate() + ' ' + AY[d.getMonth()] + ' ' + saat(ms);
  }
  function gorece(ms) {
    const s = Math.max(0, Math.round((Date.now() - ms) / 1000));
    if (s < 60) return 'az önce';
    if (s < 3600) return Math.floor(s / 60) + ' dk önce';
    if (s < 86400) return Math.floor(s / 3600) + ' sa önce';
    return Math.floor(s / 86400) + ' gün önce';
  }

  let toastZaman = null;
  function toast(msg) {
    let t = document.getElementById('toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('goster');
    clearTimeout(toastZaman); toastZaman = setTimeout(() => t.classList.remove('goster'), 3200);
  }

  // ------------------------------------------------------------ YÜZ ÇİZİMLERİ
  // Emoji yerine tek çizgi diliyle çizilmiş yedi yüz. Renk duyguya göre değişir.
  const RENK = { happy: '#2E9E6B', neutral: '#3F7FBF', sad: '#6C63C9', angry: '#C93B52', fearful: '#D98A1F', surprised: '#1B9AAA', disgusted: '#8A6A3B' };
  const GOZ = (x, y) => `<circle cx="${x}" cy="${y}" r="2.6" fill="currentColor" stroke="none"/>`;
  const YUZ_CIZGI = {
    happy: '<path d="M19 29q4.5-6 9 0M36 29q4.5-6 9 0"/><path d="M20 38q12 13 24 0"/>',
    neutral: GOZ(24, 29) + GOZ(40, 29) + '<path d="M24 43h16"/>',
    sad: GOZ(24, 31) + GOZ(40, 31) + '<path d="M18 25l9-4M46 25l-9-4"/><path d="M23 46q9-8 18 0"/><path d="M47 37q2 3 0 5.5q-2-2.5 0-5.5z" fill="currentColor" stroke="none"/>',
    angry: GOZ(25, 32) + GOZ(39, 32) + '<path d="M18 22l10 5M46 22l-10 5"/><path d="M24 46q8-5 16 0"/>',
    fearful: '<circle cx="24" cy="30" r="3.6"/><circle cx="40" cy="30" r="3.6"/><path d="M18 21q5-4 10 0M36 21q5-4 10 0"/><path d="M22 45q2.5-3 5 0t5 0t5 0t5 0"/>',
    surprised: '<circle cx="24" cy="29" r="3.6"/><circle cx="40" cy="29" r="3.6"/><path d="M18 20q6-5 12 0M34 20q6-5 12 0"/><ellipse cx="32" cy="44" rx="4.5" ry="5.5"/>',
    disgusted: '<path d="M19 30h9M36 28l9 2"/><path d="M19 23l8 3M45 21l-8 4"/><path d="M22 44q5-6 10 0q5 5 10-1"/>'
  };
  function yuz(anahtar, boyut) {
    const r = RENK[anahtar] || RENK.neutral, b = boyut || 72;
    return `<svg class="yuz" width="${b}" height="${b}" viewBox="0 0 64 64" role="img" aria-hidden="true" style="color:var(--murekkep)">
      <circle cx="32" cy="32" r="28" fill="${r}" fill-opacity=".2" stroke="${r}" stroke-width="2.5"/>
      <g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${YUZ_CIZGI[anahtar] || YUZ_CIZGI.neutral}</g></svg>`;
  }

  // -------------------------------------------------- SİSTEMİN YAPAMAYACAKLARI
  // MEB onaylı belgelerde her ekranda yer alacağı söylendi. Her sayfada sabit durur.
  const YAPAMAZ = [
    'Klinik tanı koymaz.',
    'Risk skoru üretmez.',
    'Psikolojik bozukluk tespit etmez.',
    'Acil durum müdahalesi yapmaz.',
    'Öğrencinin açık isteği dışında rehber öğretmene bildirim göndermez.',
    'Öğrencinin kimliğini tanımaz; görüntüyü kaydetmez ve sunucuya göndermez.'
  ];
  function sistemNotuKur() {
    const el = document.createElement('div');
    el.className = 'sistem-notu';
    el.innerHTML = `
      <div class="sistem-notu-liste" id="sistemListe" hidden>
        <h2>Sistemin yapamayacakları</h2>
        <ul>${YAPAMAZ.map(x => '<li>' + esc(x) + '</li>').join('')}</ul>
        <p class="acil">Acil bir durumdaysan bu sayfada bekleme: yakınındaki bir yetişkine söyle ya da 112'yi ara.</p><p class="telif" style="margin-top:12px;font-size:.78rem;opacity:.75">&copy; 2026 EmotiSense proje ekibi. İzinsiz kopyalanamaz ve kullanılamaz.</p>
      </div>
      <div class="sistem-notu-satir">
        <p>Bu sistem tanı koymaz, risk puanı üretmez ve acil müdahale yapmaz.</p>
        <button type="button" aria-expanded="false" aria-controls="sistemListe">Tam liste</button>
      </div>`;
    document.body.appendChild(el);
    const dugme = el.querySelector('button'), liste = el.querySelector('#sistemListe');
    dugme.addEventListener('click', () => {
      const acik = liste.hidden;
      liste.hidden = !acik; dugme.setAttribute('aria-expanded', String(acik));
      dugme.textContent = acik ? 'Kapat' : 'Tam liste';
    });
  }

  // ------------------------------------------------------------------ KOD PANELİ
  const DURUM_YAZI = {
    bekliyor: 'Talebin rehber öğretmene ulaştı. Henüz bakılmadı.',
    goruldu: 'Rehber öğretmen talebini gördü.',
    kapandi: 'Bu talep kapatıldı.'
  };
  // ----------------------------------------- RANDEVU KODU: CİHAZDA TUT, KOPYALA
  // Son randevu kodu bu cihazın tarayıcısında 14 gün tutulur; kod kutusu kendiliğinden dolar.
  // Depolama kapalıysa (gizli sekme gibi) hiçbir şey bozulmaz, kod yalnızca hatırlanmaz.
  const SON_KOD_ANAHTAR = 'emotisense_son_randevu_kodu', SON_KOD_OMUR = 14 * 24 * 3600 * 1000;
  const kodGecerli = k => typeof k === 'string' && (window.Store && Store.kodDesenineUyar ? Store.kodDesenineUyar(k) : /^K-[A-HJ-NP-Z2-9]{4}(-[A-HJ-NP-Z2-9]{4})?$/.test(k));
  const sonKod = {
    oku() {
      try {
        const v = JSON.parse(localStorage.getItem(SON_KOD_ANAHTAR) || 'null');
        if (v && kodGecerli(v.kod) && Date.now() - v.zaman < SON_KOD_OMUR) return v.kod;
        if (v) localStorage.removeItem(SON_KOD_ANAHTAR);
      } catch (e) { /* depolama kapalı */ }
      return '';
    },
    yaz(kod) {
      if (!kodGecerli(kod)) return false;
      try { localStorage.setItem(SON_KOD_ANAHTAR, JSON.stringify({ kod, zaman: Date.now() })); return true; } catch (e) { return false; }
    },
    sil() { try { localStorage.removeItem(SON_KOD_ANAHTAR); } catch (e) { /* önemli değil */ } }
  };
  async function kopyala(metin) {
    try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(metin); return true; } } catch (e) { /* aşağıdaki yöntemi dene */ }
    try {
      const t = document.createElement('textarea');
      t.value = metin; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
      (document.querySelector('dialog[open]') || document.body).appendChild(t);
      t.select(); t.setSelectionRange(0, metin.length);
      const ok = document.execCommand('copy'); t.remove(); return ok;
    } catch (e) { return false; }
  }

  function kodPaneliKur(kok) {
    kok.innerHTML = `
      <form class="kod-formu" autocomplete="off">
        <label for="kodGiris">Randevu kodun</label>
        <div class="kod-satiri">
          <input id="kodGiris" name="kod" maxlength="14" placeholder="K-7QX4-M2PA" inputmode="text" autocapitalize="characters" spellcheck="false" aria-describedby="kodIpucu">
          <button type="submit" class="dugme ikincil">Göster</button>
        </div>
        <p id="kodIpucu" class="ipucu">Bildirim gönderirken aldığın kodu yaz. Rehber öğretmenin mesajı varsa burada görünür.</p>
        <p id="kodHatirla" class="ipucu" hidden>Kodun bu cihazda hazır. <button type="button" class="metin-dugme" id="kodSil">Bu cihazdan sil</button></p>
      </form>
      <div class="kod-sonuc" aria-live="polite"></div>`;
    const form = kok.querySelector('form'), giris = kok.querySelector('input'), sonuc = kok.querySelector('.kod-sonuc');
    let iptal = [];
    function temizle() { iptal.forEach(f => f && f()); iptal = []; }
    // Bu cihazda kayıtlı son kod varsa kutuya yazılır. "Göster"e basmak yeter.
    const hatirla = kok.querySelector('#kodHatirla'), hazirKod = sonKod.oku();
    if (hazirKod) { giris.value = hazirKod; hatirla.hidden = false; }
    kok.querySelector('#kodSil').addEventListener('click', () => {
      sonKod.sil(); giris.value = ''; temizle(); sonuc.innerHTML = ''; hatirla.hidden = true;
      toast('Kod bu cihazdan silindi.');
    });

    const SORU_FORMU = `
      <form class="soru-formu" autocomplete="off" hidden>
        <label for="soruMetin">Rehber öğretmene yaz: kendin ya da bir arkadaşın için</label>
        <textarea id="soruMetin" maxlength="500" placeholder="Yazdığın şey yalnızca rehber öğretmene gider."></textarea>
        <p class="ipucu">Adını ya da seni tanıtacak bir bilgi yazma, arkadaşının adını da yazmak zorunda değilsin. Mesajlar anlık izlenmiyor ama rehber öğretmen her okul günü bakar (hafta sonu ve tatilde bakmaz), cevap verir ve sana buradan soru sorabilir. Hemen tehlike varsa 112'yi ara ya da yanındaki bir yetişkine söyle.</p>
        <button type="submit" class="dugme">Gönder</button>
      </form>`;

    function mesajSatiri(m) {
      const zaman = `<time>${esc(zamanYaz(m.zaman))}</time>`;
      if (!Store.yaziliSoru) return `<li><span>${esc(m.metin)}</span>${zaman}</li>`;
      const ben = m.yazan === 'ogrenci';
      return `<li${ben ? ' class="ogrenci"' : ''}><b class="kim">${ben ? 'Sen' : 'Rehber öğretmen'}</b><span>${esc(m.metin)}</span>${zaman}</li>`;
    }

    function goster(kod) {
      kod = (Store.kodDuzelt && Store.kodDuzelt(kod)) || String(kod || '').trim().toUpperCase();
      if (/^[A-Z2-9]{4}$/.test(kod)) kod = 'K-' + kod;
      giris.value = kod;
      temizle();
      if (!Store.kodDesenineUyar(kod)) { sonuc.innerHTML = '<p class="uyari">Kod K- ile başlar, sonra harf ve rakamlar gelir. Örnek: K-7QX4-M2PA</p>'; return; }
      // Yazı kutusu bir kez kurulur; mesaj listesi yenilenince içindeki yazı silinmesin.
      sonuc.innerHTML = '<div class="kod-ust"></div>' + (Store.yaziliSoru ? SORU_FORMU : '');
      const ust = sonuc.querySelector('.kod-ust'), sf = sonuc.querySelector('.soru-formu');
      if (sf) sf.addEventListener('submit', async e => {
        e.preventDefault();
        const ta = sf.querySelector('textarea'), dugme = sf.querySelector('button'), metin = ta.value.trim();
        if (!metin) { toast('Önce yazını yaz.'); return; }
        dugme.disabled = true;
        try { await Store.ogrenciMesajiYaz(kod, metin); ta.value = ''; toast('Gönderildi. Cevap gelince bu sayfada görünür.'); }
        catch (x) { toast('Gönderilemedi. İnternetini kontrol edip tekrar dene.'); }
        dugme.disabled = false;
      });
      let durum, mesajlar = [];
      const ciz = () => {
        if (durum === undefined) return;
        if (sf) sf.hidden = !(durum && durum.durum !== 'kapandi');
        if (durum === null) { ust.innerHTML = '<p class="uyari">Bu kodla bir talep bulunamadı. Kodu kontrol et.</p>'; return; }
        if (sonKod.yaz(kod)) hatirla.hidden = false;
        ust.innerHTML = `<p class="durum-yazi durum-${esc(durum.durum)}">${esc(DURUM_YAZI[durum.durum] || '')}</p>` +
          (mesajlar.length
            ? '<ul class="mesajlar">' + mesajlar.map(mesajSatiri).join('') + '</ul>'
            : '<p class="ipucu">Rehber öğretmenden henüz mesaj yok.</p>');
      };
      iptal.push(Store.talepDinle(kod, d => { durum = d; ciz(); }));
      iptal.push(Store.mesajlariDinle(kod, m => { mesajlar = m; ciz(); }));
    }
    form.addEventListener('submit', e => { e.preventDefault(); goster(giris.value); });
    return { goster };
  }

  // Uzun randevu kodunu kutusuna sığdırır (yazı tipi ya da ekran genişliği ne olursa olsun).
  let sigdirKuruldu = false;
  function kodSigdir(el) {
    if (!el) return;
    const sigdir = e => {
      e.style.fontSize = '';
      const w = e.scrollWidth, k = e.clientWidth;
      if (k > 0 && w > k) e.style.fontSize = (parseFloat(getComputedStyle(e).fontSize) * k / w * 0.97).toFixed(2) + 'px';
    };
    sigdir(el);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => sigdir(el));
    if (!sigdirKuruldu) { sigdirKuruldu = true; window.addEventListener('resize', () => document.querySelectorAll('.bilet-kod.uzun').forEach(sigdir)); }
  }

  window.Ortak = { esc, zamanYaz, gorece, saat, toast, yuz, RENK, YAPAMAZ, kodPaneliKur, kodSigdir, sonKod, kopyala };
  document.addEventListener('DOMContentLoaded', sistemNotuKur);
})();
