/* Betaguard tema paketi - otomatik uretildi (tema/build.py). Kaynak: tema/src/ */
/* ===== 00_main.js ===== */
(function () {
  if (window.__bgTheme) return; window.__bgTheme = 1;
  (function(){ var p = document.createElement('style'); p.id = 'bg-pre'; p.textContent = 'html{background:#0E0E0F!important}body{opacity:0!important}html.bg-ready body{opacity:1!important;transition:opacity .25s ease}'; (document.head || document.documentElement).appendChild(p); setTimeout(function(){ document.documentElement.classList.add('bg-ready'); }, 1000); })();
  var GOLD = '#C9A45C', WA = 'https://wa.me/905353211911';
  /* v62: yil sonu kampanyasi 1-15 Aralik 2026 (TR saati); bu aralikta set indirimi yerine yuzde 25 / 3+ yuzde 30 */
  window.BG_YS = (function(){ var t = Date.now(); return t >= 1797714000000 && t <= 1798405199000; })();
  var YSD = window.BG_YS ? 'Yıl sonu: tüm kaplamalarda %20' : '2 kaplamaya 250 ₺, 3 ve üzeri kaplamaya 500 ₺ indirim';
  /* v57: yazi tiplerini artik yukleyici (ikas script'i) sayfanin basinda istiyor; paket indirilip calisana kadar beklenirse
     yavas baglantida yazilar sayfa acildiktan saniyeler sonra degisiyordu (PageSpeed ana sayfa LCP 12 sn). Yukleyici yoksa burada eklenir. */
  if (!document.getElementById('bg-font')) {
    var f = document.createElement('link');
    f.id = 'bg-font'; f.rel = 'stylesheet';
    f.href = 'https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,700;0,800;1,800;1,900&family=Manrope:wght@400;500;600;700&display=swap';
    (document.head || document.documentElement).appendChild(f);
  }
  var css = [
    'html,body{background:#0E0E0F!important;color:#F2F0EB;font-family:Manrope,system-ui,sans-serif}',
    'body,button,input,select,textarea{font-family:Manrope,system-ui,sans-serif!important}',
    'h1,h2,h3,.bg-title{font-family:Archivo,sans-serif!important;font-weight:800!important;letter-spacing:-.005em}',
    'input,select,textarea{background:#18181A!important;color:#F2F0EB!important;border-color:#3A383F!important;border-radius:12px}',
    'input::placeholder,textarea::placeholder{color:#8A867F!important}',
    '::selection{background:' + GOLD + ';color:#141210}',
    'a{transition:color .15s ease}',
    '#app img{transition:transform .35s ease}',
    '#app a:hover img{transform:scale(1.03)}',
    '#app a>img,#app a picture img{border-radius:16px}',
    '.bg-eyebrow{display:block;font:700 13px/1 Manrope,sans-serif;letter-spacing:.14em;color:' + GOLD + ';margin:0 0 10px;text-transform:uppercase}',
    '.bg-h{font-family:Archivo,sans-serif!important;font-weight:800!important;font-size:34px!important;line-height:1.1!important;color:#F2F0EB!important}',
    '.bg-sec{max-width:1240px;margin:0 auto;padding:72px 24px;box-sizing:border-box;color:#F2F0EB}',
    '.bg-sec *{box-sizing:border-box}',
    '.bg-sec h2{margin:0 0 28px;font-size:34px;line-height:1.1;color:#F2F0EB}',
    '.bg-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}',
    '.bg-card{background:#18181A;border:1px solid #26252A;border-radius:16px;padding:24px;display:flex;flex-direction:column;gap:10px}',
    '.bg-card h3{margin:0;font-size:20px;color:#F2F0EB}',
    '.bg-card p{margin:0;font-size:15px;line-height:1.6;color:#B9B5AD}',
    '.bg-num{font:italic 900 40px/1 Archivo,sans-serif;color:' + GOLD + '}',
    '.bg-steps-more{margin:22px 0 0;text-align:center}.bg-steps-more a{color:#E2C285;font:700 14px Manrope,sans-serif;text-decoration:none;border-bottom:1px solid rgba(226,194,133,.4);padding-bottom:2px}.bg-steps-more a:hover{color:#F2F0EB}',
    '.bg-band{border-top:1px solid #26252A;border-bottom:1px solid #26252A;background:#131315}',
    '.bg-band .bg-sec{padding:56px 24px}',
    '.bg-feat{display:flex;flex-direction:column;gap:12px}',
    '.bg-feat h3{margin:0;font-size:20px;color:#F2F0EB}',
    '.bg-feat p{margin:0;font-size:15px;line-height:1.6;color:#B9B5AD}',
    '.bg-cta{background:' + GOLD + ';color:#141210;border-radius:20px;padding:40px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:20px}',
    '.bg-cta h2{margin:0 0 8px!important;font:italic 900 34px/1.1 Archivo,sans-serif!important;color:#141210!important}',
    '.bg-cta p{margin:0;font-size:17px;line-height:1.5;color:#141210;max-width:640px}',
    '.bg-btn{display:inline-flex;align-items:center;gap:8px;background:#141210;color:#F2F0EB!important;text-decoration:none!important;font-weight:700;font-size:16px;padding:16px 28px;border-radius:999px;white-space:nowrap}',
    '.bg-btn:hover{background:#000}',
    '.bg-info{margin:16px 0;border:1px solid #26252A;background:#18181A;border-radius:14px;padding:16px 18px;display:flex;flex-direction:column;gap:10px;font-size:14px;line-height:1.5;color:#B9B5AD}',
    '.bg-info b{color:#F2F0EB;font-weight:700}',
    '.bg-info .r{display:flex;gap:10px;align-items:flex-start}',
    '.bg-info svg{flex:none;margin-top:2px}',
    '.bg-disc{background:rgba(201,164,92,.12);border:1px solid rgba(201,164,92,.4);color:#E2C285;border-radius:10px;padding:10px 12px;font-weight:600}',
    '.bg-wa{position:fixed;right:18px;bottom:18px;z-index:9990;display:flex;align-items:center;gap:8px;background:#141210;color:#F2F0EB!important;border:1px solid #3A383F;border-radius:999px;padding:12px 18px;font:600 14px Manrope,sans-serif;text-decoration:none!important;box-shadow:0 8px 24px rgba(0,0,0,.45)}',
    '.bg-wa:hover{border-color:' + GOLD + '}',
    '@media (max-width:640px){.bg-sec{padding:48px 16px}.bg-sec h2,.bg-h{font-size:26px!important}.bg-cta{padding:28px}.bg-cta h2{font-size:26px!important}.bg-wa span{display:none}.bg-wa{padding:12px}}'
  ].join('');
  var st = document.createElement('style'); st.id = 'bg-theme-css'; st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
  var I = {
    shield: '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="' + GOLD + '" stroke-width="1.6"><path d="M12 2.5 L20 5.5 V12 C20 16.5 16.5 20 12 21.5 C7.5 20 4 16.5 4 12 V5.5 Z"/><path d="M9 9 L15 15 M15 9 L9 15"/></svg>',
    cut: '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="' + GOLD + '" stroke-width="1.6"><circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M8 7.5 L20 18 M8 16.5 L20 6"/></svg>',
    swap: '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="' + GOLD + '" stroke-width="1.6"><path d="M4 12 A8 8 0 0 1 18 6.5"/><path d="M18 2.5 V6.5 H14"/><path d="M20 12 A8 8 0 0 1 6 17.5"/><path d="M6 21.5 V17.5 H10"/></svg>',
    hand: '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="' + GOLD + '" stroke-width="1.6"><path d="M7 11 V5.5 A1.5 1.5 0 0 1 10 5.5 V11"/><path d="M10 10 V4 A1.5 1.5 0 0 1 13 4 V10"/><path d="M13 10.5 V5 A1.5 1.5 0 0 1 16 5 V12"/><path d="M16 9.5 A1.5 1.5 0 0 1 19 9.5 V14 C19 18.5 16 21.5 12 21.5 C8.5 21.5 6.5 19.5 5 16.5 L3.5 13.5 A1.5 1.5 0 0 1 6.2 12 L7 13.5"/></svg>',
    wa: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20 L5.3 16.2 A8 8 0 1 1 8 18.8 Z"/><path d="M9 9.5 C9 12 11.5 14.5 14 14.5"/></svg>',
    dot: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="' + GOLD + '" stroke-width="2"><path d="M5 12.5 L10 17.5 L19 7"/></svg>'
  };
  function feat(icon, t, d) { return '<div class="bg-feat">' + I[icon] + '<h3>' + t + '</h3><p>' + d + '</p></div>'; }
  function step(n, t, d) { return '<div class="bg-card"><span class="bg-num">' + n + '</span><h3>' + t + '</h3><p>' + d + '</p></div>'; }
  var HOME_HTML =
    '<div class="bg-band" data-bg="feat"><div class="bg-sec"><span class="bg-eyebrow">NEDEN BETAGUARD</span><h2>Koru, kişiselleştir, fark yarat</h2><div class="bg-grid">' +
      feat('shield', 'Çizilme koruması', 'Günlük kullanımda oluşan çizik ve sürtünmeleri kaplama üstlenir.') +
      feat('cut', 'Cihazına özel üretim', 'Her parça modeline göre üretilir; düğmeler ve portlar açık kalır.') +
      feat('swap', 'İz bırakmadan sökülür', 'Tarzın değişince sök, yenisini uygula. Cihaz yüzeyine zarar vermez.') +
      feat('hand', 'Metal + plastik aksam', 'Metal aksam seçtiğin desenle, plastik aksam dokulu siyah kaplamayla kaplanır.') +
    '</div></div></div>' +
    '<div class="bg-sec" data-bg="steps"><h2>Nasıl uygulanır?</h2><div class="bg-grid">' +
      step('01', 'Temizle', 'Paketteki ıslak mendille sil, kuru mendille kurula.') +
      step('02', 'Hizala', 'Arka kâğıdı soymadan parçayı cihaza tut, düğme boşluklarına göre yerini bul.') +
      step('03', 'Yapıştır', 'Kâğıdı yavaş yavaş soy, ortadan kenarlara doğru bastır.') +
      step('04', 'Kenarları oturt', 'Kalkan kenar olursa saç kurutma makinesiyle hafifçe ısıt, spatulayla bastır.') +
    '</div><p class="bg-steps-more"><a href="/blog/uygulama-rehberi">Cihaz türüne göre ayrıntılı rehber</a></p></div>' +
    '';
  var INFO_HTML =
    '<div class="bg-info" data-bg="info">' +
      '<div class="bg-disc">' + YSD + ' · 2.000 ₺ üzeri kargo ücretsiz</div>' +
      '<div class="r">' + I.dot + '<span><b>Metal aksam</b> seçtiğin desenle, <b>plastik aksam</b> dokulu siyah kaplamayla kaplanır.</span></div>' +
      '<div class="r">' + I.dot + '<span>Siparişe özel üretilir, <b>1-2 iş gününde</b> kargoda.</span></div>' +
      '<div class="r">' + I.dot + '<span><b>Uygulama seti hediye.</b> Cihazın listede yoksa <a href="' + WA + '" target="_blank" rel="noopener" style="color:#E2C285">WhatsApp\'tan yaz</a>.</span></div>' +
    '</div>';
  function txt(e) { return (e.textContent || '').replace(/\s+/g, ' ').trim(); }
  function leafWithText(re) {
    var out = [], all = document.querySelectorAll('#app h1,#app h2,#app h3,#app p,#app span,#app div');
    for (var i = 0; i < all.length; i++) { var e = all[i]; if (e.children.length > 1) continue; if (re.test(txt(e))) out.push(e); }
    return out;
  }
  function isHome() { return location.pathname === '/' || location.pathname === ''; }
  var EYEBROWS = [[/^Cihazını seç$/i, 'KAMERA · LENS · DRONE · GIMBAL'], [/^Seriler$/i, 'DESENİNİ SEÇ']];
  function addEyebrows() {
    EYEBROWS.forEach(function (p) {
      leafWithText(p[0]).forEach(function (e) {
        if (e.children.length) return;
        if (e.closest('header') || e.closest('nav') || e.closest('a') || e.closest('[data-bg-home]')) return;
        if (e.offsetHeight < 18) return;
        var box = e.closest('.rich-text') || e;
        e.classList.add('bg-h');
        if (box.querySelector('.bg-eyebrow')) return;
        var s = document.createElement('span'); s.className = 'bg-eyebrow'; s.textContent = p[1];
        box.insertBefore(s, box.firstChild);
      });
    });
  }
  function mainWrap() { var app = document.getElementById('app'); if (!app) return null; return app.firstElementChild; }
  function addHome() {
    if (!isHome()) return;
    if (document.querySelector('[data-bg="steps"]')) return;
    var m = mainWrap(); if (!m) return;
    var box = document.createElement('div'); box.setAttribute('data-bg-home', '1'); box.innerHTML = HOME_HTML;
    m.appendChild(box);
  }
  function addInfo() {
    if (document.querySelector('[data-bg="info"]')) return;
    var btns = document.querySelectorAll('#app button');
    for (var i = 0; i < btns.length; i++) {
      if (/sepete ekle/i.test(txt(btns[i]))) {
        var b = btns[i], host = b.parentElement;
        for (var k = 0; k < 3 && host && host.parentElement && host.offsetWidth < 280; k++) host = host.parentElement;
        var d = document.createElement('div'); d.innerHTML = INFO_HTML;
        host.parentNode.insertBefore(d.firstChild, host.nextSibling);
        return;
      }
    }
  }
  function fixHero() {
    var imgs = document.querySelectorAll('#app img');
    for (var i = 0; i < imgs.length; i++) {
      var im = imgs[i];
      if (!im.naturalWidth || im.dataset.bgHero || im.closest('[data-bg-top]')) continue;
      var r = im.naturalWidth / im.naturalHeight;
      if (r < 2.1 || im.getBoundingClientRect().width < 500) continue;
      var h = im.getBoundingClientRect().height;
      im.dataset.bgHero = '1';
      im.style.setProperty('aspect-ratio', im.naturalWidth + ' / ' + im.naturalHeight, 'important');
      im.style.setProperty('height', 'auto', 'important');
      im.style.setProperty('object-fit', 'cover', 'important');
      var p = im.parentElement;
      for (var k = 0; k < 5 && p; k++, p = p.parentElement) {
        if (Math.abs(p.getBoundingClientRect().height - h) < 2) p.style.setProperty('height', 'auto', 'important');
        else break;
      }
    }
  }
  function tagArrows() {
    var hero = document.querySelector('img[data-bg-hero]:not([data-bg-top] img)'); if (!hero) return;
    var app = document.getElementById('app'), sec = hero;
    while (sec.parentElement && sec.parentElement.parentElement !== app) sec = sec.parentElement;
    var els = sec.querySelectorAll('div,button');
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      if (e.classList.contains('bg-arr-l') || e.classList.contains('bg-arr-r')) continue;
      if (getComputedStyle(e).position !== 'absolute') continue;
      var r = e.getBoundingClientRect();
      if (r.width < 24 || r.width > 64 || r.height < 24 || r.height > 64) continue;
      if (!e.querySelector('svg')) continue;
      e.classList.add(r.left + r.width / 2 < innerWidth / 2 ? 'bg-arr-l' : 'bg-arr-r');
    }
  }
  function addWA() {
    if (document.querySelector('.bg-wa')) return;
    var a = document.createElement('a'); a.className = 'bg-wa'; a.href = WA; a.target = '_blank'; a.rel = 'noopener';
    a.setAttribute('aria-label', 'WhatsApp');
    a.innerHTML = I.wa + '<span>WhatsApp</span>';
    document.body.appendChild(a);
  }
  var MAP = {
    'rgb(255, 255, 255)': '#0E0E0F', 'rgb(250, 250, 250)': '#141416', 'rgb(248, 248, 248)': '#141416',
    'rgb(246, 246, 246)': '#141416', 'rgb(245, 245, 245)': '#141416', 'rgb(243, 243, 243)': '#18181A',
    'rgb(242, 242, 242)': '#18181A', 'rgb(240, 240, 240)': '#18181A', 'rgb(238, 238, 238)': '#1E1E21',
    'rgb(235, 235, 235)': '#1E1E21', 'rgb(229, 229, 229)': '#2A292E'
  };
  var TXT = { 'rgb(0, 0, 0)': '#F2F0EB', 'rgb(20, 20, 26)': '#F2F0EB', 'rgb(17, 17, 17)': '#F2F0EB', 'rgb(33, 33, 33)': '#F2F0EB', 'rgb(51, 51, 51)': '#D9D5CD' };
  var DKN = typeof WeakSet !== 'undefined' ? new WeakSet() : null, dkT0 = Date.now(), dkLast = 0;
  function darken() {
    if (/^\/checkout/.test(location.pathname)) return; /* ikas odeme sayfasi kendi acik temasiyla kalsin */
    var els = document.body ? document.body.getElementsByTagName('*') : [];
    /* performans: ilk 5 sn ve sonra 4 sn'de bir tam tarama, arada sadece yeni eklenen ogeleri tara (her turda tum sayfada getComputedStyle pahali) */
    var now = Date.now(), full = !DKN || now - dkLast > (now - dkT0 < 5000 ? 800 : 4000); if (full) dkLast = now;
    for (var i = 0; i < els.length; i++) {
      var e = els[i], tn = e.tagName;
      if (!full && DKN.has(e)) continue; if (DKN) DKN.add(e);
      if (tn === 'IMG' || tn === 'svg' || tn === 'SVG' || tn === 'path' || tn === 'SCRIPT' || tn === 'STYLE') continue;
      var sk = e.closest && e.closest('.bg-cta,.bg-disc,[class^="bg-"],[class*=" bg-"],[class^="bg2"],[class*=" bg2"],[data-bg-rev],[data-bg-faq]');
      if (sk && sk !== document.documentElement && sk !== document.body) continue;
      var cs = getComputedStyle(e);
      var b = MAP[cs.backgroundColor]; if (b) e.style.setProperty('background-color', b, 'important');
      var t = TXT[cs.color]; if (t) e.style.setProperty('color', t, 'important');
      var bc = cs.borderTopColor;
      if (cs.borderTopWidth !== '0px' && (bc === 'rgb(229, 229, 229)' || bc === 'rgb(240, 240, 240)' || bc === 'rgb(221, 221, 221)' || bc === 'rgb(238, 238, 238)')) e.style.setProperty('border-color', '#2A292E', 'important');
    }
  }
  /* ---------- v2: banner size, white feature icons, brand marquee, device silhouettes ---------- */
  var css2 = [
    'img[data-bg-hero]{display:block!important;width:min(1452px,calc(100% - 48px))!important;max-height:540px!important;margin:24px auto 0!important;border-radius:20px!important;object-fit:cover!important}',
    '@media (max-width:640px){img[data-bg-hero]{width:calc(100% - 24px)!important;margin:12px auto 0!important;border-radius:14px!important}}',
    '.bg-white-ico img,.bg-white-ico svg{filter:brightness(0) invert(1)!important}',
    '.bg-white-ico{display:none!important}',
    '.bg-white-ico{width:min(1452px,calc(100% - 48px))!important;margin:20px auto 0!important;border:1px solid #26252A;border-radius:16px;box-sizing:border-box}',
    '.bg-arr-l{left:calc((100% - min(1452px,calc(100% - 48px))) / 2 + 16px)!important;right:auto!important}',
    '.bg-arr-r{right:calc((100% - min(1452px,calc(100% - 48px))) / 2 + 16px)!important;left:auto!important}',
    '.bg-arr-l,.bg-arr-r{background:rgba(14,14,15,.55)!important;border-radius:50%;backdrop-filter:blur(4px)}',
    '@media (max-width:640px){.bg-marq,.bg-white-ico{width:calc(100% - 24px)!important;margin-top:12px!important}.bg-arr-l{left:20px!important}.bg-arr-r{right:20px!important}}',
    '.bg-marq{width:min(1452px,calc(100% - 48px));margin:20px auto 0;border:1px solid #26252A;border-radius:16px;background:#121214;overflow:hidden;padding:20px 0;position:relative;box-sizing:border-box}',
    '.bg-marq:before,.bg-marq:after{content:"";position:absolute;top:0;bottom:0;width:80px;z-index:1;pointer-events:none}',
    '.bg-marq:before{left:0;background:linear-gradient(90deg,#121214,transparent)}',
    '.bg-marq:after{right:0;background:linear-gradient(-90deg,#121214,transparent)}',
    '.bg-marq-track{display:flex;width:max-content;animation:bgmarq 38s linear infinite}',
    '.bg-marq:hover .bg-marq-track{animation-play-state:paused}',
    '.bg-marq-item{display:flex;align-items:center;gap:56px;padding-right:56px;font:italic 800 26px/1 Archivo,sans-serif;letter-spacing:.06em;color:#8A867F;text-transform:uppercase;white-space:nowrap}',
    '.bg-marq-item i{width:6px;height:6px;border-radius:50%;background:#C9A45C;display:inline-block}',
    '@keyframes bgmarq{from{transform:translateX(0)}to{transform:translateX(-50%)}}',
    '@media (max-width:640px){.bg-marq{padding:16px 0}.bg-marq-item{font-size:19px;gap:36px;padding-right:36px}}',
    '.bg-logo{position:relative;display:inline-flex;align-items:center;height:40px;opacity:.72;transition:opacity .25s;cursor:default}',
    '.bg-logo:hover{opacity:1}',
    '.bg-logo img{height:26px;width:auto;display:block;transition:opacity .25s,filter .25s}',
    '.bg-logo img.c{position:absolute;left:0;top:50%;transform:translateY(-50%);opacity:0}',
    '.bg-logo.hasc:hover img.c{opacity:1}',
    '.bg-logo.hasc:hover img.w{opacity:0}',
    '.bg-logo.inv img{filter:brightness(0) invert(1)}',
    '.bg-logo.tam:hover img{filter:brightness(1.7) saturate(1.2)}',
    '.bg-logo.big img{height:40px}',
    '@media (max-width:640px){.bg-logo img{height:18px}.bg-logo.big img{height:28px}}',
    '.bg-sil{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:1;padding-bottom:16%}',
    '.bg-sil svg{width:80%;max-width:190px;height:auto;fill:none;stroke:#fff;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;opacity:.92}',
    '.bg-has-sil{background:radial-gradient(120% 90% at 50% 35%,#1E1E21 0%,#121214 70%)!important;border:1px solid #26252A;border-radius:14px;overflow:hidden}',
    '.bg-has-sil .rich-text{z-index:2!important;top:auto!important;bottom:16px!important;left:50%!important;right:auto!important;transform:translateX(-50%)!important;white-space:nowrap;text-align:center}',
    '.bg-has-sil .rich-text{text-shadow:0 2px 10px rgba(0,0,0,.8)}'
  ].join('');
  var st2 = document.createElement('style'); st2.id = 'bg-theme-css2'; st2.textContent = css2;
  (document.head || document.documentElement).appendChild(st2);
var LOGOCDN = 'https://cdn.jsdelivr.net/gh/BedirhanAkyz/betaguard-onizleme@be80079143a83e31b983e978b49a9b548c00f653/img/logo/';
var LOGOS = [["sony", "LOGO:sony.png", 0], ["canon", "LOGO:canon.png", 0], ["nikon", "LOGO:nikon.png", 0], ["fujifilm", "LOGO:fujifilm.png", 0], ["dji", "LOGO:dji.png", 0], ["sigma", "LOGO:sigma.png", 0], ["tamron", "LOGO:tamron.svg", 1], ["gopro", "LOGO:gopro.png", 0], ["insta360", "LOGO:insta360.svg", 1], ["samyang", "LOGO:samyang.png", 0], ["viltrox", "LOGO:viltrox.png", 0], ["zhiyun", "LOGO:zhiyun.png", 0]];
  var LOGOC = {"zhiyun": "LOGO:zhiyun-c.png", "fujifilm": "LOGO:fujifilm-c.png", "canon": "LOGO:canon-c.png", "gopro": "LOGO:gopro-c.png", "samyang": "LOGO:samyang-c.png"};
  function marqHTML() {
    var one = LOGOS.map(function (l) {
      var k = l[0], c = LOGOC[k] && LOGOC[k].replace('LOGO:', LOGOCDN);
      var cls = 'bg-logo' + (l[2] ? ' inv' : '') + (c ? ' hasc' : '') + (k === 'insta360' ? ' big' : '') + (k === 'tamron' ? ' tam' : '');
      return '<span class="' + cls + '"><img class="w" src="' + l[1].replace('LOGO:', LOGOCDN) + '" alt="' + k + '" loading="lazy" decoding="async">' + (c ? '<img class="c" src="' + c + '" alt="" aria-hidden="true" loading="lazy" decoding="async">' : '') + '</span><i></i>';
    }).join('');
    return '<div class="bg-marq-track"><div class="bg-marq-item">' + one + '</div><div class="bg-marq-item" aria-hidden="true">' + one + '</div></div>';
  }
  var SIL = {
    kamera: '<svg viewBox="0 0 160 100"><rect x="22" y="30" width="116" height="58" rx="8"/><path d="M58 30 V19 H94 V30"/><rect x="28" y="22" width="16" height="8" rx="2"/><path d="M22 40 H33 V80 H22"/><circle cx="82" cy="60" r="22"/><circle cx="82" cy="60" r="14"/><circle cx="82" cy="60" r="5"/><rect x="116" y="38" width="12" height="7" rx="2"/></svg>',
    lens: '<svg viewBox="0 0 160 100"><rect x="28" y="36" width="20" height="32" rx="3"/><rect x="48" y="28" width="70" height="48" rx="4"/><rect x="118" y="20" width="16" height="64" rx="4"/><path d="M64 28 V76 M70 28 V76 M76 28 V76 M98 28 V76"/><path d="M84 40 H92 M84 52 H92 M84 64 H92"/></svg>',
    drone: '<svg viewBox="0 0 160 100"><rect x="64" y="38" width="32" height="24" rx="8"/><path d="M64 43 L42 27 M96 43 L118 27 M64 57 L42 73 M96 57 L118 73"/><ellipse cx="38" cy="24" rx="18" ry="6"/><ellipse cx="122" cy="24" rx="18" ry="6"/><ellipse cx="38" cy="76" rx="18" ry="6"/><ellipse cx="122" cy="76" rx="18" ry="6"/><circle cx="80" cy="50" r="5"/></svg>',
    gimbal: '<svg viewBox="0 0 160 100"><rect x="72" y="58" width="16" height="38" rx="6"/><path d="M80 58 V50 H114 V24 H100"/><circle cx="114" cy="50" r="5"/><rect x="46" y="12" width="54" height="32" rx="5"/><circle cx="64" cy="28" r="10"/><circle cx="64" cy="28" r="4"/><circle cx="80" cy="70" r="3"/></svg>',
    aksiyon: '<svg viewBox="0 0 160 100"><rect x="44" y="24" width="72" height="56" rx="9"/><path d="M60 24 V18 H76 V24"/><circle cx="96" cy="52" r="16"/><circle cx="96" cy="52" r="8"/><rect x="52" y="32" width="22" height="14" rx="3"/><circle cx="58" cy="68" r="2"/></svg>'
  };
  function silKey(t) {
    t = t.toLowerCase();
    if (t === 'kamera') return 'kamera';
    if (t === 'lens') return 'lens';
    if (t === 'drone') return 'drone';
    if (t === 'gimbal') return 'gimbal';
    if (t.indexOf('aksiyon') === 0) return 'aksiyon';
    return null;
  }
  function addSilhouettes() {
    var as = document.querySelectorAll('#app a');
    for (var i = 0; i < as.length; i++) {
      var a = as[i];
      if (a.querySelector('.bg-sil')) continue;
      var rt = null;
      for (var j = 0; j < a.children.length; j++) {
        var c = a.children[j];
        if (c.classList.contains('rich-text') && getComputedStyle(c).position === 'absolute') { rt = c; break; }
      }
      if (!rt) continue;
      var k = silKey(txt(rt)); if (!k) continue;
      a.classList.add('bg-has-sil');
      var d = document.createElement('div'); d.className = 'bg-sil'; d.innerHTML = SIL[k];
      a.insertBefore(d, a.firstChild);
    }
  }
  function featSection() {
    var all = document.querySelectorAll('#app p,#app div,#app span');
    for (var i = 0; i < all.length; i++) {
      var e = all[i];
      if (e.children.length) continue;
      if (/^Cihazına özel hassas (kesim|üretim)$/.test(txt(e))) {
        var app = document.getElementById('app');
        var s = e;
        while (s.parentElement && s.parentElement.parentElement && s.parentElement.parentElement !== app) s = s.parentElement;
        return s;
      }
    }
    return null;
  }
  function addMarqueeAndIcons() {
    if (!isHome()) { var old = document.querySelector('.bg-marq'); if (old) old.remove(); }
    var s = featSection(); if (!s) return;
    s.classList.add('bg-white-ico');
    if (!isHome()) return;
    if (document.querySelector('.bg-marq')) return;
    var m = document.createElement('div'); m.className = 'bg-marq'; m.setAttribute('aria-label', 'Desteklenen markalar'); m.innerHTML = marqHTML();
    s.parentNode.insertBefore(m, s);
  }

  var MODELS = window.__BG_MODELS = "Blackmagic:Pocket Cinema Camera 6K|Canon:EF 100-400mm f4.5-5.6 L IS II USM;EF 100-400mm f4.5-5.6 L IS USM (Mark I);EF 100mm f2 USM;EF 100mm F2.8 IS USM;EF 100mm f2.8L Macro IS USM;EF 11-24mm F4 L USM;EF 135mm f2L USM;EF 16-35mm F2.8 L II USM;EF 16-35mm F2.8 L III USM;EF 16-35mm F2.8 L USM (Mark I);EF 16-35mm F4 L IS USM;EF 17-35mm f2.8;EF 17-35mm f2.8 L USM;EF 17-40mm F4 L USM;EF 18-135mm F3.5-5.6 IS STM;EF 20-35mm F3.5-4.5 USM;EF 200mm f2.8L II USM;EF 20mm F1.8 USM;EF 20mm F2.8 USM;EF 24-105mm f3.5-5.6 IS STM;EF 24-105mm F4 L IS II USM;EF 24-105mm F4 L IS USM;EF 24-70mm F2.8 L I USM;EF 24-70mm F2.8 L II USM;EF 24-70mm F4 L IS USM;EF 24mm f2.8 IS USM;EF 28-105mm f3.5-4.5 II USM;EF 28-135mm f3.5-5.6 IS USM;EF 28-135mm F3.5-5.6 USM;EF 28-200mm F3.5-5.6 USM;EF 28-70mm f2.8L USM;EF 28-80mm F3.5-5.6 V USM;EF 35-80mm f4-5.6 II;EF 35mm f1.4L II USM;EF 35mm f1.4L USM;EF 35mm f2 (Non IS);EF 35mm f2 IS USM;EF 50mm F1.2 L USM;EF 50mm F1.4 USM;EF 50mm F1.8 II;EF 50mm F1.8 STM;EF 70-200mm F2.8 L IS I USM;EF 70-200mm F2.8 L IS II / III USM;EF 70-200mm F2.8 non IS L USM;EF 70-200mm F4 IS USM;EF 70-200mm F4 L IS USM;EF 70-200mm F4 L USM (non IS);EF 70-300mm F4-5.6 L IS USM;EF 70-300mm f4-5.6L IS II USM;EF 75-300mm f4-5.6 II;EF 75-300mm f4-5.6 III USM;EF 75-300mm f4-5.6 IS USM;EF 8-15mm F4 L Fisheye USM;EF 85mm f1.2 L II USM;EF 85mm F1.2 L USM;EF 85mm f1.4L IS USM;EF 85mm f1.8 USM;EF-M 15-45mm F3.5-6.3 IS STM;EF-M 18-150mm F3.5-6.3 IS STM;EF-M 18-55mm F3.5-5.6 IS STM;EF-M 22mm f2 STM;EF-M 55-200mm f4.5-6.3 IS STM;EF-S 10-18mm F4.5-5.6 IS STM;EF-S 10-22mm f3.5-4.5 USM;EF-S 17-55mm F2.8 IS USM;EF-S 17-85mm f4-5.6 IS USM;EF-S 18-135mm F3.5-5.6 IS STM;EF-S 18-135mm Nano USM;EF-S 18-200mm F3.5-5.6 IS;EF-S 18-55mm;EF-S 18-55mm F3.5-5.6 II;EF-S 18-55mm F3.5-5.6 IS II;EF-S 18-55mm F3.5-5.6 IS STM;EF-S 55-250mm f4-5.6 IS II;EF-S 55-250mm f4-5.6 IS STM;EOS 1100D;EOS 1300D (Rebel T6);EOS 1500D (Rebel T7);EOS 250D (200D Mark II);EOS 300X;EOS 40D;EOS 500D;EOS 50D;EOS 550D;EOS 5D;EOS 5D Mark II;EOS 5D Mark III;EOS 5D Mark IV;EOS 5DS R;EOS 600D;EOS 60D;EOS 650D;EOS 6D;EOS 6D Mark II;EOS 700D (T5i);EOS 70D;EOS 750D (T6i);EOS 77D;EOS 7D;EOS 7D Mark II;EOS 800D;EOS 80D;EOS 90D;EOS C50;EOS M;EOS M10;EOS M3;EOS M5;EOS M50 / M50 Mark II;EOS M6;EOS M6 Mark II;EOS R;EOS R1;EOS R10;EOS R100;EOS R3;EOS R5;EOS R5 C;EOS R5 Mark II;EOS R50;EOS R50 V;EOS R6;EOS R6 Mark II;EOS R6 Mark III;EOS R6 V;EOS R7;EOS R8;EOS RP;EOS-1D Mark IV;EOS-1D X;EOS-1D X Mark II;EOS-1D X Mark III;EOS-1Ds Mark III;Fisheye EF 15mm f2.8;Mount Adapter EF-EOS M;Mount Adapter EF-EOS R;PowerShot G7 X Mark II;RF 100-400mm F5.6-8 IS USM;RF 100-500mm f4.5-7.1 L IS USM;RF 100mm f2.8L Macro IS USM;RF 15-35mm F2.8 L IS USM;RF 18-150mm F3.5-6.3 IS STM;RF 24-105mm f2.8 L IS USM Z;RF 24-105mm F4 L IS USM;RF 24-105mm F4-7.1 IS STM;RF 24-105mm F4-7.1 IS STM Macro;RF 24-240mm f4-6.3 IS USM;RF 24-70mm F2.8 L IS USM;RF 28-70mm f2 L USM;RF 28-70mm F2.8 IS STM;RF 35mm F1.4 L VCM;RF 35mm f1.8 IS Macro STM;RF 50mm F1.2 L USM;RF 50mm F1.4 L VCM;RF 50mm F1.8 STM;RF 70-200mm F2.8 L IS USM;RF 70-200mm F2.8L IS USM Z;RF 70-200mm F4 L IS USM;RF 85mm F1.2 L USM;RF 85mm f1.4L VCM;RF 85mm F2 Macro IS STM;RF-S 14-30mm F4-6.3 IS STM PZ;RF-S 18-150mm F3.5-6.3 IS STM|Contax:Carl Zeiss Sonnar 90mm F2.8 G T|DJI:Air 2S;Air 3;Air 3S;Avata 2;Avata 360;Avata 360 Combo (Goggles N3);FPV;FPV Remote Controller 3;Goggles 3;Goggles N3;Inspire 1;Inspire 2;Mavic 2 Pro;Mavic 3 Classic;Mavic 3 Pro;Mavic 4 Pro;Mavic Air;Mavic Air 2;Mavic Mini;Mavic Mini 2;Mavic Pro;Mini 3;Mini 3 Pro;Mini 4 Pro;Mini 5 Pro;Neo;Neo 2;Osmo 360;Osmo Action 2;Osmo Action 5 Pro;Osmo Action 6;Osmo Mobile 3;Osmo Mobile SE;Osmo Nano;Osmo Pocket;Osmo Pocket 2;Osmo Pocket 3;Osmo Pocket 4;Phantom 3;Phantom 3 / 4 Pro Remote Controller;Phantom 3 Pro;Phantom 4 / 4 Pro;RC;RC 2;RC Motion 3;RC Pro;RC-N1 / N2 / N3;Ronin-S;Ronin-SC;RS 2;RS 3;RS 3 Mini;RS 3 Pro;RS 4;RS 4 Mini;RS 4 Pro;RS 5;RSC 2;Smart Controller;Spark|Feiyu:A2000|Fotga:Lens Mount Adapter MD-NEX;Minolta MD-NEX|Fujifilm:Fujinon XF 23mm f2 R WR;Fujinon XF 60mm f2.4 R Macro;GF 110mm f2 R LM WR;GF 120mm f4 Macro R LM OIS WR;GF 23mm f4 R LM WR;GF 250mm f4 R LM OIS WR;GF 32-64mm f4 R LM WR;GF 45-100mm f4 R LM OIS WR;GFX 50S;GFX100;GFX100S;X-A10;X-A2;X-A20;X-A20 Pro;X-A3;X-A5;X-E1;X-E2;X-E2s;X-E3;X-E4;X-H1;X-H2S;X-Pro1;X-Pro2;X-Pro3;X-S10;X-T1;X-T10;X-T100;X-T2;X-T20;X-T200;X-T3;X-T30;X-T30 II;X-T3a;X-T4;X-T4a;X-T5;X100;X100F;X100V;X100VI;XC 15-45mm f3.5-5.6 OIS PZ;XC 16-50mm F3.5-5.6 OIS;XC 16-50mm F3.5-5.6 OIS II;XC 50-230mm f4.5-6.7 OIS;XF 10-24mm f4 R OIS;XF 16-55mm f2.8 R LM WR;XF 16-80mm f4 R OIS WR;XF 16mm f1.4 R WR;XF 18-55mm F2.8-4 R LM OIS;XF 23mm f1.4 R;XF 23mm F1.4 R LM WR II;XF 33mm f1.4 R LM WR;XF 35mm f1.4 R;XF 50-140mm F2.8 R LM OIS WR;XF 50mm f1.0 WR;XF 56mm f1.2 R;XF 56mm f1.2 R APD;XF 56mm f1.2 R WR Mark II;XF 90mm f2 R LM WR|GoPro:Hero 5;Hero 7 Black;Hero 7 Silver / White;Hero 8 Black;Hero 9 / 10 / 11 / 12;Max|Insta360:Luna Ultra;One X2|Leica:Q2;SL2;Summicron M 90mm F2 Leitz Canada|Metabones:Canon EF, EF-S to Sony E Mount|Minolta:AF 135mm F2.8;AF 200mm;AF 200mm f2.8 APO G;AF 24-85mm;AF 24-85mm F3.5-4.5 A-mount;AF 50mm f2.8 Macro A-mount;MD 135mm f3.5|Moza:AirCross 2|Nikon:14-24mm f2.8 Nano;18-35mm f3.5-4.5D;18-55mm F3.5-5.6G II VR;18-55mm f3.5-5.6G VR DX;200-400mm F4 VR & VR II;24-120mm f4 ED;24-70mm F2.8 S;24-70mm F2.8 VR Nano;24-70mm Nano;24-70mm Nano Mark 2;24-85mm f2.8D;24mm f1.4;24mm F1.8 Nano;28-300mm F3.5-5.6;28-70mm 2.8;28-70mm F3.5-4.5D;28mm F1.8 N;300mm F4D AF-S;35mm f1.4 N;35mm F1.8G AF-S ED;50mm F1.8G AF-S;60mm f2.8 N ED;70-200mm F2.8 FL (VR III);70-200mm F2.8 VR I;70-200mm F2.8 VR II;70-200mm F2.8E FL ED AF-S VR;70-200mm F2.8G AF-S ED VR I;70-200mm F2.8G AF-S ED VR II;70-300mm f4.5-6.3G ED DX;70-300mm VR AF-P f4.5-6.3 DX ED;80-200mm F2.8 II AF;80-200mm F2.8 III;80-400mm F4.5-5.6 VR;80-400mm f4.5-5.6G AF-S ED VR Nano;85mm F1.4 Nano;85mm F1.4G AF-S;85mm F1.8 S;85mm F1.8G AF-S;AF 50mm f1.8D;AF 80-200mm F2.8D II;AF 80-200mm f2.8D III;AF Micro 105mm 2.8D;AF NIKKOR 28-105mm F3.5-4.5D;AF NIKKOR 28-70 f3.5-4.5 D;AF NIKKOR 35mm F2 D;AF Nikkor 50mm f1.4 D;AF Nikkor 85mm F1.4D IF;AF Nikkor 85mm f1.8D;AF-S 105mm 1.4 Nano;AF-S 105mm 2.8G VR;AF-S 105mm F1.4E ED Nano;AF-S 105mm F2.8 VR Micro Nano;AF-S 14-24mm f2.8G ED;AF-S 16-35mm f4 VR Nano;AF-S 16-35mm f4G ED VR;AF-S 17-35mm f2.8D IF-ED;AF-S 18-105mm F3.5-5.6 G ED VR DX NIKKOR;AF-S 18-200mm f3.5-5.6G ED VR II;AF-S 200-400mm f4G ED VR;AF-S 200-500mm f5.6 ED VR;AF-S 20mm f1.8G ED Nano;AF-S 24-120mm F4G ED VR Nano;AF-S 24mm f1.4G ED Nano;AF-S 28-70mm F2.8D ED;AF-S 28mm F1.4E ED Nano;AF-S 28mm f1.8G Nano;AF-S 300mm f2.8 G ED VR;AF-S 300mm f4 D IF-ED;AF-S 35mm F1.4G Nano;AF-S 50mm F1.8G;AF-S 58mm;AF-S 70-200mm f2.8E FL ED VR;AF-S 70-200mm f2.8G ED VR;AF-S 70-200mm f2.8G ED VR II;AF-S 70-200mm f4G;AF-S 8-15mm 3.5-4.5 ED;AF-S 85mm f1.4G Nano;AF-S DX 17-55mm f2.8G ED;AF-S DX 18-105mm 3.5-5.6 ED;AF-S DX 18-140mm f3.5-5.6G ED VR;AF-S DX 55-300mm F4.5-5.6 G ED VR;AF-S DX NIKKOR 18-140 F3.5-5.6 G ED VR;AF-S NIKKOR 200-500mm f5.6E ED VR;AF-S NIKKOR 24-70mm F2.8E ED VR;AF-S NIKKOR 24-85mm f3.5-4.5G ED VR;AF-S NIKKOR 24mm f1.8G ED;AF-S NIKKOR 28-300mm f3.5-5.6 G ED VR;AF-S NIKKOR 35mm F1.8G ED FX;AF-S NIKKOR 50mm f1.4 G;AF-S NIKKOR 58mm f1.4G Nano;AF-S NIKKOR 85mm f1.8 G;Coolpix A900;D200;D3;D300;D300S;D3100;D3300;D3500;D3s;D4;D4s;D5;D500;D5200;D5300;D5600;D600 / D610;D700;D7000;D7100 / D7200;D750;D7500;D780;D80;D800;D800E;D810;D850;D90;Df;F 80-200mm 2.8;F3;FTZ Mount Adapter;NIKKOR Z 24-70mm F2.8 S II;NIKKOR Z 35mm F1.2 S;NIKKOR Z 40mm F2;NIKKOR Z 50mm f1.2 S;NIKKOR Z 50mm f1.8 S;NIKKOR Z 800mm f6.3 VR S;NIKKOR Z 85mm F1.2 S;NIKKOR Z DX 18-140mm f3.5-6.3 VR;Nikkor AF 70-210mm F4;Nikkor Z 24-120mm f4 S;Nikkor Z 35mm F1.4;Nikkor Z 50mm F1.4;Nikkor Z 70-180mm F2.8;Z 14-24mm f2.8 S;Z 14-30mm f4 S;Z 20mm f1.8 S;Z 24-70mm f2.8 S;Z 24-70mm f4 S;Z 24mm f1.8 S;Z 28-75mm f2.8 S;Z 35mm f1.8 S;Z 70-200mm f2.8 VR S;Z 85mm f1.8 S;Z30;Z5;Z5 II;Z50;Z50 II;Z6 / Z7;Z6 II / Z7 II;Z6 III;Z8;Z9;Zf;ZR|Olympus:12-100mm f4;40-150mm f2.8 Pro;8mm f1.8;M.Zuiko Digital ED 12-40mm f2.8 Pro;M.Zuiko Digital ED 45mm F1.8;OM-D E-M1X;PEN-F|Panasonic:Leica DG Nocticron 42.5mm F1.2 ASPH OIS;Leica DG Vario-Elmarit 12-60mm f2.8-4 ASPH;Lumix 42.5mm f1.2;Lumix DC-G9;Lumix DC-S1R;Lumix DC-S5;Lumix DMC-GF1 Pro;Lumix DMC-GH2;Lumix DMC-GH4;Lumix GH5;Lumix GH6;Lumix S 24-105mm F4 Macro O.I.S;Lumix S 24mm F1.8;Lumix S 35mm F1.8;Lumix S 50mm F1.8;Lumix S Pro 50mm f1.4;Lumix S1H;Lumix S5 II / S5 IIX;Lumix TZ200|Pentacon:135mm f2.8|Ricoh:GR III;GR IV|Samyang:(Rokinon) 14mm f2.8 IF ED UMC;(Rokinon) 85mm f1.4 IF MC Aspherical;12mm f2.0;12mm F2.8 ED AS NCS Fisheye;135mm F2.0 ED UMC for Canon;14mm f2.8;35mm 1.5;35mm F1.4 PFE;AF 14mm f2.8 FE;AF 24mm F2.8 FE;AF 35mm F1.4 FE II;AF 35mm F1.8 FE;AF 35mm f2.8;AF 50mm F1.4 II;AF 85mm F1.4 E Mount For Sony;AF 85mm F1.4 EF for Canon;AF 85mm F1.4 FE II for Sony E;ED 12mm f2.8;FE 35mm F1.4 AF;FE 50mm f1.8|Sigma:100-400mm F5-6.3 DG DN OS for Sony E;105mm F1.4 Art;105mm f1.4 DG HSM Art for Sony E;12-24mm f4 DG HSM Art for Canon;135mm F1.8 Art (Canon/Nikon);135mm f1.8 DG HSM Art for Sony E-Mount;14-24mm F2.8 Art (Sony);14-24mm f2.8 DG DN Art For Sony E;14-24mm F2.8 DG HSM Art for Canon;14mm f1.8 DG HSM Art for Sony E;15-30mm;150-500mm;150-500mm APO HSM;150-500mm F5-6.3 DG OS HSM;150-600mm F5-6.3 DG OS HSM Sports Lens;150-600mm F5-6.3 DG Sport;16-28mm f2.8 DG DN for Sony E;16-300mm F3.5-6.7 DC OS;16mm f/1.4 DC DN Contemporary For Sony;16mm f1.4;17-35 mm F2.8-F4.0 EX DG HSM;17-40mm F1.8 DC ART Fujifilm;17-50mm F2.8 EX DC OS HSM;17-70mm f2.8-4.5 DC HSM;18-200 mm f3.5-6.3 DC OS;18-35mm f1.8 DC HSM ART;18-50mm f2.8 DC DN Contemporary for Sony;20mm f1.4 DG HSM Art Lens for Canon EF;20mm F1.8 EX DG;20mm f1.8 EX DG ASP RF;24-105mm F4 DG OS HSM Art for Canon, Nikon;24-35mm Art (Canon/Nikon);24-35mm f2 Art;24-70mm F2.8 Art (Sony);24-70mm F2.8 DG DN Art for Sony E, L-Mount;24-70mm f2.8 DG DN II Art (Sony E);24-70mm f2.8 DG OS HSM Art for Canon;24-70mm f2.8 EX DG Macro;24mm F1.4 Art (Sony);24mm f1.4 DG DN Art;24mm F1.4 DG HSM Art;28-105mm f2.8 DG DN (Art) for Sony E;28-300mm f3.5-6.3;28-45mm f1.8 DG DN Art for Sony E;28-70mm F2.8 DG DN;30mm DC HSM Art (Canon);30mm F1.4 (Sony);30mm F1.4 DC DN for Sony E;30mm f1.4 DC HSM Art;30mm F2.8 (Sony);30mm f2.8 EX DN For Sony E;35mm F1.2 Art (Sony);35mm f1.2 DG DN Art For Sony E;35mm F1.4 Art (Canon/Nikon);35mm f1.4 DG DN Art For Sony E;35mm f1.4 DG DN II Art Sony E;35mm f1.4 DG HSM Art Lens for Sony E;50-500mm F4.5-6.3 APO DG OS HSM;50mm F1.4 DG DN Art;50mm F1.4 DG HSM Art For Sony E;50mm F1.4 DG HSM For Canon, Nikon;56mm f1.4 DC DN;65mm f2 DG DN Contemporary for Sony E;70-200mm f2.8 APO EX DG OS HSM;70-200mm f2.8 DC HSM;70-200mm f2.8 DG DN;70-200mm f2.8 EX DG HSM II Macro;70mm f2.8 DG Macro Art for Sony E-mount;85mm F1.4 Art (Canon/Nikon);85mm F1.4 Art (Sony);85mm f1.4 DG DN Art for Sony E;APO Macro 150mm F2.8 EX DG OS HSM Lens;MC-11 Mount Converter Lens Adapter|Snoppa:Atom|Sony:12-24mm F4 G;135mm F1.8 Carl Zeiss Sonnar;135mm F1.8 ZA (SAL, A-mount);16-35mm F2.8 ZA;16-35mm F4 CZ;16-50mm kit;16-70mm F4;18-105mm F4;18-55mm f3.5-5.6;24-240mm 3.5-6.3;24-70mm f2.8 GM;24-70mm F4;24-70mm f4 Zeiss;24mm F1.4 GM;24mm f2;32mm f1.8 Zeiss Touit;35mm f2.8;50mm 1.4 Zeiss Planar;50mm F1.8 OSS SEL;50mm f2.8 Macro;55mm f1.8 ZA;70-300mm F4;85mm F1.4 ZA Planar;90mm Macro;Alpha 1;Alpha 9 III;Alpha A5100;Alpha A6000;Alpha A6100;Alpha A6300;Alpha A6400;Alpha A6500;Alpha A6600;Alpha A6700;Alpha A7 / A7R / A7S;Alpha A7 II / A7R II;Alpha A7 III / A7R III;Alpha A7 IV;Alpha A7 V;Alpha A7C;Alpha A7C II;Alpha A7R IV;Alpha A7R V;Alpha A7R VI;Alpha A7S II;Alpha A7S III;Alpha A9;Alpha A9 II;Alpha A99 II;Alpha NEX-5;Alpha NEX-5R;Alpha NEX-6;Alpha NEX-7;Alpha NEX-C3;Carl Zeiss Planar T 85mm f1.4 ZA;Distagon T FE 35mm f1.4 ZA;E 10-18mm F4 OSS;E 11mm f/1.8 (SEL11F18);E 18-135mm F3.5-5.6 OSS;E 18-200mm F3.5-6.3 OSS LE;E 35mm F1.8 OSS (SEL35F18);E 55-210mm F4.5-6.3 OSS;E PZ 16-50mm F3.5-5.6 OSS;E PZ 18-105mm F4 G OSS;FE 100-400mm f4.5-5.6 GM OSS;FE 100mm f2.8 GM;FE 100mm F2.8 STF GM OSS;FE 135mm F1.8 GM;FE 14mm F1.8 GM;FE 16-25mm F2.8 G;FE 16-35mm F2.8 GM;FE 16-35mm F2.8 GM II;FE 200-600mm f5.6-6.3 G OSS;FE 20mm F1.8 G;FE 24-105mm F4 G OSS;FE 24-240mm f3.5-6.3 OSS;FE 24-50mm F2.8 G;FE 24-70mm F2.8 GM;FE 24-70mm f2.8 GM II;FE 24mm F1.4 GM;FE 28-70mm F2 GM;FE 28-70mm f3.5-5.6 OSS;FE 28mm F2;FE 35mm F1.4 GM;FE 35mm F1.8;FE 400mm F2.8 GM OSS;FE 50-150mm F2 GM;FE 50mm f1.2 GM;FE 50mm F1.4 GM;FE 50mm F1.8;FE 50mm F2.8 Macro;FE 55mm F1.8;FE 70-200mm F2.8 GM OSS;FE 70-200mm f2.8 GM OSS II;FE 70-200mm F4 G OSS;FE 70-300mm F4.5-5.6 G OSS;FE 85mm F1.4 GM;FE 85mm F1.4 GM II;FE 85mm F1.8;FE 90mm F2.8 Macro;FE Carl Zeiss 24-70mm F4 ZA OSS Vario-Tessar T;FE PZ 16-35mm F4 G;FE PZ 28-135mm F4 G OSS;FX2;FX3;FX30;FX5;FX6;Planar T FE 50mm F1.4 ZA;RX10 III;RX100;RX100 III;RX100 IV;RX100 VI;RX100 VII;Sonnar 135mm F1.8;Sonnar T FE 35mm f2.8 ZA;WX500;Zeiss Sonnar 90mm f2.8;ZV-1;ZV-1 II;ZV-E1;ZV-E10;ZV-E10 II|Tamron:150-500mm F5-6.7 Di III VC VXD For Sony E;17-28mm F2.8 Di III RXD for Sony;17-35mm F2.8-4 DI OSD;17-70mm f2.8 Di III-A VC RXD for Sony E;18-200mm;19-35mm f3.5-4.5;24-70mm F2.8 Di VC USD G2;24mm F2.8;24mm F2.8 DI III OSD;28-200mm F2.8-5.6 Di III RXD for Sony E;28-300mm VC (Nikon);28-75mm (Canon/Nikon);28-75mm f2.8 Di III VXD G2 for Sony E;28-75mm F2.8 for Sony;35-150mm f2-2.8 Di III VXD for Sony E;35mm Di III OSD M12;70-180mm F2.8 (Sony);70-200mm 2.8 Macro;70-200mm f2.8 DI VC USD G1;70-300mm F4.5-6.3 Di III RXD for Sony E;85mm f1.8 Di VC;AF 28-300mm F3.5-6.3 XR Di LD;AF 28-75mm f2.8 XR Di LD;SP 24-70mm f2.8 Di VC G1;SP 35mm F1.4 DI USD (Nikon);SP 35mm f1.8 DI VC USD;SP 45mm f1.8 DI VC USD (Canon);SP 70-200mm F2.8 Di VC G2 For Canon, Nikon;SP AF 17-50mm F2.8 VC;SP AF 17-50mm F2.8 XR Di II LD|Tokina:11-16mm;16-28mm 2.8;50mm 1.4 FF|Viltrox:56mm F1.4 XF;85mm F1.8 RF For Canon;AF 24mm f1.8 Z for Nikon Z;AF 33mm F1.4 XF;AF 35mm f1.8 Z Lens for Nikon Z;AF 50mm f1.8 FE for Sony E;AF 50mm f1.8 Z for Nikon Z;AF 56mm F1.4 E for Sony E;AF 85mm F1.4 Pro (Sony E);AF 85mm F1.4 Pro Z;AF 85mm f1.8 (Nikon Z);AF 85mm f1.8 II XF for Fujifilm;AF 85mm f1.8 Lens for Nikon Z;AF 85mm f1.8 XF II For Sony FE;EF-EOS R Lens Mount Adapter for Canon;EF-FX1 Lens Mount Adapter for Canon;EF-R2 Lens Mount Adapter for Canon|Xiaomi:FIMI X8 SE|Yongnuo:YN 50mm f1.8 Lens for Nikon F|Zeiss:Batis 25mm F2 for Sony FE;Batis 40mm F2 CF for Sony;Batis 85mm F1.8 for Sony;Otus 85mm F1.4 ZE for Canon|Zhiyun:Crane 2;Crane Plus;Smooth 4;Smooth X;Weebill;Weebill LAB;Weebill S";
  /* ---------- v3: design hero + device finder at top ---------- */
  var W3 = 'min(1452px,calc(100% - 48px))';
  var css3 = [
    '.bg-hide{display:none!important}',
    '.bg-hero{width:' + W3 + ';margin:36px auto 0;display:flex;flex-wrap:wrap;gap:48px;align-items:center;color:#F2F0EB;box-sizing:border-box}',
    '.bg-hero *{box-sizing:border-box}',
    '.bg-hero-l{flex:1 1 420px;min-width:0;display:flex;flex-direction:column;gap:22px}',
    '.bg-tag{display:flex;align-items:center;gap:10px;font:700 13px/1 Manrope,sans-serif;letter-spacing:.14em;color:' + GOLD + '}',
    '.bg-tag b{background:' + GOLD + ';color:#141210;padding:5px 10px;border-radius:4px;letter-spacing:.08em}',
    '.bg-hero h1{margin:0;font:italic 900 72px/.98 Archivo,sans-serif!important;letter-spacing:-.01em;color:#F2F0EB}',
    '.bg-hero p{margin:0;font-size:18px;line-height:1.6;color:#B9B5AD;max-width:500px}',
    '.bg-btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:6px}',
    '.bg-pill{display:inline-flex;align-items:center;background:#F2F0EB;color:#0E0E0F!important;text-decoration:none!important;font-weight:700;font-size:16px;padding:16px 26px;border-radius:999px;transition:background .2s}',
    '.bg-pill:hover{background:#fff}',
    '.bg-pill.o{background:transparent;color:#F2F0EB!important;border:1px solid #4A4850}',
    '.bg-pill.o:hover{border-color:' + GOLD + '}',
    '.bg-facts{display:flex;flex-wrap:wrap;gap:10px;margin-top:4px}',
    '.bg-facts span{font-size:13px;font-weight:600;color:#D9D5CD;border:1px solid #2A292E;background:#141416;border-radius:999px;padding:8px 14px}',
    '.bg-hero-r{flex:1 1 480px;min-width:0}',
    '.bg-hero-r img{width:100%;aspect-ratio:1/1;max-height:620px;object-fit:cover;object-position:50% 45%;border-radius:20px;display:block;background:#141416}',
    '.bg-find{width:' + W3 + ';margin:40px auto 0;background:#18181A;border:1px solid #26252A;border-radius:20px;padding:32px;display:flex;flex-direction:column;gap:20px;color:#F2F0EB;box-sizing:border-box}',
    '.bg-find *{box-sizing:border-box}',
    '.bg-find-h{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px}',
    '.bg-find h2{margin:0;font:800 34px/1.1 Archivo,sans-serif!important;color:#F2F0EB}',
    '.bg-find-h small{font-size:14px;color:#A3A09A}',
    '.bg-cats{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px}',
    '.bg-cat{display:flex;flex-direction:column;gap:6px;border:1px solid #3A383F;background:#0E0E0F;color:#F2F0EB!important;border-radius:14px;padding:18px;text-decoration:none!important;transition:border-color .2s,transform .2s}',
    '.bg-cat:hover{border-color:' + GOLD + ';transform:translateY(-2px)}',
    '.bg-cat svg{width:96px;height:60px;fill:none;stroke:#fff;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;margin-bottom:8px}',
    '.bg-cat b{font:800 18px/1.2 Archivo,sans-serif}',
    '.bg-cat span{font-size:13px;color:#A3A09A}',
    '.bg-srch{display:flex;flex-wrap:wrap;gap:12px;position:relative}',
    '.bg-srch input{flex:1 1 320px;min-width:0;background:#0E0E0F!important;border:1px solid #3A383F!important;border-radius:12px;padding:16px 18px;color:#F2F0EB!important;font:500 16px Manrope,sans-serif;outline:none}',
    '.bg-srch input:focus{border-color:' + GOLD + '!important}',
    '.bg-srch a.bg-go{background:' + GOLD + ';color:#141210!important;text-decoration:none!important;font-weight:700;font-size:16px;padding:16px 28px;border-radius:12px;display:inline-flex;align-items:center}',
    '.bg-sugg{position:absolute;left:0;right:0;top:calc(100% + 6px);background:#141416;border:1px solid #3A383F;border-radius:12px;max-height:280px;overflow:auto;z-index:30;display:none}',
    '.bg-sugg div{padding:11px 16px;cursor:pointer;font-size:15px;color:#D9D5CD}',
    '.bg-sugg div:hover{background:#1E1E21;color:#fff}',
    '.bg-sugg div b{color:#F2F0EB}',
    '.bg-res{font-size:15px;color:#B9B5AD;min-height:22px}',
    '.bg-res .ok{color:#7CD3A0;font-weight:700}',
    '.bg-find-n{font-size:14px;color:#A3A09A}',
    '.bg-find a.wl{color:#E2C285}',
    '@media (max-width:640px){.bg-hero{width:calc(100% - 24px);margin-top:20px;gap:24px}.bg-hero h1{font-size:44px!important}.bg-hero p{font-size:16px}.bg-find{width:calc(100% - 24px);padding:20px;margin-top:24px}.bg-find h2{font-size:26px!important}.bg-cats{grid-template-columns:repeat(2,1fr)}.bg-cat svg{width:72px;height:46px}}'
  ].join('');
  var st3 = document.createElement('style'); st3.id = 'bg-theme-css3'; st3.textContent = css3;
  (document.head || document.documentElement).appendChild(st3);

  var CATS = [
    ['kamera', 'Kamera', 'Sony, Canon, Nikon, Fujifilm', '/kamera'],
    ['lens', 'Lens', 'Sony, Canon, Sigma, Tamron', '/lens'],
    ['drone', 'Drone', 'DJI Mini, Air, Mavic, Avata', '/drone'],
    ['gimbal', 'Gimbal', 'DJI RS, Zhiyun', '/gimbal'],
    ['aksiyon', 'Aksiyon Kamera', 'Osmo Pocket, GoPro, Insta360', '/aksiyon-kamera']
  ];
  var MLIST = null;
  function models() {
    if (MLIST) return MLIST;
    MLIST = [];
    MODELS.split('|').forEach(function (g) {
      var i = g.indexOf(':'), b = g.slice(0, i);
      g.slice(i + 1).split(';').forEach(function (m) { MLIST.push([b, m, (b + ' ' + m).toLowerCase().replace(/[^a-z0-9ğüşıöç]+/g, '')]); });
    });
    return MLIST;
  }
  function norm(q) { return q.toLowerCase().replace(/[^a-z0-9ğüşıöç]+/g, ''); }

  function heroImg() {
    return 'https://cdn.jsdelivr.net/gh/BedirhanAkyz/betaguard-onizleme@be80079143a83e31b983e978b49a9b548c00f653/img/site/hero7-900.webp';
    var h = document.querySelector('img[data-bg-hero]:not([data-bg-top] img)');
    if (!h) {
      var imgs = document.querySelectorAll('#app img');
      for (var i = 0; i < imgs.length; i++) if (!imgs[i].closest('[data-bg-top]') && /theme-images/.test(imgs[i].currentSrc || imgs[i].src) && imgs[i].naturalWidth >= 300 && imgs[i].naturalWidth / Math.max(1, imgs[i].naturalHeight) > 2) { h = imgs[i]; break; }
    }
    if (!h) return HERO_URL;
    return h.currentSrc || h.src;
  }
  function sectionOf(el) {
    var app = document.getElementById('app'), s = el;
    while (s && s.parentElement && s.parentElement.parentElement !== app) s = s.parentElement;
    return s;
  }

  function topHTML(img) {
    var cats = CATS.map(function (c) {
      return '<a class="bg-cat" href="' + c[3] + '">' + SIL[c[0]].replace('<svg ', '<svg aria-hidden="true" ') + '<b>' + c[1] + '</b><span>' + c[2] + '</span></a>';
    }).join('');
    return '<section class="bg-hero" data-bg="hero"><div class="bg-hero-l">' +
        '' +
        '<h1>Tek desen.<br>Tek karakter.</h1>' +
        '<p>Kamera, lens, drone ve gimbal kaplamaları. Her siparişi cihazının ölçüsüne göre üretiyoruz. Kolay uygulanır, söktüğünde iz bırakmaz.</p>' +
        '<div class="bg-btns"><a class="bg-pill" href="/betaguard-kaplama">Serileri keşfet</a><a class="bg-pill o" href="#bg-find">Cihazını seç</a></div>' +
      '</div><div class="bg-hero-r"><img alt="Betaguard kaplamalı kamera, drone ve aksesuarlar" src="' + img + '"></div></section>' +
      '<section class="bg-find" id="bg-find" data-bg="find"><div class="bg-find-h"><div><h2>Cihazını bul</h2></div></div>' +
        '<div class="bg-cats">' + cats + '</div>' +
        '<div class="bg-srch"><label for="bg-q" style="position:absolute;width:1px;height:1px;overflow:hidden">Model ara</label><input id="bg-q" type="text" autocomplete="off" placeholder="Model ara: ZV-E10, Avata 2, X-S20…"><a class="bg-go" href="/betaguard-kaplama">Desenleri gör</a><div class="bg-sugg"></div></div>' +
        '<div class="bg-res"></div>' +
        '<div class="bg-find-n">Listede yoksa <a class="wl" href="' + WA + '" target="_blank" rel="noopener">WhatsApp\'tan model adını yaz</a>, üretebiliyorsak hemen söyleyelim.</div>' +
      '</section>';
  }

  function wireSearch(root) {
    var q = root.querySelector('#bg-q'), sg = root.querySelector('.bg-sugg'), res = root.querySelector('.bg-res');
    if (!q || q.dataset.wired) return; q.dataset.wired = '1';
    function show(list) {
      if (!list.length) { sg.style.display = 'none'; return; }
      sg.innerHTML = list.map(function (m, i) { return '<div data-i="' + i + '"><b>' + m[0] + '</b> ' + m[1] + '</div>'; }).join('');
      sg.style.display = 'block';
      sg._list = list;
    }
    var picked = false;
    function pick(m) {
      q.value = m[0] + ' ' + m[1]; sg.style.display = 'none';
      res.innerHTML = '<span class="ok">✓ ' + m[0] + ' ' + m[1] + ' için kaplamamız var.</span> Desenleri görmek için butona bas.';
      /* v55: cihaz ilani varsa dogrudan o sayfaya (m[3] = slug); yoksa eski genel urun + ?cihaz= */
      var go = root.querySelector('.bg-go'); if (go) go.href = m[3] ? '/' + m[3] : KAPLAMA_URL + '?cihaz=' + encodeURIComponent(m[0] + '|' + m[1]);
      picked = true;
    }
    var goB = root.querySelector('.bg-go');
    if (goB) goB.addEventListener('click', function (e) {
      if (!picked && q.value.trim() && sg._list && sg._list.length) { e.preventDefault(); pick(sg._list[0]); location.href = goB.href; }
    });
    q.addEventListener('input', function () {
      if (goB) goB.href = KAPLAMA_URL;
      picked = false;
      var v = norm(q.value); res.textContent = '';
      if (v.length < 2) { show([]); return; }
      var out = [], all = models();
      /* v55: once sitedeki cihaz ilanlari (ortak arama, devices.json). Eskiden yalnizca MODELS listesine bakiyordu;
         sonradan ilani acilan cihazlar (Fujifilm X-M5 vb. ~180 model) "listede gorunmuyor" diyordu. Ilan bulunmazsa eski listeye dus. */
      try { if (window.__bg26 && window.__bg26.find) out = window.__bg26.find(q.value).slice(0, 8).map(function (d) { return [d.b, d.m, '', d.s]; }); } catch (e) { out = []; }
      if (!out.length) out = smartFind(all, q.value, function (m) { return m[0] + ' ' + m[1]; }, 8);
      show(out);
      if (!out.length) res.innerHTML = 'Bu model listede görünmüyor. <a class="wl" href="' + WA + '" target="_blank" rel="noopener" style="color:#E2C285">WhatsApp\'tan yaz</a>, üretebiliyorsak hemen söyleyelim.';
    });
    sg.addEventListener('mousedown', function (e) {
      var d = e.target.closest('div[data-i]'); if (!d) return; e.preventDefault(); pick(sg._list[+d.dataset.i]);
    });
    q.addEventListener('blur', function () { setTimeout(function () { sg.style.display = 'none'; }, 150); });
    q.addEventListener('keydown', function (e) { if (e.key === 'Enter' && sg._list && sg._list.length && sg.style.display === 'block') { pick(sg._list[0]); } });
  }

  function addTop() {
    if (!isHome()) { var o = document.querySelector('[data-bg-top]'); if (o) o.remove(); return; }
    var wrap = mainWrap(); if (!wrap) return;
    // hide original slider + original category-card section
    var hero = document.querySelector('img[data-bg-hero]:not([data-bg-top] img)');
    var heroSec = hero ? sectionOf(hero) : null;
    var catA = document.querySelector('a.bg-has-sil');
    var catSec = catA ? sectionOf(catA) : null;
    if (catSec && catSec !== wrap) catSec.classList.add('bg-hide');
    var box = document.querySelector('[data-bg-top]');
    if (!box) {
      var img = heroImg(); if (!img) return; // wait until slider image known
      box = document.createElement('div'); box.setAttribute('data-bg-top', '1'); box.innerHTML = topHTML(img);
      var anchor = heroSec && heroSec.parentElement === wrap ? heroSec : null;
      if (!anchor) { var kids = wrap.children; anchor = kids.length > 1 ? kids[1] : null; }
      wrap.insertBefore(box, anchor);
      wireSearch(box);
    }
    if (heroSec && heroSec !== wrap) heroSec.classList.add('bg-hide');
    // keep marquee right after the top block
    var mq = document.querySelector('.bg-marq');
    if (mq && box.nextElementSibling !== mq && mq.parentElement === wrap) wrap.insertBefore(mq, box.nextElementSibling);
  }

  /* ---------- v4/v5: product page (design layout): series -> color picker, synced gallery, device preselect ---------- */
  var css4 = [
    '.bg-pp{display:flex;flex-direction:column;gap:18px;padding:2px 0 6px}',
    '.bg-pp-h{display:flex;justify-content:space-between;align-items:center;gap:12px;font:700 15px/1.2 Manrope,sans-serif;color:#F2F0EB}',
    '.bg-pp-h em{font-style:normal;font-weight:500;color:#A3A09A}',
    '.bg-pp-all{border:1px solid #3A383F;background:transparent;color:#E2C285;border-radius:999px;padding:7px 14px;font:600 13px Manrope,sans-serif;cursor:pointer;min-height:36px}',
    '.bg-pp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:10px;margin-top:10px}',
    '.bg-pp-card{display:flex;flex-direction:column;gap:4px;padding:4px 4px 8px;border-radius:12px;border:2px solid #2A292E;background:transparent;cursor:pointer;text-align:left;min-width:0;color:#F2F0EB;font-family:Manrope,sans-serif;transition:border-color .15s,opacity .15s}',
    '.bg-pp-card:hover{border-color:#5A5560}',
    '.bg-pp-card.on{border-color:#C9A45C;background:#211D15}',
    '.bg-pp-card.dim{opacity:.5}',
    '.bg-pp-card img,.bg-pp-ph{width:100%;aspect-ratio:1/1;object-fit:cover;display:block;border-radius:9px;background:#18181A}',
    '.bg-pp-ph{display:flex;align-items:center;justify-content:center;font:italic 900 22px Archivo,sans-serif;color:#C9A45C;background:radial-gradient(120% 90% at 50% 30%,#232227,#141416);border:1px solid #26252A;box-sizing:border-box}',
    '.bg-pp-card b{font-size:12px;font-weight:600;color:#D6D2CA;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.bg-pp-card small{font-size:11px;color:#A3A09A}',
    '.bg-pp-grid1{grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:8px}',
    '.bg-pp-one{padding:3px 3px 5px;gap:2px;border-radius:11px}',
    '.bg-pp-one img,.bg-pp-one .bg-pp-ph{border-radius:8px}',
    '.bg-pp-one b,.bg-pp-one small{display:block;text-align:center;font-size:10.5px;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.bg-pp-one b{color:#D6D2CA}.bg-pp-one small{color:#A3A09A}',
    '.bg-pp-one.on b{color:#F2F0EB}.bg-pp-one.on small{color:#E2C285}',
    '.bg-pp-h .bg-pp-sel{font-style:normal;color:#E2C285}',
    '.bg-pp-h:has(.bg-pp-sel) em{display:none}',
    '@media (max-width:640px){.bg-pp-grid1{grid-template-columns:repeat(auto-fill,minmax(58px,1fr));gap:7px}}',
    '.bg-pp-need{font:600 14px Manrope,sans-serif;color:#E2C285;margin:4px 0 8px}',
    '.bg-pp-lock{opacity:.45;pointer-events:none;filter:grayscale(1)}',
    '.bg-dev{display:flex;flex-direction:column;gap:8px;margin:2px 0 12px;position:relative}',
    '.bg-dev label{font:700 15px Manrope,sans-serif;color:#F2F0EB}',
    '.bg-dev input{background:#18181A;border:1px solid #3A383F;border-radius:12px;padding:13px 16px;color:#F2F0EB;font:16px Manrope,sans-serif;outline:none}',
    '.bg-dev input:focus{border-color:#C9A45C}',
    '.bg-dev .bg-sugg{top:76px}',
    '.bg-chip{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;background:#211D15;border:1px solid #C9A45C;border-radius:12px;padding:11px 14px;font:14px Manrope,sans-serif;color:#F2F0EB}',
    '.bg-chip strong{color:#E2C285}',
    '.bg-chip button{border:1px solid #3A383F;background:transparent;color:#F2F0EB;border-radius:999px;padding:6px 14px;font:600 13px Manrope,sans-serif;cursor:pointer;min-height:34px}',
    '.bg-gal{display:flex;flex-direction:column;gap:12px;width:100%}',
    '.bg-gal-main{position:relative;border-radius:20px;overflow:hidden;background:#18181A}',
    '.bg-gal-main img{width:100%;aspect-ratio:1/1;object-fit:cover;display:block;border-radius:0!important}',
    '.bg-gal-nav{position:absolute;top:50%;transform:translateY(-50%);width:44px;height:44px;border-radius:999px;border:1px solid #3A383F;background:rgba(14,14,15,.75);display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:2}',
    '.bg-gal-nav svg{width:18px;height:18px;fill:none;stroke:#F2F0EB;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
    '.bg-gal-cap{position:absolute;left:14px;right:14px;bottom:14px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;z-index:2}',
    '.bg-gal-cap span{background:rgba(14,14,15,.8);border:1px solid #3A383F;border-radius:999px;padding:8px 14px;font:700 14px Manrope,sans-serif;color:#F2F0EB}',
    '.bg-gal-cap button{border:none;border-radius:999px;padding:10px 18px;background:#C9A45C;color:#141210;font:700 14px Manrope,sans-serif;cursor:pointer;min-height:42px}',
    '.bg-gal-th{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:10px}',
    '.bg-gal-th button{padding:0;border:2px solid transparent;border-radius:10px;overflow:hidden;background:transparent;cursor:pointer}',
    '.bg-gal-th button.on{border-color:#C9A45C}',
    '.bg-gal-th img{width:100%;aspect-ratio:1/1;object-fit:cover;display:block;border-radius:8px!important}',
    '.bg-gal-note{margin:0;font:13px/1.5 Manrope,sans-serif;color:#A3A09A}',
    '.bg-float{position:absolute;z-index:5;box-sizing:border-box}',
    '.bg-pp,.bg-dev{width:100%;min-width:0;box-sizing:border-box;align-self:stretch}',
    '.bg-gal-ph{width:100%;aspect-ratio:1/1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:radial-gradient(110% 80% at 50% 30%,#26252B 0%,#141416 70%);color:#F2F0EB;text-align:center;padding:24px;box-sizing:border-box}',
    '.bg-gal-ph svg{width:28%;height:auto;fill:none;stroke:#C9A45C;stroke-width:1.6}',
    '.bg-gal-ph b{font:italic 900 clamp(26px,3.4vw,44px)/1.05 Archivo,sans-serif;letter-spacing:.01em}',
    '.bg-gal-ph small{font:600 13px Manrope,sans-serif;color:#A3A09A;letter-spacing:.12em;text-transform:uppercase}',
    '.bg-gal-th .bg-th-ph{width:100%;aspect-ratio:1/1;display:flex;align-items:center;justify-content:center;background:#1B1B1E;color:#C9A45C;font:italic 900 15px Archivo,sans-serif;border-radius:8px}',
    '[data-bg-pwrap]{max-width:none!important;width:min(1240px,calc(100% - 48px))!important;margin-left:auto!important;margin-right:auto!important}',
    '[data-bg-pgrid]>*:not([data-bg-pinfo]){visibility:hidden!important;height:0!important;min-height:0!important;overflow:hidden!important}',
    '@media (min-width:900px){[data-bg-pgrid]{grid-template-columns:minmax(0,1.08fr) minmax(0,1fr)!important;column-gap:48px!important;align-items:start!important}[data-bg-pgrid]>*{grid-column:1;grid-row:1}[data-bg-pgrid]>[data-bg-pinfo]{grid-column:2!important;grid-row:1!important}}',
    '@media (max-width:899px){[data-bg-pwrap]{width:calc(100% - 32px)!important}}',
    '[data-bg-ptitle]{font:italic 900 46px/1.02 Archivo,sans-serif!important;letter-spacing:.005em;color:#F2F0EB!important}',
    '[data-bg-ptitle]::after{content:"Cihazına özel üretim. Kamera, lens, drone, gimbal ve aksiyon kameralar için.";display:block;margin-top:12px;font:400 16px/1.6 Manrope,sans-serif;font-style:normal;color:#B9B5AD}',
    '@media (max-width:640px){[data-bg-ptitle]{font-size:36px!important}}',
    '[data-bg-pprice]{font:800 30px Archivo,sans-serif!important;color:#E2C285!important}',
    '.pcz-title{display:none!important}',
    '[data-bg-pcart]{min-height:54px!important;border-radius:999px!important;font:700 17px Manrope,sans-serif!important}',
    '[data-bg-pcart] *{font-weight:700!important;font-size:17px!important;color:#141210!important}',
    '.bg-gal-main:has(.bg-gal-ph) .bg-gal-cap span{display:none}',
    '.bg-gal-main .bg-gal-cap{top:14px!important;bottom:auto!important;left:auto!important;right:14px!important}',
    '.bg-gal-bot{position:absolute;left:14px;right:14px;bottom:14px;display:flex;align-items:center;gap:10px;z-index:2}',
    '.bg-gal-pick{border:none;border-radius:999px;padding:10px 18px;background:#C9A45C;color:#141210;font:700 14px Manrope,sans-serif;cursor:pointer;min-height:42px}',
    '.bg-gal-ctl{margin-left:auto;display:flex;align-items:center;gap:2px;background:rgba(14,14,15,.82);border:1px solid #3A383F;border-radius:999px;padding:3px}',
    '.bg-gal-ctl button{width:36px;height:36px;border:none;background:transparent;border-radius:999px;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}',
    '.bg-gal-ctl button:hover{background:#2A292E}',
    '.bg-gal-ctl svg{width:16px;height:16px;fill:none;stroke:#F2F0EB;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}',
    '.bg-gal-ctl span{font:700 13px Manrope,sans-serif;color:#F2F0EB;min-width:46px;text-align:center}',
    '@media (max-width:640px){.bg-gal-bot{left:10px;right:10px;bottom:10px}.bg-gal-main .bg-gal-cap{top:10px!important;right:10px!important;left:auto!important}.bg-gal-ctl button{width:32px;height:32px}.bg-gal-pick{padding:8px 14px;min-height:38px;font-size:13px}}',
    '.bg-gal-main:has(.bg-gal-ph) .bg-gal-cap{justify-content:center}',
    '.pcz-field:has(> select option:checked:not([value=""])) > .pcz-error{display:none!important}',
    '.pcz-field:has(> select option:checked:not([value=""])) > select{border-color:#3A383F!important}',
    '@media (max-width:640px){.bg-gal-th{display:flex;overflow-x:auto;gap:8px;scrollbar-width:none;padding-bottom:2px}.bg-gal-th::-webkit-scrollbar{display:none}.bg-gal-th button{flex:0 0 56px}.bg-gal-note{display:none}.bg-gal-ph{gap:10px}.bg-gal-ph b{font-size:30px}.bg-gal-ph svg{width:22%}.bg-gal-nav{width:38px;height:38px}.bg-gal-cap{bottom:10px;left:10px;right:10px}}'
  ].join('');
  var st4 = document.createElement('style'); st4.id = 'bg-theme-css4'; st4.textContent = css4;
  (document.head || document.documentElement).appendChild(st4);

  var MERCHANT = '3343706a-8edb-4c74-a651-8671f39feb90';
  var KAPLAMA_URL = '/betaguard-kaplama';
  function ikData() { return window.__IKAS_DATA__ || null; }
  function prodData() { var d = ikData(); return d && d.pageType === 'PRODUCT' ? d.pageSpecificData : null; }
  function imgUrl(id, size) { return '/images/' + MERCHANT + '/' + id + '/image_' + (size || 1080) + '.webp'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function initials(s) { var w = s.trim().split(/\s+/); return (w.length > 1 ? w.map(function (x) { return x[0]; }).join('') : w[0].slice(0, 2)).slice(0, 2).toUpperCase(); }
  function leafText(t, root) {
    var all = (root || document.getElementById('app') || document).querySelectorAll('div,span,p');
    for (var i = 0; i < all.length; i++) if (!all[i].children.length && txt(all[i]) === t) return all[i];
    return null;
  }

  // the main product's "Desen" label (other copies sit off-screen in sliders / quick views)
  function findDesen() {
    var all = document.querySelectorAll('#app div,#app span'), cw = document.documentElement.clientWidth, first = null;
    for (var i = 0; i < all.length; i++) {
      var e = all[i]; if (e.children.length || txt(e) !== 'Desen' || (window.bgInFx && window.bgInFx(e))) continue;
      var r = e.getBoundingClientRect(); if (!first) first = e;
      if (r.right > 0 && r.left < cw) return e;
    }
    return null;
  }
  // ---- series model built from the "Desen" variant type ----
  function buildSeries(p) {
    var vt = null;
    for (var i = 0; i < (p.variantTypes || []).length; i++) { var t = p.variantTypes[i].variantType; if (t && /desen/i.test(t.name)) { vt = t; break; } }
    if (!vt) return null;
    var byVal = {};
    (p.variants || []).forEach(function (v) {
      (v.variantValues || []).forEach(function (vv) {
        if (vv.variantTypeId === vt.id) byVal[vv.id] = (v.images || []).slice().sort(function (a, b) { return (a.order || 0) - (b.order || 0); }).map(function (im) { return im.imageId; }).filter(Boolean);
      });
    });
    var order = [], map = {};
    vt.values.forEach(function (val) {
      var words = val.name.trim().split(/\s+/);
      var sName = words.length > 1 ? words.slice(0, -1).join(' ') : words[0];
      if (!map[sName]) { map[sName] = { name: sName, colors: [] }; order.push(sName); }
      map[sName].colors.push({ id: val.id, name: val.name, imgs: byVal[val.id] || [] });
    });
    /* seri sirasi (Bedirhan'in katalog sirasi); listede olmayan seri sona, kendi sirasiyla */
    var RANK = ['royal', 'carbon', 'lego', 'line', 'tactical', 'mono', 'topografik', 'nexus', 'hexagonal'];
    var rk = function (n) { var i = RANK.indexOf(n.toLowerCase()); return i < 0 ? 99 : i; };
    order = order.map(function (k, i) { return [k, i]; }).sort(function (a, b) { return (rk(a[0]) - rk(b[0])) || (a[1] - b[1]); }).map(function (x) { return x[0]; });
    return { vt: vt, list: order.map(function (k) { return map[k]; }) };
  }

  var PP = { series: null, color: 0, img: 0, picked: false };
  function curSel(p, S) {
    var sv = (p.selectedVariantValues || [])[0];
    if (!sv) return null;
    for (var i = 0; i < S.list.length; i++) for (var j = 0; j < S.list[i].colors.length; j++) if (S.list[i].colors[j].id === sv.id) return [i, j];
    return null;
  }
  var lastDev = null;
  function clickNative(name, block) {
    var root = document.querySelector('[data-bg-spacer="pp"]');
    var el = leafText(name, root || block); if (!el) return;
    // the theme resets option state on variant change: remember the chosen device options and re-apply them
    var snap = [], ss = document.querySelectorAll('#app select');
    for (var i = 0; i < ss.length; i++) if (ss[i].value) snap.push(ss[i].value);
    el.click();
    if (snap.length) setTimeout(function () { applyIds(snap); }, 700);
  }
  function applyIds(ids, done) {
    var k = 0, tries = 0;
    (function next() {
      if (k >= ids.length) { if (done) done(true); return; }
      if (setSel(ids[k])) { k++; tries = 0; setTimeout(next, 250); }
      else if (++tries < 20) setTimeout(next, 150);
      else if (done) done(false);
    })();
  }
  function cardImg(c) { return c.imgs[0] ? '<img src="' + imgUrl(c.imgs[0], 360) + '" alt="" loading="lazy">' : '<div class="bg-pp-ph">' + esc(initials(c.name)) + '</div>'; }

  function galleryItems(S) {
    /* tek adim: tum desenler tek listede; secili desenin gercek cekimleri hemen arkasina eklenir */
    var out = [];
    S.list.forEach(function (s, si) {
      s.colors.forEach(function (c, ci) {
        out.push({ id: c.imgs[0], name: c.name, sub: s.name + ' serisi', cap: c.name, si: si, ci: ci });
        if (PP.series === si && PP.color === ci) c.imgs.slice(1).forEach(function (id) { out.push({ id: id, cap: c.name + ' · gerçek çekim', si: si, ci: ci, ex: 1 }); });
      });
    });
    return out;
  }
  function colorParts(s, c) {
    var n = c.name.trim(), rest = n.toLowerCase().indexOf(s.name.toLowerCase()) === 0 ? n.slice(s.name.length).trim() : '';
    return [s.name, rest];
  }

  function renderPP(box, S, block) {
    var tot = 0; S.list.forEach(function (s) { tot += s.colors.length; });
    var cur = PP.series !== null ? S.list[PP.series].colors[PP.color] : null;
    var cards = '';
    S.list.forEach(function (s, si) {
      s.colors.forEach(function (c, ci) {
        var on = PP.series === si && PP.color === ci, pt = colorParts(s, c);
        cards += '<button type="button" class="bg-pp-card bg-pp-one' + (on ? ' on' : '') + '" data-c="' + si + '-' + ci + '" aria-label="' + esc(c.name) + '" aria-pressed="' + on + '" title="' + esc(c.name) + '">' + cardImg(c) + '<b>' + esc(pt[0]) + '</b><small>' + (pt[1] ? esc(pt[1]) : '&nbsp;') + '</small></button>';
      });
    });
    var h = '<div><div class="bg-pp-h"><span>1. Desen' + (cur ? ': <i class="bg-pp-sel">' + esc(cur.name) + '</i>' : '') + '</span><em>' + (cur ? esc(cur.name) : tot + ' desen') + '</em></div><div class="bg-pp-grid bg-pp-grid1">' + cards + '</div></div>';
    if (PP.series === null) h += '<div class="bg-pp-need">Desenini seç, sonra cihazını.</div>';
    box.innerHTML = h;
    box.onclick = function (e) {
      var b = e.target.closest('button[data-c]'); if (!b) return;
      var k = b.dataset.c.split('-'); selectFlat(+k[0], +k[1], S, block);
    };
    /* masaustunde uzerine gelince buyuk gorselde onizle */
    box.onmouseover = function (e) {
      if (!window.matchMedia || !matchMedia('(hover:hover)').matches) return;
      var b = e.target.closest('button[data-c]'), im = document.querySelector('.bg-gal-main > img'); if (!b || !im) return;
      var k = b.dataset.c.split('-'), c = S.list[+k[0]].colors[+k[1]]; if (!c || !c.imgs[0]) return;
      if (!im.hasAttribute('data-bg-orig')) im.setAttribute('data-bg-orig', im.getAttribute('src'));
      im.setAttribute('src', imgUrl(c.imgs[0], 1080));
    };
    box.onmouseout = function (e) {
      var b = e.target.closest('button[data-c]'); if (!b || (e.relatedTarget && b.contains(e.relatedTarget))) return;
      var im = document.querySelector('.bg-gal-main > img'); if (im && im.hasAttribute('data-bg-orig')) { im.setAttribute('src', im.getAttribute('data-bg-orig')); im.removeAttribute('data-bg-orig'); }
    };
  }
  function selectFlat(si, ci, S, block) {
    PP.series = si; PP.color = ci; PP.picked = true;
    var items = galleryItems(S);
    for (var k = 0; k < items.length; k++) if (items[k].si === si && items[k].ci === ci && !items[k].ex) { PP.img = k; break; }
    clickNative(S.list[si].colors[ci].name, block); refreshPP();
  }
  function selectSeries(i, S, block) { selectFlat(i, 0, S, block); }
  function selectColor(ci, S, block) { if (PP.series !== null) selectFlat(PP.series, ci, S, block); }

  var CHEV_L = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5 L8 12 L15 19"/></svg>', CHEV_R = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5 L16 12 L9 19"/></svg>';
  var SHIELD = '<svg viewBox="0 0 30 34" aria-hidden="true"><path d="M15 2 L27 6 V17 C27 24 21.5 29.5 15 32 C8.5 29.5 3 24 3 17 V6 Z"/><path d="M11 10 H17 C19.5 10 20.5 11.5 20.5 13 C20.5 14.6 19.4 15.8 17.6 16 C19.8 16.2 21 17.6 21 19.4 C21 21.4 19.6 23 17 23 H11 Z"/></svg>';
  function renderGal(g, S, block) {
    var items = galleryItems(S);
    if (!items.length) { g.innerHTML = ''; return false; }
    if (PP.syncImg) { PP.syncImg = false; for (var k0 = 0; k0 < items.length; k0++) if (items[k0].si === PP.series && items[k0].ci === PP.color && !items[k0].ex) { PP.img = k0; break; } }
    if (PP.img >= items.length) PP.img = 0;
    var cur = items[PP.img];
    var h = '<div class="bg-gal-main">' + (cur.id ? '<img src="' + imgUrl(cur.id, 1080) + '" alt="' + esc(cur.cap) + '" fetchpriority="high" decoding="async">' : '<div class="bg-gal-ph" role="img" aria-label="' + esc(cur.cap) + '">' + SHIELD + '<b>' + esc(cur.name) + '</b><small>' + esc(cur.sub) + '</small></div>');
    h += '<div class="bg-gal-cap"><span>' + esc(cur.cap) + '</span></div>';
    h += '<div class="bg-gal-bot">' + (PP.series === null || cur.si !== PP.series || cur.ci !== PP.color ? '<button type="button" class="bg-gal-pick" data-pick="' + PP.img + '">Bu deseni seç</button>' : '') +
      (items.length > 1 ? '<div class="bg-gal-ctl"><button type="button" data-n="-1" aria-label="Önceki görsel">' + CHEV_L + '</button><span>' + (PP.img + 1) + ' / ' + items.length + '</span><button type="button" data-n="1" aria-label="Sonraki görsel">' + CHEV_R + '</button></div>' : '') + '</div></div>';
    var thk = []; items.forEach(function (it, k) { if (PP.series !== null && it.si === PP.series && it.ci === PP.color) thk.push(k); });
    if (thk.length > 1) h += '<div class="bg-gal-th">' + thk.map(function (k) { var it = items[k]; return '<button type="button" class="' + (k === PP.img ? 'on' : '') + '" data-k="' + k + '" aria-label="' + esc(it.cap) + '">' + (it.id ? '<img src="' + imgUrl(it.id, 180) + '" alt="" loading="lazy">' : '<span class="bg-th-ph">' + esc(initials(it.name)) + '</span>') + '</button>'; }).join('') + '</div>';
    h += '<p class="bg-gal-note">' + (PP.series === null ? 'Oklarla tüm desenlerde gezebilirsin; beğendiğinde "Bu deseni seç".' : 'Görseller arasında gezinince seçili desen de değişir.') + (items.some(function (x) { return !x.id; }) ? ' Görseli olmayan desenler için temsili kart gösteriliyor.' : '') + '</p>' + TRUST_HTML;
    g.innerHTML = h;
    g.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.pick !== undefined) { var pk = items[+b.dataset.pick]; if (pk) selectFlat(pk.si, pk.ci, S, block); return; }
      var n = b.dataset.n !== undefined ? PP.img + (+b.dataset.n) : (b.dataset.k !== undefined ? +b.dataset.k : null);
      if (n === null) return;
      n = (n + items.length) % items.length; PP.img = n;
      var it = items[n];
      if (PP.series !== null && it.si !== undefined && (it.si !== PP.series || it.ci !== PP.color)) { PP.series = it.si; PP.color = it.ci; PP.picked = true; clickNative(S.list[it.si].colors[it.ci].name, block); var it2 = galleryItems(S); for (var q = 0; q < it2.length; q++) if (it2[q].si === it.si && it2[q].ci === it.ci && !it2[q].ex) { PP.img = q; break; } }
      refreshPP();
    };
    // swipe on touch screens
    var sx = null;
    g.ontouchstart = function (e) { sx = e.touches[0].clientX; };
    g.ontouchend = function (e) {
      if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 40) { var bt = g.querySelector('.bg-gal-ctl button[data-n="' + (dx < 0 ? 1 : -1) + '"]'); if (bt) bt.click(); }
    };
    return true;
  }

  function nativeGalleryRoot(block) {
    var imgs = document.querySelectorAll('#app img'), best = null, bw = 0;
    for (var i = 0; i < imgs.length; i++) {
      var im = imgs[i]; if (im.closest('header,footer,.bg-gal,.bg-pp,[data-bg-home]')) continue;
      var w = im.getBoundingClientRect().width; if (w > bw && im.currentSrc.indexOf('/images/' + MERCHANT) >= 0) { bw = w; best = im; }
    }
    if (!best || bw < 200) return null;
    var a = best; while (a && !a.contains(block)) a = a.parentElement;
    if (!a) return null;
    var g = best; while (g.parentElement && g.parentElement !== a) g = g.parentElement;
    return g;
  }

  // ---- device option index from the product option set ----
  function devIndex(p) {
    var os = p.productOptionSet; if (!os || !os.options) return null;
    var type = null, brands = [], models = [];
    os.options.forEach(function (o) {
      if (/tür/i.test(o.name)) type = o; else if (/marka/i.test(o.name)) brands.push(o); else if (/model/i.test(o.name)) models.push(o);
    });
    if (!type) return null;
    var vals = function (o) { return (o.selectSettings && o.selectSettings.values) || (o.values) || []; };
    var tName = {}; vals(type).forEach(function (v) { tName[v.id] = v.value; });
    var bInfo = {};
    brands.forEach(function (b) { var t = (b.requiredOptionValueIds || [])[0]; vals(b).forEach(function (v) { bInfo[v.id] = { brand: v.value, type: tName[t] || '', typeId: t }; }); });
    var out = [];
    models.forEach(function (m) {
      var bid = (m.requiredOptionValueIds || [])[0], bi = bInfo[bid]; if (!bi) return;
      vals(m).forEach(function (v) { out.push({ type: bi.type, typeId: bi.typeId, brand: bi.brand, brandId: bid, model: v.value, modelId: v.id, key: norm(bi.brand + ' ' + v.value) }); });
    });
    return out;
  }
  function setSel(valueId) {
    var ss = document.querySelectorAll('#app select');
    for (var i = 0; i < ss.length; i++) {
      var s = ss[i];
      for (var j = 0; j < s.options.length; j++) if (s.options[j].value === valueId) {
        var setter = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set;
        setter.call(s, valueId);
        s.dispatchEvent(new Event('input', { bubbles: true }));
        s.dispatchEvent(new Event('change', { bubbles: true }));
        return true;
      }
    }
    return false;
  }
  function applyDevice(e, done) { applyIds([e.typeId, e.brandId, e.modelId], done); }
  function findDevice(idx, q) {
    var n = norm(q); if (!n) return null;
    for (var i = 0; i < idx.length; i++) if (idx[i].key === n) return idx[i];
    for (i = 0; i < idx.length; i++) if (idx[i].key.indexOf(n) >= 0 || n.indexOf(idx[i].key) >= 0) return idx[i];
    return null;
  }
  function devHTML() {
    return '<label for="bg-dq">Cihazını ara</label><input id="bg-dq" type="text" autocomplete="off" placeholder="Model yaz: a7 iv, r6, mini 4 pro…"><div class="bg-sugg"></div><div class="bg-chip-wrap"></div>';
  }
  function wireDev(box, idx) {
    var q = box.querySelector('#bg-dq'), sg = box.querySelector('.bg-sugg'), chipW = box.querySelector('.bg-chip-wrap');
    function chip(e, from) {
      chipW.innerHTML = '<div class="bg-chip"><span>' + (from ? 'Ana sayfada seçtiğin cihaz: ' : 'Seçili cihaz: ') + '<strong>' + esc(e.brand + ' ' + e.model) + '</strong></span><button type="button">Değiştir</button></div>';
      chipW.querySelector('button').onclick = function () { chipW.innerHTML = ''; lastDev = null; q.value = ''; q.focus(); };
    }
    function pick(e, from) { q.value = ''; sg.style.display = 'none'; lastDev = e; applyDevice(e, function (ok) { if (ok) chip(e, from); }); }
    q.addEventListener('input', function () {
      var v = norm(q.value); if (v.length < 2) { sg.style.display = 'none'; return; }
      var out = smartFind(idx, q.value, function (m) { return m.brand + ' ' + m.model; }, 8);
      if (!out.length) { sg.innerHTML = '<div style="cursor:default">Bulamadık. <a href="' + WA + '" target="_blank" rel="noopener" style="color:#E2C285">WhatsApp\'tan yaz</a></div>'; sg.style.display = 'block'; sg._list = []; return; }
      sg.innerHTML = out.map(function (m, i) { return '<div data-i="' + i + '"><b>' + esc(m.brand) + '</b> ' + esc(m.model) + ' <span style="color:#A3A09A">· ' + esc(m.type) + '</span></div>'; }).join('');
      sg.style.display = 'block'; sg._list = out;
    });
    sg.addEventListener('mousedown', function (e) { var d = e.target.closest('div[data-i]'); if (!d) return; e.preventDefault(); pick(sg._list[+d.dataset.i], false); });
    q.addEventListener('blur', function () { setTimeout(function () { sg.style.display = 'none'; }, 150); });
    q.addEventListener('keydown', function (e) { if (e.key === 'Enter' && sg._list && sg._list.length) { e.preventDefault(); pick(sg._list[0], false); } });
    var param = new URLSearchParams(location.search).get('cihaz');
    if (param && !box.dataset.pre) { box.dataset.pre = '1'; var e = findDevice(idx, param.replace('|', ' ')); if (e) pick(e, true); }
    var tur = new URLSearchParams(location.search).get('tur');
    if (tur && !param && !box.dataset.pre) { box.dataset.pre = '1'; for (var ti = 0; ti < idx.length; ti++) if (norm(idx[ti].type) === norm(tur)) { applyIds([idx[ti].typeId]); break; } }
  }

  function cartWrap() {
    var c = leafText('Sepete Ekle') || leafText('Tükendi'); if (!c) return null;
    var w = c; for (var i = 0; i < 3 && w.parentElement; i++) w = w.parentElement;
    return w;
  }
  // Panels live in <body> (outside the theme's renderer) and are laid over invisible spacers.
  var spacerCss = document.createElement('style'); spacerCss.id = 'bg-theme-spacers';
  (document.head || document.documentElement).appendChild(spacerCss);
  var spacerH = {};
  function setSpacer(name, h) {
    if (spacerH[name] === h) return; spacerH[name] = h;
    var out = '';
    for (var k in spacerH) if (spacerH[k] != null) out += '[data-bg-spacer="' + k + '"]{visibility:hidden!important;height:' + spacerH[k] + 'px!important;min-height:0!important;overflow:hidden!important;align-self:stretch!important}';
    spacerCss.textContent = out;
  }
  function place(host, anchor) {
    var r = anchor.getBoundingClientRect();
    var l = Math.round(r.left + window.scrollX) + 'px', t = Math.round(r.top + window.scrollY) + 'px', w = Math.round(r.width) + 'px';
    if (host.style.left !== l) host.style.left = l;
    if (host.style.top !== t) host.style.top = t;
    if (host.style.width !== w) host.style.width = w;
  }
  var ppState = null;
  function refreshPP() {
    if (!ppState) return;
    renderPP(ppState.box, ppState.S, ppState.block);
    if (ppState.gal) { if (!renderGal(ppState.gal, ppState.S, ppState.block)) { ppState.gal.style.display = 'none'; setSpacer('gal', null); } else ppState.gal.style.display = ''; }
    syncPP();
  }
  function syncPP() {
    if (!ppState) return;
    var lab = findDesen(); if (lab) ppState.block = lab.parentElement;
    var b = ppState.block;
    if (b && document.body.contains(b)) {
      if (b.getAttribute('data-bg-spacer') !== 'pp') b.setAttribute('data-bg-spacer', 'pp');
      ppState.box.style.display = '';
      setSpacer('pp', ppState.box.offsetHeight + 4);
      place(ppState.box, b);
    } else ppState.box.style.display = 'none';
    layoutPP(b);
    var cw = cartWrap(); if (cw && cw.classList.contains('bg-pp-lock') !== (PP.series === null)) cw.classList.toggle('bg-pp-lock', PP.series === null);
  }
  window.bgInFx = function(el){ for (var x = el; x && x !== document.body; x = x.parentElement) { if (getComputedStyle(x).position === 'fixed') return true; } return false; };
  function tag(el, attr) { if (el && !el.hasAttribute(attr) && !window.bgInFx(el)) el.setAttribute(attr, '1'); }
  var layCss = document.createElement('style'); layCss.id = 'bg-theme-layout';
  (document.head || document.documentElement).appendChild(layCss);
  function layoutPP(b) {
    if (!b || !ppState.gal || (window.bgInFx && window.bgInFx(b))) return;
    var info = b; while (info.parentElement && getComputedStyle(info.parentElement).display !== 'grid') info = info.parentElement;
    var grid = info.parentElement; if (!grid || grid === document.body) return;
    tag(info, 'data-bg-pinfo'); tag(grid, 'data-bg-pgrid'); tag(grid.parentElement, 'data-bg-pwrap');
    // title / price / cart styling hooks
    var p = prodData(), all = info.querySelectorAll('div,span,h1,h2');
    for (var i = 0; i < all.length; i++) {
      var e = all[i]; if (e.children.length) continue; var tx = txt(e);
      if (p && tx === p.name && !e.closest('[data-bg-spacer]')) tag(e, 'data-bg-ptitle');
      else if (/^(₺\s?[\d.,]+|[\d.,]+\s?₺)$/.test(tx) && !info.querySelector('[data-bg-pprice]') && !e.closest('.pcz')) tag(e, 'data-bg-pprice');
    }
    var c = leafText('Sepete Ekle', info) || leafText('Tükendi', info); if (c && c.parentElement) tag(c.parentElement, 'data-bg-pcart');
    var lab = document.querySelector('.bg-dev label'); if (lab) { var n = '2. Cihazın'; if (lab.textContent !== n) lab.textContent = n; }
    var wide = window.innerWidth >= 900, gr = grid.getBoundingClientRect();
    var gw = wide ? Math.round((gr.width - 48) * 1.08 / 2.08) : Math.round(gr.width);
    var g = ppState.gal; if (g.style.width !== gw + 'px') g.style.width = gw + 'px';
    var l = Math.round(gr.left + window.scrollX) + 'px', t = Math.round(gr.top + window.scrollY) + 'px';
    if (g.style.left !== l) g.style.left = l; if (g.style.top !== t) g.style.top = t;
    var gh = g.offsetHeight, css = wide ? '[data-bg-pgrid]{min-height:' + gh + 'px!important}' : '[data-bg-pgrid]{padding-top:' + (gh + 20) + 'px!important}';
    if (layCss.textContent !== css) layCss.textContent = css;
  }
  function addProductPage() {
    var p = prodData();
    if (ppState && (!p || ppState.pid !== p.id)) { ppState.box.remove(); if (ppState.gal) ppState.gal.remove(); ppState = null; spacerH = {}; spacerCss.textContent = ''; layCss.textContent = ''; }
    if (!p) return;
    if (ppState && ppState.pid === p.id) { syncPP(); addDev(p); return; }
    var lab = findDesen(); if (!lab) return;
    var S = buildSeries(p); if (!S || !S.list.length) return;
    PP = { series: null, color: 0, img: 0, picked: false };
    if (/[?&](desen|variant|v[a-z]*id)=/i.test(location.search) || (window.__bgIsDev && window.__bgIsDev())) { var cs = curSel(p, S); if (cs) { PP.series = cs[0]; PP.color = cs[1]; PP.syncImg = true; } }
    var box = document.createElement('div'); box.className = 'bg-pp bg-float'; box.setAttribute('data-bg-pp', '1');
    document.body.appendChild(box);
    var gal = document.createElement('div'); gal.className = 'bg-gal bg-float'; document.body.appendChild(gal);
    ppState = { pid: p.id, S: S, block: lab.parentElement, box: box, gal: gal };
    refreshPP(); addDev(p);
  }
  function addDev(p) {
    if (document.querySelector('.bg-dev')) return;
    var idx = devIndex(p), sel = document.querySelector('#app select');
    if (!idx || !idx.length || !sel) return;
    var pcz = sel.closest('.pcz') || sel.parentElement;
    var dv = document.createElement('div'); dv.className = 'bg-dev'; dv.innerHTML = devHTML();
    pcz.parentNode.insertBefore(dv, pcz);
    wireDev(dv, idx);
  }
  setInterval(function () { if (ppState) syncPP(); }, 400);
  window.addEventListener('resize', function () { if (ppState) syncPP(); });

  /* ---------- v7: "Neden Betaguard" redesign ---------- */
  var st7 = document.createElement('style'); st7.id = 'bg-theme-css7'; st7.textContent = "[data-bg=\"feat\"]{background:radial-gradient(70% 120% at 0% 0%,rgba(201,164,92,.10),transparent 60%),#0E0E0F!important;border-top:1px solid #1F1E23;border-bottom:1px solid #1F1E23}[data-bg=\"feat\"] .bg-sec{display:grid!important;grid-template-columns:minmax(0,.85fr) minmax(0,1.4fr);column-gap:56px;row-gap:0;align-items:start;padding-top:72px!important;padding-bottom:72px!important}[data-bg=\"feat\"] .bg-eyebrow{grid-column:1;grid-row:1;align-self:end}[data-bg=\"feat\"] h2{grid-column:1;grid-row:2;font-size:44px!important;line-height:1.05!important;margin:10px 0 0!important;font-style:italic;font-weight:900!important}[data-bg=\"feat\"] h2::after{content:\"Kamera, lens, drone ve gimbalın için cihazına özel üretilmiş kaplamalar. Korur, tarzını yansıtır, istediğinde iz bırakmadan çıkar.\";display:block;margin-top:18px;font:400 16px/1.65 Manrope,sans-serif;font-style:normal;color:#B9B5AD;max-width:400px}[data-bg=\"feat\"] .bg-grid{grid-column:2;grid-row:1 / span 3;display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:16px!important;margin:0!important}[data-bg=\"feat\"] .bg-feat{background:linear-gradient(180deg,#19191C,#131315)!important;border:1px solid #26252A;border-radius:18px;padding:26px 24px 24px!important;display:flex;flex-direction:column;gap:10px;transition:transform .2s ease,border-color .2s ease}[data-bg=\"feat\"] .bg-feat:hover{transform:translateY(-3px);border-color:rgba(201,164,92,.55)}[data-bg=\"feat\"] .bg-feat svg{width:48px!important;height:48px!important;padding:11px;box-sizing:border-box;border-radius:14px;background:rgba(201,164,92,.12);border:1px solid rgba(201,164,92,.28);margin-bottom:6px}[data-bg=\"feat\"] .bg-feat h3{margin:0!important;font:800 19px/1.25 Archivo,sans-serif!important;color:#F2F0EB}[data-bg=\"feat\"] .bg-feat p{margin:0!important;font:400 14.5px/1.6 Manrope,sans-serif!important;color:#A9A59D}[data-bg=\"steps\"] h2{margin-bottom:24px!important}@media (max-width:900px){[data-bg=\"feat\"] .bg-sec{grid-template-columns:1fr;padding-top:48px!important;padding-bottom:48px!important}[data-bg=\"feat\"] .bg-grid{grid-column:1;grid-row:3;margin-top:28px!important}[data-bg=\"feat\"] h2{font-size:34px!important}}@media (max-width:520px){[data-bg=\"feat\"] .bg-grid{grid-template-columns:1fr!important;gap:12px!important}[data-bg=\"feat\"] .bg-feat{display:grid!important;grid-template-columns:48px minmax(0,1fr);column-gap:14px;row-gap:4px;padding:18px 18px!important;align-items:start}[data-bg=\"feat\"] .bg-feat svg{grid-row:1 / span 2;margin:0!important}[data-bg=\"feat\"] .bg-feat h3{font-size:17px!important;align-self:center}[data-bg=\"feat\"] .bg-feat p{font-size:14px!important}}";
  (document.head || document.documentElement).appendChild(st7);

  /* ---------- v6: hide home "Seriler" slider, point menu/category links to the product page ---------- */
  var NAVMAP = { 'seriler': '', 'kamera': 'Kamera', 'lens': 'Lens', 'drone': 'Drone', 'gimbal': 'Gimbal', 'aksiyon-kamera': 'Aksiyon%20Kamera' };
  function fixHomeAndNav() {
    var as = document.querySelectorAll('a[href]');
    for (var i = 0; i < as.length; i++) {
      var a = as[i]; if (a.hasAttribute('data-bg-href')) continue;
      var m = (a.getAttribute('href') || '').match(/^(?:https?:\/\/[^\/]+)?\/(seriler)\/?$/);   /* kategoriler kendi ikas sayfasina gider */
      if (!m) continue;
      var to = '/#desenler';   /* Seriler: her zaman ana sayfadaki seri modulu */
      a.setAttribute('href', to); a.setAttribute('data-bg-href', to);
    }
    if (isHome()) {
      var all = document.querySelectorAll('#app .rich-text');
      for (var j = 0; j < all.length; j++) {
        var t = all[j]; if (t.closest('[data-bg-top],[data-bg-home],a,header')) continue;
        if (!/^(DESENİNİ SEÇ\s*)?Seriler$/.test(txt(t))) continue;
        var w = mainWrap(), sec = t; while (sec && sec.parentElement !== w) sec = sec.parentElement;
        // only the product-slider section (its title carries our eyebrow); never the header block
        if (sec && sec !== w.firstElementChild && sec.textContent.indexOf('DESENİNİ SEÇ') >= 0 && sec.textContent.indexOf('indirim') < 0 && !sec.classList.contains('bg-hide')) sec.classList.add('bg-hide');
      }
    }
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-bg-href]'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); e.stopPropagation();
    var to = a.getAttribute('data-bg-href');
    if (to === '/#desenler') {
      var sec = document.querySelector('[data-bg-desen]');
      if (sec && location.pathname === '/') { sec.scrollIntoView({ behavior: 'smooth', block: 'start' }); try { history.replaceState(null, '', '/#desenler'); } catch (x) {} return; }
    }
    location.href = to;
  }, true);

  /* ---------- v8: Instagram section (Behold JSON feed) in place of the old "Seriler" slider ---------- */
  /* Behold ucretsiz limiti reklam trafigiyle doluyordu: sabit 6 gorsel (img/insta), her biri profile gider */
  var IG_FEED = '';
  var IG_B = 'https://cdn.jsdelivr.net/gh/BedirhanAkyz/betaguard-onizleme@be80079143a83e31b983e978b49a9b548c00f653/img/insta/';
  var IG_STATIC = { posts: [
    ['1', 'Insta360, Sony, Canon ve DJI cihazlar Betaguard kaplamalı'],
    ['2', 'Sony Alpha ve Tamron lens Royal desen kaplama'],
    ['3', 'DJI Neo yeşil kamuflaj kaplama'],
    ['4', 'Sony kamera ve 24-70 GM II lens renkli kaplama'],
    ['5', 'DJI Mini mavi kamuflaj kaplama'],
    ['6', 'Fujifilm kamera ve 16-80 lens devre desen kaplama']
  ].map(function (x) { return { mediaUrl: IG_B + x[0] + '.webp', permalink: 'https://instagram.com/betaguard.tr', caption: '', altText: x[1] }; }) };
  var IG_USER = 'betaguard.tr', IG_URL = 'https://instagram.com/betaguard.tr';
  var css8 = [
    '[data-bg-insta]{width:min(1452px,calc(100% - 48px));margin:56px auto 56px;color:#F2F0EB;box-sizing:border-box}',
    '.bg-ig-h{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:16px;margin-bottom:22px}',
    '[data-bg-insta] h2{margin:8px 0 0;font:italic 900 40px/1.05 Archivo,sans-serif;color:#F2F0EB}',
    '[data-bg-insta] p{margin:10px 0 0;font:400 15px/1.6 Manrope,sans-serif;color:#A9A59D;max-width:520px}',
    '.bg-ig-follow{display:inline-flex;align-items:center;gap:10px;background:#C9A45C;color:#141210!important;text-decoration:none!important;font:700 15px Manrope,sans-serif;padding:14px 22px;border-radius:999px;white-space:nowrap}',
    '.bg-ig-follow svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.9}',
    '.bg-ig-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px}',
    '.bg-ig-t{position:relative;display:block;aspect-ratio:1/1;border-radius:14px;overflow:hidden;background:#18181A;border:1px solid #26252A}',
    '.bg-ig-t img{width:100%;height:100%;object-fit:cover;display:block;border-radius:0!important;transition:transform .35s ease}',
    '.bg-ig-t:hover img{transform:scale(1.05)}',
    '.bg-ig-t .bg-ig-ov{position:absolute;inset:0;display:flex;align-items:flex-end;padding:12px;background:linear-gradient(transparent 40%,rgba(10,10,11,.85));opacity:0;transition:opacity .25s;font:500 12.5px/1.45 Manrope,sans-serif;color:#F2F0EB}',
    '.bg-ig-t:hover .bg-ig-ov{opacity:1}',
    '.bg-ig-ov span{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}',
    '.bg-ig-badge{position:absolute;top:9px;right:9px;width:26px;height:26px;border-radius:8px;background:rgba(10,10,11,.6);display:flex;align-items:center;justify-content:center}',
    '.bg-ig-badge svg{width:15px;height:15px;fill:#F2F0EB}',
    '.bg-ig-empty{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;background:radial-gradient(90% 140% at 100% 0%,rgba(201,164,92,.12),transparent 60%),#141416;border:1px solid #26252A;border-radius:20px;padding:28px 30px}',
    '@media (max-width:900px){.bg-ig-grid{grid-template-columns:repeat(3,minmax(0,1fr))}[data-bg-insta] h2{font-size:32px}}',
    '@media (max-width:640px){[data-bg-insta]{width:calc(100% - 24px);margin-top:40px}.bg-ig-grid{gap:6px}.bg-ig-t{border-radius:10px}.bg-ig-ov{display:none!important}.bg-ig-follow{padding:12px 18px}}'
  ].join('');
  var st8 = document.createElement('style'); st8.id = 'bg-theme-css8'; st8.textContent = css8;
  (document.head || document.documentElement).appendChild(st8);
  var IG_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"/></svg>';
  var IG_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5 L19 12 L8 19 Z"/></svg>';
  var IG_STACK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3 H19 A2 2 0 0 1 21 5 V17 H19 V5 H7 Z"/><rect x="3" y="7" width="14" height="14" rx="2"/></svg>';
  function igHead() {
    return '<div><h2>@' + IG_USER + '</h2><p>Yeni seriler ve müşterilerimizin kaplanmış cihazları önce Instagram\'a düşüyor.</p></div>' +
      '<a class="bg-ig-follow" href="' + IG_URL + '" target="_blank" rel="noopener">' + IG_ICON + 'Takip et</a>';
  }
  function igRender(box, data) {
    var posts = (data && data.posts || []).slice(0, 6);
    if (!posts.length) { box.innerHTML = '<div class="bg-ig-empty">' + igHead() + '</div>'; return; }
    box.innerHTML = '<div class="bg-ig-h">' + igHead() + '</div><div class="bg-ig-grid">' + posts.map(function (p) {
      var sz = p.sizes || {}, src = (sz.medium && sz.medium.mediaUrl) || (sz.small && sz.small.mediaUrl) || p.thumbnailUrl || p.mediaUrl;
      var badge = p.mediaType === 'VIDEO' ? IG_PLAY : (p.mediaType === 'CAROUSEL_ALBUM' ? IG_STACK : '');
      var cap = (p.prunedCaption || p.caption || '').replace(/\s+/g, ' ').trim();
      return '<a class="bg-ig-t" href="' + esc(p.permalink || IG_URL) + '" target="_blank" rel="noopener" aria-label="Instagram gönderisi' + (cap ? ': ' + esc(cap.slice(0, 80)) : '') + '">' +
        '<img src="' + esc(src) + '" alt="' + esc(p.altText || cap.slice(0, 100) || 'Betaguard Instagram gönderisi') + '" loading="lazy" width="720" height="720">' +
        (badge ? '<span class="bg-ig-badge">' + badge + '</span>' : '') +
        (cap ? '<span class="bg-ig-ov"><span>' + esc(cap.slice(0, 140)) + '</span></span>' : '') + '</a>';
    }).join('') + '</div>';
  }
  var igData = IG_STATIC, igLoading = false;
  function igLoad(cb) {
    if (!IG_FEED) return cb(null);
    try { var c0 = JSON.parse(localStorage.getItem('bg_ig') || 'null'); if (c0 && c0.u === IG_FEED && Date.now() - c0.t < 6 * 3600e3) return cb(c0.d); } catch (e) { }
    if (igLoading) return; igLoading = true;
    fetch(IG_FEED).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      igLoading = false; if (d && d.posts) { try { localStorage.setItem('bg_ig', JSON.stringify({ u: IG_FEED, t: Date.now(), d: d })); } catch (e) { } }
      cb(d);
    }).catch(function () { igLoading = false; cb(null); });
  }
  function addInsta() {
    var ex = document.querySelector('[data-bg-insta]');
    if (!isHome()) { if (ex) ex.remove(); return; }
    var w = mainWrap(); if (!w) return;
    var anchor = null, kids = w.children;
    for (var i = 0; i < kids.length; i++) if (kids[i].classList.contains('bg-hide') && kids[i].textContent.indexOf('DESENİNİ SEÇ') >= 0) { anchor = kids[i]; break; }
    if (!anchor) return;
    if (ex) { if (!window.__bgSira && ex.previousElementSibling !== anchor) w.insertBefore(ex, anchor.nextSibling); return; }
    var box = document.createElement('section'); box.setAttribute('data-bg-insta', '1'); box.setAttribute('aria-label', 'Instagram');
    w.insertBefore(box, anchor.nextSibling);
    igRender(box, igData);
    igLoad(function (d) { if (d) { igData = d; var b = document.querySelector('[data-bg-insta]'); if (b) igRender(b, d); } });
  }

  /* ---------- v9: "Sahada Betaguard" two-row sliding image wall (after the how-to steps) ---------- */
  // Add image URLs here (square or 4:5). Empty = numbered placeholder boxes.
  var WALL = [];
  var WALL_N = 16;
  var css9 = [
    '[data-bg-wall]{padding:24px 0 64px;overflow:hidden;color:#F2F0EB}',
    '.bg-wall-h{max-width:1240px;margin:0 auto 26px;padding:0 24px;box-sizing:border-box}',
    '.bg-wall-h h2{margin:8px 0 0;font:italic 900 40px/1.05 Archivo,sans-serif;color:#F2F0EB}',
    '.bg-wall-h p{margin:10px 0 0;font:400 15px/1.6 Manrope,sans-serif;color:#A9A59D;max-width:560px}',
    '.bg-wall-row{position:relative;overflow:hidden;padding:6px 0}',
    '.bg-wall-row:before,.bg-wall-row:after{content:"";position:absolute;top:0;bottom:0;width:90px;z-index:2;pointer-events:none}',
    '.bg-wall-row:before{left:0;background:linear-gradient(90deg,#0E0E0F,rgba(14,14,15,0))}',
    '.bg-wall-row:after{right:0;background:linear-gradient(-90deg,#0E0E0F,rgba(14,14,15,0))}',
    '.bg-wall-track{display:flex;gap:14px;width:max-content;animation:bgwall 60s linear infinite}',
    '.bg-wall-row.rev .bg-wall-track{animation-direction:reverse;animation-duration:70s}',
    '[data-bg-wall]:hover .bg-wall-track{animation-play-state:paused}',
    '@keyframes bgwall{from{transform:translateX(0)}to{transform:translateX(calc(-50% - 7px))}}',
    '.bg-wall-t{flex:0 0 auto;width:230px;aspect-ratio:4/5;border-radius:16px;overflow:hidden;background:#18181A;border:1px solid #26252A;position:relative}',
    '.bg-wall-t img{width:100%;height:100%;object-fit:cover;display:block;border-radius:0!important;transition:transform .4s ease}',
    '.bg-wall-t:hover img{transform:scale(1.05)}',
    '.bg-wall-ph{width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:radial-gradient(100% 80% at 50% 30%,#222126,#141416 70%);border:1px dashed #3A383F;border-radius:16px;box-sizing:border-box;color:#6F6B65;font:700 13px Manrope,sans-serif;letter-spacing:.08em}',
    '.bg-wall-ph svg{width:34px;height:34px;fill:none;stroke:#4A4740;stroke-width:1.5}',
    '@media (max-width:640px){[data-bg-wall]{padding:8px 0 44px}.bg-wall-h{padding:0 16px}.bg-wall-h h2{font-size:30px}.bg-wall-t{width:150px;border-radius:12px}.bg-wall-track{gap:10px}.bg-wall-row:before,.bg-wall-row:after{width:36px}@keyframes bgwall{from{transform:translateX(0)}to{transform:translateX(calc(-50% - 5px))}}}',
    '@media (prefers-reduced-motion:reduce){.bg-wall-track{animation:none}.bg-wall-row{overflow-x:auto}}'
  ].join('');
  var st9 = document.createElement('style'); st9.id = 'bg-theme-css9'; st9.textContent = css9;
  (document.head || document.documentElement).appendChild(st9);
  var WALL_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="10.5" r="1.8"/><path d="M21 16 L15.5 11 L6 19"/></svg>';
  function wallTiles(list, label0) {
    return list.map(function (u, i) {
      return '<div class="bg-wall-t">' + (u ? '<img src="' + esc(u) + '" alt="Betaguard kaplamalı cihaz" loading="lazy">' : '<div class="bg-wall-ph" aria-hidden="true">' + WALL_ICON + 'GÖRSEL ' + (label0 + i + 1) + '</div>') + '</div>';
    }).join('');
  }
  function addWall() {
    var home = document.querySelector('[data-bg-home]');
    if (!home || document.querySelector('[data-bg-wall]')) return;
    var steps = home.querySelector('[data-bg="steps"]'); if (!steps) return;
    var all = [];
    for (var i = 0; i < Math.max(WALL.length, WALL.length ? 0 : WALL_N); i++) all.push(WALL[i] || '');
    if (WALL.length && WALL.length < 8) { var k = 0; while (all.length < 8) all.push(WALL[k++ % WALL.length]); }
    var half = Math.ceil(all.length / 2), a = all.slice(0, half), b = all.slice(half);
    var sec = document.createElement('section'); sec.setAttribute('data-bg-wall', '1'); sec.setAttribute('aria-label', 'Kaplanmış cihazlar');
    sec.innerHTML = '<div class="bg-wall-h"><span class="bg-eyebrow">SAHADA BETAGUARD</span><h2>Kaplanmış cihazlar</h2><p>Kamera, lens, drone ve gimballerde Betaguard desenleri gerçekte böyle duruyor.</p></div>' +
      '<div class="bg-wall-row"><div class="bg-wall-track">' + wallTiles(a, 0) + wallTiles(a, 0) + '</div></div>' +
      '<div class="bg-wall-row rev"><div class="bg-wall-track">' + wallTiles(b, half) + wallTiles(b, half) + '</div></div>';
    // duplicated halves are decorative copies for the loop
    var tr = sec.querySelectorAll('.bg-wall-track');
    for (var t = 0; t < tr.length; t++) { var kids = tr[t].children; for (var j = kids.length / 2; j < kids.length; j++) kids[j].setAttribute('aria-hidden', 'true'); }
    steps.parentNode.insertBefore(sec, steps.nextSibling);
  }

  // ---- v10: smart search, cart guard, desen grid, FAQ, footer, trust ----
  var HERO_URL = '/images/theme-images/7436e176-504b-4451-bf53-bba85766ce40/image_1080.webp';
  var LOGO_URL = '/images/theme-images/df5961f1-b887-4104-bb8d-23eb789540ee/image_360.webp';
  var css10 = [
    '.bg-need{margin-top:10px;padding:10px 12px;border-radius:10px;background:rgba(226,94,72,.12);border:1px solid rgba(226,94,72,.45);color:#F2C4BA;font:600 13px/1.45 Manrope,sans-serif}',
    '@keyframes bgShake{0%,100%{transform:none}20%{transform:translateX(-6px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(4px)}}',
    '.bg-shake{animation:bgShake .45s ease}',
    '[data-bg-ftxt]{color:#8E8A83!important}',
    '[data-bg-flogo]{width:150px!important;max-width:150px!important;height:auto!important;object-fit:contain!important}',
    'a[href="x"]{display:none!important}',
    '.bg-trust{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:18px}',
    '.bg-trust div{display:flex;align-items:center;gap:10px;padding:12px;border:1px solid #2A2A2E;border-radius:12px;background:#151517;font:600 13px/1.3 Manrope,sans-serif;color:#E9E6DF}',
    '.bg-trust svg{width:22px;height:22px;flex:none;fill:none;stroke:#C9A45C;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}',
    '.bg-deal{margin-top:10px;padding:14px 16px;border-radius:12px;background:linear-gradient(135deg,rgba(201,164,92,.18),rgba(201,164,92,.05));border:1px solid rgba(201,164,92,.4);font:400 13px/1.45 Manrope,sans-serif;color:#C9C5BD}',
    '.bg-deal b{display:block;color:#E2C285;font:800 15px/1.3 Manrope,sans-serif;margin-bottom:2px}',
    '[data-bg-desen]{width:min(1240px,100%);margin:0 auto;padding:56px 24px 24px;box-sizing:border-box;color:#F2F0EB}',
    '.bg-ds-h{display:flex;align-items:flex-end;justify-content:space-between;gap:20px;margin-bottom:22px}',
    '.bg-ds-h h2{margin:8px 0 0;font:italic 900 40px/1.05 Archivo,sans-serif;color:#F2F0EB}',
    '.bg-ds-h p{margin:10px 0 0;font:400 15px/1.6 Manrope,sans-serif;color:#A9A59D;max-width:520px}',
    '.bg-ds-all{flex:none;color:#E2C285!important;font:700 14px Manrope,sans-serif;text-decoration:none!important;border:1px solid rgba(201,164,92,.5);padding:11px 18px;border-radius:999px}',
    '.bg-ds-all:hover{background:rgba(201,164,92,.12)}',
    '.bg-ds-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px}',
    '.bg-ds-card{display:flex;flex-direction:column;gap:4px;padding:10px 10px 14px;border:1px solid #26262A;border-radius:16px;background:#141416;text-decoration:none!important;color:#F2F0EB!important;transition:transform .2s,border-color .2s}',
    '.bg-ds-card:hover{transform:translateY(-3px);border-color:rgba(201,164,92,.6)}',
    '.bg-ds-card img,.bg-ds-ph{width:100%;aspect-ratio:1;border-radius:10px;object-fit:cover;background:#EDEDED;margin-bottom:6px}',
    '.bg-ds-ph{display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 30% 20%,#2A2722,#121214)!important;font:italic 900 34px Archivo,sans-serif;color:#C9A45C}',
    '.bg-ds-card b{font:800 15px/1.2 Manrope,sans-serif}',
    '.bg-ds-card small{font:500 12px Manrope,sans-serif;color:#8E8A83}',
    '@media (max-width:700px){[data-bg-desen]{padding:40px 16px 16px}.bg-ds-h{flex-direction:column;align-items:flex-start}.bg-ds-h h2{font-size:30px}.bg-ds-grid{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:10px;margin:0 -16px;padding:0 16px 6px;scrollbar-width:none}.bg-ds-grid::-webkit-scrollbar{display:none}.bg-ds-card{flex:0 0 42%;scroll-snap-align:start}}',
    '[data-bg-faq]{padding:24px 0 64px;color:#F2F0EB}',
    '.bg-faq-in{max-width:1240px;margin:0 auto;padding:0 24px;box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.6fr);gap:48px}',
    '.bg-faq-h h2{margin:8px 0 0;font:italic 900 40px/1.05 Archivo,sans-serif;color:#F2F0EB}',
    '.bg-faq-h p{margin:12px 0 0;font:400 15px/1.6 Manrope,sans-serif;color:#A9A59D}',
    '.bg-faq-h a{color:#E2C285!important}',
    '.bg-faq-l details{border-bottom:1px solid #26262A}',
    '.bg-faq-l summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:20px 0;font:700 16px/1.35 Manrope,sans-serif;color:#F2F0EB}',
    '.bg-faq-l summary::-webkit-details-marker{display:none}',
    '.bg-faq-l summary::after{content:"+";flex:none;width:30px;height:30px;border-radius:50%;border:1px solid #3A3A3F;display:flex;align-items:center;justify-content:center;color:#C9A45C;font:400 20px/1 Manrope,sans-serif;transition:transform .2s}',
    '.bg-faq-l details[open] summary::after{transform:rotate(45deg);border-color:#C9A45C}',
    '.bg-faq-l details p{margin:0 0 20px;font:400 15px/1.65 Manrope,sans-serif;color:#B5B1A9;max-width:640px}',
    '@media (max-width:800px){.bg-faq-in{grid-template-columns:1fr;gap:12px;padding:0 16px}.bg-faq-h h2{font-size:30px}.bg-faq-l summary{font-size:15px}}'
  ].join('');
  var st10 = document.createElement('style'); st10.id = 'bg-theme-css10'; st10.textContent = css10;
  (document.head || document.documentElement).appendChild(st10);

  function tokN(s) {
    s = String(s).toLowerCase().replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ç/g, 'c');
    s = s.replace(/mark\s*/g, ' ').replace(/([a-z])(\d+)m(\d)(?![0-9])/g, '$1$2 $3').replace(/(\d)(iii|ii|iv|vi|v)(?![a-z])/g, '$1 $2');
    var R = { i: '1', ii: '2', iii: '3', iv: '4', v: '5', vi: '6' };
    return s.split(/[^a-z0-9]+/).filter(Boolean).map(function (t) { return R[t] || t; });
  }
  function smartFind(list, q, getText, max) {
    var qt = tokN(q); if (!qt.length) return [];
    var qj = qt.join(''), res = [];
    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      if (!it._st) { var tt = tokN(getText(it)); it._st = { t: tt, j: tt.join('') }; }
      var e = it._st, sc = 0, ok = true;
      for (var a = 0; a < qt.length; a++) {
        var q1 = qt[a], best = 0;
        for (var b = 0; b < e.t.length; b++) { if (e.t[b] === q1) { best = 3; break; } if (e.t[b].indexOf(q1) === 0) best = 2; }
        if (!best && q1.length >= 2 && e.j.indexOf(q1) >= 0) best = 1;
        if (!best) { ok = false; break; }
        sc += best;
      }
      if (!ok && qj.length >= 3 && e.j.indexOf(qj) >= 0) { ok = true; sc = 1; }
      if (ok) res.push([sc, e.j.length, it]);
    }
    res.sort(function (x, y) { return y[0] - x[0] || x[1] - y[1]; });
    return res.slice(0, max || 8).map(function (x) { return x[2]; });
  }

  function devMissing(root) {
    var ss = (root || document).querySelectorAll('select');
    for (var i = 0; i < ss.length; i++) if (ss[i].offsetParent && !ss[i].value) return true;
    return false;
  }
  document.addEventListener('click', function (e) {
    if (!prodData()) return;
    var b = e.target.closest && e.target.closest('button');
    if (!b || !/Sepete Ekle/.test(b.textContent)) return;
    var info = b.closest('[data-bg-pinfo]') || document.getElementById('app');
    if (!devMissing(info)) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var dev = document.querySelector('.bg-dev');
    if (!dev) {
      /* urun sayfasinda cihaz secici yok: eksik olan kumanda secimidir (v27) */
      var k = document.querySelector('.bg27k');
      if (!k) return;
      var w = k.querySelector('.bg27k-w');
      if (!w) { w = document.createElement('p'); w.className = 'bg27k-w'; w.setAttribute('role', 'alert'); k.appendChild(w); }
      w.textContent = 'Sepete eklemek için önce kumanda seçimini yap.';
      k.classList.remove('bg-shake'); void k.offsetWidth; k.classList.add('bg-shake');
      k.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    var m = dev.querySelector('.bg-need');
    if (!m) { m = document.createElement('div'); m.className = 'bg-need'; m.setAttribute('role', 'alert'); dev.appendChild(m); }
    m.textContent = 'Sepete eklemeden önce cihazını seç: modelini yaz ya da aşağıdan tür, marka ve modeli seç.';
    dev.classList.remove('bg-shake'); void dev.offsetWidth; dev.classList.add('bg-shake');
    dev.scrollIntoView({ behavior: 'smooth', block: 'center' });
    var q = dev.querySelector('#bg-dq'); if (q) setTimeout(function () { try { q.focus({ preventScroll: true }); } catch (x) {} }, 450);
  }, true);
  document.addEventListener('change', function () {
    var m = document.querySelector('.bg-dev .bg-need'); if (!m) return;
    setTimeout(function () { var info = document.querySelector('[data-bg-pinfo]') || document.getElementById('app'); if (!devMissing(info) && m.parentNode) m.parentNode.removeChild(m); }, 300);
  }, true);

  var TI = function (d) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>'; };
  var TRUST_HTML = '<div class="bg-trust">' +
    '<div>' + TI('<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"/><rect x="8" y="8" width="8" height="8" rx="1.5"/>') + 'Cihazına özel üretim</div>' +
    '<div>' + TI('<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/>') + '1-2 iş gününde kargoda</div>' +
    '<div>' + TI('<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>') + 'İz bırakmadan sökülür</div>' +
    '<div>' + TI('<path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-2-4-6-3-5 0M12 7c2-4 6-3 5 0"/>') + 'Uygulama seti hediye</div>' +
    '</div><div class="bg-deal"><b>' + YSD + (window.BG_YS ? ' · 27 Aralık\'a kadar' : '') + '</b>Kamera, lens ve droneunu aynı desenle birlikte kapla. 2.000 ₺ üzeri kargo ücretsiz.</div>';

  function fixFooter() {
    var ps = document.querySelectorAll('#app p');
    for (var i = 0; i < ps.length; i++) { var t = ps[i].textContent.trim(); if (/^©/.test(t) || /Siparişe özel (basılır|üretilir)/.test(t)) tag(ps[i], 'data-bg-ftxt'); }
    var lg = document.querySelectorAll('#app img[src*="536abe0a"],#app img[srcset*="536abe0a"]');
    for (i = 0; i < lg.length; i++) { lg[i].removeAttribute('srcset'); lg[i].removeAttribute('sizes'); lg[i].src = LOGO_URL; lg[i].alt = 'Betaguard'; tag(lg[i], 'data-bg-flogo'); }
  }

  var DESEN_KEY = 'bg-desen-v1', desenBusy = false;
  function slugTR(s) { return s.toLowerCase().replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function desenLoad(cb) {
    try { var c = JSON.parse(localStorage.getItem(DESEN_KEY) || 'null'); if (c && Date.now() - c.t < 6 * 3600e3 && c.list && c.list.length) return cb(c.list); } catch (e) {}
    fetch(KAPLAMA_URL, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var a = t.indexOf('id="__IKAS' + '_DATA__"'); if (a < 0) return cb(null);
      a = t.indexOf('{', a); var b = t.indexOf('<' + '/scr' + 'ipt>', a); b = t.lastIndexOf('}', b) + 1;
      var d = JSON.parse(t.slice(a, b)), S = d && d.pageSpecificData && buildSeries(d.pageSpecificData);
      if (!S || !S.list.length) return cb(null);
      var list = S.list.map(function (s) {
        var img = null; for (var k = 0; k < s.colors.length && !img; k++) img = s.colors[k].imgs[0] || null;
        return { n: s.name, c: s.colors.length, s: slugTR(s.colors[0].name), i: img };
      });
      try { localStorage.setItem(DESEN_KEY, JSON.stringify({ t: Date.now(), list: list })); } catch (e) {}
      cb(list);
    }).catch(function () { cb(null); });
  }
  function addDesenler() {
    if (desenBusy || document.querySelector('[data-bg-desen]') || !document.querySelector('[data-bg-insta]')) return;
    desenBusy = true;
    desenLoad(function (list) {
      desenBusy = false;
      var ins = document.querySelector('[data-bg-insta]');
      if (!list || !list.length || !ins || document.querySelector('[data-bg-desen]')) return;
      var sec = document.createElement('section'); sec.setAttribute('data-bg-desen', '1'); sec.setAttribute('aria-label', 'Desenler');
      sec.innerHTML = '<div class="bg-ds-h"><div><span class="bg-eyebrow">DESENLER</span><h2>' + list.length + ' seri, tek karakter</h2><p>Serini seç, cihazında nasıl duracağını gör. Her kaplama modeline göre üretilir.</p></div><a class="bg-ds-all" href="' + KAPLAMA_URL + '">Tümünü gör →</a></div>' +
        '<div class="bg-ds-grid">' + list.map(function (d) {
          return '<a class="bg-ds-card" href="' + KAPLAMA_URL + '?desen=' + encodeURIComponent(d.s) + '">' + (d.i ? '<img src="' + imgUrl(d.i, 360) + '" alt="' + esc(d.n) + ' deseni" loading="lazy">' : '<span class="bg-ds-ph" aria-hidden="true">' + esc(initials(d.n)) + '</span>') + '<b>' + esc(d.n) + '</b><small>' + (d.c > 1 ? d.c + ' renk' : 'tek renk') + '</small></a>';
        }).join('') + '</div>';
      ins.parentNode.insertBefore(sec, ins);
    });
  }

  var FAQ = [
    ['Kaplama cihazıma zarar verir mi, iz bırakır mı?', 'Hayır. Kaplama günlük çizik ve sürtünmelere karşı korur. Söktüğünde cihazda iz kalmaz.'],
    ['Kendim uygulayabilir miyim?', 'Evet. Paketten çıkan uygulama setiyle (spatula ve temizlik mendilleri) yukarıdaki 4 adımı izleyerek kendin uygulayabilirsin.'],
    ['Kaplama cihazıma tam oturur mu?', 'Her kaplama seçtiğin modelin ölçülerine göre siparişe özel üretilir. Düğmeler, portlar ve ekran alanları açık bırakılır.'],
    ['Plastik kısımlar da kaplanıyor mu?', 'Evet. Cihazın metal aksamı seçtiğin desenle, plastik aksamı dokulu siyah kaplamayla kaplanır.'],
    ['Siparişim ne zaman kargoya verilir?', 'Kaplamalar siparişe özel üretilir ve 1-2 iş gününde kargoya verilir. 2.000 ₺ üzeri siparişlerde kargo ücretsizdir.'],
    ['Cihazım listede yok, ne yapmalıyım?', 'WhatsApp’tan modelini yaz, üretebiliyorsak hemen söyleyelim.']
  ];
  function addFaq() {
    var home = document.querySelector('[data-bg-home]');
    if (!home || document.querySelector('[data-bg-faq]')) return;
    var after = home.querySelector('[data-bg-wall]') || home.querySelector('[data-bg="steps"]'); if (!after) return;
    var sec = document.createElement('section'); sec.setAttribute('data-bg-faq', '1'); sec.setAttribute('aria-label', 'Sık sorulan sorular');
    sec.innerHTML = '<div class="bg-faq-in"><div class="bg-faq-h"><h2>Sık sorulanlar</h2><p>Cevabını bulamadığın bir şey olursa <a href="' + WA + '" target="_blank" rel="noopener">WhatsApp\'tan yaz</a>.</p></div><div class="bg-faq-l">' +
      FAQ.map(function (f, i) { return '<details' + (i === 0 ? ' open' : '') + '><summary>' + esc(f[0]) + '</summary><p>' + esc(f[1]) + '</p></details>'; }).join('') + '</div></div>';
    after.parentNode.insertBefore(sec, after.nextSibling);
    if (!document.getElementById('bg-faq-ld')) {
      var ld = document.createElement('script'); ld.type = 'application/ld+json'; ld.id = 'bg-faq-ld';
      ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(function (f) { return { '@type': 'Question', name: f[0], acceptedAnswer: { '@type': 'Answer', text: f[1] } }; }) });
      document.head.appendChild(ld);
    }
  }


  var busy = false;
  function run() {
    if (busy) return; busy = true;
    try {
      if (!isHome()) { var h = document.querySelector('[data-bg-home]'); if (h) h.remove(); }
      addEyebrows(); addHome(); addInfo(); addWA(); fixHero(); tagArrows(); addMarqueeAndIcons(); addSilhouettes(); addTop(); addProductPage(); fixHomeAndNav(); addInsta(); addWall(); addDesenler(); addFaq(); fixFooter(); darken();
    } catch (e) { }
    if (started) mark();
    busy = false;
  }
  var tmr = null, lastRun = 0;
  /* v75: sayfa oturduktan sonra tam tarama en sik 600 ms'de bir (eskiden her resim yuklemesi / DOM degisikliginde 150 ms'de bir
     ~60 ms'lik tarama calisiyordu; zayif bilgisayarda urun sayfasi saniyelerce donuyordu) */
  function schedule() {
    if (!started || tmr) return;
    var ready = document.documentElement.classList.contains('bg-ready');
    var wait = ready ? Math.max(250, 600 - (Date.now() - lastRun)) : 150;
    tmr = setTimeout(function () { tmr = null; lastRun = Date.now(); run(); }, wait);
  }
  var started = false;
  /* acilis ekrani: sayfa hazir olur olmaz kalkar (ana sayfa: ust blok, urun sayfasi: urun duzeni; digerleri hemen) */
  function isProd() { var s = document.querySelectorAll('script[type="application/ld+json"]'); for (var i = 0; i < s.length; i++) if (/"@type"\s*:\s*"Product"/.test(s[i].textContent)) return true; return false; }
  /* v55: urun sayfasi, duzen oturmadan acilmaz. Eskiden .bg-pp olusur olusmaz (ya da 1 sn dolunca) aciliyordu; ondan sonraki
     ~250 ms icinde ust serit 20 px buyuyor, baslik kuculuyor, desen kutusu 157 px asagi iniyor, galeri 20 px kayiyor, sahne geliyordu.
     Hizli bilgisayarda arada kare cizilmedigi icin gorunmuyor, telefonda sayfa zipliyordu (PageSpeed CLS 0,13).
     Simdi: desen kutusu + galeri var, cihaz sayfasinda cihaz sinifi ve sahne (.bgp) gelmis, galeri / desen kutusu / baslik /
     sepet dugmesi 120 ms'dir yerinden oynamamis. Tavan 1,2 sn (desen kutusu hic gelmeyen urunler dahil). */
  var psSig = '', psT = 0, ps0 = 0, psL = 0;
  function psRc(e, full) { if (!e) return '-'; var b = e.getBoundingClientRect(), sy = window.pageYOffset || 0; return Math.round(b.left) + ',' + Math.round(b.top + sy) + (full ? ',' + Math.round(b.width) + 'x' + Math.round(b.height) : ''); }
  function prodSettled() {
    var d = document, now = Date.now(); if (!ps0) ps0 = now;
    if (now - ps0 > 1200) return true;
    var pp = d.querySelector('.bg-pp'); if (!pp) return false;
    if (now - psL < 110) return false; psL = now;                     /* olcum en sik 40 ms'de bir (her olcum yerlesim hesabi tetikler) */
    try { if (ppState) syncPP(); } catch (e) {}                      /* yuzen galeri / desen kutusu guncel yerinde olsun */
    var g = d.querySelector('.bg-gal'), dev = false; try { dev = !!(window.__bgIsDev && window.__bgIsDev()); } catch (e) {}
    if (dev && (!d.documentElement.classList.contains('bg26-dev') || (g && g.querySelector('.bg-gal-main') && !g.querySelector('.bgp')))) { psSig = ''; return false; }
    var sig = psRc(g, 1) + '|' + psRc(pp, 1) + '|' + psRc(d.querySelector('[data-bg-ptitle]'), 1) + '|' + psRc(d.querySelector('[data-bg-pcart]')) + '|' + psRc(d.querySelector('[data-bg-pgrid]'));
    if (sig !== psSig) { psSig = sig; psT = now; return false; }
    return now - psT >= 120;
  }
  function mark() { var de = document.documentElement; if (de.classList.contains('bg-ready')) return; var ok = isHome() ? !!document.querySelector('[data-bg-top]') : (!isProd() || prodSettled()); if (ok) de.classList.add('bg-ready'); }
  function start() { if (started) return; started = true; try { run(); } finally { mark(); } }
  /* v75: kontrol requestAnimationFrame icinde ve en sik ~110 ms'de bir (eskiden 50 ms'lik setInterval her seferinde
     ayri bir zorunlu yerlesim hesabi tetikliyordu; yavas PC'de urun sayfasi acilirken ~1 sn kilitleniyordu) */
  (function mkLoop() { if (document.documentElement.classList.contains('bg-ready')) return; requestAnimationFrame(function () { if (started) mark(); setTimeout(mkLoop, 90); }); })();
  setTimeout(function () { document.documentElement.classList.add('bg-ready'); }, isProd() ? 3000 : 1000);   /* yedek: urun sayfasinda duzenin oturmasi icin daha uzun */
  /* yazi tipi / gorseller sonradan gelince yuzen galeri ve desen kutusu 400 ms'lik turu beklemeden yerine otursun */
  try { if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (ppState) syncPP(); }); } catch (e) {}
  window.addEventListener('load', function () { try { if (ppState) syncPP(); } catch (e) {} });
  if (document.readyState !== 'loading') setTimeout(start, 150); else document.addEventListener('DOMContentLoaded', function () { setTimeout(start, 150); });
  window.addEventListener('load', function () { setTimeout(start, 200); });
  setTimeout(start, 6000);
  document.addEventListener('load', function (ev) { if (ev.target && ev.target.tagName === 'IMG' && !document.documentElement.classList.contains('bg-ready')) schedule(); }, true);
  new MutationObserver(function (muts) {
    for (var i = 0; i < muts.length; i++) {
      var n = muts[i].target;
      if (n && n.closest && n.closest('[data-bg-home],[data-bg-top],.bg-info,.bg-wa,.bg-pp,.bg-gal,.bg-dev,[data-bg-insta],[data-bg-desen]')) continue;
      schedule(); return;
    }
  }).observe(document.documentElement, { childList: true, subtree: true });
})();

/* v11+v12 (v13): desen kutucuklari, fiyat cihaz secilince, ana sayfa desenleri, mobil duzen */
;(function(){
  var ST = '3343706a-8edb-4c74-a651-8671f39feb90';
  var SW = {"carbon":"4c74d1b7-970d-4f31-8e21-f615f8bacb3f","hexagonal blue":"27a321e9-a31d-43bb-92df-8403b4e6a398","hexagonal green":"4b16ecee-2984-4e4b-a414-f242dfabdc97","hexagonal red":"81813318-bb98-4b38-aa1b-0817e43ff5d7","hexagonal silver":"3fd0fbf0-0e38-4889-9c26-fadbf3d89ff7","lego":"15f71641-bf6e-41c2-be17-cd3e0e67a67b","line black":"71fff861-b761-4157-9d4b-65a4cf4ebb07","line blue":"dec3737b-8df6-4534-b24a-5f8c15b03393","line cyan":"34f38997-0b83-4f0c-bc50-7ee81844d702","line navy":"29329acb-b006-4b68-bfd6-cd0ae66ea061","line red":"d8c63126-eb23-4b27-a42a-7f0a92962f11","line white":"f1950e2d-ea22-4147-8fed-864ef7bc8b0e","mono black":"b14e2fc0-5613-4bd5-8240-a6da166c913b","mono blue":"6fa1a5f6-ff9b-48f4-b0bc-b03b089f7b6c","mono brown":"df3a5afe-7211-4a84-866d-d1bd1c729fd1","mono green":"2fa890ce-ebb7-4338-bbae-235c67654149","mono orange":"5c6a41ca-5155-4076-b4e2-b2e694d79ff5","mono pink":"cc332160-89f5-4f07-9a00-b1e09168df6b","mono red":"879ed16a-0063-4f3a-a88e-036f98701641","mono series":"76fa0551-3782-41ce-9931-044d06a6ee6e","mono white":"8d306a34-efca-4b7e-a2c3-3e1f095ecf6b","mono yellow":"9fa654fe-63a0-4c87-8e24-65700099b70c","nexus blue":"22c0bb58-8184-4b43-b7da-25fbc28be2f3","nexus cyan":"01fff78b-187f-4209-bec7-4db86a2e7be6","nexus red":"5add67af-7825-4384-b69e-9ff3afa17490","nexus white":"6f9a6be3-bfc1-4d80-b1aa-e57c57cd2eaf","royal black":"057cdf5e-9600-43ea-8f86-756eaa3be003","royal gold":"a0ff97b8-c8c4-4c40-8e27-5d081eeeeea7","royal navy":"5088b186-b0c9-4681-b529-f688a04eee43","tactical black":"1e6fbcd9-8f37-47f5-bd91-542e70f7aeab","tactical blue":"23407e47-3514-4959-af59-a5de8d10178a","tactical green":"4b2ec6d7-d291-49cc-b8b6-8fbbb02de4ff","tactical grey":"03e39319-3406-4379-9a40-e35aa8f0f05b","tactical red":"df776e50-4fa6-4d45-bf2b-009f62e0e4dc","topografik black":"24e35daf-f2db-4e63-b93b-3a15c88930c5","topografik blue":"c516740c-21b4-407d-bf47-20ab2c67ad0d","topografik green":"57a51f63-450f-49ed-bb7d-0c1dce3efa4a","topografik navy":"04851bed-d3fe-46b9-beec-83adaf6803dc","topografik red":"9d34d7bc-2499-4225-b527-e1c6b391259b","topografik white":"5dc443c3-dfc1-4e72-bf5f-1e5d7377e81f"};
  var COL = [["Line Black","34e83c8a-cf1a-42ce-913e-f637973d160f"],["Line White","de334c15-5d6a-4013-a17c-f0142ef2951a"],["Line Navy","806386f9-ecd0-4e58-9e70-d50085f83550"],["Line Blue","9dc1f3ae-79b2-49fb-b0ee-100cf20d5df2"],["Line Cyan","639f0b9a-bfb9-431b-bf5d-6ae15bbfd15d"],["Line Red","4596f2a2-1395-4770-8308-c29ff69be314"],["Tactical Black","edc0806e-fcb2-4dd4-a4b6-4296286274dc"],["Tactical Grey","9ab61fd9-f39c-4c88-884d-83c8cdeac1da"],["Tactical Green","d34baff8-49f1-4d28-aaa3-a336d3781613"],["Tactical Blue","e93853e5-03a8-461d-b753-a839bb44133e"],["Tactical Red","aca1b195-372f-4bdf-8cc8-c2154347bcd7"],["Carbon","86262201-8f45-4862-89df-47491dcfa7ee"],["Royal Black","4d3650f6-5e72-4657-8340-1d101da2cf09"],["Royal Navy","493d8a8f-1e7d-4e33-9c5a-ffdc181c3505"],["Royal Gold","c9cf07ca-c474-4702-985a-74c262f06bf5"],["Mono Black","860300dc-d32f-4c93-b6b6-d1575843e68c"],["Mono White","9c2fc02e-94e0-4005-92cc-2985b59a76b8"],["Mono Red","ac30afaf-96db-4b9a-a1cb-75b02322524c"],["Mono Blue","bd7eeb46-f2cc-4fda-a99c-1a275231f795"],["Mono Green","3f491b68-1922-4524-a50b-ea79e4ed1530"],["Mono Yellow","aa203923-4534-42ed-96a6-ba80c497a95e"],["Mono Orange","33f41cb4-509a-4282-a06c-96f887771396"],["Mono Pink","a32ac313-daf1-4026-baf3-251c59ce6a03"],["Mono Brown","3f965147-7b70-4976-bcc6-a5b817b5f1b6"],["Topografik Black","32d99eca-c084-45d5-9601-2abf1c357e7d"],["Topografik White","6f109cb9-d307-4404-8841-a90bd3652ccd"],["Topografik Navy","344ef862-867c-44e2-a40a-cfeebd3ef3ea"],["Topografik Blue","bb1011ac-5d71-4ef9-a0c6-dc2bb1c92347"],["Topografik Green","a4535f5d-fd7a-4944-9d25-28bfec7cd14f"],["Topografik Red","472336e1-3baf-488c-9f2e-249ed657906e"],["Nexus White","4224f435-c97d-428f-a219-a13b6e2407e9"],["Nexus Blue","9a53577d-633d-45a9-982a-b0190dff7cff"],["Nexus Cyan","14888006-fd94-47f4-bb50-9916b97225a8"],["Nexus Red","2ba04450-9ba8-4f57-9b39-9b74ec13fcc4"],["Hexagonal Silver","29c6ae18-71de-499a-b6e1-80b36fb54d32"],["Hexagonal Blue","cb6760d3-8e69-470e-856c-04e7ec913f66"],["Hexagonal Green","64339101-e8b9-4a34-bab2-05a4d61b00f4"],["Hexagonal Red","ce176f08-794d-473f-8467-2dfc3dbd7de3"],["Lego","77e5f2c1-f763-4b83-92f5-cce4924a2b0e"]];
  var SER = {line:'line cyan', tactical:'tactical green', carbon:'carbon', royal:'royal gold', mono:'mono series', topografik:'topografik blue', nexus:'nexus cyan', hexagonal:'hexagonal red', lego:'lego'};
  function u(id, s){ if (window.__bgLRF && window.__bgLRF[id]) return window.__bgLRF[id]; return '/images/' + ST + '/' + id + '/image_' + (s || 180) + '.webp'; }
  function slug(n){ return n.toLowerCase().replace(/\s+/g, '-'); }
  function sKey(n){ var w = n.split(' '); return w.length > 1 ? w.slice(0, -1).join(' ') : w[0]; }
  function e(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  if (!document.getElementById('bg-theme-css13')) {
    var cs = document.createElement('style'); cs.id = 'bg-theme-css13';
    cs.textContent = [
      '.bg-pp-card.bg-sw img,.bg-ds-card.bg-sw img{object-fit:cover!important;background:#111!important;padding:0!important;filter:none!important;opacity:1!important}',
      '.bg-pp-card.bg-sw.dim img{opacity:.55!important}',
      'html:not(.bg-hasprice) [data-bg-pprice]{font-size:0!important;line-height:0!important;color:transparent!important}',
      'html:not(.bg-hasprice) [data-bg-pprice]::before{content:"Fiyat, cihazını seçince görünür";display:block;font:500 15px/1.6 Manrope,sans-serif;color:#8E8A83;padding:4px 0}',
      '[data-bg-cprice]{display:none!important}',
      '.pcz-price[data-bg-zero]{display:none!important}',
      '.bg-ds-dots{display:flex;flex-wrap:wrap;gap:4px;margin-top:9px}',
      '.bg-ds-dots i{width:14px;height:14px;border-radius:50%;background-size:cover;background-position:center;border:1px solid rgba(255,255,255,.22);display:block}',
      '.bg-wall-t.bg-wt{display:block;aspect-ratio:1/1;background:#EDEDED;text-decoration:none}',
      '.bg-wall-t.bg-wt img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .35s ease}',
      '.bg-wall-t.bg-wt:hover img{transform:scale(1.04)}',
      '.bg-wall-t.bg-wt span{position:absolute;left:10px;bottom:10px;background:rgba(14,14,15,.8);color:#F2F0EB;font:600 12px/1 Manrope,sans-serif;padding:7px 10px;border-radius:999px}',
      'html.bg-hasprice [data-bg-price]::after{content:" · " attr(data-bg-price)}',
      '[data-bg-mtrust]{display:none;margin-top:14px}',
      '@media (max-width:899px){.bg-gal .bg-trust,.bg-gal .bg-deal{display:none!important}[data-bg-mtrust]{display:block}}'
    ].join('');
    document.head.appendChild(cs);
  }
  function fmt(t){ var s0 = String(t).trim(), n = s0.match(/^([\d.]+(?:,\d\d)?)\s?₺$/); if (n) return n[1] + ' ₺'; var m = s0.match(/^₺\s*([\d,]+)\.(\d\d)$/); if (!m) return null; return m[1].replace(/,/g, '.') + (m[2] !== '00' ? ',' + m[2] : '') + ' ₺'; }
  function setImg(b, id, sz){ var im = b.querySelector('img'); if (!im || !id) return; var s = u(id, sz); if (im.getAttribute('src') !== s) { im.removeAttribute('srcset'); im.setAttribute('src', s); } if (!b.classList.contains('bg-sw')) b.classList.add('bg-sw'); }   /* v53: kosulsuz add her turda mutasyon uretip tum gozlemcileri yeniden tetikliyordu */
  function cartLeaf(){ return [].slice.call(document.querySelectorAll('.rich-text,button')).find(function(x){ return x.children.length === 0 && /^Sepete Ekle$/i.test(x.textContent.trim()) && !(window.bgInFx && window.bgInFx(x)); }); }
  function devSel(){ var f = [].slice.call(document.querySelectorAll('.pcz-field')).find(function(x){ var l = x.querySelector('.pcz-label'); return l && /Cihaz t/i.test(l.textContent); }); return f ? f.querySelector('select') : null; }
  function home(){
    [].forEach.call(document.querySelectorAll('a.bg-ds-card'), function(c){
      if (c.getAttribute('data-v13')) return;
      var b = c.querySelector('b'); if (!b) return;
      var name = b.textContent.trim(), key = name.toLowerCase(), rep = SER[key];
      if (rep && SW[rep]) setImg(c, SW[rep], 360);
      if (rep && rep !== 'mono series') c.setAttribute('href', '/betaguard-kaplama?desen=' + slug(rep));
      var cols = COL.filter(function(x){ return sKey(x[0]).toLowerCase() === key; });
      if (cols.length > 1) {
        var d = document.createElement('span'); d.className = 'bg-ds-dots'; d.setAttribute('aria-hidden', 'true');
        d.innerHTML = cols.map(function(x){ var s = SW[x[0].toLowerCase()]; return s ? '<i title="' + e(x[0]) + '" style="background-image:url(' + u(s) + ')"></i>' : ''; }).join('');
        c.appendChild(d);
      }
      c.setAttribute('data-v13', '1');
    });
    var w = document.querySelector('[data-bg-wall]');
    if (w && !w.getAttribute('data-v13')) {
      var by = {}, order = [];
      COL.forEach(function(x){ var k = sKey(x[0]); if (!by[k]) { by[k] = []; order.push(k); } by[k].push(x); });
      var mix = [], more = true, r = 0;
      while (more) { more = false; order.forEach(function(k){ if (by[k][r]) { mix.push(by[k][r]); more = true; } }); r++; }
      var half = Math.ceil(mix.length / 2), A = mix.slice(0, half), B = mix.slice(half);
      function tiles(L, hid){ return L.map(function(x){ return '<a class="bg-wall-t bg-wt" href="/betaguard-kaplama?desen=' + slug(x[0]) + '"' + (hid ? ' aria-hidden="true" tabindex="-1"' : '') + '><img src="' + u(x[1], 540) + '" alt="' + e(x[0]) + ' kaplama" loading="lazy"><span>' + e(x[0]) + '</span></a>'; }).join(''); }
      var tr = w.querySelectorAll('.bg-wall-track');
      if (tr.length === 2) {
        tr[0].innerHTML = tiles(A) + tiles(A, 1);
        tr[1].innerHTML = tiles(B) + tiles(B, 1);
        var ey = w.querySelector('.bg-eyebrow'); if (ey) ey.textContent = 'TÜM DESENLER';
        var h = w.querySelector('.bg-wall-h h2'); if (h) h.textContent = 'Her desen, her cihazda';
        var p = w.querySelector('.bg-wall-h p'); if (p) p.textContent = COL.length + ' renk seçeneğinin kamera, lens, drone ve gimbalda nasıl durduğunu gör. Beğendiğine dokun, o desenle başla.';
        w.setAttribute('aria-label', 'Tüm desenler');
        w.setAttribute('data-v13', '1');
      }
    }
    if (location.pathname === '/' && !document.title.trim()) {
      document.title = 'Betaguard | Kamera, Lens, Drone ve Gimbal Kaplamaları';
      var md = document.querySelector('meta[name="description"]');
      if (!md) { md = document.createElement('meta'); md.setAttribute('name', 'description'); document.head.appendChild(md); }
      if (!md.getAttribute('content')) md.setAttribute('content', 'Kamera, lens, drone, gimbal ve aksiyon kameralar için cihaza özel üretilen desenli kaplamalar. Çizilmeye karşı korur, iz bırakmadan sökülür. 1-2 iş gününde kargoda.');
    }
  }
  function pp(){
    [].forEach.call(document.querySelectorAll('.bg-pp-card[data-c]'), function(b){ setImg(b, SW[(b.getAttribute('aria-label')||'').toLowerCase()]); });
    [].forEach.call(document.querySelectorAll('.bg-pp-card[data-s]'), function(b){ var s = (b.getAttribute('aria-label')||'').replace(/ serisi$/i,'').toLowerCase(); setImg(b, SW[SER[s]]); });
    [].forEach.call(document.querySelectorAll('.bg-pp-card[data-c] b'), function(b){
      var t = b.textContent.trim(), full = (b.parentNode.getAttribute('aria-label') || '').trim();
      if (t === full && t.indexOf(' ') > 0) b.textContent = t.split(' ').pop();
    });
    var sel = devSel();
    document.documentElement.classList.toggle('bg-hasprice', !!((sel && sel.value) || (window.__bgIsDev && window.__bgIsDev())));
    [].forEach.call(document.querySelectorAll('.pcz-price'), function(p){ var zt = p.textContent.trim(); var z0 = /₺\s*0[.,]00/.test(zt) || /^\+?\s?0(,00)?\s?₺$/.test(zt); if (z0 !== p.hasAttribute('data-bg-zero')) { if (z0) p.setAttribute('data-bg-zero','1'); else p.removeAttribute('data-bg-zero'); } });
    [].forEach.call(document.querySelectorAll('a[href*="betaguard-kaplama"] .rich-text'), function(x){ if (!x.hasAttribute('data-bg-cprice') && /^₺|₺$/.test(x.textContent.trim()) && !x.closest('[data-bg-pprice]')) x.setAttribute('data-bg-cprice','1'); });
    var pr = document.querySelector('[data-bg-pprice]'), val = null;
    if (pr) { var f = fmt(pr.textContent); if (f && f !== pr.textContent) pr.textContent = f; val = /₺/.test(pr.textContent) ? pr.textContent.trim() : null; }
    /* v27: kumanda secildiyse buton fiyati toplami gostersin */
    var ek = +window.__bgKumEk || 0;
    if (val && ek > 0 && val.indexOf(',') < 0) {
      var d0 = val.replace(/[^\d.]/g, '').replace(/\./g, '');
      if (d0) val = (parseInt(d0, 10) + ek).toLocaleString('tr-TR') + ' ₺';
    }
    /* v66: yil sonu - buton indirimli fiyati gostersin */
    if (val && window.__bgYsP && val.indexOf(',') < 0) { var d1 = val.replace(/[^\d.]/g, '').replace(/\./g, ''); if (d1) val = window.__bgYsP(parseInt(d1, 10)).toLocaleString('tr-TR') + ' ₺'; }
    var btn = cartLeaf();
    if (btn) { if (val) { if (btn.getAttribute('data-bg-price') !== val) btn.setAttribute('data-bg-price', val); } else if (btn.hasAttribute('data-bg-price')) btn.removeAttribute('data-bg-price'); }
  }
  function mob(){
    var gal = document.querySelector('.bg-gal'); var tr = gal && gal.querySelector('.bg-trust');
    var ex = document.querySelector('[data-bg-mtrust]');
    if (!gal || !tr) return;
    var leaf = cartLeaf(), ppEl = document.querySelector('.bg-pp');
    if (!leaf || !ppEl) return;
    var info = leaf.closest('[data-bg-pinfo]'); var x = leaf; if (info) { while (x.parentElement && x.parentElement !== info) x = x.parentElement; } else { while (x.parentElement && !x.parentElement.contains(ppEl)) x = x.parentElement; }
    if (!x.parentElement) return;
    if (ex && ex.previousElementSibling === x) return;
    if (ex) ex.remove();
    var box = document.createElement('div'); box.setAttribute('data-bg-mtrust', '1');
    var dl = gal.querySelector('.bg-deal');
    box.innerHTML = (dl ? dl.outerHTML : '') + tr.outerHTML;
    x.parentNode.insertBefore(box, x.nextSibling);
  }
  var ready = false;
  function apply(){ if (!ready) return; try { home(); pp(); mob(); } catch (er) {} }
  var q = false;
  function sch(){ if (q) return; q = true; setTimeout(function(){ q = false; apply(); }, 40); }
  function go(){ setTimeout(function(){ ready = true; apply(); new MutationObserver(sch).observe(document.documentElement, { childList: true, subtree: true, characterData: true }); }, 580); }
  document.addEventListener('change', sch, true);
  if (document.readyState !== 'loading') go(); else document.addEventListener('DOMContentLoaded', go);
})();

/* v14: cok satanlar gizle + yeni footer */
;(function(){
  var LOGO = '/images/theme-images/df5961f1-b887-4104-bb8d-23eb789540ee/image_360.webp';
  var WA = 'https://wa.me/905353211911', IG = 'https://instagram.com/betaguard.tr';
  var IC = {
    chat: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z"/></svg>',
    cam: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>'
  };
  if (!document.getElementById('bg-theme-css14')) {
    var cs = document.createElement('style'); cs.id = 'bg-theme-css14';
    cs.textContent = [
      '[data-bg-hide]{display:none!important}',
      '[data-bg-ftop-old]{display:none!important}',
      '.bg-ft{display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr;gap:40px;padding:8px 0 36px;color:#A9A59D;font:400 14px/1.6 Manrope,sans-serif}',
      '.bg-ft-logo img{width:150px;height:auto;display:block}',
      '.bg-ft-brand p{margin:16px 0 18px;max-width:340px;color:#A9A59D}',
      '.bg-ft-social{display:flex;flex-wrap:wrap;gap:10px}',
      '.bg-ft-social a{display:inline-flex;align-items:center;gap:8px;padding:9px 14px;border:1px solid #2A292E;border-radius:999px;color:#F2F0EB;text-decoration:none;font:600 13px Manrope,sans-serif;transition:border-color .2s,color .2s}',
      '.bg-ft-social a:hover{border-color:#C9A45C;color:#E2C285}',
      '.bg-ft h2.bg-ft-h{margin:4px 0 14px;color:#F2F0EB;font:700 13px/1 Manrope,sans-serif;letter-spacing:.08em;text-transform:uppercase}',
      '.bg-ft ul{list-style:none;margin:0;padding:0;display:grid;gap:9px}',
      '.bg-ft ul a{color:#A9A59D;text-decoration:none;transition:color .2s}',
      '.bg-ft ul a:hover{color:#E2C285}',
      '.bg-ft-note{margin-top:14px;font-size:12px;color:#6F6B65}',
      '@media (max-width:899px){.bg-ft{grid-template-columns:1fr 1fr;gap:28px 20px}.bg-ft-brand{grid-column:1/-1}}',
      '[data-bg-fbottom]{padding-bottom:76px!important}','@media (max-width:899px){.bg-white-ico>div>div{display:grid!important;grid-template-columns:1fr 1fr;gap:18px 8px;overflow:visible!important;width:100%!important}.bg-white-ico>div>div>*{min-width:0!important;width:auto!important;margin:0!important}}','@media (max-width:899px){[data-bg-fbottom]{padding-bottom:84px!important;flex-wrap:wrap;gap:10px}}'
    ].join('');
    document.head.appendChild(cs);
  }
  function leaf(t){ return [].slice.call(document.querySelectorAll('div,p,span,a,h1,h2,h3,h4')).find(function(e){ return e.children.length === 0 && e.textContent.trim() === t; }); }
  function secRoot(el){ var x = el; while (x && x.parentElement && !(x.parentElement.className === '' && x.parentElement.parentElement && x.parentElement.parentElement.parentElement === document.body)) x = x.parentElement; return x && x.parentElement ? x : null; }
  function hideBest(){
    var h = leaf('Çok Satanlar'); if (!h) return;
    var r = secRoot(h); if (r && !r.hasAttribute('data-bg-hide') && !r.querySelector('[data-bg-pp],.bg-pp')) r.setAttribute('data-bg-hide', '1');
  }
  function ids(){
    var d = document.querySelector('[data-bg-desen]'); if (d && !d.id) d.id = 'desenler';
    var s = document.querySelector('[data-bg="steps"]'); if (s && !s.id) s.id = 'nasil-uygulanir';
    var f = document.querySelector('[data-bg-faq]'); if (f && !f.id) f.id = 'sss';
  }
  function footer(){
    if (document.querySelector('.bg-ft')) return;
    var k = leaf('Sözleşmeler'); if (!k) return;
    var top = k; var desc = null;
    var app = document.getElementById('app'), found = false;
    while (top.parentElement && top.parentElement !== app && top !== document.body) { top = top.parentElement; if (/Siparişe özel (basılır|üretilir)/.test(top.textContent) && /Kategoriler/.test(top.textContent)) { found = true; break; } }
    /* guvenlik: ikas footer bulunamazsa hicbir seyi gizleme (body/html asla isaretlenmez) */
    if (!found || !top || !top.parentElement || top === document.body || top === document.documentElement) return;
    function href(t, def){ var a = [].slice.call(top.querySelectorAll('a')).find(function(x){ return x.textContent.trim() === t; }); return a ? a.getAttribute('href') : def; }
    var cats = ['Kamera','Lens','Drone','Gimbal','Aksiyon Kamera'];
    var legal = ['Gizlilik ve Çerez Politikası','Mesafeli Satış Sözleşmesi','İade Koşulları'];
    var box = document.createElement('div'); box.className = 'bg-ft';
    box.innerHTML =
      '<div class="bg-ft-brand"><a class="bg-ft-logo" href="/" aria-label="Betaguard ana sayfa"><img src="' + LOGO + '" alt="Betaguard" loading="lazy"></a>' +
      '<p>Kamera, lens, drone, gimbal ve aksiyon kameralar için cihazına özel üretim kaplamalar. Siparişe özel üretilir ve İzmir\'den gönderilir.</p>' +
      '<div class="bg-ft-social"><a href="' + WA + '" target="_blank" rel="noopener">' + IC.chat + 'WhatsApp\'tan yaz</a><a href="' + IG + '" target="_blank" rel="noopener">' + IC.cam + '@betaguard.tr</a></div></div>' +
      '<div><h2 class="bg-ft-h">Cihazlar</h2><ul>' + cats.map(function(c){ return '<li><a href="' + href(c, '/betaguard-kaplama') + '">' + c + '</a></li>'; }).join('') + '</ul></div>' +
      '<div><h2 class="bg-ft-h">Keşfet</h2><ul><li><a href="/betaguard-kaplama">Tüm desenler</a></li><li><a href="/#desenler">Seriler</a></li><li><a href="/blog/uygulama-rehberi">Uygulama rehberi</a></li><li><a href="/blog">Blog</a></li><li><a href="/#sss">Sık sorulanlar</a></li></ul></div>' +
      '<div><h2 class="bg-ft-h">Yardım</h2><ul><li><a href="' + WA + '" target="_blank" rel="noopener">İletişim · 0535 321 19 11</a></li>' + legal.map(function(c){ return '<li><a href="' + href(c, '#') + '">' + c + '</a></li>'; }).join('') + '</ul></div>';
    top.parentElement.insertBefore(box, top);
    top.setAttribute('data-bg-ftop-old', '1');
    var cp = leaf('© 2026 Betaguard · İzmir, Türkiye'); if (cp) { var b = cp; for (var i = 0; i < 3 && b.parentElement; i++) { b = b.parentElement; if (/E-Ticaret Altyapısı/.test(b.textContent)) { b.setAttribute('data-bg-fbottom', '1'); break; } } }
  }
  var ready = false, q = false;
  function apply(){ if (!ready) return; try { hideBest(); ids(); footer(); } catch (er) {} }
  function sch(){ if (q) return; q = true; setTimeout(function(){ q = false; apply(); }, 60); }
  function go(){ setTimeout(function(){ ready = true; apply(); new MutationObserver(sch).observe(document.documentElement, { childList: true, subtree: true }); }, 580); }
  if (document.readyState !== 'loading') go(); else document.addEventListener('DOMContentLoaded', go);
})();

/* ===== 01_v15.js ===== */
/* v15: En çok tercih edilenler. v51: Kasım 2026 sipariş verisine göre Tactical, Royal, Line (Lego'dan sipariş yok) */
(function(){
  var BS=[{s:'Tactical',slug:'tactical-red',n:'5 renk',d:'Kamuflaj. Siyah, gri, kırmızı, yeşil ve mavi.'},{s:'Royal',slug:'royal-gold',n:'3 renk',d:'Barok motif. Siyah, altın ve lacivert.'},{s:'Line',slug:'line-cyan',n:'6 renk',d:'Kesişen keskin çizgiler. Turkuaz, kırmızı, siyah ve dahası.'}];
  var css=['[data-bg-best]{max-width:1240px;margin:0 auto;padding:56px 24px 8px;box-sizing:border-box;color:#F2F0EB}',
  '.bg-best-h{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:22px}',
  '.bg-best-h h2{margin:8px 0 0;font:italic 900 40px/1.05 Archivo,sans-serif;color:#F2F0EB}',
  '.bg-best-h p{margin:10px 0 0;font:400 15px/1.6 Manrope,sans-serif;color:#A9A59D;max-width:520px}',
  '.bg-best-g{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}',
  '.bg-best-c{position:relative;display:block;border-radius:18px;overflow:hidden;background:#18181A;border:1px solid #26252A;text-decoration:none;color:#F2F0EB;transition:border-color .2s,transform .2s}',
  '.bg-best-c:hover{border-color:#E2C285;transform:translateY(-2px)}',
  '.bg-best-i{aspect-ratio:1/1;background:#141416;overflow:hidden}',
  '.bg-best-i img{width:100%;height:100%;object-fit:cover;display:block;border-radius:0!important;transition:transform .4s ease}',
  '.bg-best-c:hover .bg-best-i img{transform:scale(1.04)}',
  '.bg-best-b{position:absolute;top:12px;left:12px;background:#E2C285;color:#141416;font:800 11px/1 Manrope,sans-serif;letter-spacing:.08em;padding:7px 10px;border-radius:999px}',
  '.bg-best-t{padding:16px 18px 18px}',
  '.bg-best-t strong{display:flex;justify-content:space-between;align-items:baseline;font:italic 900 24px/1.1 Archivo,sans-serif}',
  '.bg-best-t strong span{font:600 13px Manrope,sans-serif;font-style:normal;color:#A9A59D}',
  '.bg-best-t p{margin:6px 0 12px;font:400 14px/1.5 Manrope,sans-serif;color:#A9A59D}',
  '.bg-best-t em{font:700 14px Manrope,sans-serif;font-style:normal;color:#E2C285}',
  '@media (max-width:640px){[data-bg-best]{padding:36px 16px 0}.bg-best-h h2{font-size:30px}.bg-best-g{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:78%;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:6px}.bg-best-c{scroll-snap-align:start}}'].join('');
  var st=document.createElement('style'); st.id='bg-theme-css15'; st.textContent=css; (document.head||document.documentElement).appendChild(st);
  function img(slug){ var a=document.querySelector('[data-bg-wall] a[href*="desen='+slug+'"] img')||document.querySelector('[data-bg-wall] a[href*="desen='+slug.split('-')[0]+'"] img'); return a ? (a.currentSrc||a.getAttribute('src')) : ''; }
  function add(){
    var home=document.querySelector('[data-bg-home]'); if(!home) return;
    var ds=document.querySelector('[data-bg-desen]'); if(!ds) return;
    var ex=document.querySelector('[data-bg-best]');
    if(ex){ if(ex.getAttribute('data-ok')) return; [].forEach.call(ex.querySelectorAll('img[data-slug]'),function(im){ if(!im.getAttribute('src')){ var u=img(im.getAttribute('data-slug')); if(u) im.setAttribute('src',u);} }); if(![].some.call(ex.querySelectorAll('img[data-slug]'),function(im){return !im.getAttribute('src');})) ex.setAttribute('data-ok','1'); return; }
    var sec=document.createElement('section'); sec.setAttribute('data-bg-best','1'); sec.setAttribute('aria-label','En çok tercih edilen desenler');
    sec.innerHTML='<div class="bg-best-h"><div><h2>En çok satanlar</h2><p>Siparişlerin çoğu Tactical ve Royal serilerinden geliyor. Üçüncü sırada Line var.</p></div></div><div class="bg-best-g">'+BS.map(function(b){ var u=img(b.slug); return '<a class="bg-best-c" href="/betaguard-kaplama?desen='+b.slug+'"><div class="bg-best-i"><img data-slug="'+b.slug+'" '+(u?'src="'+u+'"':'')+' alt="'+b.s+' serisi kaplama" loading="lazy"></div><div class="bg-best-t"><strong>'+b.s+'<span>'+b.n+'</span></strong><p>'+b.d+'</p><em>İncele</em></div></a>'; }).join('')+'</div>';
    ds.parentNode.insertBefore(sec, ds);
  }
  var ready=false,q=false;
  function ap(){ if(!ready) return; try{ add(); }catch(e){} }
  function sch(){ if(q) return; q=true; setTimeout(function(){ q=false; ap(); },80); }
  function go(){ setTimeout(function(){ ready=true; ap(); new MutationObserver(sch).observe(document.documentElement,{childList:true,subtree:true}); },640); }
  if(document.readyState!=='loading') go(); else document.addEventListener('DOMContentLoaded',go);
})();

/* ===== 02_v16.js ===== */
/* v16: cihaz secimi - yeniden cizim duzeltmesi + Hizli/Manuel basliklari */
(function(){
  if (window.__bgV16) return; window.__bgV16 = 1;
  var css = ['.bg-dev-sub{font:800 12px/1.3 Manrope,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#E2C285;display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 8px}',
    '.bg-dev-sub span{font:500 13px Manrope,sans-serif;letter-spacing:0;text-transform:none;color:#8E8A83}',
    '.bg-dev-or{order:10;display:flex;align-items:center;gap:10px;margin-top:8px;font:600 12px Manrope,sans-serif;color:#8E8A83}',
    '.bg-dev-or:before,.bg-dev-or:after{content:"";flex:1;height:1px;background:#2A292E}',
    '.bg-dev-man{order:11;margin-top:2px}',
    '.bg-dev .bg-sugg{top:102px!important}'].join('');
  var st = document.createElement('style'); st.id = 'bg-theme-css16'; st.textContent = css; (document.head || document.documentElement).appendChild(st);
  function labels(){
    var dv = document.querySelector('.bg-dev'); if (!dv || dv.querySelector('.bg-dev-sub')) return;
    var inp = dv.querySelector('input'); if (!inp) return;
    var a = document.createElement('div'); a.className = 'bg-dev-sub'; a.innerHTML = 'Hızlı cihaz seçimi<span>Modelini yaz, listeden seç</span>';
    dv.insertBefore(a, inp);
    var or = document.createElement('div'); or.className = 'bg-dev-or'; or.textContent = 'veya';
    var m = document.createElement('div'); m.className = 'bg-dev-sub bg-dev-man'; m.innerHTML = 'Manuel cihaz seçimi<span>Tür, marka ve modeli sırayla seç</span>';
    dv.appendChild(or); dv.appendChild(m);
  }
  function rootOf(el){ while (el && !el.__k) el = el.parentElement; return el; }
  function comps(root){ var out = []; (function w(v){ if (!v) return; if (Array.isArray(v)) { for (var i = 0; i < v.length; i++) w(v[i]); return; } if (v.__c && v.__c.props && v.__c.props.option) out.push(v.__c); if (v.__k) w(v.__k); })(root.__k); return out; }
  function vis(p, ch){ var r = ch.requiredOptionValueIds; return r && r.length ? r.some(function(id){ return (p.values || []).indexOf(id) >= 0; }) : !!(p.values && p.values.length); }
  function clearAll(o){ (o.childOptions || []).forEach(function(ch){ if (ch.values && ch.values.length) ch.values = []; clearAll(ch); }); }
  function clearHidden(o){ (o.childOptions || []).forEach(function(ch){ if (!vis(o, ch)) { if (ch.values && ch.values.length) ch.values = []; clearAll(ch); } else clearHidden(ch); }); }
  function refresh(t){
    var r = rootOf(t); if (!r) return;
    var cs = comps(r), field = t.closest('.pcz-field'), own = null;
    for (var i = 0; i < cs.length; i++) if (cs[i].base === field) { own = cs[i]; break; }
    if (own) { try { clearHidden(own.props.option); } catch (e) {} try { own.forceUpdate(); } catch (e) {} }
    setTimeout(function(){ var c2 = comps(r); for (var j = 0; j < c2.length; j++) { try { c2[j].forceUpdate(); } catch (e) {} } }, 40);
  }
  document.addEventListener('change', function(e){ var t = e.target; if (!t || !t.closest || !t.closest('.pcz')) return; setTimeout(function(){ refresh(t); }, 0); });
  var q = false;
  function sch(){ if (q) return; q = true; setTimeout(function(){ q = false; try { labels(); } catch (e) {} }, 120); }
  function go(){ setTimeout(function(){ sch(); new MutationObserver(sch).observe(document.documentElement, { childList: true, subtree: true }); }, 700); }
  if (document.readyState !== 'loading') go(); else document.addEventListener('DOMContentLoaded', go);
})();

/* ===== 03_v17.js ===== */
/* v17: sepet cekmecesi temizligi, arama model sonuclari, sayfa basliklari, kompakt cerez seridi, indirim metni */
(function(){
  if (window.__bgV17) return; window.__bgV17 = 1;
  var WA = 'https://wa.me/905353211911';
  var css = [
    '.bg-sr{margin:8px auto 28px;width:100%;box-sizing:border-box;max-width:960px;padding:20px;border:1px solid #2A292E;border-radius:14px;background:#141317;font-family:Manrope,sans-serif}',
    '.bg-sr h3{margin:0 0 4px;font:800 16px/1.3 Manrope,sans-serif;color:#F2EFEA}',
    '.bg-sr p{margin:0 0 14px;font:500 13px/1.5 Manrope,sans-serif;color:#8E8A83}',
    '.bg-sr-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px}',
    '.bg-sr-g a{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:11px 14px;border:1px solid #2A292E;border-radius:10px;color:#F2EFEA;text-decoration:none;font:600 13px/1.3 Manrope,sans-serif;background:#1B1A1F}',
    '.bg-sr-g a:hover{border-color:#E2C285}',
    '.bg-sr-g a b{font-weight:500;color:#8E8A83;font-size:12px}',
    '.bg-sr-g a span{color:#E2C285;flex:none}',
    '.bg-sr-wa{display:inline-flex;margin-top:14px;padding:10px 16px;border-radius:999px;background:#E2C285;color:#111!important;font:700 13px Manrope,sans-serif;text-decoration:none}',
    '@media (max-width:767px){',
      '.bg-ck>div{display:flex!important;align-items:center!important;gap:10px!important;padding:10px 12px!important;max-width:calc(100vw - 20px)!important;box-sizing:border-box}',
      '.bg-ck .rich-text p{font-size:11.5px!important;line-height:1.35!important;margin:0!important}',
      '.bg-ck>div>div:last-child{flex:none!important;margin:0!important;padding:7px 12px!important}',
    '}'
  ].join('');
  var st = document.createElement('style'); st.id = 'bg-theme-css17'; st.textContent = css; (document.head || document.documentElement).appendChild(st);

  function norm(s){ return (s || '').toLocaleLowerCase('tr').replace(/ı/g,'i').replace(/[^a-z0-9.]+/g,' ').trim(); }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }

  /* 1) sabit (fixed) kutular icindeki urun sayfasi etiketlerini temizle (sepet cekmecesi) */
  var PATTR = ['data-bg-pinfo','data-bg-pgrid','data-bg-pwrap','data-bg-ptitle','data-bg-pprice','data-bg-spacer'];
  function cleanFixed(){
    var sel = PATTR.map(function(a){ return '.overlay [' + a + ']'; }).join(',');
    [].forEach.call(document.querySelectorAll(sel), function(el){ PATTR.forEach(function(a){ el.removeAttribute(a); }); });
  }

  /* 2) arama sayfasi: model eslesmeleri */
  var DEV = null;
  function devices(){
    if (DEV) return DEV; var M = window.__BG_MODELS; if (!M) return null;
    DEV = [];
    M.split('|').forEach(function(g){ var i = g.indexOf(':'); if (i < 0) return; var b = g.slice(0, i); g.slice(i + 1).split(';').forEach(function(m){ if (m) DEV.push({ b: b, m: m, k: norm(b + ' ' + m) }); }); });
    return DEV;
  }
  function search(){
    if (!/^\/search/.test(location.pathname)) return;
    /* v51: arama sayfasini 12_v26 searchPage() ciziyor (alaka sirali izgara); bu kutu yalniz o yuklenemezse yedek */
    if (window.__bg26 && window.__bg26.search) { var o = document.querySelector('.bg-sr'); if (o) o.remove(); return; }
    var q = new URLSearchParams(location.search).get('s') || '';
    var old = document.querySelector('.bg-sr');
    /* v48: kutu her zaman "Arama" basliginin satirinin hemen altinda; SPA gecisinde yanlis yere (duyuru seridinin ustune) dusmesin */
    var app = document.getElementById('app') || document.body;
    var h = [].slice.call(app.querySelectorAll('.rich-text,h1,h2')).find(function(x){ return x.children.length === 0 && x.textContent.trim() === 'Arama'; });
    if (!h) return;
    var row = h.parentElement;
    while (row.parentElement && row.parentElement !== app && getComputedStyle(row.parentElement).display.indexOf('flex') >= 0 && getComputedStyle(row.parentElement).flexDirection === 'row') row = row.parentElement;
    var nfs = [].slice.call(app.querySelectorAll('*')).filter(function(x){ return x.children.length === 0 && !/^(SCRIPT|STYLE|NOSCRIPT)$/.test(x.tagName) && !x.closest('.bg-sr') && /bulunmamaktad|bulunamad/i.test(x.textContent); });
    if (old && old.getAttribute('data-q') === q) {
      if (old.previousElementSibling !== row) row.parentNode.insertBefore(old, row.nextSibling);
      nfs.forEach(function(nf){ nf.style.display = old.getAttribute('data-hit') === '1' ? 'none' : ''; });
      return;
    }
    var D = devices(); if (!D) return;
    var nq = norm(q); if (nq.length < 2) { if (old) old.remove(); return; }
    var STOP = { kaplama: 1, kaplamasi: 1, kaplamas: 1, skin: 1, sticker: 1, icin: 1, lens: 1, objektif: 1, kamera: 1, drone: 1, wrap: 1 };
    var toks = nq.split(' ').filter(function(t){ return !STOP[t]; });
    if (!toks.length) toks = nq.split(' ');
    var hits = D.filter(function(d){ return toks.every(function(t){ return d.k.indexOf(t) >= 0; }); });
    hits.sort(function(a, b){ return a.k.length - b.k.length; });
    var box = old || document.createElement('div'); box.className = 'bg-sr'; box.setAttribute('data-q', q); box.setAttribute('data-hit', hits.length ? '1' : '0');
    nfs.forEach(function(nf){ nf.style.display = hits.length ? 'none' : ''; });
    if (hits.length) {
      box.innerHTML = '<h3>Bu cihazlar için kaplamamız var</h3><p>Cihazına tıkla, kaplama sayfasında otomatik seçilsin.</p><div class="bg-sr-g">' +
        hits.slice(0, 24).map(function(d){ return '<a href="/betaguard-kaplama?cihaz=' + encodeURIComponent(d.b + '|' + d.m) + '"><span style="color:#F2EFEA">' + esc(d.m) + ' <b>' + esc(d.b) + '</b></span><span>→</span></a>'; }).join('') + '</div>' +
        (hits.length > 24 ? '<p style="margin:12px 0 0">+' + (hits.length - 24) + ' model daha. Aramayı biraz daralt.</p>' : '');
    } else {
      box.innerHTML = '<h3>Cihazını listede bulamadın mı?</h3><p>Modelini yaz, üretebiliyorsak hemen söyleyelim.</p><a class="bg-sr-wa" href="' + WA + '" target="_blank" rel="noopener">WhatsApp\'tan sor</a>';
    }
    if (box.previousElementSibling !== row) row.parentNode.insertBefore(box, row.nextSibling);
  }

  /* 3) sayfa basliklari */
  var TITLES = {
    '/': ['Betaguard | Kamera, Lens, Drone ve Gimbal Kaplama', 'Kamera, lens, drone, gimbal ve aksiyon kameran için cihazına özel üretilen, iz bırakmadan sökülen Betaguard kaplamalar. İzmir\'den Türkiye\'ye kargo.'],
    '/search': ['Arama | Betaguard', ''],
    '/pages/iletisim': ['İletişim | Betaguard', 'Betaguard ile WhatsApp, Instagram ve e-posta üzerinden iletişime geç.']
  };
  function titles(){
    var t = TITLES[location.pathname]; if (!t) { if (/Contact Page/i.test(document.title)) document.title = 'İletişim | Betaguard'; return; }
    if (document.title !== t[0] && (!document.title.trim() || /Contact Page|^Arama$/i.test(document.title) || location.pathname !== '/' )) document.title = t[0];
    if (t[1]) {
      var md = document.querySelector('meta[name="description"]');
      if (!md) { md = document.createElement('meta'); md.setAttribute('name', 'description'); document.head.appendChild(md); }
      var c = md.getAttribute('content') || '';
      if (!c.trim() || /Contact Page/i.test(c)) md.setAttribute('content', t[1]);
    }
  }

  /* 4) cerez seridi (mobil) */
  function cookie(){
    var ov = [].slice.call(document.querySelectorAll('.overlay')).find(function(o){ return !o.classList.contains('bg-ck') && /Anlad/i.test(o.textContent) && o.querySelector('.rich-text p'); });
    if (!ov) return;
    ov.classList.add('bg-ck');
    if (window.matchMedia('(max-width:767px)').matches) {
      var p = ov.querySelector('.rich-text p'); if (p) p.textContent = 'Sitede çerez kullanıyoruz. Ayrıntılar Gizlilik ve Çerez Politikası\'nda.';
    }
  }

  /* 5) indirim metni tek tip */
  var FROM = /2 ürüne 250 ₺, 3 ve üzeri ürüne 500 ₺ indirim/;
  function wording(){
    [].forEach.call(document.querySelectorAll('.rich-text'), function(el){
      if (el.children.length === 0 && FROM.test(el.textContent)) el.textContent = el.textContent.replace(FROM, '2 kaplamaya 250 ₺, 3 ve üzeri kaplamaya 500 ₺ indirim');
      if (window.BG_YS && el.children.length === 0) {
        var tx = el.textContent;
        if (/2 kaplamaya 250 ₺, 3 ve üzeri kaplamaya 500 ₺ indirim/.test(tx)) el.textContent = tx.replace(/2 kaplamaya 250 ₺, 3 ve üzeri kaplamaya 500 ₺ indirim/, 'Yıl sonu: tüm kaplamalarda %20');
        else if (/kargo ücretsiz · Uygulama seti hediye/.test(tx) && !/Yıl sonu/.test(tx)) el.textContent = 'Yıl sonu: tüm kaplamalarda %20 indirim · ' + tx;
      }
    });
  }

  function run(){ try { cleanFixed(); } catch (e) {} try { search(); } catch (e) {} try { titles(); } catch (e) {} try { cookie(); } catch (e) {} try { wording(); } catch (e) {} }
  var q = false;
  function sch(){ if (q) return; q = true; setTimeout(function(){ q = false; run(); }, 150); }
  function go(){ run(); new MutationObserver(sch).observe(document.documentElement, { childList: true, subtree: true }); }
  if (document.readyState !== 'loading') setTimeout(go, 300); else document.addEventListener('DOMContentLoaded', function(){ setTimeout(go, 300); });
})();

/* ===== 04_v18.js ===== */
/* v18: model bazli gercek fiyat gosterimi + drone combo notu */
(function(){
  if (window.__bgV18) return; window.__bgV18 = 1;
  var PRICE = {"Canon|EOS 1100D":1750,"Canon|EOS-1D Mark IV":2500,"Canon|EOS-1Ds Mark III":2500,"Canon|EOS-1D X":2500,"Canon|EOS-1D X Mark II":2500,"Canon|EOS-1D X Mark III":2500,"Canon|EOS 250D (200D Mark II)":1750,"Canon|EOS 300X":1750,"Canon|EOS 40D":2000,"Canon|EOS 500D":1750,"Canon|EOS 50D":2000,"Canon|EOS 550D":1750,"Canon|EOS 5D":2000,"Canon|EOS 5D Mark II":2000,"Canon|EOS 5D Mark III":2000,"Canon|EOS 5D Mark IV":2000,"Canon|EOS 5DS R":2000,"Canon|EOS 600D":1750,"Canon|EOS 60D":2000,"Canon|EOS 650D":1750,"Canon|EOS 6D":2000,"Canon|EOS 6D Mark II":2000,"Canon|EOS 700D (T5i)":1750,"Canon|EOS 70D":2000,"Canon|EOS 750D (T6i)":1750,"Canon|EOS 77D":2000,"Canon|EOS 7D":2000,"Canon|EOS 7D Mark II":2000,"Canon|EOS 800D":1750,"Canon|EOS 80D":2000,"Canon|EOS 90D":2000,"Canon|EOS C50":2500,"Canon|EOS M":1750,"Canon|EOS M10":1750,"Canon|EOS M3":1750,"Canon|EOS M5":1750,"Canon|EOS M50 / M50 Mark II":1750,"Canon|EOS M6":1750,"Canon|EOS M6 Mark II":1750,"Canon|EOS R":2000,"Canon|EOS R1":2500,"Canon|EOS R10":2000,"Canon|EOS R100":2000,"Canon|EOS R3":2500,"Canon|EOS R5":2000,"Canon|EOS R5 Mark II":2000,"Canon|EOS R50":2000,"Canon|EOS R50 V":2000,"Canon|EOS R5 C":2000,"Canon|EOS R6":2000,"Canon|EOS R6 Mark II":2000,"Canon|EOS R6 Mark III":2000,"Canon|EOS R6 V":2000,"Canon|EOS R7":2000,"Canon|EOS R8":2000,"Canon|EOS 1300D (Rebel T6)":1750,"Canon|EOS 1500D (Rebel T7)":1750,"Canon|EOS RP":2000,"Canon|PowerShot G7 X Mark II":1750,"Sony|Alpha A7C II":2000,"Sony|Alpha 1":2000,"Sony|Alpha 9 III":2000,"Sony|Alpha A5100":1750,"Sony|Alpha A6000":2000,"Sony|Alpha A6100":2000,"Sony|Alpha A6300":2000,"Sony|Alpha A6400":2000,"Sony|Alpha A6500":2000,"Sony|Alpha A6600":2000,"Sony|Alpha A6700":2000,"Sony|Alpha A7 / A7R / A7S":2000,"Sony|Alpha A7 II / A7R II":2000,"Sony|Alpha A7 III / A7R III":2000,"Sony|Alpha A7 IV":2000,"Sony|Alpha A7 V":2000,"Sony|Alpha A7C":2000,"Sony|Alpha A7R IV":2000,"Sony|Alpha A7R V":2000,"Sony|Alpha A7R VI":2000,"Sony|Alpha A7S II":2000,"Sony|Alpha A7S III":2000,"Sony|Alpha A9":2000,"Sony|Alpha A9 II":2000,"Sony|Alpha A99 II":2000,"Sony|Alpha NEX-5":1750,"Sony|Alpha NEX-5R":1750,"Sony|Alpha NEX-6":1750,"Sony|Alpha NEX-7":1750,"Sony|Alpha NEX-C3":1750,"Sony|ZV-E10":2000,"Sony|RX100 III":1750,"Sony|RX100 IV":1750,"Sony|RX100 VI":1750,"Sony|RX100 VII":1750,"Sony|FX2":2000,"Sony|FX3":2000,"Sony|FX30":2000,"Sony|FX5":2000,"Sony|FX6":2500,"Sony|RX10 III":2500,"Sony|RX100":1750,"Sony|WX500":2000,"Sony|ZV-1":1750,"Sony|ZV-1 II":1750,"Sony|ZV-E1":2000,"Sony|ZV-E10 II":2000,"Nikon|Coolpix A900":2000,"Nikon|D200":2000,"Nikon|D3":2500,"Nikon|D300":2000,"Nikon|D300S":2000,"Nikon|D3100":1750,"Nikon|D3300":1750,"Nikon|D3500":1750,"Nikon|D3s":2500,"Nikon|D4":2500,"Nikon|D4s":2500,"Nikon|D5":2500,"Nikon|D500":2000,"Nikon|D5200":1750,"Nikon|D5300":1750,"Nikon|D5600":1750,"Nikon|D600 / D610":2000,"Nikon|D700":2000,"Nikon|D7000":2000,"Nikon|D7100 / D7200":2000,"Nikon|D750":2000,"Nikon|D7500":2000,"Nikon|D780":2000,"Nikon|D80":2000,"Nikon|D800":2000,"Nikon|D800E":2000,"Nikon|D810":2000,"Nikon|D850":2000,"Nikon|D90":2000,"Nikon|Df":2000,"Nikon|F3":2000,"Nikon|Z30":1750,"Nikon|Z5":2000,"Nikon|Z5 II":2000,"Nikon|Z50":2000,"Nikon|Z50 II":2000,"Nikon|Z6 / Z7":2000,"Nikon|Z6 II / Z7 II":2000,"Nikon|Z6 III":2000,"Nikon|Z8":2500,"Nikon|Z9":2500,"Nikon|Zf":2000,"Nikon|ZR":2000,"Fujifilm|GFX100":2500,"Fujifilm|GFX100S":2500,"Fujifilm|GFX 50S":2000,"Fujifilm|X-A10":1750,"Fujifilm|X-A2":1750,"Fujifilm|X-A20":1750,"Fujifilm|X-A20 Pro":1750,"Fujifilm|X-A3":1750,"Fujifilm|X-A5":1750,"Fujifilm|X-E1":2000,"Fujifilm|X-E2":2000,"Fujifilm|X-E2s":2000,"Fujifilm|X-E3":2000,"Fujifilm|X-E4":2000,"Fujifilm|X-H1":2000,"Fujifilm|X-H2S":2000,"Fujifilm|X-Pro1":2000,"Fujifilm|X-Pro2":2000,"Fujifilm|X-Pro3":2000,"Fujifilm|X-S10":2000,"Fujifilm|X-T1":2000,"Fujifilm|X-T10":1750,"Fujifilm|X-T100":2000,"Fujifilm|X-T2":2000,"Fujifilm|X-T20":1750,"Fujifilm|X-T200":2000,"Fujifilm|X-T3":2000,"Fujifilm|X-T30":1750,"Fujifilm|X-T30 II":1750,"Fujifilm|X-T3a":2000,"Fujifilm|X-T4":2000,"Fujifilm|X-T4a":2000,"Fujifilm|X-T5":2000,"Fujifilm|X100":1750,"Fujifilm|X100F":1750,"Fujifilm|X100V":1750,"Fujifilm|X100VI":1750,"Panasonic|Lumix DC-G9":2000,"Panasonic|Lumix DC-S1R":2000,"Panasonic|Lumix DC-S5":2000,"Panasonic|Lumix DMC-GF1 Pro":1750,"Panasonic|Lumix DMC-GH2":2000,"Panasonic|Lumix DMC-GH4":2000,"Panasonic|Lumix GH5":2000,"Panasonic|Lumix GH6":2000,"Panasonic|Lumix S1H":2000,"Panasonic|Lumix S5 II / S5 IIX":2000,"Panasonic|Lumix TZ200":1750,"Leica|Q2":2000,"Leica|SL2":2000,"Olympus|OM-D E-M1X":2000,"Olympus|PEN-F":2000,"Ricoh|GR III":1750,"Ricoh|GR IV":1750,"Blackmagic|Pocket Cinema Camera 6K":2000,"Canon|EF 100-400mm f4.5-5.6 L IS II USM":2000,"Canon|EF 100-400mm f4.5-5.6 L IS USM (Mark I)":2000,"Canon|EF 100mm f2 USM":1500,"Canon|EF 100mm F2.8 IS USM":1500,"Canon|EF 100mm f2.8L Macro IS USM":1500,"Canon|EF 11-24mm F4 L USM":1250,"Canon|EF 135mm f2L USM":1500,"Canon|EF 16-35mm F2.8 L II USM":1250,"Canon|EF 16-35mm F2.8 L III USM":1250,"Canon|EF 16-35mm F2.8 L USM (Mark I)":1250,"Canon|EF 16-35mm F4 L IS USM":1250,"Canon|EF 17-35mm f2.8":1250,"Canon|EF 17-35mm f2.8 L USM":1250,"Canon|EF 17-40mm F4 L USM":1250,"Canon|EF 18-135mm F3.5-5.6 IS STM":1500,"Canon|EF 20-35mm F3.5-4.5 USM":1250,"Canon|EF 200mm f2.8L II USM":2000,"Canon|EF 20mm F1.8 USM":1250,"Canon|EF 20mm F2.8 USM":1250,"Canon|EF 24-105mm f3.5-5.6 IS STM":1500,"Canon|EF 24-105mm F4 L IS II USM":1500,"Canon|EF 24-105mm F4 L IS USM":1500,"Canon|EF 24-70mm F2.8 L I USM":1500,"Canon|EF 24-70mm F2.8 L II USM":1500,"Canon|EF 24-70mm F4 L IS USM":1500,"Canon|EF 24mm f2.8 IS USM":1250,"Canon|EF 28-105mm f3.5-4.5 II USM":1500,"Canon|EF 28-135mm f3.5-5.6 IS USM":1500,"Canon|EF 28-135mm F3.5-5.6 USM":1500,"Canon|EF 28-200mm F3.5-5.6 USM":1500,"Canon|EF 28-70mm f2.8L USM":1500,"Canon|EF 28-80mm F3.5-5.6 V USM":1500,"Canon|EF 35-80mm f4-5.6 II":1500,"Canon|EF 35mm f1.4L II USM":1250,"Canon|EF 35mm f1.4L USM":1250,"Canon|EF 35mm f2 (Non IS)":1250,"Canon|EF 35mm f2 IS USM":1250,"Canon|EF 50mm F1.8 II":1250,"Canon|EF 50mm F1.2 L USM":1250,"Canon|EF 50mm F1.4 USM":1250,"Canon|EF 50mm F1.8 STM":1250,"Canon|EF 70-200mm F2.8 L IS I USM":1500,"Canon|EF 70-200mm F2.8 L IS II / III USM":1500,"Canon|EF 70-200mm F2.8 non IS L USM":1500,"Canon|EF 70-200mm F4 IS USM":1500,"Canon|EF 70-200mm F4 L IS USM":1500,"Canon|EF 70-200mm F4 L USM (non IS)":1500,"Canon|EF 70-300mm F4-5.6 L IS USM":2000,"Canon|EF 70-300mm f4-5.6L IS II USM":2000,"Canon|EF 75-300mm f4-5.6 II":2000,"Canon|EF 75-300mm f4-5.6 III USM":2000,"Canon|EF 75-300mm f4-5.6 IS USM":2000,"Canon|EF 8-15mm F4 L Fisheye USM":1250,"Canon|EF 85mm f1.2 L II USM":1500,"Canon|EF 85mm F1.2 L USM":1500,"Canon|EF 85mm f1.4L IS USM":1500,"Canon|EF 85mm f1.8 USM":1500,"Canon|EF-M 15-45mm F3.5-6.3 IS STM":1250,"Canon|EF-M 18-150mm F3.5-6.3 IS STM":1500,"Canon|EF-M 18-55mm F3.5-5.6 IS STM":1250,"Canon|EF-M 22mm f2 STM":1250,"Canon|EF-M 55-200mm f4.5-6.3 IS STM":1500,"Canon|EF-S 10-18mm F4.5-5.6 IS STM":1250,"Canon|EF-S 10-22mm f3.5-4.5 USM":1250,"Canon|EF-S 17-55mm F2.8 IS USM":1750,"Canon|EF-S 17-85mm f4-5.6 IS USM":1500,"Canon|EF-S 18-135mm F3.5-5.6 IS STM":1500,"Canon|EF-S 18-135mm Nano USM":1500,"Canon|EF-S 18-200mm F3.5-5.6 IS":1500,"Canon|EF-S 18-55mm":1500,"Canon|EF-S 18-55mm F3.5-5.6 II":1250,"Canon|EF-S 18-55mm F3.5-5.6 IS II":1250,"Canon|EF-S 18-55mm F3.5-5.6 IS STM":1250,"Canon|EF-S 55-250mm f4-5.6 IS II":1500,"Canon|EF-S 55-250mm f4-5.6 IS STM":1500,"Canon|Fisheye EF 15mm f2.8":1250,"Canon|Mount Adapter EF-EOS M":1000,"Canon|Mount Adapter EF-EOS R":1000,"Canon|RF 100-400mm F5.6-8 IS USM":2000,"Canon|RF 100-500mm f4.5-7.1 L IS USM":2000,"Canon|RF 100mm f2.8L Macro IS USM":1500,"Canon|RF 15-35mm F2.8 L IS USM":1250,"Canon|RF 18-150mm F3.5-6.3 IS STM":1500,"Canon|RF 24-105mm f2.8 L IS USM Z":1500,"Canon|RF 24-105mm F4 L IS USM":1500,"Canon|RF 24-105mm F4-7.1 IS STM":1500,"Canon|RF 24-105mm F4-7.1 IS STM Macro":1500,"Canon|RF 24-240mm f4-6.3 IS USM":1500,"Canon|RF 24-70mm F2.8 L IS USM":1500,"Canon|RF 28-70mm f2 L USM":1500,"Canon|RF 28-70mm F2.8 IS STM":1500,"Canon|RF 35mm F1.4 L VCM":1250,"Canon|RF 35mm f1.8 IS Macro STM":1250,"Canon|RF 50mm F1.2 L USM":1250,"Canon|RF 50mm F1.4 L VCM":1250,"Canon|RF 50mm F1.8 STM":1250,"Canon|RF 70-200mm F2.8 L IS USM":1500,"Canon|RF 70-200mm F2.8L IS USM Z":1500,"Canon|RF 70-200mm F4 L IS USM":1500,"Canon|RF 85mm F1.2 L USM":1500,"Canon|RF 85mm f1.4L VCM":1500,"Canon|RF 85mm F2 Macro IS STM":1500,"Canon|RF-S 14-30mm F4-6.3 IS STM PZ":1250,"Canon|RF-S 18-150mm F3.5-6.3 IS STM":1500,"Nikon|14-24mm f2.8 Nano":1750,"Nikon|18-35mm f3.5-4.5D":1250,"Nikon|18-55mm F3.5-5.6G II VR":1250,"Nikon|18-55mm f3.5-5.6G VR DX":1250,"Nikon|200-400mm F4 VR & VR II":2000,"Nikon|24-120mm f4 ED":1500,"Nikon|24-70mm F2.8 S":1750,"Nikon|24-70mm F2.8 VR Nano":1750,"Nikon|24-70mm Nano":1500,"Nikon|24-70mm Nano Mark 2":1500,"Nikon|24-85mm f2.8D":1750,"Nikon|24mm f1.4":1500,"Nikon|24mm F1.8 Nano":1250,"Nikon|28-300mm F3.5-5.6":1500,"Nikon|28-70mm 2.8":1500,"Nikon|28-70mm F3.5-4.5D":1500,"Nikon|28mm F1.8 N":1250,"Nikon|300mm F4D AF-S":3000,"Nikon|35mm f1.4 N":1500,"Nikon|35mm F1.8G AF-S ED":1250,"Nikon|50mm F1.8G AF-S":1250,"Nikon|60mm f2.8 N ED":1250,"Nikon|70-200mm F2.8 FL (VR III)":1750,"Nikon|70-200mm F2.8 VR I":1750,"Nikon|70-200mm F2.8 VR II":1750,"Nikon|70-200mm F2.8E FL ED AF-S VR":1750,"Nikon|70-200mm F2.8G AF-S ED VR I":1750,"Nikon|70-200mm F2.8G AF-S ED VR II":1750,"Nikon|70-300mm f4.5-6.3G ED DX":2000,"Nikon|70-300mm VR AF-P f4.5-6.3 DX ED":2000,"Nikon|80-200mm F2.8 II AF":1750,"Nikon|80-200mm F2.8 III":1750,"Nikon|80-400mm F4.5-5.6 VR":2000,"Nikon|80-400mm f4.5-5.6G AF-S ED VR Nano":2000,"Nikon|85mm F1.4 Nano":1500,"Nikon|85mm F1.4G AF-S":1500,"Nikon|85mm F1.8 S":1500,"Nikon|85mm F1.8G AF-S":1500,"Nikon|AF 50mm f1.8D":1250,"Nikon|AF 80-200mm F2.8D II":1500,"Nikon|AF 80-200mm f2.8D III":1500,"Nikon|AF Micro 105mm 2.8D":1500,"Nikon|AF NIKKOR 28-105mm F3.5-4.5D":1500,"Nikon|AF NIKKOR 28-70 f3.5-4.5 D":1500,"Nikon|AF NIKKOR 35mm F2 D":1250,"Nikon|AF Nikkor 50mm f1.4 D":1500,"Nikon|AF Nikkor 85mm F1.4D IF":1500,"Nikon|AF Nikkor 85mm f1.8D":1500,"Nikon|AF-S 105mm 1.4 Nano":1500,"Nikon|AF-S 105mm 2.8G VR":1500,"Nikon|AF-S 105mm F1.4E ED Nano":1750,"Nikon|AF-S 105mm F2.8 VR Micro Nano":1500,"Nikon|AF-S 14-24mm f2.8G ED":1750,"Nikon|AF-S 16-35mm f4 VR Nano":1500,"Nikon|AF-S 16-35mm f4G ED VR":1500,"Nikon|AF-S 17-35mm f2.8D IF-ED":1750,"Nikon|AF-S 18-105mm F3.5-5.6 G ED VR DX NIKKOR":1500,"Nikon|AF-S 18-200mm f3.5-5.6G ED VR II":1500,"Nikon|AF-S 200-400mm f4G ED VR":2000,"Nikon|AF-S 200-500mm f5.6 ED VR":2000,"Nikon|AF-S 20mm f1.8G ED Nano":1250,"Nikon|AF-S 24-120mm F4G ED VR Nano":1500,"Nikon|AF-S 24mm f1.4G ED Nano":1500,"Nikon|AF-S 28-70mm F2.8D ED":1750,"Nikon|AF-S 28mm F1.4E ED Nano":1500,"Nikon|AF-S 28mm f1.8G Nano":1250,"Nikon|AF-S 300mm f2.8 G ED VR":3000,"Nikon|AF-S 300mm f4 D IF-ED":3000,"Nikon|AF-S 35mm F1.4G Nano":1500,"Nikon|AF-S 50mm F1.8G":1250,"Nikon|AF-S 58mm":1500,"Nikon|AF-S 70-200mm f2.8E FL ED VR":1750,"Nikon|AF-S 70-200mm f2.8G ED VR":1750,"Nikon|AF-S 70-200mm f2.8G ED VR II":1750,"Nikon|AF-S 70-200mm f4G":1500,"Nikon|AF-S 8-15mm 3.5-4.5 ED":1500,"Nikon|AF-S 85mm f1.4G Nano":1500,"Nikon|AF-S DX 17-55mm f2.8G ED":1750,"Nikon|AF-S DX 18-105mm 3.5-5.6 ED":1500,"Nikon|AF-S DX 18-140mm f3.5-5.6G ED VR":1500,"Nikon|AF-S DX 55-300mm F4.5-5.6 G ED VR":2000,"Nikon|AF-S DX NIKKOR 18-140 F3.5-5.6 G ED VR":1500,"Nikon|AF-S NIKKOR 200-500mm f5.6E ED VR":2000,"Nikon|AF-S NIKKOR 24-70mm F2.8E ED VR":1750,"Nikon|AF-S NIKKOR 24-85mm f3.5-4.5G ED VR":1500,"Nikon|AF-S NIKKOR 24mm f1.8G ED":1250,"Nikon|AF-S NIKKOR 28-300mm f3.5-5.6 G ED VR":1500,"Nikon|AF-S NIKKOR 35mm F1.8G ED FX":1250,"Nikon|AF-S NIKKOR 50mm f1.4 G":1500,"Nikon|AF-S NIKKOR 58mm f1.4G Nano":1500,"Nikon|AF-S NIKKOR 85mm f1.8 G":1500,"Nikon|F 80-200mm 2.8":1500,"Nikon|FTZ Mount Adapter":1000,"Nikon|Nikkor AF 70-210mm F4":1500,"Nikon|Nikkor Z 24-120mm f4 S":1500,"Nikon|NIKKOR Z 24-70mm F2.8 S II":1750,"Nikon|NIKKOR Z 35mm F1.2 S":1750,"Nikon|Nikkor Z 35mm F1.4":1500,"Nikon|NIKKOR Z 40mm F2":1250,"Nikon|NIKKOR Z 50mm f1.2 S":1750,"Nikon|Nikkor Z 50mm F1.4":1500,"Nikon|NIKKOR Z 50mm f1.8 S":1250,"Nikon|Nikkor Z 70-180mm F2.8":1750,"Nikon|NIKKOR Z 800mm f6.3 VR S":3000,"Nikon|NIKKOR Z 85mm F1.2 S":1750,"Nikon|NIKKOR Z DX 18-140mm f3.5-6.3 VR":1500,"Nikon|Z 14-24mm f2.8 S":1750,"Nikon|Z 14-30mm f4 S":1500,"Nikon|Z 20mm f1.8 S":1250,"Nikon|Z 24-70mm f2.8 S":1750,"Nikon|Z 24-70mm f4 S":1500,"Nikon|Z 24mm f1.8 S":1250,"Nikon|Z 28-75mm f2.8 S":1750,"Nikon|Z 35mm f1.8 S":1250,"Nikon|Z 70-200mm f2.8 VR S":1750,"Nikon|Z 85mm f1.8 S":1500,"Sony|12-24mm F4 G":1500,"Sony|135mm F1.8 Carl Zeiss Sonnar":1750,"Sony|16-35mm F2.8 ZA":1750,"Sony|16-35mm F4 CZ":1500,"Sony|16-50mm kit":1250,"Sony|16-70mm F4":1500,"Sony|18-105mm F4":1500,"Sony|18-55mm f3.5-5.6":1250,"Sony|24-240mm 3.5-6.3":1500,"Sony|24-70mm f2.8 GM":1750,"Sony|24-70mm F4":1500,"Sony|24-70mm f4 Zeiss":1500,"Sony|24mm F1.4 GM":1500,"Sony|24mm f2":1250,"Sony|32mm f1.8 Zeiss Touit":1250,"Sony|35mm f2.8":1250,"Sony|50mm 1.4 Zeiss Planar":1500,"Sony|50mm F1.8 OSS SEL":1250,"Sony|50mm f2.8 Macro":1250,"Sony|55mm f1.8 ZA":1250,"Sony|70-300mm F4":2000,"Sony|85mm F1.4 ZA Planar":1500,"Sony|90mm Macro":1500,"Sony|Carl Zeiss Planar T 85mm f1.4 ZA":1500,"Sony|Distagon T FE 35mm f1.4 ZA":1500,"Sony|E 10-18mm F4 OSS":1500,"Sony|E 11mm f/1.8 (SEL11F18)":1250,"Sony|E 18-135mm F3.5-5.6 OSS":1500,"Sony|E 18-200mm F3.5-6.3 OSS LE":1500,"Sony|E 35mm F1.8 OSS (SEL35F18)":1250,"Sony|E 55-210mm F4.5-6.3 OSS":1500,"Sony|E PZ 16-50mm F3.5-5.6 OSS":1250,"Sony|E PZ 18-105mm F4 G OSS":1500,"Sony|FE 100-400mm f4.5-5.6 GM OSS":2000,"Sony|FE 100mm f2.8 GM":1500,"Sony|FE 100mm F2.8 STF GM OSS":1500,"Sony|135mm F1.8 ZA (SAL, A-mount)":1750,"Sony|FE 135mm F1.8 GM":1750,"Sony|FE 14mm F1.8 GM":1250,"Sony|FE 16-25mm F2.8 G":1750,"Sony|FE 16-35mm F2.8 GM":1750,"Sony|FE 16-35mm F2.8 GM II":1750,"Sony|FE 200-600mm f5.6-6.3 G OSS":2000,"Sony|FE 20mm F1.8 G":1250,"Sony|FE 24-105mm F4 G OSS":1500,"Sony|FE 24-240mm f3.5-6.3 OSS":1500,"Sony|FE 24-50mm F2.8 G":1750,"Sony|FE 24-70mm F2.8 GM":1750,"Sony|FE 24-70mm f2.8 GM II":1750,"Sony|FE 24mm F1.4 GM":1500,"Sony|FE 28-70mm F2 GM":1750,"Sony|FE 28-70mm f3.5-5.6 OSS":1500,"Sony|FE 28mm F2":1250,"Sony|FE 35mm F1.4 GM":1500,"Sony|FE 35mm F1.8":1250,"Sony|FE 400mm F2.8 GM OSS":3000,"Sony|FE 50-150mm F2 GM":1750,"Sony|FE 50mm f1.2 GM":1750,"Sony|FE 50mm F1.4 GM":1500,"Sony|FE 50mm F1.8":1250,"Sony|FE 50mm F2.8 Macro":1250,"Sony|FE 55mm F1.8":1250,"Sony|FE 70-200mm F2.8 GM OSS":1750,"Sony|FE 70-200mm f2.8 GM OSS II":1750,"Sony|FE 70-200mm F4 G OSS":1500,"Sony|FE 70-300mm F4.5-5.6 G OSS":2000,"Sony|FE 85mm F1.4 GM":1500,"Sony|FE 85mm F1.4 GM II":1500,"Sony|FE 85mm F1.8":1500,"Sony|FE 90mm F2.8 Macro":1500,"Sony|FE Carl Zeiss 24-70mm F4 ZA OSS Vario-Tessar T":1500,"Sony|FE PZ 16-35mm F4 G":1500,"Sony|FE PZ 28-135mm F4 G OSS":1500,"Sony|Planar T FE 50mm F1.4 ZA":1500,"Sony|Sonnar 135mm F1.8":1750,"Sony|Sonnar T FE 35mm f2.8 ZA":1250,"Sony|Zeiss Sonnar 90mm f2.8":1500,"Sigma|100-400mm F5-6.3 DG DN OS for Sony E":2000,"Sigma|105mm F1.4 Art":1750,"Sigma|105mm f1.4 DG HSM Art for Sony E":1750,"Sigma|12-24mm f4 DG HSM Art for Canon":1500,"Sigma|135mm F1.8 Art (Canon/Nikon)":1750,"Sigma|135mm f1.8 DG HSM Art for Sony E-Mount":1750,"Sigma|14-24mm F2.8 Art (Sony)":1750,"Sigma|14-24mm f2.8 DG DN Art For Sony E":1750,"Sigma|14-24mm F2.8 DG HSM Art for Canon":1750,"Sigma|14mm f1.8 DG HSM Art for Sony E":1250,"Sigma|15-30mm":1500,"Sigma|150-500mm":2000,"Sigma|150-500mm APO HSM":2000,"Sigma|150-500mm F5-6.3 DG OS HSM":2000,"Sigma|150-600mm F5-6.3 DG OS HSM Sports Lens":2000,"Sigma|150-600mm F5-6.3 DG Sport":2000,"Sigma|16-28mm f2.8 DG DN for Sony E":1750,"Sigma|16-300mm F3.5-6.7 DC OS":1500,"Sigma|16mm f/1.4 DC DN Contemporary For Sony":1500,"Sigma|16mm f1.4":1500,"Sigma|17-35 mm F2.8-F4.0 EX DG HSM":1750,"Sigma|17-40mm F1.8 DC ART Fujifilm":1750,"Sigma|17-50mm F2.8 EX DC OS HSM":1750,"Sigma|17-70mm f2.8-4.5 DC HSM":1500,"Sigma|18-200 mm f3.5-6.3 DC OS":1500,"Sigma|18-35mm f1.8 DC HSM ART":1750,"Sigma|18-50mm f2.8 DC DN Contemporary for Sony":1750,"Sigma|20mm f1.4 DG HSM Art Lens for Canon EF":1500,"Sigma|20mm F1.8 EX DG":1250,"Sigma|20mm f1.8 EX DG ASP RF":1250,"Sigma|24-105mm F4 DG OS HSM Art for Canon, Nikon":1500,"Sigma|24-35mm Art (Canon/Nikon)":1500,"Sigma|24-35mm f2 Art":1750,"Sigma|24-70mm F2.8 Art (Sony)":1750,"Sigma|24-70mm F2.8 DG DN Art for Sony E, L-Mount":1750,"Sigma|24-70mm f2.8 DG DN II Art (Sony E)":1750,"Sigma|24-70mm f2.8 DG OS HSM Art for Canon":1750,"Sigma|24-70mm f2.8 EX DG Macro":1750,"Sigma|24mm F1.4 Art (Sony)":1500,"Sigma|24mm f1.4 DG DN Art":1500,"Sigma|24mm F1.4 DG HSM Art":1500,"Sigma|28-105mm f2.8 DG DN (Art) for Sony E":1750,"Sigma|28-300mm f3.5-6.3":1500,"Sigma|28-45mm f1.8 DG DN Art for Sony E":1750,"Sigma|28-70mm F2.8 DG DN":1750,"Sigma|30mm DC HSM Art (Canon)":1500,"Sigma|30mm F1.4 (Sony)":1500,"Sigma|30mm F1.4 DC DN for Sony E":1500,"Sigma|30mm f1.4 DC HSM Art":1500,"Sigma|30mm F2.8 (Sony)":1250,"Sigma|30mm f2.8 EX DN For Sony E":1250,"Sigma|35mm F1.2 Art (Sony)":1750,"Sigma|35mm f1.2 DG DN Art For Sony E":1750,"Sigma|35mm F1.4 Art (Canon/Nikon)":1500,"Sigma|35mm f1.4 DG DN Art For Sony E":1500,"Sigma|35mm f1.4 DG DN II Art Sony E":1500,"Sigma|35mm f1.4 DG HSM Art Lens for Sony E":1500,"Sigma|50-500mm F4.5-6.3 APO DG OS HSM":2000,"Sigma|50mm F1.4 DG DN Art":1500,"Sigma|50mm F1.4 DG HSM Art For Sony E":1500,"Sigma|50mm F1.4 DG HSM For Canon, Nikon":1500,"Sigma|56mm f1.4 DC DN":1500,"Sigma|65mm f2 DG DN Contemporary for Sony E":1500,"Sigma|70-200mm f2.8 APO EX DG OS HSM":1750,"Sigma|70-200mm f2.8 DC HSM":1750,"Sigma|70-200mm f2.8 DG DN":1750,"Sigma|70-200mm f2.8 EX DG HSM II Macro":1750,"Sigma|70mm f2.8 DG Macro Art for Sony E-mount":1500,"Sigma|85mm F1.4 Art (Canon/Nikon)":1500,"Sigma|85mm F1.4 Art (Sony)":1500,"Sigma|85mm f1.4 DG DN Art for Sony E":1500,"Sigma|APO Macro 150mm F2.8 EX DG OS HSM Lens":2000,"Sigma|MC-11 Mount Converter Lens Adapter":1000,"Tamron|150-500mm F5-6.7 Di III VC VXD For Sony E":2000,"Tamron|17-28mm F2.8 Di III RXD for Sony":1750,"Tamron|17-35mm F2.8-4 DI OSD":1250,"Tamron|17-70mm f2.8 Di III-A VC RXD for Sony E":1750,"Tamron|18-200mm":1500,"Tamron|19-35mm f3.5-4.5":1250,"Tamron|24-70mm F2.8 Di VC USD G2":1750,"Tamron|24mm F2.8":1250,"Tamron|24mm F2.8 DI III OSD":1250,"Tamron|28-200mm F2.8-5.6 Di III RXD for Sony E":1500,"Tamron|28-300mm VC (Nikon)":1500,"Tamron|28-75mm (Canon/Nikon)":1500,"Tamron|28-75mm f2.8 Di III VXD G2 for Sony E":1750,"Tamron|28-75mm F2.8 for Sony":1750,"Tamron|35-150mm f2-2.8 Di III VXD for Sony E":1500,"Tamron|35mm Di III OSD M12":1500,"Tamron|70-180mm F2.8 (Sony)":1750,"Tamron|70-200mm 2.8 Macro":1500,"Tamron|70-200mm f2.8 DI VC USD G1":1750,"Tamron|70-300mm F4.5-6.3 Di III RXD for Sony E":2000,"Tamron|85mm f1.8 Di VC":1500,"Tamron|AF 28-300mm F3.5-6.3 XR Di LD":1500,"Tamron|AF 28-75mm f2.8 XR Di LD":1500,"Tamron|SP 24-70mm f2.8 Di VC G1":1750,"Tamron|SP 35mm F1.4 DI USD (Nikon)":1500,"Tamron|SP 35mm f1.8 DI VC USD":1250,"Tamron|SP 45mm f1.8 DI VC USD (Canon)":1250,"Tamron|SP 70-200mm F2.8 Di VC G2 For Canon, Nikon":1750,"Tamron|SP AF 17-50mm F2.8 VC":1250,"Tamron|SP AF 17-50mm F2.8 XR Di II LD":1250,"Fujifilm|Fujinon XF 23mm f2 R WR":1250,"Fujifilm|Fujinon XF 60mm f2.4 R Macro":1250,"Fujifilm|GF 110mm f2 R LM WR":1500,"Fujifilm|GF 120mm f4 Macro R LM OIS WR":1500,"Fujifilm|GF 23mm f4 R LM WR":1250,"Fujifilm|GF 250mm f4 R LM OIS WR":2000,"Fujifilm|GF 32-64mm f4 R LM WR":1500,"Fujifilm|GF 45-100mm f4 R LM OIS WR":1500,"Fujifilm|XC 15-45mm f3.5-5.6 OIS PZ":1250,"Fujifilm|XC 16-50mm F3.5-5.6 OIS":1250,"Fujifilm|XC 16-50mm F3.5-5.6 OIS II":1250,"Fujifilm|XC 50-230mm f4.5-6.7 OIS":1500,"Fujifilm|XF 10-24mm f4 R OIS":1250,"Fujifilm|XF 16-55mm f2.8 R LM WR":1250,"Fujifilm|XF 16-80mm f4 R OIS WR":1500,"Fujifilm|XF 16mm f1.4 R WR":1250,"Fujifilm|XF 18-55mm F2.8-4 R LM OIS":1250,"Fujifilm|XF 23mm f1.4 R":1250,"Fujifilm|XF 23mm F1.4 R LM WR II":1250,"Fujifilm|XF 33mm f1.4 R LM WR":1250,"Fujifilm|XF 35mm f1.4 R":1250,"Fujifilm|XF 50-140mm F2.8 R LM OIS WR":1500,"Fujifilm|XF 50mm f1.0 WR":1250,"Fujifilm|XF 56mm f1.2 R":1250,"Fujifilm|XF 56mm f1.2 R APD":1250,"Fujifilm|XF 56mm f1.2 R WR Mark II":1250,"Fujifilm|XF 90mm f2 R LM WR":1500,"Samyang|(Rokinon) 14mm f2.8 IF ED UMC":1250,"Samyang|(Rokinon) 85mm f1.4 IF MC Aspherical":1500,"Samyang|12mm f2.0":1250,"Samyang|12mm F2.8 ED AS NCS Fisheye":1250,"Samyang|135mm F2.0 ED UMC for Canon":1500,"Samyang|14mm f2.8":1250,"Samyang|35mm 1.5":1500,"Samyang|35mm F1.4 PFE":1500,"Samyang|AF 14mm f2.8 FE":1250,"Samyang|AF 24mm F2.8 FE":1250,"Samyang|AF 35mm F1.4 FE II":1250,"Samyang|AF 35mm F1.8 FE":1250,"Samyang|AF 35mm f2.8":1250,"Samyang|AF 50mm F1.4 II":1250,"Samyang|AF 85mm F1.4 E Mount For Sony":1500,"Samyang|AF 85mm F1.4 EF for Canon":1500,"Samyang|AF 85mm F1.4 FE II for Sony E":1500,"Samyang|ED 12mm f2.8":1250,"Samyang|FE 35mm F1.4 AF":1500,"Samyang|FE 50mm f1.8":1250,"Viltrox|56mm F1.4 XF":1500,"Viltrox|85mm F1.8 RF For Canon":1500,"Viltrox|AF 24mm f1.8 Z for Nikon Z":1250,"Viltrox|AF 33mm F1.4 XF":1250,"Viltrox|AF 35mm f1.8 Z Lens for Nikon Z":1250,"Viltrox|AF 50mm f1.8 FE for Sony E":1250,"Viltrox|AF 50mm f1.8 Z for Nikon Z":1250,"Viltrox|AF 56mm F1.4 E for Sony E":1250,"Viltrox|AF 85mm F1.4 Pro (Sony E)":1500,"Viltrox|AF 85mm F1.4 Pro Z":1500,"Viltrox|AF 85mm f1.8 (Nikon Z)":1500,"Viltrox|AF 85mm f1.8 II XF for Fujifilm":1500,"Viltrox|AF 85mm f1.8 Lens for Nikon Z":1500,"Viltrox|AF 85mm f1.8 XF II For Sony FE":1500,"Viltrox|EF-EOS R Lens Mount Adapter for Canon":1000,"Viltrox|EF-FX1 Lens Mount Adapter for Canon":1000,"Viltrox|EF-R2 Lens Mount Adapter for Canon":1000,"Panasonic|Leica DG Nocticron 42.5mm F1.2 ASPH OIS":1750,"Panasonic|Leica DG Vario-Elmarit 12-60mm f2.8-4 ASPH":1500,"Panasonic|Lumix 42.5mm f1.2":1750,"Panasonic|Lumix S 24-105mm F4 Macro O.I.S":1500,"Panasonic|Lumix S 24mm F1.8":1250,"Panasonic|Lumix S 35mm F1.8":1250,"Panasonic|Lumix S 50mm F1.8":1250,"Panasonic|Lumix S Pro 50mm f1.4":1500,"Minolta|AF 135mm F2.8":1500,"Minolta|AF 200mm":2000,"Minolta|AF 200mm f2.8 APO G":2000,"Minolta|AF 24-85mm":1500,"Minolta|AF 24-85mm F3.5-4.5 A-mount":1500,"Minolta|AF 50mm f2.8 Macro A-mount":1250,"Minolta|MD 135mm f3.5":1500,"Olympus|12-100mm f4":1500,"Olympus|40-150mm f2.8 Pro":1750,"Olympus|8mm f1.8":1250,"Olympus|M.Zuiko Digital ED 12-40mm f2.8 Pro":1750,"Olympus|M.Zuiko Digital ED 45mm F1.8":1250,"Zeiss|Batis 25mm F2 for Sony FE":1250,"Zeiss|Batis 40mm F2 CF for Sony":1250,"Zeiss|Batis 85mm F1.8 for Sony":1500,"Zeiss|Otus 85mm F1.4 ZE for Canon":1500,"Tokina|11-16mm":1500,"Tokina|16-28mm 2.8":1500,"Tokina|50mm 1.4 FF":1500,"Fotga|Lens Mount Adapter MD-NEX":1000,"Fotga|Minolta MD-NEX":1000,"Contax|Carl Zeiss Sonnar 90mm F2.8 G T":1500,"Leica|Summicron M 90mm F2 Leitz Canada":1500,"Metabones|Canon EF, EF-S to Sony E Mount":1000,"Pentacon|135mm f2.8":1500,"Yongnuo|YN 50mm f1.8 Lens for Nikon F":1250,"DJI|Air 2S":3000,"DJI|Air 3":3000,"DJI|Air 3S":3000,"DJI|Avata 2":3000,"DJI|Avata 360":3000,"DJI|Avata 360 Combo (Goggles N3)":3000,"DJI|FPV":3000,"DJI|Goggles 3":1500,"DJI|Goggles N3":1500,"DJI|Inspire 1":3500,"DJI|Inspire 2":3500,"DJI|Mavic 2 Pro":3000,"DJI|Mavic 3 Classic":3000,"DJI|Mavic 3 Pro":3000,"DJI|Mavic 4 Pro":3000,"DJI|Mavic Air":3000,"DJI|Mavic Air 2":3000,"DJI|Mavic Mini":2500,"DJI|Mavic Mini 2":2500,"DJI|Mavic Pro":3000,"DJI|Mini 3":2500,"DJI|Mini 3 Pro":2500,"DJI|Mini 4 Pro":2500,"DJI|Mini 5 Pro":2500,"DJI|Neo":2000,"DJI|Neo 2":2000,"DJI|Phantom 3":3500,"DJI|Phantom 3 / 4 Pro Remote Controller":1000,"DJI|Phantom 3 Pro":3500,"DJI|Phantom 4 / 4 Pro":3500,"DJI|RC":1000,"DJI|RC 2":1000,"DJI|RC Motion 3":1000,"DJI|RC Pro":1000,"DJI|RC-N1 / N2 / N3":1000,"DJI|Smart Controller":1000,"DJI|Spark":2500,"Xiaomi|FIMI X8 SE":3000,"DJI|Osmo Mobile 3":1500,"DJI|Osmo Mobile SE":1500,"DJI|Ronin-S":3000,"DJI|Ronin-SC":2500,"DJI|RS 2":3000,"DJI|RS 3":3000,"DJI|RS 3 Mini":2500,"DJI|RS 3 Pro":3000,"DJI|RS 4":3000,"DJI|RS 4 Mini":2500,"DJI|RS 4 Pro":3000,"DJI|RS 5":3000,"DJI|RSC 2":2500,"Zhiyun|Crane 2":3000,"Zhiyun|Crane Plus":1500,"Zhiyun|Smooth 4":1500,"Zhiyun|Smooth X":1500,"Zhiyun|Weebill":2500,"Zhiyun|Weebill LAB":2500,"Zhiyun|Weebill S":2500,"Feiyu|A2000":3000,"Moza|AirCross 2":2500,"Snoppa|Atom":1500,"DJI|Osmo Action 2":1000,"DJI|Osmo 360":1000,"DJI|Osmo Action 5 Pro":1000,"DJI|Osmo Action 6":1000,"DJI|Osmo Nano":1000,"DJI|Osmo Pocket":1000,"DJI|Osmo Pocket 2":1000,"DJI|Osmo Pocket 3":1000,"DJI|Osmo Pocket 4":1000,"GoPro|Hero 5":1000,"GoPro|Hero 7 Black":1000,"GoPro|Hero 7 Silver / White":1000,"GoPro|Hero 8 Black":1000,"GoPro|Hero 9 / 10 / 11 / 12":1500,"GoPro|Max":1000,"Insta360|Luna Ultra":1000,"Insta360|One X2":1000};
  var css = [
    '.pcz-price{display:none!important}',
    'html.bg-nomodel [data-bg-pprice]{font-size:0!important;line-height:0!important;color:transparent!important}',
    'html.bg-nomodel [data-bg-pprice]::before{content:"Fiyat, modelini seçince görünür";display:block;font:500 15px/1.6 Manrope,sans-serif;color:#8E8A83;padding:4px 0}',
    '.bg-incl{display:inline-flex;align-items:center;gap:6px;margin:6px 0 2px;padding:5px 10px;border:1px solid #3A3426;border-radius:999px;background:#1B1912;color:#E2C285;font:600 12px/1.3 Manrope,sans-serif}',
    '.bg-incl a{color:#F2D9A5;text-decoration:underline;text-underline-offset:2px}',
    '.bg-incl a:hover{color:#fff}'
  ].join('');
  var st = document.createElement('style'); st.id = 'bg-theme-css18'; st.textContent = css; (document.head || document.documentElement).appendChild(st);
  function fieldVal(re){
    var f = [].slice.call(document.querySelectorAll('.pcz-field')).find(function(x){ var l = x.querySelector('.pcz-label'); return l && re.test(l.textContent) && x.offsetParent !== null; });
    if (!f) return ''; var s = f.querySelector('select'); if (!s || !s.value) return '';
    var o = s.options[s.selectedIndex]; return o ? o.text.trim() : '';
  }
  function lookup(brand, model){
    if (PRICE[brand + '|' + model] != null) return PRICE[brand + '|' + model];
    for (var k in PRICE) { var i = k.indexOf('|'); if (k.slice(i + 1) === model && k.slice(0, i).split('/').indexOf(brand) >= 0) return PRICE[k]; }
    return null;
  }
  function fmt(n){ return n.toLocaleString('tr-TR') + ' ₺'; }
  /* marka+model -> cihaz sayfasi slug'i (v26 BYSLUG tablosundan) */
  var REV = null;
  function devSlug(brand, model){
    var a = window.__BG; if (!a || !a.BYSLUG) return '';
    if (!REV) { REV = {}; for (var s in a.BYSLUG) { var d = a.BYSLUG[s]; if (d && d.b && d.m) REV[(d.b + '|' + d.m).toLowerCase()] = s; } }
    return REV[(brand + '|' + model).toLowerCase()] || '';
  }
  function run(){
    var pr = document.querySelector('[data-bg-pprice]'); if (!pr) return;
    var type = fieldVal(/Cihaz t/i), brand = fieldVal(/^\s*Marka/i), model = fieldVal(/^\s*Model/i);
    var total = model ? lookup(brand, model) : null;
    document.documentElement.classList.toggle('bg-nomodel', !!type && total == null);
    if (total != null) {
      var t = fmt(total);
      if (pr.textContent.trim() !== t) pr.textContent = t;
      var btn = [].slice.call(document.querySelectorAll('.rich-text,button')).find(function(x){ return x.children.length === 0 && /^Sepete Ekle$/i.test(x.textContent.trim()) && !(window.bgInFx && window.bgInFx(x)); });
      /* v27 kumanda eki: 00_main ile ayni degeri yaz, yoksa ikisi birbirini ezer (sonsuz dongu) */
      var bt = fmt(total + (+window.__bgKumEk || 0));
      if (btn && btn.getAttribute('data-bg-price') !== bt) btn.setAttribute('data-bg-price', bt);
    }
    var incl = document.querySelector('.bg-incl');
    var drone = /^Drone$/i.test(type) && model && !/\bRC\b|RC-|Controller|Goggles/i.test(model);
    if (drone) {
      /* kumanda secimi sadece cihazin kendi sayfasinda var; oraya yonlendir */
      var sl = devSlug(brand, model);
      var html = sl
        ? 'Kumanda kaplaması +1.000 ₺ · <a href="/' + sl + '">cihazın sayfasından ekle →</a>'
        : 'Kumanda kaplaması +1.000 ₺ ile eklenebilir';
      if (!incl) { incl = document.createElement('div'); incl.className = 'bg-incl'; pr.parentNode.insertBefore(incl, pr.nextSibling); }
      if (incl.innerHTML !== html) incl.innerHTML = html;
    } else if (incl) incl.remove();
  }
  var q = false;
  function sch(){ if (q) return; q = true; setTimeout(function(){ q = false; try { run(); } catch (e) {} }, 60); }
  function go(){ sch(); new MutationObserver(sch).observe(document.documentElement, { childList: true, subtree: true, characterData: true }); document.addEventListener('change', sch, true); }
  if (document.readyState !== 'loading') setTimeout(go, 400); else document.addEventListener('DOMContentLoaded', function(){ setTimeout(go, 400); });
})();

/* ===== 05_v19.js ===== */
/* v19: "Cihazin neden kaplanmali?" bolumu - once/sonra kaydirici + 4 neden */
(function(){
  if (window.__bgV19) return; window.__bgV19 = 1;
  // Gercek fotograflar gelince doldurulacak (ayni aci, ayni isik). Bos kalirsa kaydirici gizlenir.
  var BEFORE = '', AFTER = '', DEVICE = '';
  var css = [
    '.bg-why{max-width:1180px;margin:56px auto;padding:0 20px;font-family:Manrope,sans-serif;color:#F2EFEA}',
    '.bg-why-h{text-align:center;margin:0 0 26px}',
    '.bg-why-h small{display:block;font:800 12px/1 Manrope,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#E2C285;margin-bottom:10px}',
    '.bg-why-h h2{margin:0;font:800 clamp(26px,4vw,40px)/1.15 Manrope,sans-serif;letter-spacing:-.01em}',
    '.bg-why-h p{margin:10px auto 0;max-width:560px;color:#8E8A83;font:500 15px/1.6 Manrope,sans-serif}',
    '.bg-ba{position:relative;max-width:920px;margin:0 auto 18px;aspect-ratio:16/10;border-radius:18px;overflow:hidden;background:#141317;border:1px solid #2A292E;user-select:none;touch-action:pan-y;--p:50%}',
    '.bg-ba img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}',
    '.bg-ba .bg-ba-b{clip-path:inset(0 calc(100% - var(--p)) 0 0)}',
    '.bg-ba-line{position:absolute;top:0;bottom:0;left:var(--p);width:2px;margin-left:-1px;background:#E2C285;pointer-events:none}',
    '.bg-ba-knob{position:absolute;top:50%;left:var(--p);width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:#E2C285;color:#111;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 24px rgba(0,0,0,.45);pointer-events:none}',
    '.bg-ba-tag{position:absolute;top:14px;padding:6px 11px;border-radius:999px;background:rgba(10,10,12,.72);backdrop-filter:blur(6px);font:700 12px/1 Manrope,sans-serif;letter-spacing:.04em;pointer-events:none}',
    '.bg-ba-tag.l{left:14px;color:#C9C4BC}.bg-ba-tag.r{right:14px;color:#E2C285}',
    '.bg-ba input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize;-webkit-appearance:none;appearance:none}',
    '.bg-ba-cap{text-align:center;color:#8E8A83;font:500 13px/1.5 Manrope,sans-serif;margin:0 0 30px}',
    '.bg-why-g{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}',
    '.bg-why-c{padding:22px 20px;border:1px solid #2A292E;border-radius:16px;background:#141317}',
    '.bg-why-c i{display:flex;width:42px;height:42px;border-radius:12px;align-items:center;justify-content:center;background:#1E1C17;color:#E2C285;margin-bottom:14px}',
    '.bg-why-c b{display:block;font:800 16px/1.3 Manrope,sans-serif;margin-bottom:6px}',
    '.bg-why-c span{display:block;color:#8E8A83;font:500 14px/1.55 Manrope,sans-serif}',
    '.bg-why-cta{display:flex;justify-content:center;margin-top:26px}',
    '.bg-why-cta a{display:inline-flex;align-items:center;gap:8px;padding:14px 24px;border-radius:999px;background:#E2C285;color:#111!important;font:800 14px/1 Manrope,sans-serif;text-decoration:none}',
    '@media (max-width:900px){.bg-why-g{grid-template-columns:repeat(2,1fr)}}',
    '@media (max-width:520px){.bg-why{margin:40px auto}.bg-why-g{gap:10px}.bg-ba{aspect-ratio:4/5;border-radius:14px}.bg-why-c{padding:14px}.bg-why-c i{width:36px;height:36px;margin-bottom:10px}.bg-why-c b{font-size:14px}.bg-why-c span{font-size:12.5px;line-height:1.5}}'
  ].join('');
  var st = document.createElement('style'); st.id = 'bg-theme-css19'; st.textContent = css; (document.head || document.documentElement).appendChild(st);
  function ic(p){ return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>'; }
  var CARDS = [
    [ic('<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>'), 'Çizik ve sürtünmeye karşı', 'Çantada, tripodda, kemer tokasında oluşan çizikleri kaplama alır.'],
    [ic('<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>'), 'İkinci el değerini korur', 'Satarken kaplamayı sökersin, gövde ilk günkü gibi çıkar.'],
    [ic('<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4"/><circle cx="8" cy="10" r="1"/><circle cx="12" cy="7" r="1"/><circle cx="16" cy="10" r="1"/>'), 'Ekipmanına karakter kat', 'Onlarca desen ve renk. Kamerandan dronuna tüm setin aynı tarzda.'],
    [ic('<path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/>'), 'İz bırakmadan sökülür', 'Yüzeyde yapışkan ya da iz kalmaz.']
  ];
  function build(){
    var s = document.createElement('section'); s.className = 'bg-why'; s.setAttribute('data-bg-why', '1');
    var ba = '';
    if (BEFORE && AFTER) {
      ba = '<div class="bg-ba" role="group" aria-label="Kaplamasız ve kaplamalı karşılaştırma">' +
        '<img src="' + AFTER + '" alt="' + DEVICE + ' Betaguard kaplamalı" loading="lazy">' +
        '<img class="bg-ba-b" src="' + BEFORE + '" alt="' + DEVICE + ' kaplamasız" loading="lazy">' +
        '<span class="bg-ba-tag l">Kaplamasız</span><span class="bg-ba-tag r">Betaguard ile</span>' +
        '<span class="bg-ba-line"></span><span class="bg-ba-knob">' + ic('<path d="M9 6l-6 6 6 6"/><path d="M15 6l6 6-6 6"/>') + '</span>' +
        '<input type="range" min="0" max="100" value="50" aria-label="Karşılaştırma çubuğu"></div>' +
        '<p class="bg-ba-cap">Çubuğu kaydır, farkı gör' + (DEVICE ? ' · ' + DEVICE : '') + '</p>';
    }
    s.innerHTML = '<div class="bg-why-h"><h2>Neden kaplama?</h2><p>Hem cihazı korur hem de görünüşünü değiştirir. Sıkıldığında söker, başka desene geçersin.</p></div>' + ba +
      '<div class="bg-why-g">' + CARDS.map(function(c){ return '<div class="bg-why-c"><i>' + c[0] + '</i><b>' + c[1] + '</b><span>' + c[2] + '</span></div>'; }).join('') + '</div>' +
      '<div class="bg-why-cta"><a href="/betaguard-kaplama">Desenlere bak</a></div>';
    var box = s.querySelector('.bg-ba');
    if (box) {
      var inp = box.querySelector('input');
      var set = function(v){ box.style.setProperty('--p', v + '%'); };
      inp.addEventListener('input', function(){ set(inp.value); hinted = true; });
      var hinted = false;
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function(es){
          if (!es[0].isIntersecting || hinted) return; hinted = true; io.disconnect();
          var t0 = null, seq = [[50, 22, 500], [22, 78, 700], [78, 50, 500]], i = 0;
          (function step(ts){ if (i >= seq.length) return; if (t0 === null) t0 = ts; var a = seq[i], k = Math.min(1, (ts - t0) / a[2]), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2, v = a[0] + (a[1] - a[0]) * e; set(v); inp.value = v; if (k >= 1) { i++; t0 = null; } requestAnimationFrame(step); })(performance.now());
        }, { threshold: .5 });
        io.observe(box);
      }
    }
    return s;
  }
  function place(){
    if (location.pathname !== '/') return;
    if (document.querySelector('[data-bg-why]')) return;
    var best = document.querySelector('[data-bg-best]'), desen = document.querySelector('[data-bg-desen]');
    var sec = build();
    if (best && best.parentNode) best.parentNode.insertBefore(sec, best.nextSibling);
    else if (desen && desen.parentNode) desen.parentNode.insertBefore(sec, desen);
  }
  var q = false;
  function sch(){ if (q) return; q = true; setTimeout(function(){ q = false; try { place(); } catch (e) {} }, 200); }
  function go(){ sch(); new MutationObserver(sch).observe(document.documentElement, { childList: true, subtree: true }); }
  if (document.readyState !== 'loading') setTimeout(go, 500); else document.addEventListener('DOMContentLoaded', function(){ setTimeout(go, 500); });
})();

/* ===== 06_v20.js ===== */
/* v20: "Hizayı Tuttur" indirim oyunu - ana sayfa karti + acilir oyun penceresi */
(function(){
  if (window.__bgV20) return; window.__bgV20 = 1;
  // Kademe kodlari (ikas'ta kupon olarak tanimli; musteri basina 1 kullanim). Hafifce gizlenmis.
  var K = ['QkdPWVVOMTAw', 'QkdPWVVOMTUw', 'QkdPWVVOMjUw']; // 100 / 150 / 250
  var AMT = [100, 150, 250];
  var LS = 'bg_kt_v1';
  var END = new Date('2026-11-05T23:59:59+03:00').getTime(); // acilisa ozel: bu tarihten sonra kart gorunmez
  function store(v){ try { if (v === undefined) return JSON.parse(localStorage.getItem(LS) || 'null'); localStorage.setItem(LS, JSON.stringify(v)); } catch (e) { return null; } }
  var css = [
    '.bg-kt{max-width:1180px;margin:40px auto;padding:0 20px;font-family:Manrope,sans-serif}',
    '.bg-kt-card{display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap;padding:24px 26px;border:1px solid #3A3426;border-radius:18px;background:linear-gradient(120deg,#1B1912,#141317 60%)}',
    '.bg-kt-card small{display:block;font:800 12px/1 Manrope,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#E2C285;margin-bottom:8px}',
    '.bg-kt-card h3{margin:0;font:800 clamp(20px,3vw,28px)/1.2 Manrope,sans-serif;color:#F2EFEA}',
    '.bg-kt-card p{margin:6px 0 0;color:#8E8A83;font:500 14px/1.5 Manrope,sans-serif;max-width:52ch}',
    '.bg-kt-btn{appearance:none;border:0;border-radius:999px;padding:14px 24px;background:#E2C285;color:#111;font:800 14px/1 Manrope,sans-serif;cursor:pointer;white-space:nowrap}',
    '.bg-kt-btn.gh{background:transparent;color:#F2EFEA;border:1px solid #2A292E}',
    '.bg-kt-ov{position:fixed;inset:0;z-index:99990;background:rgba(6,6,8,.78);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:16px}',
    '.bg-kt-m{width:100%;max-width:560px;max-height:100%;overflow:auto;background:#16151A;border:1px solid #2A292E;border-radius:20px;color:#F2EFEA;font-family:Manrope,sans-serif}',
    '.bg-kt-hd{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid #2A292E}',
    '.bg-kt-hd b{font-weight:800;font-size:16px}',
    '.bg-kt-x{appearance:none;border:0;background:transparent;color:#8E8A83;font-size:24px;line-height:1;cursor:pointer;padding:4px 8px}',
    '.bg-kt-rds{display:flex;gap:6px;padding:12px 16px 0;flex-wrap:wrap}',
    '.bg-kt-rd{padding:5px 9px;border-radius:9px;border:1px solid #2A292E;font:700 12px/1.2 Manrope,sans-serif;color:#8E8A83}',
    '.bg-kt-rd.on{border-color:#B8955A;color:#E2C285}.bg-kt-rd.done{color:#F2EFEA}',
    '.bg-kt-st{position:relative;aspect-ratio:4/3;margin:12px 16px 0;border-radius:14px;overflow:hidden;background:#0F0E12;cursor:pointer;touch-action:manipulation}',
    '.bg-kt-st canvas{display:block;width:100%;height:100%}',
    '.bg-kt-fl{position:absolute;left:50%;top:12px;transform:translateX(-50%);padding:8px 13px;border-radius:999px;background:rgba(14,13,16,.88);border:1px solid #2A292E;font:800 14px/1 Manrope,sans-serif;white-space:nowrap;opacity:0;transition:opacity .2s;pointer-events:none}',
    '.bg-kt-fl.on{opacity:1}',
    '.bg-kt-ft{padding:12px 16px 16px;color:#8E8A83;font:500 13px/1.5 Manrope,sans-serif}',
    '.bg-kt-res{padding:18px 16px 20px;text-align:center}',
    '.bg-kt-res .s{font:800 52px/1 Manrope,sans-serif;color:#E2C285}',
    '.bg-kt-res h4{margin:8px 0 4px;font:800 20px/1.3 Manrope,sans-serif}',
    '.bg-kt-res p{margin:0 auto;max-width:40ch;color:#8E8A83;font:500 14px/1.5 Manrope,sans-serif}',
    '.bg-kt-code{display:flex;gap:8px;justify-content:center;align-items:center;flex-wrap:wrap;margin-top:14px}',
    '.bg-kt-code output{font:800 18px/1 ui-monospace,Menlo,monospace;letter-spacing:.08em;padding:11px 14px;border:1px dashed #B8955A;border-radius:10px}',
    '.bg-kt-tiers{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:12px;font:600 12px/1.3 Manrope,sans-serif;color:#8E8A83}',
    '.bg-kt-tiers span{padding:5px 9px;border:1px solid #2A292E;border-radius:999px}',
    '.bg-kt-pill{position:fixed;left:calc(14px + env(safe-area-inset-left,0px));bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:9990;display:flex;align-items:center;gap:8px;padding:10px 12px 10px 14px;border-radius:999px;background:#E2C285;color:#111;font:800 13px/1.2 Manrope,sans-serif;box-shadow:0 8px 28px rgba(0,0,0,.45);cursor:pointer;max-width:calc(100vw - 120px)}',
    '.bg-kt-pill span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.bg-kt-pill button{appearance:none;border:0;background:rgba(0,0,0,.12);color:#111;width:22px;height:22px;border-radius:50%;font:800 14px/1 Manrope,sans-serif;cursor:pointer;flex:none}',
    '.bg-kt-pill.code{background:#16151A;color:#F2EFEA;border:1px dashed #B8955A}.bg-kt-pill.code button{background:#2A292E;color:#F2EFEA}',
    '@media (max-width:520px){.bg-kt-card{padding:20px}.bg-kt-btn{width:100%;text-align:center}}'
  ].join('');
  var st0 = document.createElement('style'); st0.id = 'bg-theme-css20'; st0.textContent = css; (document.head || document.documentElement).appendChild(st0);

  /* ---------- game ---------- */
  function openGame(){
    var prev = store();
    var ov = document.createElement('div'); ov.className = 'bg-kt-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
    ov.innerHTML = '<div class="bg-kt-m"><div class="bg-kt-hd"><b>🎯 Hizayı tuttur</b><button class="bg-kt-x" aria-label="Kapat">×</button></div><div class="bg-kt-body"></div></div>';
    document.body.appendChild(ov); document.documentElement.style.overflow = 'hidden';
    var body = ov.querySelector('.bg-kt-body'), raf = 0;
    function close(){ cancelAnimationFrame(raf); ov.remove(); document.documentElement.style.overflow = ''; document.removeEventListener('keydown', onKey); }
    ov.querySelector('.bg-kt-x').onclick = close;
    ov.addEventListener('pointerdown', function(e){ if (e.target === ov) close(); });
    function onKey(e){ if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey);
    if (prev && prev.code) { result(prev.avg, prev.tier, true); return; }

    body.innerHTML = '<div class="bg-kt-rds"><span class="bg-kt-rd on">Kamera —</span><span class="bg-kt-rd">Lens —</span><span class="bg-kt-rd">Drone —</span></div>' +
      '<div class="bg-kt-st" tabindex="0" role="button" aria-label="Kaplamayı yerleştir"><canvas></canvas><div class="bg-kt-fl"></div></div>' +
      '<div class="bg-kt-ft">Kaplama cihazın üstünde kayıyor. Tam hizaya geldiğinde dokun. 3 cihaz, her biri tek deneme.</div>';
    var stage = body.querySelector('.bg-kt-st'), cv = stage.querySelector('canvas'), ctx = cv.getContext('2d'), fl = stage.querySelector('.bg-kt-fl'), rds = body.querySelectorAll('.bg-kt-rd'), ft = body.querySelector('.bg-kt-ft');
    var W, H, DPR, pat = null;
    var R = [{n:'Kamera',sp:1.6,xy:false},{n:'Lens',sp:2.3,xy:false},{n:'Drone',sp:2.0,xy:true}];
    var s = {r:0, t:Math.random()*3, ph:'play', sc:[], lock:null, last:0};
    function size(){ var b = stage.getBoundingClientRect(); DPR = Math.min(2, window.devicePixelRatio || 1); W = b.width; H = b.height; cv.width = Math.round(W*DPR); cv.height = Math.round(H*DPR); ctx.setTransform(DPR,0,0,DPR,0,0); pat = null; }
    size(); window.addEventListener('resize', size);
    function rr(p,x,y,w,h,r){p.moveTo(x+r,y);p.arcTo(x+w,y,x+w,y+h,r);p.arcTo(x+w,y+h,x,y+h,r);p.arcTo(x,y+h,x,y,r);p.arcTo(x,y,x+w,y,r);p.closePath();}
    function shape(i,k){ var p = new Path2D();
      if (i===0){ rr(p,-1.15*k,-.55*k,2.3*k,1.25*k,.16*k); rr(p,-.32*k,-.85*k,.64*k,.4*k,.08*k); rr(p,-1.32*k,-.55*k,.42*k,1.25*k,.18*k); p.moveTo(.7*k,.08*k); p.arc(.18*k,.08*k,.52*k,0,Math.PI*2); }
      else if (i===1){ rr(p,-1.25*k,-.48*k,1.55*k,.96*k,.08*k); rr(p,.3*k,-.6*k,.95*k,1.2*k,.1*k); rr(p,-1.42*k,-.36*k,.2*k,.72*k,.05*k); }
      else { rr(p,-.42*k,-.62*k,.84*k,1.24*k,.3*k); [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(d){ p.moveTo(d[0]*.28*k,d[1]*.38*k); p.lineTo(d[0]*1.05*k,d[1]*.85*k); p.moveTo(d[0]*1.05*k+.26*k,d[1]*.85*k); p.arc(d[0]*1.05*k,d[1]*.85*k,.26*k,0,Math.PI*2); }); }
      return p; }
    function pattern(){ if (pat) return pat; var c = document.createElement('canvas'), k = 14*DPR; c.width = Math.round(k*3); c.height = Math.round(k*Math.sqrt(3)*2); var g = c.getContext('2d'); g.fillStyle = '#1E1A12'; g.fillRect(0,0,c.width,c.height); g.strokeStyle = '#E2C285'; g.lineWidth = 1.2*DPR; var hh = k*Math.sqrt(3);
      function hex(x,y){ g.beginPath(); for (var a=0;a<6;a++){ var t=Math.PI/3*a; g.lineTo(x+k*.92*Math.cos(t), y+k*.92*Math.sin(t)); } g.closePath(); g.stroke(); }
      for (var y=-1;y<3;y++) for (var x=-1;x<3;x++){ hex(x*k*3,y*hh); hex(x*k*3+k*1.5,y*hh+hh/2); }
      pat = ctx.createPattern(c,'repeat'); return pat; }
    function pos(i,t){ var a = R[i], w = t*a.sp; return {x: Math.sin(w)*W*.3, y: a.xy ? Math.sin(w*1.7+1)*H*.16 : 0}; }
    function draw(ts){
      var dt = s.last ? Math.min(.05,(ts-s.last)/1000) : 0; s.last = ts; if (s.ph==='play') s.t += dt;
      ctx.clearRect(0,0,W,H); var cx = W/2, cy = H/2+6, k = Math.min(W,H)*.2;
      ctx.strokeStyle = '#2A292E'; ctx.lineWidth = 1; ctx.globalAlpha = .5;
      for (var gx=cx%28; gx<W; gx+=28){ ctx.beginPath(); ctx.moveTo(gx,0); ctx.lineTo(gx,H); ctx.stroke(); }
      for (var gy=cy%28; gy<H; gy+=28){ ctx.beginPath(); ctx.moveTo(0,gy); ctx.lineTo(W,gy); ctx.stroke(); }
      ctx.globalAlpha = 1;
      if (s.r < 3){
        ctx.save(); ctx.translate(cx,cy); var p0 = shape(s.r,k); ctx.fillStyle = 'rgba(255,255,255,.035)'; ctx.fill(p0,'evenodd'); ctx.strokeStyle = '#8E8A83'; ctx.lineWidth = 1.6; ctx.stroke(p0); ctx.restore();
        var p = s.ph==='play' ? pos(s.r,s.t) : s.lock;
        if (p){ ctx.save(); ctx.globalAlpha = s.ph==='play' ? .9 : 1; ctx.translate(cx+p.x,cy+p.y); var p1 = shape(s.r,k); ctx.fillStyle = pattern(); ctx.fill(p1,'evenodd'); if (s.r===2){ ctx.strokeStyle = pattern(); ctx.lineWidth = k*.14; ctx.lineCap = 'round'; ctx.stroke(p1); } ctx.strokeStyle = '#E2C285'; ctx.lineWidth = 1.5; ctx.stroke(p1); ctx.restore(); }
      }
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    function say(t,c){ fl.textContent = t; fl.style.color = c; fl.classList.add('on'); clearTimeout(say.t); say.t = setTimeout(function(){ fl.classList.remove('on'); }, 1000); }
    function hit(){
      if (s.ph!=='play' || s.r>2) return;
      var p = pos(s.r,s.t), k = Math.min(W,H)*.2, acc = Math.max(0, Math.round(100 - Math.hypot(p.x,p.y)/(k*1.2)*100));
      s.lock = p; s.ph = 'locked'; s.sc.push(acc);
      rds[s.r].textContent = R[s.r].n + ' %' + acc; rds[s.r].className = 'bg-kt-rd done';
      say(acc>=95 ? 'Kusursuz hiza! %'+acc : acc>=80 ? 'Çok yakın! %'+acc : acc>=50 ? 'Fena değil · %'+acc : 'Kaydı · %'+acc, acc>=80 ? '#7FC79A' : acc<50 ? '#E07A5F' : '#F2EFEA');
      setTimeout(function(){
        s.r++;
        if (s.r>2){ var avg = Math.round(s.sc.reduce(function(a,b){return a+b;},0)/3), tier = avg>=90 ? 2 : avg>=75 ? 1 : 0; store({avg:avg, tier:tier, code:1, at:Date.now()}); cancelAnimationFrame(raf); result(avg, tier, false); return; }
        s.ph = 'play'; s.t = Math.random()*3; s.lock = null; rds[s.r].className = 'bg-kt-rd on';
        if (R[s.r].xy) ft.textContent = 'Son tur: kaplama artık iki yönde kayıyor.';
      }, 1050);
    }
    stage.addEventListener('pointerdown', function(e){ e.preventDefault(); hit(); });
    stage.addEventListener('keydown', function(e){ if (e.key===' ' || e.key==='Enter'){ e.preventDefault(); hit(); } });
    stage.focus();

    function result(avg, tier, again){
      var code = atob(K[tier]);
      body.innerHTML = '<div class="bg-kt-res"><div class="s">%' + avg + '</div><h4>' + ['Isınma turu','Usta işi','Hiza ustası'][tier] + ' · ' + AMT[tier] + ' ₺ indirim</h4>' +
        '<p>' + (again ? 'Oyunu daha önce oynadın, kazandığın kod burada.' : 'Üç cihazda ortalama isabetin %' + avg + '.') + ' Kodu ödeme sayfasındaki indirim kodu alanına yaz. Her müşteri bir kez kullanabilir.</p>' +
        '<div class="bg-kt-code"><output>' + code + '</output><button class="bg-kt-btn" type="button">Kodu kopyala</button></div>' +
        '<div class="bg-kt-tiers"><span>%90+ → 250 ₺</span><span>%75–89 → 150 ₺</span><span>%75 altı → 100 ₺</span></div>' +
        '<div class="bg-kt-code"><a class="bg-kt-btn gh" href="/betaguard-kaplama" style="text-decoration:none">Desenleri gör →</a></div></div>';
      var b = body.querySelector('.bg-kt-res button');
      b.onclick = function(){ var done = function(){ b.textContent = 'Kopyalandı ✓'; }; try { navigator.clipboard.writeText(code).then(done, done); } catch (e) { done(); } };
    }
  }
  window.bgOpenGame = openGame;


  /* ---------- floating pill: invite before playing, code reminder after ---------- */
  function pill(){
    var el = document.querySelector('.bg-kt-pill');
    var off = Date.now() > END || /^\/(checkout|account)/.test(location.pathname) || (function(){ try { return sessionStorage.getItem('bg_kt_pill_x'); } catch (x) { return null; } })();
    if (off) { if (el) el.remove(); return; }
    var prev = store(), txt = prev && prev.code ? 'Kodun: ' + atob(K[prev.tier]) + ' · ödemede kullan' : 'Oyna, 250 ₺\'ye kadar indirim kazan';
    if (!el) {
      el = document.createElement('div'); el.className = 'bg-kt-pill'; el.setAttribute('role', 'button'); el.tabIndex = 0;
      el.innerHTML = '<span></span><button type="button" aria-label="Kapat">×</button>';
      el.addEventListener('click', function(e){
        if (e.target.tagName === 'BUTTON') { try { sessionStorage.setItem('bg_kt_pill_x', '1'); } catch (x) {} el.remove(); return; }
        var p = store();
        if (p && p.code) { var c = atob(K[p.tier]); try { navigator.clipboard.writeText(c); } catch (x) {} el.querySelector('span').textContent = 'Kopyalandı ✓ ' + c; return; }
        openGame();
      });
      document.body.appendChild(el);
    }
    el.classList.toggle('code', !!(prev && prev.code));
    var sp = el.querySelector('span'); if (sp.textContent.indexOf('Kopyalandı') < 0 && sp.textContent !== txt) sp.textContent = txt;
  }

  /* ---------- home card ---------- */
  function place(){
    if (location.pathname !== '/') return;
    if (Date.now() > END) { var old = document.querySelector('[data-bg-kt]'); if (old) old.remove(); return; }
    if (document.querySelector('[data-bg-kt]')) return;
    var after = document.querySelector('[data-bg-why]') || document.querySelector('[data-bg-best]');
    if (!after || !after.parentNode) return;
    var sec = document.createElement('section'); sec.className = 'bg-kt'; sec.setAttribute('data-bg-kt', '1');
    var prev = store();
    sec.innerHTML = '<div class="bg-kt-card"><div><small>5 Kasım\'a kadar</small><h3>Hizayı tuttur, indirim kazan</h3><p>Kaplamayı cihaza ne kadar düzgün oturtursan o kadar indirim: 100 ile 250 ₺ arası. Oyun 20 saniye sürüyor.</p></div><button class="bg-kt-btn" type="button">' + (prev && prev.code ? 'Kodumu göster' : 'Hemen oyna') + '</button></div>';
    sec.querySelector('button').onclick = openGame;
    after.parentNode.insertBefore(sec, after.nextSibling);
  }
  var q = false;
  function sch(){ if (q) return; q = true; setTimeout(function(){ q = false; try { place(); } catch (e) {} try { pill(); } catch (e) {} }, 250); }
  function go(){ sch(); new MutationObserver(sch).observe(document.documentElement, { childList: true, subtree: true }); }
  if (document.readyState !== 'loading') setTimeout(go, 600); else document.addEventListener('DOMContentLoaded', function(){ setTimeout(go, 600); });
})();

/* ===== 07_v21.js ===== */
/* v21: arayuz duzeltmeleri - cerez/hap/whatsapp cakismasi, sepete ekle ipucu, urun sayfasi icerigi, SSS, izgara, tekrar eden bolum */
(function(){
  if (window.__bgV21) return; window.__bgV21 = 1;
  var WA = 'https://wa.me/905353211911';
  var css = [
    '.bg-ck>div{display:flex!important;align-items:center!important;gap:14px!important;padding:12px 14px 12px 16px!important;max-width:min(520px,calc(100vw - 20px))!important;width:auto!important;box-sizing:border-box}',
    '.bg-ck .rich-text p{font-size:12.5px!important;line-height:1.4!important;margin:0!important}',
    '.bg-ck>div>div:last-child{flex:none!important;margin:0!important;padding:8px 14px!important;cursor:pointer}',
    '.bg-ck>div{flex-wrap:nowrap!important;flex-direction:row!important}.bg-ck>div>div:first-child{flex:1 1 auto!important;min-width:0}',
    'html.bg-ck-on .bg-kt-pill{display:none!important}',
    'html.bg-ck-on .bg-wa{bottom:calc(var(--bgck,80px) + 22px)!important}',
    '@media (max-width:767px){html.bg-on-pp .bg-kt-pill{display:none!important}',
    '.bg-kt-pill:not(.code) span{font-size:0!important}.bg-kt-pill:not(.code) span::before{content:"🎯 Oyna, indirim kazan";font-size:13px}',
    'body{padding-bottom:64px}}',
    '.bg-cta-hint{display:none;align-items:center;gap:8px;margin:0 0 10px;padding:10px 14px;border-radius:12px;background:#1E1C17;border:1px solid #3A3222;color:#E2C285;font:700 13px/1.4 Manrope,sans-serif}',
    '.bg-cta-hint.on{display:flex}',
    '.bg-cta-hint svg{flex:none}',
    '.bg-flash{animation:bgFlash 1.4s ease 1}',
    '@keyframes bgFlash{0%,100%{box-shadow:0 0 0 0 rgba(226,194,133,0)}30%{box-shadow:0 0 0 4px rgba(226,194,133,.55)}}',
    '.bg-px{margin:18px 0 6px;display:flex;flex-direction:column;gap:12px;font-family:Manrope,sans-serif;color:#F2EFEA}',
    '.bg-px-c{border:1px solid #2A292E;border-radius:14px;background:#141317;padding:16px 16px 14px}',
    '.bg-px-c h4{margin:0 0 10px;font:800 15px/1.3 Manrope,sans-serif;color:#F2EFEA;display:flex;align-items:center;gap:8px}',
    '.bg-px-c h4 i{font-style:normal;color:#E2C285}',
    '.bg-px-box{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:8px}',
    '.bg-px-box li{display:flex;gap:10px;align-items:flex-start;color:#C9C4BC;font:500 13.5px/1.5 Manrope,sans-serif}',
    '.bg-px-box li:before{content:"";flex:none;width:6px;height:6px;margin-top:8px;border-radius:50%;background:#E2C285}',
    '.bg-px-st{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}',
    '.bg-px-st div{padding:11px 12px;border-radius:10px;background:#1B1A1F}',
    '.bg-px-st b{display:block;font:800 13px/1.3 Manrope,sans-serif;color:#F2EFEA;margin-bottom:3px}.bg-px-st b em{font-style:normal;color:#E2C285;margin-right:6px}',
    '.bg-px-st span{display:block;color:#8E8A83;font:500 12.5px/1.45 Manrope,sans-serif}',
    '.bg-px details{border-top:1px solid #2A292E}.bg-px details:first-of-type{border-top:0}',
    '.bg-px summary{list-style:none;cursor:pointer;padding:11px 26px 11px 0;position:relative;font:700 13.5px/1.4 Manrope,sans-serif;color:#F2EFEA}',
    '.bg-px summary::-webkit-details-marker{display:none}',
    '.bg-px summary:after{content:"+";position:absolute;right:2px;top:9px;color:#E2C285;font:600 18px/1 Manrope,sans-serif}',
    '.bg-px details[open] summary:after{content:"–"}',
    '.bg-px details p{margin:0 0 12px;color:#8E8A83;font:500 13px/1.55 Manrope,sans-serif}',
    '.bg-px a.bg-px-more{display:inline-block;margin-top:6px;color:#E2C285;font:700 13px Manrope,sans-serif;text-decoration:none}',
    '@media (max-width:520px){.bg-trust>div{flex-direction:column!important;align-items:flex-start!important;gap:8px!important}}',
    '@media (max-width:767px){.bg-cats>.bg-cat:last-child:nth-child(odd){grid-column:1/-1}}',
    '@media (min-width:768px){.bg-ds-grid{display:flex!important;flex-wrap:wrap!important;justify-content:center!important;gap:14px!important}.bg-ds-grid>*{flex:0 0 calc((100% - 56px)/5)!important;max-width:calc((100% - 56px)/5)!important;box-sizing:border-box}}',
    '.bg-dup-hide{display:none!important}',
    '.bg-why-note{max-width:760px;margin:16px auto 0;text-align:center;color:#8E8A83;font:500 13.5px/1.55 Manrope,sans-serif}'
  ].join('');
  var st = document.createElement('style'); st.id = 'bg-theme-css21'; st.textContent = css; (document.head || document.documentElement).appendChild(st);
  var FAQ = [
    ['Fiyat neye göre değişiyor?', 'Fiyat cihazın modeline göre değişir. Cihazını seçtiğinde net fiyatı görürsün. '+(window.BG_YS?'27 Aralık\'a kadar tüm kaplamalarda %20 indirim sepette uygulanır.':'2 kaplamaya 250 ₺, 3 ve üzeri kaplamaya 500 ₺ indirim sepette uygulanır.')],
    ['Hangi ödeme yöntemleri var?', 'Kredi kartı ve banka kartıyla, ikas güvenli ödeme altyapısı üzerinden ödeme yapabilirsin.'],
    ['İade veya değişim yapabilir miyim?', 'Kaplamalar seçtiğin cihaza özel üretildiği için cayma hakkı kapsamında değildir. Ürün hatalı ya da hasarlı ulaşırsa fotoğrafıyla WhatsApp’tan bildir, inceleyip çözelim.'],
    ['Yanlış cihazı seçtim, ne yapmalıyım?', 'Siparişin üretime girmeden WhatsApp’tan yaz, cihaz bilgisini birlikte düzeltelim.']
  ];
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function det(q){ return '<details><summary>' + esc(q[0]) + '</summary><p>' + esc(q[1]) + '</p></details>'; }
  function cookie(){
    var ck = document.querySelector('.bg-ck');
    var on = !!(ck && !ck.classList.contains('overlay--hide') && ck.offsetHeight > 0 && ck.firstElementChild && ck.firstElementChild.offsetHeight > 0);
    document.documentElement.classList.toggle('bg-ck-on', on);
    if (on) {
      var b = ck.firstElementChild.getBoundingClientRect();
      document.documentElement.style.setProperty('--bgck', Math.max(40, Math.round(window.innerHeight - b.top)) + 'px');
      var p = ck.querySelector('.rich-text p');
      if (p && p.textContent.length > 80) p.textContent = 'Sitede çerez kullanıyoruz. Ayrıntılar Gizlilik ve Çerez Politikası\'nda.';
    }
  }
  function addBtn(info){
    var leaf = [].slice.call(info.querySelectorAll('*')).filter(function(e){ return e.children.length === 0 && e.textContent.trim() === 'Sepete Ekle'; })[0];
    if (!leaf) return null;
    var b = leaf; while (b.parentElement && b.parentElement !== info) b = b.parentElement;
    if (b.parentElement !== info) return null;
    return { btn: b, leaf: leaf };
  }
  function disabled(x){
    if (x.btn.classList.contains('bg-pp-lock')) return 'seri'; if (window.__bgIsDev && window.__bgIsDev()) return '';
    var f = [].slice.call(document.querySelectorAll('.pcz-field')).find(function(z){ var l = z.querySelector('.pcz-label'); return l && /^\s*Model/i.test(l.textContent) && z.offsetParent !== null; });
    var sel = f && f.querySelector('select');
    if (!sel || !sel.value || document.documentElement.classList.contains('bg-nomodel')) return 'cihaz';
    return '';
  }
  function info0(){ return document.querySelector('[data-bg-pinfo]'); }
  function modelInput(){ return [].slice.call(document.querySelectorAll('input')).filter(function(i){ return /Model yaz/i.test(i.placeholder || ''); })[0]; }
  function toModel(){
    var y = info0() && addBtn(info0()), st = y ? disabled(y) : '';
    var inp = st === 'seri' ? document.querySelector('.bg-pp-grid') : modelInput(); if (!inp) return;
    var r = inp.getBoundingClientRect(); window.scrollTo({ top: window.scrollY + r.top - 140, behavior: 'smooth' });
    inp.classList.remove('bg-flash'); void inp.offsetWidth; inp.classList.add('bg-flash');
    setTimeout(function(){ try { inp.focus({ preventScroll: true }); } catch (e) {} }, 450);
  }
  function product(){
    var info = document.querySelector('[data-bg-pinfo]');
    document.documentElement.classList.toggle('bg-on-pp', !!info);
    if (!info) return;
    var x = addBtn(info);
    if (x) {
      var hint = info.querySelector('.bg-cta-hint');
      if (!hint) {
        hint = document.createElement('div'); hint.className = 'bg-cta-hint';
        hint.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.01"/></svg><span></span>';
        x.btn.parentNode.insertBefore(hint, x.btn);
      } else if (hint.nextElementSibling !== x.btn) { x.btn.parentNode.insertBefore(hint, x.btn); }
      var why = disabled(x), msg = why === 'seri' ? 'Sepete eklemek için önce yukarıdan desenini seç.' : 'Şimdi cihazını seç; fiyatın ve sepete ekle açılsın.';
      hint.classList.toggle('on', !!why);
      if (why && hint.lastChild.textContent !== msg) hint.lastChild.textContent = msg;
      if (!hint.__bgc) { hint.__bgc = 1; hint.style.cursor = 'pointer'; hint.addEventListener('click', toModel); }
      if (!x.btn.__bgc) { x.btn.__bgc = 1; x.btn.addEventListener('click', function(){ var y = addBtn(info); if (y && disabled(y)) toModel(); }, true); }
    }
    if (!info.querySelector('.bg-px')) {
      var accLeaf = [].slice.call(info.querySelectorAll('*')).filter(function(e){ return e.children.length === 0 && e.textContent.trim() === 'Ürün Açıklaması'; })[0];
      var acc = accLeaf; while (acc && acc.parentElement && acc.parentElement !== info) acc = acc.parentElement;
      var px = document.createElement('div'); px.className = 'bg-px';
      px.innerHTML =
        '<div class="bg-px-c"><h4><i>◆</i>Kutuda ne var?</h4><ul class="bg-px-box">' +
          '<li>Cihazının modeline özel üretilmiş kaplama parçaları</li>' +
          '<li>Uygulama seti: spatula, ıslak ve kuru temizlik mendili</li>' +
          '<li>Drone siparişlerinde kumanda kaplaması 1.000 ₺ ile eklenir</li></ul></div>' +
        '<div class="bg-px-c"><h4><i>◆</i>4 adımda kendin uygula</h4><div class="bg-px-st">' +
          '<div><b><em>01</em>Temizle</b><span>Mendille yüzeyi tozsuz ve kuru hale getir.</span></div>' +
          '<div><b><em>02</em>Hizala</b><span>Köşe ve kenar noktalarını önce hizala.</span></div>' +
          '<div><b><em>03</em>Uygula</b><span>Ortadan dışa bastırarak havayı al.</span></div>' +
          '<div><b><em>04</em>Sabitle</b><span>Kenarları hafif ısıyla yüzeye oturt.</span></div></div>' +
          '<a class="bg-px-more" href="/blog/uygulama-rehberi">Cihaz türüne göre detaylı uygulama rehberi →</a></div>' +
        '<div class="bg-px-c"><h4><i>◆</i>Sık sorulanlar</h4>' +
          det(['Kaplama cihazıma zarar verir mi?', 'Hayır. Günlük çizik ve sürtünmelere karşı korur. Söktüğünde cihazda iz kalmaz.']) +
          det(['Kaplama cihazıma oturur mu?', 'Her kaplama seçtiğin modelin ölçülerine göre siparişe özel üretilir. Düğmeler, portlar ve ekran alanları açık kalır.']) +
          det(['Ne zaman kargoya verilir?', 'Siparişe özel üretilir ve 1-2 iş gününde kargoya verilir. 2.000 ₺ üzeri kargo ücretsiz.']) +
          det(FAQ[2]) +
          '<a class="bg-px-more" href="/#sss">Tüm sorular →</a> &nbsp; <a class="bg-px-more" href="' + WA + '" target="_blank" rel="noopener">WhatsApp’tan sor</a></div>';
      if (acc && acc.parentElement === info) info.insertBefore(px, acc.nextSibling); else info.appendChild(px);
    }
  }
  function home(){
    if (location.pathname !== '/') return;
    [].forEach.call(document.querySelectorAll('.bg-sec'), function(s){
      if (s.classList.contains('bg-dup-hide') || !/Koru, kişiselleştir/.test(s.textContent)) return;
      s.classList.add('bg-dup-hide');
      var t = (s.parentElement && s.parentElement.classList.contains('bg-band') && s.parentElement.children.length === 1) ? s.parentElement : s;
      t.style.setProperty('display', 'none', 'important');
    });
    var why = document.querySelector('[data-bg-why]');
    if (why && !why.getAttribute('data-bg-v21')) {
      var cards = why.querySelectorAll('.bg-why-c');
      if (cards.length === 4) {
        why.setAttribute('data-bg-v21', '1');
        var c = cards[2];
        c.querySelector('i').innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><rect x="8" y="8" width="8" height="8" rx="1"/></svg>';
        c.querySelector('b').textContent = 'Cihazına özel üretim';
        c.querySelector('span').textContent = 'Her parça modeline göre üretilir. Düğmeler, portlar ve ekran açıkta kalır.';
        var g = why.querySelector('.bg-why-g');
        if (g && !why.querySelector('.bg-why-note')) { var n = document.createElement('p'); n.className = 'bg-why-note'; n.textContent = 'Metal aksam seçtiğin desenle, plastik aksam dokulu siyah kaplamayla kaplanır.'; g.parentNode.insertBefore(n, g.nextSibling); }
      }
    }
    var l = document.querySelector('#sss .bg-faq-l');
    if (l && !l.getAttribute('data-bg-v21')) { l.setAttribute('data-bg-v21', '1'); l.insertAdjacentHTML('beforeend', FAQ.map(det).join('')); }
  }
  function misc(){
    [].forEach.call(document.querySelectorAll('a[href="x"],a[href="/x"]'), function(a){ if (a.style.display !== 'none') a.style.display = 'none'; });
    [].forEach.call(document.querySelectorAll('img:not([alt])'), function(i){ i.setAttribute('alt', ''); });
  }
  function run(){ try { cookie(); } catch (e) {} try { product(); } catch (e) {} try { home(); } catch (e) {} try { misc(); } catch (e) {} }
  var q = false;
  function sch(){ if (q) return; q = true; setTimeout(function(){ q = false; run(); }, 180); }
  function go(){ run(); new MutationObserver(sch).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] }); window.addEventListener('resize', sch); }
  if (document.readyState !== 'loading') setTimeout(go, 600); else document.addEventListener('DOMContentLoaded', function(){ setTimeout(go, 600); });
})();

/* ===== 08_v22.js ===== */
/* v22: urun galerisi altinda "gorseller temsilidir" bilgilendirmesi */
(function(){
  if (window.__bgV22) return; window.__bgV22 = 1;
  var css = [
    '.bg-rep{display:flex;gap:10px;align-items:flex-start;margin:10px 0 0;padding:11px 13px;border:1px solid #2A292E;border-radius:12px;background:#141317;font:500 12.5px/1.55 Manrope,sans-serif;color:#A3A09A}',
    '.bg-rep svg{flex:none;width:16px;height:16px;margin-top:1px;color:#E2C285}',
    '.bg-rep b{color:#F2EFEA;font-weight:700}',
    '.bg-rep p{margin:0}',
    '.bg-rep .s{display:none}',
    '@media (max-width:767px){.bg-rep{padding:9px 11px;font-size:12px;line-height:1.45;gap:8px}.bg-rep svg{width:14px;height:14px}.bg-rep .l{display:none}.bg-rep .s{display:inline}}'
  ].join('');
  var st = document.createElement('style'); st.id = 'bg-theme-css22'; st.textContent = css; (document.head || document.documentElement).appendChild(st);
  var HTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>' +
    '<p><b>Görseller temsilidir.</b> <span class="s">Kaplaman seçtiğin modele özel üretilir; renkler ekrana göre biraz farklı görünebilir.</span><span class="l">Deseni göstermek için fotoğraflarda örnek cihazlar kullanıyoruz; senin kaplaman seçtiğin modele özel üretilir. Renkler ekran ve parlaklık ayarına göre biraz farklı görünebilir.</span></p>';
  function run(){
    var note = document.querySelector('.bg-gal .bg-gal-note');
    if (!note) return;
    var nx = note.nextElementSibling;
    if (nx && nx.classList.contains('bg-rep')) return;
    var d = document.createElement('div'); d.className = 'bg-rep'; d.setAttribute('role', 'note'); d.innerHTML = HTML;
    note.parentNode.insertBefore(d, note.nextSibling);
    try { window.dispatchEvent(new Event('resize')); } catch (e) {}
  }
  var q = false;
  function sch(){ if (q) return; q = true; setTimeout(function(){ q = false; try { run(); } catch (e) {} }, 80); }
  function go(){ sch(); new MutationObserver(sch).observe(document.documentElement, { childList: true, subtree: true }); }
  if (document.readyState !== 'loading') setTimeout(go, 500); else document.addEventListener('DOMContentLoaded', function(){ setTimeout(go, 500); });
})();

/* ===== 09_v23.js ===== */
/* v23: footer sozlesme linkleri (acilir pencere) + e-posta adresi */
(function(){
  if (window.__bgV23) return; window.__bgV23 = 1;
  var DOCS = {"gizlilik": "<h2>GİZLİLİK POLİTİKASI VE KVKK AYDINLATMA METNİ</h2><p>Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu (\"KVKK\") kapsamında betaguard.com.tr ziyaretçilerini ve müşterilerini bilgilendirmek amacıyla hazırlanmıştır.</p><h3>1. Veri Sorumlusu</h3><p>Bedirhan Akyüz (Betaguard) – Altıntepe Mahallesi, Babil Sitesi No:144, Menderes / İzmir – Telefon / WhatsApp: 0535 321 19 11 – E-posta: info@betaguard.com.tr</p><h3>2. İşlenen Kişisel Veriler</h3><ul><li><strong>Kimlik ve iletişim:</strong> ad, soyad, e-posta, telefon, teslimat ve fatura adresi</li><li><strong>Sipariş bilgileri:</strong> satın alınan ürünler, cihaz modeli, sipariş ve ödeme kayıtları (kart bilgileri tarafımızca saklanmaz, ödeme kuruluşu tarafından işlenir)</li><li><strong>İletişim kayıtları:</strong> WhatsApp, Instagram ve e-posta yazışmaları</li><li><strong>Dijital iz:</strong> IP adresi, tarayıcı ve cihaz bilgileri, çerez verileri</li></ul><h3>3. İşleme Amaçları ve Hukuki Sebepler</h3><ul><li>Siparişin alınması, üretimi, faturalandırılması ve teslimi – <em>sözleşmenin kurulması ve ifası (KVKK md. 5/2-c)</em></li><li>Yasal saklama ve vergi yükümlülükleri – <em>hukuki yükümlülük (md. 5/2-ç)</em></li><li>Müşteri desteği, iade ve şikayet süreçleri – <em>meşru menfaat (md. 5/2-f)</em></li><li>Kampanya ve tanıtım iletileri, reklam ve analiz çerezleri – <em>yalnızca açık rızanız ile (md. 5/1)</em></li></ul><h3>4. Aktarım</h3><p>Kişisel verileriniz yalnızca yukarıdaki amaçlarla sınırlı olarak; e-ticaret altyapı sağlayıcımız (ikas), ödeme kuruluşu, kargo firması (Aras Kargo), mali müşavir ve yetkili kamu kurumları ile paylaşılır. Reklam ve analiz hizmetleri (ör. Meta, Google) yurt dışında bulunan sunucular kullanabilir; bu hizmetler için veri aktarımı yalnızca açık rızanız veya KVKK md. 9'daki şartlar çerçevesinde yapılır.</p><h3>5. Çerezler</h3><p>Sitemizde, sitenin çalışması için zorunlu çerezler ile ziyaretçi istatistikleri ve reklam ölçümü için analiz/pazarlama çerezleri kullanılır. Zorunlu olmayan çerezler onayınız alınarak kullanılır. Tarayıcı ayarlarınızdan çerezleri dilediğiniz zaman silebilir veya engelleyebilirsiniz.</p><h3>6. Saklama Süresi</h3><p>Verileriniz, işleme amacının gerektirdiği süre ve ilgili mevzuatta öngörülen yasal saklama süreleri (ör. vergi mevzuatı gereği 10 yıl) boyunca saklanır, süre sonunda silinir, yok edilir veya anonim hale getirilir.</p><h3>7. Haklarınız</h3><p>KVKK md. 11 uyarınca; verilerinizin işlenip işlenmediğini öğrenme, bilgi talep etme, amacına uygun kullanılıp kullanılmadığını öğrenme, aktarıldığı üçüncü kişileri bilme, eksik veya yanlış işlenmişse düzeltilmesini, silinmesini veya yok edilmesini isteme, otomatik sistemlerle analiz sonucu aleyhinize bir sonuca itiraz etme ve zarara uğramanız halinde tazminat talep etme haklarına sahipsiniz.</p><p>Başvurularınızı yukarıdaki adrese yazılı olarak, info@betaguard.com.tr adresine e-posta ile veya WhatsApp (0535 321 19 11) üzerinden iletebilirsiniz. Başvurular en geç 30 gün içinde ücretsiz olarak sonuçlandırılır.</p>", "mesafeli": "<h2>MESAFELİ SATIŞ SÖZLEŞMESİ</h2><h3>1. Taraflar</h3><p><strong>SATICI</strong><br>Ünvan: Bedirhan Akyüz (Betaguard)<br>Adres: Altıntepe Mahallesi, Babil Sitesi No:144, Menderes / İzmir<br>Vergi Dairesi / No: Avanos V.D. / 23897325346<br>Telefon / WhatsApp: 0535 321 19 11<br>E-posta: info@betaguard.com.tr<br>Web: betaguard.com.tr</p><p><strong>ALICI</strong><br>Ad Soyad: Sipariş sırasında belirtilen ad soyad<br>E-posta: Sipariş sırasında belirtilen e-posta<br>Telefon: Sipariş sırasında belirtilen telefon<br>Teslimat Adresi: Sipariş sırasında belirtilen teslimat adresi<br>Fatura Adresi: Sipariş sırasında belirtilen fatura adresi</p><h3>2. Konu</h3><p>İşbu sözleşmenin konusu, ALICI'nın betaguard.com.tr internet sitesi üzerinden elektronik ortamda siparişini verdiği aşağıda nitelikleri ve satış fiyatı belirtilen ürünün satışı ve teslimi ile ilgili olarak 6502 sayılı Tüketicinin Korunması Hakkında Kanun ve Mesafeli Sözleşmeler Yönetmeliği hükümleri gereğince tarafların hak ve yükümlülüklerinin belirlenmesidir.</p><h3>3. Sözleşme Konusu Ürün ve Ödeme Bilgileri</h3><p>Sipariş No: Sipariş onayında belirtilir<br>Sipariş Tarihi: Sipariş tarihi<br>Ürünler: Sepetteki ürünler<br>Kargo Ücreti: Ödeme sayfasında belirtilir<br>Toplam Tutar (KDV dahil): Ödeme sayfasında belirtilir<br>Ödeme Şekli: Ödeme sayfasında seçilen yöntem</p><p>Ürünler, ALICI'nın sipariş sırasında seçtiği cihaz modeli, seri ve renk bilgilerine göre <strong>kişiye özel olarak üretilen</strong> koruyucu kaplama (skin) ürünleridir. Sitede yer alan ürün görselleri temsilidir; renkler ekran ve ışık koşullarına göre küçük farklılıklar gösterebilir.</p><h3>4. Genel Hükümler</h3><p>4.1. ALICI, sözleşme konusu ürünün temel nitelikleri, satış fiyatı, ödeme şekli, teslimat koşulları ve cayma hakkına ilişkin ön bilgileri okuyup bilgi sahibi olduğunu ve elektronik ortamda gerekli teyidi verdiğini kabul eder.</p><p>4.2. Sipariş sırasında cihaz modelinin doğru seçilmesi ALICI'nın sorumluluğundadır. SATICI, ALICI'nın seçtiği modele göre üretim yapar.</p><p>4.3. Ürün, siparişin onaylanmasından itibaren genellikle 1–2 iş günü içinde kargoya verilir; her durumda yasal 30 günlük süreyi aşmaz. Teslimat, ALICI'nın belirttiği adrese kargo firması aracılığıyla yapılır.</p><p>4.4. 2.000 TL ve üzeri siparişlerde kargo ücretsizdir; 2.000 TL altındaki siparişlerde kargo ücreti ödeme sayfasında gösterilir ve ALICI tarafından ödenir.</p><p>4.5. SATICI, mücbir sebepler veya olağanüstü durumlar nedeniyle siparişi teslim edemeyecek olursa durumu ALICI'ya bildirir ve ödenen tutarı en geç 14 gün içinde iade eder.</p><p>4.6. Ödemenin kredi kartı ile yapıldığı hallerde, kartın yetkisiz kullanımı nedeniyle bedelin ilgili banka veya ödeme kuruluşu tarafından SATICI'ya ödenmemesi halinde SATICI teslim yükümlülüğünden kurtulur.</p><h3>5. Cayma Hakkı</h3><p>Mesafeli Sözleşmeler Yönetmeliği'nin 15. maddesinin (ç) bendi uyarınca, <strong>tüketicinin istekleri veya kişisel ihtiyaçları doğrultusunda hazırlanan mallara ilişkin sözleşmelerde cayma hakkı kullanılamaz.</strong> Betaguard ürünleri ALICI'nın seçtiği cihaz modeline göre kişiye özel üretildiğinden, bu ürünlerde cayma hakkı bulunmamaktadır. ALICI bu durumu sipariş öncesinde bilerek kabul eder.</p><h3>6. Ayıplı veya Hatalı Ürün</h3><p>6.1. Ürünün hatalı üretilmesi, hasarlı ulaşması, yanlış seri/renk gönderilmesi gibi SATICI'dan kaynaklanan durumlarda ALICI, ürünü teslim aldıktan sonra fotoğraf ile birlikte WhatsApp (0535 321 19 11) veya info@betaguard.com.tr üzerinden SATICI'ya bildirimde bulunur.</p><p>6.2. SATICI, kendisinden kaynaklanan hatalarda <strong>aynı ürünü ücretsiz olarak yeniden üretip gönderir</strong>; bu süreçteki kargo masrafları SATICI'ya aittir.</p><p>6.3. Bu madde, ALICI'nın 6502 sayılı Kanun'un 11. maddesinde sayılan ayıplı mala ilişkin kanuni seçimlik haklarını (sözleşmeden dönme, bedelden indirim, ücretsiz onarım, ayıpsız misli ile değişim) ortadan kaldırmaz.</p><p>6.4. ALICI'nın hatalı cihaz modeli seçmesi, ürünün uygulama talimatlarına aykırı uygulanması veya kullanım sonucu oluşan aşınmalar ayıp kapsamında değildir.</p><h3>7. Uyuşmazlıkların Çözümü</h3><p>İşbu sözleşmeden doğan uyuşmazlıklarda, Ticaret Bakanlığı tarafından her yıl ilan edilen parasal sınırlar dahilinde ALICI'nın veya SATICI'nın yerleşim yerindeki Tüketici Hakem Heyetleri, bu sınırları aşan durumlarda Tüketici Mahkemeleri yetkilidir.</p><h3>8. Yürürlük</h3><p>ALICI, siparişi onaylamakla işbu sözleşmenin tüm koşullarını kabul etmiş sayılır. Sözleşme, sipariş tarihinde elektronik ortamda kurulmuş olup bir örneği ALICI'nın e-posta adresine gönderilir.</p><p><em>Bu metnin siparişinize özel, bilgileriniz doldurulmuş hali ödeme adımında onayınıza sunulur ve sipariş e-postanızla gönderilir.</em></p>", "iade": "<h2>İADE VE DEĞİŞİM POLİTİKASI</h2><h3>Kişiye özel ürün – cayma hakkı yoktur</h3><p>Betaguard kaplamaları, sipariş sırasında seçtiğiniz cihaz modeline göre <strong>kişiye özel olarak üretilir.</strong> Mesafeli Sözleşmeler Yönetmeliği md. 15/1-(ç) uyarınca kişisel istek ve ihtiyaçlara göre hazırlanan ürünlerde cayma hakkı bulunmadığından, \"fikrimi değiştirdim\" kaynaklı iade kabul edilmemektedir. Lütfen sipariş vermeden önce cihaz modelinizi kontrol edin; emin değilseniz WhatsApp'tan bize sorun.</p><h3>Bizden kaynaklanan hatalar</h3><p>Aşağıdaki durumlarda <strong>aynı ürünü ücretsiz olarak yeniden üretip gönderiyoruz:</strong></p><ul><li>Kaplamanın seçtiğiniz modele uymaması</li><li>Siparişinizden farklı seri, renk veya model gönderilmesi</li><li>Ürünün kargoda hasar görmüş olarak ulaşması</li></ul><p>Bunun için ürünü teslim aldıktan sonra sipariş numaranız ve ürünün fotoğraflarıyla birlikte WhatsApp (0535 321 19 11) veya info@betaguard.com.tr üzerinden bize ulaşmanız yeterli. Gerekirse ürünün geri gönderimi Aras Kargo ile ücretsiz yapılır. 6502 sayılı Kanun'dan doğan ayıplı mala ilişkin yasal haklarınız saklıdır.</p><h3>Kapsam dışı durumlar</h3><ul><li>Sipariş sırasında yanlış cihaz modelinin seçilmesi</li><li>Uygulama talimatlarına aykırı uygulama nedeniyle oluşan kabarma, yırtılma veya hizalama hataları</li><li>Kullanıma bağlı aşınma ve çizikler</li></ul><h3>İletişim</h3><p>Bedirhan Akyüz (Betaguard) – Altıntepe Mahallesi, Babil Sitesi No:144, Menderes / İzmir – 0535 321 19 11 – info@betaguard.com.tr</p>", "kargo": "<h2>KARGO VE TESLİMAT POLİTİKASI</h2><ul><li><strong>Hazırlık süresi:</strong> Kaplamalar cihazınıza özel üretildiği için siparişiniz onaylandıktan sonra genellikle 1–2 iş günü içinde kargoya verilir.</li><li><strong>Kargo firması:</strong> Tüm gönderiler Aras Kargo ile yapılır. Kargoya verildiğinde takip numaranız e-posta ile gönderilir.</li><li><strong>Kargo ücreti:</strong> 2.000 TL ve üzeri siparişlerde kargo ücretsizdir. 2.000 TL altındaki siparişlerde kargo ücreti 200 TL'dir ve ödeme sayfasında gösterilir.</li><li><strong>Teslimat bölgesi:</strong> Türkiye'nin tüm illerine gönderim yapılmaktadır.</li><li><strong>Yasal süre:</strong> Siparişiniz her durumda en geç 30 gün içinde teslim edilir.</li><li><strong>Hasarlı paket:</strong> Paket hasarlı ulaşırsa kargo görevlisine tutanak tutturmanızı ve bize fotoğrafla WhatsApp'tan (0535 321 19 11) bildirmenizi rica ederiz; ürünü ücretsiz olarak yeniden gönderiyoruz.</li></ul>", "kunye": "<h2>KÜNYE</h2><p><strong>Marka:</strong> Betaguard<br><strong>Satıcı:</strong> Bedirhan Akyüz (şahıs işletmesi)<br><strong>Adres:</strong> Altıntepe Mahallesi, Babil Sitesi No:144, Menderes / İzmir<br><strong>Vergi Dairesi / No:</strong> Avanos V.D. / 23897325346<br><strong>Telefon / WhatsApp:</strong> 0535 321 19 11<br><strong>E-posta:</strong> info@betaguard.com.tr<br><strong>Instagram:</strong> @betaguard.tr<br><strong>Web:</strong> betaguard.com.tr</p>"};
  var MAIL = 'info@betaguard.com.tr';
  var MAP = [[/Gizlilik/i,'gizlilik'],[/Mesafeli/i,'mesafeli'],[/İade Koşul/i,'iade'],[/Kargo ve Teslimat/i,'kargo'],[/Künye/i,'kunye']];
  var css = [
    '.bg-pol-ov{position:fixed;inset:0;z-index:99995;background:rgba(6,6,8,.8);backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;padding:16px}',
    '.bg-pol-m{width:100%;max-width:760px;max-height:100%;display:flex;flex-direction:column;background:#16151A;border:1px solid #2A292E;border-radius:18px;color:#D9D5CE;font-family:Manrope,sans-serif}',
    '.bg-pol-hd{display:flex;justify-content:flex-end;padding:8px 10px 0}',
    '.bg-pol-x{appearance:none;border:0;background:transparent;color:#8E8A83;font-size:26px;line-height:1;cursor:pointer;padding:4px 10px}',
    '.bg-pol-b{overflow:auto;padding:0 26px 26px;font:500 14px/1.65 Manrope,sans-serif}',
    '.bg-pol-b h2{display:block!important;width:100%;margin:0 0 14px;font:800 20px/1.3 Manrope,sans-serif;color:#F2EFEA}',
    '.bg-pol-b h3{display:block!important;width:100%;margin:20px 0 6px;font:800 15px/1.4 Manrope,sans-serif;color:#E2C285}',
    '.bg-pol-b p{display:block!important;margin:0 0 10px}.bg-pol-b ul{display:block!important}.bg-pol-b li{display:list-item!important}.bg-pol-b br{display:inline!important}.bg-pol-b ul{margin:0 0 10px;padding-left:20px}.bg-pol-b li{margin:0 0 6px}',
    '.bg-pol-b strong{color:#F2EFEA}',
    '.bg-mail{color:inherit;text-decoration:none}.bg-mail:hover{color:#E2C285}'
  ].join('');
  var st = document.createElement('style'); st.id = 'bg-theme-css23'; st.textContent = css; (document.head || document.documentElement).appendChild(st);
  function open(key){
    if (!DOCS[key]) return;
    var ov = document.createElement('div'); ov.className = 'bg-pol-ov'; ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true');
    ov.innerHTML = '<div class="bg-pol-m"><div class="bg-pol-hd"><button class="bg-pol-x" aria-label="Kapat">×</button></div><div class="bg-pol-b">' + DOCS[key] + '</div></div>';
    document.body.appendChild(ov); document.documentElement.style.overflow = 'hidden';
    function close(){ ov.remove(); document.documentElement.style.overflow = ''; document.removeEventListener('keydown', key2); }
    function key2(e){ if (e.key === 'Escape') close(); }
    ov.querySelector('.bg-pol-x').onclick = close;
    ov.addEventListener('pointerdown', function(e){ if (e.target === ov) close(); });
    document.addEventListener('keydown', key2);
  }
  window.bgOpenPolicy = open;
  /* ayri sayfalar (ikas ozel sayfa): footer linkleri gercek URL'ye gider */
  var URLS = { gizlilik: '/pages/kvkk', mesafeli: '/pages/mesafeli-satis-sozlesmesi', iade: '/pages/iade-kosullari', kargo: '/pages/kargo-ve-teslimat', kunye: '/pages/kunye' };
  function which(a){ var t = (a.textContent || '').trim(); if (t.length > 40) return null; for (var i = 0; i < MAP.length; i++) if (MAP[i][0].test(t)) return MAP[i][1]; return null; }
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a'); if (!a) return;
    var h = a.getAttribute('href') || ''; if (h && h !== '#' && h.indexOf('javascript') !== 0) return;
    var k = which(a); if (!k) return;
    e.preventDefault(); e.stopPropagation();
    if (URLS[k]) location.href = URLS[k]; else open(k);
  }, true);
  function deco(){
    [].forEach.call(document.querySelectorAll('a'), function(a){
      var h = a.getAttribute('href'); if (h && h !== '#') return; var k = which(a); if (!k) return;
      if (URLS[k]) a.setAttribute('href', URLS[k]); else { if (!h) a.setAttribute('href', '#'); a.setAttribute('role','button'); }
      if (k === 'iade' && !a.getAttribute('data-bg-pol-more')) {
        a.setAttribute('data-bg-pol-more','1');
        var mk = function(txt){ var n = a.cloneNode(false); n.removeAttribute('data-bg-pol-more'); n.textContent = txt; var kk = which(n); n.setAttribute('href', URLS[kk] || '#'); return n; };
        var par = a.parentNode; if (!par) return;
        var holder = a; if (par.children.length === 1 && par.parentNode) { holder = par; }
        [['Kargo ve Teslimat'],['Künye']].reverse().forEach(function(x){
          if (holder === a) { a.parentNode.insertBefore(mk(x[0]), a.nextSibling); }
          else { var c = holder.cloneNode(false); c.appendChild(mk(x[0])); holder.parentNode.insertBefore(c, holder.nextSibling); }
        });
      }
    });
    [].forEach.call(document.querySelectorAll('a[href*="wa.me"]'), function(a){
      if (!/^İletişim · 0535/.test((a.textContent||'').trim()) || a.getAttribute('data-bg-mail')) return;
      a.setAttribute('data-bg-mail','1');
      var m = document.createElement('a'); m.className = 'bg-mail ' + (a.className || ''); m.href = 'mailto:' + MAIL; m.textContent = MAIL; m.setAttribute('data-bg-mail','1');
      var cs = a.getAttribute('style'); if (cs) m.setAttribute('style', cs);
      if (a.parentNode.children.length === 1 && a.parentNode.parentNode) { var w = a.parentNode.cloneNode(false); w.appendChild(m); a.parentNode.parentNode.insertBefore(w, a.parentNode.nextSibling); }
      else a.parentNode.insertBefore(m, a.nextSibling);
    });
    if (/^\/pages\/iletisim/.test(location.pathname) && !document.querySelector('.bg-contact-mail')) {
      var p = [].slice.call(document.querySelectorAll('.rich-text,p')).find(function(x){ return /İletişim formunu kullanarak/.test(x.textContent) && x.textContent.length < 120; });
      if (p) { var d = document.createElement('p'); d.className = 'bg-contact-mail'; d.style.cssText = 'margin:8px 0 0;font:500 14px/1.6 Manrope,sans-serif;color:#A3A09A'; d.innerHTML = 'E-posta: <a class="bg-mail" style="color:#E2C285" href="mailto:' + MAIL + '">' + MAIL + '</a> · WhatsApp: <a class="bg-mail" style="color:#E2C285" href="https://wa.me/905353211911">0535 321 19 11</a>'; p.parentNode.insertBefore(d, p.nextSibling); }
    }
  }
  var q = false;
  function sch(){ if (q) return; q = true; setTimeout(function(){ q = false; try { deco(); } catch (e) {} }, 200); }
  function go(){ sch(); new MutationObserver(sch).observe(document.documentElement, { childList: true, subtree: true }); }
  if (document.readyState !== 'loading') setTimeout(go, 500); else document.addEventListener('DOMContentLoaded', function(){ setTimeout(go, 500); });
})();

/* ===== 10_v24.js ===== */
/* v24: Desen seçici + renge göre keşfet */
(function(){
  if (window.__bgV24) return; window.__bgV24 = 1;
  var IMG = '/images/3343706a-8edb-4c74-a651-8671f39feb90/';
  var DESC = {
    'Line': 'Kesişen keskin çizgiler. Dinamik ve modern bir görünüm.',
    'Tactical': 'Kamuflaj dokusu. Sahada sert, arazide iddialı.',
    'Carbon': 'Karbon fiber dokusu. Sade, teknik ve zamansız.',
    'Royal': 'Barok motifler. Klasik ve şık bir duruş.',
    'Mono': 'Tek düz renk. 9 tonla en sade seçenek.',
    'Topografik': 'Harita eş yükselti çizgileri. Gezginler için.',
    'Nexus': 'Devre kartı deseni. Teknolojiyi üstünde taşı.',
    'Hexagonal': 'Petek geometrisi. Güçlü ve dikkat çekici.',
    'Lego': 'Renkli tuğlalar. Eğlenceli ve tek.'
  };
  var FAM = [
    ['siyah','Siyah','#1b1b1d'],
    ['beyaz','Beyaz & Gri','#e6e3dc'],
    ['mavi','Mavi','#2f6fd6'],
    ['yesil','Yeşil','#3f8a4a'],
    ['kirmizi','Kırmızı & Pembe','#c8323c'],
    ['sicak','Sıcak & Renkli','linear-gradient(135deg,#e7b416,#e06a1b 55%,#8a5a3c)']
  ];
  function fam(name){
    var w = name.split(' ').pop().toLowerCase();
    if (/black|carbon/.test(w)) return 'siyah';
    if (/white|silver|grey|gray/.test(w)) return 'beyaz';
    if (/navy|blue|cyan/.test(w)) return 'mavi';
    if (/green/.test(w)) return 'yesil';
    if (/red|pink/.test(w)) return 'kirmizi';
    return 'sicak';
  }
  function iid(s){ var m = /\/images\/[^/]+\/([^/]+)\//.exec(s || ''); return m ? m[1] : ''; }
  function u(id, sz){ return IMG + id + '/image_' + sz + '.webp'; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }

  function collect(){
    var ds = document.querySelector('[data-bg-desen]'), wl = document.querySelector('[data-bg-wall]');
    if (!ds || !wl || !ds.querySelector('.bg-ds-card') || !wl.querySelector('.bg-wall-t')) return null;
    var wall = {};
    [].forEach.call(wl.querySelectorAll('.bg-wall-t'), function(a){
      var n = (a.querySelector('span') || a).textContent.trim();
      var slug = (a.getAttribute('href') || '').split('desen=')[1] || '';
      var img = a.querySelector('img');
      if (!wall[n] && img) wall[n] = { slug: slug, dev: iid(img.getAttribute('src')) };
    });
    var series = [];
    [].forEach.call(ds.querySelectorAll('.bg-ds-card'), function(c){
      var n = c.querySelector('b').textContent.trim();
      var card = iid(c.querySelector('img').getAttribute('src'));
      var cols = [].map.call(c.querySelectorAll('.bg-ds-dots i'), function(i){ return { name: i.title, sw: iid(i.style.backgroundImage) }; });
      if (!cols.length) cols = [{ name: n, sw: card }];
      var def = (c.getAttribute('href') || '').split('desen=')[1] || '';
      cols = cols.filter(function(x){ return wall[x.name]; }).map(function(x){
        return { name: x.name, short: x.name === n ? n : x.name.replace(n + ' ', ''), sw: x.sw, dev: wall[x.name].dev, slug: wall[x.name].slug, series: n, fam: fam(x.name) };
      });
      if (!cols.length) return;
      var di = 0; cols.forEach(function(x, i){ if (x.slug === def) di = i; });
      series.push({ name: n, card: card, cols: cols, def: di });
    });
    return series.length ? series : null;
  }

  var css = [
    '[data-v24] *{box-sizing:border-box}[data-v24]{min-width:0;max-width:100%}',
    '[data-bg-wall][data-v24]{display:block;max-width:1240px;margin:0 auto;padding:56px 24px 24px;overflow:visible}',
    '[data-bg-desen][data-v24]{padding-bottom:40px}',
    '.bg24-h{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin:0 0 28px}',
    '.bg24-h .bg-eyebrow{display:block}.bg24-h h2{margin:6px 0 8px!important;font:italic 800 40px/1.1 Archivo,sans-serif!important;color:#F2F0EB!important;letter-spacing:-.01em}',
    '.bg24-h p{margin:0!important;max-width:560px;font:500 15px/1.6 Manrope,sans-serif!important;color:#A9A59D!important}',
    '@media (max-width:767px){.bg24-h h2{font-size:28px!important}}',
    '.bg24-studio{display:grid;grid-template-columns:minmax(0,1.08fr) minmax(0,1fr);gap:28px;align-items:start}',
    '.bg24-stage{position:relative;border-radius:22px;overflow:hidden;background:#EFEEEC;aspect-ratio:1/1}',
    '.bg24-stage img.bg24-dev{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .35s ease}',
    '.bg24-stage img.bg24-dev.out{opacity:0}',
    '.bg24-zoom{position:absolute;left:18px;bottom:18px;display:flex;align-items:center;gap:12px;padding:8px 18px 8px 8px;border-radius:999px;background:rgba(14,14,15,.86);backdrop-filter:blur(6px);color:#F2F0EB}',
    '.bg24-zoom i{width:54px;height:54px;border-radius:50%;background-size:cover;background-position:center;border:2px solid rgba(255,255,255,.85);flex:none}',
    '.bg24-zoom b{display:block;font:800 16px/1.2 Manrope,sans-serif}.bg24-zoom small{display:block;font:600 12px/1.3 Manrope,sans-serif;color:#A9A59D}',
    '.bg24-panel{display:flex;flex-direction:column;gap:22px}',
    '.bg24-lbl{font:700 12px/1 Manrope,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#8E8A83;margin:0 0 12px}',
    '.bg24-ser{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}',
    '.bg24-s{appearance:none;display:flex;align-items:center;gap:10px;padding:8px;border-radius:14px;border:1px solid #26262A;background:#141416;color:#D9D5CE;cursor:pointer;text-align:left;font:700 14px/1.2 Manrope,sans-serif;transition:border-color .2s,background .2s}',
    '.bg24-s i{width:40px;height:40px;border-radius:10px;background-size:cover;background-position:center;flex:none}',
    '.bg24-s small{display:block;font:600 11px/1.3 Manrope,sans-serif;color:#8E8A83;margin-top:2px}',
    '.bg24-s:hover{border-color:#4a463e}.bg24-s[aria-pressed=true]{border-color:#C9A45C;background:#1c1a16;color:#F2F0EB}',
    '.bg24-cols{display:flex;flex-wrap:wrap;gap:10px}',
    '.bg24-c{appearance:none;width:44px;height:44px;border-radius:50%;padding:0;border:2px solid transparent;background:transparent;cursor:pointer;transition:transform .15s}',
    '.bg24-c i{display:block;width:100%;height:100%;border-radius:50%;background-size:cover;background-position:center;border:1px solid rgba(255,255,255,.18)}',
    '.bg24-c:hover{transform:scale(1.08)}.bg24-c[aria-pressed=true]{border-color:#C9A45C;padding:3px}',
    '.bg24-cn{margin:10px 0 0;font:600 14px/1.4 Manrope,sans-serif;color:#F2F0EB}',
    '.bg24-desc{margin:0;font:500 15px/1.6 Manrope,sans-serif;color:#A9A59D}',
    '.bg24-cta{display:flex;flex-wrap:wrap;gap:12px;align-items:center}',
    '.bg24-go{display:inline-flex;align-items:center;gap:8px;padding:14px 26px;border-radius:999px;background:#C9A45C;color:#141210!important;font:800 15px/1 Manrope,sans-serif;text-decoration:none!important;transition:background .2s}',
    '.bg24-go:hover{background:#E2C285}',
    '.bg24-sec{display:inline-flex;padding:13px 22px;border-radius:999px;border:1px solid #4a463e;color:#E2C285!important;font:700 14px/1 Manrope,sans-serif;text-decoration:none!important}',
    '.bg24-sec:hover{border-color:#C9A45C}',
    '.bg24-f{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 22px}',
    '.bg24-fb{appearance:none;display:inline-flex;align-items:center;gap:8px;padding:9px 16px 9px 10px;border-radius:999px;border:1px solid #2c2b30;background:#141416;color:#D9D5CE;font:700 13px/1 Manrope,sans-serif;cursor:pointer;white-space:nowrap}',
    '.bg24-fb i{width:16px;height:16px;border-radius:50%;border:1px solid rgba(255,255,255,.2)}',
    '.bg24-fb em{font-style:normal;color:#8E8A83;font-weight:600}',
    '.bg24-fb[aria-pressed=true]{border-color:#C9A45C;background:#1c1a16;color:#F2F0EB}',
    '.bg24-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}',
    '.bg24-t{display:block;border-radius:18px;overflow:hidden;background:#141416;border:1px solid #26262A;text-decoration:none!important;color:#F2F0EB;transition:border-color .2s,transform .2s}',
    '.bg24-t:hover{border-color:#C9A45C;transform:translateY(-2px)}',
    '.bg24-t .im{position:relative;display:block;aspect-ratio:1/1;background:#EFEEEC;overflow:hidden}',
    '.bg24-t .im img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .4s}',
    '.bg24-t:hover .im img{transform:scale(1.04)}',
    '.bg24-t .ft{display:flex;align-items:center;gap:10px;padding:10px 12px}',
    '.bg24-t .ft i{width:30px;height:30px;border-radius:50%;background-size:cover;background-position:center;flex:none;border:1px solid rgba(255,255,255,.18)}',
    '.bg24-t .ft b{display:block;font:800 14px/1.2 Manrope,sans-serif}.bg24-t .ft small{display:block;font:600 11px/1.3 Manrope,sans-serif;color:#8E8A83}',
    '.bg24-more{display:flex;justify-content:center;margin:22px 0 0}',
    '.bg24-more button{appearance:none;cursor:pointer;background:transparent}',
    '@media (max-width:1023px){.bg24-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}',
    '@media (max-width:899px){.bg24-studio{grid-template-columns:minmax(0,1fr);gap:20px}.bg24-ser{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;margin:0;padding:0 0 4px;scrollbar-width:none}.bg24-ser::-webkit-scrollbar{display:none}.bg24-s{flex:0 0 auto;scroll-snap-align:start;padding:6px 14px 6px 6px}.bg24-h{display:block}.bg24-h .bg24-sec{display:none}}',
    '@media (max-width:767px){.bg24-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.bg24-f{flex-wrap:nowrap;overflow-x:auto;margin:0 0 18px;padding:0 0 4px;scrollbar-width:none}.bg24-f::-webkit-scrollbar{display:none}.bg24-zoom{left:10px;bottom:10px;padding:6px 14px 6px 6px}.bg24-zoom i{width:42px;height:42px}.bg24-t .ft{padding:8px 10px}.bg24-t .ft i{width:24px;height:24px}.bg24-t .ft b{font-size:13px}.bg24-go{flex:1;justify-content:center}}'
  ].join('');

  function studio(sec, S){
    var st = { s: 0, c: S[0].def };
    sec.innerHTML =
      '<div class="bg24-h"><div><h2>Desenler</h2>' +
      '<p>9 seri, 39 renk. Seçtiğin desen kamera, lens, drone ve gimbal üzerinde görünür.</p></div>' +
      '<a class="bg24-sec" href="/betaguard-kaplama">Tüm ürünler</a></div>' +
      '<div class="bg24-studio"><div class="bg24-stage"><img class="bg24-dev" alt="" decoding="async">' +
      '<div class="bg24-zoom"><i></i><span><b></b><small>Desen yakın görünüm</small></span></div></div>' +
      '<div class="bg24-panel"><div><p class="bg24-lbl">Seri</p><div class="bg24-ser" role="group" aria-label="Seri">' +
      S.map(function(x, i){ return '<button type="button" class="bg24-s" data-i="' + i + '"><i style="background-image:url(' + u(x.card, 180) + ')"></i><span>' + esc(x.name) + '<small>' + (x.cols.length > 1 ? x.cols.length + ' renk' : 'tek renk') + '</small></span></button>'; }).join('') +
      '</div></div><div class="bg24-cw"><p class="bg24-lbl">Renk</p><div class="bg24-cols" role="group" aria-label="Renk"></div><p class="bg24-cn"></p></div>' +
      '<p class="bg24-desc"></p><div class="bg24-cta"><a class="bg24-go" href="#">Bu desenle başla</a></div></div></div>';
    var dev = sec.querySelector('.bg24-dev'), zi = sec.querySelector('.bg24-zoom i'), zb = sec.querySelector('.bg24-zoom b');
    var cols = sec.querySelector('.bg24-cols'), cn = sec.querySelector('.bg24-cn'), desc = sec.querySelector('.bg24-desc'), go = sec.querySelector('.bg24-go'), cw = sec.querySelector('.bg24-cw');
    var tok = 0;
    function show(){
      var s = S[st.s], c = s.cols[st.c];
      [].forEach.call(sec.querySelectorAll('.bg24-s'), function(b, i){ b.setAttribute('aria-pressed', i === st.s ? 'true' : 'false'); });
      cols.innerHTML = s.cols.map(function(x, i){ return '<button type="button" class="bg24-c" data-i="' + i + '" title="' + esc(x.name) + '" aria-label="' + esc(x.name) + '" aria-pressed="' + (i === st.c) + '"><i style="background-image:url(' + u(x.sw, 180) + ')"></i></button>'; }).join('');
      cw.style.display = s.cols.length > 1 ? '' : 'none';
      cn.textContent = c.short + (s.cols.length > 1 ? ' · ' + (st.c + 1) + '/' + s.cols.length : '');
      desc.textContent = DESC[s.name] || '';
      zi.style.backgroundImage = 'url(' + u(c.sw, 360) + ')'; zb.textContent = c.name;
      go.setAttribute('href', '/betaguard-kaplama?desen=' + c.slug);
      dev.alt = c.name + ' kaplama: kamera, lens, drone ve gimbal';
      var src = u(c.dev, 540), my = ++tok;
      if (dev.getAttribute('src') === src) return;
      if (!dev.getAttribute('src')) { dev.src = src; return; }
      dev.classList.add('out');
      var pre = new Image(); pre.onload = pre.onerror = function(){ if (my !== tok) return; dev.src = src; dev.classList.remove('out'); }; pre.src = src;
      s.cols.forEach(function(x){ (new Image()).src = u(x.dev, 540); });
    }
    sec.addEventListener('click', function(e){
      var b = e.target.closest('.bg24-s'); if (b) { st.s = +b.getAttribute('data-i'); st.c = S[st.s].def; show(); return; }
      var c = e.target.closest('.bg24-c'); if (c) { st.c = +c.getAttribute('data-i'); show(); }
    });
    show();
  }

  var TR = { siyah: 'Siyah tonlar', beyaz: 'Beyaz & gri tonlar', mavi: 'Mavi tonlar', yesil: 'Yeşil tonlar', kirmizi: 'Kırmızı & pembe tonlar', sicak: 'Sıcak & renkli tonlar' };
  var HEAD = ['Line Cyan','Tactical Red','Topografik White','Mono Blue','Royal Gold','Carbon','Hexagonal Green','Lego'];
  function order(all){
    var head = [];
    HEAD.forEach(function(n){ for (var i = 0; i < all.length; i++) if (all[i].name === n) { head.push(all[i]); break; } });
    all = all.filter(function(x){ return head.indexOf(x) < 0; });
    var q = {}; FAM.forEach(function(f){ q[f[0]] = []; });
    all.forEach(function(x){ q[x.fam].push(x); });
    var seq = ['siyah','mavi','kirmizi','beyaz','yesil','sicak'], out = [], last = [];
    while (out.length < all.length) {
      seq.forEach(function(f){
        var a = q[f]; if (!a.length) return;
        var k = 0; for (var i = 0; i < a.length; i++) if (last.indexOf(a[i].series) < 0) { k = i; break; }
        var x = a.splice(k, 1)[0]; out.push(x); last.push(x.series); if (last.length > 3) last.shift();
      });
    }
    return head.concat(out);
  }

  function wall(sec, S){
    var all = []; S.forEach(function(s){ s.cols.forEach(function(c){ all.push(c); }); });
    var mix = order(all), st = { f: 'all', open: false }, LIM = 8;
    var cnt = {}; all.forEach(function(x){ cnt[x.fam] = (cnt[x.fam] || 0) + 1; });
    sec.innerHTML =
      '<div class="bg24-h"><div><span class="bg-eyebrow">RENGE GÖRE KEŞFET</span><h2>Önce rengini seç</h2>' +
      '<p>' + all.length + ' renk seçeneği. Bir tona dokun, o renkteki tüm desenleri kamera, lens, drone ve gimbal üzerinde gör.</p></div></div>' +
      '<div class="bg24-f" role="group" aria-label="Renk filtresi"><button type="button" class="bg24-fb" data-f="all"><i style="background:conic-gradient(#1b1b1d 0 60deg,#e6e3dc 0 120deg,#2f6fd6 0 180deg,#3f8a4a 0 240deg,#c8323c 0 300deg,#e7b416 0)"></i>Tümü <em>' + all.length + '</em></button>' +
      FAM.filter(function(f){ return cnt[f[0]]; }).map(function(f){ return '<button type="button" class="bg24-fb" data-f="' + f[0] + '"><i style="background:' + f[2] + '"></i>' + f[1] + ' <em>' + cnt[f[0]] + '</em></button>'; }).join('') +
      '</div><div class="bg24-grid"></div><div class="bg24-more"><button type="button" class="bg24-sec"></button></div>';
    var grid = sec.querySelector('.bg24-grid'), more = sec.querySelector('.bg24-more'), mb = more.querySelector('button');
    function show(){
      [].forEach.call(sec.querySelectorAll('.bg24-fb'), function(b){ b.setAttribute('aria-pressed', b.getAttribute('data-f') === st.f ? 'true' : 'false'); });
      var list = st.f === 'all' ? mix : mix.filter(function(x){ return x.fam === st.f; });
      var cut = st.f === 'all' && !st.open ? list.slice(0, LIM) : list;
      grid.innerHTML = cut.map(function(x){
        return '<a class="bg24-t" href="/betaguard-kaplama?desen=' + x.slug + '"><span class="im"><img src="' + u(x.dev, 540) + '" alt="' + esc(x.name) + ' kaplama" loading="lazy" decoding="async"></span>' +
          '<span class="ft"><i style="background-image:url(' + u(x.sw, 180) + ')"></i><span><b>' + esc(x.name) + '</b><small>' + esc(TR[x.fam]) + '</small></span></span></a>';
      }).join('');
      more.style.display = st.f === 'all' && list.length > LIM ? '' : 'none';
      mb.textContent = st.open ? 'Daha az göster' : 'Tüm ' + list.length + ' rengi göster';
    }
    sec.addEventListener('click', function(e){
      var b = e.target.closest('.bg24-fb'); if (b) { st.f = b.getAttribute('data-f'); show(); return; }
      if (e.target.closest('.bg24-more button')) { st.open = !st.open; show(); if (!st.open) sec.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
    show();
  }

  var hide = document.createElement('style'); hide.id = 'bg-hide24'; hide.textContent = '[data-bg-desen]:not([data-v24]),[data-bg-wall]:not([data-v24]){visibility:hidden}';
  (document.head || document.documentElement).appendChild(hide);
  setTimeout(function(){ hide.remove(); }, 5000);
  var DATA = null;
  function run(){
    var ds = document.querySelector('[data-bg-desen]'), wl = document.querySelector('[data-bg-wall]');
    if (!ds || !wl) return;
    if (ds.getAttribute('data-v24') && wl.getAttribute('data-v24')) return;
    if (!DATA) DATA = collect(); if (!DATA) return;
    if (!document.getElementById('bg-theme-css24')) { var st = document.createElement('style'); st.id = 'bg-theme-css24'; st.textContent = css; (document.head || document.documentElement).appendChild(st); }
    if (!ds.getAttribute('data-v24')) { ds.setAttribute('data-v24', '1'); studio(ds, DATA); }
    if (!wl.getAttribute('data-v24')) { wl.setAttribute('data-v24', '1'); wall(wl, DATA); }
  }
  var q = false;
  function sch(){ if (q) return; q = true; setTimeout(function(){ q = false; try { run(); } catch (e) {} }, 150); }
  function go(){ sch(); new MutationObserver(sch).observe(document.documentElement, { childList: true, subtree: true }); }
  if (document.readyState !== 'loading') setTimeout(go, 300); else document.addEventListener('DOMContentLoaded', function(){ setTimeout(go, 300); });
})();

/* ===== 11_v25.js ===== */
/* v25: cerez onayi, hero netligi, metin duzeltmeleri, hizalama, bolum sirasi, odeme satiri */
(function(){
  if (window.__bgV25) return; window.__bgV25 = 1;
  var CK = 'bg_cookie_v1';
  function getC(){ try { return localStorage.getItem(CK); } catch (e) { return null; } }
  function setC(v){ try { localStorage.setItem(CK, v); } catch (e) {} }

  /* --- Meta Pixel: onay yoksa beklet --- */
  function px(cmd){ var n = 0; (function t(){ if (typeof window.fbq === 'function') { try { window.fbq('consent', cmd); } catch (e) {} return; } if (n++ < 150) setTimeout(t, 100); })(); }
  if (getC() !== 'all') px('revoke');

  var css = [
    /* hizalama: tum bolumler hero ile ayni genislikte */
    '@media (min-width:768px){[data-bg-best],[data-bg-why],[data-bg-kt],[data-bg-desen],#nasil-uygulanir,[data-bg-wall],.bg-faq-in,[data-bg-home]>.bg-sec:last-child{max-width:1500px!important;width:100%!important;margin-left:auto!important;margin-right:auto!important;padding-left:24px!important;padding-right:24px!important;box-sizing:border-box!important}}',
    /* bolum sirasi: DOM tasimadan, CSS order ile */
    'div:has(> [data-bg-home]){display:flex!important;flex-direction:column!important}',
    '[data-bg-home]{display:contents!important}',
    '[data-bg-home]>*{order:8}',
    '[data-bg-best]{order:1}[data-bg-desen]{order:2}[data-bg-wall]{order:3}[data-bg-why]{order:4}#nasil-uygulanir{order:5}[data-bg-kt]{order:6}[data-bg-insta]{order:7}[data-bg-faq]{order:9}[data-bg-home]>.bg-sec:last-child{order:10}',
    '[data-bg-insta],[data-bg-why]{margin-top:56px!important;margin-bottom:0!important}[data-bg-kt]{margin-top:40px!important;margin-bottom:0!important}',
    '#nasil-uygulanir .bg-grid{margin-top:22px!important}[data-bg-faq]{margin-top:64px!important}',
    '[data-bg-wall],[data-bg-desen],[data-bg-best],[data-bg-why],[data-bg-kt],[data-bg-faq],#nasil-uygulanir{width:100%;box-sizing:border-box}@media (max-width:767px){[data-bg-desen][data-v24],[data-bg-wall][data-v24]{padding-left:16px!important;padding-right:16px!important}}',
    /* basliklar: marka stili (italik) */
    '.bg-why h2,#nasil-uygulanir h2{font-family:Archivo,sans-serif!important;font-style:italic!important;font-weight:800!important}',
    '.bg-kt h3{font-family:Archivo,sans-serif!important;font-style:italic!important;font-weight:800!important}',
    '#nasil-uygulanir h2{margin-bottom:24px!important}',
    /* hero */
    '.bg-hero h1 .bg-h1s{display:block;margin-top:14px;font:italic 800 26px/1.2 Archivo,sans-serif;color:#C9A45C;letter-spacing:0}',
    '@media (max-width:767px){.bg-hero h1 .bg-h1s{font-size:19px;margin-top:10px}}',
    /* odeme satiri */
    '.bg-pay{display:flex;flex-wrap:wrap;align-items:center;gap:10px 22px;padding:18px 0;margin:0 0 4px;font:600 13px/1.4 Manrope,sans-serif;color:#A9A59D}',
    '.bg-pay span{display:inline-flex;align-items:center;gap:8px}.bg-pay svg{width:18px;height:18px;flex:none;stroke:#C9A45C;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
    /* cerez seridi */
    '.bg-cookie{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:99990;width:min(720px,calc(100% - 24px));display:flex;align-items:center;gap:16px;padding:14px 16px 14px 20px;border-radius:16px;background:#16151A;border:1px solid #2A292E;box-shadow:0 12px 40px rgba(0,0,0,.5);color:#D9D5CE;font:500 13px/1.55 Manrope,sans-serif;box-sizing:border-box}',
    '.bg-cookie p{margin:0;flex:1}.bg-cookie .t::before{content:"Sitenin çalışması için zorunlu çerezler, reklamlarımızı ölçmek için pazarlama çerezleri kullanıyoruz. Ayrıntılar:"}.bg-cookie a::after{content:"Gizlilik ve Çerez Politikası"}.bg-cookie .b .n::after{content:"Sadece zorunlu"}.bg-cookie .b .y::after{content:"Kabul et"}.bg-cookie a{color:#E2C285;text-decoration:underline;cursor:pointer}',
    '.bg-cookie .b{display:flex;gap:8px;flex:none}',
    '.bg-cookie button{appearance:none;cursor:pointer;border-radius:999px;padding:10px 16px;font:700 13px/1 Manrope,sans-serif;white-space:nowrap}',
    '.bg-cookie .n{background:transparent;border:1px solid #4a463e;color:#D9D5CE}.bg-cookie .y{background:#C9A45C;border:1px solid #C9A45C;color:#141210}',
    '@media (max-width:640px){.bg-cookie{flex-direction:column;align-items:stretch;gap:12px;bottom:10px;padding:14px}.bg-cookie .b button{flex:1}}'
  ].join('');
  var st = document.createElement('style'); st.id = 'bg-theme-css25'; st.textContent = css; (document.head || document.documentElement).appendChild(st);

  function banner(){
    if (getC() || document.querySelector('.bg-cookie') || !document.body) return;
    var b = document.createElement('div'); b.className = 'bg-cookie'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', 'Çerez tercihi');
    b.setAttribute('aria-describedby','bg-ck-t'); b.innerHTML = '<p id="bg-ck-t" aria-label="Sitenin çalışması için zorunlu çerezler, reklamlarımızı ölçmek için pazarlama çerezleri kullanıyoruz."><span class="t" aria-hidden="true"></span> <a data-p="1" href="/pages/kvkk" aria-label="Gizlilik ve Çerez Politikası"></a></p><div class="b"><button type="button" class="n" aria-label="Sadece zorunlu"></button><button type="button" class="y" aria-label="Kabul et"></button></div>';
    b.querySelector('a').onclick = function(e){ e.preventDefault(); if (window.bgOpenPolicy) window.bgOpenPolicy('gizlilik'); };
    b.querySelector('.n').onclick = function(){ setC('min'); px('revoke'); b.remove(); };
    b.querySelector('.y').onclick = function(){ setC('all'); px('grant'); b.remove(); };
    document.body.appendChild(b);
  }

  var FAQ = [
    [/^Siparişim ne zaman kargoya verilir/, 'Kaplamalar siparişe özel üretilir ve 1-2 iş gününde Aras Kargo ile gönderilir. 2.000 ₺ ve üzeri siparişlerde kargo ücretsiz, altındaki siparişlerde 200 ₺\'dir.'],
    [/^Hangi ödeme yöntemleri var/, 'Kredi kartı ve banka kartıyla, ikas güvenli ödeme altyapısı üzerinden ödeyebilirsin. Kredi kartına 12 aya varan taksit var, taksit farkı ödeme sayfasında görünür.'],
    [/^İade veya değişim yapabilir miyim/, 'Kaplamalar seçtiğin cihaza özel üretildiği için cayma hakkı kapsamında değildir. Üretim hatası, yanlış ürün ya da kargo hasarı gibi bizden kaynaklı bir sorunda aynı ürünü ücretsiz olarak yeniden gönderiyoruz; ürünün fotoğrafıyla WhatsApp\'tan bildirmen yeterli.']
  ];

  function texts(){
    /* hero */
    var h1 = document.querySelector('.bg-hero h1');
    if (h1 && !h1.getAttribute('data-v25')) { h1.setAttribute('data-v25', '1'); h1.innerHTML = '<span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap">Kamera, lens ve drone kaplama: </span>Ekipmanını koru.<br>Tarzını yansıt.'; }
    /* neden kaplanmali: darbe iddiasi */
    var why = document.querySelector('.bg-why');
    if (why && !why.getAttribute('data-v25')) {
      var w = document.createTreeWalker(why, NodeFilter.SHOW_TEXT), n, hit = false;
      while ((n = w.nextNode())) { if (/Darbeler cihaza değil kaplamaya gelir/.test(n.nodeValue)) { n.nodeValue = n.nodeValue.replace('Darbeler cihaza değil kaplamaya gelir', 'Çizik ve sürtünmeler cihaza değil kaplamaya gelir'); hit = true; } }
      if (hit) why.setAttribute('data-v25', '1');
    }
    /* kesimi tuttur emojisi */
    var kt = document.querySelector('.bg-kt h3');
    if (kt && /🎯/.test(kt.textContent)) { var tw = document.createTreeWalker(kt, NodeFilter.SHOW_TEXT), t; while ((t = tw.nextNode())) t.nodeValue = t.nodeValue.replace(/🎯\s*/g, ''); }
    /* SSS */
    var faq = document.querySelector('[data-bg-faq]');
    if (faq && !faq.getAttribute('data-v25')) {
      var items = faq.querySelectorAll('details'), done = 0;
      [].forEach.call(items, function(d){
        var s = d.querySelector('summary'); if (!s) return; var q = s.textContent.trim();
        FAQ.forEach(function(f){ if (f[0].test(q)) { var a = [].filter.call(d.children, function(c){ return c !== s; }); if (a.length) { var p = a[0].querySelector('p') || a[0]; p.textContent = f[1]; done++; } } });
      });
      if (done) faq.setAttribute('data-v25', '1');
      var ld = document.getElementById('bg-faq-ld');
      if (ld && !ld.getAttribute('data-v25')) {
        try { var j = JSON.parse(ld.textContent); (j.mainEntity || []).forEach(function(e){ FAQ.forEach(function(f){ if (f[0].test(e.name || '') && e.acceptedAnswer) e.acceptedAnswer.text = f[1]; }); }); ld.textContent = JSON.stringify(j); ld.setAttribute('data-v25', '1'); } catch (e) {}
      }
    }
  }

  function reorder(){
    if (window.__bgSira) return;
    var home = document.querySelector('[data-bg-home]'); if (!home || !home.parentElement) return;
    var P = home.parentElement;
    var seq = ['[data-bg-best]', '[data-bg-desen]', '[data-bg-wall]', '[data-bg-why]', '#nasil-uygulanir', '[data-bg-kt]', '[data-bg-insta]'].map(function(s){ return document.querySelector(s); });
    if (seq.some(function(x){ return !x; })) return;
    if (!document.querySelector('[data-bg-desen][data-v24]') || !document.querySelector('[data-bg-wall][data-v24]')) return;
    var ok = true;
    for (var i = 0; i < seq.length; i++) { var nx = i < seq.length - 1 ? seq[i + 1] : home; if (seq[i].parentElement !== P || seq[i].nextElementSibling !== nx) { ok = false; break; } }
    if (ok) return;
    seq.forEach(function(x){ P.insertBefore(x, home); });
  }

  function pay(){
    var fb = document.querySelector('[data-bg-fbottom]');
    if (!fb || !fb.parentElement || document.querySelector('.bg-pay')) return;
    var r = document.createElement('div'); r.className = 'bg-pay';
    r.innerHTML =
      '<span><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h3"/></svg>Kredi kartı / banka kartı</span>' +
      '<span><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h10"/></svg>12 aya varan taksit</span>' +
      '<span><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>Güvenli ödeme (ikas)</span>' +
      '<span><svg viewBox="0 0 24 24"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/></svg>Aras Kargo ile 1-2 iş gününde kargoda</span>';
    fb.parentElement.insertBefore(r, fb);
  }

  /* cerez seridi: ilk etkilesimde ya da 4 sn sonra (acilis boyamasini/LCP'yi geciktirmesin) */
  var bOk = false;
  function bGo(){ if (bOk) return; bOk = true; try { banner(); } catch (e) {} }
  /* bant ilk etkilesimde gelir (kaydirma, dokunma, fare, tus): sayfa acilisinin LCP'sini cerez metni ele gecirmesin */
  ['pointerdown','pointermove','keydown','scroll','wheel','touchstart'].forEach(function(ev){ window.addEventListener(ev, bGo, { once: true, passive: true }); });
  function run(){ try { texts(); } catch (e) {} try { pay(); } catch (e) {} if (bOk) { try { banner(); } catch (e) {} } }
  var q = false;
  function sch(){ if (q) return; q = true; setTimeout(function(){ q = false; run(); }, 200); }
  function go(){ sch(); new MutationObserver(sch).observe(document.documentElement, { childList: true, subtree: true }); }
  if (document.readyState !== 'loading') setTimeout(go, 400); else document.addEventListener('DOMContentLoaded', function(){ setTimeout(go, 400); });
})();

/* ===== 12_v26.js ===== */
/* v26: cihaz bazli ilanlar - cihaz sayfasi, Setini tamamla, cihaz secici, kategori marka cipleri, populer cihazlar, eski urun yonlendirme */
(function(){
  if (window.__bgV26) return; window.__bgV26 = 1;
  var D = [["canon-eos-250d-200d-mark-ii-kaplama", "K", "Canon", "EOS 250D (200D Mark II)", 1750, "kamera-canon-eos-200d-mark-ii"], ["canon-eos-5d-mark-iv-kaplama", "K", "Canon", "EOS 5D Mark IV", 2000, "kamera-canon-eos-5d-mark-iv"], ["canon-eos-6d-mark-ii-kaplama", "K", "Canon", "EOS 6D Mark II", 2000, "kamera-canon-eos-6d-mark-ii"], ["canon-eos-90d-kaplama", "K", "Canon", "EOS 90D", 2000, "kamera-canon-eos-90d"], ["canon-eos-m50-m50-mark-ii-kaplama", "K", "Canon", "EOS M50 / M50 Mark II", 1750, "kamera-canon-eos-m50-m50-mark-ii"], ["canon-eos-r1-kaplama", "K", "Canon", "EOS R1", 2500, "kamera-canon-eos-r1"], ["canon-eos-r10-kaplama", "K", "Canon", "EOS R10", 2000, "kamera-canon-eos-r10"], ["canon-eos-r100-kaplama", "K", "Canon", "EOS R100", 2000, "kamera-canon-eos-r100"], ["canon-eos-r3-kaplama", "K", "Canon", "EOS R3", 2500, "kamera-canon-eos-r3"], ["canon-eos-r5-kaplama", "K", "Canon", "EOS R5", 2000, "kamera-canon-eos-r5"], ["canon-eos-r5-mark-ii-kaplama", "K", "Canon", "EOS R5 Mark II", 2000, "kamera-canon-eos-r5-mark-ii"], ["canon-eos-r50-kaplama", "K", "Canon", "EOS R50", 2000, "kamera-canon-eos-r50"], ["canon-eos-r50-v-kaplama", "K", "Canon", "EOS R50 V", 2000, "kamera-canon-eos-r50-v"], ["canon-eos-r5-c-kaplama", "K", "Canon", "EOS R5 C", 2000, "kamera-canon-eos-r5c"], ["canon-eos-r6-kaplama", "K", "Canon", "EOS R6", 2000, "kamera-canon-eos-r6"], ["canon-eos-r6-mark-ii-kaplama", "K", "Canon", "EOS R6 Mark II", 2000, "kamera-canon-eos-r6-mark-ii"], ["canon-eos-r6-mark-iii-kaplama", "K", "Canon", "EOS R6 Mark III", 2000, "kamera-canon-eos-r6-mark-iii"], ["canon-eos-r7-kaplama", "K", "Canon", "EOS R7", 2000, "kamera-canon-eos-r7"], ["canon-eos-r8-kaplama", "K", "Canon", "EOS R8", 2000, "kamera-canon-eos-r8"], ["canon-eos-rp-kaplama", "K", "Canon", "EOS RP", 2000, "kamera-canon-eos-rp"], ["canon-powershot-g7-x-mark-ii-kaplama", "K", "Canon", "PowerShot G7 X Mark II", 1750, "kamera-canon-powershot-g7x-mark-ii"], ["canon-rf-100-400mm-f5-6-8-is-usm-lens-kaplama", "L", "Canon", "RF 100-400mm F5.6-8 IS USM", 2500, "lens-canon-rf-100-400mm-f5-6-8-is-usm"], ["canon-rf-100-500mm-f4-5-7-1-l-is-usm-lens-kaplama", "L", "Canon", "RF 100-500mm f4.5-7.1 L IS USM", 2500, "lens-canon-rf-100-500mm-f4-5-7-1-l-is-usm"], ["canon-rf-100mm-f2-8l-macro-is-usm-lens-kaplama", "L", "Canon", "RF 100mm f2.8L Macro IS USM", 1500, "lens-canon-rf-100mm-f2-8l-macro-is-usm"], ["canon-rf-15-35mm-f2-8-l-is-usm-lens-kaplama", "L", "Canon", "RF 15-35mm F2.8 L IS USM", 1500, "lens-canon-rf-15-35mm-f2-8-l-is-usm"], ["canon-rf-24-105mm-f4-l-is-usm-lens-kaplama", "L", "Canon", "RF 24-105mm F4 L IS USM", 1500, "lens-canon-rf-24-105mm-f4-l-is-usm"], ["canon-rf-24-240mm-f4-6-3-is-usm-lens-kaplama", "L", "Canon", "RF 24-240mm f4-6.3 IS USM", 1500, "lens-canon-rf-24-240mm-f4-6-3-is-usm"], ["canon-rf-24-70mm-f2-8-l-is-usm-lens-kaplama", "L", "Canon", "RF 24-70mm F2.8 L IS USM", 1500, "lens-canon-rf-24-70mm-f2-8-l-is-usm"], ["canon-rf-35mm-f1-8-is-macro-stm-lens-kaplama", "L", "Canon", "RF 35mm f1.8 IS Macro STM", 1250, "lens-canon-rf-35mm-f1-8-is-macro-stm"], ["canon-rf-50mm-f1-8-stm-lens-kaplama", "L", "Canon", "RF 50mm F1.8 STM", 1250, "lens-canon-rf-50mm-f1-8-stm"], ["canon-rf-70-200mm-f4-l-is-usm-lens-kaplama", "L", "Canon", "RF 70-200mm F4 L IS USM", 2000, "lens-canon-rf-70-200mm-f4-l-is-usm"], ["canon-rf-85mm-f1-2-l-usm-lens-kaplama", "L", "Canon", "RF 85mm F1.2 L USM", 1500, "lens-canon-rf-85mm-f1-2-l-usm"], ["dji-air-3s-kaplama", "D", "DJI", "Air 3S", 2500, "drone-dji-air-3s"], ["dji-mini-3-kaplama", "D", "DJI", "Mini 3", 2000, "drone-dji-mini-3"], ["dji-mini-3-pro-kaplama", "D", "DJI", "Mini 3 Pro", 2000, "drone-dji-mini-3-pro"], ["dji-mini-4-pro-kaplama", "D", "DJI", "Mini 4 Pro", 2000, "drone-dji-mini-4-pro"], ["dji-mini-5-pro-kaplama", "D", "DJI", "Mini 5 Pro", 2000, "drone-dji-mini-5-pro"], ["dji-osmo-action-4-kaplama", "A", "DJI", "Osmo Action 4", 1000, "aksiyon-kamera-dji-osmo-action-4"], ["dji-osmo-action-5-pro-kaplama", "A", "DJI", "Osmo Action 5 Pro", 1000, "aksiyon-kamera-dji-osmo-action-5-pro"], ["dji-osmo-pocket-3-kaplama", "A", "DJI", "Osmo Pocket 3", 1000, "aksiyon-kamera-dji-osmo-pocket-3"], ["fujifilm-fujinon-xf-23mm-f2-r-wr-lens-kaplama", "L", "Fujifilm", "Fujinon XF 23mm f2 R WR", 1250, "lens-fujifilm-fujinon-xf-23mm-f2-r-wr"], ["fujifilm-gf-110mm-f2-r-lm-wr-lens-kaplama", "L", "Fujifilm", "GF 110mm f2 R LM WR", 1500, "lens-fujifilm-gf-110mm-f2-r-lm-wr"], ["fujifilm-gf-120mm-f4-macro-r-lm-ois-wr-lens-kaplama", "L", "Fujifilm", "GF 120mm f4 Macro R LM OIS WR", 1500, "lens-fujifilm-gf-120mm-f4-macro-r-lm-ois-wr"], ["fujifilm-gf-23mm-f4-r-lm-wr-lens-kaplama", "L", "Fujifilm", "GF 23mm f4 R LM WR", 1500, "lens-fujifilm-gf-23mm-f4-r-lm-wr"], ["fujifilm-gf-250mm-f4-r-lm-ois-wr-lens-kaplama", "L", "Fujifilm", "GF 250mm f4 R LM OIS WR", 2500, "lens-fujifilm-gf-250mm-f4-r-lm-ois-wr"], ["fujifilm-gf-32-64mm-f4-r-lm-wr-lens-kaplama", "L", "Fujifilm", "GF 32-64mm f4 R LM WR", 1500, "lens-fujifilm-gf-32-64mm-f4-r-lm-wr"], ["fujifilm-gfx100s-kaplama", "K", "Fujifilm", "GFX100S", 2500, "kamera-fujifilm-gfx-100s"], ["fujifilm-x-e4-kaplama", "K", "Fujifilm", "X-E4", 2000, "kamera-fujifilm-x-e4"], ["fujifilm-x-h2s-kaplama", "K", "Fujifilm", "X-H2S", 2000, "kamera-fujifilm-x-h2s"], ["fujifilm-x-pro3-kaplama", "K", "Fujifilm", "X-Pro3", 2000, "kamera-fujifilm-x-pro-3"], ["fujifilm-x-s10-kaplama", "K", "Fujifilm", "X-S10", 2000, "kamera-fujifilm-x-s10"], ["fujifilm-x-t3-kaplama", "K", "Fujifilm", "X-T3", 2000, "kamera-fujifilm-x-t3"], ["fujifilm-x-t30-kaplama", "K", "Fujifilm", "X-T30", 1750, "kamera-fujifilm-x-t30"], ["fujifilm-x-t30-ii-kaplama", "K", "Fujifilm", "X-T30 II", 1750, "kamera-fujifilm-x-t30-mark-ii"], ["fujifilm-x-t3a-kaplama", "K", "Fujifilm", "X-T3a", 2000, "kamera-fujifilm-x-t3a"], ["fujifilm-x-t4-kaplama", "K", "Fujifilm", "X-T4", 2000, "kamera-fujifilm-x-t4"], ["fujifilm-x-t4a-kaplama", "K", "Fujifilm", "X-T4a", 2000, "kamera-fujifilm-x-t4a"], ["fujifilm-x-t5-kaplama", "K", "Fujifilm", "X-T5", 2000, "kamera-fujifilm-x-t5"], ["fujifilm-x100v-kaplama", "K", "Fujifilm", "X100V", 1750, "kamera-fujifilm-x100v"], ["fujifilm-x100vi-kaplama", "K", "Fujifilm", "X100VI", 1750, "kamera-fujifilm-x100vi"], ["fujifilm-xf-23mm-f1-4-r-lm-wr-ii-lens-kaplama", "L", "Fujifilm", "XF 23mm F1.4 R LM WR II", 1250, "lens-fujifilm-xf-23mm-f1-4-r-lm-wr-ii"], ["fujifilm-xf-33mm-f1-4-r-lm-wr-lens-kaplama", "L", "Fujifilm", "XF 33mm f1.4 R LM WR", 1250, "lens-fujifilm-xf-33mm-f1-4-r-lm-wr"], ["fujifilm-xf-50mm-f1-0-wr-lens-kaplama", "L", "Fujifilm", "XF 50mm f1.0 WR", 1500, "lens-fujifilm-xf-50mm-f1-0-wr"], ["fujifilm-xf-56mm-f1-2-r-wr-mark-ii-lens-kaplama", "L", "Fujifilm", "XF 56mm f1.2 R WR Mark II", 1250, "lens-fujifilm-xf-56mm-f1-2-r-wr-mark-ii"], ["nikon-d3500-kaplama", "K", "Nikon", "D3500", 1750, "kamera-nikon-d3500"], ["nikon-d500-kaplama", "K", "Nikon", "D500", 2000, "kamera-nikon-d500"], ["nikon-d7500-kaplama", "K", "Nikon", "D7500", 2000, "kamera-nikon-d7500"], ["nikon-d780-kaplama", "K", "Nikon", "D780", 2000, "kamera-nikon-d780"], ["nikon-d850-kaplama", "K", "Nikon", "D850", 2000, "kamera-nikon-d850"], ["nikon-nikkor-z-24-70mm-f2-8-s-ii-lens-kaplama", "L", "Nikon", "NIKKOR Z 24-70mm F2.8 S II", 1500, "lens-nikon-nikkor-z-24-70mm-f2-8-s-ii"], ["nikon-nikkor-z-35mm-f1-2-s-lens-kaplama", "L", "Nikon", "NIKKOR Z 35mm F1.2 S", 1500, "lens-nikon-nikkor-z-35mm-f1-2-s"], ["nikon-nikkor-z-40mm-f2-lens-kaplama", "L", "Nikon", "NIKKOR Z 40mm F2", 1250, "lens-nikon-nikkor-z-40mm-f2"], ["nikon-nikkor-z-50mm-f1-2-s-lens-kaplama", "L", "Nikon", "NIKKOR Z 50mm f1.2 S", 1500, "lens-nikon-nikkor-z-50mm-f1-2-s"], ["nikon-nikkor-z-50mm-f1-8-s-lens-kaplama", "L", "Nikon", "NIKKOR Z 50mm f1.8 S", 1250, "lens-nikon-nikkor-z-50mm-f1-8-s"], ["nikon-nikkor-z-800mm-f6-3-vr-s-lens-kaplama", "L", "Nikon", "NIKKOR Z 800mm f6.3 VR S", 2500, "lens-nikon-nikkor-z-800mm-f6-3-vr-s"], ["nikon-nikkor-z-85mm-f1-2-s-lens-kaplama", "L", "Nikon", "NIKKOR Z 85mm F1.2 S", 1500, "lens-nikon-nikkor-z-85mm-f1-2-s"], ["nikon-nikkor-z-dx-18-140mm-f3-5-6-3-vr-lens-kaplama", "L", "Nikon", "NIKKOR Z DX 18-140mm f3.5-6.3 VR", 1500, "lens-nikon-nikon-nikkor-z-dx-18-140mm-f3-5-6-3-vr"], ["nikon-nikkor-z-24-120mm-f4-s-lens-kaplama", "L", "Nikon", "Nikkor Z 24-120mm f4 S", 1500, "lens-nikon-nikkor-z-24-120mm-f4-s"], ["nikon-nikkor-z-35mm-f1-4-lens-kaplama", "L", "Nikon", "Nikkor Z 35mm F1.4", 1500, "lens-nikon-nikkor-z-35mm-f1-4"], ["nikon-nikkor-z-50mm-f1-4-lens-kaplama", "L", "Nikon", "Nikkor Z 50mm F1.4", 1500, "lens-nikon-nikkor-z-50mm-f1-4"], ["nikon-nikkor-z-70-180mm-f2-8-lens-kaplama", "L", "Nikon", "Nikkor Z 70-180mm F2.8", 2000, "lens-nikon-nikkor-z-70-180mm-f2-8"], ["nikon-z-14-24mm-f2-8-s-lens-kaplama", "L", "Nikon", "Z 14-24mm f2.8 S", 1500, "lens-nikon-z-14-24mm-f2-8-s"], ["nikon-z-14-30mm-f4-s-lens-kaplama", "L", "Nikon", "Z 14-30mm f4 S", 1500, "lens-nikon-z-14-30mm-f4-s"], ["nikon-z-20mm-f1-8-s-lens-kaplama", "L", "Nikon", "Z 20mm f1.8 S", 1500, "lens-nikon-z-20mm-f1-8-s"], ["nikon-z-24-70mm-f2-8-s-lens-kaplama", "L", "Nikon", "Z 24-70mm f2.8 S", 1500, "lens-nikon-z-24-70mm-f2-8-s"], ["nikon-z-24-70mm-f4-s-lens-kaplama", "L", "Nikon", "Z 24-70mm f4 S", 1500, "lens-nikon-z-24-70mm-f4-s"], ["nikon-z-24mm-f1-8-s-lens-kaplama", "L", "Nikon", "Z 24mm f1.8 S", 1500, "lens-nikon-z-24mm-f1-8-s"], ["nikon-z-28-75mm-f2-8-s-lens-kaplama", "L", "Nikon", "Z 28-75mm f2.8 S", 1500, "lens-nikon-z-28-75mm-f2-8-s"], ["nikon-z-35mm-f1-8-s-lens-kaplama", "L", "Nikon", "Z 35mm f1.8 S", 1250, "lens-nikon-z-35mm-f1-8-s"], ["nikon-z-70-200mm-f2-8-vr-s-lens-kaplama", "L", "Nikon", "Z 70-200mm f2.8 VR S", 2000, "lens-nikon-z-70-200mm-f2-8-vr-s"], ["nikon-z-70-200mm-f2-8-vr-s-ii-lens-kaplama", "L", "Nikon", "Z 70-200mm f2.8 VR S II", 2000, "lens-nikon-z-70-200mm-f2-8-vr-s-ii"], ["nikon-z-85mm-f1-8-s-lens-kaplama", "L", "Nikon", "Z 85mm f1.8 S", 1500, "lens-nikon-z-85mm-f1-8-s"], ["nikon-z30-kaplama", "K", "Nikon", "Z30", 1750, "kamera-nikon-z30"], ["nikon-z5-kaplama", "K", "Nikon", "Z5", 2000, "kamera-nikon-z5"], ["nikon-z5-ii-kaplama", "K", "Nikon", "Z5 II", 2000, "kamera-nikon-z5-ii"], ["nikon-z50-kaplama", "K", "Nikon", "Z50", 2000, "kamera-nikon-z50"], ["nikon-z50-ii-kaplama", "K", "Nikon", "Z50 II", 2000, "kamera-nikon-z50-mark-ii"], ["nikon-z6-z7-kaplama", "K", "Nikon", "Z6 / Z7", 2000, "kamera-nikon-z6-z7"], ["nikon-z6-ii-z7-ii-kaplama", "K", "Nikon", "Z6 II / Z7 II", 2000, "kamera-nikon-z6-ii-z7-ii"], ["nikon-z6-iii-kaplama", "K", "Nikon", "Z6 III", 2000, "kamera-nikon-z6-iii"], ["nikon-z8-kaplama", "K", "Nikon", "Z8", 2500, "kamera-nikon-z8"], ["nikon-z9-kaplama", "K", "Nikon", "Z9", 2500, "kamera-nikon-z9"], ["nikon-zf-kaplama", "K", "Nikon", "Zf", 2000, "kamera-nikon-zf"], ["nikon-zr-kaplama", "K", "Nikon", "ZR", 2000, "kamera-nikon-zr"], ["panasonic-lumix-dc-g9-kaplama", "K", "Panasonic", "Lumix DC-G9", 2000, "kamera-panasonic-lumix-dc-g9"], ["panasonic-lumix-dc-s5-kaplama", "K", "Panasonic", "Lumix DC-S5", 2000, "kamera-panasonic-lumix-dc-s5"], ["panasonic-lumix-gh5-kaplama", "K", "Panasonic", "Lumix GH5", 2000, "kamera-panasonic-lumix-gh5"], ["panasonic-lumix-gh6-kaplama", "K", "Panasonic", "Lumix GH6", 2000, "kamera-panasonic-lumix-gh6"], ["panasonic-lumix-s5-ii-s5-iix-kaplama", "K", "Panasonic", "Lumix S5 II / S5 IIX", 2000, "kamera-panasonic-lumix-s5-ii-s5-iix"], ["sony-12-24mm-f4-g-lens-kaplama", "L", "Sony", "12-24mm F4 G", 1500, "lens-sony-12-24mm-f4-g"], ["sony-16-35mm-f4-cz-lens-kaplama", "L", "Sony", "16-35mm F4 CZ", 1500, "lens-sony-16-35mm-f4-cz"], ["sony-alpha-a7c-ii-kaplama", "K", "Sony", "Alpha A7C II", 2000, "kamera-sony-a7c-mark-ii"], ["sony-alpha-1-kaplama", "K", "Sony", "Alpha 1", 2000, "kamera-sony-alpha-1-a1"], ["sony-alpha-9-iii-kaplama", "K", "Sony", "Alpha 9 III", 2000, "kamera-sony-alpha-9-iii-a9-iii"], ["sony-alpha-a6100-kaplama", "K", "Sony", "Alpha A6100", 2000, "kamera-sony-alpha-a6100"], ["sony-alpha-a6400-kaplama", "K", "Sony", "Alpha A6400", 2000, "kamera-sony-alpha-a6400"], ["sony-alpha-a6600-kaplama", "K", "Sony", "Alpha A6600", 2000, "kamera-sony-alpha-a6600"], ["sony-alpha-a6700-kaplama", "K", "Sony", "Alpha A6700", 2000, "kamera-sony-alpha-a6700"], ["sony-alpha-a7-iii-a7r-iii-kaplama", "K", "Sony", "Alpha A7 III / A7R III", 2000, "kamera-sony-alpha-a7-mark-iii-a7r-iii"], ["sony-alpha-a7-iv-kaplama", "K", "Sony", "Alpha A7 IV", 2000, "kamera-sony-alpha-a7-mark-iv"], ["sony-alpha-a7-v-kaplama", "K", "Sony", "Alpha A7 V", 2000, "kamera-sony-alpha-a7-mark-v"], ["sony-alpha-a7c-kaplama", "K", "Sony", "Alpha A7C", 2000, "kamera-sony-alpha-a7c"], ["sony-alpha-a7r-iv-kaplama", "K", "Sony", "Alpha A7R IV", 2000, "kamera-sony-alpha-a7r-iv"], ["sony-alpha-a7r-v-kaplama", "K", "Sony", "Alpha A7R V", 2000, "kamera-sony-alpha-a7r-v"], ["sony-alpha-a7r-vi-kaplama", "K", "Sony", "Alpha A7R VI", 2000, "kamera-sony-alpha-a7r-vi"], ["sony-alpha-a7s-iii-kaplama", "K", "Sony", "Alpha A7S III", 2000, "kamera-sony-alpha-a7s-iii"], ["sony-alpha-a9-ii-kaplama", "K", "Sony", "Alpha A9 II", 2000, "kamera-sony-alpha-a9-mark-ii"], ["sony-zv-e10-kaplama", "K", "Sony", "ZV-E10", 2000, "kamera-sony-alpha-zv-e10"], ["sony-rx100-iii-kaplama", "K", "Sony", "RX100 III", 1750, "kamera-sony-dsc-rx100-iii"], ["sony-rx100-vi-kaplama", "K", "Sony", "RX100 VI", 1750, "kamera-sony-dsc-rx100-vi"], ["sony-rx100-vii-kaplama", "K", "Sony", "RX100 VII", 1750, "kamera-sony-dsc-rx100-vii"], ["sony-distagon-t-fe-35mm-f1-4-za-lens-kaplama", "L", "Sony", "Distagon T FE 35mm f1.4 ZA", 1500, "lens-sony-distagon-t-fe-35mm-f1-4-za"], ["sony-e-11mm-f-1-8-sel11f18-lens-kaplama", "L", "Sony", "E 11mm f/1.8 (SEL11F18)", 1250, "lens-sony-e-11mm-f-1-8-sel11f18"], ["sony-e-18-135mm-f3-5-5-6-oss-lens-kaplama", "L", "Sony", "E 18-135mm F3.5-5.6 OSS", 1500, "lens-sony-e-18-135mm-f3-5-5-6-oss"], ["sony-fe-100-400mm-f4-5-5-6-gm-oss-lens-kaplama", "L", "Sony", "FE 100-400mm f4.5-5.6 GM OSS", 2500, "lens-sony-fe-100-400mm-f4-5-5-6-gm-oss"], ["sony-fe-100mm-f2-8-stf-gm-oss-lens-kaplama", "L", "Sony", "FE 100mm F2.8 STF GM OSS", 1500, "lens-sony-fe-100mm-f2-8-stf-gm-oss"], ["sony-fe-100mm-f2-8-gm-lens-kaplama", "L", "Sony", "FE 100mm f2.8 GM", 1500, "lens-sony-fe-100mm-f2-8-gm"], ["sony-fe-135mm-f1-8-gm-lens-kaplama", "L", "Sony", "FE 135mm F1.8 GM", 1500, "lens-sony-fe-135mm-f1-8-gm"], ["sony-fe-14mm-f1-8-gm-lens-kaplama", "L", "Sony", "FE 14mm F1.8 GM", 1250, "lens-sony-fe-14mm-f1-8-gm"], ["sony-fe-16-35mm-f2-8-gm-lens-kaplama", "L", "Sony", "FE 16-35mm F2.8 GM", 1500, "lens-sony-fe-16-35mm-f2-8-gm"], ["sony-fe-16-35mm-f2-8-gm-ii-lens-kaplama", "L", "Sony", "FE 16-35mm F2.8 GM II", 1500, "lens-sony-fe-16-35mm-f2-8-gm-ii"], ["sony-fe-200-600mm-f5-6-6-3-g-oss-lens-kaplama", "L", "Sony", "FE 200-600mm f5.6-6.3 G OSS", 2500, "lens-sony-fe-200-600mm-f5-6-6-3-g-oss"], ["sony-fe-20mm-f1-8-g-lens-kaplama", "L", "Sony", "FE 20mm F1.8 G", 1250, "lens-sony-fe-20mm-f1-8-g"], ["sony-fe-24-70mm-f2-8-gm-ii-lens-kaplama", "L", "Sony", "FE 24-70mm f2.8 GM II", 1500, "lens-sony-fe-24-70mm-f2-8-gm-ii"], ["sony-fe-24-70mm-f2-8-gm-lens-kaplama", "L", "Sony", "FE 24-70mm F2.8 GM", 1500, "lens-sony-fe-24-70mm-f2-8-gm"], ["sony-fe-24mm-f1-4-gm-lens-kaplama", "L", "Sony", "FE 24mm F1.4 GM", 1500, "lens-sony-fe-24mm-f1-4-gm"], ["sony-fe-28-70mm-f2-gm-lens-kaplama", "L", "Sony", "FE 28-70mm F2 GM", 1500, "lens-sony-fe-28-70mm-f2-gm"], ["sony-fe-28mm-f2-lens-kaplama", "L", "Sony", "FE 28mm F2", 1250, "lens-sony-fe-28mm-f2"], ["sony-fe-35mm-f1-4-gm-lens-kaplama", "L", "Sony", "FE 35mm F1.4 GM", 1500, "lens-sony-fe-35mm-f1-4-gm"], ["sony-fe-35mm-f1-8-lens-kaplama", "L", "Sony", "FE 35mm F1.8", 1250, "lens-sony-fe-35mm-f1-8"], ["sony-fe-400mm-f2-8-gm-oss-lens-kaplama", "L", "Sony", "FE 400mm F2.8 GM OSS", 2500, "lens-sony-fe-400mm-f2-8-gm-oss"], ["sony-fe-50-150mm-f2-gm-lens-kaplama", "L", "Sony", "FE 50-150mm F2 GM", 1500, "lens-sony-fe-50-150mm-f2-gm"], ["sony-fe-50mm-f1-4-gm-lens-kaplama", "L", "Sony", "FE 50mm F1.4 GM", 1500, "lens-sony-fe-50mm-f1-4-gm"], ["sony-fe-50mm-f1-8-lens-kaplama", "L", "Sony", "FE 50mm F1.8", 1250, "lens-sony-fe-50mm-f1-8"], ["sony-fe-50mm-f2-8-macro-lens-kaplama", "L", "Sony", "FE 50mm F2.8 Macro", 1250, "lens-sony-fe-50mm-f2-8-macro"], ["sony-fe-50mm-f1-2-gm-lens-kaplama", "L", "Sony", "FE 50mm f1.2 GM", 1500, "lens-sony-fe-50mm-f1-2-gm"], ["sony-fe-55mm-f1-8-lens-kaplama", "L", "Sony", "FE 55mm F1.8", 1250, "lens-sony-fe-55mm-f1-8"], ["sony-fe-70-200mm-f2-8-gm-oss-lens-kaplama", "L", "Sony", "FE 70-200mm F2.8 GM OSS", 2000, "lens-sony-fe-70-200mm-f2-8-gm-oss"], ["sony-fe-70-200mm-f2-8-gm-oss-ii-lens-kaplama", "L", "Sony", "FE 70-200mm f2.8 GM OSS II", 2000, "lens-sony-fe-70-200mm-f2-8-gm-oss-ii"], ["sony-fe-70-300mm-f4-5-5-6-g-oss-lens-kaplama", "L", "Sony", "FE 70-300mm F4.5-5.6 G OSS", 2000, "lens-sony-fe-70-300mm-f4-5-5-6-g-oss"], ["sony-fe-85mm-f1-4-gm-lens-kaplama", "L", "Sony", "FE 85mm F1.4 GM", 1500, "lens-sony-fe-85mm-f1-4-gm"], ["sony-fe-85mm-f1-4-gm-ii-lens-kaplama", "L", "Sony", "FE 85mm F1.4 GM II", 1500, "lens-sony-fe-85mm-f1-4-gm-ii"], ["sony-fe-90mm-f2-8-macro-lens-kaplama", "L", "Sony", "FE 90mm F2.8 Macro", 1500, "lens-sony-fe-90mm-f2-8-macro"], ["sony-fe-pz-16-35mm-f4-g-lens-kaplama", "L", "Sony", "FE PZ 16-35mm F4 G", 1500, "lens-sony-fe-pz-16-35mm-f4-g"], ["sony-fx2-kaplama", "K", "Sony", "FX2", 2000, "kamera-sony-fx2"], ["sony-fx3-kaplama", "K", "Sony", "FX3", 2000, "kamera-sony-fx3"], ["sony-fx30-kaplama", "K", "Sony", "FX30", 2000, "kamera-sony-fx30"], ["sony-fx5-kaplama", "K", "Sony", "FX5", 2000, "kamera-sony-fx5"], ["sony-zv-1-kaplama", "K", "Sony", "ZV-1", 1750, "kamera-sony-zv-1"], ["sony-zv-1-ii-kaplama", "K", "Sony", "ZV-1 II", 1750, "kamera-sony-zv-1-mark-ii"], ["sony-zv-e1-kaplama", "K", "Sony", "ZV-E1", 2000, "kamera-sony-zv-e1"], ["sony-zv-e10-ii-kaplama", "K", "Sony", "ZV-E10 II", 2000, "kamera-sony-zv-e10-mark-ii"], ["sony-alpha-a6000-kaplama", "K", "Sony", "Alpha A6000", 2000, "kamera-sony-alpha-a6000"], ["sony-alpha-a5100-kaplama", "K", "Sony", "Alpha A5100", 1750, "kamera-sony-alpha-a5100"], ["sony-alpha-a6300-kaplama", "K", "Sony", "Alpha A6300", 2000, "kamera-sony-alpha-a6300"], ["sony-alpha-a6500-kaplama", "K", "Sony", "Alpha A6500", 2000, "kamera-sony-alpha-a6500"], ["sony-alpha-a7-a7r-a7s-kaplama", "K", "Sony", "Alpha A7 / A7R / A7S", 2000, "kamera-sony-alpha-a7-a7r-a7s"], ["sony-alpha-a7-ii-kaplama", "K", "Sony", "Alpha A7 II", 2000, "kamera-sony-alpha-a7-mark-ii-a7r-ii"], ["sony-alpha-a7r-ii-kaplama", "K", "Sony", "Alpha A7R II", 2000, "kamera-sony-alpha-a7r-ii"], ["sony-alpha-a7s-ii-kaplama", "K", "Sony", "Alpha A7S II", 2000, "kamera-sony-alpha-a7s-ii"], ["sony-alpha-a9-kaplama", "K", "Sony", "Alpha A9", 2000, "kamera-sony-alpha-a9-mark-i"], ["sony-alpha-a99-ii-kaplama", "K", "Sony", "Alpha A99 II", 2000, "kamera-sony-alpha-a99-ii"], ["sony-rx100-iv-kaplama", "K", "Sony", "RX100 IV", 1750, "kamera-sony-dsc-rx100-iv"], ["sony-rx10-iii-kaplama", "K", "Sony", "RX10 III", 2500, "kamera-sony-rx10-iii"], ["sony-rx100-kaplama", "K", "Sony", "RX100", 1750, "kamera-sony-rx100-mark-i"], ["sony-wx500-kaplama", "K", "Sony", "WX500", 2000, "kamera-sony-wx500"], ["canon-eos-550d-kaplama", "K", "Canon", "EOS 550D", 1750, "kamera-canon-eos-550d"], ["canon-eos-500d-kaplama", "K", "Canon", "EOS 500D", 1750, "kamera-canon-eos-500d"], ["canon-eos-1100d-kaplama", "K", "Canon", "EOS 1100D", 1750, "kamera-canon-eos-1100d"], ["canon-eos-1300d-rebel-t6-kaplama", "K", "Canon", "EOS 1300D (Rebel T6)", 1750, "kamera-canon-eos-rebel-t6-1300d"], ["canon-eos-40d-kaplama", "K", "Canon", "EOS 40D", 2000, "kamera-canon-eos-40d"], ["canon-eos-60d-kaplama", "K", "Canon", "EOS 60D", 2000, "kamera-canon-eos-60d"], ["canon-eos-5d-mark-ii-kaplama", "K", "Canon", "EOS 5D Mark II", 2000, "kamera-canon-eos-5d-mark-ii"], ["canon-eos-5d-mark-iii-kaplama", "K", "Canon", "EOS 5D Mark III", 2000, "kamera-canon-eos-5d-mark-iii"], ["canon-eos-5ds-r-kaplama", "K", "Canon", "EOS 5DS R", 2000, "kamera-canon-eos-5ds-r"], ["canon-eos-6d-kaplama", "K", "Canon", "EOS 6D", 2000, "kamera-canon-eos-6d-mark-i"], ["canon-eos-7d-kaplama", "K", "Canon", "EOS 7D", 2000, "kamera-canon-eos-7d"], ["canon-eos-7d-mark-ii-kaplama", "K", "Canon", "EOS 7D Mark II", 2000, "kamera-canon-eos-7d-mark-ii"], ["canon-eos-m-kaplama", "K", "Canon", "EOS M", 1750, "kamera-canon-eos-m"], ["canon-eos-m3-kaplama", "K", "Canon", "EOS M3", 1750, "kamera-canon-eos-m3"], ["canon-eos-m5-kaplama", "K", "Canon", "EOS M5", 1750, "kamera-canon-eos-m5"], ["canon-eos-m6-kaplama", "K", "Canon", "EOS M6", 1750, "kamera-canon-eos-m6"], ["canon-eos-m6-mark-ii-kaplama", "K", "Canon", "EOS M6 Mark II", 1750, "kamera-canon-eos-m6-mark-ii"], ["canon-eos-r-kaplama", "K", "Canon", "EOS R", 2000, "kamera-canon-eos-r"], ["canon-eos-70d-kaplama", "K", "Canon", "EOS 70D", 2000, "kamera-canon-eos-70d"], ["canon-eos-80d-kaplama", "K", "Canon", "EOS 80D", 2000, "kamera-canon-eos-80d"], ["canon-eos-77d-kaplama", "K", "Canon", "EOS 77D", 2000, "kamera-canon-eos-77d"], ["canon-eos-800d-kaplama", "K", "Canon", "EOS 800D", 1750, "kamera-canon-eos-800d"], ["canon-eos-750d-t6i-kaplama", "K", "Canon", "EOS 750D (T6i)", 1750, "kamera-canon-eos-750d-t6i"], ["canon-eos-700d-t5i-kaplama", "K", "Canon", "EOS 700D (T5i)", 1750, "kamera-canon-eos-700d-t5i"], ["canon-eos-650d-kaplama", "K", "Canon", "EOS 650D", 1750, "kamera-canon-eos-650d"], ["canon-eos-600d-kaplama", "K", "Canon", "EOS 600D", 1750, "kamera-canon-eos-600d"], ["canon-eos-50d-kaplama", "K", "Canon", "EOS 50D", 2000, "kamera-canon-eos-50d"], ["canon-eos-1d-mark-iv-kaplama", "K", "Canon", "EOS-1D Mark IV", 2500, "kamera-canon-eos-1d-mark-iv"], ["canon-eos-1d-x-mark-ii-kaplama", "K", "Canon", "EOS-1D X Mark II", 2500, "kamera-canon-eos-1dx-mark-ii"], ["canon-eos-1500d-rebel-t7-kaplama", "K", "Canon", "EOS 1500D (Rebel T7)", 1750, "kamera-canon-eos-rebel-t7-1500d"], ["canon-eos-1d-x-kaplama", "K", "Canon", "EOS-1D X", 2500, "kamera-canon-eos-1dx"], ["canon-eos-1d-x-mark-iii-kaplama", "K", "Canon", "EOS-1D X Mark III", 2500, "kamera-canon-eos-1dx-mark-iii"], ["canon-eos-5d-kaplama", "K", "Canon", "EOS 5D", 2000, "kamera-canon-eos-5d-mark-i"], ["canon-eos-m10-kaplama", "K", "Canon", "EOS M10", 1750, "kamera-canon-eos-m10"], ["canon-eos-r6-v-kaplama", "K", "Canon", "EOS R6 V", 2000, "kamera-canon-eos-r6-v"], ["canon-eos-300x-kaplama", "K", "Canon", "EOS 300X", 1750, "kamera-canon-eos-300x"], ["canon-eos-c50-kaplama", "K", "Canon", "EOS C50", 2000, "kamera-canon-eos-c50"], ["nikon-d300-kaplama", "K", "Nikon", "D300", 2000, "kamera-nikon-d300"], ["nikon-d300s-kaplama", "K", "Nikon", "D300S", 2000, "kamera-nikon-d300s"], ["nikon-d3100-kaplama", "K", "Nikon", "D3100", 1750, "kamera-nikon-d3100"], ["nikon-d3300-kaplama", "K", "Nikon", "D3300", 1750, "kamera-nikon-d3300"], ["nikon-d4s-kaplama", "K", "Nikon", "D4s", 2500, "kamera-nikon-d4s"], ["nikon-d5-kaplama", "K", "Nikon", "D5", 2500, "kamera-nikon-d5"], ["nikon-d5200-kaplama", "K", "Nikon", "D5200", 1750, "kamera-nikon-d5200"], ["nikon-d5300-kaplama", "K", "Nikon", "D5300", 1750, "kamera-nikon-d5300"], ["nikon-d5600-kaplama", "K", "Nikon", "D5600", 1750, "kamera-nikon-d5600"], ["nikon-d600-d610-kaplama", "K", "Nikon", "D600 / D610", 2000, "kamera-nikon-d600-d610"], ["nikon-d700-kaplama", "K", "Nikon", "D700", 2000, "kamera-nikon-d700"], ["nikon-d7000-kaplama", "K", "Nikon", "D7000", 2000, "kamera-nikon-d7000"], ["nikon-d7100-d7200-kaplama", "K", "Nikon", "D7100 / D7200", 2000, "kamera-nikon-d7100-d7200"], ["nikon-d750-kaplama", "K", "Nikon", "D750", 2000, "kamera-nikon-d750"], ["nikon-d80-kaplama", "K", "Nikon", "D80", 2000, "kamera-nikon-d80"], ["nikon-d800-kaplama", "K", "Nikon", "D800", 2000, "kamera-nikon-d800"], ["nikon-d800e-kaplama", "K", "Nikon", "D800E", 2000, "kamera-nikon-d800e"], ["nikon-d810-kaplama", "K", "Nikon", "D810", 2000, "kamera-nikon-d810"], ["nikon-d90-kaplama", "K", "Nikon", "D90", 2000, "kamera-nikon-d90"], ["nikon-df-kaplama", "K", "Nikon", "Df", 2000, "kamera-nikon-df"], ["nikon-coolpix-a900-kaplama", "K", "Nikon", "Coolpix A900", 2000, "kamera-nikon-coolpix-a900"], ["nikon-coolpix-p1000-kaplama", "K", "Nikon", "Coolpix P1000", 2500, "kamera-nikon-coolpix-p1000"], ["fujifilm-gfx-50s-kaplama", "K", "Fujifilm", "GFX 50S", 2000, "kamera-fujifilm-gfx-50s"], ["fujifilm-x-a2-kaplama", "K", "Fujifilm", "X-A2", 1750, "kamera-fujifilm-x-a2"], ["fujifilm-x-pro1-kaplama", "K", "Fujifilm", "X-Pro1", 2000, "kamera-fujifilm-x-pro-1"], ["fujifilm-x-t1-kaplama", "K", "Fujifilm", "X-T1", 2000, "kamera-fujifilm-x-t1"], ["fujifilm-x-t100-kaplama", "K", "Fujifilm", "X-T100", 2000, "kamera-fujifilm-x-t100"], ["fujifilm-x-t200-kaplama", "K", "Fujifilm", "X-T200", 2000, "kamera-fujifilm-x-t200"], ["fujifilm-x100-kaplama", "K", "Fujifilm", "X100", 1750, "kamera-fujifilm-x100"], ["fujifilm-x100f-kaplama", "K", "Fujifilm", "X100F", 1750, "kamera-fujifilm-x100f"], ["fujifilm-x-h1-kaplama", "K", "Fujifilm", "X-H1", 2000, "kamera-fujifilm-x-h1"], ["panasonic-lumix-dc-s1r-kaplama", "K", "Panasonic", "Lumix DC-S1R", 2000, "kamera-panasonic-lumix-dc-s1r"], ["panasonic-lumix-s1h-kaplama", "K", "Panasonic", "Lumix S1H", 2000, "kamera-panasonic-lumix-s1h"], ["panasonic-lumix-tz200-kaplama", "K", "Panasonic", "Lumix TZ200", 1750, "kamera-panasonic-lumix-tz200"], ["panasonic-lumix-dmc-gh4-kaplama", "K", "Panasonic", "Lumix DMC-GH4", 2000, "kamera-panasonic-lumix-dmc-gh4"], ["panasonic-lumix-dmc-gf1-pro-kaplama", "K", "Panasonic", "Lumix DMC-GF1 Pro", 1750, "kamera-panasonic-lumix-dmc-gf1-pro"], ["panasonic-lumix-dmc-gh2-kaplama", "K", "Panasonic", "Lumix DMC-GH2", 2000, "kamera-panasonic-lumix-dmc-gh2"], ["olympus-pen-f-kaplama", "K", "Olympus", "PEN-F", 2000, "kamera-olympus-pen-f"], ["ricoh-gr-iii-kaplama", "K", "Ricoh", "GR III", 1750, "kamera-ricoh-gr-iii"], ["sony-alpha-nex-5-kaplama", "K", "Sony", "Alpha NEX-5", 1750, "kamera-sony-alpha-nex-5"], ["sony-alpha-nex-5r-kaplama", "K", "Sony", "Alpha NEX-5R", 1750, "kamera-sony-alpha-nex-5r"], ["sony-alpha-nex-6-kaplama", "K", "Sony", "Alpha NEX-6", 1750, "kamera-sony-alpha-nex-6"], ["nikon-d200-kaplama", "K", "Nikon", "D200", 2000, "kamera-nikon-d200"], ["nikon-d3-kaplama", "K", "Nikon", "D3", 2500, "kamera-nikon-d3"], ["nikon-d3s-kaplama", "K", "Nikon", "D3s", 2500, "kamera-nikon-d3s"], ["fujifilm-x-a10-kaplama", "K", "Fujifilm", "X-A10", 1750, "kamera-fujifilm-x-a10"], ["fujifilm-x-a3-kaplama", "K", "Fujifilm", "X-A3", 1750, "kamera-fujifilm-x-a3"], ["fujifilm-x-a5-kaplama", "K", "Fujifilm", "X-A5", 1750, "kamera-fujifilm-x-a5"], ["fujifilm-x-e1-kaplama", "K", "Fujifilm", "X-E1", 2000, "kamera-fujifilm-x-e1"], ["fujifilm-x-e2-kaplama", "K", "Fujifilm", "X-E2", 2000, "kamera-fujifilm-x-e2"], ["fujifilm-x-e3-kaplama", "K", "Fujifilm", "X-E3", 2000, "kamera-fujifilm-x-e3"], ["fujifilm-x-t10-kaplama", "K", "Fujifilm", "X-T10", 1750, "kamera-fujifilm-x-t10"], ["fujifilm-x-t2-kaplama", "K", "Fujifilm", "X-T2", 2000, "kamera-fujifilm-x-t2"], ["leica-sl2-kaplama", "K", "Leica", "SL2", 2000, "kamera-leica-sl2"], ["ricoh-gr-iv-kaplama", "K", "Ricoh", "GR IV", 1750, "kamera-ricoh-gr-iv"], ["blackmagic-pocket-cinema-camera-6k-kaplama", "K", "Blackmagic", "Pocket Cinema Camera 6K", 2000, "kamera-blackmagic-design-pocket-cinema-camera-6k"], ["sony-alpha-nex-7-kaplama", "K", "Sony", "Alpha NEX-7", 1750, "kamera-sony-alpha-nex-7"], ["sony-alpha-nex-c3-kaplama", "K", "Sony", "Alpha NEX-C3", 1750, "kamera-sony-alpha-nex-c3"], ["fujifilm-x-t20-kaplama", "K", "Fujifilm", "X-T20", 1750, "kamera-fujifilm-x-t20"], ["dji-air-2s-kaplama", "D", "DJI", "Air 2S", 2500, "drone-dji-air-2s"], ["dji-mavic-3-classic-kaplama", "D", "DJI", "Mavic 3 Classic", 2500, "drone-dji-mavic-3-classic"], ["dji-phantom-3-kaplama", "D", "DJI", "Phantom 3", 3500, "drone-dji-phantom-3"], ["dji-mavic-4-pro-kaplama", "D", "DJI", "Mavic 4 Pro", 2500, "drone-dji-mavic-4-pro"], ["dji-mavic-pro-kaplama", "D", "DJI", "Mavic Pro", 2500, "drone-dji-mavic-pro"], ["dji-avata-2-kaplama", "D", "DJI", "Avata 2", 2000, "drone-dji-avata-2"], ["dji-avata-360-kaplama", "D", "DJI", "Avata 360", 2000, "drone-dji-avata-360"], ["dji-neo-2-kaplama", "D", "DJI", "Neo 2", 1500, "drone-dji-neo-2"], ["gopro-hero-8-black-kaplama", "A", "GoPro", "Hero 8 Black", 1000, "aksiyon-kamera-gopro-hero-8-black"], ["gopro-hero-7-black-kaplama", "A", "GoPro", "Hero 7 Black", 1000, "aksiyon-kamera-gopro-hero-7-black"], ["gopro-hero-5-kaplama", "A", "GoPro", "Hero 5", 1000, "aksiyon-kamera-gopro-hero-5"], ["gopro-hero-7-silver-white-kaplama", "A", "GoPro", "Hero 7 Silver / White", 1000, "aksiyon-kamera-gopro-hero-7-silver-white"], ["gopro-max-kaplama", "A", "GoPro", "Max", 1000, "aksiyon-kamera-gopro-max"], ["dji-osmo-action-2-kaplama", "A", "DJI", "Osmo Action 2", 1000, "aksiyon-kamera-dji-action-2"], ["dji-osmo-pocket-kaplama", "A", "DJI", "Osmo Pocket", 1000, "aksiyon-kamera-dji-osmo-pocket"], ["dji-osmo-pocket-2-kaplama", "A", "DJI", "Osmo Pocket 2", 1000, "aksiyon-kamera-dji-osmo-pocket-2"], ["dji-osmo-pocket-4-kaplama", "A", "DJI", "Osmo Pocket 4", 1000, "aksiyon-kamera-dji-osmo-pocket-4"], ["nikon-24-70mm-f2-8-s-lens-kaplama", "L", "Nikon", "24-70mm F2.8 S", 1500, "lens-nikon-24-70mm-f2-8-s"], ["nikon-85mm-f1-8-s-lens-kaplama", "L", "Nikon", "85mm F1.8 S", 1500, "lens-nikon-85mm-f1-8-s"], ["sony-24mm-f1-4-gm-lens-kaplama", "L", "Sony", "24mm F1.4 GM", 1500, "lens-sony-24mm-f1-4-gm"], ["sony-24-70mm-f2-8-gm-lens-kaplama", "L", "Sony", "24-70mm f2.8 GM", 1500, "lens-sony-24-70mm-f2-8-gm"], ["sony-50mm-f2-8-macro-lens-kaplama", "L", "Sony", "50mm f2.8 Macro", 1250, "lens-sony-50mm-f2-8-macro"], ["sony-55mm-f1-8-za-lens-kaplama", "L", "Sony", "55mm f1.8 ZA", 1250, "lens-sony-55mm-f1-8-za"], ["canon-ef-100-400mm-f4-5-5-6-l-is-ii-usm-lens-kaplama", "L", "Canon", "EF 100-400mm f4.5-5.6 L IS II USM", 2500, "lens-canon-ef-100-400mm-f4-5-5-6-l-is-ii-usm"], ["canon-ef-100mm-f2-8l-macro-is-usm-lens-kaplama", "L", "Canon", "EF 100mm f2.8L Macro IS USM", 1500, "lens-canon-ef-100mm-f2-8l-macro-is-usm"], ["canon-ef-11-24mm-f4-l-usm-lens-kaplama", "L", "Canon", "EF 11-24mm F4 L USM", 1500, "lens-canon-ef-11-24mm-f4-l-usm"], ["canon-ef-16-35mm-f2-8-l-iii-usm-lens-kaplama", "L", "Canon", "EF 16-35mm F2.8 L III USM", 1500, "lens-canon-ef-16-35mm-f2-8-l-iii-usm"], ["canon-ef-16-35mm-f4-l-is-usm-lens-kaplama", "L", "Canon", "EF 16-35mm F4 L IS USM", 1500, "lens-canon-ef-16-35mm-f4-l-is-usm"], ["canon-ef-24-105mm-f4-l-is-ii-usm-lens-kaplama", "L", "Canon", "EF 24-105mm F4 L IS II USM", 1500, "lens-canon-ef-24-105mm-f4-l-is-ii-usm"], ["canon-ef-24-70mm-f2-8-l-ii-usm-lens-kaplama", "L", "Canon", "EF 24-70mm F2.8 L II USM", 1500, "lens-canon-ef-24-70mm-f2-8-l-ii-usm"], ["canon-ef-35mm-f1-4l-ii-usm-lens-kaplama", "L", "Canon", "EF 35mm f1.4L II USM", 1500, "lens-canon-ef-35mm-f1-4l-ii-usm"], ["canon-ef-50mm-f1-2-l-usm-lens-kaplama", "L", "Canon", "EF 50mm F1.2 L USM", 1500, "lens-canon-ef-50mm-f1-2-l-usm"], ["canon-ef-50mm-f1-8-stm-lens-kaplama", "L", "Canon", "EF 50mm F1.8 STM", 1250, "lens-canon-ef-50mm-f1-8-stm"], ["canon-ef-70-300mm-f4-5-6-l-is-usm-lens-kaplama", "L", "Canon", "EF 70-300mm F4-5.6 L IS USM", 2000, "lens-canon-ef-70-300mm-f4-5-6-l-is-usm"], ["canon-ef-8-15mm-f4-l-fisheye-usm-lens-kaplama", "L", "Canon", "EF 8-15mm F4 L Fisheye USM", 1250, "lens-canon-ef-8-15mm-f4-l-fisheye-usm"], ["canon-ef-85mm-f1-4l-is-usm-lens-kaplama", "L", "Canon", "EF 85mm f1.4L IS USM", 1500, "lens-canon-ef-85mm-f1-4l-is-usm"], ["canon-ef-85mm-f1-8-usm-lens-kaplama", "L", "Canon", "EF 85mm f1.8 USM", 1500, "lens-canon-ef-85mm-f1-8-usm"], ["canon-ef-m-22mm-f2-stm-lens-kaplama", "L", "Canon", "EF-M 22mm f2 STM", 1250, "lens-canon-ef-m-22mm-f2-stm"], ["canon-ef-s-10-18mm-f4-5-5-6-is-stm-lens-kaplama", "L", "Canon", "EF-S 10-18mm F4.5-5.6 IS STM", 1250, "lens-canon-ef-s-10-18mm-f4-5-5-6-is-stm"], ["canon-ef-s-10-22mm-f3-5-4-5-usm-lens-kaplama", "L", "Canon", "EF-S 10-22mm f3.5-4.5 USM", 1250, "lens-canon-ef-s-10-22mm-f3-5-4-5-usm"], ["canon-ef-s-18-135mm-f3-5-5-6-is-stm-lens-kaplama", "L", "Canon", "EF-S 18-135mm F3.5-5.6 IS STM", 1500, "lens-canon-ef-s-18-135mm-f3-5-5-6-is-stm"], ["canon-ef-s-18-55mm-f3-5-5-6-is-ii-lens-kaplama", "L", "Canon", "EF-S 18-55mm F3.5-5.6 IS II", 1250, "lens-canon-ef-s-18-55mm-f3-5-5-6-is-ii"], ["canon-ef-s-55-250mm-f4-5-6-is-stm-lens-kaplama", "L", "Canon", "EF-S 55-250mm f4-5.6 IS STM", 1500, "lens-canon-ef-s-55-250mm-f4-5-6-is-stm"], ["canon-rf-24-105mm-f4-7-1-is-stm-lens-kaplama", "L", "Canon", "RF 24-105mm F4-7.1 IS STM", 1500, "lens-canon-rf-24-105mm-f4-7-1-is-stm"], ["canon-rf-28-70mm-f2-8-is-stm-lens-kaplama", "L", "Canon", "RF 28-70mm F2.8 IS STM", 1500, "lens-canon-rf-28-70mm-f2-8-is-stm"], ["canon-rf-28-70mm-f2-l-usm-lens-kaplama", "L", "Canon", "RF 28-70mm f2 L USM", 1500, "lens-canon-rf-28-70mm-f2-l-usm"], ["canon-rf-50mm-f1-2-l-usm-lens-kaplama", "L", "Canon", "RF 50mm F1.2 L USM", 1500, "lens-canon-rf-50mm-f1-2-l-usm"], ["canon-rf-70-200mm-f2-8-l-is-usm-lens-kaplama", "L", "Canon", "RF 70-200mm F2.8 L IS USM", 2000, "lens-canon-rf-70-200mm-f2-8-l-is-usm"], ["canon-rf-85mm-f1-4l-vcm-lens-kaplama", "L", "Canon", "RF 85mm f1.4L VCM", 1500, "lens-canon-rf-85mm-f1-4l-vcm"], ["canon-rf-85mm-f2-macro-is-stm-lens-kaplama", "L", "Canon", "RF 85mm F2 Macro IS STM", 1500, "lens-canon-rf-85mm-f2-macro-is-stm"], ["canon-rf-s-18-150mm-f3-5-6-3-is-stm-lens-kaplama", "L", "Canon", "RF-S 18-150mm F3.5-6.3 IS STM", 1500, "lens-canon-rf-s-18-150mm-f3-5-6-3-is-stm"], ["fujifilm-gf-45-100mm-f4-r-lm-ois-wr-lens-kaplama", "L", "Fujifilm", "GF 45-100mm f4 R LM OIS WR", 1500, "lens-fujifilm-gf-45-100mm-f4-r-lm-ois-wr"], ["fujifilm-xf-10-24mm-f4-r-ois-lens-kaplama", "L", "Fujifilm", "XF 10-24mm f4 R OIS", 1250, "lens-fujifilm-xf-10-24mm-f4-r-ois"], ["fujifilm-xf-16mm-f1-4-r-wr-lens-kaplama", "L", "Fujifilm", "XF 16mm f1.4 R WR", 1250, "lens-fujifilm-xf-16mm-f1-4-r-wr"], ["fujifilm-xf-18-55mm-f2-8-4-r-lm-ois-lens-kaplama", "L", "Fujifilm", "XF 18-55mm F2.8-4 R LM OIS", 1250, "lens-fujifilm-xf-18-55mm-f2-8-4-r-lm-ois"], ["fujifilm-xf-35mm-f1-4-r-lens-kaplama", "L", "Fujifilm", "XF 35mm f1.4 R", 1250, "lens-fujifilm-xf-35mm-f1-4-r"], ["fujifilm-xf-50-140mm-f2-8-r-lm-ois-wr-lens-kaplama", "L", "Fujifilm", "XF 50-140mm F2.8 R LM OIS WR", 1500, "lens-fujifilm-xf-50-140mm-f2-8-r-lm-ois-wr"], ["fujifilm-xf-56mm-f1-2-r-lens-kaplama", "L", "Fujifilm", "XF 56mm f1.2 R", 1250, "lens-fujifilm-xf-56mm-f1-2-r"], ["fujifilm-xf-90mm-f2-r-lm-wr-lens-kaplama", "L", "Fujifilm", "XF 90mm f2 R LM WR", 1500, "lens-fujifilm-xf-90mm-f2-r-lm-wr"], ["nikon-14-24mm-f2-8-nano-lens-kaplama", "L", "Nikon", "14-24mm f2.8 Nano", 1500, "lens-nikon-14-24mm-f2-8-nano"], ["nikon-18-55mm-f3-5-5-6g-vr-dx-lens-kaplama", "L", "Nikon", "18-55mm f3.5-5.6G VR DX", 1250, "lens-nikon-18-55mm-f3-5-5-6g-vr-dx"], ["nikon-24-70mm-f2-8-vr-nano-lens-kaplama", "L", "Nikon", "24-70mm F2.8 VR Nano", 1500, "lens-nikon-24-70mm-f2-8-vr-nano"], ["nikon-24-70mm-nano-lens-kaplama", "L", "Nikon", "24-70mm Nano", 1500, "lens-nikon-24-70mm-nano"], ["nikon-24mm-f1-4-lens-kaplama", "L", "Nikon", "24mm f1.4", 1500, "lens-nikon-24mm-f1-4"], ["nikon-50mm-f1-8g-af-s-lens-kaplama", "L", "Nikon", "50mm F1.8G AF-S", 1250, "lens-nikon-50mm-f1-8g-af-s"], ["nikon-70-200mm-f2-8e-fl-ed-af-s-vr-lens-kaplama", "L", "Nikon", "70-200mm F2.8E FL ED AF-S VR", 2000, "lens-nikon-70-200mm-f2-8e-fl-ed-af-s-vr"], ["nikon-70-300mm-vr-af-p-f4-5-6-3-dx-ed-lens-kaplama", "L", "Nikon", "70-300mm VR AF-P f4.5-6.3 DX ED", 2000, "lens-nikon-70-300mm-vr-af-p-f4-5-6-3-dx-ed"], ["nikon-80-400mm-f4-5-5-6g-af-s-ed-vr-nano-lens-kaplama", "L", "Nikon", "80-400mm f4.5-5.6G AF-S ED VR Nano", 2500, "lens-nikon-80-400mm-f4-5-5-6g-af-s-ed-vr-nano"], ["nikon-85mm-f1-4-nano-lens-kaplama", "L", "Nikon", "85mm F1.4 Nano", 1500, "lens-nikon-85mm-f1-4-nano"], ["nikon-85mm-f1-4g-af-s-lens-kaplama", "L", "Nikon", "85mm F1.4G AF-S", 1500, "lens-nikon-85mm-f1-4g-af-s"], ["nikon-85mm-f1-8g-af-s-lens-kaplama", "L", "Nikon", "85mm F1.8G AF-S", 1500, "lens-nikon-85mm-f1-8g-af-s"], ["nikon-af-nikkor-50mm-f1-4-d-lens-kaplama", "L", "Nikon", "AF Nikkor 50mm f1.4 D", 1250, "lens-nikon-af-nikkor-50mm-f1-4-d"], ["nikon-af-s-105mm-1-4-nano-lens-kaplama", "L", "Nikon", "AF-S 105mm 1.4 Nano", 1500, "lens-nikon-af-s-105mm-1-4-nano"], ["nikon-af-s-105mm-f1-4e-ed-nano-lens-kaplama", "L", "Nikon", "AF-S 105mm F1.4E ED Nano", 1500, "lens-nikon-af-s-105mm-f1-4e-ed-nano"], ["nikon-af-s-105mm-f2-8-vr-micro-nano-lens-kaplama", "L", "Nikon", "AF-S 105mm F2.8 VR Micro Nano", 1500, "lens-nikon-af-s-105mm-f2-8-vr-micro-nano"], ["nikon-af-s-14-24mm-f2-8g-ed-lens-kaplama", "L", "Nikon", "AF-S 14-24mm f2.8G ED", 1500, "lens-nikon-af-s-14-24mm-f2-8g-ed"], ["nikon-af-s-16-35mm-f4-vr-nano-lens-kaplama", "L", "Nikon", "AF-S 16-35mm f4 VR Nano", 1500, "lens-nikon-af-s-16-35mm-f4-vr-nano"], ["nikon-af-s-16-35mm-f4g-ed-vr-lens-kaplama", "L", "Nikon", "AF-S 16-35mm f4G ED VR", 1500, "lens-nikon-af-s-16-35mm-f4g-ed-vr"], ["nikon-af-s-18-105mm-f3-5-5-6-g-ed-vr-dx-nikkor-lens-kaplama", "L", "Nikon", "AF-S 18-105mm F3.5-5.6 G ED VR DX NIKKOR", 1500, "lens-nikon-af-s-18-105mm-f3-5-5-6-g-ed-vr-dx-nikkor"], ["nikon-af-s-24-120mm-f4g-ed-vr-nano-lens-kaplama", "L", "Nikon", "AF-S 24-120mm F4G ED VR Nano", 1500, "lens-nikon-af-s-24-120mm-f4g-ed-vr-nano"], ["nikon-af-s-24mm-f1-4g-ed-nano-lens-kaplama", "L", "Nikon", "AF-S 24mm f1.4G ED Nano", 1500, "lens-nikon-af-s-24mm-f1-4g-ed-nano"], ["nikon-af-s-28mm-f1-8g-nano-lens-kaplama", "L", "Nikon", "AF-S 28mm f1.8G Nano", 1250, "lens-nikon-af-s-28mm-f1-8g-nano"], ["nikon-af-s-300mm-f4-d-if-ed-lens-kaplama", "L", "Nikon", "AF-S 300mm f4 D IF-ED", 2500, "lens-nikon-af-s-300mm-f4-d-if-ed"], ["nikon-af-s-35mm-f1-4g-nano-lens-kaplama", "L", "Nikon", "AF-S 35mm F1.4G Nano", 1500, "lens-nikon-af-s-35mm-f1-4g-nano"], ["nikon-af-s-50mm-f1-8g-lens-kaplama", "L", "Nikon", "AF-S 50mm F1.8G", 1250, "lens-nikon-af-s-50mm-f1-8g"], ["nikon-af-s-70-200mm-f2-8e-fl-ed-vr-lens-kaplama", "L", "Nikon", "AF-S 70-200mm f2.8E FL ED VR", 2000, "lens-nikon-af-s-70-200mm-f2-8e-fl-ed-vr"], ["nikon-af-s-85mm-f1-4g-nano-lens-kaplama", "L", "Nikon", "AF-S 85mm f1.4G Nano", 1500, "lens-nikon-af-s-85mm-f1-4g-nano"], ["nikon-af-s-dx-18-140mm-f3-5-5-6g-ed-vr-lens-kaplama", "L", "Nikon", "AF-S DX 18-140mm f3.5-5.6G ED VR", 1500, "lens-nikon-af-s-dx-18-140mm-f3-5-5-6g-ed-vr"], ["nikon-af-s-dx-55-300mm-f4-5-5-6-g-ed-vr-lens-kaplama", "L", "Nikon", "AF-S DX 55-300mm F4.5-5.6 G ED VR", 2000, "lens-nikon-af-s-dx-55-300mm-f4-5-5-6-g-ed-vr"], ["nikon-af-s-nikkor-24-70mm-f2-8e-ed-vr-lens-kaplama", "L", "Nikon", "AF-S NIKKOR 24-70mm F2.8E ED VR", 1500, "lens-nikon-af-s-nikkor-24-70mm-f2-8e-ed-vr"], ["nikon-af-s-nikkor-24mm-f1-8g-ed-lens-kaplama", "L", "Nikon", "AF-S NIKKOR 24mm f1.8G ED", 1250, "lens-nikon-af-s-nikkor-24mm-f1-8g-ed"], ["nikon-af-s-nikkor-50mm-f1-4-g-lens-kaplama", "L", "Nikon", "AF-S NIKKOR 50mm f1.4 G", 1250, "lens-nikon-af-s-nikkor-50mm-f1-4-g"], ["nikon-af-s-nikkor-85mm-f1-8-g-lens-kaplama", "L", "Nikon", "AF-S NIKKOR 85mm f1.8 G", 1500, "lens-nikon-af-s-nikkor-85mm-f1-8-g"], ["olympus-m-zuiko-digital-ed-45mm-f1-8-lens-kaplama", "L", "Olympus", "M.Zuiko Digital ED 45mm F1.8", 1250, "lens-olympus-m-zuiko-digital-ed-45mm-f1-8"], ["panasonic-leica-dg-nocticron-42-5mm-f1-2-asph-ois-lens-kaplama", "L", "Panasonic", "Leica DG Nocticron 42.5mm F1.2 ASPH OIS", 1500, "lens-panasonic-leica-dg-nocticron-42-5mm-f1-2-asph-ois"], ["panasonic-leica-dg-vario-elmarit-12-60mm-f2-8-4-asph-lens-kaplama", "L", "Panasonic", "Leica DG Vario-Elmarit 12-60mm f2.8-4 ASPH", 1500, "lens-panasonic-leica-dg-vario-elmarit-12-60mm-f2-8-4-asph"], ["panasonic-lumix-42-5mm-f1-2-lens-kaplama", "L", "Panasonic", "Lumix 42.5mm f1.2", 1500, "lens-panasonic-lumix-42-5mm-f1-2"], ["panasonic-lumix-s-24-105mm-f4-macro-o-i-s-lens-kaplama", "L", "Panasonic", "Lumix S 24-105mm F4 Macro O.I.S", 1500, "lens-panasonic-lumix-s-24-105mm-f4-macro-o-i-s"], ["panasonic-lumix-s-24mm-f1-8-lens-kaplama", "L", "Panasonic", "Lumix S 24mm F1.8", 1250, "lens-panasonic-lumix-s-24mm-f1-8"], ["panasonic-lumix-s-35mm-f1-8-lens-kaplama", "L", "Panasonic", "Lumix S 35mm F1.8", 1250, "lens-panasonic-lumix-s-35mm-f1-8"], ["panasonic-lumix-s-50mm-f1-8-lens-kaplama", "L", "Panasonic", "Lumix S 50mm F1.8", 1250, "lens-panasonic-lumix-s-50mm-f1-8"], ["panasonic-lumix-s-pro-50mm-f1-4-lens-kaplama", "L", "Panasonic", "Lumix S Pro 50mm f1.4", 1500, "lens-panasonic-lumix-s-pro-50mm-f1-4"], ["samyang-12mm-f2-0-lens-kaplama", "L", "Samyang", "12mm f2.0", 1250, "lens-samyang-12mm-f2-0"], ["samyang-35mm-1-5-lens-kaplama", "L", "Samyang", "35mm 1.5", 1500, "lens-samyang-35mm-1-5"], ["samyang-af-14mm-f2-8-fe-lens-kaplama", "L", "Samyang", "AF 14mm f2.8 FE", 1250, "lens-samyang-af-14mm-f2-8-fe"], ["samyang-fe-35mm-f1-4-af-lens-kaplama", "L", "Samyang", "FE 35mm F1.4 AF", 1500, "lens-samyang-fe-35mm-f1-4-af"], ["sony-18-105mm-f4-lens-kaplama", "L", "Sony", "18-105mm F4", 1500, "lens-sony-18-105mm-f4"], ["sony-50mm-f1-8-oss-sel-lens-kaplama", "L", "Sony", "50mm F1.8 OSS SEL", 1250, "lens-sony-50mm-f1-8-oss-sel"], ["sony-e-35mm-f1-8-oss-sel35f18-lens-kaplama", "L", "Sony", "E 35mm F1.8 OSS (SEL35F18)", 1250, "lens-sony-e-35mm-f1-8-oss-sel35f18"], ["sony-e-55-210mm-f4-5-6-3-oss-lens-kaplama", "L", "Sony", "E 55-210mm F4.5-6.3 OSS", 1500, "lens-sony-e-55-210mm-f4-5-6-3-oss"], ["sony-e-pz-18-105mm-f4-g-oss-lens-kaplama", "L", "Sony", "E PZ 18-105mm F4 G OSS", 1500, "lens-sony-e-pz-18-105mm-f4-g-oss"], ["sony-fe-16-25mm-f2-8-g-lens-kaplama", "L", "Sony", "FE 16-25mm F2.8 G", 1500, "lens-sony-fe-16-25mm-f2-8-g"], ["sony-fe-24-105mm-f4-g-oss-lens-kaplama", "L", "Sony", "FE 24-105mm F4 G OSS", 1500, "lens-sony-fe-24-105mm-f4-g-oss"], ["sony-fe-24-240mm-f3-5-6-3-oss-lens-kaplama", "L", "Sony", "FE 24-240mm f3.5-6.3 OSS", 1500, "lens-sony-fe-24-240mm-f3-5-6-3-oss"], ["sony-fe-24-50mm-f2-8-g-lens-kaplama", "L", "Sony", "FE 24-50mm F2.8 G", 1500, "lens-sony-fe-24-50mm-f2-8-g"], ["sony-fe-85mm-f1-8-lens-kaplama", "L", "Sony", "FE 85mm F1.8", 1500, "lens-sony-fe-85mm-f1-8"], ["sony-fe-carl-zeiss-24-70mm-f4-za-oss-vario-tessar-t-lens-kaplama", "L", "Sony", "FE Carl Zeiss 24-70mm F4 ZA OSS Vario-Tessar T", 1500, "lens-sony-fe-carl-zeiss-24-70mm-f4-za-oss-vario-tessar-t"], ["sony-fe-pz-28-135mm-f4-g-oss-lens-kaplama", "L", "Sony", "FE PZ 28-135mm F4 G OSS", 1500, "lens-sony-fe-pz-28-135mm-f4-g-oss"], ["tamron-17-28mm-f2-8-di-iii-rxd-for-sony-lens-kaplama", "L", "Tamron", "17-28mm F2.8 Di III RXD for Sony", 1500, "lens-tamron-17-28mm-f2-8-di-iii-rxd-for-sony"], ["tamron-17-35mm-f2-8-4-di-osd-lens-kaplama", "L", "Tamron", "17-35mm F2.8-4 DI OSD", 1500, "lens-tamron-17-35mm-f2-8-4-di-osd"], ["tamron-17-70mm-f2-8-di-iii-a-vc-rxd-for-sony-e-lens-kaplama", "L", "Tamron", "17-70mm f2.8 Di III-A VC RXD for Sony E", 1500, "lens-tamron-17-70mm-f2-8-di-iii-a-vc-rxd-for-sony-e"], ["tamron-24-70mm-f2-8-di-vc-usd-g2-lens-kaplama", "L", "Tamron", "24-70mm F2.8 Di VC USD G2", 1500, "lens-tamron-24-70mm-f2-8-di-vc-usd-g2"], ["tamron-28-200mm-f2-8-5-6-di-iii-rxd-for-sony-e-lens-kaplama", "L", "Tamron", "28-200mm F2.8-5.6 Di III RXD for Sony E", 1500, "lens-tamron-28-200mm-f2-8-5-6-di-iii-rxd-for-sony-e"], ["tamron-28-75mm-f2-8-di-iii-vxd-g2-for-sony-e-lens-kaplama", "L", "Tamron", "28-75mm f2.8 Di III VXD G2 for Sony E", 1500, "lens-tamron-28-75mm-f2-8-di-iii-vxd-g2-for-sony-e"], ["tamron-35-150mm-f2-2-8-di-iii-vxd-for-sony-e-lens-kaplama", "L", "Tamron", "35-150mm f2-2.8 Di III VXD for Sony E", 1500, "lens-tamron-35-150mm-f2-2-8-di-iii-vxd-for-sony-e"], ["tamron-70-300mm-f4-5-6-3-di-iii-rxd-for-sony-e-lens-kaplama", "L", "Tamron", "70-300mm F4.5-6.3 Di III RXD for Sony E", 2000, "lens-tamron-70-300mm-f4-5-6-3-di-iii-rxd-for-sony-e"], ["tamron-af-28-75mm-f2-8-xr-di-ld-lens-kaplama", "L", "Tamron", "AF 28-75mm f2.8 XR Di LD", 1500, "lens-tamron-af-28-75mm-f2-8-xr-di-ld"], ["tamron-sp-af-17-50mm-f2-8-xr-di-ii-ld-lens-kaplama", "L", "Tamron", "SP AF 17-50mm F2.8 XR Di II LD", 1250, "lens-tamron-sp-af-17-50mm-f2-8-xr-di-ii-ld"], ["viltrox-af-33mm-f1-4-xf-lens-kaplama", "L", "Viltrox", "AF 33mm F1.4 XF", 1250, "lens-viltrox-af-33mm-f1-4-xf"], ["viltrox-af-35mm-f1-8-z-lens-for-nikon-z-lens-kaplama", "L", "Viltrox", "AF 35mm f1.8 Z Lens for Nikon Z", 1250, "lens-viltrox-af-35mm-f1-8-z-lens-for-nikon-z"], ["viltrox-af-56mm-f1-4-e-for-sony-e-lens-kaplama", "L", "Viltrox", "AF 56mm F1.4 E for Sony E", 1250, "lens-viltrox-af-56mm-f1-4-e-for-sony-e"], ["zeiss-batis-40mm-f2-cf-for-sony-lens-kaplama", "L", "Zeiss", "Batis 40mm F2 CF for Sony", 1250, "lens-zeiss-batis-40mm-f2-cf-for-sony"], ["zeiss-batis-85mm-f1-8-for-sony-lens-kaplama", "L", "Zeiss", "Batis 85mm F1.8 for Sony", 1500, "lens-zeiss-batis-85mm-f1-8-for-sony"], ["dji-neo-kaplama", "D", "DJI", "Neo", 1500, "drone-dji-neo"], ["dji-goggles-3-kaplama", "D", "DJI", "Goggles 3", 1500, "drone-dji-goggles-3"], ["dji-mavic-3-pro-kaplama", "D", "DJI", "Mavic 3 Pro", 2500, "drone-dji-mavic-3-pro"], ["dji-mavic-air-kaplama", "D", "DJI", "Mavic Air", 2500, "drone-dji-mavic-air"], ["dji-mavic-mini-kaplama", "D", "DJI", "Mavic Mini", 2000, "drone-dji-mavic-mini"], ["dji-mavic-mini-2-kaplama", "D", "DJI", "Mavic Mini 2", 2000, "drone-dji-mavic-mini-2"], ["dji-rc-kaplama", "D", "DJI", "RC", 1500, "drone-dji-rc"], ["dji-rc-pro-kaplama", "D", "DJI", "RC 2", 1500, "drone-dji-rc-pro"], ["dji-rc-n1-n2-n3-kaplama", "D", "DJI", "RC-N1 / N2 / N3", 1500, "drone-dji-rc-n1-n2-n3"], ["insta360-luna-ultra-kaplama", "A", "Insta360", "Luna Ultra", 1000, "aksiyon-kamera-insta360-luna-ultra"], ["dji-rs-3-mini-kaplama", "G", "DJI", "RS 3 Mini", 2500, "gimbal-dji-rs-3-mini"], ["dji-rs-4-kaplama", "G", "DJI", "RS 4", 3000, "gimbal-dji-rs-4"], ["dji-rs-4-mini-kaplama", "G", "DJI", "RS 4 Mini", 2500, "gimbal-dji-rs-4-mini"], ["dji-osmo-mobile-3-kaplama", "G", "DJI", "Osmo Mobile 3", 1500, "gimbal-dji-osmo-mobile-3"], ["dji-osmo-mobile-se-kaplama", "G", "DJI", "Osmo Mobile SE", 1500, "gimbal-dji-osmo-mobile-se"], ["dji-rs-2-kaplama", "G", "DJI", "RS 2", 3000, "gimbal-dji-rs-2"], ["dji-rs-3-pro-kaplama", "G", "DJI", "RS 3 Pro", 3000, "gimbal-dji-rs-3-pro"], ["dji-rs-5-kaplama", "G", "DJI", "RS 5", 3000, "gimbal-dji-rs-5"], ["dji-rsc-2-kaplama", "G", "DJI", "RSC 2", 3000, "gimbal-dji-rsc-2"], ["dji-ronin-sc-kaplama", "G", "DJI", "Ronin SC", 3000, "gimbal-dji-ronin-sc"], ["feiyu-a2000-kaplama", "G", "Feiyu", "A2000", 3000, "gimbal-feiyu-a2000"], ["zhiyun-plus-kaplama", "G", "Zhiyun", "Plus", 3000, "gimbal-zhiyun-plus"], ["zhiyun-weebill-kaplama", "G", "Zhiyun", "Weebill", 3000, "gimbal-zhiyun-weebill"], ["zhiyun-weebill-s-kaplama", "G", "Zhiyun", "Weebill S", 3000, "gimbal-zhiyun-weebill-s"], ["sigma-100-400mm-f5-6-3-dg-dn-os-for-sony-e-lens-kaplama", "L", "Sigma", "100-400mm F5-6.3 DG DN OS for Sony E", 2000, "lens-sigma-100-400mm-f5-6-3-dg-dn-os-for-sony-e"], ["sigma-105mm-f1-4-art-lens-kaplama", "L", "Sigma", "105mm F1.4 Art", 1500, "lens-sigma-105mm-f1-4-art"], ["sigma-105mm-f1-4-dg-hsm-art-for-sony-e-lens-kaplama", "L", "Sigma", "105mm f1.4 DG HSM Art for Sony E", 1500, "lens-sigma-105mm-f1-4-dg-hsm-art-for-sony-e"], ["sigma-12-24mm-f4-dg-hsm-art-for-canon-lens-kaplama", "L", "Sigma", "12-24mm f4 DG HSM Art for Canon", 1500, "lens-sigma-12-24mm-f4-dg-hsm-art-for-canon"], ["sigma-135mm-f1-8-art-canon-nikon-lens-kaplama", "L", "Sigma", "135mm F1.8 Art (Canon/Nikon)", 1500, "lens-sigma-135mm-f1-8-art-canon-nikon"], ["sigma-135mm-f1-8-dg-hsm-art-for-sony-e-mount-lens-kaplama", "L", "Sigma", "135mm f1.8 DG HSM Art for Sony E-Mount", 1500, "lens-sigma-135mm-f1-8-dg-hsm-art-for-sony-e-mount"], ["sigma-14-24mm-f2-8-art-sony-lens-kaplama", "L", "Sigma", "14-24mm F2.8 Art (Sony)", 1500, "lens-sigma-14-24mm-f2-8-art-sony"], ["sigma-14-24mm-f2-8-dg-dn-art-for-sony-e-lens-kaplama", "L", "Sigma", "14-24mm f2.8 DG DN Art For Sony E", 1500, "lens-sigma-14-24mm-f2-8-dg-dn-art-for-sony-e"], ["sigma-14-24mm-f2-8-dg-hsm-art-for-canon-lens-kaplama", "L", "Sigma", "14-24mm F2.8 DG HSM Art for Canon", 1500, "lens-sigma-14-24mm-f2-8-dg-hsm-art-for-canon"], ["sigma-14mm-f1-8-dg-hsm-art-for-sony-e-lens-kaplama", "L", "Sigma", "14mm f1.8 DG HSM Art for Sony E", 1500, "lens-sigma-14mm-f1-8-dg-hsm-art-for-sony-e"], ["sigma-150-500mm-lens-kaplama", "L", "Sigma", "150-500mm", 2000, "lens-sigma-150-500mm"], ["sigma-150-500mm-apo-hsm-lens-kaplama", "L", "Sigma", "150-500mm APO HSM", 2000, "lens-sigma-150-500mm-apo-hsm"], ["sigma-150-500mm-f5-6-3-dg-os-hsm-lens-kaplama", "L", "Sigma", "150-500mm F5-6.3 DG OS HSM", 2000, "lens-sigma-150-500mm-f5-6-3-dg-os-hsm"], ["sigma-150-600mm-f5-6-3-dg-os-hsm-sports-lens-kaplama", "L", "Sigma", "150-600mm F5-6.3 DG OS HSM Sports", 2000, "lens-sigma-150-600mm-f5-6-3-dg-os-hsm-sports-lens"], ["sigma-150-600mm-f5-6-3-dg-sport-lens-kaplama", "L", "Sigma", "150-600mm F5-6.3 DG Sport", 2000, "lens-sigma-150-600mm-f5-6-3-dg-sport"], ["sigma-16-28mm-f2-8-dg-dn-for-sony-e-lens-kaplama", "L", "Sigma", "16-28mm f2.8 DG DN for Sony E", 1500, "lens-sigma-16-28mm-f2-8-dg-dn-for-sony-e"], ["sigma-16mm-f1-4-dc-dn-contemporary-for-sony-lens-kaplama", "L", "Sigma", "16mm f1.4 DC DN Contemporary For Sony", 1250, "lens-sigma-16mm-f1-4-dc-dn-contemporary-for-sony"], ["sigma-16mm-f1-4-lens-kaplama", "L", "Sigma", "16mm f1.4", 1250, "lens-sigma-16mm-f1-4"], ["sigma-17-40mm-f1-8-dc-art-fujifilm-lens-kaplama", "L", "Sigma", "17-40mm F1.8 DC ART Fujifilm", 1500, "lens-sigma-17-40mm-f1-8-dc-art-fujifilm"], ["sigma-17-50mm-f2-8-ex-dc-os-hsm-lens-kaplama", "L", "Sigma", "17-50mm F2.8 EX DC OS HSM", 1250, "lens-sigma-17-50mm-f2-8-ex-dc-os-hsm"], ["sigma-17-70mm-f2-8-4-5-dc-hsm-lens-kaplama", "L", "Sigma", "17-70mm f2.8-4.5 DC HSM", 1500, "lens-sigma-17-70mm-f2-8-4-5-dc-hsm"], ["sigma-18-200-mm-f3-5-6-3-dc-os-lens-kaplama", "L", "Sigma", "18-200 mm f3.5-6.3 DC OS", 2000, "lens-sigma-18-200-mm-f3-5-6-3-dc-os"], ["sigma-18-35mm-f1-8-dc-hsm-art-lens-kaplama", "L", "Sigma", "18-35mm f1.8 DC HSM ART", 1500, "lens-sigma-18-35mm-f1-8-dc-hsm-art"], ["sigma-18-50mm-f2-8-dc-dn-contemporary-for-sony-lens-kaplama", "L", "Sigma", "18-50mm f2.8 DC DN Contemporary for Sony", 1250, "lens-sigma-18-50mm-f2-8-dc-dn-contemporary-for-sony"], ["sigma-20mm-f1-4-dg-hsm-art-lens-for-canon-ef-lens-kaplama", "L", "Sigma", "20mm f1.4 DG HSM Art Lens for Canon EF", 1500, "lens-sigma-20mm-f1-4-dg-hsm-art-lens-for-canon-ef"], ["sigma-20mm-f1-8-ex-dg-lens-kaplama", "L", "Sigma", "20mm F1.8 EX DG", 1250, "lens-sigma-20mm-f1-8-ex-dg"], ["sigma-20mm-f1-8-ex-dg-asp-rf-lens-kaplama", "L", "Sigma", "20mm f1.8 EX DG ASP RF", 1250, "lens-sigma-20mm-f1-8-ex-dg-asp-rf"], ["sigma-24-105mm-f4-dg-os-hsm-art-for-canon-nikon-lens-kaplama", "L", "Sigma", "24-105mm F4 DG OS HSM Art for Canon, Nikon", 1500, "lens-sigma-24-105mm-f4-dg-os-hsm-art-for-canon-nikon"], ["sigma-24-35mm-art-canon-nikon-lens-kaplama", "L", "Sigma", "24-35mm Art (Canon/Nikon)", 1500, "lens-sigma-24-35mm-art-canon-nikon"], ["sigma-24-35mm-f2-art-lens-kaplama", "L", "Sigma", "24-35mm f2 Art", 1500, "lens-sigma-24-35mm-f2-art"], ["sigma-24-70mm-f2-8-art-sony-lens-kaplama", "L", "Sigma", "24-70mm F2.8 Art (Sony)", 1500, "lens-sigma-24-70mm-f2-8-art-sony"], ["sigma-24-70mm-f2-8-dg-dn-art-for-sony-e-l-mount-lens-kaplama", "L", "Sigma", "24-70mm F2.8 DG DN Art for Sony E, L-Mount", 1500, "lens-sigma-24-70mm-f2-8-dg-dn-art-for-sony-e-l-mount"], ["sigma-24-70mm-f2-8-dg-dn-ii-art-sony-e-lens-kaplama", "L", "Sigma", "24-70mm f2.8 DG DN II Art (Sony E)", 1500, "lens-sigma-24-70mm-f2-8-dg-dn-ii-art-sony-e"], ["sigma-24-70mm-f2-8-dg-os-hsm-art-for-canon-lens-kaplama", "L", "Sigma", "24-70mm f2.8 DG OS HSM Art for Canon", 1500, "lens-sigma-24-70mm-f2-8-dg-os-hsm-art-for-canon"], ["sigma-24-70mm-f2-8-ex-dg-macro-lens-kaplama", "L", "Sigma", "24-70mm f2.8 EX DG Macro", 1500, "lens-sigma-24-70mm-f2-8-ex-dg-macro"], ["sigma-24mm-f1-4-art-sony-lens-kaplama", "L", "Sigma", "24mm F1.4 Art (Sony)", 1250, "lens-sigma-24mm-f1-4-art-sony"], ["sigma-24mm-f1-4-dg-dn-art-lens-kaplama", "L", "Sigma", "24mm f1.4 DG DN Art", 1250, "lens-sigma-24mm-f1-4-dg-dn-art"], ["sigma-24mm-f1-4-dg-hsm-art-lens-kaplama", "L", "Sigma", "24mm F1.4 DG HSM Art", 1250, "lens-sigma-24mm-f1-4-dg-hsm-art"], ["sigma-28-105mm-f2-8-dg-dn-art-for-sony-e-lens-kaplama", "L", "Sigma", "28-105mm f2.8 DG DN (Art) for Sony E", 1500, "lens-sigma-28-105mm-f2-8-dg-dn-art-for-sony-e"], ["sigma-28-45mm-f1-8-dg-dn-art-for-sony-e-lens-kaplama", "L", "Sigma", "28-45mm f1.8 DG DN Art for Sony E", 1500, "lens-sigma-28-45mm-f1-8-dg-dn-art-for-sony-e"], ["sigma-28-70mm-f2-8-dg-dn-lens-kaplama", "L", "Sigma", "28-70mm F2.8 DG DN", 1500, "lens-sigma-28-70mm-f2-8-dg-dn"], ["sigma-30mm-dc-hsm-art-canon-lens-kaplama", "L", "Sigma", "30mm DC HSM Art (Canon)", 1250, "lens-sigma-30mm-dc-hsm-art-canon"], ["sigma-30mm-f1-4-sony-lens-kaplama", "L", "Sigma", "30mm F1.4 (Sony)", 1250, "lens-sigma-30mm-f1-4-sony"], ["sigma-30mm-f1-4-dc-dn-for-sony-e-lens-kaplama", "L", "Sigma", "30mm F1.4 DC DN for Sony E", 1250, "lens-sigma-30mm-f1-4-dc-dn-for-sony-e"], ["sigma-30mm-f1-4-dc-hsm-art-lens-kaplama", "L", "Sigma", "30mm f1.4 DC HSM Art", 1250, "lens-sigma-30mm-f1-4-dc-hsm-art"], ["sigma-30mm-f2-8-sony-lens-kaplama", "L", "Sigma", "30mm F2.8 (Sony)", 1250, "lens-sigma-30mm-f2-8-sony"], ["sigma-30mm-f2-8-ex-dn-for-sony-e-lens-kaplama", "L", "Sigma", "30mm f2.8 EX DN For Sony E", 1250, "lens-sigma-30mm-f2-8-ex-dn-for-sony-e"], ["sigma-35mm-f1-2-art-sony-lens-kaplama", "L", "Sigma", "35mm F1.2 Art (Sony)", 1500, "lens-sigma-35mm-f1-2-art-sony"], ["sigma-35mm-f1-2-dg-dn-art-for-sony-e-lens-kaplama", "L", "Sigma", "35mm f1.2 DG DN Art For Sony E", 1500, "lens-sigma-35mm-f1-2-dg-dn-art-for-sony-e"], ["sigma-35mm-f1-4-art-canon-nikon-lens-kaplama", "L", "Sigma", "35mm F1.4 Art (Canon/Nikon)", 1500, "lens-sigma-35mm-f1-4-art-canon-nikon"], ["sigma-35mm-f1-4-dg-dn-art-for-sony-e-lens-kaplama", "L", "Sigma", "35mm f1.4 DG DN Art For Sony E", 1500, "lens-sigma-35mm-f1-4-dg-dn-art-for-sony-e"], ["sigma-35mm-f1-4-dg-dn-ii-art-sony-e-lens-kaplama", "L", "Sigma", "35mm f1.4 DG DN II Art Sony E", 1500, "lens-sigma-35mm-f1-4-dg-dn-ii-art-sony-e"], ["sigma-35mm-f1-4-dg-hsm-art-lens-for-sony-e-lens-kaplama", "L", "Sigma", "35mm f1.4 DG HSM Art Lens for Sony E", 1500, "lens-sigma-35mm-f1-4-dg-hsm-art-lens-for-sony-e"], ["sigma-50-500mm-f4-5-6-3-apo-dg-os-hsm-lens-kaplama", "L", "Sigma", "50-500mm F4.5-6.3 APO DG OS HSM", 2000, "lens-sigma-50-500mm-f4-5-6-3-apo-dg-os-hsm"], ["sigma-50mm-f1-4-dg-dn-art-lens-kaplama", "L", "Sigma", "50mm F1.4 DG DN Art", 1500, "lens-sigma-50mm-f1-4-dg-dn-art"], ["sigma-50mm-f1-4-dg-hsm-art-for-sony-e-lens-kaplama", "L", "Sigma", "50mm F1.4 DG HSM Art For Sony E", 1500, "lens-sigma-50mm-f1-4-dg-hsm-art-for-sony-e"], ["sigma-50mm-f1-4-dg-hsm-for-canon-nikon-lens-kaplama", "L", "Sigma", "50mm F1.4 DG HSM For Canon, Nikon", 1500, "lens-sigma-50mm-f1-4-dg-hsm-for-canon-nikon"], ["sigma-56mm-f1-4-dc-dn-lens-kaplama", "L", "Sigma", "56mm f1.4 DC DN", 1250, "lens-sigma-56mm-f1-4-dc-dn"], ["sigma-65mm-f2-dg-dn-contemporary-for-sony-e-lens-kaplama", "L", "Sigma", "65mm f2 DG DN Contemporary for Sony E", 1500, "lens-sigma-65mm-f2-dg-dn-contemporary-for-sony-e"], ["sigma-70-200mm-f2-8-apo-ex-dg-os-hsm-lens-kaplama", "L", "Sigma", "70-200mm f2.8 APO EX DG OS HSM", 2000, "lens-sigma-70-200mm-f2-8-apo-ex-dg-os-hsm"], ["sigma-70-200mm-f2-8-dc-hsm-lens-kaplama", "L", "Sigma", "70-200mm f2.8 DC HSM", 2000, "lens-sigma-70-200mm-f2-8-dc-hsm"], ["sigma-70-200mm-f2-8-dg-dn-lens-kaplama", "L", "Sigma", "70-200mm f2.8 DG DN", 2000, "lens-sigma-70-200mm-f2-8-dg-dn"], ["sigma-70-200mm-f2-8-ex-dg-hsm-ii-macro-lens-kaplama", "L", "Sigma", "70-200mm f2.8 EX DG HSM II Macro", 2000, "lens-sigma-70-200mm-f2-8-ex-dg-hsm-ii-macro"], ["sigma-70mm-f2-8-dg-macro-art-for-sony-e-mount-lens-kaplama", "L", "Sigma", "70mm f2.8 DG Macro Art for Sony E-mount", 1500, "lens-sigma-70mm-f2-8-dg-macro-art-for-sony-e-mount"], ["sigma-85mm-f1-4-art-canon-nikon-lens-kaplama", "L", "Sigma", "85mm F1.4 Art (Canon/Nikon)", 1500, "lens-sigma-85mm-f1-4-art-canon-nikon"], ["sigma-85mm-f1-4-art-sony-lens-kaplama", "L", "Sigma", "85mm F1.4 Art (Sony)", 1500, "lens-sigma-85mm-f1-4-art-sony"], ["sigma-85mm-f1-4-dg-dn-art-for-sony-e-lens-kaplama", "L", "Sigma", "85mm f1.4 DG DN Art for Sony E", 1500, "lens-sigma-85mm-f1-4-dg-dn-art-for-sony-e"], ["sigma-apo-macro-150mm-f2-8-ex-dg-os-hsm-lens-kaplama", "L", "Sigma", "APO Macro 150mm F2.8 EX DG OS HSM", 2000, "lens-sigma-apo-macro-150mm-f2-8-ex-dg-os-hsm-lens"], ["sigma-15-30mm-f3-5-4-5-ex-dg-lens-kaplama", "L", "Sigma", "15-30mm F3.5-4.5 EX DG", 1250, "lens-sigma-15-30mm"], ["sigma-16-300mm-f3-5-6-7-dc-os-lens-kaplama", "L", "Sigma", "16-300mm F3.5-6.7 DC OS", 2000, "lens-sigma-16-300mm-f3-5-6-7-dc-os"], ["sigma-17-35mm-f2-8-4-ex-dg-hsm-lens-kaplama", "L", "Sigma", "17-35mm F2.8-4 EX DG HSM", 1250, "lens-sigma-17-35-mm-f2-8-f4-0-ex-dg-hsm"], ["sigma-28-300mm-f3-5-6-3-dg-macro-lens-kaplama", "L", "Sigma", "28-300mm F3.5-6.3 DG Macro", 2000, "lens-sigma-28-300mm-f3-5-6-3"], ["sigma-mc-11-mount-converter-kaplama", "L", "Sigma", "MC-11 Mount Converter", 1250, "lens-sigma-mc-11-mount-converter-lens-adapter"], ["canon-ef-135mm-f2l-usm-lens-kaplama", "L", "Canon", "EF 135mm f2L USM", 1500, "lens-canon-ef-135mm-f2l-usm"], ["canon-ef-15mm-f2-8-fisheye-lens-kaplama", "L", "Canon", "EF 15mm f2.8 Fisheye", 1250, "lens-canon-ef-15mm-f2-8-fisheye"], ["canon-ef-17-40mm-f4l-usm-lens-kaplama", "L", "Canon", "EF 17-40mm f4L USM", 1500, "lens-canon-ef-17-40mm-f4l-usm"], ["canon-ef-200mm-f2-8l-ii-usm-lens-kaplama", "L", "Canon", "EF 200mm f2.8L II USM", 1500, "lens-canon-ef-200mm-f2-8l-ii-usm"], ["canon-ef-20mm-f2-8-usm-lens-kaplama", "L", "Canon", "EF 20mm f2.8 USM", 1250, "lens-canon-ef-20mm-f2-8-usm"], ["canon-ef-24-105mm-f3-5-5-6-is-stm-lens-kaplama", "L", "Canon", "EF 24-105mm f3.5-5.6 IS STM", 1500, "lens-canon-ef-24-105mm-f3-5-5-6-is-stm"], ["canon-ef-24mm-f2-8-is-usm-lens-kaplama", "L", "Canon", "EF 24mm f2.8 IS USM", 1250, "lens-canon-ef-24mm-f2-8-is-usm"], ["canon-ef-28-105mm-f3-5-4-5-ii-usm-lens-kaplama", "L", "Canon", "EF 28-105mm f3.5-4.5 II USM", 1500, "lens-canon-ef-28-105mm-f3-5-4-5-ii-usm"], ["canon-ef-28-70mm-f2-8l-usm-lens-kaplama", "L", "Canon", "EF 28-70mm f2.8L USM", 1500, "lens-canon-ef-28-70mm-f2-8l-usm"], ["canon-ef-35-80mm-f4-5-6-ii-lens-kaplama", "L", "Canon", "EF 35-80mm f4-5.6 II", 1250, "lens-canon-ef-35-80mm-f4-5-6-ii"], ["canon-ef-35mm-f1-4l-usm-lens-kaplama", "L", "Canon", "EF 35mm f1.4L USM", 1500, "lens-canon-ef-35mm-f1-4l-usm"], ["canon-ef-35mm-f2-is-usm-lens-kaplama", "L", "Canon", "EF 35mm f2 IS USM", 1250, "lens-canon-ef-35mm-f2-is-usm"], ["canon-ef-70-200mm-f2-8l-is-ii-iii-usm-lens-kaplama", "L", "Canon", "EF 70-200mm f2.8L IS II / III USM", 2000, "lens-canon-ef-70-200mm-f2-8l-is-ii-iii-usm"], ["canon-ef-70-200mm-f2-8l-is-usm-lens-kaplama", "L", "Canon", "EF 70-200mm f2.8L IS USM", 2000, "lens-canon-ef-70-200mm-f2-8l-is-usm"], ["canon-ef-70-200mm-f4l-usm-lens-kaplama", "L", "Canon", "EF 70-200mm f4L USM", 1750, "lens-canon-ef-70-200mm-f4l-usm"], ["canon-ef-70-300mm-f4-5-6-is-ii-usm-lens-kaplama", "L", "Canon", "EF 70-300mm f4-5.6 IS II USM", 2000, "lens-canon-ef-70-300mm-f4-5-6-is-ii-usm"], ["canon-ef-75-300mm-f4-5-6-iii-lens-kaplama", "L", "Canon", "EF 75-300mm f4-5.6 III", 2000, "lens-canon-ef-75-300mm-f4-5-6-iii"], ["canon-ef-75-300mm-f4-5-6-is-usm-lens-kaplama", "L", "Canon", "EF 75-300mm f4-5.6 IS USM", 2000, "lens-canon-ef-75-300mm-f4-5-6-is-usm"], ["canon-ef-85mm-f1-2l-ii-usm-lens-kaplama", "L", "Canon", "EF 85mm f1.2L II USM", 1500, "lens-canon-ef-85mm-f1-2l-ii-usm"], ["canon-ef-85mm-f1-2l-usm-lens-kaplama", "L", "Canon", "EF 85mm f1.2L USM", 1500, "lens-canon-ef-85mm-f1-2l-usm"], ["canon-ef-m-15-45mm-f3-5-6-3-is-stm-lens-kaplama", "L", "Canon", "EF-M 15-45mm f3.5-6.3 IS STM", 1250, "lens-canon-ef-m-15-45mm-f3-5-6-3-is-stm"], ["canon-ef-m-18-150mm-f3-5-6-3-is-stm-lens-kaplama", "L", "Canon", "EF-M 18-150mm f3.5-6.3 IS STM", 1500, "lens-canon-ef-m-18-150mm-f3-5-6-3-is-stm"], ["canon-ef-m-18-55mm-f3-5-5-6-is-stm-lens-kaplama", "L", "Canon", "EF-M 18-55mm f3.5-5.6 IS STM", 1250, "lens-canon-ef-m-18-55mm-f3-5-5-6-is-stm"], ["canon-ef-s-18-135mm-f3-5-5-6-is-lens-kaplama", "L", "Canon", "EF-S 18-135mm f3.5-5.6 IS", 1500, "lens-canon-ef-s-18-135mm-f3-5-5-6-is"], ["canon-ef-s-18-55mm-f3-5-5-6-is-stm-lens-kaplama", "L", "Canon", "EF-S 18-55mm f3.5-5.6 IS STM", 1250, "lens-canon-ef-s-18-55mm-f3-5-5-6-is-stm"], ["canon-ef-s-55-250mm-f4-5-6-is-ii-lens-kaplama", "L", "Canon", "EF-S 55-250mm f4-5.6 IS II", 1500, "lens-canon-ef-s-55-250mm-f4-5-6-is-ii"], ["canon-mount-adapter-ef-eos-r-kaplama", "L", "Canon", "Mount Adapter EF-EOS R", 1250, "lens-canon-mount-adapter-ef-eos-r"], ["canon-rf-16mm-f2-8-stm-lens-kaplama", "L", "Canon", "RF 16mm f2.8 STM", 1250, "lens-canon-rf-16mm-f2-8-stm"], ["canon-rf-24-105mm-f2-8l-is-usm-z-lens-kaplama", "L", "Canon", "RF 24-105mm f2.8L IS USM Z", 1500, "lens-canon-rf-24-105mm-f2-8l-is-usm-z"], ["canon-rf-24-50mm-f4-5-6-3-is-stm-lens-kaplama", "L", "Canon", "RF 24-50mm f4.5-6.3 IS STM", 1250, "lens-canon-rf-24-50mm-f4-5-6-3-is-stm"], ["canon-rf-35mm-f1-4l-vcm-lens-kaplama", "L", "Canon", "RF 35mm f1.4L VCM", 1500, "lens-canon-rf-35mm-f1-4l-vcm"], ["canon-rf-50mm-f1-4l-vcm-lens-kaplama", "L", "Canon", "RF 50mm f1.4L VCM", 1500, "lens-canon-rf-50mm-f1-4l-vcm"], ["canon-rf-70-200mm-f2-8l-is-usm-z-lens-kaplama", "L", "Canon", "RF 70-200mm f2.8L IS USM Z", 2000, "lens-canon-rf-70-200mm-f2-8l-is-usm-z"], ["canon-rf-s-14-30mm-f4-6-3-is-stm-pz-lens-kaplama", "L", "Canon", "RF-S 14-30mm f4-6.3 IS STM PZ", 1250, "lens-canon-rf-s-14-30mm-f4-6-3-is-stm-pz"], ["fujifilm-xc-15-45mm-f3-5-5-6-ois-pz-lens-kaplama", "L", "Fujifilm", "XC 15-45mm f3.5-5.6 OIS PZ", 1250, "lens-fujifilm-xc-15-45mm-f3-5-5-6-ois-pz"], ["fujifilm-xf-60mm-f2-4-r-macro-lens-kaplama", "L", "Fujifilm", "XF 60mm f2.4 R Macro", 1250, "lens-fujifilm-xf-60mm-f2-4-r-macro"], ["minolta-af-135mm-f2-8-lens-kaplama", "L", "Minolta", "AF 135mm f2.8", 1500, "lens-minolta-af-135mm-f2-8"], ["minolta-af-24-85mm-f3-5-4-5-lens-kaplama", "L", "Minolta", "AF 24-85mm f3.5-4.5", 1500, "lens-minolta-af-24-85mm-f3-5-4-5"], ["minolta-md-135mm-f3-5-lens-kaplama", "L", "Minolta", "MD 135mm f3.5", 1500, "lens-minolta-md-135mm-f3-5"], ["nikon-af-28-105mm-f3-5-4-5d-lens-kaplama", "L", "Nikon", "AF 28-105mm f3.5-4.5D", 1500, "lens-nikon-af-28-105mm-f3-5-4-5d"], ["nikon-af-70-210mm-f4-lens-kaplama", "L", "Nikon", "AF 70-210mm f4", 1750, "lens-nikon-af-70-210mm-f4"], ["nikon-af-80-200mm-f2-8d-ed-ii-lens-kaplama", "L", "Nikon", "AF 80-200mm f2.8D ED (II)", 2000, "lens-nikon-af-80-200mm-f2-8d-ed-ii"], ["nikon-af-80-200mm-f2-8d-ed-iii-lens-kaplama", "L", "Nikon", "AF 80-200mm f2.8D ED (III)", 2000, "lens-nikon-af-80-200mm-f2-8d-ed-iii"], ["nikon-af-s-200-400mm-f4g-ed-vr-lens-kaplama", "L", "Nikon", "AF-S 200-400mm f4G ED VR", 2500, "lens-nikon-af-s-200-400mm-f4g-ed-vr"], ["nikon-af-s-200-500mm-f5-6e-ed-vr-lens-kaplama", "L", "Nikon", "AF-S 200-500mm f5.6E ED VR", 2500, "lens-nikon-af-s-200-500mm-f5-6e-ed-vr"], ["nikon-af-s-20mm-f1-8g-ed-lens-kaplama", "L", "Nikon", "AF-S 20mm f1.8G ED", 1250, "lens-nikon-af-s-20mm-f1-8g-ed"], ["nikon-af-s-24-85mm-f3-5-4-5g-ed-vr-lens-kaplama", "L", "Nikon", "AF-S 24-85mm f3.5-4.5G ED VR", 1500, "lens-nikon-af-s-24-85mm-f3-5-4-5g-ed-vr"], ["nikon-af-s-28-300mm-f3-5-5-6g-ed-vr-lens-kaplama", "L", "Nikon", "AF-S 28-300mm f3.5-5.6G ED VR", 2000, "lens-nikon-af-s-28-300mm-f3-5-5-6g-ed-vr"], ["nikon-af-s-28mm-f1-4e-ed-lens-kaplama", "L", "Nikon", "AF-S 28mm f1.4E ED", 1500, "lens-nikon-af-s-28mm-f1-4e-ed"], ["nikon-af-s-60mm-f2-8g-ed-micro-lens-kaplama", "L", "Nikon", "AF-S 60mm f2.8G ED Micro", 1250, "lens-nikon-af-s-60mm-f2-8g-ed-micro"], ["nikon-af-s-70-200mm-f2-8g-ed-vr-ii-lens-kaplama", "L", "Nikon", "AF-S 70-200mm f2.8G ED VR II", 2000, "lens-nikon-af-s-70-200mm-f2-8g-ed-vr-ii"], ["nikon-af-s-dx-17-55mm-f2-8g-if-ed-lens-kaplama", "L", "Nikon", "AF-S DX 17-55mm f2.8G IF-ED", 1500, "lens-nikon-af-s-dx-17-55mm-f2-8g-if-ed"], ["nikon-af-s-dx-18-200mm-f3-5-5-6g-ed-vr-ii-lens-kaplama", "L", "Nikon", "AF-S DX 18-200mm f3.5-5.6G ED VR II", 1500, "lens-nikon-af-s-dx-18-200mm-f3-5-5-6g-ed-vr-ii"], ["nikon-ftz-mount-adapter-kaplama", "L", "Nikon", "FTZ Mount Adapter", 1250, "lens-nikon-ftz-mount-adapter"], ["nikon-nikkor-z-dx-50-250mm-f4-5-6-3-vr-lens-kaplama", "L", "Nikon", "NIKKOR Z DX 50-250mm f4.5-6.3 VR", 1500, "lens-nikon-nikkor-z-dx-50-250mm-f4-5-6-3-vr"], ["olympus-m-zuiko-12-100mm-f4-is-pro-lens-kaplama", "L", "Olympus", "M.Zuiko 12-100mm f4 IS Pro", 1500, "lens-olympus-m-zuiko-12-100mm-f4-is-pro"], ["olympus-m-zuiko-12-40mm-f2-8-pro-lens-kaplama", "L", "Olympus", "M.Zuiko 12-40mm f2.8 Pro", 1500, "lens-olympus-m-zuiko-12-40mm-f2-8-pro"], ["olympus-m-zuiko-40-150mm-f2-8-pro-lens-kaplama", "L", "Olympus", "M.Zuiko 40-150mm f2.8 Pro", 1500, "lens-olympus-m-zuiko-40-150mm-f2-8-pro"], ["pentacon-135mm-f2-8-lens-kaplama", "L", "Pentacon", "135mm f2.8", 1500, "lens-pentacon-135mm-f2-8"], ["samyang-135mm-f2-ed-umc-lens-kaplama", "L", "Samyang", "135mm f2 ED UMC", 1500, "lens-samyang-135mm-f2-ed-umc"], ["samyang-14mm-f2-8-ed-as-if-umc-lens-kaplama", "L", "Samyang", "14mm f2.8 ED AS IF UMC", 1250, "lens-samyang-14mm-f2-8-ed-as-if-umc"], ["samyang-85mm-f1-4-as-if-umc-lens-kaplama", "L", "Samyang", "85mm f1.4 AS IF UMC", 1500, "lens-samyang-85mm-f1-4-as-if-umc"], ["samyang-af-24mm-f2-8-fe-lens-kaplama", "L", "Samyang", "AF 24mm f2.8 FE", 1250, "lens-samyang-af-24mm-f2-8-fe"], ["samyang-af-35mm-f1-8-fe-lens-kaplama", "L", "Samyang", "AF 35mm f1.8 FE", 1250, "lens-samyang-af-35mm-f1-8-fe"], ["samyang-af-35mm-f2-8-fe-lens-kaplama", "L", "Samyang", "AF 35mm f2.8 FE", 1250, "lens-samyang-af-35mm-f2-8-fe"], ["samyang-af-50mm-f1-4-fe-ii-lens-kaplama", "L", "Samyang", "AF 50mm f1.4 FE II", 1500, "lens-samyang-af-50mm-f1-4-fe-ii"], ["samyang-af-50mm-f1-8-fe-lens-kaplama", "L", "Samyang", "AF 50mm f1.8 FE", 1250, "lens-samyang-af-50mm-f1-8-fe"], ["samyang-af-85mm-f1-4-ef-lens-kaplama", "L", "Samyang", "AF 85mm f1.4 EF", 1500, "lens-samyang-af-85mm-f1-4-ef"], ["samyang-af-85mm-f1-4-fe-ii-lens-kaplama", "L", "Samyang", "AF 85mm f1.4 FE II", 1500, "lens-samyang-af-85mm-f1-4-fe-ii"], ["samyang-af-85mm-f1-4-fe-lens-kaplama", "L", "Samyang", "AF 85mm f1.4 FE", 1500, "lens-samyang-af-85mm-f1-4-fe"], ["sony-70-200mm-f2-8-g-ssm-ii-lens-kaplama", "L", "Sony", "70-200mm f2.8 G SSM II", 2000, "lens-sony-70-200mm-f2-8-g-ssm-ii"], ["sony-e-10-18mm-f4-oss-lens-kaplama", "L", "Sony", "E 10-18mm f4 OSS", 1500, "lens-sony-e-10-18mm-f4-oss"], ["sony-e-16-55mm-f2-8-g-lens-kaplama", "L", "Sony", "E 16-55mm F2.8 G", 1500, "lens-sony-e-16-55mm-f2-8-g"], ["sony-e-16-70mm-f4-za-oss-lens-kaplama", "L", "Sony", "E 16-70mm f4 ZA OSS", 1500, "lens-sony-e-16-70mm-f4-za-oss"], ["sony-e-50mm-f1-8-oss-lens-kaplama", "L", "Sony", "E 50mm f1.8 OSS", 1250, "lens-sony-e-50mm-f1-8-oss"], ["sony-fe-28-70mm-f3-5-5-6-oss-lens-kaplama", "L", "Sony", "FE 28-70mm f3.5-5.6 OSS", 1250, "lens-sony-fe-28-70mm-f3-5-5-6-oss"], ["sony-fe-300mm-f2-8-gm-oss-lens-kaplama", "L", "Sony", "FE 300mm f2.8 GM OSS", 2500, "lens-sony-fe-300mm-f2-8-gm-oss"], ["sony-fe-70-200mm-f4-g-oss-lens-kaplama", "L", "Sony", "FE 70-200mm f4 G OSS", 1750, "lens-sony-fe-70-200mm-f4-g-oss"], ["sony-sonnar-t-fe-35mm-f2-8-za-lens-kaplama", "L", "Sony", "Sonnar T* FE 35mm f2.8 ZA", 1250, "lens-sony-sonnar-t-fe-35mm-f2-8-za"], ["sony-vario-sonnar-t-16-35mm-f2-8-za-ssm-lens-kaplama", "L", "Sony", "Vario-Sonnar T* 16-35mm f2.8 ZA SSM", 1500, "lens-sony-vario-sonnar-t-16-35mm-f2-8-za-ssm"], ["tamron-150-500mm-f5-6-7-di-iii-vc-vxd-lens-kaplama", "L", "Tamron", "150-500mm f5-6.7 Di III VC VXD", 2500, "lens-tamron-150-500mm-f5-6-7-di-iii-vc-vxd"], ["tamron-18-200mm-f3-5-6-3-di-ii-vc-lens-kaplama", "L", "Tamron", "18-200mm f3.5-6.3 Di II VC", 1500, "lens-tamron-18-200mm-f3-5-6-3-di-ii-vc"], ["tamron-24mm-f2-8-di-iii-osd-m1-2-lens-kaplama", "L", "Tamron", "24mm f2.8 Di III OSD M1:2", 1250, "lens-tamron-24mm-f2-8-di-iii-osd-m1-2"], ["tamron-28-300mm-f3-5-6-3-di-vc-pzd-lens-kaplama", "L", "Tamron", "28-300mm f3.5-6.3 Di VC PZD", 2000, "lens-tamron-28-300mm-f3-5-6-3-di-vc-pzd"], ["tamron-af-19-35mm-f3-5-4-5-lens-kaplama", "L", "Tamron", "AF 19-35mm f3.5-4.5", 1500, "lens-tamron-af-19-35mm-f3-5-4-5"], ["tamron-af-28-300mm-f3-5-6-3-xr-di-ld-lens-kaplama", "L", "Tamron", "AF 28-300mm f3.5-6.3 XR Di LD", 2000, "lens-tamron-af-28-300mm-f3-5-6-3-xr-di-ld"], ["tamron-sp-35mm-f1-4-di-usd-lens-kaplama", "L", "Tamron", "SP 35mm f1.4 Di USD", 1500, "lens-tamron-sp-35mm-f1-4-di-usd"], ["tamron-sp-35mm-f1-8-di-vc-usd-lens-kaplama", "L", "Tamron", "SP 35mm f1.8 Di VC USD", 1250, "lens-tamron-sp-35mm-f1-8-di-vc-usd"], ["tamron-sp-45mm-f1-8-di-vc-usd-lens-kaplama", "L", "Tamron", "SP 45mm f1.8 Di VC USD", 1250, "lens-tamron-sp-45mm-f1-8-di-vc-usd"], ["tamron-sp-70-200mm-f2-8-di-vc-usd-g1-lens-kaplama", "L", "Tamron", "SP 70-200mm f2.8 Di VC USD (G1)", 2000, "lens-tamron-sp-70-200mm-f2-8-di-vc-usd-g1"], ["tamron-sp-85mm-f1-8-di-vc-usd-lens-kaplama", "L", "Tamron", "SP 85mm f1.8 Di VC USD", 1500, "lens-tamron-sp-85mm-f1-8-di-vc-usd"], ["tamron-sp-af-17-35mm-f2-8-4-di-ld-lens-kaplama", "L", "Tamron", "SP AF 17-35mm f2.8-4 Di LD", 1500, "lens-tamron-sp-af-17-35mm-f2-8-4-di-ld"], ["tokina-at-x-16-28mm-f2-8-pro-fx-lens-kaplama", "L", "Tokina", "AT-X 16-28mm f2.8 Pro FX", 1500, "lens-tokina-at-x-16-28mm-f2-8-pro-fx"], ["viltrox-af-24mm-f1-8-z-lens-kaplama", "L", "Viltrox", "AF 24mm f1.8 Z", 1250, "lens-viltrox-af-24mm-f1-8-z"], ["viltrox-af-50mm-f1-8-fe-lens-kaplama", "L", "Viltrox", "AF 50mm f1.8 FE", 1250, "lens-viltrox-af-50mm-f1-8-fe"], ["viltrox-af-50mm-f1-8-z-lens-kaplama", "L", "Viltrox", "AF 50mm f1.8 Z", 1250, "lens-viltrox-af-50mm-f1-8-z"], ["viltrox-af-56mm-f1-4-xf-lens-kaplama", "L", "Viltrox", "AF 56mm f1.4 XF", 1500, "lens-viltrox-af-56mm-f1-4-xf"], ["viltrox-af-85mm-f1-4-pro-z-lens-kaplama", "L", "Viltrox", "AF 85mm f1.4 Pro Z", 1500, "lens-viltrox-af-85mm-f1-4-pro-z"], ["viltrox-af-85mm-f1-8-ii-fe-lens-kaplama", "L", "Viltrox", "AF 85mm f1.8 II FE", 1500, "lens-viltrox-af-85mm-f1-8-ii-fe"], ["viltrox-af-85mm-f1-8-rf-lens-kaplama", "L", "Viltrox", "AF 85mm f1.8 RF", 1500, "lens-viltrox-af-85mm-f1-8-rf"], ["viltrox-af-85mm-f1-8-z-lens-kaplama", "L", "Viltrox", "AF 85mm f1.8 Z", 1500, "lens-viltrox-af-85mm-f1-8-z"], ["viltrox-ef-fx1-mount-adapter-kaplama", "L", "Viltrox", "EF-FX1 Mount Adapter", 1250, "lens-viltrox-ef-fx1-mount-adapter"], ["zeiss-batis-40mm-f2-cf-lens-kaplama", "L", "Zeiss", "Batis 40mm f2 CF", 1250, "lens-zeiss-batis-40mm-f2-cf"], ["zeiss-batis-85mm-f1-8-lens-kaplama", "L", "Zeiss", "Batis 85mm f1.8", 1500, "lens-zeiss-batis-85mm-f1-8"], ["canon-ef-100-400mm-f4-5-5-6l-is-usm-lens-kaplama", "L", "Canon", "EF 100-400mm f4.5-5.6L IS USM", 2000, "lens-canon-ef-100-400mm-f4-5-5-6l-is-usm"], ["canon-ef-100mm-f2-usm-lens-kaplama", "L", "Canon", "EF 100mm f2 USM", 1500, "lens-canon-ef-100mm-f2-usm"], ["canon-ef-16-35mm-f2-8l-ii-usm-lens-kaplama", "L", "Canon", "EF 16-35mm f2.8L II USM", 1500, "lens-canon-ef-16-35mm-f2-8l-ii-usm"], ["canon-ef-17-35mm-f2-8l-usm-lens-kaplama", "L", "Canon", "EF 17-35mm f2.8L USM", 1500, "lens-canon-ef-17-35mm-f2-8l-usm"], ["canon-ef-20-35mm-f3-5-4-5-usm-lens-kaplama", "L", "Canon", "EF 20-35mm f3.5-4.5 USM", 1500, "lens-canon-ef-20-35mm-f3-5-4-5-usm"], ["canon-ef-24-105mm-f4l-is-usm-lens-kaplama", "L", "Canon", "EF 24-105mm f4L IS USM", 1500, "lens-canon-ef-24-105mm-f4l-is-usm"], ["canon-ef-24-70mm-f2-8l-usm-lens-kaplama", "L", "Canon", "EF 24-70mm f2.8L USM", 1500, "lens-canon-ef-24-70mm-f2-8l-usm"], ["canon-ef-28-200mm-f3-5-5-6-usm-lens-kaplama", "L", "Canon", "EF 28-200mm f3.5-5.6 USM", 1500, "lens-canon-ef-28-200mm-f3-5-5-6-usm"], ["canon-ef-35mm-f2-lens-kaplama", "L", "Canon", "EF 35mm f2", 1250, "lens-canon-ef-35mm-f2"], ["canon-ef-50mm-f1-8-ii-lens-kaplama", "L", "Canon", "EF 50mm f1.8 II", 1250, "lens-canon-ef-50mm-f1-8-ii"], ["canon-ef-70-200mm-f2-8l-usm-lens-kaplama", "L", "Canon", "EF 70-200mm f2.8L USM", 2000, "lens-canon-ef-70-200mm-f2-8l-usm"], ["canon-ef-m-55-200mm-f4-5-6-3-is-stm-lens-kaplama", "L", "Canon", "EF-M 55-200mm f4.5-6.3 IS STM", 1500, "lens-canon-ef-m-55-200mm-f4-5-6-3-is-stm"], ["canon-ef-s-17-55mm-f2-8-is-usm-lens-kaplama", "L", "Canon", "EF-S 17-55mm f2.8 IS USM", 1500, "lens-canon-ef-s-17-55mm-f2-8-is-usm"], ["canon-ef-s-17-85mm-f4-5-6-is-usm-lens-kaplama", "L", "Canon", "EF-S 17-85mm f4-5.6 IS USM", 1500, "lens-canon-ef-s-17-85mm-f4-5-6-is-usm"], ["canon-ef-s-18-135mm-f3-5-5-6-is-usm-lens-kaplama", "L", "Canon", "EF-S 18-135mm f3.5-5.6 IS USM", 1500, "lens-canon-ef-s-18-135mm-f3-5-5-6-is-usm"], ["canon-ef-s-18-200mm-f3-5-5-6-is-lens-kaplama", "L", "Canon", "EF-S 18-200mm f3.5-5.6 IS", 1500, "lens-canon-ef-s-18-200mm-f3-5-5-6-is"], ["canon-mount-adapter-ef-eos-m-kaplama", "L", "Canon", "Mount Adapter EF-EOS M", 1250, "lens-canon-mount-adapter-ef-eos-m"], ["canon-rf-s-18-45mm-f4-5-6-3-is-stm-lens-kaplama", "L", "Canon", "RF-S 18-45mm f4.5-6.3 IS STM", 1250, "lens-canon-rf-s-18-45mm-f4-5-6-3-is-stm"], ["fujifilm-xc-16-50mm-f3-5-5-6-ois-ii-lens-kaplama", "L", "Fujifilm", "XC 16-50mm f3.5-5.6 OIS II", 1250, "lens-fujifilm-xc-16-50mm-f3-5-5-6-ois-ii"], ["fujifilm-xf-16-55mm-f2-8-r-lm-wr-lens-kaplama", "L", "Fujifilm", "XF 16-55mm f2.8 R LM WR", 1500, "lens-fujifilm-xf-16-55mm-f2-8-r-lm-wr"], ["fujifilm-xf-16-80mm-f4-r-ois-wr-lens-kaplama", "L", "Fujifilm", "XF 16-80mm f4 R OIS WR", 1500, "lens-fujifilm-xf-16-80mm-f4-r-ois-wr"], ["fujifilm-xf-23mm-f1-4-r-lens-kaplama", "L", "Fujifilm", "XF 23mm f1.4 R", 1250, "lens-fujifilm-xf-23mm-f1-4-r"], ["leica-summicron-m-90mm-f2-lens-kaplama", "L", "Leica", "Summicron M 90mm f2", 1500, "lens-leica-summicron-m-90mm-f2"], ["nikon-af-24-85mm-f2-8-4d-if-lens-kaplama", "L", "Nikon", "AF 24-85mm f2.8-4D IF", 1500, "lens-nikon-af-24-85mm-f2-8-4d-if"], ["nikon-af-85mm-f1-8d-lens-kaplama", "L", "Nikon", "AF 85mm f1.8D", 1500, "lens-nikon-af-85mm-f1-8d"], ["nikon-af-micro-105mm-f2-8d-lens-kaplama", "L", "Nikon", "AF Micro 105mm f2.8D", 1500, "lens-nikon-af-micro-105mm-f2-8d"], ["nikon-af-s-17-35mm-f2-8d-if-ed-lens-kaplama", "L", "Nikon", "AF-S 17-35mm f2.8D IF-ED", 1500, "lens-nikon-af-s-17-35mm-f2-8d-if-ed"], ["nikon-af-s-28-70mm-f2-8d-if-ed-lens-kaplama", "L", "Nikon", "AF-S 28-70mm f2.8D IF-ED", 1500, "lens-nikon-af-s-28-70mm-f2-8d-if-ed"], ["nikon-af-s-70-200mm-f2-8g-ed-vr-lens-kaplama", "L", "Nikon", "AF-S 70-200mm f2.8G ED VR", 2000, "lens-nikon-af-s-70-200mm-f2-8g-ed-vr"], ["olympus-m-zuiko-8mm-f1-8-fisheye-pro-lens-kaplama", "L", "Olympus", "M.Zuiko 8mm f1.8 Fisheye Pro", 1250, "lens-olympus-m-zuiko-8mm-f1-8-fisheye-pro"], ["samyang-12mm-f2-8-ed-as-ncs-fisheye-lens-kaplama", "L", "Samyang", "12mm f2.8 ED AS NCS Fisheye", 1250, "lens-samyang-12mm-f2-8-ed-as-ncs-fisheye"], ["sigma-150-600mm-f5-6-3-dg-os-hsm-contemporary-lens-kaplama", "L", "Sigma", "150-600mm f5-6.3 DG OS HSM Contemporary", 2500, "lens-sigma-150-600mm-f5-6-3-dg-os-hsm-contemporary"], ["sony-e-18-200mm-f3-5-6-3-oss-le-lens-kaplama", "L", "Sony", "E 18-200mm f3.5-6.3 OSS LE", 1500, "lens-sony-e-18-200mm-f3-5-6-3-oss-le"], ["sony-planar-t-85mm-f1-4-za-lens-kaplama", "L", "Sony", "Planar T* 85mm f1.4 ZA", 1500, "lens-sony-planar-t-85mm-f1-4-za"], ["sony-planar-t-fe-50mm-f1-4-za-lens-kaplama", "L", "Sony", "Planar T* FE 50mm f1.4 ZA", 1500, "lens-sony-planar-t-fe-50mm-f1-4-za"], ["tamron-35mm-f2-8-di-iii-osd-m1-2-lens-kaplama", "L", "Tamron", "35mm f2.8 Di III OSD M1:2", 1250, "lens-tamron-35mm-f2-8-di-iii-osd-m1-2"], ["tamron-sp-70-200mm-f2-8-di-vc-usd-g2-lens-kaplama", "L", "Tamron", "SP 70-200mm f2.8 Di VC USD G2", 2000, "lens-tamron-sp-70-200mm-f2-8-di-vc-usd-g2"], ["viltrox-af-85mm-f1-8-ii-xf-lens-kaplama", "L", "Viltrox", "AF 85mm f1.8 II XF", 1500, "lens-viltrox-af-85mm-f1-8-ii-xf"], ["zeiss-otus-85mm-f1-4-lens-kaplama", "L", "Zeiss", "Otus 85mm f1.4", 1500, "lens-zeiss-otus-85mm-f1-4"], ["fujifilm-xc-50-230mm-f4-5-6-7-ois-lens-kaplama", "L", "Fujifilm", "XC 50-230mm f4.5-6.7 OIS", 1500, "lens-fujifilm-xc-50-230mm-f4-5-6-7-ois"], ["nikon-af-28-70mm-f3-5-4-5d-lens-kaplama", "L", "Nikon", "AF 28-70mm f3.5-4.5D", 1500, "lens-nikon-af-28-70mm-f3-5-4-5d"], ["nikon-af-s-70-200mm-f4g-ed-vr-lens-kaplama", "L", "Nikon", "AF-S 70-200mm f4G ED VR", 1750, "lens-nikon-af-s-70-200mm-f4g-ed-vr"], ["tamron-70-180mm-f2-8-di-iii-vxd-lens-kaplama", "L", "Tamron", "70-180mm f2.8 Di III VXD", 2000, "lens-tamron-70-180mm-f2-8-di-iii-vxd"], ["tamron-sp-24-70mm-f2-8-di-vc-usd-g1-lens-kaplama", "L", "Tamron", "SP 24-70mm f2.8 Di VC USD (G1)", 1500, "lens-tamron-sp-24-70mm-f2-8-di-vc-usd-g1"], ["zeiss-touit-32mm-f1-8-lens-kaplama", "L", "Zeiss", "Touit 32mm f1.8", 1250, "lens-zeiss-touit-32mm-f1-8"], ["fujifilm-x-e2s-kaplama", "K", "Fujifilm", "X-E2S", 2000, "kamera-fujifilm-x-e2"], ["nikon-d4-kaplama", "K", "Nikon", "D4", 2500, "kamera-nikon-d4s"], ["fujifilm-x-h2-kaplama", "K", "Fujifilm", "X-H2", 2000, "kamera-fujifilm-x-h2s"], ["sony-alpha-a7cr-kaplama", "K", "Sony", "Alpha A7CR", 2000, "kamera-sony-a7c-mark-ii"], ["dji-phantom-3-pro-kaplama", "D", "DJI", "Phantom 3 Pro", 3500, "drone-dji-phantom-3"], ["dji-mavic-3-kaplama", "D", "DJI", "Mavic 3", 2500, "drone-dji-mavic-3-classic"], ["dji-osmo-pocket-4p-kaplama", "A", "DJI", "Osmo Pocket 4P", 1000, "aksiyon-kamera-dji-osmo-pocket-4p"], ["fujifilm-x-s20-kaplama", "K", "Fujifilm", "X-S20", 2000, "kamera-fujifilm-x-s20"], ["canon-eos-1200d-rebel-t5-kaplama", "K", "Canon", "EOS 1200D (Rebel T5)", 1750, "kamera-canon-eos-1100d"], ["canon-eos-4000d-rebel-t100-kaplama", "K", "Canon", "EOS 4000D (Rebel T100)", 1750, "kamera-canon-eos-rebel-t6-1300d"], ["nikon-d3200-kaplama", "K", "Nikon", "D3200", 1750, "kamera-nikon-d3300"], ["nikon-d5100-kaplama", "K", "Nikon", "D5100", 1750, "kamera-nikon-d5200"], ["fujifilm-x-a20-kaplama", "K", "Fujifilm", "X-A20", 1750, "kamera-fujifilm-x-a10"], ["fujifilm-x-pro2-kaplama", "K", "Fujifilm", "X-Pro2", 2000, "kamera-fujifilm-x-pro-1"], ["canon-eos-1ds-mark-iii-kaplama", "K", "Canon", "EOS-1Ds Mark III", 2500, "kamera-canon-eos-1d-mark-iv"], ["blackmagic-pocket-cinema-camera-6k-g2-6k-pro-kaplama", "K", "Blackmagic", "Pocket Cinema Camera 6K G2 / 6K Pro", 2000, "kamera-blackmagic-design-pocket-cinema-camera-6k"], ["dji-air-3-kaplama", "D", "DJI", "Air 3", 2500, "drone-dji-air-3s"], ["dji-mavic-air-2-kaplama", "D", "DJI", "Mavic Air 2", 2500, "drone-dji-air-2s"], ["dji-avata-kaplama", "D", "DJI", "Avata", 2000, "drone-dji-avata"], ["dji-phantom-4-4-pro-kaplama", "D", "DJI", "Phantom 4 / 4 Pro", 3500, "drone-dji-phantom-4"], ["dji-goggles-integra-kaplama", "D", "DJI", "Goggles Integra", 1500, "drone-dji-goggles-integra"], ["dji-goggles-n3-kaplama", "D", "DJI", "Goggles N3", 1500, "drone-dji-goggles-n3"], ["dji-rs-4-pro-kaplama", "G", "DJI", "RS 4 Pro", 3000, "gimbal-dji-rs-4"], ["dji-rs-3-kaplama", "G", "DJI", "RS 3", 3000, "gimbal-dji-rs-3-pro"], ["dji-om-4-se-kaplama", "G", "DJI", "OM 4 SE", 1500, "gimbal-dji-osmo-mobile-se"], ["zhiyun-weebill-lab-kaplama", "G", "Zhiyun", "Weebill Lab", 3000, "gimbal-zhiyun-weebill"], ["dji-osmo-action-6-kaplama", "A", "DJI", "Osmo Action 6", 1000, "aksiyon-kamera-dji-osmo-action-6"], ["canon-ef-24-70mm-f4l-is-usm-lens-kaplama", "L", "Canon", "EF 24-70mm f4L IS USM", 1500, "lens-canon-ef-24-70mm-f4l-is-usm"], ["canon-ef-28-135mm-f3-5-5-6-is-usm-lens-kaplama", "L", "Canon", "EF 28-135mm f3.5-5.6 IS USM", 1500, "lens-canon-ef-28-135mm-f3-5-5-6-is-usm"], ["canon-ef-50mm-f1-4-usm-lens-kaplama", "L", "Canon", "EF 50mm f1.4 USM", 1250, "lens-canon-ef-50mm-f1-4-usm"], ["nikon-af-35mm-f2d-lens-kaplama", "L", "Nikon", "AF 35mm f2D", 1250, "lens-nikon-af-35mm-f2d"], ["nikon-af-85mm-f1-4d-if-lens-kaplama", "L", "Nikon", "AF 85mm f1.4D IF", 1500, "lens-nikon-af-85mm-f1-4d-if"], ["nikon-af-s-dx-18-55mm-f3-5-5-6g-ii-lens-kaplama", "L", "Nikon", "AF-S DX 18-55mm f3.5-5.6G II", 1250, "lens-nikon-af-s-dx-18-55mm-f3-5-5-6g-ii"], ["nikon-nikkor-z-dx-16-50mm-f3-5-6-3-vr-lens-kaplama", "L", "Nikon", "NIKKOR Z DX 16-50mm f3.5-6.3 VR", 1250, "lens-nikon-nikkor-z-dx-16-50mm-f3-5-6-3-vr"], ["samyang-af-35mm-f1-4-fe-ii-lens-kaplama", "L", "Samyang", "AF 35mm f1.4 FE II", 1500, "lens-samyang-af-35mm-f1-4-fe-ii"], ["sony-e-18-55mm-f3-5-5-6-oss-lens-kaplama", "L", "Sony", "E 18-55mm f3.5-5.6 OSS", 1250, "lens-sony-e-18-55mm-f3-5-5-6-oss"], ["sony-e-pz-16-50mm-f3-5-5-6-oss-lens-kaplama", "L", "Sony", "E PZ 16-50mm f3.5-5.6 OSS", 1250, "lens-sony-e-pz-16-50mm-f3-5-5-6-oss"], ["tamron-sp-af-17-50mm-f2-8-xr-di-ii-vc-lens-kaplama", "L", "Tamron", "SP AF 17-50mm f2.8 XR Di II VC", 1500, "lens-tamron-sp-af-17-50mm-f2-8-xr-di-ii-vc"], ["tokina-at-x-11-16mm-f2-8-pro-dx-lens-kaplama", "L", "Tokina", "AT-X 11-16mm f2.8 Pro DX", 1500, "lens-tokina-at-x-11-16mm-f2-8-pro-dx"], ["zeiss-batis-25mm-f2-lens-kaplama", "L", "Zeiss", "Batis 25mm f2", 1250, "lens-zeiss-batis-25mm-f2"], ["fotga-md-nex-mount-adapter-kaplama", "L", "Fotga", "MD-NEX Mount Adapter", 1250, "lens-fotga-md-nex-mount-adapter"], ["metabones-canon-ef-sony-e-smart-adapter-kaplama", "L", "Metabones", "Canon EF - Sony E Smart Adapter", 1250, "lens-metabones-canon-ef-sony-e-smart-adapter"], ["nikon-af-18-35mm-f3-5-4-5d-if-ed-lens-kaplama", "L", "Nikon", "AF 18-35mm f3.5-4.5D IF-ED", 1500, "lens-nikon-af-18-35mm-f3-5-4-5d-if-ed"], ["nikon-af-s-300mm-f2-8g-ed-vr-lens-kaplama", "L", "Nikon", "AF-S 300mm f2.8G ED VR", 2500, "lens-nikon-af-s-300mm-f2-8g-ed-vr"], ["nikon-af-s-35mm-f1-8g-ed-lens-kaplama", "L", "Nikon", "AF-S 35mm f1.8G ED", 1250, "lens-nikon-af-s-35mm-f1-8g-ed"], ["nikon-af-s-58mm-f1-4g-lens-kaplama", "L", "Nikon", "AF-S 58mm f1.4G", 1500, "lens-nikon-af-s-58mm-f1-4g"], ["nikon-af-s-8-15mm-f3-5-4-5e-ed-fisheye-lens-kaplama", "L", "Nikon", "AF-S 8-15mm f3.5-4.5E ED Fisheye", 1500, "lens-nikon-af-s-8-15mm-f3-5-4-5e-ed-fisheye"], ["nikon-af-s-dx-35mm-f1-8g-lens-kaplama", "L", "Nikon", "AF-S DX 35mm f1.8G", 1250, "lens-nikon-af-s-dx-35mm-f1-8g"], ["viltrox-ef-r2-mount-adapter-kaplama", "L", "Viltrox", "EF-R2 Mount Adapter", 1250, "lens-viltrox-ef-r2-mount-adapter"], ["yongnuo-yn-50mm-f1-8-nikon-f-lens-kaplama", "L", "Yongnuo", "YN 50mm f1.8 (Nikon F)", 1250, "lens-yongnuo-yn-50mm-f1-8-nikon-f"], ["sony-fx6-kaplama", "K", "Sony", "FX6", 2500, "kamera-sony-fx6"], ["fujifilm-x-m5-kaplama", "K", "Fujifilm", "X-M5", 1750, "kamera-fujifilm-x-m5"], ["olympus-om-d-e-m1x-kaplama", "K", "Olympus", "OM-D E-M1X", 2000, "kamera-olympus-om-d-e-m1x"], ["nikon-f3-kaplama", "K", "Nikon", "F3", 1750, "kamera-nikon-f3"], ["leica-q2-kaplama", "K", "Leica", "Q2", 2000, "kamera-leica-q2"], ["zhiyun-smooth-x-kaplama", "G", "Zhiyun", "Smooth X", 1500, "gimbal-zhiyun-smooth-x"], ["zhiyun-smooth-4-kaplama", "G", "Zhiyun", "Smooth 4", 1500, "gimbal-zhiyun-smooth-4"], ["dji-osmo-mobile-8-kaplama", "G", "DJI", "Osmo Mobile 8", 1500, "gimbal-dji-osmo-mobile-8"], ["moza-aircross-2-kaplama", "G", "Moza", "AirCross 2", 3000, "gimbal-moza-aircross-2"], ["zhiyun-crane-2-kaplama", "G", "Zhiyun", "Crane 2", 3000, "gimbal-zhiyun-crane-2"], ["insta360-x3-kaplama", "A", "Insta360", "X3", 1000, "aksiyon-insta360-x3"], ["insta360-x4-kaplama", "A", "Insta360", "X4", 1000, "aksiyon-insta360-x4"], ["insta360-x5-kaplama", "A", "Insta360", "X5", 1000, "aksiyon-insta360-x5"], ["insta360-x6-kaplama", "A", "Insta360", "X6", 1000, "aksiyon-insta360-x6"], ["insta360-one-x2-kaplama", "A", "Insta360", "One X2", 1000, "aksiyon-insta360-one-x2"], ["insta360-x4-air-kaplama", "A", "Insta360", "X4 Air", 1000, "aksiyon-insta360-x4-air"], ["insta360-ace-pro-kaplama", "A", "Insta360", "Ace Pro", 1000, "aksiyon-insta360-ace-pro"], ["insta360-go-3-kaplama", "A", "Insta360", "GO 3", 1000, "aksiyon-insta360-go-3"], ["dji-osmo-360-kaplama", "A", "DJI", "Osmo 360", 1000, "aksiyon-dji-osmo-360"], ["dji-fpv-goggles-v2-kaplama", "D", "DJI", "FPV Goggles V2", 1500, "drone-dji-fpv-goggles-v2"], ["dji-rc-motion-3-kaplama", "D", "DJI", "RC Motion 3", 1250, "drone-dji-rc-motion-3"], ["dji-fpv-remote-controller-3-kaplama", "D", "DJI", "FPV Remote Controller 3", 1500, "drone-dji-fpv-remote-controller-3"], ["dji-rc-motion-2-kaplama", "D", "DJI", "RC Motion 2", 1250, "drone-dji-rc-motion-2"], ["gopro-hero-9-10-11-12-black-kaplama", "A", "GoPro", "Hero 9 / 10 / 11 / 12 Black", 1000, "aksiyon-gopro-hero-9-12-black"], ["dji-spark-kaplama", "D", "DJI", "Spark", 2000, "drone-dji-spark"], ["dji-inspire-1-kaplama", "D", "DJI", "Inspire 1", 3500, "drone-dji-inspire-1"], ["dji-ronin-s-kaplama", "G", "DJI", "Ronin-S", 3000, "gimbal-dji-ronin-s"], ["dji-tello-kaplama", "D", "DJI", "Tello", 1500, "drone-dji-tello"], ["dji-osmo-nano-kaplama", "A", "DJI", "Osmo Nano", 1000, "aksiyon-dji-osmo-nano"], ["dji-lito-x1-kaplama", "D", "DJI", "Lito X1", 2000, "drone-dji-lito-x1"], ["dji-flip-kaplama", "D", "DJI", "Flip", 2000, "drone-dji-flip"], ["nikon-z-180-600mm-f5-6-6-3-vr-lens-kaplama", "L", "Nikon", "Z 180-600mm F5.6-6.3 VR", 2500, "lens-nikon-nikkor-z-180-600mm-f5-6-6-3-vr"], ["sony-fe-400-800mm-f6-3-8-g-oss-lens-kaplama", "L", "Sony", "FE 400-800mm F6.3-8 G OSS", 2500, "lens-sony-fe-400-800mm-f6-3-8-g-oss"], ["fujifilm-xf-70-300mm-f4-5-6-r-lm-ois-wr-lens-kaplama", "L", "Fujifilm", "XF 70-300mm F4-5.6 R LM OIS WR", 2000, "lens-fujifilm-xf-70-300mm-f4-5-6-r-lm-ois-wr"], ["canon-rf-200-800mm-f6-3-9-is-usm-lens-kaplama", "L", "Canon", "RF 200-800mm F6.3-9 IS USM", 2500, "lens-canon-rf-200-800mm-f6-3-9-is-usm"]];
  var CDN = 'https://cdn.jsdelivr.net/gh/BedirhanAkyz/betaguard-onizleme@bc40ff841f042972d4aaf028dec4e22172584049/img/';
  var WA = 'https://wa.me/905353211911';
  var TYPE = { K: 'Kamera', L: 'Lens', D: 'Drone', A: 'Aksiyon Kamera', G: 'Gimbal' };
  var DESEN = ['Line Black','Line White','Line Navy','Line Blue','Line Cyan','Line Red','Tactical Black','Tactical Grey','Tactical Green','Tactical Blue','Tactical Red','Carbon','Royal Black','Royal Navy','Royal Gold','Mono Black','Mono White','Mono Red','Mono Blue','Mono Green','Mono Yellow','Mono Orange','Mono Pink','Mono Brown','Topografik Black','Topografik White','Topografik Navy','Topografik Blue','Topografik Green','Topografik Red','Nexus White','Nexus Blue','Nexus Cyan','Nexus Red','Hexagonal Silver','Hexagonal Blue','Hexagonal Green','Hexagonal Red','Lego'];
  function slug(s){ return String(s).normalize('NFKD').replace(/[̀-ͯ]/g,'').replace(/ı/g,'i').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''); }
  var DSLUG = {}; DESEN.forEach(function(n){ DSLUG[slug(n)] = n; });
  /* alt kategoriler: ikas'ta gercek sayfasi olanlar duz slug (SEO icin ayri URL), olmayanlar kok#marka (ayni sayfada filtre) */
  var CATS = {
    K: { root: 'kamera', subs: [['Sony','sony-kamera'],['Canon','canon-kamera'],['Nikon','nikon-kamera'],['Fujifilm','fujifilm-kamera'],['Panasonic','panasonic-kamera']] },
    L: { root: 'lens', subs: [['Sony','sony-lens'],['Canon','canon-lens'],['Nikon','nikon-lens'],['Fujifilm','fujifilm-lens'],['Sigma','sigma-lens']] },
    D: { root: 'drone', subs: [['DJI','dji-drone']] },
    A: { root: 'aksiyon-kamera', subs: [['DJI Osmo','dji-osmo'],['GoPro','aksiyon-kamera#gopro'],['Insta360','aksiyon-kamera#insta360']] },
    G: { root: 'gimbal', subs: [['DJI','gimbal#dji'],['Zhiyun','gimbal#zhiyun']] }
  };
  var TURCAT = { 'Kamera': '/kamera', 'Lens': '/lens', 'Drone': '/drone', 'Aksiyon Kamera': '/aksiyon-kamera', 'Gimbal': '/gimbal' };
  var BYSLUG = {}, BYKEY = {};
  D.forEach(function(d){ d = { s: d[0], t: d[1], b: d[2], m: d[3], p: d[4], f: d[5] }; BYSLUG[d.s] = d; BYKEY[(d.b + '|' + d.m).toLowerCase()] = d; d.key = searchKey(d); });
  var ALL = Object.keys(BYSLUG).map(function(k){ return BYSLUG[k]; });

  function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(n){ return Number(n).toLocaleString('tr-TR') + ' ₺'; }
  /* sonradan eklenen cihazlar: gorseller yeni commit'te, GitHub raw'dan */
  var XB = { 'drone-dji-flip': 'https://raw.githubusercontent.com/BedirhanAkyz/betaguard-onizleme/ab4a71d5c7c9b1786f5107a2dcc3abda98e0dd0e/img/' };
  /* v57: cihaz gorselleri kucuk agacli commit'lerde (araclar/gorsel_parca.py, "gorsel-parca" dali). Buyuk agacli commit'te
     jsDelivr her 6 istekten birine "Package size exceeded" (403) donuyordu; kucuk agacta donmuyor, 40 haneli SHA ile yanit kalici.
     GP = parca commit'leri, GI = her cihazin parca harfi (devices.json sirasiyla). Parcasi olmayan klasor eski tabana duser. */
  var GP = ["087e467dbaa2c2b1edd7364d1d69f46b24282c24", "dc92fb772f8c0c02e1084446749c8a95deae5721", "b1a165e3912640e76626935fd50daa13bef005ef", "2113b76ddcf7076602ad2d78f8b1d6de5beb4195", "8b431b4669b6ea7ad1da93979441d1c1018a8d0d", "6a6171c332b893bc48074fe0d30ad96943d3d34c", "e8bc075b58e151d095cef3c35ca0b14f1de68454", "65782458c9a9ef39313b7bfb760d5265fbdff191", "9b4dc877361fd66b0ef8933fbd3bc20f6f6692f1", "6377a2f9085032d44875f9e93042440e733afcd4", "59f353e0c023962511535c12ffbd92daa15b1a82", "24bbe7ef9ac15dcf0f837c65d42d46912f291a8f", "f06c6556f35b5adbec54f4d76e5b36bf16638bc3", "63212d679eb7504e91a1262ecda5d9f90f766fc2", "f241a87dad6dce110b607e86628b0cc050487bfa", "f8c76c9ccb554ef4858fa978beb17f964a172cc0", "5e511346c846f6a02cd360796ec5ffa0398f0555", "79a1f6f37d828fef016f94d7e158f801de603070", "582a5bced59a170b5f64b88de70d543a1387d565", "bd16a4efb9c219ad5dc75cdeb2ee081c3b2046fa", "1951b6fc94f2d5475bf661c47b99af34e15701dd", "fb3a58163a50b80875cf34baba39de5ce7c14e4e", "de5ba5facea9fd7829d3064123fb6fe71937f6c4", "c8b76be864ee1591025d32a1d85ca3ac259d6159", "8063d3554387418fa760c948cf3185240237ef7d", "2964d11dedd88a1a650b89036e82d664c10bcf9a", "cabc52ad48e8f1c06e50de0f7536118b32c74b5f", "38a7554caf391cd1ce3d25588e1dc3357fbcff5a", "7052fb2467d612ced81a0fad00993fa238447c1d", "88e18f05f9e3d157e6fa14e9dd8eb3f39eb1906e", "6428852ee81b1f63097d350f470273e759a5c4cd", "803b5b56511de980f8c1804076616c6bcb846e08", "77aee4b3e2685b3dbe24631c4e7c8205e9ec12dd", "87b982f988719c98d61809b67092704c187cddcc", "2632516b019b140959b9440f2432579ab1d9f224", "faddbe83c8246ecf54e12af4bcad678b267ba8d1", "72a8d7f57da30d0e96b9a79056e8ccf1f79ffca0", "077eb44c2976ad38b1ceef83b3d886ef57b11e72", "8bcf477542e092491fd0d7174bab8567e6c0c51b", "b504625fb341ca7a1d589139b5b7f6394c54a044", "e374d7a283609a62034a7691d12864a21a9456cc", "30c354e2d72f6f1874752c07c6e258fcf662cf6e", "0ec614c187ed29999eb5f535b83a021ed6857093"], GI = '455666677777777777788lllllllllmm12222F00mmmmmm8888999999999annnnabbbcssssssstsssstttttttttGtccccccccddddddddezzeeeeeeefffffffffggggzzzAAAAAAAAABBBBBBBBBBBCBCCCCCCCCgggggggheeeeefffffgggg4447455555566666665656555544474446746aaaaabbbbbbbbbbcccccaG888999998deeddddeffgaaa88888899ae3gg912222112000010000opzzzzhhhhhiiiijjjjjkkkkkkllllmmmmmnnnnnnnooooooooooopppppqqqqqqqqqrrrrrssssttuuuuuuuuuuvzzAAAABBBCCCDDDDDDDDDEEEEFF212222233133333333333333vvvvvvvvvvwwwwwwwwwwwwwwwwwxxxxxxxxxxxxxxxxxxyxyyyyyyyyyyyyyyyyyyyzzvwwxzhhhhhhiiiiiijjjjjjjjkkkkkkllllllmmnnoooppppqqqqqqrrrrsttttuuuuuuvvvvvvzzGzABBCCCDDDDDDEEEEEEEEEEEEFFFFFFhhhhhiiiijjkkkkkkmnnnnopppqqrtuwACCDEFFnprDDF8a8e22FF47ab884311121133330iijpprsuAAEEFmopqrrrrFFg8dca33333000000000121203233021FFGG', GA = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ', GPOK = {};
  D.forEach(function(d, i){ var k = GI ? GA.indexOf(GI.charAt(i)) : -1; if (k >= 0 && GP[k]) { XB[d[5]] = 'https://cdn.jsdelivr.net/gh/BedirhanAkyz/betaguard-onizleme@' + GP[k] + '/img/'; GPOK[d[5]] = 1; } });
  window.__bgXB = XB;
  function base(f){ return XB[f] || CDN; }
  function img(d, desen){ return base(d.f) + d.f + '/' + (desen || 'line-black') + '.webp'; }
  /* kart kucuk gorseli: kapak desenleri icin 400px onizleme (img/<ds>/t/), yoksa tam boy */
  var THUMB = {}; ['royal-gold','tactical-blue','line-cyan','hexagonal-red','topografik-navy','nexus-cyan','carbon','royal-navy','tactical-green','line-red','hexagonal-blue','nexus-red','topografik-red','tactical-red','royal-black','hexagonal-green','line-black'].forEach(function(k){ THUMB[k] = 1; });
  /* v51: en cok satan iki desenin (Tactical Black, Tactical Grey) onizlemeleri ayri, kucuk agacli bir commit'te ("kapak-onizleme" dali,
     araclar/kapak_onizleme.py ile uretildi). Kucuk agac jsDelivr'in 50 MB paket sinirinin altinda kaldigi icin hemen ve sorunsuz sunulur. */
  var THUMB2 = { 'tactical-black': 1, 'tactical-grey': 1 }, TCDN = 'https://cdn.jsdelivr.net/gh/BedirhanAkyz/betaguard-onizleme@7fbfc2c9/img/';
  /* v57: parca commit'lerinde Tactical Black / Grey onizlemeleri de ayni klasorde (t/) */
  function timg(d, desen){ desen = desen || 'line-black'; return THUMB2[desen] ? (GPOK[d.f] ? XB[d.f] : TCDN) + d.f + '/t/' + desen + '.webp' : THUMB[desen] ? base(d.f) + d.f + '/t/' + desen + '.webp' : img(d, desen); }
  function tattr(d, desen){ return 'src="' + timg(d, desen) + '" width="400" height="400" onerror="this.onerror=null;this.src=\'' + img(d, desen) + '\'"'; }
  /* v51: tukenen desenler (BG_TUKENDI) kapak / vitrin olarak kullanilmaz; kapaklar satis verisine gore agirlikli.
     Kasim 2026 siparis + sepet verisi: Tactical Black, Royal Black, Royal Gold, Tactical Grey, Tactical Red one cikiyor. */
  var OUT = {};
  (function(){
    var l = window.BG_TUKENDI, now = Date.now();
    (Array.isArray(l) ? l : []).forEach(function(x){
      var nm = x, on = true;
      if (Array.isArray(x)) { nm = x[0]; var t = Date.parse(String(x[1] || '').replace(/(T\d\d:\d\d)$/, '$1:00+03:00')); on = isNaN(t) || now >= t; }
      if (on && nm) OUT[slug(nm)] = 1;
    });
  })();
  function isOut(s){ return !!OUT[s]; }
  var BEST = ['tactical-black','royal-gold','royal-black','tactical-grey','tactical-red'].filter(function(s){ return !OUT[s]; });
  var COVN = 0;
  var COVERS = ['royal-gold','tactical-black','line-cyan','royal-black','hexagonal-red','tactical-grey','topografik-navy','nexus-cyan','carbon','royal-navy','tactical-red','line-red','hexagonal-blue','nexus-red','tactical-green','topografik-red']
    .map(function(s){ return OUT[s] ? (BEST[(COVN++) % (BEST.length || 1)] || 'line-black') : s; });   /* tukenenin yerine en cok satanlar, sirayla */
  function cover(d){ return COVERS[ALL.indexOf(d) % COVERS.length]; }
  /* vitrin listesi (ana sahne cipleri, set olusturucu, karsilastirma, test onerisi): tukenen desenin yerine en cok satanlardan
     listede olmayan ve iki komsusuyla ayni seriden olmayan gelir; liste uzunlugu degismez */
  function fam(s){ return String(s || '').split('-')[0]; }
  function feat(list){
    var spare = BEST.concat(['tactical-green','royal-navy','nexus-red','line-black','topografik-red','hexagonal-blue','mono-yellow'], Object.keys(DSLUG)).filter(function(s, i, a){ return a.indexOf(s) === i && list.indexOf(s) < 0 && !OUT[s]; });
    var out = list.slice();
    for (var i = 0; i < out.length; i++) {
      if (!OUT[out[i]] || !spare.length) continue;
      var k = 0;
      for (var j = 0; j < spare.length; j++) if (fam(spare[j]) !== fam(out[i - 1]) && fam(spare[j]) !== fam(out[i + 1])) { k = j; break; }
      out[i] = spare.splice(k, 1)[0];
    }
    return out;
  }
  /* 12 vitrin deseni: ilk sirada marka rengi (Royal Gold), en cok satanlar agirlikli, kalan serilerden birer desen */
  var FEATURED = feat(['royal-gold','tactical-black','topografik-navy','royal-black','nexus-cyan','tactical-grey','hexagonal-red','line-cyan','mono-white','carbon','line-red','mono-orange']);
  /* arama paneli kapaklari: yarisi en cok satanlar, yarisi diger serilerden; her sayfa acilisinda diger seriler doner */
  /* diger seriler: once 400px onizlemesi olan renkler (panel hizli acilsin); Mono ve Lego'nun onizlemesi yok, tam boy gelir */
  var SERI = [['line-cyan','line-red','line-black'],['nexus-red','nexus-cyan'],['hexagonal-red','hexagonal-green','hexagonal-blue'],['topografik-navy','topografik-red'],['mono-white','mono-yellow','mono-orange'],['lego'],['carbon']];
  var SEED = Math.floor(Math.random() * 1000);
  function mix(n, seed){
    seed = seed == null ? SEED : seed;
    /* en cok satanlar sirasi: ilk kart bir Royal (Tactical Black kucuk gorselde duz siyah gorunuyor, ilk kartta sonuk kaliyor),
       ikinci sirada Tactical Black, sonra digerleri; iki Royal ve kalan Tactical'lar sayfa acilisina gore yer degistirir */
    var roy = BEST.filter(function(s){ return fam(s) === 'royal'; }), tac = BEST.filter(function(s){ return fam(s) !== 'royal'; }), b = [], i;
    if (seed % 2) { roy.reverse(); tac = tac.slice(0, 1).concat(tac.slice(1).reverse()); }
    while (roy.length || tac.length) { if (roy.length) b.push(roy.shift()); if (tac.length) b.push(tac.shift()); }
    var ser = SERI.map(function(a){ return a.filter(function(s){ return !OUT[s]; }); }).filter(function(a){ return a.length; });
    var out = [], bi = 0, oi = 0;
    for (i = 0; i < n; i++) {
      if ((i % 2 === 0 || !ser.length) && b.length) out.push(b[bi++ % b.length]);
      else if (ser.length) { var a = ser[(oi + seed) % ser.length]; out.push(a[(Math.floor(oi / ser.length) + (seed % 3 === 2 ? 1 : 0)) % a.length]); oi++; }
      else out.push('line-black');
    }
    return out;
  }
  function setCover(c, href){
    var dv = BYSLUG[href.split('?')[0].replace(/^\/|\/$/g, '')]; if (!dv) return href;
    var cv = cover(dv), url = img(dv, cv), nh = '/' + dv.s + '?desen=' + cv;
    [].forEach.call(c.querySelectorAll('a[href]'), function(a){ var h = a.getAttribute('href'); if (h && h.split('?')[0].replace(/\/$/, '') === '/' + dv.s && h !== nh) a.setAttribute('href', nh); });
    [].forEach.call(c.querySelectorAll('img'), function(im){
      if (im.closest('.bg26-cnt')) return;
      if (im.getAttribute('src') !== url) { im.removeAttribute('srcset'); im.removeAttribute('sizes'); im.setAttribute('src', url); im.style.objectFit = 'contain'; }
      var pc = im.parentElement; if (pc && pc.tagName === 'PICTURE') [].forEach.call(pc.querySelectorAll('source'), function(so){ so.remove(); });
    });
    return nh;
  }
  function cur(){ return BYSLUG[location.pathname.replace(/^\/|\/$/g, '')] || null; }
  function curDesen(){ var m = /[?&]desen=([a-z0-9-]+)/.exec(location.search); return m && DSLUG[m[1]] ? m[1] : 'line-black'; }
  /* not: roman() dosyanin basinda (cihaz listesi kurulurken) cagrilir; bu yuzden tablo fonksiyonun icinde, disaridaki bir var'a bagli degil */
  function roman(s){ var R = { ii: '2', iii: '3', iv: '4', v: '5', vi: '6', vii: '7' }; return s.replace(/\b(vii|vi|iv|v|iii|ii)\b/g, function(r){ return R[r]; }); }
  function searchKey(d){
    var n = (d.b + ' ' + d.m + ' ' + (d.t === 'L' ? 'lens objektif' : TYPE[d.t])).toLowerCase();
    var r = roman(n.replace(/\bmark\s*/g, ''));
    var c = r.replace(/[^a-z0-9]/g, '');
    var m = r.replace(/\s+(\d)\b/g, 'm$1').replace(/[^a-z0-9]/g, '');
    return n + ' ' + r + ' ' + c + ' ' + m;
  }
  /* v51 arama: kelime basi eslesmesi ("neo" artik "caNON EOs" icinde eslesmez), bitisik yazimlar ("x100vi", "a7cii", "rx100m7"),
     dolgu kelimeleri ("a7 iv kaplama", "sony lens skin") ve desen adiyla arama ("royal gold", "a7 iv tactical", "kirmizi"). */
  var STOPW = {}; 'kaplama kaplamasi kaplamalari kaplamalar skin skins sticker stiker wrap folyo icin fiyat fiyati fiyatlari betaguard model modeli'.split(' ').forEach(function(w){ STOPW[w] = 1; });
  function fold(s){ return String(s == null ? '' : s).normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/\u0131/g, 'i').toLowerCase(); }
  function words(s){ return s.split(/[^a-z0-9]+/).filter(Boolean); }
  function unmark(t){ return t.replace(/\bm(?:ar)?k\.?\s*(?=(?:\d|vii|vi|iv|v|iii|ii)\b)/g, ' ').replace(/\bmark\b/g, ' '); }
  function gsplit(t){ return t.replace(/(\d)(vii|vi|iv|v|iii|ii)\b/g, '$1 $2').replace(/\b([a-z]+\d+[a-z])(vii|vi|iv|v|iii|ii)\b/g, '$1 $2'); }
  function variant(ws){
    var str = '', a = {}, w0 = {};
    ws.forEach(function(w){ a[str.length] = 1; w0[str.length] = 1; var m = /^[a-z]+(?=\d)/.exec(w); if (m) a[str.length + m[0].length] = 1; str += w; });
    return { s: str, a: a, w: w0 };
  }
  function index(d){
    if (d.ix) return d.ix;
    var n = fold(d.b + ' ' + d.m + ' ' + (d.t === 'L' ? 'lens objektif' : TYPE[d.t])).replace(/(\d)[.,](\d)/g, '$1$2'), n1 = gsplit(n), r = roman(unmark(n1));
    var list = [words(n), words(n1), words(r), words(r).map(function(w){ return /^\d$/.test(w) ? 'm' + w : w; }), words(r.replace(/\b(oss|usm|stm)\b/g, ' '))], seen = {}, out = [];
    if (/\bosmo mobile\b/.test(r)) list.push(words(r.replace(/\bosmo mobile\b/, 'om')));   /* yaygin kisaltma: "om 8" */
    list.forEach(function(ws){ var k = ws.join(' '); if (!seen[k]) { seen[k] = 1; out.push(variant(ws)); } });
    return (d.ix = out);
  }
  function isNum(c){ return c >= '0' && c <= '9'; }
  /* 2: kelime basinda (ya da "a6700" -> "6700" gibi harften sonraki rakamda) baslayan eslesme; birden cok kelimeye yayiliyorsa
        ("zve10" = zv+e10, "70200" = 70+200mm) kelime sonunda ya da rakam/harf gecisinde bitmeli ("z8", "Z 85mm" ile eslesmesin).
     1: kelime icinde ama ayirt edici (3+ karakter, rakamli: "6700"); 0: yok */
  function lvl(d, t){
    var ix = index(d), best = 0;
    for (var i = 0; i < ix.length; i++) {
      var str = ix[i].s, p = str.indexOf(t);
      while (p >= 0) {
        if (ix[i].a[p]) {
          var e = p + t.length, cross = false;
          for (var k = p + 1; k < e; k++) if (ix[i].w[k]) { cross = true; break; }
          if (!cross || e >= str.length || ix[i].w[e] || isNum(str.charAt(e - 1)) !== isNum(str.charAt(e))) return 2;
        }
        if (t.length >= 3 && /\d/.test(t)) best = 1;
        p = str.indexOf(t, p + 1);
      }
    }
    return best;
  }
  function qtoks(q, split){
    var t = unmark(fold(q)).replace(/(\d)[.,](\d)/g, '$1$2');
    if (split) t = roman(gsplit(t));
    return words(t).filter(function(w){ return !STOPW[w]; });
  }
  function match(q, type, split){
    var toks = qtoks(q, split); if (!toks.length) return null;
    var strict = [], loose = [];
    ALL.forEach(function(d){
      if (type && d.t !== type) return;
      var mn = 2;
      for (var i = 0; i < toks.length && mn; i++) mn = Math.min(mn, lvl(d, toks[i]));
      if (mn === 2) strict.push(d); else if (mn === 1) loose.push(d);
    });
    return { strict: strict, loose: loose };
  }
  function find(q, type){
    var a = match(q, type, false), b = match(q, type, true);
    if (!a && !b) return ALL.filter(function(d){ return !type || d.t === type; });   /* bos ya da yalniz dolgu kelimesi: hepsi */
    var pick = [], got = {};
    function add(l){ l.forEach(function(d){ if (!got[d.s]) { got[d.s] = 1; pick.push(d); } }); }
    if (a) add(a.strict); if (b) add(b.strict);
    if (!pick.length) { if (a) add(a.loose); if (b) add(b.loose); }
    if (!pick.length) {   /* "hero12", "gopro12": harf-rakam sinirindan bolup bir kez daha dene */
      var q2 = String(q).replace(/([A-Za-z])(\d)/g, '$1 $2').replace(/(\d)([A-Za-z])/g, '$1 $2');
      if (q2 !== q) { var c = match(q2, type, true); if (c) { add(c.strict); if (!pick.length) add(c.loose); } q = pick.length ? q2 : q; }
    }
    /* populerlik: kamera / lens / gimbalde satis ve bilinirlik sirasi (rank); drone ve aksiyon kamerada once cikis yili (en yeni model ustte) */
    var rk = typeof rank !== 'function' ? function(){ return 0; } : function(d){ return (d.t === 'D' || d.t === 'A') && typeof yr === 'function' ? (yr(d) - 2000) * 10 + rank(d) / 10 : rank(d); };
    var rs = pick.map(function(d, i){ return [rel(d, q), rk(d), i, d]; }), top = -1e9;
    rs.forEach(function(x){ if (x[0] > top) top = x[0]; });
    if (top >= 600) rs = rs.filter(function(x){ return x[0] >= 0; });   /* net eslesme varsa zayif eslesmeleri gosterme */
    /* sira: once alaka kademesi (tam ad > tum kelimeler > ad basi > kelime basi); ayni kademede en iyi eslesmeyle ayni turdeki
       cihazlar once ("mini" -> once dronelar, sonra RS Mini gimballer; "24-70" -> lensler), sonra populerlik (en cok satanlar),
       en son ad yakinligi. Boylece "24-70" aramasinda kisa adli lens degil en cok satilan Sony GM II ilk siraya gelir. */
    function tier(v){ return v > 900 ? 4 : v > 700 ? 3 : v > 500 ? 2 : v > 200 ? 1 : 0; }
    var bestT = '', bestV = -1e9;
    rs.forEach(function(x){ if (x[0] > bestV) { bestV = x[0]; bestT = x[3].t; } });
    if (bestV === 900) bestT = '';   /* yalniz marka yazildi ("sony"): tur onceligi yok, dogrudan populerlik */
    rs.sort(function(x, y){ return tier(y[0]) - tier(x[0]) || (y[3].t === bestT ? 1 : 0) - (x[3].t === bestT ? 1 : 0) || y[1] - x[1] || y[0] - x[0] || x[2] - y[2]; });
    return rs.map(function(x){ return x[3]; });
  }
  function nrm(s){ return roman(gsplit(unmark(fold(s)).replace(/(\d)[.,](\d)/g, '$1$2'))).replace(/[^a-z0-9]+/g, ' ').trim(); }
  /* alaka: 1000 tam ad; 800 her kelime modelde tam bir kelime; 600 adin basi; 300 her kelime bir kelimenin basi; yoksa eksi */
  function rel(d, q){
    var r = rel1(nrm(d.m), d, q);
    if (/osmo mobile/i.test(d.m)) r = Math.max(r, rel1(nrm(d.m.replace(/osmo mobile/i, 'OM')), d, q) - 1);   /* "om 8" */
    return r;
  }
  function rel1(m, d, q){
    var b = nrm(d.b).replace(/ /g, '');
    var bq = nrm(q).split(' ').filter(function(w){ return w && !STOPW[w] && !/^(kamera|lens|objektif|drone|gimbal|aksiyon)$/.test(w); }).join(' ');
    bq = bq.replace(new RegExp('^' + b + '\\b\\s*'), '').trim();
    if (!bq) return 900;   /* yalniz marka / tur yazilmis: markanin kendi urunleri, populerlik sirasiyla */
    var mc = m.replace(/ /g, ''), qc = bq.replace(/ /g, '');
    /* ad basindaki seri on eki atlanir: kamerada "EOS / Alpha / Osmo", lenste odak uzakligindan onceki her sey ("FE", "RF", "NIKKOR Z", "AT-X") */
    var mw = d.t === 'L' ? m.replace(/^[a-z ]+(?=\d)/, '') : m.replace(/^(eos|alpha|lumix( dc| dmc)?|osmo|hero) /, ''), mwc = mw.replace(/ /g, '');
    if (mc === qc || mwc === qc) return 1000 - m.length;
    var ws = m.split(' '), qt = bq.split(' ');
    /* tum kelimeler modelde tam kelime ve arama modelin ilk kelimesiyle basliyor ("r5" -> "R5 Mark II"; ama "fx" -> "Tokina ... Pro FX" degil) */
    if ((qt[0] === ws[0] || qt[0] === mw.split(' ')[0]) && qt.every(function(t){ return t.length > 1 && ws.indexOf(t) >= 0; })) return 800 - m.length;
    if (mc.indexOf(qc) === 0 || mwc.indexOf(qc) === 0) return 600 - m.length;
    var all = qt.every(function(t){ return ws.some(function(w){ return w.indexOf(t) === 0 || w.replace(/^[a-z]+(?=\d)/, '').indexOf(t) === 0; }); });
    return (all ? 300 : -100) - m.length;
  }
  /* desen adiyla arama */
  var SERW = { royal: 'royal', tactical: 'tactical', taktik: 'tactical', kamuflaj: 'tactical', camo: 'tactical', line: 'line', mono: 'mono', topografik: 'topografik', topographic: 'topografik', nexus: 'nexus', hexagonal: 'hexagonal', altigen: 'hexagonal', lego: 'lego', carbon: 'carbon', karbon: 'carbon' };
  var COLW = { black: 'black', siyah: 'black', white: 'white', beyaz: 'white', navy: 'navy', lacivert: 'navy', blue: 'blue', mavi: 'blue', cyan: 'cyan', turkuaz: 'cyan', red: 'red', kirmizi: 'red', grey: 'grey', gray: 'grey', gri: 'grey', green: 'green', yesil: 'green', gold: 'gold', altin: 'gold', yellow: 'yellow', sari: 'yellow', orange: 'orange', turuncu: 'orange', pink: 'pink', pembe: 'pink', brown: 'brown', kahverengi: 'brown', silver: 'silver', gumus: 'silver' };
  function patSort(l){ return l.slice().sort(function(x, y){ return (OUT[x] ? 1 : 0) - (OUT[y] ? 1 : 0) || (BEST.indexOf(x) < 0 ? 9 : BEST.indexOf(x)) - (BEST.indexOf(y) < 0 ? 9 : BEST.indexOf(y)); }); }
  function patQ(q, colorOnly){
    var toks = words(fold(q)).filter(function(w){ return !STOPW[w]; }), ser = null, col = null, rest = [];
    toks.forEach(function(t){ if (!ser && SERW[t]) ser = SERW[t]; else if (!col && COLW[t]) col = COLW[t]; else rest.push(t); });
    var keys = Object.keys(DSLUG), pats;
    if (ser) {
      pats = keys.filter(function(k){ return k === ser || k.indexOf(ser + '-') === 0; });
      if (col && pats.indexOf(ser + '-' + col) >= 0) pats = [ser + '-' + col];
    } else if (colorOnly && col) pats = keys.filter(function(k){ return k.split('-')[1] === col; });
    else return null;
    return pats.length ? { pats: patSort(pats), rest: rest.join(' ') } : null;
  }
  /* -> { list: cihazlar, pats: desen araması ise desenler, blank: anlamli kelime yok } */
  /* drone altinda uc alt tur: drone / gozluk / kumanda (sayfa cipleri, menu satirlari ve arama ayni ayrimi kullanir) */
  var KINDS = { drone: ['Drone', 'Drone'], gozluk: ['Gözlük', 'Drone Gözlüğü'], kumanda: ['Kumanda', 'Drone Kumandası'] };
  function kindOf(d){ return d.t !== 'D' ? '' : /Goggles/.test(d.m) ? 'gozluk' : /^RC|Remote Controller/.test(d.m) ? 'kumanda' : 'drone'; }
  /* v84: drone / gimbal / aksiyon kamerada gorselli seri kartlari. [id, ad, baslik, test, kart cihazi] */
  var GRP = {
    D: [['mini', 'Mini ve Flip', 'DJI Mini ve Flip', function(d){ return kindOf(d) === 'drone' && /^(Mini|Mavic Mini|Flip|Lito)/.test(d.m); }, 'Mini 5 Pro', 'royal-gold'],
        ['air', 'Air', 'DJI Air', function(d){ return kindOf(d) === 'drone' && /^(Air|Mavic Air)/.test(d.m); }, 'Air 3S', 'tactical-green'],
        ['mavic', 'Mavic', 'DJI Mavic', function(d){ return kindOf(d) === 'drone' && /^Mavic (Pro|\d)/.test(d.m); }, 'Mavic 4 Pro', 'line-red'],
        ['fpv', 'Avata ve Neo', 'DJI Avata ve Neo', function(d){ return kindOf(d) === 'drone' && /^(Avata|Neo)/.test(d.m); }, 'Avata 2', 'tactical-blue'],
        ['diger', 'Phantom ve diğer', 'Phantom, Inspire, Spark ve Tello', function(d){ return kindOf(d) === 'drone' && /^(Phantom|Inspire|Spark|Tello)/.test(d.m); }, 'Phantom 4 / 4 Pro', 'royal-navy'],
        ['gozluk', 'Gözlük', 'Drone Gözlüğü', function(d){ return kindOf(d) === 'gozluk'; }, 'Goggles 3', 'nexus-red'],
        ['kumanda', 'Kumanda', 'Drone Kumandası', function(d){ return kindOf(d) === 'kumanda'; }, 'RC 2', 'topografik-white']],
    G: [['rs', 'DJI RS', 'DJI RS', function(d){ return d.b === 'DJI' && /^RS/.test(d.m); }, 'RS 5', 'line-white'],
        ['ronin', 'DJI Ronin', 'DJI Ronin', function(d){ return d.b === 'DJI' && /^Ronin/.test(d.m); }, 'Ronin-S', 'tactical-red'],
        ['zhiyun', 'Zhiyun', 'Zhiyun', function(d){ return d.b === 'Zhiyun' && !/^Smooth/.test(d.m); }, 'Weebill S', 'nexus-cyan'],
        ['moza-feiyu', 'Moza ve Feiyu', 'Moza ve Feiyu', function(d){ return d.b === 'Moza' || d.b === 'Feiyu'; }, 'AirCross 2', 'royal-gold'],
        ['telefon', 'Telefon gimbalı', 'Telefon Gimbalı', function(d){ return /^(Osmo Mobile|OM |Smooth)/.test(d.m); }, 'Osmo Mobile 8', 'line-blue']],
    A: [['action', 'Osmo Action', 'DJI Osmo Action', function(d){ return d.b === 'DJI' && /^Osmo Action/.test(d.m); }, 'Osmo Action 6', 'lego'],
        ['pocket', 'Osmo Pocket', 'DJI Osmo Pocket', function(d){ return d.b === 'DJI' && /^Osmo Pocket/.test(d.m); }, 'Osmo Pocket 3', 'royal-gold'],
        ['osmo-360', 'Osmo 360 ve Nano', 'DJI Osmo 360 ve Nano', function(d){ return d.b === 'DJI' && /^Osmo (360|Nano)/.test(d.m); }, 'Osmo 360', 'nexus-red'],
        ['gopro', 'GoPro', 'GoPro', function(d){ return d.b === 'GoPro'; }, 'Hero 9 / 10 / 11 / 12 Black', 'tactical-blue'],
        ['insta360', 'Insta360', 'Insta360', function(d){ return d.b === 'Insta360'; }, 'X5', 'line-cyan']]
  };
  function grpOf(t, id){ return (GRP[t] || []).filter(function(x){ return x[0] === id; })[0] || null; }
  function inKind(d, t, id){ if (!id) return true; var g = grpOf(t, id); return g ? g[3](d) : kindOf(d) === id; }
  function kindOk(t, id){ return !!(grpOf(t, id) || t === 'D' && KINDS[id]); }
  function grpTiles(k, root, total){
    var L = ALL.filter(function(d){ return d.t === k; });
    return '<a href="/' + root + '" class="bg50-all on" data-kind=""><span class="im"><b>' + total + '</b></span><span class="nm">Tümü</span><small>' + total + ' model</small></a>' +
      GRP[k].map(function(g){
        var l = L.filter(g[3]); if (!l.length) return '';
        var d = l.filter(function(x){ return x.m === g[4]; })[0] || l[0];
        return '<a href="/' + root + '#' + g[0] + '" data-kind="' + g[0] + '"><span class="im"><img decoding="async" ' + tattr(d, g[5]) + ' alt="' + esc(g[2]) + ' kaplama"></span><span class="nm">' + esc(g[1]) + '</span><small>' + l.length + ' model</small></a>';
      }).join('');
  }
  function tyOf(d){ var k = kindOf(d); return k ? KINDS[k][0] : TYPE[d.t]; }
  /* "gozluk", "avata gozlugu", "dji kumanda royal gold": Turkce tur adi yazilinca o turun modelleri */
  function kindQ(q, type){
    if (type && type !== 'D') return null;
    var k = '', rest = words(fold(q)).filter(function(w){ var m = /^(gozlu[kg]|goggle$)/.test(w) ? 'gozluk' : /^kumanda/.test(w) ? 'kumanda' : ''; if (m) k = k || m; return !m; });
    if (!k) return null;
    var all = ALL.filter(function(d){ return kindOf(d) === k; }).sort(function(a, b){ return yr(b) - yr(a); }), px = patQ(rest.join(' '), true), rs = px ? px.rest : rest.join(' ');
    var l = rs && qtoks(rs, false).length ? find(rs, 'D').filter(function(d){ return kindOf(d) === k; }) : [];
    return { list: l.length ? l : all, pats: px ? px.pats : null, rest: 'x' };
  }
  function search(q, type){
    var kq = kindQ(q, type); if (kq) return kq;
    if (!qtoks(q, false).length) return { list: [], pats: null, blank: true };
    var px = patQ(q, false);
    if (!px) { var l = find(q, type); if (l.length) return { list: l, pats: null }; px = patQ(q, true); }
    if (!px) return { list: [], pats: null };
    return { list: px.rest ? find(px.rest, type) : [], pats: px.pats, rest: px.rest };
  }
  window.__bgIsDev = function(){ return !!cur(); };
  window.__bgDevices = ALL;

  /* ---------- css ---------- */
  var css = [
    /* urun karti: sade, tek tip gorsel karo */
    '.bg26-card-img{background:#fff!important;border-radius:16px!important;aspect-ratio:1/1;object-fit:contain!important;width:100%!important;height:auto!important;padding:0;box-sizing:border-box}',
    '.bg26-cnt{display:flex;width:100%;align-items:center;gap:6px;margin:4px 0 2px;font:600 11.5px/1.2 Manrope,sans-serif;color:#A9A59D}',
    '.bg26-cnt i{width:12px;height:12px;border-radius:50%;background:conic-gradient(#C9A45C,#2B6CB0,#C53030,#2F855A,#E2E8F0,#C9A45C);display:inline-block}',
    '.bg26-btn{background:#1A1A1D!important;border:1px solid #3A383F!important;border-radius:999px!important;cursor:pointer}',
    '.bg26-btn *{color:#F2F0EB!important}',
    '.bg26-btn:hover{border-color:#C9A45C!important}',
    '.bg26-hide{display:none!important}',
    /* marka cipleri */
    '.bg26-chips{display:flex;flex-wrap:wrap;justify-content:flex-start;gap:8px;margin:4px 0 12px}',
    '.bg26-chips a{display:inline-flex;align-items:center;gap:6px;padding:9px 16px;border:1px solid #2F2E33;border-radius:999px;background:#151517;color:#E7E4DE;text-decoration:none;font:600 13.5px/1 Manrope,sans-serif;transition:border-color .15s}',
    '.bg26-chips a:hover{border-color:#C9A45C}',
    '.bg26-chips a.on{background:#C9A45C;border-color:#C9A45C;color:#141210}',
    '.bg26-chips a small{font-size:11.5px;opacity:.7}',
    'html .bg26-bar.bg50-bar{display:block!important;height:auto!important;background:none!important;border:0!important;border-radius:0!important;overflow:visible!important;margin:6px 0 14px!important;padding:0!important;min-width:0!important;max-width:100%!important;contain:inline-size}',
    '.bg50-h{margin:0 0 4px;font:500 13px/1.5 Manrope,sans-serif;color:#9C978E}html .bg50-h a{font:700 13px/1.5 Manrope,sans-serif!important;color:#E2C285!important;text-decoration:none}.bg50-h a:hover{text-decoration:underline}',
    '.bg26-chips.bg50{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);flex-wrap:nowrap;gap:12px;margin:0 0 14px}',
    'html .bg26-chips.bg50 a{display:flex;flex-direction:column;align-items:stretch;gap:0;padding:0 0 11px;border:1px solid #2A292E;border-radius:16px;background:#141416;color:#F2F0EB;overflow:hidden;text-align:center;transition:border-color .18s,transform .18s}',
    'html .bg26-chips.bg50 a:hover{border-color:#7A6740;transform:translateY(-2px)}',
    'html .bg26-chips.bg50 a:focus-visible{outline:2px solid #E2C285;outline-offset:2px}',
    'html .bg26-chips.bg50 a.on{border-color:#E2C285;background:#1B1912;box-shadow:0 0 0 1px #E2C285;color:#E2C285}',
    '.bg50 .im{display:flex;align-items:center;justify-content:center;aspect-ratio:1/1;background:#fff;overflow:hidden}',
    '.bg50 .im img{width:100%;height:100%;object-fit:contain;display:block;transform:scale(1.06);transition:transform .3s}.bg50 a:hover .im img{transform:scale(1.13)}',
    '.bg50 .bg50-all .im{background:linear-gradient(150deg,#2A2415,#141210)}.bg50 .bg50-all .im b{font:italic 900 40px/1 Archivo,Manrope,sans-serif;color:#E2C285}',
    '.bg50 .nm{display:flex;align-items:center;justify-content:center;min-height:36px;margin-top:9px;padding:0 8px;font:700 14px/1.25 Manrope,sans-serif;text-wrap:balance}',
    'html .bg26-chips.bg50 a small{font:500 12px/1.2 Manrope,sans-serif;color:#9C978E;opacity:1}',
    '@media (max-width:767px){.bg26-chips.bg50{grid-auto-columns:112px;gap:10px;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:none;margin:0 -14px 12px;padding:2px 14px 4px;scroll-snap-type:x proximity}.bg26-chips.bg50::-webkit-scrollbar{display:none}html .bg26-chips.bg50 a{scroll-snap-align:center;border-radius:14px}.bg50 .nm{font-size:13px;min-height:33px;margin-top:7px;padding:0 6px}.bg50 .bg50-all .im b{font-size:34px}}',
    '@media (prefers-reduced-motion:reduce){.bg26-chips.bg50 a,.bg50 .im img{transition:none}}',
    '.bg26-hint{display:flex;flex-wrap:wrap;justify-content:flex-start;align-items:center;gap:10px 18px;margin:0 0 18px;font:500 13px/1.5 Manrope,sans-serif;color:#A9A59D}',
    '.bg26-hint b{color:#E2C285;font-weight:700}',
    '.bg26-hint a{color:#E2C285}',
    '.bg26-catdesc{width:100%;flex-basis:100%;box-sizing:border-box;margin:36px 0 12px;padding:24px 0 0;border-top:1px solid #2F2E33;align-self:stretch;font:400 14.5px/1.65 Manrope,sans-serif;color:#A9A59D}',
    '.bg26-catdesc .bg26-cd-body{max-width:760px}',
    '.bg26-catdesc h2{font:700 17px/1.3 Manrope,sans-serif;color:#E7E4DE;margin:0 0 10px}',
    '.bg26-catdesc p{margin:0 0 10px}.bg26-catdesc strong{color:#E7E4DE}.bg26-catdesc ul{margin:0 0 10px 18px;padding:0}.bg26-catdesc a{color:#E2C285}',
    /* setini tamamla */
    '.bg26-set{max-width:1192px;margin:40px auto 10px;padding:0 24px;box-sizing:border-box}',
    '.bg26-set-h{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:10px 24px;margin-bottom:16px}',
    '.bg26-set h2{margin:0;font:italic 800 30px/1.1 Archivo,sans-serif!important;color:#F2F0EB}',
    '.bg26-set p{margin:6px 0 0;font:400 14px/1.55 Manrope,sans-serif;color:#A9A59D}',
    '.bg26-off{display:inline-flex;gap:8px;align-items:center;padding:8px 14px;border:1px solid #3A3426;border-radius:999px;background:#1B1912;color:#E2C285;font:700 12.5px/1.3 Manrope,sans-serif}',
    '.bg26-row{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(200px,1fr);gap:14px;overflow-x:auto;padding-bottom:8px;scroll-snap-type:x mandatory}',
    '.bg26-row::-webkit-scrollbar{height:6px}.bg26-row::-webkit-scrollbar-thumb{background:#2F2E33;border-radius:9px}',
    '.bg26-it{scroll-snap-align:start;display:flex;flex-direction:column;border:1px solid #232227;border-radius:16px;background:#141416;overflow:hidden;text-decoration:none;color:#F2F0EB;transition:border-color .15s,transform .15s}',
    '.bg26-it:hover{border-color:#C9A45C;transform:translateY(-2px)}',
    '.bg26-it .im{position:relative;background:#fff;aspect-ratio:1/1;overflow:hidden}',
    '.bg26-it .im img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;padding:0;box-sizing:border-box}',
    '.bg26-it .tx{padding:12px 14px 14px;display:flex;flex-direction:column;gap:4px}',
    '.bg26-it .ty{font:700 10.5px/1 Manrope,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#C9A45C}',
    '.bg26-it .nm{font:700 14px/1.35 Manrope,sans-serif}',
    '.bg26-it .pr{font:600 13px/1.3 Manrope,sans-serif;color:#B9B5AD}',
    '.bg26-it .go{margin-top:6px;font:700 12.5px/1 Manrope,sans-serif;color:#E2C285}',
    '@media (max-width:640px){.bg26-set{padding:0 16px}.bg26-set h2{font-size:24px!important}.bg26-row{grid-auto-columns:72%}}',
    /* uyumluluk satiri */
    '.bg26-fit{display:inline-flex;align-items:center;gap:8px;margin:10px 0 2px;padding:7px 12px;border-radius:10px;background:#122017;border:1px solid #1F3A28;color:#9AE6B4;font:600 12.5px/1.35 Manrope,sans-serif}',
    '.bg26-fit svg{flex:none}',
    /* cihaz secici pencere */
    '.bg26-ov{position:fixed;inset:0;z-index:2147483000;background:rgba(8,8,9,.72);backdrop-filter:blur(4px);display:flex;align-items:flex-start;justify-content:center;padding:6vh 16px 16px;box-sizing:border-box}',
    '.bg26-md{width:100%;max-width:760px;max-height:86vh;display:flex;flex-direction:column;background:#121214;border:1px solid #2A292E;border-radius:20px;box-shadow:0 30px 80px rgba(0,0,0,.55);overflow:hidden;color:#F2F0EB;font-family:Manrope,sans-serif}',
    '.bg26-md-h{padding:20px 22px 14px;border-bottom:1px solid #222126}',
    '.bg26-md-t{display:flex;align-items:center;justify-content:space-between;gap:12px}',
    '.bg26-md-t h3{margin:0;font:italic 800 24px/1.1 Archivo,sans-serif!important}',
    '.bg26-x{width:36px;height:36px;border-radius:50%;border:1px solid #2F2E33;background:#18181A;color:#E7E4DE;font-size:20px;line-height:1;cursor:pointer}',
    '.bg26-ds{display:inline-flex;align-items:center;gap:8px;margin:8px 0 12px;font:600 13px/1.3 Manrope,sans-serif;color:#B9B5AD}',
    '.bg26-ds b{color:#E2C285}',
    '.bg26-in{width:100%;box-sizing:border-box;padding:13px 16px;border-radius:12px;border:1px solid #3A383F;background:#18181A;color:#F2F0EB;font:500 15px Manrope,sans-serif;outline:none}',
    '.bg26-in:focus{border-color:#C9A45C}',
    '.bg26-tabs{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}',
    '.bg26-tabs button{padding:7px 13px;border-radius:999px;border:1px solid #2F2E33;background:#151517;color:#D6D2CA;font:600 12.5px Manrope,sans-serif;cursor:pointer}',
    '.bg26-tabs button.on{background:#C9A45C;border-color:#C9A45C;color:#141210}',
    '.bg26-list{overflow-y:auto;padding:10px 12px 6px}',
    '.bg26-li{display:grid;grid-template-columns:64px 1fr auto;align-items:center;gap:12px;padding:8px 10px;border-radius:12px;text-decoration:none;color:#F2F0EB}',
    '.bg26-li:hover,.bg26-li:focus{background:#1C1C1F;outline:none}',
    '.bg26-li .th{width:64px;height:48px;border-radius:8px;background:#F4F3F0;display:flex;align-items:center;justify-content:center;overflow:hidden}',
    '.bg26-li .th img{width:100%;height:100%;object-fit:contain}',
    '.bg26-li .n{font:700 14px/1.3 Manrope,sans-serif}.bg26-li .n small{display:block;font:500 12px/1.3 Manrope,sans-serif;color:#8E8A83}',
    '.bg26-li .p{font:700 13px Manrope,sans-serif;color:#E2C285;white-space:nowrap}',
    '.bg26-grp{padding:12px 10px 4px;font:700 11px/1 Manrope,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#8E8A83}',
    '.bg26-empty{padding:22px 12px;font:500 14px/1.6 Manrope,sans-serif;color:#B9B5AD}',
    '.bg26-md-f{padding:12px 22px 16px;border-top:1px solid #222126;font:500 13px/1.6 Manrope,sans-serif;color:#A9A59D}',
    '.bg26-md-f a{color:#E2C285}',
    '@media (max-width:640px){.bg26-ov{padding:0}.bg26-md{max-height:100vh;height:100%;border-radius:0}}',
    '.bg26-mm{position:fixed;z-index:2147482000;min-width:260px;padding:14px;background:#141416;border:1px solid #2A292E;border-radius:16px;box-shadow:0 24px 60px rgba(0,0,0,.5);display:none;font-family:Manrope,sans-serif}',
    '.bg26-mm.on{display:block}',
    '.bg26-mm b{display:block;margin:0 4px 8px;font:700 11px/1 Manrope,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#8E8A83}',
    '.bg26-mm a{display:flex;justify-content:space-between;gap:16px;padding:9px 10px;border-radius:10px;color:#F2F0EB;text-decoration:none;font:600 14px/1.2 Manrope,sans-serif}',
    '.bg26-mm a:hover{background:#1F1F23;color:#E2C285}',
    '.bg26-mm a small{color:#8E8A83;font-weight:500}',
    '.bg26-mm .all{margin-top:6px;border-top:1px solid #232227;padding-top:12px;color:#E2C285}',
    '.bg26-mm button{width:100%;margin-top:8px;padding:10px;border-radius:999px;border:1px solid #3A383F;background:#18181A;color:#F2F0EB;font:700 13px Manrope,sans-serif;cursor:pointer}',
    '.bg26-mm button:hover{border-color:#C9A45C}',
    /* cihaz sayfasi basligi */
    'html.bg26-dev [data-bg-ptitle]{font-size:38px!important;line-height:1.05!important}',
    'html.bg26-dev [data-bg-ptitle]::after{content:attr(data-bg26-sub)!important;color:#9AE6B4!important;font-weight:600!important;font-size:15px!important}',
    '@media (max-width:640px){html.bg26-dev [data-bg-ptitle]{font-size:30px!important}}',
    'html.bg26-dev .bg26-nodrone{display:none!important}',
    /* populer cihazlar */
    '.bg26-pop{max-width:1500px;margin:36px auto 0;padding:0 24px;box-sizing:border-box}',
    '.bg26-pop-h{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:10px 24px;margin-bottom:16px}',
    '.bg26-pop h2{margin:0;font:italic 800 34px/1.05 Archivo,sans-serif!important;color:#F2F0EB}',
    '.bg26-pop p{margin:6px 0 0;font:400 14.5px/1.55 Manrope,sans-serif;color:#A9A59D;max-width:560px}',
    '.bg26-pop-tabs{display:flex;flex-wrap:wrap;gap:6px}',
    '.bg26-pop-tabs a{padding:8px 14px;border-radius:999px;border:1px solid #2F2E33;background:#151517;color:#D6D2CA;text-decoration:none;font:600 12.5px Manrope,sans-serif}',
    '.bg26-pop-tabs a:hover{border-color:#C9A45C;color:#E2C285}',
    '.bg26-pop-g{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:14px}',
    '@media (max-width:1100px){.bg26-pop-g{grid-template-columns:repeat(4,minmax(0,1fr))}}',
    '@media (max-width:640px){.bg26-pop{padding:0 16px;margin-top:28px}.bg26-pop h2{font-size:26px!important}.bg26-pop-g{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}}',
    '.bg26-pop-g .bg26-it .im{aspect-ratio:1/1}',
    '.bg26-pop-more{display:flex;justify-content:center;margin-top:18px}',
    '.bg26-pop-more a{padding:12px 22px;border-radius:999px;border:1px solid #3A383F;color:#F2F0EB;text-decoration:none;font:700 13.5px Manrope,sans-serif}',
    '.bg26-pop-more a:hover{border-color:#C9A45C;color:#E2C285}',
    /* v27: akilli kategori izgarasi */
    '.bg27{width:100%;flex-basis:100%;box-sizing:border-box;margin:4px 0 28px}',
    '.bg27-h{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:10px 20px;margin:0 0 14px}',
    '.bg27-h h1{margin:0;font:italic 800 32px/1.05 Archivo,sans-serif!important;color:#F2F0EB}',
    '.bg27-h .bg27-sub{display:block;margin-top:6px;font:500 13.5px/1.5 Manrope,sans-serif;color:#A9A59D;font-style:normal}',
    '.bg27-tools{display:flex;flex-wrap:wrap;align-items:center;gap:8px}',
    '.bg27-in{min-width:260px;padding:11px 14px 11px 38px;border:1px solid #2F2E33;border-radius:999px;background:#151517 url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23A9A59D%27 stroke-width=%272%27%3E%3Ccircle cx=%2711%27 cy=%2711%27 r=%277%27/%3E%3Cpath d=%27m20 20-3.5-3.5%27/%3E%3C/svg%3E") 13px center/16px no-repeat;color:#F2F0EB;font:500 14px Manrope,sans-serif;outline:none}',
    '.bg27-in:focus{border-color:#C9A45C}',
    '.bg27-sort{padding:11px 14px;border:1px solid #2F2E33;border-radius:999px;background:#151517;color:#D6D2CA;font:600 13px Manrope,sans-serif;cursor:pointer}',
    '.bg27-g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}',
    '@media (max-width:1100px){.bg27-g{grid-template-columns:repeat(3,minmax(0,1fr))}}',
    '@media (max-width:640px){.bg27-g{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.bg27-h h1{font-size:26px!important}.bg27-in{min-width:0;flex:1}.bg27-tools{width:100%;flex-wrap:nowrap}html.bg27-on .bg26-hint span:nth-child(2){display:none}.bg27-c .nm{font-size:13.5px;min-height:0}.bg27-c .tx{padding:10px 11px 12px}.bg27-c .go{padding:8px 10px;font-size:12px}}',
    '.bg27-c{display:flex;flex-direction:column;border:1px solid #26252A;border-radius:16px;background:#141416;overflow:hidden;text-decoration:none;color:#F2F0EB;transition:border-color .2s,transform .2s}',
    '.bg27-c:hover{border-color:#C9A45C;transform:translateY(-2px)}',
    '.bg27-c .im{position:relative;aspect-ratio:1/1;background:#fff;overflow:hidden}',
    '.bg27-c .im img{width:100%;height:100%;object-fit:contain;display:block;transition:transform .35s}',
    '.bg27-c:hover .im img{transform:scale(1.04)}',
    '.bg27-c .im .tag{position:absolute;left:10px;top:10px;padding:5px 9px;border-radius:999px;background:#C9A45C;color:#141210;font:800 10.5px/1 Manrope,sans-serif;letter-spacing:.06em}',
    '.bg27-c .im .nw{background:#9AE6B4}',
    '.bg27-c .tx{display:flex;flex-direction:column;gap:3px;padding:12px 14px 14px}',
    '.bg27-c .ty{font:700 10.5px Manrope,sans-serif;letter-spacing:.1em;color:#C9A45C;text-transform:uppercase}',
    '.bg27-c .nm{font:700 15px/1.3 Manrope,sans-serif;color:#F2F0EB;min-height:2.6em}',
    '.bg27-c .pr{display:flex;justify-content:space-between;align-items:center;margin-top:4px;font:800 15px Manrope,sans-serif;color:#F2F0EB}',
    '.bg27-c .pr small{font:500 11.5px Manrope,sans-serif;color:#9AE6B4}',
    '.bg27-c .pr{white-space:nowrap}',
    'html.bg-cart-open .bg-wa,html.bg-cart-open .bg-kt-pill{display:none!important}',
    '@media(max-width:640px){.bg27-c .pr{flex-direction:column;align-items:flex-start;gap:2px}.bg27-c .pr small{font-size:11px}}',
    '.bg27-c .go{margin-top:10px;padding:10px 12px;border-radius:999px;border:1px solid #3A383F;text-align:center;font:700 13px Manrope,sans-serif;color:#F2F0EB;transition:background .2s,color .2s,border-color .2s}',
    '.bg27-c:hover .go{background:#C9A45C;border-color:#C9A45C;color:#141210}',
    '.bg27-more{display:flex;justify-content:center;gap:10px;margin:22px 0 0}',
    '.bg27-more button{padding:12px 24px;border-radius:999px;border:1px solid #3A383F;background:transparent;color:#F2F0EB;font:700 13.5px Manrope,sans-serif;cursor:pointer}',
    '.bg27-more button:hover{border-color:#C9A45C;color:#E2C285}',
    '.bg27-empty{padding:40px 20px;text-align:center;color:#A9A59D;font:500 14.5px/1.6 Manrope,sans-serif;border:1px dashed #2F2E33;border-radius:16px}',
    '.bg27-empty a{color:#E2C285}',
    '.bg27-g>.bg27-empty,.bg27-g>.bg27-sep{grid-column:1/-1}',
    '.bg27-sep{margin:10px 0 0;font:italic 800 22px/1.2 Archivo,sans-serif;color:#F2F0EB}',
    '.bg27s .bg27-in{min-width:320px}@media (max-width:640px){.bg27s .bg27-in{min-width:0}}',
    'html.bg27-on .bg26-hide,html.bg27-on .bg27-ikas{display:none!important}',
    'html.bg27-on a[href*="?page="],html.bg27-on a[href*="&page="]{display:none!important}',
    /* gimbal (henuz ilan yok) ve fazla bolumler */
    '[data-bg-wall]{display:none!important}',
    /* urun sayfasi kargo satiri */
    '.bg26-ship{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:12px 0 6px;font-family:Manrope,sans-serif}',
    '.bg26-ship>div{display:flex;align-items:center;gap:9px;padding:9px 11px;border:1px solid #26252A;border-radius:12px;background:#141316;min-width:0}',
    '.bg26-ship svg{flex:none;width:18px;height:18px;color:#E2C285}',
    '.bg26-ship span{display:flex;flex-direction:column;min-width:0}',
    '.bg26-ship b{font:700 12.5px/1.25 Manrope,sans-serif;color:#F2EFEA;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.bg26-ship small{font:500 11px/1.3 Manrope,sans-serif;color:#9C988F;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '@media(max-width:420px){.bg26-ship{gap:6px}.bg26-ship>div{flex-direction:column;align-items:flex-start;gap:5px;padding:8px 9px}.bg26-ship b{font-size:12px}}',
    /* sepet cekmecesi: setini tamamla */
    '.bg26-cart{margin:14px 0 6px;padding:14px;border:1px solid #2A292E;border-radius:14px;background:#141416;font-family:Manrope,sans-serif}',
    '.bg26-cart-h{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px}',
    '.bg26-cart-h b{font:700 13.5px/1.3 Manrope,sans-serif;color:#F2F0EB}.bg26-cart-h small{font:600 11.5px/1.3 Manrope,sans-serif;color:#E2C285}',
    '.bg26-cart-n{margin:0 0 10px;padding:8px 10px;border-radius:10px;background:#1B1912;border:1px solid #3A3426;color:#E2C285;font:600 12px/1.4 Manrope,sans-serif}',
    /* v78: 3+ kaplamada %30 hatirlatmasi daha belirgin: buyuk yazi + ilerleme cubugu */
    '.bg26-up{display:block;font:600 13.5px/1.4 Manrope,sans-serif;color:#F2F0EB}.bg26-up b{color:#E2C285}',
    '.bg26-bar{display:block;height:6px;border-radius:6px;background:#2A2720;margin:8px 0 6px;overflow:hidden}.bg26-bar i{display:block;height:100%;background:linear-gradient(90deg,#B8913F,#E2C285);border-radius:6px}',
    '.bg26-sm{display:block;font:600 11px/1.3 Manrope,sans-serif;color:#A9A59D}',
    '.bg26-cart-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}',
    '.bg26-cart-g a{display:flex;gap:8px;align-items:center;padding:6px;border:1px solid #232227;border-radius:10px;background:#18181A;text-decoration:none;color:#F2F0EB}',
    '.bg26-cart-g a:hover{border-color:#C9A45C}',
    '.bg26-cart-g .im{width:54px;height:40px;border-radius:7px;background:#F4F3F0;flex:none;overflow:hidden}.bg26-cart-g .im img{width:100%;height:100%;object-fit:contain}',
    '.bg26-cart-g .n{font:600 11.5px/1.3 Manrope,sans-serif;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.bg26-cart-g .p{font:600 11px/1.2 Manrope,sans-serif;color:#A9A59D;margin-top:2px}',
    /* 404 */
    '.bg26-404{width:100%;box-sizing:border-box;min-height:60vh;display:flex;align-items:center;justify-content:center;padding:60px 24px;background:#0E0E0F;color:#F2F0EB;font-family:Manrope,sans-serif;text-align:center}',
    '.bg26-404>div{width:100%;max-width:720px;margin:0 auto}.bg26-404 h1{margin:0 0 10px;font:italic 800 40px/1.05 Archivo,sans-serif!important}.bg26-404 p{margin:0 auto 22px;max-width:520px;color:#A9A59D;font:400 15px/1.6 Manrope,sans-serif}',
    '.bg26-404 .r{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}.bg26-404 .r a,.bg26-404 .r button{padding:12px 20px;border-radius:999px;border:1px solid #3A383F;background:#18181A;color:#F2F0EB;text-decoration:none;font:700 13.5px Manrope,sans-serif;cursor:pointer}.bg26-404 .r .g{background:#C9A45C;border-color:#C9A45C;color:#141210}',
    /* ana sayfa arama onerileri: onizlemeli rozet */
    '.bg26-pv{display:inline-block;margin-left:8px;padding:2px 7px;border-radius:999px;background:#1F3A28;color:#9AE6B4;font:700 10.5px/1.4 Manrope,sans-serif;vertical-align:middle}'
  ].join('');
  var st = document.createElement('style'); st.id = 'bg-theme-css26'; st.textContent = css; (document.head || document.documentElement).appendChild(st);

  /* ---------- cihaz secici pencere ---------- */
  var ov = null;
  function openPicker(desen, type){
    closePicker();
    var dn = DSLUG[desen] ? desen : null, tp = type || '';
    ov = document.createElement('div'); ov.className = 'bg26-ov';
    ov.innerHTML = '<div class="bg26-md" role="dialog" aria-modal="true" aria-label="Cihazını seç">' +
      '<div class="bg26-md-h"><div class="bg26-md-t"><h3>Hangi cihazın için?</h3><button class="bg26-x" aria-label="Kapat">×</button></div>' +
      (dn ? '<div class="bg26-ds">Seçtiğin desen: <b>' + esc(DSLUG[dn]) + '</b> · cihazını seç, bu desenle açalım.</div>' : '<div class="bg26-ds">Cihazını seç; tüm desenleri kendi cihazının üzerinde gör.</div>') +
      '<input class="bg26-in" type="search" placeholder="Model yaz: A7 IV, R6 Mark II, Mini 4 Pro, 24-70…" autocomplete="off">' +
      '<div class="bg26-tabs">' + [['', 'Tümü'], ['K', 'Kamera'], ['L', 'Lens'], ['D', 'Drone'], ['A', 'Aksiyon'], ['G', 'Gimbal']].map(function(t){ return '<button data-t="' + t[0] + '"' + (t[0] === tp ? ' class="on"' : '') + '>' + t[1] + '</button>'; }).join('') + '</div></div>' +
      '<div class="bg26-list"></div>' +
      '<div class="bg26-md-f">Cihazın listede yok mu? <a href="/betaguard-kaplama' + (dn ? '?desen=' + dn : '') + '">780+ modelin hepsine buradan sipariş ver</a> ya da <a href="' + WA + '" target="_blank" rel="noopener">WhatsApp\'tan yaz</a>.</div></div>';
    document.body.appendChild(ov);
    var inp = ov.querySelector('.bg26-in'), list = ov.querySelector('.bg26-list');
    function render(){
      var sr = inp.value.trim() ? search(inp.value, tp) : null, r = sr ? sr.list : find('', tp), ps = !dn && sr && sr.pats ? sr.pats : null;
      if (sr && !r.length && (sr.blank || (sr.pats && !sr.rest))) r = find('', tp);
      if (!r.length) { list.innerHTML = '<div class="bg26-empty">Bu aramayla eşleşen önizlemeli ilan yok. Aşağıdaki bağlantıdan 780+ model arasından seçebilir ya da bize yazabilirsin.</div>'; return; }
      var html = '', last = '';
      r.slice(0, 120).forEach(function(d, k){
        var g = TYPE[d.t] + ' · ' + d.b;
        if (!sr && g !== last) { html += '<div class="bg26-grp">' + esc(g) + '</div>'; last = g; }   /* aramada sira alakaya gore: marka basliklari tekrar tekrar cikmasin */
        var cv = dn || (ps ? ps[k % ps.length] : cover(d));
        html += '<a class="bg26-li" href="/' + d.s + '" data-bg-v="' + cv + '"><span class="th"><img loading="lazy" decoding="async" ' + tattr(d, cv) + ' alt="' + esc(d.b + ' ' + d.m) + ' ' + esc(DSLUG[cv] || '') + ' kaplama"></span><span class="n">' + esc(d.b + ' ' + d.m) + '<small>' + TYPE[d.t] + ' kaplama · 39 desen</small></span><span class="p">' + fmt(d.p) + '</span></a>';
      });
      list.innerHTML = html;
    }
    inp.addEventListener('input', render);
    inp.addEventListener('keydown', function(e){ if (e.key === 'Enter') { var a = list.querySelector('a.bg26-li'); if (a) { var h = a.getAttribute('href'), v = a.getAttribute('data-bg-v'); location.href = h + (v && h.indexOf('?') < 0 ? '?desen=' + v : ''); } } });
    [].forEach.call(ov.querySelectorAll('.bg26-tabs button'), function(b){ b.addEventListener('click', function(){ tp = b.getAttribute('data-t'); [].forEach.call(ov.querySelectorAll('.bg26-tabs button'), function(x){ x.classList.toggle('on', x === b); }); render(); }); });
    ov.addEventListener('click', function(e){ if (e.target === ov || e.target.closest('.bg26-x')) closePicker(); });
    document.addEventListener('keydown', escKey);
    render(); setTimeout(function(){ try { inp.focus(); } catch (e) {} }, 60);
  }
  function escKey(e){ if (e.key === 'Escape') closePicker(); }
  function closePicker(){ if (ov) { ov.remove(); ov = null; document.removeEventListener('keydown', escKey); } }
  window.bgOpenPicker = openPicker;
  window.__bg26 = { find: function(q,t){ return find(q,t); }, search: function(q,t){ return search(q,t); }, comp: function(s){ return companions(BYSLUG[s]); } };

  function parseQ(h){
    if (!/^\/betaguard-kaplama\?/.test(h)) return null;
    var p = {}; (h.split('?')[1] || '').split('&').forEach(function(kv){ var i = kv.indexOf('='); if (i > 0) { try { p[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, ' ')); } catch (x) {} } });
    return p;
  }
  /* ---------- tiklama yonlendirmeleri ---------- */
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[href]'); if (!a || a.closest('.bg26-ov')) return;
    var h = a.getAttribute('href') || '';
    var pr = parseQ(h);
    if (pr && pr.cihaz && BYKEY[pr.cihaz.toLowerCase()]) { e.preventDefault(); e.stopPropagation(); location.href = '/' + BYKEY[pr.cihaz.toLowerCase()].s + (pr.desen ? '?desen=' + pr.desen : ''); return; }
    if (pr && pr.tur && TURCAT[pr.tur] && !pr.desen) { e.preventDefault(); e.stopPropagation(); location.href = TURCAT[pr.tur]; return; }
    var m = /^\/betaguard-kaplama\?desen=([a-z0-9-]+)$/.exec(h);
    if (m && !/^\/betaguard-kaplama/.test(location.pathname)) { e.preventDefault(); e.stopPropagation(); openPicker(m[1]); return; }
    if (h === '/betaguard-kaplama' && a.classList.contains('bg-go')) {
      var inp = a.parentElement && a.parentElement.querySelector('input');
      var r = inp && inp.value.trim() ? find(inp.value) : [];
      e.preventDefault(); e.stopPropagation();
      if (r.length === 1) location.href = '/' + r[0].s; else openPicker(null, '');
      if (r.length > 1 && ov) { var i2 = ov.querySelector('.bg26-in'); i2.value = inp.value; i2.dispatchEvent(new Event('input')); }
      return;
    }
    if (/^\/betaguard-kaplama\/?$/.test(h) && /^(Seriler|Tüm desenler)$/i.test(a.textContent.trim())) { e.preventDefault(); e.stopPropagation(); var sec = document.querySelector('[data-bg-desen]'); if (sec && location.pathname === '/') sec.scrollIntoView({ behavior: 'smooth', block: 'start' }); else location.href = '/#desenler'; return; }
    if (/^\/betaguard-kaplama\/?$/.test(h) && (a.classList.contains('bg24-sec') || /Cihazını seç|Desenleri gör|Tüm ürünler/i.test(a.textContent))) { e.preventDefault(); e.stopPropagation(); openPicker(null); }
  }, true);

  /* ---------- link yeniden yazma (arama onerileri, tur karolari) ---------- */
  function rewrite(){
    [].forEach.call(document.querySelectorAll('a[href^="/betaguard-kaplama?"]'), function(a){
      if (a.getAttribute('data-bg26')) return;
      var h = a.getAttribute('href'), q = h.split('?')[1] || '', p = {};
      q.split('&').forEach(function(kv){ var i = kv.indexOf('='); if (i > 0) p[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, ' ')); });
      if (p.cihaz) {
        var d = BYKEY[p.cihaz.toLowerCase()];
        if (d) { a.setAttribute('href', '/' + d.s + (p.desen ? '?desen=' + p.desen : '')); a.setAttribute('data-bg26', '1'); var sp = a.querySelector('span'); if (sp && !a.querySelector('.bg26-pv')) sp.insertAdjacentHTML('beforeend', '<i class="bg26-pv">önizlemeli</i>'); }
      } else if (p.tur && TURCAT[p.tur] && !p.desen) { a.setAttribute('href', TURCAT[p.tur]); a.setAttribute('data-bg26', '1'); }
    });
  }

  /* ---------- cihaz sayfasi ---------- */
  var MOUNT = function(d){
    var m = d.m;
    if (d.b === 'Sony') { if (d.t === 'L') return 'sony-e'; return /RX100|^ZV-1/.test(m) ? null : 'sony-e'; }
    if (d.b === 'Canon') { if (d.t === 'L') return 'canon-rf'; return /^EOS R/.test(m) ? 'canon-rf' : null; }
    if (d.b === 'Nikon') { if (d.t === 'L') return 'nikon-z'; return /^Z/i.test(m) ? 'nikon-z' : null; }
    if (d.b === 'Fujifilm') { if (d.t === 'L') return /^GF /.test(m) ? 'fuji-g' : 'fuji-x'; if (/^GFX/.test(m)) return 'fuji-g'; return /^X100/.test(m) ? null : 'fuji-x'; }
    return null;
  };
  var APSC = /A6\d00|ZV-E10|FX30|R10|R50|R7|R100|Z30|Z50|^X-/;
  var LPOP = [['24-70', 10], ['70-200', 9], ['24-105', 8], ['50mm', 8], ['35mm', 8], ['85mm', 7], ['16-35', 7], ['28-70', 7], ['20mm', 6], ['24mm', 6], ['14', 5], ['100-400', 5], ['200-600', 5], ['18-135', 6], ['11mm', 6], ['18-140', 6], ['23mm', 6], ['33mm', 6], ['56mm', 6]];
  var CPOP = ['Alpha A7 IV', 'Alpha A7 III / A7R III', 'FX3', 'Alpha A7C II', 'Alpha A6700', 'ZV-E10 II', 'Alpha A7 V', 'FX30', 'EOS R6 Mark II', 'EOS R5', 'EOS R8', 'EOS R6', 'EOS R', 'EOS RP', 'EOS R7', 'EOS R10', 'Z6 III', 'Zf', 'Z8', 'Z6 II / Z7 II', 'X-T5', 'X-S10', 'X-H2S', 'GFX100S'];
  function score(dev, c){
    var s = 0;
    if (c.t === 'L') { LPOP.forEach(function(k){ if (new RegExp('(^|[^0-9])' + k[0].replace('-', '\\-')).test(c.m)) s = Math.max(s, k[1]); }); var apsLens = /^E |DX|^Fujinon XF|^XF /.test(c.m); if (APSC.test(dev.m) && apsLens) s += 4; if (!APSC.test(dev.m) && apsLens && dev.b === 'Sony') s -= 3; }
    else { var i = CPOP.indexOf(c.m); s = i >= 0 ? 30 - i : 0; }
    return s;
  }
  function companions(dev){
    var mt = MOUNT(dev), out = [];
    if (dev.t === 'K' && mt) out = ALL.filter(function(c){ return c.t === 'L' && MOUNT(c) === mt; });
    else if (dev.t === 'L' && mt) out = ALL.filter(function(c){ return c.t === 'K' && MOUNT(c) === mt; });
    else if (dev.t === 'D') out = ALL.filter(function(c){ return c.t === 'A'; }).concat(ALL.filter(function(c){ return c.t === 'D' && c.s !== dev.s; }));
    else if (dev.t === 'A') out = ALL.filter(function(c){ return c.t === 'A' && c.s !== dev.s; }).concat(ALL.filter(function(c){ return c.t === 'D'; }));
    if (dev.t === 'K' || dev.t === 'L') out.sort(function(a, b){ return score(dev, b) - score(dev, a); });
    if (dev.t === 'K') {
      var seen = {}, first = [], rest = [];
      out.forEach(function(c){ var g = (c.m.match(/\d+(-\d+)?mm/) || [c.m])[0]; if (seen[g]) rest.push(c); else { seen[g] = 1; first.push(c); } });
      out = first.concat(rest);
    }
    return out.slice(0, 8);
  }
  function setTitle(dev){
    if (dev.t === 'K') return 'Lensini de aynı desenle kaplat';
    if (dev.t === 'L') return 'Bu lensle kullanılan gövdeler';
    if (dev.t === 'D') return 'Dronunun yanına: Osmo ve diğerleri';
    return 'Setini tamamla';
  }
  function renderSet(dev){
    var info = document.querySelector('[data-bg-pinfo]'); if (!info) return;
    var anchor = info.parentElement && info.parentElement.parentElement; if (!anchor || !anchor.parentElement) return;
    var ds = curDesen(), list = companions(dev);
    var box = document.querySelector('.bg26-set');
    var sig = dev.s + '|' + ds;
    if (box && box.getAttribute('data-sig') === sig) return;
    if (!list.length) { if (box) box.remove(); return; }
    if (!box) { box = document.createElement('section'); box.className = 'bg26-set'; anchor.parentElement.insertBefore(box, anchor.nextSibling); }
    box.setAttribute('data-sig', sig);
    box.innerHTML = '<div class="bg26-set-h"><div><span class="bg-eyebrow">SETİNİ TAMAMLA</span><h2>' + esc(setTitle(dev)) + '</h2><p>Seçtiğin <b style="color:#E2C285">' + esc(DSLUG[ds]) + '</b> deseniyle açılır; kombin tek seferde gelsin.</p></div><span class="bg26-off">2 kaplamaya 250 ₺ · 3 ve üzerine 500 ₺ indirim</span></div>' +
      '<div class="bg26-row">' + list.map(function(c){
        return '<a class="bg26-it" href="/' + c.s + '" data-bg-v="' + ds + '"><span class="im"><img loading="lazy" ' + tattr(c, ds) + ' alt="' + esc(c.b + ' ' + c.m) + ' ' + esc(DSLUG[ds]) + ' kaplama"></span><span class="tx"><span class="ty">' + TYPE[c.t] + '</span><span class="nm">' + esc(c.b + ' ' + c.m) + '</span><span class="pr">' + fmt(c.p) + '</span><span class="go">Bu desenle gör →</span></span></a>';
      }).join('') + '</div>';
  }
  function fitLine(dev){
    var t = document.querySelector('[data-bg-ptitle]');
    var sub = '✓ ' + dev.b + ' ' + dev.m + ' için özel üretim · 39 desen' + (dev.t !== 'D' || /Goggles|^RC|Remote Controller/.test(dev.m) ? '' : /^(Tello|Spark|Inspire 1|Phantom 3 Pro|Phantom 4 \/ 4 Pro)$/.test(dev.m) ? ' · kumanda kaplaması dahil' : /Avata/.test(dev.m) ? ' · RC Motion kumanda +750 ₺ · gözlük +1.000 ₺' : ' · kumanda kaplaması +1.000 ₺') + ' · 1-2 iş gününde kargoda';
    if (t && t.getAttribute('data-bg26-sub') !== sub) t.setAttribute('data-bg26-sub', sub);
    var old = document.querySelector('.bg26-fit'); if (old) old.remove();
    var combo = /^(Tello|Spark|Inspire 1|Phantom 3 Pro|Phantom 4 \/ 4 Pro)$/.test(dev.m), acc = /Goggles|^RC|Remote Controller/.test(dev.m);
    [].forEach.call(document.querySelectorAll('[data-bg-pinfo] li'), function(li){
      if (!li.hasAttribute('data-bg-dl') && !/Drone siparişlerinde/.test(li.textContent)) return;
      if (!li.hasAttribute('data-bg-dl')) li.setAttribute('data-bg-dl', '1');
      li.classList.toggle('bg26-nodrone', dev.t !== 'D' || acc);
      var tx = combo ? 'Bu modelde kumanda kaplaması fiyata dahildir' : /Avata/.test(dev.m) ? 'RC Motion kumanda kaplaması 750 ₺ (tek başına 1.250 ₺), gözlük kaplaması 1.000 ₺ ile eklenir (tek başına 1.500 ₺)' : 'Kumanda kaplaması siparişte 1.000 ₺ ile eklenir (tek başına 1.500 ₺)';
      if (li.textContent !== tx) li.textContent = tx;
    });
    var rep = document.querySelector('.bg-rep');
    var sp = rep && (rep.querySelector('p') || rep.lastElementChild);
    if (sp && sp.getAttribute('data-bg26') !== dev.s + '2') { sp.setAttribute('data-bg26', dev.s + '2'); sp.innerHTML = repTxt(dev); }
    else if (sp && !/üzerinde hazırlandı/.test(sp.textContent)) { sp.innerHTML = repTxt(dev); }
  }
  function repTxt(dev){
    var yuz = (dev.t === 'K' || dev.t === 'L' || dev.t === 'A')
      ? ' Cihazın <b>plastik ve kauçuk</b> kısımlarına <b>siyah dokulu</b> kaplama, <b>metal</b> kısımlarına seçtiğin desen uygulanır.'
      : '';
    return '<b>Görseller ' + esc(dev.b + ' ' + dev.m) + ' üzerinde hazırlandı.</b>' + yuz + ' Görseller temsilidir; desen yerleşimi üretimde küçük farklılıklar gösterebilir, renkler ekran ayarına göre değişebilir.';
  }
  function devPage(){
    var dev = cur(); if (!dev) return;
    var de0 = document.documentElement; if (!de0.classList.contains('bg-hasprice') || !de0.classList.contains('bg26-dev')) de0.classList.add('bg-hasprice', 'bg26-dev');
    fitLine(dev); shipLine(dev); renderSet(dev);
  }

  /* ---------- kategori sayfalari ---------- */
  function subByHash(c, h){ for (var i = 0; i < c.subs.length; i++) { var x = c.subs[i][1]; if (x === c.root + '#' + h || x === h + '-' + c.root || x === h) return x; } return ''; }
  function catInfo(){
    var p = location.pathname.replace(/^\/|\/$/g, '');
    for (var k in CATS) {
      var c = CATS[k];
      if (c.root === p) { var h = (location.hash || '').toLowerCase().replace(/^#/, ''); return { k: k, on: h ? subByHash(c, h) : '' }; }
      for (var i = 0; i < c.subs.length; i++) if (c.subs[i][1] === p) return { k: k, on: p };
    }
    return null;
  }
  function cardRoot(leaf){
    var c = leaf;
    for (var i = 0; i < 8 && c; i++) { c = c.parentElement; if (c && c.querySelector('img') && c.querySelector('a[href*="-kaplama"]')) return c; }
    return null;
  }
  function lca(a, b){ var s = []; for (var x = a; x; x = x.parentElement) s.push(x); for (var y = b; y; y = y.parentElement) if (s.indexOf(y) >= 0) return y; return null; }
  function isProductPage(){ try { if (window.__IKAS_DATA__ && window.__IKAS_DATA__.pageType) return window.__IKAS_DATA__.pageType === 'PRODUCT'; } catch (e) {} return /-kaplama\/?$/.test(location.pathname); }
  function cards(){
    var grid = null, roots = [];
    if (isProductPage()) return null;
    [].forEach.call(document.querySelectorAll('.rich-text'), function(x){
      if (x.children.length || !/^(Sepete Ekle|Desen seç)$/i.test(x.textContent.trim()) || x.closest('[data-bg-pinfo]') || cur()) return;
      var c = cardRoot(x); if (!c || c.closest('.bg26-ov')) return;
      roots.push(c);
      var a = c.querySelector('a[href]'), href = a ? a.getAttribute('href') : '';
      if (/^\/betaguard-kaplama/.test(href) && catInfo()) { c.classList.add('bg26-hide'); return; }
      if (!/-kaplama/.test(href)) return;
      if (x.textContent.trim() !== 'Desen seç') x.textContent = 'Desen seç';
      href = setCover(c, href);
      var btn = x.parentElement;
      var t = x.nextElementSibling; if (t && /Tükendi/.test(t.textContent)) t.classList.add('bg26-hide');
      if (btn && !btn.getAttribute('data-bg26')) {
        btn.setAttribute('data-bg26', '1'); btn.classList.add('bg26-btn');
        btn.addEventListener('click', function(e){ e.preventDefault(); e.stopPropagation(); location.href = href; }, true);
      }
      var im = c.querySelector('img'); if (im && !im.classList.contains('bg26-card-img')) im.classList.add('bg26-card-img');
      [].forEach.call(c.querySelectorAll('.rich-text'), function(r){ var m = /^₺\s?([\d,]+)\.00$/.exec(r.textContent.trim()); if (m && !r.children.length) r.textContent = fmt(Number(m[1].replace(/,/g, ''))); });
      var nm = [].slice.call(c.querySelectorAll('a .rich-text')).find(function(r){ return /Kaplama$/.test(r.textContent.trim()); });
      var na = nm && nm.closest('a');
      if (na && !c.querySelector('.bg26-cnt')) na.insertAdjacentHTML('afterend', '<div class="bg26-cnt"><i></i>39 desen · önizlemeli</div>');
    });
    if (catInfo()) [].forEach.call(document.querySelectorAll('a[href^="/betaguard-kaplama"] img'), function(im){ var r = im; for (var i = 0; i < 9 && r; i++) { r = r.parentElement; if (r && r.querySelectorAll('a[href^="/betaguard-kaplama"]').length >= 2) break; } if (r && r.querySelectorAll('img').length === 1 && !r.closest('header')) r.classList.add('bg26-hide'); });
    var vis = roots.filter(function(r){ return !r.classList.contains('bg26-hide'); });
    if (vis.length > 1) grid = lca(vis[0], vis[1]);
    return grid;
  }
  function catPage(grid){
    var ci = catInfo(); if (!ci || !grid || document.querySelector('.bg26-chips')) return;
    var c = CATS[ci.k];
    var n = function(sl){ var t = sl ? ALL.filter(function(d){ return d.t === ci.k && c.subs.some(function(s){ return s[1] === sl && (d.b === s[0] || s[0] === 'DJI Osmo' && d.b === 'DJI'); }); }).length : ALL.filter(function(d){ return d.t === ci.k; }).length; return t; };
    var bar = document.createElement('div'); bar.className = 'bg26-bar'; bar.style.cssText = 'width:100%;flex-basis:100%;align-self:stretch;box-sizing:border-box';
    bar.className = 'bg26-bar bg50-bar';
    bar.innerHTML = (GRP[ci.k] ? '<div class="bg26-chips bg50" role="group" aria-label="' + TYPE[ci.k] + ' serileri">' + grpTiles(ci.k, c.root, n('')) + '</div>' :
      '<div class="bg26-chips"><a href="/' + c.root + '"' + (ci.on ? '' : ' class="on"') + '>Tümü <small>' + n('') + '</small></a>' + c.subs.map(function(s){ return '<a href="/' + s[1] + '"' + (ci.on === s[1] ? ' class="on"' : '') + '>' + esc(s[0]) + ' <small>' + n(s[1]) + '</small></a>'; }).join('') + '</div>') +
      '<p class="bg50-h">Modelin yok mu? <a href="#" data-bg26-open="' + ci.k + '">Cihazını ara</a> ya da <a href="' + WA + '" target="_blank" rel="noopener">WhatsApp\'tan sor</a></p>';
    grid.parentElement.insertBefore(bar, grid);
    bar.querySelector('[data-bg26-open]').addEventListener('click', function(e){ e.preventDefault(); openPicker(null, ci.k); });
    catDesc(grid);
  }
  /* kategori aciklamasi (tema gostermiyor): grid altina SEO metni */
  function catDesc(grid){
    try {
      var p = window.__IKAS_DATA__ && window.__IKAS_DATA__.pageSpecificData; if (!p || !p.description || !p.name) return;
      var sl = p.name.toLowerCase().replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      if (location.pathname.replace(/^\/|\/$/g, '') !== sl) return;
      var old = document.querySelector('.bg26-catdesc'); if (old) { if (old.getAttribute('data-id') === p.id) return; old.remove(); }
      var box = document.createElement('div'); box.className = 'bg26-catdesc'; box.setAttribute('data-id', p.id);
      box.innerHTML = '<h2>' + esc(p.name) + ' kaplama hakkında</h2><div class="bg26-cd-body">' + p.description + '</div>';
      grid.insertAdjacentElement('afterend', box);
    } catch (e) {}
  }


  /* ---------- ust menu acilir paneli (tema alt menu gostermezse) ---------- */
  var MMK = { '/kamera': 'K', '/lens': 'L', '/drone': 'D', '/aksiyon-kamera': 'A', '/gimbal': 'G' };
  var mm = null, mmT = null;
  function mmHide(){ mmT = setTimeout(function(){ if (mm) mm.classList.remove('on'); }, 180); }
  function mmShow(a, k){
    clearTimeout(mmT);
    if (!mm) { mm = document.createElement('div'); mm.className = 'bg26-mm'; document.body.appendChild(mm); mm.addEventListener('mouseenter', function(){ clearTimeout(mmT); }); mm.addEventListener('mouseleave', mmHide); }
    var c = CATS[k], n = function(b){ return ALL.filter(function(d){ return d.t === k && (d.b === b || b === 'DJI Osmo' && d.b === 'DJI'); }).length; };
    mm.innerHTML = '<b>' + TYPE[k] + ' kaplama</b>' + c.subs.map(function(s){ return '<a href="/' + s[1] + '">' + esc(s[0]) + ' <small>' + n(s[0]) + ' model</small></a>'; }).join('') +
      '<a class="all" href="/' + c.root + '">Tüm ' + TYPE[k].toLowerCase() + ' modelleri →</a><button type="button">Modelini ara</button>';
    mm.querySelector('button').onclick = function(){ mm.classList.remove('on'); openPicker(null, k); };
    var r = a.getBoundingClientRect(); mm.style.left = Math.max(12, r.left - 12) + 'px'; mm.style.top = (r.bottom + 10) + 'px'; mm.classList.add('on');
  }
  function wireMenu(){
    return;   /* menu tiklaninca direkt kategori sayfasi acilsin, acilir panel yok */
    if (window.innerWidth < 1024) return;
    [].forEach.call(document.querySelectorAll('a[href]'), function(a){
      var k = MMK[a.getAttribute('href')]; if (!k || a.getAttribute('data-bg26mm')) return;
      var r = a.getBoundingClientRect(); if (r.top > 140 || r.height === 0) return;
      a.setAttribute('data-bg26mm', '1');
      a.addEventListener('mouseenter', function(){ clearTimeout(mmT); setTimeout(function(){ var native = [].some.call(document.querySelectorAll('a[href$="-kamera-kaplama"],a[href$="-lens-kaplama"]'), function(x){ var b = x.getBoundingClientRect(); return b.height > 0 && b.top < 400 && !x.closest('.bg26-mm,.bg26-bar,.bg26-set'); }); if (!native && a.matches(':hover')) mmShow(a, k); }, 200); });
      a.addEventListener('mouseleave', mmHide);
    });
  }

  /* ---------- ana sayfa: populer cihazlar ---------- */
  var POP = ['sony-alpha-a7-iv-kaplama','sony-alpha-a6700-kaplama','sony-zv-e10-ii-kaplama','sony-fx3-kaplama','canon-eos-r6-mark-ii-kaplama','canon-eos-r50-kaplama','nikon-z6-iii-kaplama','nikon-zf-kaplama','fujifilm-x-t5-kaplama','dji-mini-4-pro-kaplama','dji-air-3s-kaplama','dji-osmo-pocket-3-kaplama'];
  function popHome(){
    if (location.pathname !== '/' || document.querySelector('.bg26-pop')) return;
    var find = document.querySelector('.bg-find'); if (!find || !find.parentElement) return;
    var list = POP.map(function(k){ return BYSLUG[k]; }).filter(Boolean); if (!list.length) return;
    var sec = document.createElement('section'); sec.className = 'bg26-pop';
    sec.innerHTML = '<div class="bg26-pop-h"><div><h2>En çok kaplanan cihazlar</h2><p>Her cihazın sayfasında 39 deseni o cihazın üzerinde görebilirsin.</p></div>' +
      '<div class="bg26-pop-tabs"><a href="/kamera">Tüm kameralar</a><a href="/lens">Tüm lensler</a><a href="/drone">Dronelar</a><a href="/aksiyon-kamera">Aksiyon</a><a href="/gimbal">Gimbal</a></div></div>' +
      '<div class="bg26-pop-g">' + list.map(function(d, i){ var cv = COVERS[i % COVERS.length]; return '<a class="bg26-it" href="/' + d.s + '" data-bg-v="' + cv + '"><span class="im"><img loading="lazy" ' + tattr(d, cv) + ' alt="' + esc(d.b + ' ' + d.m) + ' kaplama"></span><span class="tx"><span class="ty">' + TYPE[d.t] + '</span><span class="nm">' + esc(d.b + ' ' + d.m) + '</span><span class="pr">' + fmt(d.p) + ' · 39 desen</span></span></a>'; }).join('') + '</div>' +
      '<div class="bg26-pop-more"><a href="#" data-bg26-open="">Tüm modellerde ara (' + ALL.length + ')</a></div>';
    find.parentElement.insertBefore(sec, find.nextSibling);
    sec.querySelector('[data-bg26-open]').addEventListener('click', function(e){ e.preventDefault(); openPicker(null, ''); });
  }
  /* ---------- eski genel urun: cihaz sayfasi varsa oraya gonder ---------- */
  (function(){
    if (!/^\/betaguard-kaplama\/?$/.test(location.pathname)) return;
    var p = parseQ('/betaguard-kaplama' + location.search) || {};
    if (p.cihaz && BYKEY[p.cihaz.toLowerCase()]) location.replace('/' + BYKEY[p.cihaz.toLowerCase()].s + (p.desen ? '?desen=' + p.desen : ''));
  })();

  /* ---------- urun sayfasi: kargo / teslimat satiri ---------- */
  function shipLine(dev){
    var pr = document.querySelector('[data-bg-pprice]'); if (!pr || document.querySelector('.bg26-ship')) return;
    var el = document.createElement('div'); el.className = 'bg26-ship';
    var IC = {kargo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h11v9H3z"/><path d="M14 9h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>', saat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>', hed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M3.5 13h17M12 9v11"/><path d="M12 9c-2.5 0-4.5-1-4.5-2.7S9.6 4 12 9zM12 9c2.5 0 4.5-1 4.5-2.7S14.4 4 12 9z"/></svg>'};
    el.innerHTML = '<div>' + IC.kargo + '<span><b>' + (dev.p >= 2000 ? 'Kargo ücretsiz' : 'Kargo 200 ₺') + '</b><small>' + (dev.p >= 2000 ? 'Aras Kargo ile' : '2.000 ₺ üzeri ücretsiz') + '</small></span></div>' +
      '<div>' + IC.saat + '<span><b>1-2 iş günü</b><small>içinde kargoda</small></span></div>' +
      '<div>' + IC.hed + '<span><b>Uygulama seti</b><small>hediye</small></span></div>';
    pr.parentNode.insertBefore(el, pr.nextSibling);
  }
  /* ---------- sepet cekmecesi: setini tamamla ---------- */
  function cartUpsell(){
    var head = [].slice.call(document.querySelectorAll('.rich-text')).find(function(e){ return e.children.length === 0 && /^Alışveriş Sepetim/.test(e.textContent.trim()); });
    var hv = !!(head && head.getBoundingClientRect().width > 0 && head.getBoundingClientRect().right > 0 && head.getBoundingClientRect().left < window.innerWidth);
    document.documentElement.classList.toggle('bg-cart-open', hv);
    if (!head) { var old = document.querySelector('.bg26-cart'); if (old) old.remove(); return; }
    var root = head; for (var i = 0; i < 8 && root; i++) { root = root.parentElement; var r = root.getBoundingClientRect(); if (r.width > 300 && r.height > 400) break; }
    if (!root) return;
    var items = [].slice.call(root.querySelectorAll('a[href*="-kaplama"]')).filter(function(a){ return !a.closest('.bg26-cart'); }).map(function(a){ return a.getAttribute('href').split('?')[0].replace(/^\//, ''); });
    items = items.filter(function(v, i, arr){ return arr.indexOf(v) === i; });
    var devs = items.map(function(sl){ return BYSLUG[sl]; }).filter(Boolean);
    var tot = root.querySelector('.rich-text') ? [].slice.call(root.querySelectorAll('.rich-text')).find(function(e){ return e.children.length === 0 && e.textContent.trim() === 'Toplam'; }) : null;
    var foot = tot; for (var j = 0; j < 4 && foot; j++) { if (foot.parentElement === root) break; foot = foot.parentElement; }
    if (!foot || !devs.length) { var o2 = document.querySelector('.bg26-cart'); if (o2) o2.remove(); return; }
    var ds = 'line-black'; var dt = [].slice.call(root.querySelectorAll('.rich-text')).find(function(e){ return e.children.length === 0 && DSLUG[slug(e.textContent.trim())]; }); if (dt) ds = slug(dt.textContent.trim());
    var n = [].slice.call(root.querySelectorAll('a[href*="-kaplama"] img, a[href*="betaguard-kaplama"] img')).filter(function(im){ return !im.closest('.bg26-cart'); }).length || devs.length;
    var seen = {}; items.forEach(function(k){ seen[k] = 1; });
    var rec = []; devs.forEach(function(d){ companions(d).forEach(function(c){ if (!seen[c.s] && rec.indexOf(c) < 0) rec.push(c); }); });
    rec = rec.slice(0, 4);
    var sig = items.join(',') + '|' + ds + '|' + n; var box = document.querySelector('.bg26-cart');
    if (box && box.getAttribute('data-sig') === sig) return;
    if (!box) { box = document.createElement('div'); box.className = 'bg26-cart'; }
    box.setAttribute('data-sig', sig);
    var note = window.BG_YS ? ('✓ Yıl sonu: tüm kaplamalarda <b>%20 indirim</b> ödemede uygulanır') : n >= 3 ? '✓ 3 kaplama: 500 ₺ indirim ödemede uygulanır' : n === 2 ? '✓ 250 ₺ indirim ödemede uygulanır · 3. kaplamada toplam 500 ₺' : 'Bir kaplama daha ekle, <b>250 ₺ indirim</b> kazan';
    box.innerHTML = '<div class="bg26-cart-h"><b>Setini tamamla</b><small>' + esc(DSLUG[ds]) + ' deseniyle</small></div><div class="bg26-cart-n">' + note + '</div>' +
      (rec.length ? '<div class="bg26-cart-g">' + rec.map(function(c){ return '<a href="/' + c.s + '?desen=' + ds + '"><span class="im"><img loading="lazy" ' + tattr(c, ds) + ' alt="' + esc(c.b + ' ' + c.m) + ' kaplama"></span><span><span class="n">' + esc(c.b + ' ' + c.m) + '</span><span class="p">' + fmt(c.p) + '</span></span></a>'; }).join('') + '</div>' : '');
    if (box.parentElement !== root) root.insertBefore(box, foot);
  }
  /* ---------- 404 ---------- */
  function notFound(){
    if (document.querySelector('.bg26-404')) return;
    var t = [].slice.call(document.querySelectorAll('.rich-text,h1,h2')).find(function(e){ return e.children.length === 0 && /Aradığınız sayfa bulunamadı/.test(e.textContent); });
    if (!t) return;
    var box = t.parentElement && t.parentElement.parentElement; if (!box) return;
    box.className = 'bg26-404'; box.removeAttribute('style');
    box.innerHTML = '<div><span class="bg-eyebrow">404</span><h1>Bu sayfa yok ama cihazın var</h1><p>Aradığın sayfa taşınmış ya da kaldırılmış olabilir. Cihazını aşağıdan bulabilir ya da kategorilere dönebilirsin.</p><div class="r"><button class="g" data-bg26-open="">Cihazını ara</button><a href="/kamera">Kamera</a><a href="/lens">Lens</a><a href="/drone">Drone</a><a href="/">Ana sayfa</a></div></div>';
    box.querySelector('[data-bg26-open]').addEventListener('click', function(){ openPicker(null, ''); });
  }

  /* ---------- v27: akilli kategori izgarasi (anlik filtre, arama, populerlik sirasi) ---------- */
  var BRANDRANK = { Sony: 0, Canon: 1, Nikon: 2, Fujifilm: 3, DJI: 0, Panasonic: 4, Sigma: 5, Tamron: 6, GoPro: 1, Insta360: 2, Zhiyun: 1 };
  var NEW = /\b(V|IV|III|II)\b$|Mark (II|III|IV)|Z6 III|Z8|Z9|Zf|R6 Mark II|R5 Mark II|R8|A7C II|A7 V|A6700|ZV-E10 II|X-T5|X-H2|Mini 5|Air 3S|Mavic 4|Neo 2|Avata 2|Osmo 360|Pocket 3|RS 4|RS 5|Action 5/;
  function rank(d){
    var r = 0, i = POP.indexOf(d.s); if (i >= 0) r += 100 - i * 4;
    i = CPOP.indexOf(d.m); if (i >= 0) r += 60 - i * 2;
    if (d.t === 'L') LPOP.forEach(function(k){ if (new RegExp('(^|[^0-9])' + k[0].replace('-', '\\-')).test(d.m)) r = Math.max(r, k[1] * 3); });
    if (NEW.test(d.m)) r += 6;
    r -= (BRANDRANK[d.b] === undefined ? 7 : BRANDRANK[d.b]) * 2;
    if (/^(E |DX|XC|EF-S|EF |AF-S|AF-P|D\d{2,4}\b|NEX|Alpha A5|Coolpix|PowerShot|1[0-9]00D|Rebel)/.test(d.m)) r -= 4;
    return r;
  }
  /* drone + aksiyon: en guncel model ustte (cikis yili.ay); drone aksesuarlari (kumanda/gozluk) drone'lardan sonra */
  var YEAR = {
    'Lito X1': 2026.04, 'Lito 1': 2026.04, 'Avata 360': 2026.02, 'Mini 5 Pro': 2025.09, 'Neo 2': 2025.11, 'Mavic 4 Pro': 2025.05, 'Flip': 2025.01, 'Air 3S': 2024.10, 'Neo': 2024.09,
    'Avata 2': 2024.04, 'Mini 4 Pro': 2023.09, 'Air 3': 2023.07, 'Mavic 3 Pro': 2023.04, 'Mini 3': 2022.12, 'Mavic 3 Classic': 2022.11, 'Avata': 2022.08,
    'Mini 3 Pro': 2022.05, 'Mavic 3': 2021.11, 'Air 2S': 2021.04, 'Mavic Mini 2': 2020.11, 'Mavic Air 2': 2020.04, 'Mavic Mini': 2019.10, 'Tello': 2018.01,
    'Mavic Air': 2018.01, 'Spark': 2017.05, 'Phantom 4 / 4 Pro': 2016.11, 'Mavic Pro': 2016.09, 'Phantom 3 Pro': 2015.04, 'Phantom 3': 2015.04, 'Inspire 1': 2014.11,
    'Goggles N3': 2024.09, 'Goggles 3': 2024.04, 'RC Motion 3': 2024.04, 'Goggles Integra': 2023.04, 'RC 2': 2023.07, 'RC Motion 2': 2022.08, 'RC': 2022.05,
    'FPV Goggles V2': 2021.03, 'RC-N1 / N2 / N3': 2020.04,
    'Osmo Pocket 4P': 2026.03, 'X6': 2026.04, 'Luna Ultra': 2026.01, 'Osmo Pocket 4': 2025.11, 'Osmo Action 6': 2025.11, 'Osmo Nano': 2025.09, 'Osmo 360': 2025.07,
    'X5': 2025.04, 'X4 Air': 2025.09, 'Osmo Action 5 Pro': 2024.09, 'X4': 2024.04, 'Osmo Pocket 3': 2023.10, 'GO 3': 2023.06, 'Ace Pro': 2023.11,
    'Hero 9 / 10 / 11 / 12 Black': 2023.09, 'X3': 2022.09, 'Osmo Action 2': 2021.10, 'One X2': 2020.10, 'Osmo Pocket 2': 2020.10, 'Hero 8 Black': 2019.10,
    'Max': 2019.10, 'Hero 7 Black': 2018.09, 'Hero 7 Silver / White': 2018.09, 'Osmo Pocket': 2018.11, 'Hero 5': 2016.09 };
  function yr(d){ var y = YEAR[d.m] || 2000; if (d.t === 'D' && /^(RC|Goggles|FPV Goggles)/.test(d.m)) y -= 100; return y; }
  /* gimbal: populerlik sirasi */
  var GPOP = ['RS 4 Mini', 'RS 4', 'Osmo Mobile 8', 'RS 4 Pro', 'RS 3 Mini', 'RS 5', 'RS 3', 'Osmo Mobile SE', 'Weebill S', 'RS 3 Pro', 'Smooth X', 'Weebill Lab', 'RSC 2',
    'Osmo Mobile 3', 'Crane 2', 'Ronin SC', 'Ronin-S', 'RS 2', 'OM 4 SE', 'Smooth 4', 'AirCross 2', 'Weebill', 'Plus', 'A2000'];
  function gi(d){ var i = GPOP.indexOf(d.m); return i < 0 ? 99 : i; }
  function popCmp(a, b){ return rank(b) - rank(a) || a.b.localeCompare(b.b) || a.m.localeCompare(b.m, 'tr'); }
  function catCmp(a, b){
    if (a.t === 'D' || a.t === 'A') { var d = yr(b) - yr(a); if (d) return d; }
    if (a.t === 'G') { var g = gi(a) - gi(b); if (g) return g; }
    return popCmp(a, b);
  }
  var SORTS = { pop: ['Popüler', catCmp],
                az: ['A → Z', function(a, b){ return a.b.localeCompare(b.b) || a.m.localeCompare(b.m, 'tr', { numeric: true }); }],
                pl: ['Fiyat ↑', function(a, b){ return a.p - b.p || a.m.localeCompare(b.m, 'tr'); }],
                ph: ['Fiyat ↓', function(a, b){ return b.p - a.p || a.m.localeCompare(b.m, 'tr'); }] };
  var LIMIT = 24;
  function brandOf(sl, c){ var s = c.subs.filter(function(x){ return x[1] === sl; })[0]; return s ? s[0] : ''; }
  function inBrand(d, bn){ return !bn || d.b === bn || (bn === 'DJI Osmo' && d.b === 'DJI'); }
  /* ikas'in kendi siralama/filtre cubugu bizim izgarada ise yaramiyor: her genislikte gizle */
  function hideTb(){
    [].forEach.call(document.querySelectorAll('div,span,button'), function(e){
      if (e.children.length || !/^(Öne Çıkanlar|Filtreler)$/.test(e.textContent.trim()) || e.offsetHeight <= 0 || e.closest('.bg27,.bg26-bar,header')) return;
      var r = e; for (var i = 0; i < 6 && r.parentElement; i++) { var p = r.parentElement; if (/Öne Çıkanlar/.test(p.textContent) && /Filtreler/.test(p.textContent) && p.textContent.trim().length < 60) r = p; else break; }
      if (!r.classList.contains('bg27-ikas')) r.classList.add('bg27-ikas');
    });
  }
  function smartGrid(grid){
    var ci = catInfo(); if (!ci) return;
    var host = document.querySelector('.bg27');
    if (host) { if (grid && !grid.classList.contains('bg27-ikas')) grid.classList.add('bg27-ikas'); hideTb(); return; }
    var bar = document.querySelector('.bg26-bar'); if (!bar || !grid) return;
    var c = CATS[ci.k], bn = brandOf(ci.on, c);
    /* base = kategorinin TUM markalari; marka filtresi st.brand ile list() icinde (cip ile marka degisince bos kalmasin) */
    var base = ALL.filter(function(d){ return d.t === ci.k; });
    if (!base.filter(function(d){ return inBrand(d, bn); }).length) return;
    document.documentElement.classList.add('bg27-on'); grid.classList.add('bg27-ikas');
    var sq = ''; try { sq = new URLSearchParams(location.search).get('s') || ''; } catch (x) {}   /* v50: ikas arama sayfasi (?s=) da ayni alaka sirasini kullanir */
    var st = { q: sq, sort: 'pop', n: LIMIT, brand: sq ? '' : bn, kind: '' };
    var TOPS = {};
    function topset(b){ if (!TOPS[b]) { var l = base.filter(function(d){ return inBrand(d, b); }), t = {}; l.slice().sort(popCmp).slice(0, Math.min(12, Math.ceil(l.length / 6))).forEach(function(d){ t[d.s] = 1; }); TOPS[b] = t; } return TOPS[b]; }
    host = document.createElement('section'); host.className = 'bg27'; host.setAttribute('aria-label', TYPE[ci.k] + ' kaplama modelleri');
    host.innerHTML = '<div class="bg27-h"><h1>' + esc((bn ? bn + ' ' : '') + TYPE[ci.k]) + ' Kaplama</h1><small class="bg27-sub"></small>' +
      '<div class="bg27-tools"><input class="bg27-in" type="search" placeholder="Model ara: ' + (ci.k === 'L' ? '24-70, 50mm, 70-200…' : ci.k === 'K' ? 'A7 IV, R6, Z6 III…' : ci.k === 'D' ? 'Mini 4 Pro, Air 3S…' : ci.k === 'G' ? 'RS 4, Weebill…' : 'Pocket 3, Hero…') + '" autocomplete="off" aria-label="Model ara">' +
      '<select class="bg27-sort" aria-label="Sırala">' + Object.keys(SORTS).map(function(k){ return '<option value="' + k + '">' + (k === 'pop' && (ci.k === 'D' || ci.k === 'A') ? 'En yeni' : SORTS[k][0]) + '</option>'; }).join('') + '</select></div></div>' +
      '<div class="bg27-g"></div><div class="bg27-more"></div>';
    bar.insertAdjacentElement('afterend', host);
    /* ikas'in kendi baslik satirini ve siralama arac cubugunu gizle (bizim izgara yerini aldi) */
    try {
      var pn = (window.__IKAS_DATA__ && window.__IKAS_DATA__.pageSpecificData && window.__IKAS_DATA__.pageSpecificData.name) || TYPE[ci.k];
      var bt = bar.getBoundingClientRect().top;
      [].forEach.call(document.querySelectorAll('div,span,h1,h2,h3'), function(e){
        if (e.children.length || e.offsetHeight <= 0 || e.textContent.trim() !== pn || e.getBoundingClientRect().top >= bt || e.closest('header,nav,a,button,.bg27,.bg26-bar,.bg26-ov,.bg-mob,[data-bg-top]') || e.getBoundingClientRect().top < 72) return;
        var r = e; for (var i = 0; i < 3 && r.parentElement; i++) { var pt = r.parentElement.textContent.trim().replace(/\s+/g, ' '); if (new RegExp('^' + pn.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*\\(\\s*\\d+ ürün\\s*\\)$').test(pt)) r = r.parentElement; else break; }
        r.classList.add('bg27-ikas');
      });
      var tb = [].filter.call(document.querySelectorAll('div'), function(e){ return e.offsetHeight > 0 && e.offsetHeight < 80 && /Öne Çıkanlar/.test(e.textContent) && /Sütun|Filtre/.test(e.textContent) && !e.contains(bar) && !e.closest('.bg27'); });
      tb.sort(function(a, b){ return b.offsetWidth - a.offsetWidth; }); if (tb[0]) tb[0].classList.add('bg27-ikas');
    } catch (x) {}
    var g = host.querySelector('.bg27-g'), more = host.querySelector('.bg27-more'), sub = host.querySelector('.bg27-sub'), inp = host.querySelector('.bg27-in'), sel = host.querySelector('.bg27-sort');
    if (sq && inp) inp.value = sq;
    function list(){
      var l = base.filter(function(d){ return inBrand(d, st.brand) && inKind(d, ci.k, st.kind); });
      st.pats = null;
      if (st.q.trim()) {   /* aramada alaka sirasi; bu turde yoksa tum cihazlar; desen adi yazildiysa o desenle */
        var sr = search(st.q, ci.k); st.pats = sr.pats;
        if (sr.blank || (sr.pats && !sr.rest)) return l.slice().sort(SORTS[st.sort][1]);
        var fr = sr.list.filter(function(d){ return inBrand(d, st.brand) && inKind(d, ci.k, st.kind); });
        if (!fr.length && st.kind) fr = sr.list;
        if (fr.length) return fr;
        var al = search(st.q); st.pats = al.pats; return al.list;
      }
      l = l.slice().sort(SORTS[st.sort][1]);
      return l;
    }
    function card(d, i){
      var cv = st.pats ? st.pats[i % st.pats.length] : COVERS[(i + ALL.indexOf(d)) % COVERS.length], nt = d.t === 'D' || d.t === 'A', top = !nt && !!topset(st.brand)[d.s], nw = nt ? yr(d) >= 2025 : (!top && NEW.test(d.m) && rank(d) > 0);
      return '<a class="bg27-c" href="/' + d.s + '" data-bg-v="' + cv + '"><span class="im">' + (top ? '<span class="tag">POPÜLER</span>' : nw ? '<span class="tag nw">YENİ MODEL</span>' : '') + '<img loading="lazy" decoding="async" ' + tattr(d, cv) + ' alt="' + esc(d.b + ' ' + d.m) + ' ' + esc(DSLUG[cv] || '') + ' kaplama"></span>' +
        '<span class="tx"><span class="ty">' + tyOf(d) + ' · ' + esc(d.b) + '</span><span class="nm">' + esc(d.m) + '</span><span class="pr">' + fmt(d.p) + '<small>39 desen · önizlemeli</small></span><span class="go">Desen seç →</span></span></a>';
    }
    function draw(){
      var l = list(), show = l.slice(0, st.n);
      sub.textContent = l.length + ' model' + (st.q.trim() ? ' bulundu' : '') + ' · her birinde 39 desen · 1-2 iş gününde kargoda';
      g.innerHTML = show.length ? show.map(card).join('') : '<div class="bg27-empty">Bu aramayla eşleşen önizlemeli model yok.<br>Modelin listede yoksa <a href="#" data-bg27-open>cihazını ara</a> ya da <a href="' + WA + '" target="_blank" rel="noopener">WhatsApp\'tan yaz</a>, üretebiliyorsak hemen söyleyelim.</div>';
      more.innerHTML = l.length > show.length ? '<button type="button" data-more>Daha fazla göster <span style="opacity:.7">(' + (l.length - show.length) + ')</span></button><button type="button" data-all>Tümünü göster</button>' : '';
    }
    host.addEventListener('click', function(e){
      var b = e.target.closest('button,[data-bg27-open]'); if (!b) return; e.preventDefault();
      if (b.hasAttribute('data-more')) { st.n += LIMIT; draw(); }
      else if (b.hasAttribute('data-all')) { st.n = 9999; draw(); }
      else if (b.hasAttribute('data-bg27-open')) openPicker(null, ci.k);
    });
    inp.addEventListener('input', function(){ st.q = inp.value; st.n = LIMIT; draw(); });
    sel.addEventListener('change', function(){ st.sort = sel.value; st.n = LIMIT; draw(); });
    /* drone alt turleri: /drone#gozluk, /drone#kumanda */
    function setKind(k, go){
      st.kind = kindOk(ci.k, k) ? k : ''; st.brand = ''; st.n = LIMIT; draw();
      var g = grpOf(ci.k, st.kind), on = null;
      [].forEach.call(bar.querySelectorAll('.bg26-chips a'), function(x){ var y = (x.getAttribute('data-kind') || '') === st.kind; x.classList.toggle('on', y); x.setAttribute('aria-pressed', y ? 'true' : 'false'); if (y) on = x; });
      if (on) { var w = on.parentElement; w.scrollTo({ left: Math.max(0, on.offsetLeft - w.offsetLeft - (w.clientWidth - on.offsetWidth) / 2), behavior: go ? 'smooth' : 'auto' }); }
      host.querySelector('h1').firstChild.textContent = (g ? g[2] : st.kind ? KINDS[st.kind][1] : TYPE[ci.k]) + ' Kaplama';
      if (ci.k === 'D') inp.placeholder = 'Model ara: ' + (st.kind === 'gozluk' ? 'Goggles 3, N3…' : st.kind === 'kumanda' ? 'RC 2, RC-N3…' : 'Mini 4 Pro, Air 3S…');
      var cd = document.querySelector('.bg26-catdesc'); if (cd) cd.style.display = st.kind === 'gozluk' || st.kind === 'kumanda' ? 'none' : '';
      if (go) window.scrollTo({ top: Math.max(0, bar.getBoundingClientRect().top + window.pageYOffset - 110), behavior: 'smooth' });
    }
    function hashKind(){ return (location.hash || '').toLowerCase().replace(/^#/, ''); }
    if (GRP[ci.k]) window.addEventListener('hashchange', function(){ if (!host.isConnected || !catInfo() || catInfo().k !== ci.k) return; var h = kindOk(ci.k, hashKind()) ? hashKind() : ''; if (h !== st.kind) { st.q = inp.value = ''; setKind(h, true); } });
    /* marka cipleri: sayfa yenilemeden filtrele */
    bar.addEventListener('click', function(e){
      var a = e.target.closest('.bg26-chips a'); if (!a) return;
      if (GRP[ci.k]) {
        e.preventDefault(); e.stopPropagation(); var kd = a.getAttribute('data-kind') || '';
        st.q = inp.value = ''; setKind(kd, true);
        try { history.replaceState(history.state, '', '/' + c.root + (kd ? '#' + kd : '')); } catch (x) {}
        return;
      }
      var sl = (a.getAttribute('href') || '').replace(/^\//, ''), nb = sl === c.root ? '' : brandOf(sl, c);
      if (sl !== c.root && !nb) return;
      e.preventDefault(); e.stopPropagation();
      st.brand = nb; st.n = LIMIT; draw();
      [].forEach.call(bar.querySelectorAll('.bg26-chips a'), function(x){ x.classList.toggle('on', x === a); });
      host.querySelector('h1').firstChild.textContent = (nb ? nb + ' ' : '') + TYPE[ci.k] + ' Kaplama';
      var cd = document.querySelector('.bg26-catdesc'); if (cd) cd.style.display = nb === bn ? '' : 'none';   /* ikas aciklamasi ilk acilan markaya ait */
      try { history.replaceState(null, '', '/' + sl); } catch (x) {}
      window.scrollTo({ top: host.getBoundingClientRect().top + window.pageYOffset - 90, behavior: 'smooth' });
    }, true);
    if (GRP[ci.k] && kindOk(ci.k, hashKind())) setKind(hashKind());
    else { draw(); if (GRP[ci.k] && bn) { var one = bar.querySelector('[data-kind=""]'); if (one) one.classList.remove('on'); } }
  }
  /* ---------- v51: arama sayfasi (/search?s=...) ----------
     ikas'in kendi listesi alakasiz siraliydi ("canon r" -> adaptor ve EF lensler), desen adi yazilinca 740 urunu rastgele
     diziyordu ve bazi kartlar gorselsiz geliyordu. Yerine ust arama paneliyle ayni motor: alaka sirali cihazlar, karisik desenler. */
  /* site ici arama sonuc sayfalari Google dizinine girmesin (ince / kopya icerik); baska sayfaya gecince etiket kalkar */
  function searchRobots(){
    var on = /^\/search\/?$/.test(location.pathname), m = document.querySelector('meta[name="robots"][data-bg-sr]');
    if (on && !m) { m = document.createElement('meta'); m.setAttribute('name', 'robots'); m.setAttribute('content', 'noindex,follow'); m.setAttribute('data-bg-sr', '1'); (document.head || document.documentElement).appendChild(m); }
    else if (!on && m) m.remove();
  }
  function searchPage(){
    searchRobots();
    if (!/^\/search\/?$/.test(location.pathname)) return;
    var q = ''; try { q = (new URLSearchParams(location.search).get('s') || '').trim(); } catch (x) {}
    var app = document.getElementById('app') || document.body;
    var host = document.querySelector('.bg27s'), col = null, row = null;
    if (host && host.parentElement && app.contains(host)) col = host.parentElement;   /* baslik satiri gizlendikten sonra yeniden aranmaz */
    else {
      if (host) { host.remove(); host = null; }
      var h = [].slice.call(app.querySelectorAll('.rich-text,h1,h2')).find(function(x){ return x.children.length === 0 && x.textContent.trim() === 'Arama' && x.offsetWidth > 0; });
      if (!h) return;
      row = h.parentElement;
      while (row.parentElement && row.parentElement !== app && getComputedStyle(row.parentElement).display.indexOf('flex') >= 0 && getComputedStyle(row.parentElement).flexDirection === 'row') row = row.parentElement;
      col = row.parentElement; if (!col || col === document.body || col === app) return;
    }
    function hide(){ [].forEach.call(col.children, function(c){ if (c !== host && !c.classList.contains('bg27-ikas')) c.classList.add('bg27-ikas'); }); }
    if (host && host.__urlq === q) { hide(); return; }   /* adresteki arama degismedi (kutuya yazilan daraltma korunur) */
    document.documentElement.classList.add('bg27-on');
    if (!host) {
      host = document.createElement('section'); host.className = 'bg27 bg27s'; host.setAttribute('aria-label', 'Arama sonuçları');
      host.innerHTML = '<div class="bg27-h"><div><h1>Arama</h1><small class="bg27-sub"></small></div>' +
        '<div class="bg27-tools"><input class="bg27-in" type="search" placeholder="Model ya da desen: A7 IV, Mini 4 Pro, Royal Gold…" autocomplete="off" aria-label="Model ya da desen ara"></div></div>' +
        '<div class="bg27-g"></div><div class="bg27-more"></div>';
      col.insertBefore(host, row.nextSibling);
      host.addEventListener('click', function(e){
        var b = e.target.closest('button,[data-bg27-open]'); if (!b) return; e.preventDefault();
        if (b.hasAttribute('data-more')) { host.__n += LIMIT; host.__draw(); }
        else if (b.hasAttribute('data-all')) { host.__n = 9999; host.__draw(); }
        else if (b.hasAttribute('data-bg27-open')) openPicker(null, '');
      });
      host.querySelector('.bg27-in').addEventListener('input', function(){ host.__q = this.value.trim(); host.__n = LIMIT; host.__draw(); });
      host.__draw = function(){
        var qq = host.__q, sr = search(qq), l = sr.list, pats = sr.pats && sr.pats.length ? sr.pats : null, none = false, cov = mix(16);
        if (sr.blank || (pats && !sr.rest)) l = ALL.slice().sort(popCmp);
        else if (!l.length) { none = true; pats = null; l = POP.map(function(k){ return BYSLUG[k]; }).filter(Boolean); }
        var show = l.slice(0, host.__n);
        function one(d, i){
          var cv = pats ? pats[i % pats.length] : cov[i % cov.length];
          return '<a class="bg27-c" href="/' + d.s + '" data-bg-v="' + cv + '"><span class="im"><img loading="lazy" decoding="async" ' + tattr(d, cv) + ' alt="' + esc(d.b + ' ' + d.m) + ' ' + esc(DSLUG[cv] || '') + ' kaplama"></span>' +
            '<span class="tx"><span class="ty">' + tyOf(d) + ' · ' + esc(d.b) + '</span><span class="nm">' + esc(d.m) + '</span><span class="pr">' + fmt(d.p) + '<small>' + esc(DSLUG[cv] || '39 desen') + ' · 39 desen</small></span><span class="go">Desen seç →</span></span></a>';
        }
        host.querySelector('h1').textContent = qq ? '“' + qq + '”' : 'Tüm modeller';
        host.querySelector('.bg27-sub').textContent = none ? 'Bu aramayla eşleşen model bulamadık.'
          : (pats ? (pats.length === 1 ? DSLUG[pats[0]] + ' deseniyle ' : pats.length + ' desenle ') : '') + l.length + ' model · her birinde 39 desen · 1-2 iş gününde kargoda';
        host.querySelector('.bg27-g').innerHTML =
          (none ? '<div class="bg27-empty">Yazımı kontrol edip yalnız model adını deneyebilirsin (ör. “a7 iv”, “mini 4 pro”, “24-70”).<br>Modelin listede yoksa <a href="#" data-bg27-open>tüm modellerde ara</a> ya da <a href="' + WA + '" target="_blank" rel="noopener">WhatsApp\'tan yaz</a>, üretebiliyorsak hemen söyleyelim.</div><div class="bg27-sep">En çok kaplanan cihazlar</div>' : '') +
          show.map(one).join('');
        host.querySelector('.bg27-more').innerHTML = l.length > show.length ? '<button type="button" data-more>Daha fazla göster <span style="opacity:.7">(' + (l.length - show.length) + ')</span></button><button type="button" data-all>Tümünü göster</button>' : '';
      };
    }
    host.__urlq = q; host.__q = q; host.__n = LIMIT;
    var inp = host.querySelector('.bg27-in'); if (inp.value.trim() !== q) inp.value = q;
    host.__draw(); hide();
  }

  /* ---------- dongu ---------- */
  /* diger bloklar icin kucuk API (13_v27 kumanda secimi kullanir) */
  var SLUGOF = {}; DESEN.forEach(function(n){ SLUGOF[n] = slug(n); });
  window.__BG = { CDN: CDN, DSLUG: DSLUG, SLUGOF: SLUGOF, curDesen: curDesen, cur: cur, img: img, timg: timg, BYSLUG: BYSLUG, CATS: CATS, subByHash: subByHash, mix: mix, feat: feat, featured: FEATURED, out: isOut, cover: cover, best: BEST };

  var q = false;
  function run(){ try { rewrite(); var g = cards(); catPage(g); smartGrid(g); devPage(); wireMenu(); popHome(); cartUpsell(); notFound(); } catch (e) {} try { searchPage(); } catch (e) {} }
  function sch(){ if (q) return; q = true; setTimeout(function(){ q = false; run(); }, 120); }
  function go(){ run(); if (location.hash === '#desenler') { var tries = 0; (function t(){ var sec = document.querySelector('[data-bg-desen]'); if (sec) sec.scrollIntoView({ block: 'start' }); else if (tries++ < 30) setTimeout(t, 200); })(); } new MutationObserver(sch).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-bg-ptitle', 'data-bg-pinfo'] }); }
  if (document.readyState !== 'loading') setTimeout(go, 300); else document.addEventListener('DOMContentLoaded', function(){ setTimeout(go, 300); });
  var lastUrl = location.href;
  setInterval(function(){ if (location.href !== lastUrl) { lastUrl = location.href; var b = document.querySelector('.bg26-set'); if (b) b.removeAttribute('data-sig'); sch(); } }, 500);
})();

/* ===== 13_v27.js ===== */
/* v27: drone urun sayfasinda zorunlu kumanda secimi - ikas kisisellestirme select'ini gorsel karta cevirir */
(function(){
  if (window.__bgKum) return; window.__bgKum = 1;
  var API = null;
  function api(){ return API || (API = window.__BG || null); }

  /* tum kumanda + gozluk modelleri; sayfadaki select'te hangileri varsa onlar gosterilir */
  var CAT = [
    { f: 'drone-dji-rc-n1-n2-n3',     t: 'DJI RC-N1 / N2 / N3', n: 'RC-N1 / N2 / N3', s: 'Telefonlu kumanda' },
    { f: 'drone-dji-rc',              t: 'DJI RC',              n: 'DJI RC',          s: 'Ekranlı kumanda' },
    { f: 'drone-dji-rc-pro',          t: ['DJI RC 2', 'DJI RC Pro'], n: 'DJI RC 2',   s: 'Ekranlı kumanda' },
    { f: 'drone-dji-fpv-remote-controller-3', t: 'DJI FPV Remote Controller 3', n: 'FPV RC 3', s: 'FPV kumanda' },
    { f: 'drone-dji-rc-motion-3',     t: 'DJI RC Motion 3',     n: 'RC Motion 3',     s: 'Hareket kumandası' },
    { f: 'drone-dji-rc-motion-2',     t: 'DJI RC Motion 2',     n: 'RC Motion 2',     s: 'Hareket kumandası' },
    { f: 'drone-dji-goggles-3',       t: 'DJI Goggles 3',       n: 'Goggles 3',       s: 'FPV gözlük' },
    { f: 'drone-dji-goggles-n3',      t: 'DJI Goggles N3',      n: 'Goggles N3',      s: 'FPV gözlük' },
    { f: 'drone-dji-goggles-integra', t: 'DJI Goggles Integra', n: 'Goggles Integra', s: 'FPV gözlük' },
    { f: 'drone-dji-fpv-goggles-v2',  t: 'DJI FPV Goggles V2',  n: 'FPV Goggles V2',  s: 'FPV gözlük' }
  ];
  var KIND = {
    kum: { h: 'Kumanda', none: 'Sadece drone', noneS: 'Kumanda kaplaması yok', yes: 'Drone + kumanda', what: 'kumanda', note: 'Kumanda, drone ile <b>aynı desende</b> üretilir. Kumandanı seç, kutudan takım çıksın.' },
    goz: { h: 'Gözlük', none: 'Gözlük yok', noneS: 'Gözlük kaplaması yok', yes: 'Gözlük de olsun', what: 'gözlük', note: 'Gözlük, drone ile <b>aynı desende</b> üretilir. Gözlüğünün modelini seç.' },
    bat: { h: 'Batarya adedi', what: 'batarya adedi' }
  };
  var BAT = /^\s*([1-9])\s*(adet\s*)?batarya/i;   /* v84: "1 batarya" / "2 batarya" / "3 batarya"; fiyat degismez */
  var NONE = 'İstemiyorum';   /* "Istemiyorum · ..." degerlerinin basi */
  var EK = 1000;
  function ekOf(name){ return /RC Motion/i.test(name || '') ? 750 : EK; }   /* RC Motion setle 750 TL */

  var CSS = [
    '.bg27k{margin:14px 0 4px;font-family:Manrope,sans-serif}',
    '.bg27k-h{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin:0 0 8px}',
    '.bg27k-h span{font:700 13px/1.2 Manrope,sans-serif;color:#F2F0EB}',
    '.bg27k-h em{font-style:normal;font:600 11.5px/1.2 Manrope,sans-serif;color:#A9A59D}',
    '.bg27k-h em.on{color:#E2C285}',
    '.bg27k-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}',
    '.bg27k-b{display:flex;flex-direction:column;gap:3px;padding:11px 12px;border:1px solid #2A292E;border-radius:12px;background:#141416;color:#F2F0EB;cursor:pointer;text-align:left;transition:border-color .15s,background .15s}',
    '.bg27k-b:hover{border-color:#5A5560}',
    '.bg27k-b.on{border-color:#C9A45C;background:#1B1912}',
    '.bg27k-b b{font:700 12.5px/1.25 Manrope,sans-serif}',
    '.bg27k-b small{font:600 11px/1.25 Manrope,sans-serif;color:#A9A59D}',
    '.bg27k-b.on small{color:#E2C285}',
    '.bg27k-m{margin-top:8px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}',
    '.bg27k-c{display:flex;flex-direction:column;gap:4px;padding:7px;border:1px solid #232227;border-radius:12px;background:#18181A;color:#F2F0EB;cursor:pointer;transition:border-color .15s,background .15s}',
    '.bg27k-c:hover{border-color:#5A5560}',
    '.bg27k-c.on{border-color:#C9A45C;background:#1B1912}',
    '.bg27k-c .im{aspect-ratio:4/3;border-radius:8px;background:#F4F3F0;overflow:hidden}',
    '.bg27k-c .im img{width:100%;height:100%;object-fit:contain;display:block}',
    '.bg27k-c b{font:700 11px/1.2 Manrope,sans-serif;text-align:center}',
    '.bg27k-c small{font:600 10px/1.2 Manrope,sans-serif;color:#8E8A84;text-align:center}',
    '.bg27k-n{margin:8px 0 0;padding:7px 10px;border-radius:10px;background:#1B1912;border:1px solid #3A3426;color:#E2C285;font:600 11.5px/1.4 Manrope,sans-serif}',
    '.bg27k-w{margin:8px 0 0;padding:7px 10px;border-radius:10px;background:#1A1618;border:1px solid #42302F;color:#E4A9A2;font:600 11.5px/1.4 Manrope,sans-serif}',
    '.bg27k-i{margin:8px 0 0;color:#A9A59D;font:600 11.5px/1.4 Manrope,sans-serif}',
    '.bg50-b{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}',
    '.bg50-b button{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:9px;min-height:76px;padding:12px 6px 11px;border:1px solid #2A292E;border-radius:12px;background:#141416;color:#F2F0EB;cursor:pointer;transition:border-color .15s,background .15s}',
    '.bg50-b button:hover{border-color:#5A5560}.bg50-b button.on{border-color:#C9A45C;background:#1B1912;color:#E2C285}.bg50-b button:focus-visible{outline:2px solid #E2C285;outline-offset:2px}',
    '.bg50-b b{font:700 13px/1.2 Manrope,sans-serif}.bg50-b span{display:flex;gap:5px}',
    '.bg50-b i{position:relative;width:13px;height:24px;border:2px solid #8E8A84;border-radius:4px;box-sizing:border-box}.bg50-b i::before{content:"";position:absolute;left:50%;top:-5px;width:5px;height:3px;margin-left:-2.5px;border-radius:1px 1px 0 0;background:#8E8A84}',
    '.bg50-b .on i{border-color:#E2C285;background:linear-gradient(0deg,#C9A45C 70%,transparent 70%)}.bg50-b .on i::before{background:#E2C285}',
    '.bg27k-hide{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}',
    '@media(max-width:560px){.bg27k-m{grid-template-columns:repeat(3,minmax(0,1fr))}.bg27k-c b{font-size:10px}.bg27k-c small{display:none}}'
  ].join('');

  function css(){ if (document.getElementById('bg27k-css')) return; var s = document.createElement('style'); s.id = 'bg27k-css'; s.textContent = CSS; document.head.appendChild(s); }
  function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(n){ return Number(n).toLocaleString('tr-TR') + ' ₺'; }

  /* su an secili desen: once galeri basligi, sonra secici basligi, sonra url */
  function desen(){
    var a = api();
    var el = document.querySelector('.bg-gal-cap span') || document.querySelector('.bg-pp-h em');
    var nm = el ? (el.textContent || '').trim() : '';
    if (a && nm && a.SLUGOF[nm]) return a.SLUGOF[nm];
    return a ? a.curDesen() : 'line-black';
  }
  function imgUrl(f, ds){ var a = api(); return ((window.__bgXB && window.__bgXB[f]) || (a ? a.CDN : '')) + f + '/' + ds + '.webp'; }

  /* sayfadaki ikas kisisellestirme select'leri (Kumanda / Gozluk kaplamasi) */
  function nativeSels(){
    var out = [], ss = document.querySelectorAll('select');
    for (var i = 0; i < ss.length; i++) {
      var s = ss[i], hit = 0, goz = 0, bat = 0;
      for (var k = 0; k < s.options.length; k++) { var tx = s.options[k].text; if (tx.indexOf(NONE) === 0) hit = 1; if (BAT.test(tx)) bat = 1; if (/Goggles/.test(tx)) goz = 1; }
      if (bat) out.push({ sel: s, kind: 'bat' }); else if (hit) out.push({ sel: s, kind: goz ? 'goz' : 'kum' });
    }
    return out;
  }
  function itemsFor(sel){ return CAT.filter(function(r){ return !!optByText(sel, r.t); }); }
  function optByText(sel, txt){
    var ts = [].concat(txt);
    for (var j = 0; j < ts.length; j++) for (var i = 0; i < sel.options.length; i++) if (sel.options[i].text.trim() === ts[j]) return sel.options[i];
    return null;
  }
  function isT(r, txt){ return [].concat(r.t).indexOf(txt) >= 0; }
  function optNone(sel){
    for (var i = 0; i < sel.options.length; i++) if (sel.options[i].text.indexOf(NONE) === 0) return sel.options[i];
    return null;
  }
  function setSel(sel, opt){
    if (!opt) return;
    var set = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype, 'value').set;
    set.call(sel, opt.value);
    sel.dispatchEvent(new Event('input', { bubbles: true }));
    sel.dispatchEvent(new Event('change', { bubbles: true }));
  }
  function curText(sel){ if (!sel.value) return ''; var o = sel.options[sel.selectedIndex]; return o ? o.text.trim() : ''; }

  /* secim yapilmadan "Sepete Ekle"ye basilirsa: ikas sessizce yutuyor, biz uyaralim */
  function uyar(kind){
    var k = document.querySelector('.bg27k[data-kind="' + kind + '"]') || document.querySelector('.bg27k'); if (!k) return;
    var w = k.querySelector('.bg27k-w');
    if (!w) { w = document.createElement('p'); w.className = 'bg27k-w'; w.setAttribute('role', 'alert'); k.appendChild(w); }
    w.textContent = 'Sepete eklemek için önce ' + KIND[kind].what + ' seçimini yap.';
    k.classList.remove('bg-shake'); void k.offsetWidth; k.classList.add('bg-shake');
    k.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  document.addEventListener('click', function(e){
    if (!document.querySelector('.bg27k')) return;
    var miss = nativeSels().filter(function(x){ return !x.sel.value; })[0]; if (!miss) return;
    if (e.target.closest && e.target.closest('.bg27k')) return;
    var n = e.target, hit = 0;
    for (var i = 0; i < 5 && n; i++, n = n.parentElement) {
      if (/^Sepete Ekle(\s|·|$)/.test((n.textContent || '').trim())) { hit = 1; break; }
    }
    if (!hit) return;
    e.preventDefault(); e.stopImmediatePropagation();
    uyar(miss.kind);
  }, true);

  function extras(){ var t = 0; nativeSels().forEach(function(x){ var c = curText(x.sel); if (x.kind !== 'bat' && c && c.indexOf(NONE) !== 0) t += ekOf(c); }); return t; }
  function ekLabel(list, model){ if (model) return '+' + fmt(ekOf(model.n)); var v = list.map(function(r){ return ekOf(r.n); }); var lo = Math.min.apply(null, v), hi = Math.max.apply(null, v); return lo === hi ? '+' + fmt(lo) : '+' + fmt(lo) + '\'den'; }

  function renderBat(box, sel, no){
    var cur = curText(sel), cm = BAT.exec(cur), n = cm ? +cm[1] : 0, ops = [];
    for (var i = 0; i < sel.options.length; i++) { var m = BAT.exec(sel.options[i].text); if (m) ops.push([+m[1], sel.options[i]]); }
    ops.sort(function(a, b){ return a[0] - b[0]; });
    box.innerHTML = '<div class="bg27k-h"><span>' + no + '. Batarya adedi</span><em class="' + (n ? 'on' : '') + '">' + (n ? n + ' batarya' : 'Seçim zorunlu') + '</em></div>' +
      '<div class="bg50-b" role="group" aria-label="Kaç bataryan var?">' + ops.map(function(o){
        var ic = ''; for (var j = 0; j < o[0]; j++) ic += '<i></i>';
        return '<button type="button" data-n="' + o[0] + '" aria-pressed="' + (o[0] === n) + '" class="' + (o[0] === n ? 'on' : '') + '"><span aria-hidden="true">' + ic + '</span><b>' + o[0] + ' batarya</b></button>';
      }).join('') + '</div>' +
      (n ? '<p class="bg27k-n">Kutudan <b>' + n + ' batarya</b> için kaplama çıkar. Adet fiyatı değiştirmez.</p>' : '<p class="bg27k-i">Kaç bataryan varsa o kadar kaplama gönderiyoruz. Fiyat değişmez.</p>');
    box.onclick = function(e){
      var b = e.target.closest('button[data-n]'); if (!b) return; e.preventDefault();
      var o = ops.filter(function(x){ return x[0] === +b.getAttribute('data-n'); })[0]; if (o) setSel(sel, o[1]);
      setTimeout(function(){ box.removeAttribute('data-sig'); run(); }, 60);
    };
  }
  function render(box, sel, kind, no){
    if (kind === 'bat') return renderBat(box, sel, no);
    var K = KIND[kind], LIST = itemsFor(sel);
    var cur = curText(sel);
    var isNone = cur.indexOf(NONE) === 0;
    var model = null; LIST.forEach(function(r){ if (isT(r, cur)) model = r; });
    var withM = !!model;
    window.__bgKumEk = extras();   /* 00_main buton fiyatina ekler */
    var ds = desen();
    var h = '<div class="bg27k-h"><span>' + no + '. ' + K.h + '</span><em class="' + (cur ? 'on' : '') + '">' +
      (isNone ? K.none : model ? esc(model.n) : 'Seçim zorunlu') + '</em></div>';
    h += '<div class="bg27k-g">' +
      '<button type="button" class="bg27k-b' + (isNone ? ' on' : '') + '" data-k="none"><b>' + K.none + '</b><small>' + K.noneS + '</small></button>' +
      '<button type="button" class="bg27k-b' + (withM ? ' on' : '') + '" data-k="rc"><b>' + K.yes + '</b><small>' + ekLabel(LIST, model) + '</small></button>' +
      '</div>';
    if (withM) {
      h += '<div class="bg27k-m">' + LIST.map(function(r){
        return '<button type="button" class="bg27k-c' + (model && model.f === r.f ? ' on' : '') + '" data-m="' + r.f + '">' +
          '<span class="im"><img decoding="async" src="' + imgUrl(r.f, ds) + '" onerror="if(!this.dataset.fb){this.dataset.fb=1;this.src=this.src.replace(\'//cdn.jsdelivr\',\'//fastly.jsdelivr\')}" alt="' + esc(r.n + ' ' + ds) + ' kaplama"></span>' +
          '<b>' + esc(r.n) + '</b><small>' + esc(r.s) + '</small></button>';
      }).join('') + '</div>';
      var dv = api().cur(), ex = extras();
      h += '<p class="bg27k-n">' + K.note +
        (dv && dv.p ? '<br>Toplam <b>' + fmt(dv.p + ex) + '</b> · drone ' + fmt(dv.p) + ' + ek ' + fmt(ex) : '') + '</p>';
    } else if (!cur) {
      /* uyari yalniz secim yapilmadan sepete basilinca (uyar) cikar */
    }
    box.innerHTML = h;
    box.onclick = function(e){
      var b = e.target.closest('button'); if (!b) return;
      e.preventDefault();
      if (b.dataset.k === 'none') { setSel(sel, optNone(sel)); }
      else if (b.dataset.k === 'rc') { setSel(sel, optByText(sel, LIST[0].t)); }
      else if (b.dataset.m) { var r = LIST.filter(function(x){ return x.f === b.dataset.m; })[0]; if (r) setSel(sel, optByText(sel, r.t)); }
      setTimeout(function(){ box.removeAttribute('data-sig'); run(); }, 60);
    };
  }

  function run(){
    var a = api(); if (!a) return;
    var dev = a.cur();
    var list = nativeSels().sort(function(x, y){ return (x.kind === 'bat') - (y.kind === 'bat'); });   /* batarya hep sonda */
    if (!dev || dev.t !== 'D' || !list.length) { [].forEach.call(document.querySelectorAll('.bg27k'), function(b){ b.remove(); }); window.__bgKumEk = 0; return; }
    css();
    var sig0 = desen() + '|' + list.map(function(x){ return curText(x.sel); }).join('|');
    list.forEach(function(x, i){
      var sel = x.sel;
      /* yerli alani gizle, kendi kutumuzu yerine koy */
      var field = sel.closest('.pcz') || sel.parentElement;
      if (field && !field.classList.contains('bg27k-hide')) field.classList.add('bg27k-hide');
      /* ayni .pcz icinde birden fazla select olabilir: kutuyu tur'e gore bul, sirayla .pcz'nin onune koy */
      var box = document.querySelector('.bg27k[data-kind="' + x.kind + '"]');
      if (!box) {
        box = document.createElement('div'); box.className = 'bg27k'; box.setAttribute('data-kind', x.kind);
        (field.parentElement || field).insertBefore(box, field);
      }
      var all = document.querySelectorAll('.bg27k'), last = all[all.length - 1];
      if (x.kind === 'bat' && last !== box) last.parentNode.insertBefore(box, last.nextSibling);
      var sig = sig0 + '|' + i;
      if (box.getAttribute('data-sig') === sig) return;
      box.setAttribute('data-sig', sig);
      render(box, sel, x.kind, 2 + i);
    });
  }

  var q = false;
  function sch(){ if (q) return; q = true; setTimeout(function(){ q = false; try { run(); } catch (e) {} }, 150); }
  function go(){ sch(); new MutationObserver(sch).observe(document.documentElement, { childList: true, subtree: true }); setInterval(sch, 900); }
  if (document.readyState !== 'loading') setTimeout(go, 450); else document.addEventListener('DOMContentLoaded', function(){ setTimeout(go, 450); });
})();

/* ===== 14_imgfix.js ===== */
/* Gorsel yedekleme. jsDelivr buyuk agacli commit'teki bir dosyayi ilk kez cekerken yaklasik 6 istekte bir
   "Package size exceeded" (403) donuyor ve bu yaniti 60 sn onbellekte tutuyor; dosya GitHub'da duruyor.
   v56: eskiden once 1,2 sn bekleyip ayni adres yeniden deneniyordu (kartta 1,5-2 sn bos gorsel). Artik hemen
   GitHub raw kopyasina gecilir; o da olmazsa 1,2 sn sonra jsDelivr yeniden denenir. Bu iki adim bitene kadar etiketteki
   satir ici onerror calismaz (iki yedek birbirini ezmesin); ikisi de olmazsa sira ona gecer (or. kucuk onizleme -> tam boy). */
(function () {
  if (window.__bgImgFix) return; window.__bgImgFix = 1;
  var REPO = 'BedirhanAkyz/betaguard-onizleme';
  var RC = /^https:\/\/(?:cdn|fastly)\.jsdelivr\.net\/gh\/BedirhanAkyz\/betaguard-onizleme@([0-9a-f]+)\/([^?#]+)/;
  var RR = /^https:\/\/raw\.githubusercontent\.com\/BedirhanAkyz\/betaguard-onizleme\/([0-9a-f]+)\/([^?#]+)/;
  function key(u) { var m = RC.exec(u) || RR.exec(u); return m ? m[1] + '/' + m[2] : ''; }
  /* tuval icin yuklenen gorseller (ana sahne, urun sahnesi, karsilastirma) de ayni sirayi kullanir: once jsDelivr,
     olmazsa GitHub raw (her zaman var), en son jsDelivr'in diger agi */
  window.__bgAlts = function (u) {
    var m = RC.exec(u); if (!m) return [u];
    return [u, 'https://raw.githubusercontent.com/' + REPO + '/' + m[1] + '/' + m[2], 'https://fastly.jsdelivr.net/gh/' + REPO + '@' + m[1] + '/' + m[2]];
  };
  /* true: siradaki adresi biz denedik (olay burada kalsin); false: bizlik bir sey yok / adimlar bitti */
  function next(img, src) {
    var k = key(src); if (!k) return false;                       /* bizim depo degil */
    var cur = img.getAttribute('data-bgfix-k') || '', n = +(img.getAttribute('data-bgfix') || 0);
    if (k !== cur) { cur = k; n = 0; img.setAttribute('data-bgfix-k', k); }   /* baska bir gorsel istenmis: bastan */
    if (n >= 2) return false;
    img.setAttribute('data-bgfix', String(n + 1));
    if (img.srcset) img.removeAttribute('srcset');
    if (n === 0) img.src = 'https://raw.githubusercontent.com/' + REPO + '/' + k;
    else setTimeout(function () { if (img.getAttribute('data-bgfix-k') === cur && img.getAttribute('data-bgfix') === '2') img.src = 'https://cdn.jsdelivr.net/gh/' + REPO + '@' + k + '?r=1'; }, 1200);
    return true;
  }
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (!t || t.tagName !== 'IMG') return;
    if (next(t, t.currentSrc || t.src || '')) e.stopPropagation();
  }, true);
  /* dinleyici eklenmeden once kirilmis olanlari da yakala */
  function sweep() {
    var a = document.images;
    for (var i = 0; i < a.length; i++) {
      var im = a[i];
      if (im.complete && im.naturalWidth === 0 && !im.getAttribute('data-bgfix')) { var s = im.currentSrc || im.src || ''; if (s) next(im, s); }
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', sweep); else sweep();
  window.addEventListener('load', sweep);
})();

/* ===== 15_slider.js ===== */
/* v28: ana sayfa giris gorseli -> otomatik gecisli slider (kendi cekimlerimiz) */
(function () {
  if (window.__bgSlider) return; window.__bgSlider = 1;
  var B = 'https://cdn.jsdelivr.net/gh/BedirhanAkyz/betaguard-onizleme@ccda2a65/img/site/', B2 = 'https://cdn.jsdelivr.net/gh/BedirhanAkyz/betaguard-onizleme@be80079143a83e31b983e978b49a9b548c00f653/img/site/';
  var S = [
    ['hero7.webp', 'Yeşil kamuflaj mini drone kaplaması']
  ];
  var css = [
    '.bg-sl{position:relative;width:100%;aspect-ratio:1/1;max-height:620px;border-radius:20px;overflow:hidden;background:#141416}',
    '.bg-sl img{position:absolute;inset:0;width:100%!important;height:100%!important;max-height:none!important;aspect-ratio:auto!important;object-fit:cover;object-position:50% 50%;border-radius:0!important;opacity:0;transition:opacity .8s ease}',
    '.bg-sl img.on{opacity:1}',
    '.bg-sl-d{position:absolute;left:0;right:0;bottom:14px;display:flex;justify-content:center;gap:7px;z-index:2}',
    '.bg-sl-d button{width:8px;height:8px;padding:0;border:0;border-radius:99px;background:rgba(255,255,255,.45);cursor:pointer;transition:width .3s,background .3s}',
    '.bg-sl-d button.on{width:22px;background:#C9A45C}',
    '.bg-sl-a{position:absolute;top:50%;transform:translateY(-50%);z-index:2;width:38px;height:38px;border-radius:99px;border:0;background:rgba(14,14,15,.55);color:#F2F0EB;font-size:20px;line-height:38px;cursor:pointer;opacity:0;transition:opacity .2s}',
    '.bg-sl:hover .bg-sl-a{opacity:1}',
    '.bg-sl-a.l{left:12px}.bg-sl-a.r{right:12px}',
    '@media (max-width:640px){.bg-sl{border-radius:14px}.bg-sl-a{display:none}}'
  ].join('');
  function build() {
    if ((location.pathname === '/' || location.pathname === '') && window.__BG_SAHNE !== false) return;
    var r = document.querySelector('.bg-hero-r');
    if (!r || r.querySelector('.bg-sl')) return;
    if (!document.getElementById('bg-sl-css')) { var st = document.createElement('style'); st.id = 'bg-sl-css'; st.textContent = css; document.head.appendChild(st); }
    var box = document.createElement('div'); box.className = 'bg-sl';
    var h = '';
    S.forEach(function (s, i) { var st0 = s[0].replace('.webp', ''); h += '<img alt="' + s[1] + '" width="1200" height="1200" decoding="async" src="' + B2 + st0 + '-900.webp" srcset="' + B2 + st0 + '-640.webp 640w, ' + B2 + st0 + '-900.webp 900w" sizes="(max-width: 800px) 92vw, 620px"' + (i ? ' loading="lazy"' : ' fetchpriority="high"') + (i ? '' : ' class="on"') + '>'; });
    h += '<button class="bg-sl-a l" aria-label="Önceki">‹</button><button class="bg-sl-a r" aria-label="Sonraki">›</button><div class="bg-sl-d">';
    S.forEach(function (s, i) { h += '<button aria-label="' + (i + 1) + '. görsel"' + (i ? '' : ' class="on"') + '></button>'; });
    box.innerHTML = h + '</div>';
    r.innerHTML = ''; r.appendChild(box);
    var imgs = box.querySelectorAll('img'), dots = box.querySelectorAll('.bg-sl-d button'), cur = 0, t;
    function go(n) {
      n = (n + S.length) % S.length; if (n === cur) return;
      imgs[cur].classList.remove('on'); dots[cur].classList.remove('on');
      cur = n; imgs[cur].classList.add('on'); dots[cur].classList.add('on');
      var nx = imgs[(cur + 1) % S.length]; if (nx.loading === 'lazy') nx.loading = 'eager';
    }
    function play() { clearInterval(t); t = setInterval(function () { if (!document.hidden) go(cur + 1); }, 4500); }
    for (var i = 0; i < dots.length; i++) (function (i) { dots[i].onclick = function () { go(i); play(); }; })(i);
    box.querySelector('.l').onclick = function () { go(cur - 1); play(); };
    box.querySelector('.r').onclick = function () { go(cur + 1); play(); };
    var x0 = null;
    box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) { go(cur + (dx < 0 ? 1 : -1)); play(); } x0 = null; });
    if (S.length < 2) { box.querySelector('.bg-sl-d').style.display = 'none'; box.querySelectorAll('.bg-sl-a').forEach(function (b) { b.style.display = 'none'; }); return; }
    imgs[1].loading = 'eager';
    play();
  }
  build();
  new MutationObserver(build).observe(document.documentElement, { childList: true, subtree: true });
})();

/* ===== 16_yorumlar.js ===== */
/* v30: musteri yorumlari. Toplama Lehte (urun-yorumlari.com) ile: satin alma sonrasi e-posta daveti, fotografli, manuel onay. Ana sayfa vitrin + Lehte widget koyu tema. */
(function () {
  if (window.__bgRev) return; window.__bgRev = 1;
  var IMG = 'https://cdn.jsdelivr.net/gh/BedirhanAkyz/betaguard-onizleme@main/img/yorum/';
  /* [gorsel dosyasi ('' = gorselsiz), isim, sehir, yorum, cihaz/desen (opsiyonel)] */
  var R = [];
  var css = [
    '[data-bg-rev]{display:block;width:100%;padding:56px 0 24px;color:#F2F0EB}',
    '.bg-rev-in{width:100%;max-width:1500px;margin:0 auto;padding:0 24px;box-sizing:border-box}',
    '.bg-rev-top{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap;margin-bottom:24px}',
    '.bg-rev-top h2{margin:8px 0 0;font:italic 900 40px/1.05 Archivo,sans-serif;color:#F2F0EB}',
    '.bg-rev-top p{margin:10px 0 0;font:400 15px/1.6 Manrope,sans-serif;color:#A9A59D;max-width:560px}',
    '.bg-rev-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px}',
    '.bg-rev-c{background:#161618;border:1px solid #26262A;border-radius:18px;overflow:hidden;display:flex;flex-direction:column}',
    '.bg-rev-c img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block;background:#1E1E21}',
    '.bg-rev-b{padding:16px 18px 18px;display:flex;flex-direction:column;gap:10px;flex:1}',
    '.bg-rev-t{margin:0;font:400 15px/1.6 Manrope,sans-serif;color:#E4E1DA}',
    '.bg-rev-w{margin-top:auto;font:700 14px/1.3 Manrope,sans-serif;color:#F2F0EB}',
    '.bg-rev-w span{display:block;font-weight:500;font-size:13px;color:#8F8B83;margin-top:3px}',
    '.bg-rev-e{border:1px dashed #3A3A3F;border-radius:18px;padding:28px;text-align:center;font:400 15px/1.6 Manrope,sans-serif;color:#A9A59D}',
    '@media (max-width:800px){.bg-rev-in{padding:0 16px}.bg-rev-top h2{font-size:30px}}'
  ].join('');
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* Lehte widget (shadow DOM) koyu tema uyumu */
  var UYCSS = ':host{color:#F2F0EB!important;--uy-primary:#C9A45C;--uy-font:Manrope,sans-serif}' +
    '.head h2{font-family:Archivo,sans-serif;font-style:italic;font-weight:900;color:#F2F0EB}' +
    '.cta:hover{color:#0E0E0F!important}' +
    '.note,.reply{background:#1E1E21!important;color:#C9C5BD!important}' +
    '.top,.review{border-color:#26262A!important}' +
    'select{background:#161618!important;color:#F2F0EB!important;border-color:#2E2E33!important}' +
    '.date,.vlabel{color:#8F8B83!important}.imported{background:#26262A!important;color:#A9A59D!important}' +
    '.media img{border-color:#2E2E33!important}.av{color:#0E0E0F!important}';
  function uy() {
    var all = document.querySelectorAll('body *');
    for (var i = 0; i < all.length; i++) {
      var r = all[i].shadowRoot;
      if (!r || r.querySelector('#bg-uy') || !r.querySelector('.wrap')) continue;
      var st = document.createElement('style'); st.id = 'bg-uy'; st.textContent = UYCSS; r.appendChild(st);
    }
  }
  function build() {
    if (location.pathname !== '/') { var o = document.querySelector('[data-bg-rev]'); if (o) o.remove(); return; }
    if (!R.length) { var e0 = document.querySelector('[data-bg-rev]'); if (e0) e0.remove(); return; }
    if (document.querySelector('[data-bg-rev]')) return;
    var faq = document.querySelector('[data-bg-faq]');
    if (!faq || !faq.parentNode) return;
    if (!document.getElementById('bg-rev-css')) { var st = document.createElement('style'); st.id = 'bg-rev-css'; st.textContent = css; document.head.appendChild(st); }
    var s = document.createElement('section'); s.setAttribute('data-bg-rev', '1');
    var h = '<div class="bg-rev-in"><div class="bg-rev-top"><div><h2>Müşteri yorumları</h2>' +
      '<p>Yorumlar yalnızca gerçek alıcılardan gelir: siparişin kargoya verildikten 3 gün sonra e-postana gelen davetle, fotoğraflı yorumunu bırakabilirsin. Her yorum onaylandıktan sonra yayınlanır.</p></div>' +
      '</div>';
    if (R.length) {
      h += '<div class="bg-rev-g">';
      R.forEach(function (r) {
        h += '<div class="bg-rev-c">' + (r[0] ? '<img loading="lazy" alt="' + esc(r[1]) + ' - Betaguard kaplama" src="' + IMG + esc(r[0]) + '">' : '') +
          '<div class="bg-rev-b"><p class="bg-rev-t">“' + esc(r[3]) + '”</p><div class="bg-rev-w">' + esc(r[1]) +
          '<span>' + esc(r[2]) + (r[4] ? ' · ' + esc(r[4]) : '') + '</span></div></div></div>';
      });
      h += '</div>';
    } else {
      h += '<div class="bg-rev-e">İlk yorumlar yakında burada olacak. Her ürün sayfasında o cihaza ait onaylı yorumları da görebilirsin.</div>';
    }
    s.innerHTML = h + '</div>';
    faq.parentNode.insertBefore(s, faq);
  }
  build(); uy();
  var uq = 0;
  new MutationObserver(function () { build(); if (!uq) { uq = 1; setTimeout(function () { uq = 0; uy(); }, 300); } }).observe(document.documentElement, { childList: true, subtree: true });
})();

/* ===== 17_seo.js ===== */
/* v30: SEO - H1 olmayan sayfalarda ana basligi H1 yap, alt'i bos gorsellere anlamli alt ver. */
(function () {
  if (window.__bgSeo) return; window.__bgSeo = 1;
  function txt(e) { return (e && (e.innerText || e.textContent) || '').replace(/\s+/g, ' ').trim(); }
  function unwrapH1(h) { var p = h.parentNode; while (h.firstChild) p.insertBefore(h.firstChild, h); p.removeChild(h); }
  /* sayfanin asil basligi en buyuk yazi degilse (SSS: ustte 32 px "Kargo" bolumu var) dogru metni sec */
  var PREF = { '/pages/sss': /^sık sorulan sorular$/i }, MADE = {};
  function h1() {
    /* urun sayfasi: urun adi H1 olmali; gizli ya da baska H1'leri kaldir */
    var pt = document.querySelector('[data-bg-ptitle]');
    if (pt && pt.offsetHeight) {
      [].forEach.call(document.querySelectorAll('h1[data-bg-h1]'), function (x) { if (!pt.contains(x)) unwrapH1(x); });
      if (!pt.querySelector('h1')) { var hp = document.createElement('h1'); hp.setAttribute('data-bg-h1', '1'); hp.style.cssText = 'font:inherit;margin:0;padding:0;color:inherit;letter-spacing:inherit;text-transform:inherit;line-height:inherit'; while (pt.firstChild) hp.appendChild(pt.firstChild); pt.appendChild(hp); }
      return;
    }
    /* gorunmeyen H1 sayilmaz */
    [].forEach.call(document.querySelectorAll('h1[data-bg-h1]'), function (x) { if (!x.offsetHeight) unwrapH1(x); });
    if (document.querySelector('h1')) return;
    /* v56: aday yalniz GORUNEN metin olabilir. Onceden kapali mobil menu cekmecesindeki (.overlay) 34 px'lik gizli baslik
       seciliyordu; 31_blog cekmecedeki H1'i div'e cevirdigi icin ikisi birbirini bozuyor, H1'siz sayfalarda (SSS, KVKK, kargo,
       iade, giris...) yarim saniyede bir ic ice yeni bir div ekleniyordu (sonsuz dongu). */
    var pth = location.pathname.replace(/\/$/, ''), pf = PREF[pth];
    /* emniyet: ayni sayfada 8 sn icinde 4 kez H1 uretildiyse baska bir sey onu bozuyordur; dur */
    var now = Date.now(), mk = (MADE[pth] || []).filter(function (x) { return now - x < 8000; }); MADE[pth] = mk;
    if (mk.length >= 4) return;
    var best = null, bs = 0, vw = window.innerWidth || document.documentElement.clientWidth || 0;
    var all = document.querySelectorAll('#app div,#app p,#app span,main div,main p,main span');
    for (var i = 0; i < all.length; i++) {
      var e = all[i];
      if (e.childElementCount > 2 || e.closest('header,footer,nav,a,button,[data-bg-rev],[data-bg-faq],.overlay,[class*="overlay"],[data-bg-was-h1]')) continue;
      var t = (e.innerText || '').replace(/\s+/g, ' ').trim(); if (t.length < 3 || t.length > 120) continue;
      var r = e.getBoundingClientRect(); if (!r.width || !r.height || r.top + scrollY > 1400 || r.right <= 0 || (vw && r.left >= vw)) continue;
      var fs = parseFloat(getComputedStyle(e).fontSize) || 0;
      if (pf && fs >= 18 && pf.test(t)) { best = e; bs = 99; break; }
      if (fs > bs) { bs = fs; best = e; }
    }
    if (!best || bs < 24) return;
    mk.push(now);
    var h = document.createElement('h1'); h.setAttribute('data-bg-h1', '1');
    h.style.cssText = 'font:inherit;margin:0;padding:0;color:inherit;letter-spacing:inherit;text-transform:inherit;line-height:inherit';
    while (best.firstChild) h.appendChild(best.firstChild);
    best.appendChild(h);
  }
  function alts() {
    var im = document.querySelectorAll('img:not([alt]),img[alt=""]');
    for (var i = 0; i < im.length; i++) {
      var g = im[i], a = '';
      if (g.closest('[aria-hidden=true]')) continue;
      var card = g.closest('.bg-pp-card');
      if (card) a = txt(card) + ' desen kaplama';
      else {
        var c = g.closest('a,figure,li,[class*=card]');
        a = c ? txt(c).slice(0, 80) : '';
        if (!a) { var m = (g.getAttribute('src') || '').match(/img\/([a-z0-9-]+)\/([a-z0-9-]+)\.webp/); if (m) a = m[1].replace(/^(kamera|lens|drone|gimbal|aksiyon)-/, '').replace(/-/g, ' ') + ' ' + m[2] + ' kaplama'; }
        if (!a) a = 'Betaguard kaplama';
      }
      g.setAttribute('alt', a);
    }
  }
  function names() {
    var L = document.querySelectorAll('a[href]:not([aria-label]),button:not([aria-label])');
    for (var i = 0; i < L.length; i++) {
      var e = L[i]; if (txt(e) || e.querySelector('img[alt]:not([alt=""])')) continue;
      var h = (e.getAttribute('href') || '').toLowerCase(), n = '';
      if (/account|login|hesab/.test(h)) n = 'Hesabım'; else if (/cart|sepet/.test(h)) n = 'Sepet'; else if (/search|arama/.test(h)) n = 'Ara';
      else if (/favori|wishlist/.test(h)) n = 'Favoriler'; else if (/wa\.me|whatsapp/.test(h)) n = 'WhatsApp'; else if (/instagram/.test(h)) n = 'Instagram';
      else if (h === '/' ) n = 'Ana sayfa'; else if (h === '#' || h === '') n = 'Menü'; else if (e.tagName === 'BUTTON') { var c = String(e.className); n = /close|kapat/i.test(c) ? 'Kapat' : /menu|burger/i.test(c) ? 'Menü' : ''; }
      if (n) e.setAttribute('aria-label', n);
    }
  }
  var q = 0;
  function run() { if (q) return; q = 1; setTimeout(function () { q = 0; try { h1(); alts(); names(); } catch (e) {} }, 400); }
  run();
  new MutationObserver(run).observe(document.documentElement, { childList: true, subtree: true });
})();

/* ===== 18_sahne.js ===== */
/* v34: ana sayfa sahnesi - tek cihaz (Sony A7R V) gercek 3D govde (6 cephe fotografindan, three.js), kaplama gecisi, desen secimi */
(function () {
  if (window.__bgSahne) return; window.__bgSahne = 1;
  if (window.__BG_SAHNE === false) return;
  var CDN = 'https://cdn.jsdelivr.net/gh/BedirhanAkyz/betaguard-onizleme@bc40ff841f042972d4aaf028dec4e22172584049/img/';
  var WA = 'https://wa.me/905353211911';
  var P = [
    ['royal-gold', 'Royal Gold', '201,164,92'], ['royal-navy', 'Royal Navy', '43,93,122'], ['royal-black', 'Royal Black', '120,130,140'],
    ['carbon', 'Carbon', '130,130,140'],
    ['tactical-black', 'Tactical Black', '110,110,118'], ['tactical-grey', 'Tactical Grey', '160,158,150'], ['tactical-green', 'Tactical Green', '90,165,72'], ['tactical-blue', 'Tactical Blue', '20,117,206'], ['tactical-red', 'Tactical Red', '198,20,28'],
    ['hexagonal-silver', 'Hexagonal Silver', '150,160,170'], ['hexagonal-blue', 'Hexagonal Blue', '20,90,190'], ['hexagonal-green', 'Hexagonal Green', '40,110,80'], ['hexagonal-red', 'Hexagonal Red', '192,40,58'],
    ['topografik-black', 'Topografik Black', '200,200,200'], ['topografik-white', 'Topografik White', '160,160,160'], ['topografik-navy', 'Topografik Navy', '40,90,170'], ['topografik-blue', 'Topografik Blue', '90,150,220'], ['topografik-green', 'Topografik Green', '120,170,130'], ['topografik-red', 'Topografik Red', '220,110,120'],
    ['line-black', 'Line Black', '150,150,150'], ['line-white', 'Line White', '200,205,210'], ['line-navy', 'Line Navy', '70,90,120'], ['line-blue', 'Line Blue', '0,96,202'], ['line-cyan', 'Line Cyan', '15,180,200'], ['line-red', 'Line Red', '208,26,44'],
    ['nexus-white', 'Nexus White', '200,200,200'], ['nexus-blue', 'Nexus Blue', '30,100,200'], ['nexus-cyan', 'Nexus Cyan', '31,181,201'], ['nexus-red', 'Nexus Red', '190,30,40'],
    ['mono-black', 'Mono Black', '90,90,100'], ['mono-white', 'Mono White', '232,230,224'], ['mono-red', 'Mono Red', '160,30,36'], ['mono-blue', 'Mono Blue', '3,71,152'], ['mono-green', 'Mono Green', '70,95,75'], ['mono-yellow', 'Mono Yellow', '226,182,0'], ['mono-orange', 'Mono Orange', '226,98,10'], ['mono-pink', 'Mono Pink', '231,119,175'], ['mono-brown', 'Mono Brown', '125,71,33'],
    ['lego', 'Lego', '233,152,4']
  ];
  var BYS = {}; P.forEach(function (p, i) { BYS[p[0]] = i; });
  var FEAT = ['royal-gold', 'carbon', 'topografik-navy', 'tactical-black', 'nexus-cyan', 'hexagonal-red', 'line-cyan', 'mono-white', 'royal-navy', 'tactical-green', 'line-red', 'mono-orange'];
  /* v51: ortak vitrin listesi 12_v26'dan gelir (satis verisine gore, tukenen desen cikmis halde); yoksa yukaridaki yedek */
  try { if (window.__BG && window.__BG.featured && window.__BG.featured.length === FEAT.length) FEAT = window.__BG.featured.slice(); } catch (e) {}
  function bgOut(s) { try { return !!(window.__BG && window.__BG.out && window.__BG.out(s)); } catch (e) { return false; } }
  var LIMITED = { 'line-red': 1, 'nexus-red': 1 };
  var NOBARE = { 'kamera-sony-alpha-a6300': 1, 'kamera-canon-eos-50d': 1 };
  var TABS = [['K', 'Kamera', 'kamera-sony-alpha-a7r-v'], ['L', 'Lens', 'lens-sony-fe-24-70mm-f2-8-gm-ii'], ['D', 'Drone', 'drone-dji-mini-4-pro'], ['G', 'Gimbal', 'gimbal-dji-rs-4'], ['A', 'Aksiyon', 'aksiyon-kamera-dji-osmo-pocket-3']];
  var FALLBACK = { 'kamera-sony-alpha-a7r-v': { s: 'sony-alpha-a7r-v-kaplama', t: 'K', b: 'Sony', m: 'Alpha A7R V', f: 'kamera-sony-alpha-a7r-v' }, 'kamera-sony-alpha-a7-mark-iv': { s: 'sony-alpha-a7-iv-kaplama', t: 'K', b: 'Sony', m: 'Alpha A7 IV', f: 'kamera-sony-alpha-a7-mark-iv' }, 'lens-sony-fe-24-70mm-f2-8-gm-ii': { s: 'sony-fe-24-70mm-f2-8-gm-ii-lens-kaplama', t: 'L', b: 'Sony', m: 'FE 24-70mm f2.8 GM II', f: 'lens-sony-fe-24-70mm-f2-8-gm-ii' }, 'drone-dji-mini-4-pro': { s: 'dji-mini-4-pro-kaplama', t: 'D', b: 'DJI', m: 'Mini 4 Pro', f: 'drone-dji-mini-4-pro' } };
  var GHOST = { K: 'KAMERAN', L: 'LENSİN', D: 'DRONUN', G: 'GİMBALİN', A: 'KAMERAN' };
  var TYPEN = { K: 'Kamera', L: 'Lens', D: 'Drone', G: 'Gimbal', A: 'Aksiyon kamera' };
  var D3 = 'kamera-sony-alpha-a7r-v', A3 = 'https://cdn.jsdelivr.net/gh/BedirhanAkyz/betaguard-onizleme@9137e3dd/img/3d/a7rv/';
  var THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js';
  var PV = /[?&]onizleme=/.test(location.search);
  var RM = false; try { RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  function devs() { return window.__bgDevices || []; }
  function byDir(f) { var L = devs(); for (var i = 0; i < L.length; i++) if (L[i].f === f) return L[i]; return FALLBACK[f] || null; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function roman(s) { return s.replace(/\b(vi|v|iv|iii|ii)\b/g, function (r) { return { ii: '2', iii: '3', iv: '4', v: '5', vi: '6' }[r]; }); }
  function find(q) {
    if (window.__bg26 && window.__bg26.find) { if (!String(q || '').trim()) return []; return window.__bg26.find(q).slice(0, 7); }   /* v50: ortak alaka sirali arama */
    q = roman(String(q || '').toLowerCase().replace(/\bmark\s*/g, '')).trim();
    var toks = q.split(/\s+/).filter(Boolean).map(function (t) { return t.replace(/[^a-z0-9.]/g, ''); }).filter(Boolean);
    if (!toks.length) return [];
    return devs().filter(function (d) { var k = d.key || (d.b + ' ' + d.m).toLowerCase(); return toks.every(function (t) { return k.indexOf(t) >= 0 || k.indexOf(t.replace(/\./g, '')) >= 0; }); }).slice(0, 7);
  }

  var G = '#C9A45C';
  var css = [
    '[data-bg-top] .bg-hero{display:none!important}',
    '.bgs{position:relative;width:min(1452px,calc(100% - 48px));margin:28px auto 0;border:1px solid #1E1E21;border-radius:28px;overflow:hidden;color:#F2F0EB;box-sizing:border-box;--g:201,164,92;--mx:50%;--my:55%;background:radial-gradient(42% 52% at var(--mx) var(--my),rgba(var(--g),.16),rgba(var(--g),.04) 55%,transparent 75%),radial-gradient(120% 90% at 50% 0%,#151517 0%,#0E0E0F 60%);transition:background-color .8s}',
    '.bgs *{box-sizing:border-box}',
    '.bgs-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}',
    '.bgs-gr{display:grid;grid-template-columns:minmax(300px,1fr) minmax(0,1.55fr) minmax(220px,.75fr);grid-template-areas:"l1 c r" "l2 c r" "ch ch ch";column-gap:28px;padding:44px 44px 30px}',
    '.bgs-l1{grid-area:l1;align-self:end;display:flex;flex-direction:column;gap:16px;position:relative;z-index:2}',
    '.bgs-l2{grid-area:l2;align-self:start;display:flex;flex-direction:column;gap:18px;margin-top:18px;position:relative;z-index:3}',
    '.bgs-tag{font:700 12px/1 Manrope,sans-serif;letter-spacing:.22em;color:' + G + '}',
    '.bgs h1{margin:0;font:italic 900 clamp(40px,4.2vw,66px)/.98 Archivo,sans-serif!important;letter-spacing:-.01em;color:#F2F0EB}',
    '.bgs-p{margin:0;font-size:16px;line-height:1.6;color:#B9B5AD;max-width:440px}',
    '.bgs-f{position:relative}',
    '.bgs-f label{display:block;font:700 13px Manrope,sans-serif;color:#F2F0EB;margin-bottom:8px}',
    '.bgs-f input{width:100%;background:#0E0E0F!important;border:1px solid #3A383F!important;border-radius:14px;padding:15px 16px 15px 44px;color:#F2F0EB!important;font:500 16px Manrope,sans-serif;outline:none;transition:border-color .2s}',
    '.bgs-f input:focus{border-color:' + G + '!important}',
    '.bgs-f svg.i{position:absolute;left:15px;bottom:16px;width:18px;height:18px;stroke:#8E8A83;fill:none;stroke-width:2;stroke-linecap:round;pointer-events:none}',
    '.bgs-sg{position:absolute;left:0;right:0;top:calc(100% + 6px);background:#141416;border:1px solid #3A383F;border-radius:14px;overflow:hidden;z-index:40;display:none;box-shadow:0 20px 40px rgba(0,0,0,.5)}',
    '.bgs-sg button{display:flex;width:100%;align-items:baseline;gap:8px;padding:12px 16px;border:0;background:transparent;color:#D9D5CD;font:500 15px Manrope,sans-serif;text-align:left;cursor:pointer}',
    '.bgs-sg button:hover,.bgs-sg button.on{background:#1E1E21;color:#fff}',
    '.bgs-sg b{color:#F2F0EB}.bgs-sg small{margin-left:auto;color:#8E8A83;font-size:12px}',
    '.bgs-msg{font-size:14px;color:#A3A09A;min-height:20px}.bgs-msg b{color:#7CD3A0}.bgs-msg a{color:#E2C285}',
    '.bgs-btns{display:flex;flex-wrap:wrap;gap:12px}',
    '.bgs-pill{display:inline-flex;align-items:center;min-height:48px;padding:0 24px;border-radius:999px;font:700 15px Manrope,sans-serif;text-decoration:none!important;transition:background .2s,color .2s,border-color .2s}',
    '.bgs-pill.g{background:' + G + ';color:#0E0E0F!important}.bgs-pill.g:hover{background:#E2C285}',
    '.bgs-pill.o{border:1px solid #4A4850;color:#F2F0EB!important}.bgs-pill.o:hover{border-color:' + G + '}',
    '.bgs-c{grid-area:c;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:0}',
    '.bgs-gh::before{content:attr(data-t)}.bgs-gh{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);font:italic 900 clamp(84px,10.5vw,190px)/.9 Archivo,sans-serif;letter-spacing:-.02em;white-space:nowrap;color:transparent;-webkit-text-stroke:1.5px rgba(226,194,133,.2);pointer-events:none;user-select:none;transition:opacity .4s}',
    '.bgs-st{position:relative;z-index:2;width:min(560px,100%);aspect-ratio:1/1;touch-action:pan-y;user-select:none;-webkit-user-select:none}',
    '.bgs-fl{position:absolute;inset:0;animation:bgsF 6s ease-in-out infinite}',
    '@keyframes bgsF{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}',
    '.bgs-dv{position:absolute;inset:0;transition:transform .35s ease,opacity .18s ease;will-change:transform;filter:drop-shadow(0 34px 34px rgba(0,0,0,.65))}',
    '.bgs-cv{position:absolute;inset:0;width:100%!important;height:100%!important;display:block}',
    '.bgs-bare{position:absolute;inset:0;width:100%!important;height:100%!important;max-width:none!important;object-fit:contain;display:block;border-radius:0!important;pointer-events:none}',
    '.bgs-bare{clip-path:inset(0 50% 0 0);opacity:0;transition:opacity .3s}',
    '.bgs.cmp .bgs-bare{opacity:1}',
    '.bgs-hd{position:absolute;top:10%;bottom:10%;left:50%;width:2px;margin-left:-1px;background:' + G + ';box-shadow:0 0 12px rgba(201,164,92,.7);opacity:0;pointer-events:none;transition:opacity .3s;z-index:3}',
    '.bgs-hd i{position:absolute;top:50%;left:50%;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:#0E0E0F;border:2px solid ' + G + ';display:flex;align-items:center;justify-content:center;color:#E2C285;font:700 16px/1 Manrope,sans-serif;font-style:normal;cursor:ew-resize;pointer-events:auto}',
    '.bgs.cmp .bgs-hd{opacity:1}',
    '.bgs-lb{position:absolute;top:6%;font:800 11px/1 Manrope,sans-serif;letter-spacing:.18em;color:#A3A09A;opacity:0;transition:opacity .3s}.bgs-lb.l{left:4%}.bgs-lb.r{right:4%;color:#E2C285}.bgs.cmp .bgs-lb{opacity:1}',
    '.bgs-pd{position:relative;z-index:1;width:min(460px,86%);height:64px;margin-top:-110px;transition:margin-top .35s ease}',
    '.bgs-pd:before{content:"";position:absolute;left:0;right:0;top:0;height:58px;border-radius:50%;background:radial-gradient(ellipse at 50% 30%,#2A292E 0%,#161618 55%,#0E0E0F 82%);border-top:1px solid rgba(226,194,133,.55);box-shadow:0 -4px 34px rgba(var(--g),.35),inset 0 10px 24px rgba(226,194,133,.07)}',
    '.bgs-pd:after{content:"";position:absolute;left:8%;right:8%;top:50px;height:16px;border-radius:50%;background:radial-gradient(closest-side,rgba(var(--g),.45),transparent)}',
    '.bgs-cmpb{position:relative;z-index:3;margin-top:6px;display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:0 16px;border-radius:999px;border:1px solid #3A383F;background:rgba(20,20,22,.8);color:#F2F0EB;font:700 13px Manrope,sans-serif;cursor:pointer;transition:border-color .2s,background .2s}',
    '.bgs-cmpb:hover{border-color:' + G + '}.bgs.cmp .bgs-cmpb{background:' + G + ';color:#0E0E0F;border-color:' + G + '}',
    '.bgs-r{grid-area:r;align-self:center;display:flex;flex-direction:column;gap:18px;position:relative;z-index:2}',
    '.bgs-tb{display:flex;flex-wrap:wrap;gap:6px}',
    '.bgs-tb button{min-height:38px;padding:0 14px;border-radius:999px;border:1px solid #3A383F;background:transparent;color:#F2F0EB;font:700 13px Manrope,sans-serif;cursor:pointer;transition:background .2s,color .2s,border-color .2s}',
    '.bgs-tb button.on{background:' + G + ';border-color:' + G + ';color:#0E0E0F}',
    '.bgs-k{display:flex;flex-direction:column;gap:6px}',
    '.bgs-k span{font:700 11px/1 Manrope,sans-serif;letter-spacing:.2em;color:#8E8A83}',
    '.bgs-k strong{font:700 18px/1.25 Manrope,sans-serif;color:#F2F0EB}',
    '.bgs-k em{font:italic 900 30px/1.05 Archivo,sans-serif;color:#E2C285}',
    '.bgs-k small{font-size:13px;color:#A3A09A}',
    '.bgs-lim{display:inline-block;margin-left:8px;vertical-align:middle;padding:3px 7px;border-radius:5px;border:1px solid ' + G + ';font:800 10px/1 Manrope,sans-serif;letter-spacing:.12em;color:#E2C285;font-style:normal}',
    '.bgs-go{font:700 15px Manrope,sans-serif;color:#E2C285!important;text-decoration:none!important}.bgs-go:hover{color:#F2F0EB!important}',
    '.bgs-ch{grid-area:ch;display:flex;align-items:center;justify-content:center;gap:12px;margin-top:22px;position:relative;z-index:2}',
    '.bgs-cl{display:flex;flex-wrap:wrap;justify-content:center;gap:9px;max-width:980px}',
    '.bgs-cl button{width:44px;height:44px;padding:3px;border-radius:50%;border:2px solid #3A383F;background:#0E0E0F;cursor:pointer;transition:transform .2s,border-color .2s}',
    '.bgs-cl button:hover{transform:translateY(-3px)}.bgs-cl button.on{border-color:#E2C285}',
    '.bgs-cl button img{width:100%!important;height:100%!important;border-radius:50%!important;object-fit:cover;display:block}',
    '.bgs-cl button.x{display:none}.bgs.all .bgs-cl button.x{display:block}',
    '.bgs-ar{flex:0 0 auto;width:46px;height:46px;min-width:46px;max-width:46px;padding:0!important;display:inline-flex!important;align-items:center;justify-content:center;box-sizing:border-box;line-height:0;border-radius:50%;border:1px solid #3A383F;background:#141416;color:#F2F0EB;font:700 18px/1 Manrope,sans-serif;cursor:pointer}',
    '.bgs-ar svg{display:block;pointer-events:none}',
    '.bgs-ar:hover{border-color:' + G + '}',
    '.bgs-more{width:auto!important;padding:0 14px!important;border-radius:999px!important;font:700 12px Manrope,sans-serif;color:#E2C285;white-space:nowrap}',
    '@media (max-width:1100px){.bgs-gr{grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);grid-template-areas:"l1 c" "l2 c" "r r" "ch ch"}.bgs-r{flex-direction:row;flex-wrap:wrap;align-items:flex-end;margin-top:18px}}',
    '@media (max-width:760px){.bgs{width:calc(100% - 24px);margin-top:14px;border-radius:20px}.bgs-gr{display:flex;flex-direction:column;padding:26px 16px 22px}.bgs-l1{order:1}.bgs-c{order:2;margin-top:6px}.bgs-ch{order:3;margin-top:10px}.bgs-r{order:4;flex-direction:column;align-items:stretch;gap:12px;margin-top:16px;min-width:0;width:100%}.bgs-ch,.bgs-c,.bgs-l1,.bgs-l2{min-width:0;width:100%}.bgs-tb{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}.bgs-tb::-webkit-scrollbar{display:none}.bgs-tb button{flex:0 0 auto}.bgs-l2{order:5;margin-top:22px}.bgs h1{font-size:40px!important}.bgs-gh{font-size:76px}.bgs-ar{display:none}.bgs-cl{flex-wrap:nowrap;overflow-x:auto;justify-content:flex-start;padding:4px 2px 8px;max-width:100%;scrollbar-width:none}.bgs-cl::-webkit-scrollbar{display:none}.bgs-cl button{flex:0 0 auto}.bgs.all .bgs-cl{flex-wrap:wrap;justify-content:center}.bgs-k em{font-size:26px}}',
    '.bgs-3d{position:absolute;inset:0;width:100%!important;height:100%!important;display:block;cursor:grab;touch-action:pan-y}',
    '.bgs.drg .bgs-3d{cursor:grabbing}',
    '.bgs.is3d .bgs-cv{visibility:hidden}',
    '.bgs.is3d .bgs-dv{transform:none!important;filter:drop-shadow(0 30px 30px rgba(0,0,0,.6))}',
    '.bgs-3dh{display:none;font:700 11px/1 Manrope,sans-serif;letter-spacing:.14em;color:#8E8A83}.bgs.is3d .bgs-3dh{display:block}',
    '@media (prefers-reduced-motion:reduce){.bgs-fl{animation:none}}'
  ].join('');

  var MORE = '+27 desen';
  function chipsHTML() {
    var feat = {}; FEAT.forEach(function (s) { feat[s] = 1; });
    /* v51: tukenen desen sahnede gosterilmez ("Bu kombinasyonu incele" sepete eklenemeyen bir desene goturmesin) */
    var order = FEAT.concat(P.map(function (p) { return p[0]; }).filter(function (s) { return !feat[s] && !bgOut(s); }));
    MORE = '+' + (order.length - FEAT.length) + ' desen';
    return order.map(function (s) {
      var p = P[BYS[s]];
      return '<button type="button" data-p="' + s + '" class="' + (feat[s] ? '' : 'x') + '" aria-label="' + esc(p[1]) + (LIMITED[s] ? ' (limited)' : '') + ' desenini göster" aria-pressed="false"><img alt="" loading="lazy" decoding="async" width="40" height="40" src="' + 'https://cdn.jsdelivr.net/gh/BedirhanAkyz/betaguard-onizleme@be80079143a83e31b983e978b49a9b548c00f653/img/site/desen/' + s + '.webp"></button>';
    }).join('') + '<button type="button" class="bgs-more" aria-expanded="false">' + MORE + '</button>';
  }

  function html() {
    return '<div class="bgs-gr">' +
      '<div class="bgs-l1"><span class="bgs-tag">CİHAZA ÖZEL ÜRETİM KAPLAMA</span>' +
        '<h1><span class="bgs-sr">Kamera, lens ve drone kaplama: </span>Ekipmanını koru.<br>Tarzını yansıt.</h1></div>' +
      '<div class="bgs-l2"><p class="bgs-p">Kamera, lens, drone ve gimbal kaplamaları. Her siparişi cihazının ölçüsüne göre üretiyoruz. Kolay uygulanır, söktüğünde iz bırakmaz.</p>' +
        '<div class="bgs-btns"><a class="bgs-pill g" href="/betaguard-kaplama">Serileri keşfet</a><a class="bgs-pill o" href="#bg-find">Kategoriler</a></div></div>' +
      '<div class="bgs-c"><div class="bgs-gh" aria-hidden="true" data-t="KAMERAN"></div>' +
        '<div class="bgs-st"><div class="bgs-fl"><div class="bgs-dv">' +
          '<canvas class="bgs-cv" width="1000" height="1000" role="img" aria-label="Kaplamalı cihaz"></canvas>' +
        '</div></div></div>' +
        '<div class="bgs-pd" aria-hidden="true"></div>' +
        '</div>' +
      '<div class="bgs-r"><span class="bgs-3dh" aria-hidden="true">↔ Çevirmek için sürükle</span>' +
        '<div class="bgs-k"><span>CİHAZ</span><strong class="bgs-dn"></strong></div>' +
        '<div class="bgs-k"><span>DESEN</span><em class="bgs-pn"></em><small class="bgs-ps"></small></div>' +
        '<a class="bgs-go" href="/betaguard-kaplama">Bu kombinasyonu incele →</a></div>' +
      '<div class="bgs-ch"><button type="button" class="bgs-ar" data-d="-1" aria-label="Önceki desen"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="bgs-cl">' + chipsHTML() + '</div><button type="button" class="bgs-ar" data-d="1" aria-label="Sonraki desen"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>' +
    '</div>';
  }

  function init(root) {
    var q = function (s) { return root.querySelector(s); };
    var CV = q('.bgs-cv'), CX = CV.getContext('2d'), N = CV.width, DV = q('.bgs-dv'), ST = q('.bgs-st');
    var st = { dev: null, p: bgOut('royal-gold') ? FEAT[0] : 'royal-gold', busy: false, pend: null, hold: false, cmp: false, cx: 50, vis: true, cur: null };

    /* v57: klasorun kendi tabani (kucuk agacli parca commit'i); yoksa eski taban */
    function cb(f) { var x = window.__bgXB; return (x && x[f]) || CDN; }
    function url(d, s) { return cb(d.f) + d.f + '/' + s + '.webp'; }
    var IMC = {};
    function limg(u) {
      if (IMC[u]) return IMC[u];
      /* v56: jsDelivr 403 verirse GitHub raw / diger ag denenir (eskiden desen degismiyor ya da cihaz beyaz kareyle geliyordu) */
      var L = window.__bgAlts ? window.__bgAlts(u) : [u];
      return (IMC[u] = new Promise(function (res) { (function tr(i) { if (i >= L.length) { delete IMC[u]; res(null); return; } var im = new Image(); im.crossOrigin = 'anonymous'; im.decoding = 'async'; im.onload = function () { res(im); }; im.onerror = function () { tr(i + 1); }; im.src = L[i]; })(0); }));
    }
    function prep(d, s) {
      return Promise.all([limg(url(d, s)), limg(cb(d.f) + d.f + '/bare.webp')]).then(function (r) {
        var c = document.createElement('canvas'); c.width = c.height = N; var x = c.getContext('2d');
        if (r[0]) x.drawImage(r[0], 0, 0, N, N);
        if (r[1]) { x.globalCompositeOperation = 'destination-in'; x.drawImage(r[1], 0, 0, N, N); }
        return r[0] ? c : null;
      });
    }
    function paint(c) { CX.clearRect(0, 0, N, N); if (c) CX.drawImage(c, 0, 0); st.dirty = true; }
    function ease(k) { return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; }
    function info() {
      var d = st.dev, p = P[BYS[st.p]];
      q('.bgs-dn').textContent = d.b + ' ' + d.m;
      q('.bgs-pn').innerHTML = esc(p[1]) + (LIMITED[st.p] ? '<i class="bgs-lim">LİMİTED</i>' : '');
      q('.bgs-ps').textContent = (BYS[st.p] + 1) + ' / 39 desen';
      q('.bgs-go').setAttribute('href', '/' + d.s + '?desen=' + st.p);
      root.style.setProperty('--g', p[2]);
      [].forEach.call(root.querySelectorAll('.bgs-cl button[data-p]'), function (b) { var on = b.getAttribute('data-p') === st.p; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      q('.bgs-gh').setAttribute('data-t', GHOST[d.t] || 'KAMERAN');
      CV.setAttribute('aria-label', d.b + ' ' + d.m + ' ' + p[1] + ' kaplama');
    }
    function preNext() { var i = FEAT.indexOf(st.p), n = FEAT[(i + 1) % FEAT.length]; if (st.dev) limg(url(st.dev, n)); }
    function done() { preNext(); if (st.pend) { var n = st.pend; st.pend = null; setPat(n); } }
    function setPat(s) {
      if (!st.dev || s === st.p && !st.busy) return;
      if (st.busy) { st.pend = s; return; }
      st.busy = true; var dev = st.dev;
      prep(dev, s).then(function (nc) {
        if (dev !== st.dev) { st.busy = false; return; }
        if (!nc) { st.busy = false; return done(); }
        st.p = s; info();
        var oc = st.cur; st.cur = nc;
        if (RM || !oc) { paint(nc); st.busy = false; return done(); }
        var t0 = 0, D = 750, W = N * 0.09;
        function fr(now) {
          if (dev !== st.dev) return;
          if (!t0) t0 = now;
          var k = Math.min(1, (now - t0) / D), x = ease(k) * (N + 2 * W) - W;
          CX.clearRect(0, 0, N, N); CX.drawImage(oc, 0, 0);
          CX.save(); CX.beginPath(); CX.rect(0, 0, Math.max(0, x), N); CX.clip(); CX.drawImage(nc, 0, 0); CX.restore();
          if (k < 1) {
            CX.save(); CX.globalCompositeOperation = 'source-atop';
            var g = CX.createLinearGradient(x - W, 0, x + W, 0);
            g.addColorStop(0, 'rgba(255,233,180,0)'); g.addColorStop(.5, 'rgba(255,238,196,.9)'); g.addColorStop(1, 'rgba(255,233,180,0)');
            CX.fillStyle = g; CX.fillRect(x - W, 0, 2 * W, N); CX.restore(); st.dirty = true;
            requestAnimationFrame(fr);
          } else { paint(nc); st.busy = false; done(); }
        }
        requestAnimationFrame(fr);
      });
    }
    function setDev(d) {
      if (!d) return;
      var same = st.dev && st.dev.f === d.f; st.dev = d;
      if (same) { info(); return; }
      var mk = cb(d.f) + d.f + '/bare.webp';
      DV.style.opacity = '0';
      st.pend = null;
      prep(d, st.p).then(function (c) {
        if (d !== st.dev) return;
        st.cur = c; st.busy = false;
        setTimeout(function () {
          paint(c); info(); bottom(mk); init3D();
          DV.style.opacity = '1'; preNext();
        }, 180);
      });
    }
    var PD = q('.bgs-pd'); st.bot = .8;
    function placePd() { var h = ST.offsetHeight || 0; PD.style.marginTop = Math.round(-(h * (1 - st.bot)) + 4) + 'px'; }
    function bottom(mk) {
      limg(mk).then(function (im) {
        try {
          var c = document.createElement('canvas'); c.width = c.height = 100; var x = c.getContext('2d'); x.drawImage(im, 0, 0, 100, 100);
          var a = x.getImageData(0, 0, 100, 100).data, b = 80;
          for (var y = 99; y >= 0; y--) { var hit = false; for (var k = 0; k < 100; k++) if (a[(y * 100 + k) * 4 + 3] > 60) { hit = true; break; } if (hit) { b = y + 1; break; } }
          st.bot = b / 100;
        } catch (e) { st.bot = .8; }
        placePd();
      });
    }
    window.addEventListener('resize', placePd);
    function stop() { st.hold = true; }
    function step(n) { var i = BYS[st.p], k = 0; do { i = (i + n + P.length) % P.length; k++; } while (bgOut(P[i][0]) && k < P.length); setPat(P[i][0]); }
    function stepFeat(n) { var i = FEAT.indexOf(st.p); if (i < 0) return step(n); setPat(FEAT[(i + n + FEAT.length) % FEAT.length]); }

    /* isik fareyi izler; egim: 3D yoksa CSS, 3D varsa model doner */
    var R3 = null;
    if (!RM) {
      root.addEventListener('pointermove', function (e) {
        if (e.pointerType === 'touch') return;
        var r = root.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        root.style.setProperty('--mx', (x * 100).toFixed(1) + '%'); root.style.setProperty('--my', (y * 100).toFixed(1) + '%');
        var s = ST.getBoundingClientRect(), sx = (e.clientX - s.left) / s.width - .5, sy = (e.clientY - s.top) / s.height - .5;
        sx = Math.max(-1, Math.min(1, sx)); sy = Math.max(-1, Math.min(1, sy));
        if (R3) { R3.hover(sx, sy); return; }
        DV.style.transform = 'perspective(1600px) rotateY(' + (sx * 3).toFixed(2) + 'deg) rotateX(' + (-sy * 2).toFixed(2) + 'deg)';
      });
      root.addEventListener('pointerleave', function () { if (R3) R3.hover(null); DV.style.transform = ''; root.style.setProperty('--mx', '50%'); root.style.setProperty('--my', '55%'); });
    }
    /* 3D: Sony A7R V - 6 cephe fotografindan gorsel kabuk govde + doku atlasi. On yuz = CV (gecis dahil), diger yuzler = maske x desen */
    function init3D() {
      if (R3 || init3D.t || !window.__BG_3D || !window.WebGLRenderingContext || st.dev.f !== D3) return; init3D.t = 1;
      var imp; try { imp = new Function('u', 'return import(u)'); } catch (e) { return; }
      var M3 = [A3, A3.replace('//cdn.', '//fastly.'), A3.replace('https://cdn.jsdelivr.net/gh/BedirhanAkyz/betaguard-onizleme@', 'https://raw.githubusercontent.com/BedirhanAkyz/betaguard-onizleme/')];
      function gimg(f, i) { i = i || 0; return limg(M3[i] + f).then(function (im) { return im || (i < 2 ? gimg(f, i + 1) : null); }); }
      function gjs(f, i) { i = i || 0; return fetch(M3[i] + f).then(function (r) { if (!r.ok) throw 0; return r.json(); }).catch(function () { if (i < 2) return gjs(f, i + 1); throw new Error('3d json'); }); }
      Promise.all([imp(THREE_URL), gjs('a7rv.json'), gimg('atlas_base.webp'), gimg('atlas_mask.webp')]).then(function (R) {
        var T = R[0], J = R[1], BA = R[2], MA = R[3]; if (!BA || !MA) return;
        function dec(b, Ty) { var s = atob(b), u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return new Ty(u.buffer); }
        var p = dec(J.pos, Int16Array), uv = dec(J.uv, Uint16Array), nr = dec(J.nor, Int8Array), ix = dec(J.idx, J.i32 ? Uint32Array : Uint16Array);
        var C = J.cells, F = C.front.c, dm = J.dim, XM = dm[0], ZH = dm[2], RS = 1000; /* render px */
        var w = 0, h = 0; /* front render bbox (pad 6) */
        var u0 = F[0] + 6, v0 = F[1] + 6, u1 = F[2] - 6, v1 = F[3] - 6, ku = (u1 - u0) / (2 * XM), kv = (v1 - v0) / ZH;
        var n = p.length / 3, P = new Float32Array(n * 3), NN = new Float32Array(n * 3), U = new Float32Array(n * 2);
        for (var i = 0; i < n; i++) {
          var X = p[i * 3] / 50, Y = p[i * 3 + 1] / 50, Z = p[i * 3 + 2] / 50;
          P[i * 3] = (u0 + (XM - X) * ku - 500) / 500; P[i * 3 + 1] = (500 - (v1 - Z * kv)) / 500; P[i * 3 + 2] = Y * kv / 500;
          var a = -nr[i * 3], b = nr[i * 3 + 2], c = nr[i * 3 + 1], l = Math.sqrt(a * a + b * b + c * c) || 1; NN[i * 3] = a / l; NN[i * 3 + 1] = b / l; NN[i * 3 + 2] = c / l;
          U[i * 2] = uv[i * 2] / 65535; U[i * 2 + 1] = uv[i * 2 + 1] / 65535;
        }
        var geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(P, 3)); geo.setAttribute('normal', new T.BufferAttribute(NN, 3)); geo.setAttribute('uv', new T.BufferAttribute(U, 2)); geo.setIndex(new T.BufferAttribute(ix, 1));
        /* atlas tuvali */
        var AW = BA.naturalWidth || 2048, AS = AW / 2048, AT = document.createElement('canvas'); AT.width = AT.height = AW; var AX = AT.getContext('2d');
        var OV = {}, ovOld = null, ovNew = null, fade = 1;
        function overlay(s) {
          if (OV[s]) return Promise.resolve(OV[s]);
          return limg(url(st.dev, s)).then(function (im) {
            if (!im) return null;
            var t = J.tile, tw = t[2] - t[0], th = t[3] - t[1], tl = document.createElement('canvas'); tl.width = tw * 2; tl.height = th * 2; var tx = tl.getContext('2d'), sc = (im.naturalWidth || RS) / RS;
            [[1, 1, 0, 0], [-1, 1, 2 * tw, 0], [1, -1, 0, 2 * th], [-1, -1, 2 * tw, 2 * th]].forEach(function (m) { tx.setTransform(m[0], 0, 0, m[1], m[2], m[3]); tx.drawImage(im, t[0] * sc, t[1] * sc, tw * sc, th * sc, 0, 0, tw, th); });
            var o = document.createElement('canvas'); o.width = o.height = AW; var ox = o.getContext('2d'), pat = ox.createPattern(tl, 'repeat');
            Object.keys(C).forEach(function (k) { if (k === 'front') return; var c = C[k], m = new DOMMatrix([c.pk * AS, 0, 0, c.pk * AS, c.o[0] * AS, c.o[1] * AS]); pat.setTransform(m); ox.fillStyle = pat; ox.fillRect(c.o[0] * AS, c.o[1] * AS, 1024 * AS, 682 * AS); });
            ox.globalCompositeOperation = 'multiply'; ox.drawImage(MA, 0, 0, AW, AW);
            ox.globalCompositeOperation = 'destination-in'; ox.drawImage(MA, 0, 0, AW, AW);
            return (OV[s] = o);
          });
        }
        function compose() {
          AX.globalAlpha = 1; AX.drawImage(BA, 0, 0, AW, AW);
          var c = C.front, k = N / RS; AX.drawImage(CV, c.c[0] * k, c.c[1] * k, (c.c[2] - c.c[0]) * k, (c.c[3] - c.c[1]) * k, c.o[0] * AS, c.o[1] * AS, (c.c[2] - c.c[0]) * c.s * AS, (c.c[3] - c.c[1]) * c.s * AS);
          if (ovOld && fade < 1) { AX.globalAlpha = 1 - fade; AX.drawImage(ovOld, 0, 0); }
          if (ovNew) { AX.globalAlpha = fade; AX.drawImage(ovNew, 0, 0); }
          AX.globalAlpha = 1;
        }
        var cp = st.p, fT = 0;
        function want(s) { overlay(s).then(function (o) { if (s !== st.p || !o) return; ovOld = ovNew; ovNew = o; fade = ovOld ? 0 : 1; fT = performance.now(); st.dirty = true; }); }
        want(st.p);
        var tex = new T.CanvasTexture(AT); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 8; tex.flipY = true;
        var mat = new T.MeshStandardMaterial({ map: tex, roughness: .58, metalness: .08 });
        var mesh = new T.Mesh(geo, mat);
        var scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, .1, 50); cam.position.set(0, 0, 1 / Math.tan(15 * Math.PI / 180) + .5);
        scene.add(new T.HemisphereLight(0xffffff, 0x2a2622, 1.5));
        var key = new T.DirectionalLight(0xffffff, 1.5); key.position.set(-1.2, 1.4, 3); scene.add(key);
        var rim = new T.DirectionalLight(0xE2C285, 1.4); rim.position.set(2.5, .8, -2); scene.add(rim);
        var rim2 = new T.DirectionalLight(0xffffff, .5); rim2.position.set(-2.5, -.5, -1.5); scene.add(rim2);
        scene.add(mesh);
        var ren = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
        ren.outputColorSpace = T.SRGBColorSpace; ren.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        var gl = ren.domElement; gl.className = 'bgs-3d'; gl.setAttribute('role', 'img'); gl.setAttribute('aria-label', CV.getAttribute('aria-label') || 'Kaplamalı cihaz 3D');
        compose(); DV.appendChild(gl); root.classList.add('is3d');
        function size() { var w = ST.clientWidth || 500; ren.setSize(w, w, false); }
        size(); window.addEventListener('resize', size);
        var ry = 0, rx = .06, tY = null, tX = null, drag = null, last = performance.now(), t = 0;
        R3 = { hover: function (sx, sy) { if (drag) return; if (sx === null) { tY = tX = null; return; } tY = sx * .9; tX = sy * .3 + .05; } };
        gl.addEventListener('pointerdown', function (e) { stop(); drag = { x: e.clientX, y: e.clientY, ry: ry, rx: rx }; try { gl.setPointerCapture(e.pointerId); } catch (z) {} root.classList.add('drg'); });
        gl.addEventListener('pointermove', function (e) { if (!drag) return; ry = drag.ry + (e.clientX - drag.x) * .009; rx = Math.max(-.6, Math.min(.75, drag.rx + (e.clientY - drag.y) * .005)); tY = ry; tX = rx; });
        function up() { if (!drag) return; drag = null; root.classList.remove('drg'); setTimeout(function () { if (!drag) { tY = tX = null; ry = Math.atan2(Math.sin(ry), Math.cos(ry)); } }, 2600); }
        gl.addEventListener('pointerup', up); gl.addEventListener('pointercancel', up);
        function loop(now) {
          if (!document.documentElement.contains(root)) return;
          requestAnimationFrame(loop);
          var dt = Math.min(.05, (now - last) / 1000); last = now;
          if (document.hidden || !st.vis) return;
          t += dt;
          if (st.p !== cp) { cp = st.p; want(cp); }
          if (fade < 1) { fade = Math.min(1, (now - fT) / 900); st.dirty = true; }
          var gy = tY !== null ? tY : (RM ? 0 : Math.sin(t * .4) * .55), gx = tX !== null ? tX : .08 + Math.sin(t * .29) * .07;
          if (!drag) { ry += (gy - ry) * Math.min(1, dt * 3); rx += (gx - rx) * Math.min(1, dt * 3); }
          mesh.rotation.set(rx, ry, 0);
          if (st.dirty) { compose(); tex.needsUpdate = true; st.dirty = false; gl.setAttribute('aria-label', CV.getAttribute('aria-label') || ''); }
          ren.render(scene, cam);
        }
        requestAnimationFrame(loop);
      }).catch(function (e) { if (window.console) console.warn('bgs 3d', e); });
    }
    /* mobilde kaydir */
    var tx = null, ty = null;
    ST.addEventListener('touchstart', function (e) { if (R3) { tx = null; return; } tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
    ST.addEventListener('touchend', function (e) { if (tx === null) return; var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { stop(); stepFeat(dx < 0 ? 1 : -1); } tx = null; });

    /* desen cipleri, oklar, kategoriler */
    q('.bgs-cl').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; stop();
      if (b.classList.contains('bgs-more')) { var on = !root.classList.contains('all'); root.classList.toggle('all', on); b.textContent = on ? 'Daha az' : MORE; b.setAttribute('aria-expanded', on ? 'true' : 'false'); return; }
      setPat(b.getAttribute('data-p'));
    });
    [].forEach.call(root.querySelectorAll('.bgs-ar'), function (b) { b.addEventListener('click', function () { stop(); step(+b.getAttribute('data-d')); }); });
    /* v61: masaustunde (fare) desen cipinin uzerine gelince degisir; dokunmatikte tiklama kalir */
    var hvT = 0, fine = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)') : null;
    q('.bgs-cl').addEventListener('mouseover', function (e) {
      if (!fine || !fine.matches) return;
      var b = e.target.closest('button[data-p]'); if (!b) return;
      clearTimeout(hvT);
      hvT = setTimeout(function () { stop(); setPat(b.getAttribute('data-p')); }, 90);
    });
    q('.bgs-cl').addEventListener('mouseleave', function () { clearTimeout(hvT); });

    /* otomatik gecis */
    try { new IntersectionObserver(function (es) { st.vis = es[0].isIntersecting; }).observe(root); } catch (e) {}
    var timer = setInterval(function () {
      if (!document.documentElement.contains(root)) { clearInterval(timer); return; }
      if (st.hold || RM || document.hidden || !st.vis || st.busy) return;
      if (root.matches(':hover')) return;
      stepFeat(1);
    }, 4200);

    setDev(byDir(TABS[0][2]));
  }

  function build() {
    if (location.pathname !== '/' && location.pathname !== '') return;
    var top = document.querySelector('[data-bg-top]'); if (!top || top.querySelector('[data-bgs]')) return;
    var hero = top.querySelector('.bg-hero'); if (!hero) return;
    if (!document.getElementById('bgs-css')) { var s = document.createElement('style'); s.id = 'bgs-css'; s.textContent = css; document.head.appendChild(s); }
    var sec = document.createElement('section'); sec.className = 'bgs'; sec.setAttribute('data-bgs', '1'); sec.setAttribute('aria-label', 'Desen önizleme sahnesi'); sec.innerHTML = html();
    hero.parentNode.insertBefore(sec, hero);
    var oh = hero.querySelector('h1'); if (oh) { var dv = document.createElement('div'); dv.innerHTML = oh.innerHTML; oh.parentNode.replaceChild(dv, oh); }
    var r = hero.querySelector('.bg-hero-r'); if (r) r.remove();
    init(sec);
  }
  build();
  new MutationObserver(build).observe(document.documentElement, { childList: true, subtree: true });
})();

/* ===== 19_onizleme.js ===== */
/* v30: gizli onizleme yukleyici - yalnizca ?onizleme=<commit> ile tema/onizleme.js yuklenir; normal ziyaretci etkilenmez */
(function () {
  if (window.__bgOnizL) return; window.__bgOnizL = 1;
  var m = /[?&]onizleme=([0-9a-f]{7,40})\b/.exec(location.search); if (!m) return;
  var s = document.createElement('script'); s.defer = true;
  s.src = 'https://cdn.jsdelivr.net/gh/BedirhanAkyz/betaguard-onizleme@' + m[1] + '/tema/onizleme.js';
  (document.head || document.documentElement).appendChild(s);
})();

/* ===== 20_ekstra.js ===== */
/* v31: ana sayfa - 'Kararsız mısın' desen testi ve cizik testi (onizlemeden kalici) */
(function () {
  if (window.__bgEkstra) return; window.__bgEkstra = 1;
  var IMG = 'https://cdn.jsdelivr.net/gh/BedirhanAkyz/betaguard-onizleme@bc40ff841f042972d4aaf028dec4e22172584049/img/';
  var P = [
    ['royal-gold', 'Royal Gold'], ['royal-navy', 'Royal Navy'], ['royal-black', 'Royal Black'], ['carbon', 'Carbon'],
    ['tactical-black', 'Tactical Black'], ['tactical-grey', 'Tactical Grey'], ['tactical-green', 'Tactical Green'], ['tactical-blue', 'Tactical Blue'], ['tactical-red', 'Tactical Red'],
    ['hexagonal-silver', 'Hexagonal Silver'], ['hexagonal-blue', 'Hexagonal Blue'], ['hexagonal-green', 'Hexagonal Green'], ['hexagonal-red', 'Hexagonal Red'],
    ['topografik-black', 'Topografik Black'], ['topografik-white', 'Topografik White'], ['topografik-navy', 'Topografik Navy'], ['topografik-blue', 'Topografik Blue'], ['topografik-green', 'Topografik Green'], ['topografik-red', 'Topografik Red'],
    ['line-black', 'Line Black'], ['line-white', 'Line White'], ['line-navy', 'Line Navy'], ['line-blue', 'Line Blue'], ['line-cyan', 'Line Cyan'], ['line-red', 'Line Red'],
    ['nexus-white', 'Nexus White'], ['nexus-blue', 'Nexus Blue'], ['nexus-cyan', 'Nexus Cyan'], ['nexus-red', 'Nexus Red'],
    ['mono-black', 'Mono Black'], ['mono-white', 'Mono White'], ['mono-red', 'Mono Red'], ['mono-blue', 'Mono Blue'], ['mono-green', 'Mono Green'], ['mono-yellow', 'Mono Yellow'], ['mono-orange', 'Mono Orange'], ['mono-pink', 'Mono Pink'], ['mono-brown', 'Mono Brown'],
    ['lego', 'Lego']
  ];
  var NAME = {}; P.forEach(function (p) { NAME[p[0]] = p[1]; });
  var FEAT = ['royal-gold', 'carbon', 'topografik-navy', 'tactical-black', 'nexus-cyan', 'hexagonal-red', 'line-cyan', 'mono-white', 'royal-navy', 'tactical-green', 'line-red', 'mono-orange'];
  /* v51: ortak vitrin listesi 12_v26'dan gelir (satis verisine gore, tukenen desen cikmis halde); yoksa yukaridaki yedek */
  try { if (window.__BG && window.__BG.featured && window.__BG.featured.length === FEAT.length) FEAT = window.__BG.featured.slice(); } catch (e) {}
  function bgOut(s) { try { return !!(window.__BG && window.__BG.out && window.__BG.out(s)); } catch (e) { return false; } }
  var LIM = { 'line-red': 1, 'nexus-red': 1 };
  var NOBARE = { 'kamera-sony-alpha-a6300': 1, 'kamera-canon-eos-50d': 1 };
  var G = '#C9A45C';

  function devs() { return window.__bgDevices || []; }
  function bySlug(s) { var L = devs(); for (var i = 0; i < L.length; i++) if (L[i].s === s) return L[i]; return null; }
  var PV = /[?&]onizleme=/.test(location.search);
  var DEF = true ? { s: 'sony-alpha-a7r-v-kaplama', t: 'K', b: 'Sony', m: 'Alpha A7R V', p: 2000, f: 'kamera-sony-alpha-a7r-v' } : { s: 'sony-alpha-a7-iv-kaplama', t: 'K', b: 'Sony', m: 'Alpha A7 IV', p: 2000, f: 'kamera-sony-alpha-a7-mark-iv' };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(n) { return Number(n).toLocaleString('tr-TR') + ' ₺'; }
  function ease(k) { return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }

  /* v57: klasorun kendi tabani (kucuk agacli parca commit'i); yoksa eski taban */
  function cb(f) { var x = window.__bgXB; return (x && x[f]) || IMG; }
  var IMC = {};
  function limg(u) {
    if (IMC[u]) return IMC[u];
    /* v56: jsDelivr 403 verirse GitHub raw / diger ag denenir (eskiden desen degismiyor ya da cihaz beyaz kareyle geliyordu) */
    var L = window.__bgAlts ? window.__bgAlts(u) : [u];
    return (IMC[u] = new Promise(function (res) { (function tr(i) { if (i >= L.length) { delete IMC[u]; res(null); return; } var im = new Image(); im.crossOrigin = 'anonymous'; im.decoding = 'async'; im.onload = function () { res(im); }; im.onerror = function () { tr(i + 1); }; im.src = L[i]; })(0); }));
  }
  function comp(d, slug, N) {
    return Promise.all([limg(cb(d.f) + d.f + '/' + slug + '.webp'), limg(cb(d.f) + d.f + '/bare.webp')]).then(function (r) {
      var c = document.createElement('canvas'); c.width = c.height = N; var x = c.getContext('2d');
      if (r[0]) x.drawImage(r[0], 0, 0, N, N);
      if (r[1]) { x.globalCompositeOperation = 'destination-in'; x.drawImage(r[1], 0, 0, N, N); }
      return c;
    });
  }
  function bare(d, N) {
    return limg(cb(d.f) + d.f + '/bare.webp').then(function (im) { var c = document.createElement('canvas'); c.width = c.height = N; if (im) c.getContext('2d').drawImage(im, 0, 0, N, N); return c; });
  }
  function glint(x, cx, N, W, col) {
    x.save(); x.globalCompositeOperation = 'source-atop';
    var g = x.createLinearGradient(cx - W, 0, cx + W, 0);
    g.addColorStop(0, 'rgba(' + col + ',0)'); g.addColorStop(.5, 'rgba(' + col + ',.9)'); g.addColorStop(1, 'rgba(' + col + ',0)');
    x.fillStyle = g; x.fillRect(cx - W, 0, 2 * W, N); x.restore();
  }
  /* cv tuvalinde from -> to gecisi (soldan saga, altin isik) */
  function wipe(cv, from, to, D, dir, cb) {
    var x = cv.getContext('2d'), N = cv.width, W = N * .09, t0 = 0, tok = {}; cv.__tok = tok;
    function fr(now) {
      if (cv.__tok !== tok) return;
      if (!t0) t0 = now;
      var k = Math.min(1, (now - t0) / D), e = ease(k), px = dir < 0 ? N - (e * (N + 2 * W) - W) : e * (N + 2 * W) - W;
      x.clearRect(0, 0, N, N); if (from) x.drawImage(from, 0, 0);
      x.save(); x.beginPath(); if (dir < 0) x.rect(Math.max(0, px), 0, N, N); else x.rect(0, 0, Math.max(0, px), N); x.clip(); x.drawImage(to, 0, 0); x.restore();
      if (k < 1) { glint(x, px, N, W, '255,236,190'); requestAnimationFrame(fr); } else { x.clearRect(0, 0, N, N); x.drawImage(to, 0, 0); if (cb) cb(); }
    }
    requestAnimationFrame(fr);
  }
  function show(cv, c) { cv.__tok = {}; var x = cv.getContext('2d'); x.clearRect(0, 0, cv.width, cv.height); x.drawImage(c, 0, 0); }

  /* sahnedeki secim: cihaz + desen */
  function stage() {
    var a = document.querySelector('.bgs-go'); var h = a ? a.getAttribute('href') || '' : '';
    var m = /^\/([^?]+)\?desen=([a-z0-9-]+)/.exec(h);
    var d = m && bySlug(m[1]);
    return { d: d || bySlug(DEF.s) || DEF, p: m && NAME[m[2]] ? m[2] : 'royal-gold', live: !!m };
  }
  var SUBS = [], last = '';
  function onStage(fn) { SUBS.push(fn); }
  function watchStage() {
    var a = document.querySelector('.bgs-go'); if (!a || a.__bgeW) return; a.__bgeW = 1;
    var sec = document.querySelector('[data-bgs]'), touched = 0;
    if (sec) ['pointerdown', 'keydown', 'input', 'touchend'].forEach(function (ev) { sec.addEventListener(ev, function () { touched = Date.now(); }, true); });
    new MutationObserver(function () { var h = a.getAttribute('href'); if (h === last) return; last = h; if (Date.now() - touched > 8000) return; var s = stage(); SUBS.forEach(function (f) { try { f(s); } catch (e) {} }); }).observe(a, { attributes: true, attributeFilter: ['href'] });
    last = a.getAttribute('href');
  }
  function stagePick(slug) {
    var b = document.querySelector('.bgs-cl button[data-p="' + slug + '"]');
    if (b) { b.click(); var s = document.querySelector('[data-bgs]'); if (s) s.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  }

  var css = [
    '.bge{position:relative;max-width:1452px;width:calc(100% - 48px);margin:44px auto;padding:28px 24px 30px;box-sizing:border-box;color:#F2F0EB;font-family:Manrope,sans-serif;border:1px solid #1E1E21;border-radius:24px;background:radial-gradient(60% 80% at 80% 40%,rgba(201,164,92,.05),transparent 70%)}',
    '.bge *{box-sizing:border-box}',
    '.bge-bd{position:absolute;top:-13px;left:22px;display:inline-flex;align-items:center;gap:8px;padding:5px 12px;border-radius:999px;background:' + G + ';color:#0E0E0F;font:800 11px/1.2 Manrope,sans-serif;letter-spacing:.1em;z-index:5}',
    '.bge h2{margin:0;font:italic 900 clamp(28px,3.4vw,42px)/1.05 Archivo,sans-serif!important;color:#F2F0EB}',
    '.bge-sub{margin:8px 0 0;font-size:15px;line-height:1.6;color:#A9A59D;max-width:620px}',
    '.bge-hd{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:22px}',
    '.bge-chips{display:flex;flex-wrap:wrap;gap:8px}',
    '.bge-chips button{width:40px;height:40px;padding:3px;border-radius:50%;border:2px solid #3A383F;background:#0E0E0F;cursor:pointer;transition:transform .2s,border-color .2s}',
    '.bge-chips button:hover{transform:translateY(-2px)}.bge-chips button.on{border-color:#E2C285}',
    '.bge-chips img{width:100%!important;height:100%!important;border-radius:50%!important;object-fit:cover;display:block}',
    '.bge-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 20px;border-radius:999px;border:1px solid #4A4850;background:transparent;color:#F2F0EB!important;font:700 14px Manrope,sans-serif;text-decoration:none!important;cursor:pointer;transition:background .2s,border-color .2s,color .2s}',
    '.bge-btn:hover{border-color:' + G + '}.bge-btn.g{background:' + G + ';border-color:' + G + ';color:#0E0E0F!important}.bge-btn.g:hover{background:#E2C285}',
    '.bge-old{position:relative;opacity:.5}.bge-old:before{content:"MEVCUT HALİ";position:absolute;top:-10px;right:24px;z-index:3;padding:4px 10px;border-radius:999px;background:#2A292E;color:#A9A59D;font:800 10px Manrope,sans-serif;letter-spacing:.12em}',
    /* nav */
    '.bge-nav{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:2147483000;display:flex;align-items:center;gap:6px;padding:6px 8px 6px 14px;border-radius:999px;background:rgba(14,14,15,.92);border:1px solid ' + G + ';box-shadow:0 10px 30px rgba(0,0,0,.5);font:800 11px Manrope,sans-serif;color:#E2C285;letter-spacing:.1em;backdrop-filter:blur(8px)}',
    '.bge-nav button{width:32px;height:32px;border-radius:50%;border:1px solid #3A383F;background:#141416;color:#F2F0EB;font:800 13px Manrope,sans-serif;cursor:pointer}',
    '.bge-nav button:hover{border-color:' + G + ';color:#E2C285}',
    /* 1+4 raf */
    '.bge-row{margin-bottom:30px}',
    '.bge-row-i{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;align-items:end;padding:0 6px}',
    '.bge-it{position:relative;display:flex;flex-direction:column;align-items:center;text-decoration:none!important;color:#F2F0EB!important;padding-top:44px}',
    '.bge-it canvas{width:100%;max-width:230px;aspect-ratio:1/1;display:block;transition:transform .35s ease,filter .35s ease;filter:drop-shadow(0 16px 16px rgba(0,0,0,.6));margin-bottom:-14%}',
    '.bge-it:hover canvas,.bge-it:focus-visible canvas{transform:translateY(-12px) scale(1.05);filter:drop-shadow(0 22px 22px rgba(0,0,0,.7)) drop-shadow(0 0 22px rgba(226,194,133,.35))}',
    '.bge-lb{position:absolute;top:0;left:0;right:0;text-align:center;display:flex;flex-direction:column;gap:2px;opacity:0;transform:translateY(6px);transition:opacity .3s,transform .3s;pointer-events:none}',
    '.bge-it:hover .bge-lb,.bge-it:focus-visible .bge-lb{opacity:1;transform:none}',
    '.bge-lb b{font-size:13px}.bge-lb span{font-size:12px;color:#E2C285}',
    '.bge-sp{position:absolute;left:8%;right:8%;bottom:-4px;height:120px;background:radial-gradient(60% 70% at 50% 100%,rgba(226,194,133,.2),transparent 70%);opacity:0;transition:opacity .35s;pointer-events:none}.bge-it:hover .bge-sp{opacity:1}',
    '.bge-plate{height:14px;border-radius:3px;background:linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,.04));border-top:1px solid rgba(255,255,255,.35)}',
    '.bge-led{height:3px;margin:0 2%;border-radius:3px;background:' + G + ';box-shadow:0 0 14px 3px rgba(201,164,92,.55),0 14px 40px 10px rgba(201,164,92,.16)}',
    '.bge-wall{border-radius:20px;border:1px solid #26252A;padding:10px clamp(8px,2vw,28px) 4px;background:repeating-linear-gradient(90deg,#121214 0,#121214 118px,#141416 118px,#141416 120px)}',
    '.bge-tag{font-size:13px;color:#A3A09A}.bge-tag b{color:#E2C285}',
    '@media (max-width:760px){.bge{width:auto;margin:30px 12px;padding:24px 14px}.bge-row-i{grid-template-columns:repeat(2,minmax(0,1fr))}.bge-lb{opacity:1;transform:none}.bge-it{padding-top:40px}}',
    /* 5 test */
    '.bge-q{display:flex;flex-direction:column;gap:12px;margin-bottom:18px}',
    '.bge-q h3{margin:0;font:800 17px Manrope,sans-serif;color:#F2F0EB}.bge-q h3 i{font-style:normal;color:#E2C285;margin-right:8px}',
    '.bge-opts{display:flex;flex-wrap:wrap;gap:8px}',
    '.bge-opts button{min-height:44px;padding:0 18px;border-radius:999px;border:1px solid #3A383F;background:#141416;color:#F2F0EB;font:700 14px Manrope,sans-serif;cursor:pointer;transition:background .2s,border-color .2s,color .2s}',
    '.bge-opts button:hover{border-color:' + G + '}.bge-opts button.on{background:' + G + ';border-color:' + G + ';color:#0E0E0F}',
    '.bge-res{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:8px}',
    '.bge-rc{border:1px solid #2A292E;border-radius:18px;background:radial-gradient(70% 60% at 50% 40%,rgba(201,164,92,.1),transparent 70%),#141416;padding:16px;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center}',
    '.bge-rc canvas{width:100%;max-width:240px;aspect-ratio:1/1;filter:drop-shadow(0 16px 16px rgba(0,0,0,.6))}',
    '.bge-rc em{font:italic 900 22px Archivo,sans-serif;color:#E2C285}.bge-rc small{font-size:12px;color:#A3A09A}.bge-rc .n{font:800 11px Manrope,sans-serif;letter-spacing:.14em;color:#8E8A83}',
    '.bge-rc div{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:4px}',
    '@media (max-width:760px){.bge-res{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:80%;overflow-x:auto;scroll-snap-type:x mandatory}.bge-rc{scroll-snap-align:start}}',
    /* 7 cizik */
    '.bge-sc{display:flex;flex-wrap:wrap;gap:28px;align-items:center}',
    '.bge-sc-l{flex:1 1 300px;max-width:420px;display:flex;flex-direction:column;gap:16px}',
    '.bge-sc-r{flex:2 1 420px;min-width:0;display:flex;flex-direction:column;align-items:center;position:relative}',
    '.bge-sc-r canvas{width:min(560px,100%);aspect-ratio:1/1;touch-action:none;cursor:crosshair;filter:drop-shadow(0 26px 26px rgba(0,0,0,.6))}',
    '.bge-hint{position:absolute;top:46%;left:50%;transform:translate(-50%,-50%);padding:10px 16px;border-radius:999px;background:rgba(14,14,15,.85);border:1px solid ' + G + ';font:700 13px Manrope,sans-serif;color:#E2C285;pointer-events:none;transition:opacity .4s;white-space:nowrap}',
    '.bge-msg{font-size:15px;line-height:1.6;color:#B9B5AD;min-height:48px}.bge-msg b{color:#7CD3A0}',
    '.bge-ped{width:min(420px,80%);height:50px;margin-top:-30px;border-radius:50%;background:radial-gradient(ellipse at 50% 30%,#2A292E 0%,#161618 55%,transparent 80%);border-top:1px solid rgba(226,194,133,.45);box-shadow:0 -4px 30px rgba(201,164,92,.25)}',
    /* 3 aski */
    '.bge-ak{display:flex;flex-wrap:wrap;gap:28px;align-items:center;margin-bottom:18px}',
    '.bge-ak-c{flex:2 1 420px;min-width:0;display:flex;flex-direction:column;align-items:center;position:relative}',
    '.bge-ak-c canvas{width:min(520px,100%);aspect-ratio:1/1;filter:drop-shadow(0 26px 26px rgba(0,0,0,.6));animation:bgeF 6s ease-in-out infinite}',
    '@keyframes bgeF{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}',
    '.bge-ak-i{flex:1 1 240px;max-width:320px;display:flex;flex-direction:column;gap:12px}',
    '.bge-ak-i em{font:italic 900 34px/1 Archivo,sans-serif;color:#E2C285}.bge-ak-i small{font-size:13px;color:#A3A09A}',
    '.bge-ak-sw{width:120px;height:160px;border-radius:12px;overflow:hidden;border:1px solid #3A383F;position:relative}.bge-ak-sw img{width:100%!important;height:100%!important;object-fit:cover;display:block}',
    '.bge-lim{position:absolute;top:8px;left:8px;padding:3px 7px;border-radius:5px;background:#0E0E0F;color:#E2C285;font:800 9px Manrope,sans-serif;letter-spacing:.12em}',
    '.bge-grp{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}',
    '.bge-grp button{min-height:36px;padding:0 14px;border-radius:999px;border:1px solid #3A383F;background:transparent;color:#F2F0EB;font:700 12px Manrope,sans-serif;cursor:pointer}',
    '.bge-grp button.on{background:' + G + ';border-color:' + G + ';color:#0E0E0F}',
    '.bge-rail{position:relative;border-radius:18px;border:1px solid #26252A;background:#121214;padding-bottom:12px}',
    '.bge-rail:before{content:"";position:absolute;left:18px;right:18px;top:24px;height:6px;border-radius:3px;background:linear-gradient(180deg,#F2D9A0,#C9A45C 50%,#8A6D35);box-shadow:0 4px 10px rgba(0,0,0,.6)}',
    '.bge-rail-t{position:relative;display:flex;gap:12px;overflow-x:auto;padding:16px 24px 8px;scroll-snap-type:x proximity;scrollbar-width:thin}',
    '.bge-hg{flex:0 0 auto;width:104px;border:0;background:transparent;padding:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;color:#F2F0EB;font:700 11px Manrope,sans-serif;transform-origin:50% 0;scroll-snap-align:start}',
    '.bge-hg:hover{animation:bgeSw 1.1s ease}',
    '@keyframes bgeSw{0%{transform:rotate(0)}30%{transform:rotate(5deg)}60%{transform:rotate(-3deg)}85%{transform:rotate(1.5deg)}100%{transform:rotate(0)}}',
    '.bge-hg .cd{position:relative;width:92px;height:124px;margin-top:-2px;border-radius:9px;overflow:hidden;border:2px solid transparent;box-shadow:0 10px 18px rgba(0,0,0,.5);transition:transform .3s}',
    '.bge-hg .cd img{width:100%!important;height:100%!important;object-fit:cover;display:block}',
    '.bge-hg.on .cd{border-color:#E2C285;transform:translateY(8px) scale(1.07)}.bge-hg.on span{color:#E2C285}',
    '.bge-hg span{margin-top:9px;text-align:center}',
    /* 6 buyutec */
    '.bge-mg{display:flex;flex-wrap:wrap;gap:28px;align-items:center}',
    '.bge-mg-c{flex:2 1 420px;min-width:0;position:relative;display:flex;justify-content:center}',
    '.bge-mg-c canvas.d{width:min(560px,100%);aspect-ratio:1/1;cursor:none;touch-action:none;filter:drop-shadow(0 26px 26px rgba(0,0,0,.6))}',
    '.bge-lens{position:absolute;width:190px;height:190px;border-radius:50%;border:2px solid #E2C285;box-shadow:0 12px 30px rgba(0,0,0,.6),inset 0 0 0 4px rgba(14,14,15,.6);pointer-events:none;opacity:0;transition:opacity .2s;overflow:hidden;background:#0E0E0F}',
    '.bge-lens canvas{width:100%;height:100%;display:block}',
    '.bge-mg-l{flex:1 1 260px;max-width:380px;display:flex;flex-direction:column;gap:16px}',
    /* 2 adimlar */
    '.bge-st{max-width:none;margin:44px 12px;padding:0;border:0}',
    '.bge-st-scroll{position:relative;height:320vh}',
    '.bge-st-sticky{position:sticky;top:0;height:100vh;display:flex;align-items:center;justify-content:center;overflow:hidden}',
    '.bge-st-in{width:min(1240px,100%);display:flex;flex-wrap:wrap;gap:24px 40px;align-items:center;padding:0 24px;border:1px dashed rgba(201,164,92,.45);border-radius:24px;padding:40px 28px;position:relative}',
    '.bge-st-l{flex:1 1 300px;max-width:420px;display:flex;flex-direction:column;gap:10px}',
    '.bge-step{display:flex;gap:14px;padding:14px 16px;border-radius:14px;border:1px solid transparent;opacity:.4;transition:opacity .3s,border-color .3s,background .3s}',
    '.bge-step.on{opacity:1;border-color:#3A3426;background:linear-gradient(120deg,#1B1912,#141317 70%)}',
    '.bge-step i{font:italic 900 26px/1 Archivo,sans-serif;color:' + G + ';font-style:italic;min-width:38px}',
    '.bge-step b{display:block;font:800 17px Manrope,sans-serif;color:#F2F0EB;margin-bottom:4px}.bge-step span{font-size:14px;line-height:1.55;color:#A9A59D}',
    '.bge-st-r{flex:2 1 420px;min-width:0;display:flex;flex-direction:column;align-items:center}',
    '.bge-st-r canvas{width:min(520px,100%);aspect-ratio:1/1;filter:drop-shadow(0 26px 26px rgba(0,0,0,.6))}',
    '.bge-bar{width:min(420px,80%);height:4px;border-radius:4px;background:#2A292E;overflow:hidden;margin-top:6px}.bge-bar i{display:block;height:100%;width:0;background:' + G + '}',
    '@media (max-width:760px){.bge-st-in{padding:30px 14px;gap:14px}.bge-st-l{order:2}.bge-st-r{order:1}.bge-step{padding:10px 12px}.bge-step span{display:none}.bge-step.on span{display:block}.bge-st-r canvas{width:min(330px,100%)}}'
  ].join('');

  function badge() { return ''; }
  function chips(list, cls) { return '<div class="bge-chips ' + (cls || '') + '">' + list.map(function (s) { return '<button type="button" data-p="' + s + '" aria-label="' + esc(NAME[s]) + '" aria-pressed="false"><img alt="" loading="lazy" src="' + 'https://cdn.jsdelivr.net/gh/BedirhanAkyz/betaguard-onizleme@be80079143a83e31b983e978b49a9b548c00f653/img/site/desen/' + s + '.webp"></button>'; }).join('') + '</div>'; }
  function markChips(root, s) { [].forEach.call(root.querySelectorAll('.bge-chips button'), function (b) { var on = b.getAttribute('data-p') === s; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); }); }

  /* ===== 5: desen bulucu test ===== */
  var FAM = function (s) { return s.split('-')[0]; };
  var TAG = {
    style: { sade: 'mono-black mono-white mono-green mono-blue mono-brown carbon line-black tactical-black tactical-grey royal-black topografik-black topografik-white hexagonal-silver', dikkat: 'line-red nexus-red hexagonal-red tactical-red mono-red mono-orange mono-yellow nexus-cyan line-cyan hexagonal-blue tactical-blue line-blue nexus-blue mono-pink lego', klasik: 'royal-gold royal-navy royal-black carbon mono-black mono-brown line-navy topografik-black mono-white', eglenceli: 'lego mono-pink mono-yellow mono-orange nexus-cyan line-cyan tactical-blue topografik-red topografik-blue tactical-green' },
    color: { siyah: 'carbon mono-black tactical-black line-black royal-black topografik-white hexagonal-silver tactical-grey line-navy', mavi: 'line-blue line-cyan line-navy tactical-blue hexagonal-blue nexus-blue nexus-cyan topografik-navy topografik-blue mono-blue royal-navy', sicak: 'royal-gold line-red tactical-red hexagonal-red nexus-red mono-red mono-orange mono-yellow topografik-red mono-brown lego mono-pink', yesil: 'tactical-green hexagonal-green topografik-green mono-green', acik: 'mono-white line-white nexus-white topografik-black topografik-green topografik-blue topografik-red tactical-grey' },
    place: { studyo: 'carbon mono-black royal-black line-black tactical-black mono-white royal-gold royal-navy', sokak: 'line-black line-white line-navy line-blue line-cyan line-red nexus-white nexus-blue nexus-cyan nexus-red hexagonal-silver hexagonal-blue hexagonal-red mono-red mono-orange mono-yellow', doga: 'tactical-black tactical-grey tactical-green tactical-blue tactical-red topografik-black topografik-white topografik-navy topografik-blue topografik-green topografik-red hexagonal-green mono-green mono-brown', etkinlik: 'royal-gold royal-navy nexus-red line-red mono-white carbon hexagonal-silver' }
  };
  var QS = [
    ['style', 'Tarzın nasıl?', [['sade', 'Sade'], ['klasik', 'Klasik, şık'], ['dikkat', 'Dikkat çekici'], ['eglenceli', 'Eğlenceli']]],
    ['color', 'Hangi renkler?', [['siyah', 'Siyah – gri'], ['mavi', 'Mavi tonları'], ['sicak', 'Kırmızı – altın – turuncu'], ['yesil', 'Yeşil'], ['acik', 'Beyaz – açık']]],
    ['place', 'En çok nerede çekiyorsun?', [['studyo', 'Stüdyo / iş'], ['sokak', 'Sokak / seyahat'], ['doga', 'Doğa / outdoor'], ['etkinlik', 'Düğün / etkinlik']]]
  ];
  function S5() {
    var pop = document.querySelector('.bg26-pop'); if (!pop) return false; if (document.querySelector('[data-bge5]')) return true;
    var box = document.createElement('div'); box.className = 'bge'; box.setAttribute('data-bge5', '1'); box.id = 'bge-5';
    box.innerHTML = badge(5, 'Sana uygun deseni bulalım') +
      '<div class="bge-hd"><div><h2>Kararsız mısın? 3 soruda bulalım.</h2><p class="bge-sub">Cevaplarına göre 39 desen arasından üçünü seçip <b class="bge-dn"></b> üzerinde gösteriyoruz.</p></div></div>' +
      QS.map(function (q, i) { return '<div class="bge-q" data-k="' + q[0] + '"><h3><i>0' + (i + 1) + '</i>' + q[1] + '</h3><div class="bge-opts">' + q[2].map(function (o) { return '<button type="button" data-v="' + o[0] + '" aria-pressed="false">' + o[1] + '</button>'; }).join('') + '</div></div>'; }).join('') +
      '<div class="bge-res" aria-live="polite"></div>';
    pop.parentNode.insertBefore(box, pop.nextSibling);
    var ans = {}, dev = stage().d;
    box.querySelector('.bge-dn').textContent = dev.b + ' ' + dev.m;
    function inT(cat, key, s) { return (' ' + TAG[cat][key] + ' ').indexOf(' ' + s + ' ') >= 0; }
    function run() {
      var res = box.querySelector('.bge-res');
      if (!ans.style || !ans.color || !ans.place) { res.innerHTML = ''; return; }
      var sc = P.filter(function (p) { return !bgOut(p[0]); }).map(function (p, i) { var s = p[0]; return [s, (inT('color', ans.color, s) ? 3 : 0) + (inT('style', ans.style, s) ? 2 : 0) + (inT('place', ans.place, s) ? 1 : 0) - (FEAT.indexOf(s) < 0 ? .1 : 0) - i * .001]; }).sort(function (a, b) { return b[1] - a[1]; });
      var pick = [], fams = {};
      sc.forEach(function (x) { if (pick.length < 3 && !fams[FAM(x[0])]) { pick.push(x[0]); fams[FAM(x[0])] = 1; } });
      sc.forEach(function (x) { if (pick.length < 3 && pick.indexOf(x[0]) < 0) pick.push(x[0]); });
      res.innerHTML = pick.map(function (s, i) {
        return '<div class="bge-rc"><span class="n">' + (i ? (i + 1) + '. ÖNERİ' : 'EN UYGUN') + '</span><canvas width="500" height="500" role="img" aria-label="' + esc(dev.b + ' ' + dev.m + ' ' + NAME[s]) + '"></canvas><em>' + esc(NAME[s]) + '</em><small>' + esc(dev.b + ' ' + dev.m) + ' üzerinde</small><div><a class="bge-btn g" href="/' + dev.s + '?desen=' + s + '">İncele</a><button type="button" class="bge-btn" data-try="' + s + '">Sahnede dene</button></div></div>';
      }).join('');
      var cv = res.querySelectorAll('canvas');
      pick.forEach(function (s, i) { comp(dev, s, 500).then(function (c) { var b = document.createElement('canvas'); b.width = b.height = 500; wipe(cv[i], b, c, 900 + i * 200, 1); }); });
    }
    box.addEventListener('click', function (e) {
      var t = e.target.closest('[data-try]'); if (t) { stagePick(t.getAttribute('data-try')); return; }
      var b = e.target.closest('.bge-opts button'); if (!b) return;
      var q = b.closest('.bge-q'); ans[q.getAttribute('data-k')] = b.getAttribute('data-v');
      [].forEach.call(q.querySelectorAll('button'), function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      run();
    });
    onStage(function (s) { if (s.d.f !== dev.f) { dev = s.d; box.querySelector('.bge-dn').textContent = dev.b + ' ' + dev.m; run(); } });
    return true;
  }

  /* ===== 7: cizik testi ===== */
  function S7() {
    var why = document.querySelector('[data-bg-why]'); if (!why) return false; if (document.querySelector('[data-bge7]')) return true;
    var box = document.createElement('div'); box.className = 'bge'; box.setAttribute('data-bge7', '1'); box.id = 'bge-7';
    box.innerHTML = badge(7, 'Çizik testi') +
      '<div class="bge-sc"><div class="bge-sc-l"><h2>Çiz bakalım.</h2><p class="bge-sub">Fareyle ya da parmağınla cihazın üzerine çizik at. Sonra kaplamayı sök ve altına bak.</p>' +
      '<div class="bge-msg" aria-live="polite"></div><div style="display:flex;flex-wrap:wrap;gap:10px"><button type="button" class="bge-btn g" data-a="sok">Kaplamayı sök</button><button type="button" class="bge-btn" data-a="yeni">Yeniden kapla</button></div></div>' +
      '<div class="bge-sc-r"><canvas width="900" height="900" role="img" aria-label="Çizik testi: kaplamalı cihaz"></canvas><span class="bge-hint">✎ Cihazın üzerine çiz</span><div class="bge-ped" aria-hidden="true"></div></div></div>';
    why.parentNode.insertBefore(box, why);
    var cv = box.querySelector('canvas'), x = cv.getContext('2d'), N = 900;
    var sc = document.createElement('canvas'); sc.width = sc.height = N; var sx = sc.getContext('2d');
    var st = { d: stage().d, p: bgOut('carbon') ? 'tactical-black' : 'carbon', c: null, b: null, m: null, off: false, n: 0 };
    /* cizilebilir alan: cihaz govdesi eksi lens yuvasi (metal bayonet halkasi + ici: sensor/ayna). Halka = en buyuk, kareye yakin, ici bos acik gri metal bilesen */
    function wmask(c, b) {
      try {
        var B = b.getContext('2d').getImageData(0, 0, N, N).data, n = N * N, met = new Uint8Array(n), i, k, x0, y0;
        for (i = 0; i < n; i++) { k = i * 4; if (B[k + 3] > 100) { var r = B[k], g = B[k + 1], bl = B[k + 2], mx = Math.max(r, g, bl), mn = Math.min(r, g, bl); if ((r + g + bl) / 3 > 70 && mx - mn < 45) met[i] = 1; } }
        var dm = new Uint8Array(n);
        for (y0 = 0; y0 < N; y0++) for (x0 = 0; x0 < N; x0++) { if (!met[y0 * N + x0]) continue; for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) { var yy = y0 + dy, xx = x0 + dx; if (yy >= 0 && yy < N && xx >= 0 && xx < N) dm[yy * N + xx] = 1; } }
        var lab = new Int32Array(n), q = new Int32Array(n), L = 0, best = null, bs = 0;
        for (i = 0; i < n; i++) {
          if (!dm[i] || lab[i]) continue; L++; var h = 0, t = 0, mnx = N, mny = N, mxx = 0, mxy = 0, cnt = 0; q[t++] = i; lab[i] = L;
          while (h < t) { var p = q[h++], px = p % N, py = (p / N) | 0; cnt++; if (px < mnx) mnx = px; if (px > mxx) mxx = px; if (py < mny) mny = py; if (py > mxy) mxy = py;
            for (var ey = -1; ey <= 1; ey++) for (var ex = -1; ex <= 1; ex++) { var nx = px + ex, ny = py + ey; if (nx < 0 || ny < 0 || nx >= N || ny >= N) continue; var o = ny * N + nx; if (dm[o] && !lab[o]) { lab[o] = L; q[t++] = o; } } }
          var w = mxx - mnx + 1, hh = mxy - mny + 1;
          if (w > .15 * N && hh > .15 * N && w / hh > .8 && w / hh < 1.25 && w * hh > bs) {
            /* ici bos mu: kutu kenarindan komsu olmayan pikselleri doldur, ulasilamayanlar = delik */
            var bw = w + 2, bh = hh + 2, seen = new Uint8Array(bw * bh), qq = new Int32Array(bw * bh), a = 0, z = 0, ins = 0;
            var isC = function (xx, yy) { var X = xx + mnx - 1, Y = yy + mny - 1; return X >= 0 && Y >= 0 && X < N && Y < N && lab[Y * N + X] === L; };
            qq[z++] = 0; seen[0] = 1;
            while (a < z) { var pp = qq[a++], qx = pp % bw, qy = (pp / bw) | 0; [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var sx2 = qx + d[0], sy2 = qy + d[1]; if (sx2 < 0 || sy2 < 0 || sx2 >= bw || sy2 >= bh) return; var o2 = sy2 * bw + sx2; if (seen[o2] || isC(sx2, sy2)) return; seen[o2] = 1; qq[z++] = o2; }); }
            var fill = bw * bh - z; /* bilesen + delik */
            if (fill / (w * hh) > .6 && cnt / fill < .7) { bs = w * hh; best = { L: L, x: mnx - 1, y: mny - 1, bw: bw, bh: bh, seen: seen }; }
          }
        }
        var ex2 = new Uint8Array(n), area = 0, al = 0;
        if (best) for (var yy2 = 0; yy2 < best.bh; yy2++) for (var xx2 = 0; xx2 < best.bw; xx2++) { if (best.seen[yy2 * best.bw + xx2]) continue; var X2 = xx2 + best.x, Y2 = yy2 + best.y; if (X2 < 0 || Y2 < 0 || X2 >= N || Y2 >= N) continue; ex2[Y2 * N + X2] = 1; area++; }
        for (i = 0; i < n; i++) if (B[i * 4 + 3] > 100) al++;
        if (area > al * .35) area = 0; /* hatali tespit: cok buyuk */
        var mc = document.createElement('canvas'); mc.width = mc.height = N; var mxc = mc.getContext('2d'), im = mxc.createImageData(N, N), D = im.data;
        for (i = 0; i < n; i++) D[i * 4 + 3] = B[i * 4 + 3] > 100 ? 255 : 0;
        mxc.putImageData(im, 0, 0);
        if (area) {
          var ec = document.createElement('canvas'); ec.width = ec.height = N; var exc = ec.getContext('2d'), im2 = exc.createImageData(N, N), D2 = im2.data;
          for (i = 0; i < n; i++) if (ex2[i]) D2[i * 4 + 3] = 255;
          exc.putImageData(im2, 0, 0);
          mxc.globalCompositeOperation = 'destination-out'; for (var s2 = 0; s2 < 8; s2++) { var an = s2 * Math.PI / 4; mxc.drawImage(ec, Math.round(Math.cos(an) * 5), Math.round(Math.sin(an) * 5)); } mxc.drawImage(ec, 0, 0);
        }
        return mc;
      } catch (e) { return null; }
    }
    var tmp = document.createElement('canvas'); tmp.width = tmp.height = N; var tx = tmp.getContext('2d');
    function scr() { tx.globalCompositeOperation = 'source-over'; tx.clearRect(0, 0, N, N); tx.drawImage(sc, 0, 0); if (st.m) { tx.globalCompositeOperation = 'destination-in'; tx.drawImage(st.m, 0, 0); } return tmp; }
    function render() { if (!st.c) return; x.clearRect(0, 0, N, N); x.drawImage(st.c, 0, 0); x.save(); x.globalCompositeOperation = 'source-atop'; x.drawImage(scr(), 0, 0); x.restore(); }
    function load() { Promise.all([comp(st.d, st.p, N), bare(st.d, N)]).then(function (r) { st.c = r[0]; st.b = r[1]; st.m = wmask(r[0], r[1]); st.off = false; render(); }); }
    function flat() { var c = document.createElement('canvas'); c.width = c.height = N; var y = c.getContext('2d'); y.drawImage(st.c, 0, 0); y.globalCompositeOperation = 'source-atop'; y.drawImage(scr(), 0, 0); return c; }
    var drawing = false, lp = null;
    function pt(e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * N, (e.clientY - r.top) / r.height * N]; }
    function line(a, b) {
      var segs = 6, px = a[0], py = a[1];
      for (var i = 1; i <= segs; i++) {
        var t = i / segs, nx = a[0] + (b[0] - a[0]) * t + (Math.random() - .5) * 4, ny = a[1] + (b[1] - a[1]) * t + (Math.random() - .5) * 4;
        sx.strokeStyle = 'rgba(0,0,0,.35)'; sx.lineWidth = 3.2; sx.lineCap = 'round'; sx.beginPath(); sx.moveTo(px + 1.5, py + 1.5); sx.lineTo(nx + 1.5, ny + 1.5); sx.stroke();
        sx.strokeStyle = 'rgba(235,235,235,.75)'; sx.lineWidth = 1.6; sx.beginPath(); sx.moveTo(px, py); sx.lineTo(nx, ny); sx.stroke();
        px = nx; py = ny;
      }
    }
    cv.addEventListener('pointerdown', function (e) { if (st.off || !st.c) return; drawing = true; lp = pt(e); try { cv.setPointerCapture(e.pointerId); } catch (z) {} box.querySelector('.bge-hint').style.opacity = '0'; });
    cv.addEventListener('pointermove', function (e) { if (!drawing) return; var p = pt(e); line(lp, p); lp = p; st.n++; render(); if (st.n === 40) msg('İyi gidiyorsun. Şimdi <b>Kaplamayı sök</b> düğmesine bas.'); });
    window.addEventListener('pointerup', function () { drawing = false; });
    function msg(h) { box.querySelector('.bge-msg').innerHTML = h; }
    box.addEventListener('click', function (e) {
      var a = e.target.closest('[data-a]'); if (!a || !st.c) return;
      if (a.getAttribute('data-a') === 'sok' && !st.off) {
        st.off = true; wipe(cv, flat(), st.b, 1400, -1, function () { msg(st.n ? '<b>Cihaz tertemiz.</b> Çiziklerin hepsi kaplamada kaldı.' : '<b>Cihaz tertemiz.</b> Önce birkaç çizik atıp tekrar dene.'); });
      } else if (a.getAttribute('data-a') === 'yeni') {
        sx.clearRect(0, 0, N, N); st.n = 0; var from = st.off ? st.b : flat(); st.off = true;
        wipe(cv, from, st.c, 1100, 1, function () { st.off = false; msg(''); box.querySelector('.bge-hint').style.opacity = '1'; });
      }
    });
    onStage(function (s) { if (s.d.f !== st.d.f) { st.d = s.d; sx.clearRect(0, 0, N, N); st.n = 0; msg(''); load(); } });
    load();
    return true;
  }

  /* ===== kurulum ===== */
  var DONE = {};
  function build() {
    if (!document.getElementById('bge-css')) { var s = document.createElement('style'); s.id = 'bge-css'; s.textContent = css; document.head.appendChild(s); }
    if (!devs().length) return;
    watchStage();
    [['5', S5], ['7', S7]].forEach(function (f) { if (!DONE[f[0]] || !document.querySelector('[data-bge' + f[0] + ']')) { try { DONE[f[0]] = f[1](); } catch (e) { if (window.console) console.warn('bge', f[0], e); } } });
  }
  var q = false; function sch() { if (q) return; q = true; setTimeout(function () { q = false; if (location.pathname === '/' || location.pathname === '') build(); }, 300); }
  sch(); new MutationObserver(sch).observe(document.documentElement, { childList: true, subtree: true });
})();

/* ===== 21_ozellik.js ===== */
/* v65: set kurucu - tum desenler, cihaz cikarma, paylas duzeltmesi. v32: urun sahnesi, setini kapla, kombinini paylas, iki desen karsilastir, kesim haritasi (onizlemeden kalici) */
(function () {
  if (window.__bgOzellik) return; window.__bgOzellik = 1;
  var IMG = 'https://cdn.jsdelivr.net/gh/BedirhanAkyz/betaguard-onizleme@bc40ff841f042972d4aaf028dec4e22172584049/img/';
  var P = [
    ['royal-gold', 'Royal Gold'], ['royal-navy', 'Royal Navy'], ['royal-black', 'Royal Black'], ['carbon', 'Carbon'],
    ['tactical-black', 'Tactical Black'], ['tactical-grey', 'Tactical Grey'], ['tactical-green', 'Tactical Green'], ['tactical-blue', 'Tactical Blue'], ['tactical-red', 'Tactical Red'],
    ['hexagonal-silver', 'Hexagonal Silver'], ['hexagonal-blue', 'Hexagonal Blue'], ['hexagonal-green', 'Hexagonal Green'], ['hexagonal-red', 'Hexagonal Red'],
    ['topografik-black', 'Topografik Black'], ['topografik-white', 'Topografik White'], ['topografik-navy', 'Topografik Navy'], ['topografik-blue', 'Topografik Blue'], ['topografik-green', 'Topografik Green'], ['topografik-red', 'Topografik Red'],
    ['line-black', 'Line Black'], ['line-white', 'Line White'], ['line-navy', 'Line Navy'], ['line-blue', 'Line Blue'], ['line-cyan', 'Line Cyan'], ['line-red', 'Line Red'],
    ['nexus-white', 'Nexus White'], ['nexus-blue', 'Nexus Blue'], ['nexus-cyan', 'Nexus Cyan'], ['nexus-red', 'Nexus Red'],
    ['mono-black', 'Mono Black'], ['mono-white', 'Mono White'], ['mono-red', 'Mono Red'], ['mono-blue', 'Mono Blue'], ['mono-green', 'Mono Green'], ['mono-yellow', 'Mono Yellow'], ['mono-orange', 'Mono Orange'], ['mono-pink', 'Mono Pink'], ['mono-brown', 'Mono Brown'],
    ['lego', 'Lego']
  ];
  var NAME = {}; P.forEach(function (p) { NAME[p[0]] = p[1]; });
  var FEAT = ['royal-gold', 'carbon', 'topografik-navy', 'tactical-black', 'nexus-cyan', 'hexagonal-red', 'line-cyan', 'mono-white', 'royal-navy', 'tactical-green', 'line-red', 'mono-orange'];
  /* v51: ortak vitrin listesi 12_v26'dan gelir (satis verisine gore, tukenen desen cikmis halde); yoksa yukaridaki yedek */
  try { if (window.__BG && window.__BG.featured && window.__BG.featured.length === FEAT.length) FEAT = window.__BG.featured.slice(); } catch (e) {}
  function bgOut(s) { try { return !!(window.__BG && window.__BG.out && window.__BG.out(s)); } catch (e) { return false; } }
  var LIM = { 'line-red': 1, 'nexus-red': 1 };
  var NOBARE = { 'kamera-sony-alpha-a6300': 1, 'kamera-canon-eos-50d': 1 };
  var G = '#C9A45C';

  function devs() { return window.__bgDevices || []; }
  function bySlug(s) { var L = devs(); for (var i = 0; i < L.length; i++) if (L[i].s === s) return L[i]; return null; }
  var PV = /[?&]onizleme=/.test(location.search);
  var DEF = true ? { s: 'sony-alpha-a7r-v-kaplama', t: 'K', b: 'Sony', m: 'Alpha A7R V', p: 2000, f: 'kamera-sony-alpha-a7r-v' } : { s: 'sony-alpha-a7-iv-kaplama', t: 'K', b: 'Sony', m: 'Alpha A7 IV', p: 2000, f: 'kamera-sony-alpha-a7-mark-iv' };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(n) { return Number(n).toLocaleString('tr-TR') + ' ₺'; }
  function ease(k) { return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }

  var IMC = {};
  /* jsDelivr bazen "package size" 403 donuyor: once cdn, olmazsa GitHub raw (her zaman var), en son fastly (v56: sira degisti) */
  function alts(u) {
    var m = /^https:\/\/cdn\.jsdelivr\.net\/gh\/BedirhanAkyz\/betaguard-onizleme@([0-9a-f]+)\/(.*)$/.exec(u);
    if (!m) return [u];
    return [u, 'https://raw.githubusercontent.com/BedirhanAkyz/betaguard-onizleme/' + m[1] + '/' + m[2], u.replace('//cdn.jsdelivr', '//fastly.jsdelivr')];
  }
  function limg(u) {
    if (IMC[u]) return IMC[u];
    var L = alts(u);
    return (IMC[u] = new Promise(function (res) {
      (function tr(i) {
        if (i >= L.length) { delete IMC[u]; res(null); return; }
        var im = new Image(); im.crossOrigin = 'anonymous'; im.decoding = 'async';
        im.onload = function () { res(im); }; im.onerror = function () { tr(i + 1); }; im.src = L[i];
      })(0);
    }));
  }
  /* sonradan duzeltilen maskeler (kafes ici beyaz bosluklar) */
  var BARE_SHA = { 'drone-dji-avata-2': 'a73d0b39', 'drone-dji-avata-360': 'a73d0b39', 'drone-dji-avata': 'a73d0b39', 'drone-dji-neo-2': 'a73d0b39', 'drone-dji-neo': 'a73d0b39', 'lens-metabones-canon-ef-sony-e-smart-adapter': 'a73d0b39' };
  function ib(f) { return (window.__bgXB && window.__bgXB[f]) || IMG; }
  function bareUrl(f) { if (window.__bgXB && window.__bgXB[f]) return window.__bgXB[f] + f + '/bare.webp'; return BARE_SHA[f] ? IMG.replace(/@[0-9a-f]+\//, '@' + BARE_SHA[f] + '/') + f + '/bare.webp' : IMG + f + '/bare.webp'; }
  function comp(d, slug, N) {
    return Promise.all([limg(ib(d.f) + d.f + '/' + slug + '.webp'), limg(bareUrl(d.f))]).then(function (r) {
      var c = document.createElement('canvas'); c.width = c.height = N; var x = c.getContext('2d');
      if (r[0]) x.drawImage(r[0], 0, 0, N, N);
      if (r[1]) { x.globalCompositeOperation = 'destination-in'; x.drawImage(r[1], 0, 0, N, N); }
      else if (r[0]) { try { unwhite(x, N); } catch (e) {} }   /* maske yuklenemezse beyaz zemini kenardan doldurarak sil */
      return c;
    });
  }
  function unwhite(x, N) {
    var id = x.getImageData(0, 0, N, N), p = id.data, seen = new Uint8Array(N * N), st = [];
    function w(i) { var k = i * 4; return p[k] > 240 && p[k + 1] > 240 && p[k + 2] > 240; }
    for (var i = 0; i < N; i++) { st.push(i, (N - 1) * N + i, i * N, i * N + N - 1); }
    while (st.length) {
      var j = st.pop(); if (seen[j] || !w(j)) continue; seen[j] = 1; p[j * 4 + 3] = 0;
      var cx = j % N, cy = (j - cx) / N;
      if (cx > 0) st.push(j - 1); if (cx < N - 1) st.push(j + 1); if (cy > 0) st.push(j - N); if (cy < N - 1) st.push(j + N);
    }
    x.putImageData(id, 0, 0);
  }
  function bare(d, N) {
    return limg(bareUrl(d.f)).then(function (im) { var c = document.createElement('canvas'); c.width = c.height = N; if (im) c.getContext('2d').drawImage(im, 0, 0, N, N); return c; });
  }
  function glint(x, cx, N, W, col) {
    x.save(); x.globalCompositeOperation = 'source-atop';
    var g = x.createLinearGradient(cx - W, 0, cx + W, 0);
    g.addColorStop(0, 'rgba(' + col + ',0)'); g.addColorStop(.5, 'rgba(' + col + ',.9)'); g.addColorStop(1, 'rgba(' + col + ',0)');
    x.fillStyle = g; x.fillRect(cx - W, 0, 2 * W, N); x.restore();
  }
  /* cv tuvalinde from -> to gecisi (soldan saga, altin isik) */
  function wipe(cv, from, to, D, dir, cb) {
    var x = cv.getContext('2d'), N = cv.width, W = N * .09, t0 = 0, tok = {}; cv.__tok = tok;
    function fr(now) {
      if (cv.__tok !== tok) return;
      if (!t0) t0 = now;
      var k = Math.min(1, (now - t0) / D), e = ease(k), px = dir < 0 ? N - (e * (N + 2 * W) - W) : e * (N + 2 * W) - W;
      x.clearRect(0, 0, N, N); if (from) x.drawImage(from, 0, 0);
      x.save(); x.beginPath(); if (dir < 0) x.rect(Math.max(0, px), 0, N, N); else x.rect(0, 0, Math.max(0, px), N); x.clip(); x.drawImage(to, 0, 0); x.restore();
      if (k < 1) { glint(x, px, N, W, '255,236,190'); requestAnimationFrame(fr); } else { x.clearRect(0, 0, N, N); x.drawImage(to, 0, 0); if (cb) cb(); }
    }
    requestAnimationFrame(fr);
  }
  function show(cv, c) { cv.__tok = {}; var x = cv.getContext('2d'); x.clearRect(0, 0, cv.width, cv.height); x.drawImage(c, 0, 0); }

  /* sahnedeki secim: cihaz + desen */
  function stage() {
    var a = document.querySelector('.bgs-go'); var h = a ? a.getAttribute('href') || '' : '';
    var m = /^\/([^?]+)\?desen=([a-z0-9-]+)/.exec(h);
    var d = m && bySlug(m[1]);
    return { d: d || bySlug(DEF.s) || DEF, p: m && NAME[m[2]] ? m[2] : 'royal-gold', live: !!m };
  }
  var SUBS = [], last = '';
  function onStage(fn) { SUBS.push(fn); }
  function watchStage() {
    var a = document.querySelector('.bgs-go'); if (!a || a.__bgxW) return; a.__bgxW = 1;
    var sec = document.querySelector('[data-bgs]'), touched = 0;
    if (sec) ['pointerdown', 'keydown', 'input', 'touchend'].forEach(function (ev) { sec.addEventListener(ev, function (e) { if (e.target && e.target.closest && e.target.closest('.bgs-share')) return; touched = Date.now(); }, true); });
    new MutationObserver(function () { var h = a.getAttribute('href'); if (h === last) return; last = h; if (Date.now() - touched > 3000) return; var s = stage(); SUBS.forEach(function (f) { try { f(s); } catch (e) {} }); }).observe(a, { attributes: true, attributeFilter: ['href'] });
    last = a.getAttribute('href');
  }
  function stagePick(slug) {
    var b = document.querySelector('.bgs-cl button[data-p="' + slug + '"]');
    if (b) { b.click(); var s = document.querySelector('[data-bgs]'); if (s) s.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  }

  var css = [
    '.bgx{position:relative;max-width:1452px;width:calc(100% - 48px);margin:44px auto;padding:28px 24px 30px;box-sizing:border-box;color:#F2F0EB;font-family:Manrope,sans-serif;border:1px solid #1E1E21;border-radius:24px;background:radial-gradient(60% 80% at 80% 40%,rgba(201,164,92,.05),transparent 70%)}',
    '.bgx *{box-sizing:border-box}',
    '.bgx-bd{position:absolute;top:-13px;left:22px;display:inline-flex;align-items:center;gap:8px;padding:5px 12px;border-radius:999px;background:' + G + ';color:#0E0E0F;font:800 11px/1.2 Manrope,sans-serif;letter-spacing:.1em;z-index:5}',
    '.bgx h2{margin:0;font:italic 900 clamp(28px,3.4vw,42px)/1.05 Archivo,sans-serif!important;color:#F2F0EB}',
    '.bgx-sub{margin:8px 0 0;font-size:15px;line-height:1.6;color:#A9A59D;max-width:620px}',
    '.bgx-hd{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:22px}',
    '.bgx-chips{display:flex;flex-wrap:wrap;gap:8px}',
    '.bgx-chips button{width:40px;height:40px;padding:3px;border-radius:50%;border:2px solid #3A383F;background:#0E0E0F;cursor:pointer;transition:transform .2s,border-color .2s}',
    '.bgx-chips button:hover{transform:translateY(-2px)}.bgx-chips button.on{border-color:#E2C285}',
    '.bgx-chips img{width:100%!important;height:100%!important;border-radius:50%!important;object-fit:cover;display:block}',
    '.bgx-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 20px;border-radius:999px;border:1px solid #4A4850;background:transparent;color:#F2F0EB!important;font:700 14px Manrope,sans-serif;text-decoration:none!important;cursor:pointer;transition:background .2s,border-color .2s,color .2s}',
    '.bgx-btn:hover{border-color:' + G + '}.bgx-btn.g{background:' + G + ';border-color:' + G + ';color:#0E0E0F!important}.bgx-btn.g:hover{background:#E2C285}',
    '.bgx-old{position:relative;opacity:.5}.bgx-old:before{content:"MEVCUT HALİ";position:absolute;top:-10px;right:24px;z-index:3;padding:4px 10px;border-radius:999px;background:#2A292E;color:#A9A59D;font:800 10px Manrope,sans-serif;letter-spacing:.12em}',
    /* nav */
    '.bgx-nav{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:2147483000;display:flex;align-items:center;gap:6px;padding:6px 8px 6px 14px;border-radius:999px;background:rgba(14,14,15,.92);border:1px solid ' + G + ';box-shadow:0 10px 30px rgba(0,0,0,.5);font:800 11px Manrope,sans-serif;color:#E2C285;letter-spacing:.1em;backdrop-filter:blur(8px)}',
    '.bgx-nav button{width:32px;height:32px;border-radius:50%;border:1px solid #3A383F;background:#141416;color:#F2F0EB;font:800 13px Manrope,sans-serif;cursor:pointer}',
    '.bgx-nav button:hover{border-color:' + G + ';color:#E2C285}',
    /* 1+4 raf */
    '.bgx-row{margin-bottom:30px}',
    '.bgx-row-i{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;align-items:end;padding:0 6px}',
    '.bgx-it{position:relative;display:flex;flex-direction:column;align-items:center;text-decoration:none!important;color:#F2F0EB!important;padding-top:44px}',
    '.bgx-it canvas{width:100%;max-width:230px;aspect-ratio:1/1;display:block;transition:transform .35s ease,filter .35s ease;filter:drop-shadow(0 16px 16px rgba(0,0,0,.6));margin-bottom:-14%}',
    '.bgx-it:hover canvas,.bgx-it:focus-visible canvas{transform:translateY(-12px) scale(1.05);filter:drop-shadow(0 22px 22px rgba(0,0,0,.7)) drop-shadow(0 0 22px rgba(226,194,133,.35))}',
    '.bgx-lb{position:absolute;top:0;left:0;right:0;text-align:center;display:flex;flex-direction:column;gap:2px;opacity:0;transform:translateY(6px);transition:opacity .3s,transform .3s;pointer-events:none}',
    '.bgx-it:hover .bgx-lb,.bgx-it:focus-visible .bgx-lb{opacity:1;transform:none}',
    '.bgx-lb b{font-size:13px}.bgx-lb span{font-size:12px;color:#E2C285}',
    '.bgx-sp{position:absolute;left:8%;right:8%;bottom:-4px;height:120px;background:radial-gradient(60% 70% at 50% 100%,rgba(226,194,133,.2),transparent 70%);opacity:0;transition:opacity .35s;pointer-events:none}.bgx-it:hover .bgx-sp{opacity:1}',
    '.bgx-plate{height:14px;border-radius:3px;background:linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,.04));border-top:1px solid rgba(255,255,255,.35)}',
    '.bgx-led{height:3px;margin:0 2%;border-radius:3px;background:' + G + ';box-shadow:0 0 14px 3px rgba(201,164,92,.55),0 14px 40px 10px rgba(201,164,92,.16)}',
    '.bgx-wall{border-radius:20px;border:1px solid #26252A;padding:10px clamp(8px,2vw,28px) 4px;background:repeating-linear-gradient(90deg,#121214 0,#121214 118px,#141416 118px,#141416 120px)}',
    '.bgx-tag{font-size:13px;color:#A3A09A}.bgx-tag b{color:#E2C285}',
    '@media (max-width:760px){.bgx{width:auto;margin:30px 12px;padding:24px 14px}.bgx-row-i{grid-template-columns:repeat(2,minmax(0,1fr))}.bgx-lb{opacity:1;transform:none}.bgx-it{padding-top:40px}}',
    /* 5 test */
    '.bgx-q{display:flex;flex-direction:column;gap:12px;margin-bottom:18px}',
    '.bgx-q h3{margin:0;font:800 17px Manrope,sans-serif;color:#F2F0EB}.bgx-q h3 i{font-style:normal;color:#E2C285;margin-right:8px}',
    '.bgx-opts{display:flex;flex-wrap:wrap;gap:8px}',
    '.bgx-opts button{min-height:44px;padding:0 18px;border-radius:999px;border:1px solid #3A383F;background:#141416;color:#F2F0EB;font:700 14px Manrope,sans-serif;cursor:pointer;transition:background .2s,border-color .2s,color .2s}',
    '.bgx-opts button:hover{border-color:' + G + '}.bgx-opts button.on{background:' + G + ';border-color:' + G + ';color:#0E0E0F}',
    '.bgx-res{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:8px}',
    '.bgx-rc{border:1px solid #2A292E;border-radius:18px;background:radial-gradient(70% 60% at 50% 40%,rgba(201,164,92,.1),transparent 70%),#141416;padding:16px;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center}',
    '.bgx-rc canvas{width:100%;max-width:240px;aspect-ratio:1/1;filter:drop-shadow(0 16px 16px rgba(0,0,0,.6))}',
    '.bgx-rc em{font:italic 900 22px Archivo,sans-serif;color:#E2C285}.bgx-rc small{font-size:12px;color:#A3A09A}.bgx-rc .n{font:800 11px Manrope,sans-serif;letter-spacing:.14em;color:#8E8A83}',
    '.bgx-rc div{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:4px}',
    '@media (max-width:760px){.bgx-res{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:80%;overflow-x:auto;scroll-snap-type:x mandatory}.bgx-rc{scroll-snap-align:start}}',
    /* 7 cizik */
    '.bgx-sc{display:flex;flex-wrap:wrap;gap:28px;align-items:center}',
    '.bgx-sc-l{flex:1 1 300px;max-width:420px;display:flex;flex-direction:column;gap:16px}',
    '.bgx-sc-r{flex:2 1 420px;min-width:0;display:flex;flex-direction:column;align-items:center;position:relative}',
    '.bgx-sc-r canvas{width:min(560px,100%);aspect-ratio:1/1;touch-action:none;cursor:crosshair;filter:drop-shadow(0 26px 26px rgba(0,0,0,.6))}',
    '.bgx-hint{position:absolute;top:46%;left:50%;transform:translate(-50%,-50%);padding:10px 16px;border-radius:999px;background:rgba(14,14,15,.85);border:1px solid ' + G + ';font:700 13px Manrope,sans-serif;color:#E2C285;pointer-events:none;transition:opacity .4s;white-space:nowrap}',
    '.bgx-msg{font-size:15px;line-height:1.6;color:#B9B5AD;min-height:48px}.bgx-msg b{color:#7CD3A0}',
    '.bgx-ped{width:min(420px,80%);height:50px;margin-top:-30px;border-radius:50%;background:radial-gradient(ellipse at 50% 30%,#2A292E 0%,#161618 55%,transparent 80%);border-top:1px solid rgba(226,194,133,.45);box-shadow:0 -4px 30px rgba(201,164,92,.25)}',
    /* 3 aski */
    '.bgx-ak{display:flex;flex-wrap:wrap;gap:28px;align-items:center;margin-bottom:18px}',
    '.bgx-ak-c{flex:2 1 420px;min-width:0;display:flex;flex-direction:column;align-items:center;position:relative}',
    '.bgx-ak-c canvas{width:min(520px,100%);aspect-ratio:1/1;filter:drop-shadow(0 26px 26px rgba(0,0,0,.6));animation:bgxF 6s ease-in-out infinite}',
    '@keyframes bgxF{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}',
    '.bgx-ak-i{flex:1 1 240px;max-width:320px;display:flex;flex-direction:column;gap:12px}',
    '.bgx-ak-i em{font:italic 900 34px/1 Archivo,sans-serif;color:#E2C285}.bgx-ak-i small{font-size:13px;color:#A3A09A}',
    '.bgx-ak-sw{width:120px;height:160px;border-radius:12px;overflow:hidden;border:1px solid #3A383F;position:relative}.bgx-ak-sw img{width:100%!important;height:100%!important;object-fit:cover;display:block}',
    '.bgx-lim{position:absolute;top:8px;left:8px;padding:3px 7px;border-radius:5px;background:#0E0E0F;color:#E2C285;font:800 9px Manrope,sans-serif;letter-spacing:.12em}',
    '.bgx-grp{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}',
    '.bgx-grp button{min-height:36px;padding:0 14px;border-radius:999px;border:1px solid #3A383F;background:transparent;color:#F2F0EB;font:700 12px Manrope,sans-serif;cursor:pointer}',
    '.bgx-grp button.on{background:' + G + ';border-color:' + G + ';color:#0E0E0F}',
    '.bgx-rail{position:relative;border-radius:18px;border:1px solid #26252A;background:#121214;padding-bottom:12px}',
    '.bgx-rail:before{content:"";position:absolute;left:18px;right:18px;top:24px;height:6px;border-radius:3px;background:linear-gradient(180deg,#F2D9A0,#C9A45C 50%,#8A6D35);box-shadow:0 4px 10px rgba(0,0,0,.6)}',
    '.bgx-rail-t{position:relative;display:flex;gap:12px;overflow-x:auto;padding:16px 24px 8px;scroll-snap-type:x proximity;scrollbar-width:thin}',
    '.bgx-hg{flex:0 0 auto;width:104px;border:0;background:transparent;padding:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;color:#F2F0EB;font:700 11px Manrope,sans-serif;transform-origin:50% 0;scroll-snap-align:start}',
    '.bgx-hg:hover{animation:bgxSw 1.1s ease}',
    '@keyframes bgxSw{0%{transform:rotate(0)}30%{transform:rotate(5deg)}60%{transform:rotate(-3deg)}85%{transform:rotate(1.5deg)}100%{transform:rotate(0)}}',
    '.bgx-hg .cd{position:relative;width:92px;height:124px;margin-top:-2px;border-radius:9px;overflow:hidden;border:2px solid transparent;box-shadow:0 10px 18px rgba(0,0,0,.5);transition:transform .3s}',
    '.bgx-hg .cd img{width:100%!important;height:100%!important;object-fit:cover;display:block}',
    '.bgx-hg.on .cd{border-color:#E2C285;transform:translateY(8px) scale(1.07)}.bgx-hg.on span{color:#E2C285}',
    '.bgx-hg span{margin-top:9px;text-align:center}',
    /* 6 buyutec */
    '.bgx-mg{display:flex;flex-wrap:wrap;gap:28px;align-items:center}',
    '.bgx-mg-c{flex:2 1 420px;min-width:0;position:relative;display:flex;justify-content:center}',
    '.bgx-mg-c canvas.d{width:min(560px,100%);aspect-ratio:1/1;cursor:none;touch-action:none;filter:drop-shadow(0 26px 26px rgba(0,0,0,.6))}',
    '.bgx-lens{position:absolute;width:190px;height:190px;border-radius:50%;border:2px solid #E2C285;box-shadow:0 12px 30px rgba(0,0,0,.6),inset 0 0 0 4px rgba(14,14,15,.6);pointer-events:none;opacity:0;transition:opacity .2s;overflow:hidden;background:#0E0E0F}',
    '.bgx-lens canvas{width:100%;height:100%;display:block}',
    '.bgx-mg-l{flex:1 1 260px;max-width:380px;display:flex;flex-direction:column;gap:16px}',
    /* 2 adimlar */
    '.bgx-st{max-width:none;margin:44px 12px;padding:0;border:0}',
    '.bgx-st-scroll{position:relative;height:360vh}',
    '.bgx-st-sticky{position:sticky;top:0;height:100vh;display:flex;align-items:center;justify-content:center;overflow:hidden}',
    '.bgx-st-in{width:min(1240px,100%);display:flex;flex-wrap:wrap;gap:24px 40px;align-items:center;padding:0 24px;border:1px dashed rgba(201,164,92,.45);border-radius:24px;padding:40px 28px;position:relative}',
    '.bgx-st-l{flex:1 1 300px;max-width:420px;display:flex;flex-direction:column;gap:10px}',
    '.bgx-eb{font:800 12px/1 Manrope,sans-serif;letter-spacing:.2em;color:' + G + '}',
    '.bgx-step{display:flex;gap:14px;align-items:flex-start;width:100%;text-align:left;font-family:Manrope,sans-serif;color:inherit;cursor:pointer;padding:14px 16px;border-radius:14px;border:1px solid transparent;background:transparent;opacity:.42;transition:opacity .3s,border-color .3s,background .3s}',
    '.bgx-step:hover{opacity:.75}.bgx-step.dn{opacity:.6}',
    '.bgx-step .ic{flex:0 0 auto;width:42px;height:42px;border-radius:12px;border:1px solid #3A383F;display:flex;align-items:center;justify-content:center;transition:border-color .3s,background .3s}',
    '.bgx-step .ic svg{width:22px;height:22px;fill:none;stroke:#E2C285;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}',
    '.bgx-step.on .ic{border-color:' + G + ';background:rgba(201,164,92,.12)}',
    '.bgx-step b em{font:italic 900 14px Archivo,sans-serif;color:' + G + ';margin-right:8px;font-style:italic}',
    '.bgx-num{position:absolute;top:2%;left:50%;transform:translateX(-50%);font:italic 900 clamp(150px,18vw,260px)/1 Archivo,sans-serif;color:transparent;-webkit-text-stroke:1.5px rgba(226,194,133,.16);pointer-events:none;user-select:none}',
    '.bgx-num.in{animation:bgxNum .5s ease}@keyframes bgxNum{from{opacity:0;transform:translate(-50%,16px)}to{opacity:1;transform:translateX(-50%)}}',
    '.bgx-st-r{position:relative}',
    '.bgx-st-r canvas{position:relative;z-index:1}',
    '.bgx-cap{margin:2px 0 0;font:700 15px Manrope,sans-serif;color:#E2C285;min-height:22px;text-align:center}',
    '.bgx-dots{display:flex;gap:8px;margin-top:10px}.bgx-dots i{width:46px;height:4px;border-radius:4px;background:#2A292E;overflow:hidden;position:relative}.bgx-dots i:after{content:"";position:absolute;inset:0;background:' + G + ';transform-origin:0 50%;transform:scaleX(var(--f,0))}',
    '.bgx-end{display:flex;flex-wrap:wrap;gap:10px;margin-top:8px;opacity:0;transform:translateY(8px);transition:opacity .4s,transform .4s;pointer-events:none}.bgx-end.on{opacity:1;transform:none;pointer-events:auto}',
    '.bgx-step.on{opacity:1;border-color:#3A3426;background:linear-gradient(120deg,#1B1912,#141317 70%)}',
    '.bgx-step i{font:italic 900 26px/1 Archivo,sans-serif;color:' + G + ';font-style:italic;min-width:38px}',
    '.bgx-step b{display:block;font:800 17px Manrope,sans-serif;color:#F2F0EB;margin-bottom:4px}.bgx-step span{font-size:14px;line-height:1.55;color:#A9A59D}',
    '.bgx-st-r{flex:2 1 420px;min-width:0;display:flex;flex-direction:column;align-items:center}',
    '.bgx-st-r canvas{width:min(520px,100%);aspect-ratio:1/1;filter:drop-shadow(0 26px 26px rgba(0,0,0,.6))}',
    '.bgx-bar{width:min(420px,80%);height:4px;border-radius:4px;background:#2A292E;overflow:hidden;margin-top:6px}.bgx-bar i{display:block;height:100%;width:0;background:' + G + '}',
    '@media (max-width:760px){.bgx-st-in{padding:30px 14px;gap:14px}.bgx-st-l{order:2}.bgx-st-r{order:1}.bgx-step{padding:10px 12px}.bgx-step span{display:none}.bgx-step.on span{display:block}.bgx-st-r canvas{width:min(330px,100%)}}'
  ].join('');

  function badge() { return ''; }
  function chips(list, cls) { return '<div class="bgx-chips ' + (cls || '') + '">' + list.map(function (s) { return '<button type="button" data-p="' + s + '" aria-label="' + esc(NAME[s]) + '" aria-pressed="false"><img alt="" loading="lazy" src="' + 'https://cdn.jsdelivr.net/gh/BedirhanAkyz/betaguard-onizleme@be80079143a83e31b983e978b49a9b548c00f653/img/site/desen/' + s + '.webp"></button>'; }).join('') + '</div>'; }
  function markChips(root, s) { [].forEach.call(root.querySelectorAll('.bgx-chips button'), function (b) { var on = b.getAttribute('data-p') === s; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); }); }

  /* ================= ONIZLEME v3: urun sahnesi, set kurucu, paylas, karsilastir, kesim haritasi ================= */
  var TYPEN = { K: 'Kamera', L: 'Lens', D: 'Drone', G: 'Gimbal', A: 'Aksiyon kamera' };
  var css2 = [
    /* 1 urun sahnesi */
    '.bgp{position:absolute;inset:0;z-index:2;background:radial-gradient(55% 55% at 50% 50%,rgba(var(--g,201,164,92),.18),rgba(var(--g,201,164,92),.04) 55%,transparent 75%),radial-gradient(120% 90% at 50% 0%,#18181A 0%,#0E0E0F 70%);transition:opacity .3s}',
    '.bgp.off{opacity:0;pointer-events:none}',
    '.bgp-st{position:absolute;left:6%;right:6%;top:4%;bottom:12%;touch-action:pan-y;user-select:none;-webkit-user-select:none}',
    '.bgp-st canvas,.bgp-st img{position:absolute;inset:0;width:100%!important;height:100%!important;object-fit:contain;display:block;border-radius:0!important;aspect-ratio:auto!important}',
    '.bgp-st canvas{filter:drop-shadow(0 26px 26px rgba(0,0,0,.6))}',
    '.bgp-bare{clip-path:inset(0 50% 0 0);opacity:0;transition:opacity .3s;pointer-events:none}',
    '.bgp.cmp .bgp-bare{opacity:1}',
    '.bgp-hd{position:absolute;top:8%;bottom:8%;left:50%;width:2px;margin-left:-1px;background:' + G + ';box-shadow:0 0 12px rgba(201,164,92,.7);opacity:0;transition:opacity .3s;pointer-events:none}',
    '.bgp-hd i{position:absolute;top:50%;left:50%;width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:50%;background:#0E0E0F;border:2px solid ' + G + ';display:flex;align-items:center;justify-content:center;color:#E2C285;font:700 14px Manrope,sans-serif;font-style:normal}',
    '.bgp.cmp .bgp-hd{opacity:1}',
    '.bgp-lb{position:absolute;top:4%;font:800 10px Manrope,sans-serif;letter-spacing:.16em;color:#A3A09A;opacity:0;transition:opacity .3s}.bgp-lb.l{left:6%}.bgp-lb.r{right:6%;color:#E2C285}.bgp.cmp .bgp-lb{opacity:1}',
    '.bgp-pd{position:absolute;left:20%;right:20%;bottom:9%;height:7%;border-radius:50%;background:radial-gradient(ellipse at 50% 30%,#2A292E 0%,#161618 55%,transparent 80%);border-top:1px solid rgba(226,194,133,.45);box-shadow:0 -4px 26px rgba(var(--g,201,164,92),.3)}',
    '.bgp-bt{position:absolute;left:14px;bottom:62px;display:flex;flex-wrap:wrap;gap:8px;z-index:4}',
    '.bgp-bt button{display:inline-flex;align-items:center;gap:6px;min-height:38px;padding:0 14px;border-radius:999px;border:1px solid #3A383F;background:rgba(14,14,15,.85);color:#F2F0EB;font:700 12px Manrope,sans-serif;cursor:pointer}',
    '.bgp-bt button:hover{border-color:' + G + '}.bgp.cmp .bgp-bt button[data-a="cmp"]{background:' + G + ';color:#0E0E0F;border-color:' + G + '}',
    '.bgp-bd{position:absolute;top:12px;left:12px;z-index:4}',
    '.bgp-back{position:absolute;right:14px;bottom:62px;z-index:4;display:none;min-height:38px;padding:0 14px;border-radius:999px;border:1px solid ' + G + ';background:rgba(14,14,15,.85);color:#E2C285;font:700 12px Manrope,sans-serif;cursor:pointer}',
    /* 2 set kurucu */
    '.bgk-sl{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-bottom:16px}',
    '.bgk-s{position:relative;border:1px solid #2A292E;border-radius:14px;background:#141416;padding:12px}',
    '.bgk-s label{display:block;font:800 11px Manrope,sans-serif;letter-spacing:.16em;color:#8E8A83;margin-bottom:6px}',
    '.bgk-s input{width:100%;background:#0E0E0F!important;border:1px solid #3A383F!important;border-radius:10px;padding:11px 12px;color:#F2F0EB!important;font:600 14px Manrope,sans-serif;outline:none}',
    '.bgk-s input:focus{border-color:' + G + '!important}',
    '.bgk-sg{position:absolute;left:12px;right:12px;top:calc(100% - 6px);z-index:20;background:#141416;border:1px solid #3A383F;border-radius:12px;overflow:hidden;display:none;box-shadow:0 16px 30px rgba(0,0,0,.5)}',
    '.bgk-sg button{display:block;width:100%;text-align:left;padding:10px 12px;border:0;background:transparent;color:#D9D5CD;font:500 14px Manrope,sans-serif;cursor:pointer}.bgk-sg button:hover{background:#1E1E21;color:#fff}',
    '.bgk-lh{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:26px;margin-bottom:6px}.bgk-lh label{margin:0!important}',
    '.bgk-x{display:inline-flex;align-items:center;gap:5px;height:26px;padding:0 10px!important;border-radius:999px;border:1px solid #3A383F!important;background:transparent!important;color:#A3A09A!important;cursor:pointer;font:700 11px/1 Manrope,sans-serif!important;letter-spacing:.02em;flex:none}',
    '.bgk-x:hover{border-color:#E2C285!important;color:#E2C285!important}.bgk-x svg{display:block;flex:none}',
    '.bgk-s.em .bgk-x{visibility:hidden}.bgk-s.em{border-style:dashed}.bgk-s.em input::placeholder{color:#7C786F}',
    '.bgk-pw{border:1px solid #2A292E;border-radius:16px;background:#121214;padding:14px 16px 16px;margin:-6px 0 14px}',
    '.bgk-ph{display:flex;align-items:baseline;gap:10px;margin-bottom:12px;font-family:Manrope,sans-serif}.bgk-ph span{font-weight:800;font-size:11px;letter-spacing:.16em;color:#8E8A83;text-transform:uppercase}.bgk-ph b{font:italic 900 18px Archivo,Manrope,sans-serif;color:#E2C285}.bgk-ph em{margin-left:auto;font-style:normal;font-size:12px;color:#7C786F}',
    '.bgx-chips.bgk-pt{display:flex;flex-wrap:wrap;gap:14px 28px}',
    '.bgk-fm{display:flex;flex-direction:column;gap:6px}.bgk-fm>span{font:700 11px Manrope,sans-serif;color:#7C786F;letter-spacing:.04em}.bgk-fm>div{display:flex;flex-wrap:wrap;gap:6px}',
    '.bgx-chips.bgk-pt button{width:34px;height:34px;padding:2px}.bgx-chips.bgk-pt button[disabled]{opacity:.28;cursor:not-allowed;transform:none}',
    '.bgk-sum div a{display:inline-flex;align-items:center;gap:6px;min-width:0}.bgk-sum div a .nm{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bgk-sum div a .pt{flex:none;font-size:12px;color:#8E8A83;padding:2px 8px;border:1px solid #2A292E;border-radius:999px}.bgk-sum div a .cv{flex:none;color:#8E8A83;transition:transform .2s,color .2s}.bgk-sum div a:hover .cv{transform:translateX(2px);color:#E2C285}',
    '@media (max-width:760px){.bgx-chips.bgk-pt{gap:10px 18px}.bgx-chips.bgk-pt button{width:30px;height:30px}.bgk-pw{padding:12px}.bgk-sum div a .pt{display:none}}',
    '.bgk-sc{position:relative;border-radius:20px;border:1px solid #26252A;background:linear-gradient(180deg,#141416 0%,#0F0F10 78%,#121110 100%);padding:10px;overflow:hidden}',
    '.bgk-sc canvas{width:100%;aspect-ratio:1500/700;display:block}',
    '.bgk-bot{display:flex;flex-wrap:wrap;gap:20px;align-items:flex-start;justify-content:space-between;margin-top:16px}',
    '.bgk-sum{flex:1 1 320px;max-width:520px;border:1px solid #2A292E;border-radius:16px;background:#141416;padding:16px 18px;font-size:14px}',
    '.bgk-sum div{display:flex;justify-content:space-between;gap:12px;padding:5px 0;color:#D9D5CD}.bgk-sum div a{color:#D9D5CD!important;text-decoration:none!important}.bgk-sum div a:hover{color:#E2C285!important}.bgk-sum div>:last-child{white-space:nowrap;flex:none}',
    '.bgk-sum .ds{color:#7CD3A0}.bgk-sum .tt{border-top:1px solid #2A292E;margin-top:6px;padding-top:10px;font:800 18px Manrope,sans-serif;color:#F2F0EB}',
    '.bgk-act{flex:1 1 240px;display:flex;flex-direction:column;gap:10px;align-items:flex-start}',
    '.bgk-act small{font-size:12px;color:#8E8A83;line-height:1.5}',
    '@media (max-width:760px){.bgk-sl{grid-template-columns:none;gap:8px}.bgk-s{padding:8px 10px}.bgk-sc{padding:4px}.bgk-sc canvas{aspect-ratio:1000/540}}',
    /* 4 karsilastir */
    '.bgc{display:flex;flex-wrap:wrap;gap:24px;align-items:center}',
    '.bgc-c{flex:2 1 460px;min-width:0;position:relative;display:flex;flex-direction:column;align-items:center}',
    '.bgc-st{position:relative;width:min(600px,100%);aspect-ratio:1/1;touch-action:pan-y;cursor:ew-resize;user-select:none}',
    '.bgc-st canvas{position:absolute;inset:0;width:100%;height:100%;filter:drop-shadow(0 26px 26px rgba(0,0,0,.6))}',
    '.bgc-hd{position:absolute;top:6%;bottom:6%;width:2px;margin-left:-1px;background:' + G + ';box-shadow:0 0 12px rgba(201,164,92,.7);pointer-events:none}',
    '.bgc-hd i{position:absolute;top:50%;left:50%;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:#0E0E0F;border:2px solid ' + G + ';display:flex;align-items:center;justify-content:center;color:#E2C285;font:700 15px Manrope,sans-serif;font-style:normal}',
    '.bgc-nm{position:absolute;top:2%;font:italic 900 20px Archivo,sans-serif;color:#E2C285;pointer-events:none}.bgc-nm.l{left:2%}.bgc-nm.r{right:2%;text-align:right}',
    '.bgc-l{flex:1 1 280px;max-width:400px;display:flex;flex-direction:column;gap:14px}',
    '.bgc-l h3{margin:6px 0 0;font:800 13px Manrope,sans-serif;letter-spacing:.14em;color:#8E8A83}',
    '.bgx-chips .bgc-bare{width:auto!important;height:40px!important;padding:0 14px!important;border-radius:999px!important;border:2px solid #3A383F;background:#0E0E0F;color:#F2F0EB;font:700 12px Manrope,sans-serif;cursor:pointer}.bgx-chips .bgc-bare.on{border-color:#E2C285;color:#E2C285}',
    '.bgc-q{padding:0;border:0;background:transparent}.bgc-q .bgk-sg{left:0;right:0;top:calc(100% + 4px)}',
    '.bgc-dn{margin:4px 0 0;font:700 14px Manrope,sans-serif;color:#A9A59D;text-align:center}',
    /* 5 kesim haritasi */
    '.bgm{display:flex;flex-wrap:wrap;gap:28px;align-items:center}',
    '.bgm-c{flex:2 1 460px;min-width:0;display:flex;flex-direction:column;align-items:center}',
    '.bgm-c canvas{width:min(580px,100%);aspect-ratio:1/1;filter:drop-shadow(0 26px 26px rgba(0,0,0,.6))}',
    '.bgm-l{flex:1 1 300px;max-width:420px;display:flex;flex-direction:column;gap:12px}',
    '.bgm-k{display:flex;gap:12px;align-items:flex-start;width:100%;text-align:left;padding:12px 14px;border-radius:14px;border:1px solid #2A292E;background:#141416;color:#F2F0EB;font-family:Manrope,sans-serif;cursor:pointer;transition:border-color .2s,background .2s}',
    '.bgm-k:hover,.bgm-k.on{border-color:' + G + ';background:#1B1912}',
    '.bgm-k i{flex:0 0 auto;width:18px;height:18px;border-radius:5px;margin-top:2px}',
    '.bgm-k b{display:block;font-size:15px;margin-bottom:3px}.bgm-k span{font-size:13px;line-height:1.5;color:#A9A59D}',
    '.bgm-tb{display:flex;flex-wrap:wrap;gap:6px}',
    '.bgm-tb button{min-height:36px;padding:0 14px;border-radius:999px;border:1px solid #3A383F;background:transparent;color:#F2F0EB;font:700 12px Manrope,sans-serif;cursor:pointer}.bgm-tb button.on{background:' + G + ';border-color:' + G + ';color:#0E0E0F}',
    /* paylas */
    '.bgs-share{display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:0 16px;border-radius:999px;border:1px solid ' + G + ';background:transparent;color:#E2C285;font:700 13px Manrope,sans-serif;cursor:pointer;align-self:flex-start}',
    '.bgs-share:hover{background:rgba(201,164,92,.12)}',
    '.bgx-toast{position:fixed;left:50%;bottom:70px;transform:translateX(-50%);z-index:2147483001;padding:10px 16px;border-radius:999px;background:#141416;border:1px solid ' + G + ';color:#E2C285;font:700 13px Manrope,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.5)}'
  ].join('');
  var SHARE_IC = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7"/><path d="M12 3v12"/><path d="M7 8l5-5 5 5"/></svg>';
  function toast(t) { var d = document.createElement('div'); d.className = 'bgx-toast'; d.textContent = t; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 2600); }

  /* ===== 3: kombinini paylas (1080x1920 hikaye gorseli) ===== */
  function ped(x, cx, cy, w, h) {
    var g = x.createRadialGradient(cx, cy - h * .2, 10, cx, cy, w * .55); g.addColorStop(0, '#2A292E'); g.addColorStop(.6, '#161618'); g.addColorStop(1, 'rgba(14,14,15,0)');
    x.save(); x.fillStyle = g; x.beginPath(); x.ellipse(cx, cy, w / 2, h / 2, 0, 0, 6.283); x.fill();
    x.strokeStyle = 'rgba(226,194,133,.55)'; x.lineWidth = 2; x.beginPath(); x.ellipse(cx, cy, w / 2, h / 2, 0, Math.PI * 1.05, Math.PI * 1.95); x.stroke(); x.restore();
  }
  function card(list, slug) {
    var W = 1080, H = 1920, c = document.createElement('canvas'); c.width = W; c.height = H; var x = c.getContext('2d');
    var bg = x.createRadialGradient(W / 2, H * .45, 50, W / 2, H * .45, W * .9); bg.addColorStop(0, '#1C1A16'); bg.addColorStop(.55, '#111112'); bg.addColorStop(1, '#0B0B0C');
    x.fillStyle = bg; x.fillRect(0, 0, W, H);
    x.strokeStyle = 'rgba(201,164,92,.7)'; x.lineWidth = 3; x.strokeRect(46, 46, W - 92, H - 92);
    x.fillStyle = '#E2C285'; x.font = 'italic 900 64px Archivo, sans-serif'; x.textAlign = 'center'; x.fillText('BETAGUARD', W / 2, 190);
    x.fillStyle = '#8E8A83'; x.font = '700 26px Manrope, sans-serif'; x.fillText('CİHAZA ÖZEL ÜRETİM KAPLAMA', W / 2, 245);
    return Promise.all(list.map(function (d) { return comp(d, slug, 1000); })).then(function (cs) {
      if (cs.length === 1) { ped(x, W / 2, 1210, 760, 120); x.save(); x.shadowColor = 'rgba(0,0,0,.6)'; x.shadowBlur = 50; x.shadowOffsetY = 30; x.drawImage(cs[0], 40, 260, 1000, 1000); x.restore(); }
      else {
        var n = cs.length, sz = n === 2 ? 560 : 470, pos = n === 2 ? [[300, 640], [780, 980]] : [[540, 560], [300, 1000], [780, 1000]];
        cs.forEach(function (cc, i) { var p = pos[i]; ped(x, p[0], p[1] + sz * .36, sz * .8, 80); x.save(); x.shadowColor = 'rgba(0,0,0,.6)'; x.shadowBlur = 40; x.shadowOffsetY = 24; x.drawImage(cc, p[0] - sz / 2, p[1] - sz / 2, sz, sz); x.restore(); });
      }
      x.fillStyle = '#E2C285'; x.font = 'italic 900 110px Archivo, sans-serif'; x.fillText(NAME[slug], W / 2, 1460);
      x.fillStyle = '#F2F0EB'; x.font = '700 40px Manrope, sans-serif';
      var t = list.length === 1 ? list[0].b + ' ' + list[0].m : list.map(function (d) { return d.m; }).join(' · ');
      while (x.measureText(t).width > W - 160 && t.length > 10) t = t.slice(0, -2); x.fillText(t, W / 2, 1540);
      x.fillStyle = '#A9A59D'; x.font = '600 34px Manrope, sans-serif'; x.fillText(list.length === 1 ? '39 desenden biri' : 'Aynı desenle set', W / 2, 1600);
      x.fillStyle = '#C9A45C'; x.fillRect(W / 2 - 60, 1680, 120, 3);
      x.fillStyle = '#F2F0EB'; x.font = '800 40px Manrope, sans-serif'; x.fillText('betaguard.com.tr', W / 2, 1760);
      x.fillStyle = '#E2C285'; x.font = '700 34px Manrope, sans-serif'; x.fillText('@betaguard.tr', W / 2, 1815);
      return c;
    });
  }
  function shareCard(list, slug) {
    toast('Görsel hazırlanıyor…');
    card(list, slug).then(function (c) {
      c.toBlob(function (b) {
        if (!b) { toast('Görsel oluşturulamadı'); return; }
        var fn = 'betaguard-' + (list.length === 1 ? list[0].s.replace(/-kaplama$/, '') : 'set') + '-' + slug + '.png';
        try { var f = new File([b], fn, { type: 'image/png' }); if (navigator.canShare && navigator.canShare({ files: [f] }) && /Mobi|Android|iPhone/i.test(navigator.userAgent)) { navigator.share({ files: [f], title: 'Betaguard', text: NAME[slug] + ' · betaguard.com.tr' }).catch(function () {}); return; } } catch (e) {}
        /* v65: baglantiyi sayfaya eklemeden tikla; site yonlendiricisi blob adresini sayfa sanip hata sayfasina gidiyordu */ var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = fn; a.rel = 'noopener'; a.addEventListener('click', function (ev) { ev.stopPropagation(); }); a.dispatchEvent(new MouseEvent('click', { bubbles: false, cancelable: true, view: window })); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
        toast('Görsel indirildi');
      }, 'image/png');
    });
  }
  function copyLink(u) {
    function ok() { toast('Link kopyalandı'); }
    function fb() { var t = document.createElement('textarea'); t.value = u; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;top:-100px;opacity:0'; document.body.appendChild(t); t.select(); t.setSelectionRange(0, u.length); var r = false; try { r = document.execCommand('copy'); } catch (e) {} t.remove(); if (r) ok(); else window.prompt ? (toast('Link: ' + u)) : 0; }
    try { if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(u).then(ok, fb); return; } } catch (e) {}
    fb();
  }
  function S3share() {
    var r = document.querySelector('[data-bgs] .bgs-r'); if (!r) return false; if (r.querySelector('.bgs-share')) return true;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'bgs-share'; b.innerHTML = SHARE_IC + 'Kombinini paylaş';
    b.addEventListener('click', function () { var s = stage(); copyLink(location.origin + '/' + s.d.s + '?desen=' + s.p); });   /* v72: gorsel yerine baglanti kopyala */
    r.appendChild(b); return true;
  }

  /* ===== 1: urun sayfasi sahnesi ===== */
  function S1() {
    var d = bySlug(location.pathname.replace(/^\/|\/$/g, '')); if (!d) return false;
    var main = document.querySelector('.bg-gal-main'); if (!main) return false;
    if (main.querySelector('.bgp')) return true;
    var o = document.createElement('div'); o.className = 'bgp'; o.setAttribute('data-bgx1', '1');
    o.innerHTML = '' +
      '<div class="bgp-pd" aria-hidden="true"></div><div class="bgp-st"><canvas width="1000" height="1000" role="img"></canvas></div>' +
      '<div class="bgp-bt"><button type="button" data-a="sh">' + SHARE_IC + 'Paylaş</button></div>';
    main.appendChild(o);
    var back = document.createElement('button'); back.type = 'button'; back.className = 'bgp-back'; back.textContent = 'Sahneye dön'; main.appendChild(back);
    var cv = o.querySelector('canvas'), st = { p: null, c: null };
    function cur() { var pp = document.querySelector('.bg-pp'); var m = pp && /Desen:\s*([^\n]+)/.exec(pp.innerText || ''); var nm = m && m[1].trim(); for (var k in NAME) if (NAME[k] === nm) return k; var q = /[?&]desen=([a-z0-9-]+)/.exec(location.search); return q && NAME[q[1]] ? q[1] : 'line-black'; }
    function setP(s) {
      if (s === st.p) return; st.p = s;
      o.style.setProperty('--g', ({ 'royal-gold': '201,164,92', 'line-red': '190,52,42', 'nexus-cyan': '31,181,201', 'tactical-green': '90,165,72', 'mono-white': '232,230,224', 'mono-orange': '226,98,10', 'hexagonal-red': '192,40,58', 'topografik-navy': '40,90,170' })[s] || '201,164,92');
      comp(d, s, 1000).then(function (c) { if (st.p !== s) return; if (st.c) wipe(cv, st.c, c, 1100, 1); else show(cv, c); st.c = c; });
      o.classList.remove('off'); back.style.display = 'none';
    }
    o.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-a]'); if (!b) return;
      shareCard([d], st.p || cur());
    });
    var ctl = main.querySelector('.bg-gal-ctl');
    if (ctl) ctl.addEventListener('click', function () { o.classList.add('off'); back.style.display = 'inline-flex'; }, true);
    back.addEventListener('click', function () { o.classList.remove('off'); back.style.display = 'none'; });
    var pp = document.querySelector('.bg-pp');
    if (pp) new MutationObserver(function () { setP(cur()); }).observe(pp, { subtree: true, childList: true, characterData: true });
    setP(cur());
    return true;
  }

  /* ===== 2: setini kapla ===== */
  var KDEF = [['K', true ? 'kamera-sony-alpha-a7r-v' : 'kamera-sony-alpha-a7-mark-iv'], ['L', 'lens-sony-fe-24-70mm-f2-8-gm-ii'], ['D', 'drone-dji-mini-4-pro']];
  function byDir(f) { var L = devs(); for (var i = 0; i < L.length; i++) if (L[i].f === f) return L[i]; return null; }
  function find(q, types) {
    if (window.__bg26 && window.__bg26.find) return window.__bg26.find(q).filter(function (d) { return !types || types.indexOf(d.t) >= 0; }).slice(0, 6);   /* v50: ortak alaka sirali arama */
    q = String(q || '').toLowerCase().replace(/\bmark\s*/g, '').trim(); var toks = q.split(/\s+/).filter(Boolean);
    return devs().filter(function (d) { if (types && types.indexOf(d.t) < 0) return false; var k = d.key || (d.b + ' ' + d.m).toLowerCase(); return toks.every(function (t) { return k.indexOf(t) >= 0; }); }).slice(0, 6);
  }
  /* v65: set kurucuda 39 desenin tamami, aileye gore gruplu */
  var CHEV = '<svg class="cv" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
  var FAM = [['Royal', /^royal-/], ['Tactical', /^tactical-/], ['Hexagonal', /^hexagonal-/], ['Topografik', /^topografik-/], ['Line', /^line-/], ['Nexus', /^nexus-/], ['Mono', /^mono-/], ['Özel', /^(carbon|lego)$/]];
  function ptPanel() {
    var h = '<div class="bgk-pw"><div class="bgk-ph"><span>Desen</span><b class="bgk-ptn"></b><em>' + P.length + ' desen</em></div><div class="bgx-chips bgk-pt" role="group" aria-label="Desen seç">';
    FAM.forEach(function (f) {
      var L = P.filter(function (p) { return f[1].test(p[0]); }); if (!L.length) return;
      h += '<div class="bgk-fm"><span>' + f[0] + '</span><div>' + L.map(function (p) { var o = bgOut(p[0]); return '<button type="button" data-p="' + p[0] + '" title="' + esc(p[1]) + (o ? ' (tükendi)' : '') + '" aria-label="' + esc(p[1]) + (o ? ', tükendi' : '') + '" aria-pressed="false"' + (o ? ' disabled' : '') + '><img alt="" loading="lazy" src="https://cdn.jsdelivr.net/gh/BedirhanAkyz/betaguard-onizleme@be80079143a83e31b983e978b49a9b548c00f653/img/site/desen/' + p[0] + '.webp"></button>'; }).join('') + '</div></div>';
    });
    return h + '</div></div>';
  }
  function S2k() {
    var anchor = document.querySelector('[data-bge5]') || document.querySelector('.bg26-pop'); if (!anchor) return false; if (document.querySelector('[data-bgx2k]')) return true;
    var box = document.createElement('div'); box.className = 'bgx'; box.setAttribute('data-bgx2k', '1'); box.id = 'bgx-2';
    var SL = [['K', 'KAMERA', ['K']], ['L', 'LENS', ['L']], ['D', 'DRONE / AKSİYON / GİMBAL', ['D', 'A', 'G']]];
    box.innerHTML = badge(2, 'Setini kapla') +
      '<div class="bgx-hd"><div><h2>Setini aynı desenle kapla.</h2><p class="bgx-sub">Bir, iki ya da üç cihazını seç; deseni seç, yan yana gör. ' + (window.BG_YS ? 'Yıl sonuna özel tüm kaplamalarda %20 indirim otomatik hesaplanır.' : '2 kaplamaya 250 ₺, 3 ve üzerine 500 ₺ indirim otomatik hesaplanır.') + '</p></div></div>' + ptPanel() +
      '<div class="bgk-sl">' + SL.map(function (s, i) { return '<div class="bgk-s" data-i="' + i + '"><div class="bgk-lh"><label for="bgk-q' + i + '">' + s[1] + '</label><button type="button" class="bgk-x" aria-label="' + s[1] + ' cihazını setten çıkar"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>Çıkar</button></div><input id="bgk-q' + i + '" type="text" autocomplete="off" placeholder="Model yaz, eklemek istemezsen boş bırak"><div class="bgk-sg"></div></div>'; }).join('') + '</div>' +
      '<div class="bgk-sc"><canvas width="1500" height="700" role="img" aria-label="Set önizlemesi"></canvas></div>' +
      '<div class="bgk-bot"><div class="bgk-sum" aria-live="polite"></div><div class="bgk-act"><button type="button" class="bgx-btn g" data-a="sh">' + SHARE_IC + 'Setimi paylaş</button><small>Cihaz adına dokun, kendi sayfası seçtiğin desenle açılsın. İndirim sepette otomatik uygulanır.</small></div></div>';
    anchor.parentNode.insertBefore(box, anchor.nextSibling);
    var st = { p: 'royal-gold', it: KDEF.map(function (k) { return byDir(k[1]); }), cs: [] };
    var cv = box.querySelector('canvas'), x = cv.getContext('2d'), W = 1500, H = 700, prev = null, tok = 0;
    function dims() { var mob = (box.clientWidth || 1000) < 640; var w = mob ? 1000 : 1500, h = mob ? 540 : 700; if (cv.width !== w || cv.height !== h) { cv.width = W = w; cv.height = H = h; prev = null; } }
    function bb(c) {
      if (c.__bb) return c.__bb;
      var t = document.createElement('canvas'); t.width = t.height = 120; var y = t.getContext('2d'); y.drawImage(c, 0, 0, 120, 120);
      var x0 = 120, x1 = 0, y0 = 120, y1 = 0;
      try { var a = y.getImageData(0, 0, 120, 120).data; for (var j = 0; j < 120; j++) for (var i = 0; i < 120; i++) if (a[(j * 120 + i) * 4 + 3] > 40) { if (i < x0) x0 = i; if (i > x1) x1 = i; if (j < y0) y0 = j; if (j > y1) y1 = j; } } catch (e) { x0 = 10; y0 = 10; x1 = 110; y1 = 110; }
      if (x1 < x0) { x0 = 10; y0 = 10; x1 = 110; y1 = 110; }
      return (c.__bb = [x0 / 120, y0 / 120, (x1 + 1) / 120, (y1 + 1) / 120]);
    }
    function scene(cs) {
      var c = document.createElement('canvas'); c.width = W; c.height = H; var y = c.getContext('2d');
      var dl = document.createElement('canvas'); dl.width = W; dl.height = H; var z = dl.getContext('2d'); c.__dev = dl;
      var on = st.it.map(function (d, i) { return d ? i : -1; }).filter(function (i) { return i >= 0; }), n = on.length;
      var fy = H * .8;
      /* raf: cam plaka + altin LED + yansima zemini */
      var fl = y.createLinearGradient(0, fy, 0, H); fl.addColorStop(0, 'rgba(201,164,92,.10)'); fl.addColorStop(1, 'rgba(14,14,15,0)'); y.fillStyle = fl; y.fillRect(0, fy, W, H - fy);
      var pl = y.createLinearGradient(0, fy - 2, 0, fy + 16); pl.addColorStop(0, 'rgba(255,255,255,.22)'); pl.addColorStop(1, 'rgba(255,255,255,.04)'); y.fillStyle = pl; y.fillRect(W * .04, fy - 2, W * .92, 18);
      y.fillStyle = 'rgba(255,255,255,.45)'; y.fillRect(W * .04, fy - 2, W * .92, 1.5);
      y.save(); y.shadowColor = 'rgba(226,194,133,.9)'; y.shadowBlur = 22; y.fillStyle = '#E2C285'; y.fillRect(W * .06, fy + 16, W * .88, 3); y.restore();
      if (!n) return c;
      /* gercek boyuta yakin ortak olcek: her cihaz turu icin yaklasik mm; lens bayonet altta dik durur */
      var it = on.map(function (i) {
        var cc = cs[i]; if (!cc) return null; var d = st.it[i], t = d.t;
        var q = bb(cc), S = cc.width, sw = (q[2] - q[0]) * S, sh = (q[3] - q[1]) * S, img = document.createElement('canvas');
        if (t === 'L') { img.width = Math.round(sh); img.height = Math.round(sw); var g = img.getContext('2d'); g.translate(img.width, 0); g.rotate(Math.PI / 2); g.drawImage(cc, q[0] * S, q[1] * S, sw, sh, 0, 0, sw, sh); }
        else { img.width = Math.round(sw); img.height = Math.round(sh); img.getContext('2d').drawImage(cc, q[0] * S, q[1] * S, sw, sh, 0, 0, sw, sh); }
        var w = img.width, h = img.height, mm = t === 'K' ? 132 / w : t === 'L' ? 82 / w : t === 'D' ? 175 / w : t === 'A' ? 72 / w : t === 'G' ? 260 / h : 130 / w;
        return { img: img, w: w, h: h, mw: w * mm, mh: h * mm };
      }).filter(Boolean);
      var gap = W * .045, tw = it.reduce(function (a, o) { return a + o.mw; }, 0), mh = Math.max.apply(null, it.map(function (o) { return o.mh; }));
      var K = Math.min((W * (W < 1200 ? .9 : .82) - gap * (it.length - 1)) / tw, H * .68 / mh), tot = tw * K + gap * (it.length - 1), x0 = (W - tot) / 2;
      it.forEach(function (o) {
        var cc = o.img, b = [0, 0, 1, 1], S = 1, bw = o.w, bh = o.h, dw = o.mw * K, dh = o.mh * K, dx = x0, cx = dx + dw / 2, dy = fy - dh; x0 += dw + gap;
        /* temas golgesi */
        y.save(); var cg = y.createRadialGradient(cx, fy, 4, cx, fy, dw * .55); cg.addColorStop(0, 'rgba(0,0,0,.75)'); cg.addColorStop(1, 'rgba(0,0,0,0)'); y.fillStyle = cg; y.beginPath(); y.ellipse(cx, fy + 2, dw * .55, 14, 0, 0, 6.283); y.fill(); y.restore();
        /* yansima */
        var rf = document.createElement('canvas'); rf.width = Math.max(1, Math.round(dw)); rf.height = Math.max(1, Math.round(dh * .45)); var r = rf.getContext('2d');
        r.save(); r.translate(0, dh); r.scale(1, -1); r.drawImage(cc, b[0] * S, b[1] * S, bw, bh, 0, 0, dw, dh); r.restore();
        r.globalCompositeOperation = 'destination-in'; var rg = r.createLinearGradient(0, 0, 0, rf.height); rg.addColorStop(0, 'rgba(0,0,0,.28)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); r.fillStyle = rg; r.fillRect(0, 0, rf.width, rf.height);
        y.drawImage(rf, dx, fy + 18);
        /* cihaz */
        y.save(); y.shadowColor = 'rgba(0,0,0,.55)'; y.shadowBlur = 26; y.shadowOffsetY = 10; y.drawImage(cc, b[0] * S, b[1] * S, bw, bh, dx, dy, dw, dh); y.restore();
        z.drawImage(cc, b[0] * S, b[1] * S, bw, bh, dx, dy, dw, dh);
      });
      return c;
    }
    function render() {
      dims(); var my = ++tok;
      Promise.all(st.it.map(function (d) { return d ? comp(d, st.p, 600) : Promise.resolve(null); })).then(function (cs) {
        if (my !== tok) return; var s = scene(cs);
        var k = function () { prev = s; };
        if (prev) { var tmp = document.createElement('canvas'); tmp.width = W; tmp.height = H; wipeWide(prev, s, k); } else { x.clearRect(0, 0, W, H); x.drawImage(s, 0, 0); k(); }
      });
      sum(); markChips(box, st.p); box.style.setProperty('--g', '201,164,92');
      st.it.forEach(function (d, i) { box.querySelector('#bgk-q' + i).value = d ? d.b + ' ' + d.m : ''; box.querySelector('.bgk-s[data-i="' + i + '"]').classList.toggle('em', !d); });
      var pn = box.querySelector('.bgk-ptn'); if (pn) pn.textContent = NAME[st.p] || '';
    }
    function wipeWide(a, b, cb) {
      var t0 = 0, D = 1100, Wd = 120, my = tok, gl = null;
      function fr(now) { if (my !== tok) return; if (!t0) t0 = now; var k = Math.min(1, (now - t0) / D), px = ease(k) * (W + 2 * Wd) - Wd;
        x.clearRect(0, 0, W, H); x.drawImage(a, 0, 0); x.save(); x.beginPath(); x.rect(0, 0, Math.max(0, px), H); x.clip(); x.drawImage(b, 0, 0); x.restore();
        if (k < 1) {
          if (!gl) { gl = document.createElement('canvas'); gl.width = W; gl.height = H; }
          var gx = gl.getContext('2d'); gx.globalCompositeOperation = 'source-over'; gx.clearRect(0, 0, W, H); gx.drawImage(b.__dev || b, 0, 0); gx.globalCompositeOperation = 'source-in';
          var g = gx.createLinearGradient(px - Wd, 0, px + Wd, 0); g.addColorStop(0, 'rgba(255,236,190,0)'); g.addColorStop(.5, 'rgba(255,236,190,.85)'); g.addColorStop(1, 'rgba(255,236,190,0)'); gx.fillStyle = g; gx.fillRect(px - Wd, 0, 2 * Wd, H);
          x.drawImage(gl, 0, 0); requestAnimationFrame(fr);
        } else { x.clearRect(0, 0, W, H); x.drawImage(b, 0, 0); cb(); } }
      requestAnimationFrame(fr);
    }
    function sum() {
      var L = st.it.filter(Boolean), sub = L.reduce(function (a, d) { return a + (+d.p || 0); }, 0), ds = window.BG_YS ? Math.round(sub * (L.length ? 0.20 : 0)) : (L.length >= 3 ? 500 : L.length === 2 ? 250 : 0), tot = sub - ds;
      var h = L.map(function (d) { return '<div><a href="/' + d.s + '?desen=' + st.p + '">' + '<span class="nm">' + esc(d.b + ' ' + d.m) + '</span><span class="pt">' + esc(NAME[st.p]) + '</span>' + CHEV + '</a><span>' + fmt(d.p) + '</span></div>'; }).join('');
      if (!L.length) h = '<div><span>Setine en az bir cihaz ekle.</span></div>';
      h += '<div><span>Ara toplam</span><span>' + fmt(sub) + '</span></div>';
      h += '<div class="ds"><span>' + (window.BG_YS ? 'Yıl sonu indirimi' + (ds ? ' (%20)' : '') : 'Set indirimi' + (ds ? ' (' + L.length + ' kaplama)' : '')) + '</span><span>' + (ds ? '−' + fmt(ds) : (L.length === 1 && !window.BG_YS ? 'bir cihaz daha ekle: −250 ₺' : '—')) + '</span></div>';
      h += '<div><span>Kargo</span><span>' + (tot >= 2000 ? 'Ücretsiz' : '200 ₺') + '</span></div>';
      h += '<div class="tt"><span>Toplam</span><span>' + fmt(tot + (tot >= 2000 || !L.length ? 0 : 200)) + '</span></div>';
      box.querySelector('.bgk-sum').innerHTML = h;
    }
    [].forEach.call(box.querySelectorAll('.bgk-s'), function (s) {
      var i = +s.getAttribute('data-i'), inp = s.querySelector('input'), sg = s.querySelector('.bgk-sg'), list = [];
      inp.addEventListener('focus', function () { inp.select(); });
      inp.addEventListener('input', function () { list = inp.value.trim().length < 2 ? [] : find(inp.value, SL[i][2]); sg.innerHTML = list.map(function (d, k) { return '<button type="button" data-k="' + k + '"><b>' + esc(d.b) + '</b> ' + esc(d.m) + ' <span style="color:#8E8A83;font-size:12px">· ' + fmt(d.p) + '</span></button>'; }).join(''); sg.style.display = list.length ? 'block' : 'none'; });
      sg.addEventListener('mousedown', function (e) { var b = e.target.closest('button'); if (!b) return; e.preventDefault(); st.it[i] = list[+b.getAttribute('data-k')]; sg.style.display = 'none'; inp.blur(); render(); });
      inp.addEventListener('blur', function () { setTimeout(function () { sg.style.display = 'none'; if (!inp.value.trim() && st.it[i]) { st.it[i] = null; render(); return; } var d = st.it[i]; inp.value = d ? d.b + ' ' + d.m : ''; }, 150); });
      s.querySelector('.bgk-x').addEventListener('click', function () { st.it[i] = null; render(); });
    });
    box.querySelector('.bgx-chips').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b && !b.disabled) { st.p = b.getAttribute('data-p'); render(); } });
    function pre(s) { st.it.forEach(function (d) { if (d) { limg(ib(d.f) + d.f + '/' + s + '.webp'); limg(bareUrl(d.f)); } }); }
    ['pointerover', 'pointerdown', 'focusin'].forEach(function (ev) { box.querySelector('.bgx-chips').addEventListener(ev, function (e) { var b = e.target.closest('button'); if (b) pre(b.getAttribute('data-p')); }); });
    try { var io = new IntersectionObserver(function (es) { if (!es[0].isIntersecting) return; io.disconnect(); if (navigator.connection && navigator.connection.saveData) return; var i = 0; (function nx() { if (i >= FEAT.length) return; pre(FEAT[i++]); setTimeout(nx, 350); })(); }, { rootMargin: '300px' }); io.observe(box); } catch (e) {}
    window.addEventListener('resize', function () { var w = box.clientWidth; if ((w < 640) !== (W < 1200)) render(); });
    box.querySelector('[data-a="sh"]').addEventListener('click', function () { var L = st.it.filter(Boolean); if (L.length) shareCard(L, st.p); });
    onStage(function (s) { if (s.p !== st.p) { st.p = s.p; render(); } });
    render();
    return true;
  }

  /* ===== 4: iki deseni karsilastir ===== */
  var CT = [['K', 'Kamera', true ? 'kamera-sony-alpha-a7r-v' : 'kamera-sony-alpha-a7-mark-iv'], ['L', 'Lens', 'lens-sony-fe-24-70mm-f2-8-gm-ii'], ['D', 'Drone', 'drone-dji-mini-4-pro'], ['A', 'Aksiyon', 'aksiyon-kamera-dji-osmo-pocket-3']];
  function S4() {
    var anchor = document.querySelector('[data-bgx2k]'); if (!anchor) return false; if (document.querySelector('[data-bgx4]')) return true;
    var box = document.createElement('div'); box.className = 'bgx'; box.setAttribute('data-bgx4', '1'); box.id = 'bgx-4';
    var bareChip = '<button type="button" class="bgc-bare" data-p="__bare" aria-pressed="false">Kaplamasız</button>';
    box.innerHTML = '<div class="bgc"><div class="bgc-l"><h2>Karşılaştır.</h2><p class="bgx-sub">Cihazını seç; solda kaplamasız halini ya da bir deseni, sağda başka bir deseni gör. Ortadaki tutamacı sürükle.</p>' +
      '<h3>CİHAZ</h3><div class="bgm-tb" role="group" aria-label="Cihaz">' + CT.filter(function (t) { return byDir(t[2]); }).map(function (t) { return '<button type="button" data-f="' + t[2] + '">' + t[1] + '</button>'; }).join('') + '</div>' +
      '<div class="bgk-s bgc-q"><input type="text" autocomplete="off" placeholder="Başka model yaz…" aria-label="Cihaz ara"><div class="bgk-sg"></div></div>' +
      '<h3>SOL</h3><div class="bgx-chips L">' + bareChip + chips(FEAT).replace(/^<div class="bgx-chips ">/, '').replace(/<\/div>$/, '') + '</div><h3>SAĞ</h3>' + chips(FEAT, 'R') + '</div>' +
      '<div class="bgc-c"><div class="bgc-st"><canvas width="1000" height="1000" role="img" aria-label="Karşılaştırma"></canvas><span class="bgc-nm l"></span><span class="bgc-nm r"></span><div class="bgc-hd" aria-hidden="true"><i>‹›</i></div></div><div class="bgx-ped" aria-hidden="true"></div><p class="bgc-dn"></p></div></div>';
    anchor.parentNode.insertBefore(box, anchor.nextSibling);
    var cv = box.querySelector('canvas'), x = cv.getContext('2d'), stg = box.querySelector('.bgc-st'), hd = box.querySelector('.bgc-hd');
    var st = { d: stage().d, l: '__bare', r: 'royal-gold', cl: null, cr: null, pos: 50 };
    function nm(p) { return p === '__bare' ? 'Kaplamasız' : NAME[p]; }
    function img(p) { return p === '__bare' ? bare(st.d, 1000) : comp(st.d, p, 1000); }
    function draw() {
      x.clearRect(0, 0, 1000, 1000); var X = st.pos * 10;
      if (st.cr) { x.save(); x.beginPath(); x.rect(X, 0, 1000 - X, 1000); x.clip(); x.drawImage(st.cr, 0, 0); x.restore(); }
      if (st.cl) { x.save(); x.beginPath(); x.rect(0, 0, X, 1000); x.clip(); x.drawImage(st.cl, 0, 0); x.restore(); }
      hd.style.left = st.pos + '%';
    }
    function load() {
      box.querySelector('.bgc-dn').textContent = st.d.b + ' ' + st.d.m;
      box.querySelector('.bgc-nm.l').textContent = nm(st.l); box.querySelector('.bgc-nm.r').textContent = nm(st.r);
      [].forEach.call(box.querySelectorAll('.bgx-chips.L button'), function (b) { var on = b.getAttribute('data-p') === st.l; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      [].forEach.call(box.querySelectorAll('.bgx-chips.R button'), function (b) { var on = b.getAttribute('data-p') === st.r; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      [].forEach.call(box.querySelectorAll('.bgm-tb button'), function (b) { b.classList.toggle('on', b.getAttribute('data-f') === st.d.f); });
      var d = st.d; Promise.all([img(st.l), img(st.r)]).then(function (r) { if (d !== st.d) return; st.cl = r[0]; st.cr = r[1]; draw(); });
    }
    var drag = false;
    function pos(e) { var r = stg.getBoundingClientRect(); st.pos = clamp((e.clientX - r.left) / r.width * 100, 3, 97); draw(); }
    stg.addEventListener('pointerdown', function (e) { drag = true; pos(e); try { stg.setPointerCapture(e.pointerId); } catch (z) {} });
    stg.addEventListener('pointermove', function (e) { if (drag || e.pointerType === 'mouse' && e.buttons) pos(e); });
    stg.addEventListener('pointerup', function () { drag = false; });
    box.addEventListener('click', function (e) {
      var t = e.target.closest('.bgm-tb button'); if (t) { st.d = byDir(t.getAttribute('data-f')) || st.d; load(); return; }
      var b = e.target.closest('.bgx-chips button'); if (!b) return; if (b.closest('.L')) st.l = b.getAttribute('data-p'); else st.r = b.getAttribute('data-p'); load();
    });
    var inp = box.querySelector('.bgc-q input'), sg = box.querySelector('.bgc-q .bgk-sg'), list = [];
    inp.addEventListener('input', function () { list = inp.value.trim().length < 2 ? [] : find(inp.value); sg.innerHTML = list.map(function (d, k) { return '<button type="button" data-k="' + k + '"><b>' + esc(d.b) + '</b> ' + esc(d.m) + '</button>'; }).join(''); sg.style.display = list.length ? 'block' : 'none'; });
    sg.addEventListener('mousedown', function (e) { var b = e.target.closest('button'); if (!b) return; e.preventDefault(); st.d = list[+b.getAttribute('data-k')]; sg.style.display = 'none'; inp.value = ''; inp.blur(); load(); });
    inp.addEventListener('blur', function () { setTimeout(function () { sg.style.display = 'none'; }, 150); });
    load();
    return true;
  }

  /* ===== kurulum ===== */
  function nav() {
    if (document.querySelector('.bgx-nav')) return;
    var n = document.createElement('div'); n.className = 'bgx-nav'; n.setAttribute('role', 'navigation'); n.setAttribute('aria-label', 'Önizlemeler');
    n.innerHTML = 'ÖNİZLEME ' + [1, 2, 3, 4, 5].map(function (i) { return '<button type="button" data-n="' + i + '" aria-label="Önizleme ' + i + '">' + i + '</button>'; }).join('') + '<button type="button" data-x="1" aria-label="Önizlemeyi kapat">×</button>';
    n.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.getAttribute('data-x')) { location.href = location.pathname; return; }
      var k = +b.getAttribute('data-n'), V = (/[?&]onizleme=([0-9a-f]+)/.exec(location.search) || [])[1] || '';
      var home = location.pathname === '/' || location.pathname === '';
      if (k === 1) { if (home) { location.href = '/sony-alpha-a7-iv-kaplama?desen=royal-gold&onizleme=' + V; } else { var g = document.querySelector('.bg-gal'); if (g) g.scrollIntoView({ behavior: 'smooth', block: 'center' }); } return; }
      if (!home) { location.href = '/?onizleme=' + V + '#bgx-' + k; return; }
      var el = k === 3 ? document.querySelector('[data-bgs]') : document.getElementById('bgx-' + k); if (!el) return;
      scrollTo({ top: el.getBoundingClientRect().top + scrollY - 70, behavior: 'smooth' });
    });
    document.body.appendChild(n);
  }
  function build() {
    if (!document.getElementById('bgx-css')) { var s = document.createElement('style'); s.id = 'bgx-css'; s.textContent = css + css2; document.head.appendChild(s); }
    if (!devs().length) return;
    var home = location.pathname === '/' || location.pathname === '';
    var L = home ? [['3', S3share], ['2k', S2k], ['4', S4]] : [['1', S1]];
    if (home) watchStage();
    L.forEach(function (f) { try { f[1](); } catch (e) { if (window.console) console.warn('bgx', f[0], e); } });
    if (home && location.hash && /^#bgx-\d$/.test(location.hash) && !build.j) { var el = document.querySelector(location.hash); if (el) { build.j = 1; setTimeout(function () { el.scrollIntoView({ block: 'start' }); }, 600); } }
  }
  /* v55: urun sayfasinda sahne (S1) galeri kurulur kurulmaz gelsin (sayfa sahneyle birlikte acilir); ana sayfada eski gecikme */
  var q = false; function sch() { if (q) return; q = true; setTimeout(function () { q = false; build(); }, location.pathname === '/' || location.pathname === '' ? 400 : 120); }
  /* v55: cihaz sayfasinda sahne gorselleri (desenli cihaz + maske) paket calisir calismaz istenir; galerinin kurulmasini beklemez */
  try { (function () { var d0 = bySlug(location.pathname.replace(/^\/|\/$/g, '')); if (!d0) return; var q0 = /[?&]desen=([a-z0-9-]+)/.exec(location.search), s0 = q0 && NAME[q0[1]] ? q0[1] : 'line-black'; limg(ib(d0.f) + d0.f + '/' + s0 + '.webp'); limg(bareUrl(d0.f)); })(); } catch (e) {}
  sch(); new MutationObserver(sch).observe(document.documentElement, { childList: true, subtree: true });
})();

/* ===== 22_sira.js ===== */
/* v35: ana sayfa bolum sirasi - tek akis (kesfet -> karar -> guven -> sepet -> sss). Bolumler [data-bg-top] icinde sirayla dizilir */
(function () {
  if (window.__bgSira) return; window.__bgSira = 1;
  var ORDER = [
    'section.bgs', 'section.bg-hero', '#bg-find', 'section.bg26-pop', '.bg-marq',
    '[data-bg-desen]', '#bge-5', '#bgx-4',
    '[data-bg-why]', '#bge-7', '#nasil-uygulanir',
    '#bgx-2', '[data-bg-kt]',
    '[data-bg-best]', '[data-bg-insta]', '[data-bg-faq]'
  ];
  var NEED = ['section.bgs', '#bg-find', '[data-bg-desen]', '[data-bg-why]', '[data-bg-faq]'];
  var moves = 0;
  function home() { return location.pathname === '/' || location.pathname === ''; }
  function run() {
    if (!home() || moves > 40) return;
    var top = document.querySelector('[data-bg-top]'); if (!top) return;
    for (var i = 0; i < NEED.length; i++) if (!document.querySelector(NEED[i])) return;
    var els = ORDER.map(function (s) { return document.querySelector(s); }).filter(function (e) { return e && !e.contains(top) && !top.parentElement.isSameNode(e); });
    var ok = true;
    for (var k = 0; k < els.length; k++) {
      if (els[k].parentElement !== top) { ok = false; break; }
      if (k && !(els[k - 1].compareDocumentPosition(els[k]) & 4)) { ok = false; break; }
    }
    if (ok) return;
    moves++;
    els.forEach(function (e) { top.appendChild(e); });
  }
  var q = false; function sch() { if (q) return; q = true; setTimeout(function () { q = false; run(); }, 350); }
  sch(); new MutationObserver(sch).observe(document.documentElement, { childList: true, subtree: true });
})();

/* ===== 23_urun_anim.js ===== */
/* v36: urun sayfasi animasyonlari (onizlemeden kalici): sepete eklenince set indirimi cubugu (sepetteki gercek adet), buton onayi + sepet ikonu nabzi, kaydirinca bir kez belirme. Hareketi azalt acikken animasyon yok */
(function () {
  if (window.__bgUrunAnim) return; window.__bgUrunAnim = 1;
  var RM = false; try { RM = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  var css = [
    '[data-bg-pcart][data-bg-pcart][data-bg-pcart][data-bg-pcart]{background:#C9A45C!important;border-color:#C9A45C!important;transition:background .2s ease,box-shadow .2s ease,transform .15s ease}',
    '[data-bg-pcart][data-bg-pcart][data-bg-pcart][data-bg-pcart]:hover,*:hover>[data-bg-pcart][data-bg-pcart][data-bg-pcart][data-bg-pcart]:hover{background:#D9B873!important;border-color:#D9B873!important;box-shadow:0 8px 24px rgba(201,164,92,.28)}',
    '[data-bg-pcart][data-bg-pcart][data-bg-pcart][data-bg-pcart]:active{transform:scale(.985)}',
    '.bga-bar{box-sizing:border-box;width:100%;margin-top:10px;border:1px solid #2A292E;border-radius:14px;background:#141416;padding:0 14px;font:600 13px/1.4 Manrope,sans-serif;color:#D9D5CE;overflow:hidden;max-height:0;opacity:0;transition:max-height .45s ease,opacity .35s ease,padding .45s ease}',
    '.bga-bar.on{max-height:130px;opacity:1;padding-top:12px;padding-bottom:12px}',
    '.bga-bar b{color:#E2C285}.bga-tr{position:relative;height:6px;border-radius:6px;background:#26252A;margin-top:9px;overflow:hidden}',
    '.bga-tr i{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:6px;background:linear-gradient(90deg,#C9A45C,#E2C285);transition:width .9s cubic-bezier(.2,.8,.2,1) .15s;overflow:hidden}',
    '.bga-tr i:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);transform:translateX(-100%);animation:bgaSh 1.4s ease .9s 1}',
    '@keyframes bgaSh{to{transform:translateX(100%)}}',
    '.bga-st{display:flex;justify-content:space-between;margin-top:6px;font:600 11px/1 Manrope,sans-serif;color:#8E8A83}.bga-st span.on{color:#E2C285}',
    '.bga-ok{position:absolute;inset:0;z-index:20;display:flex;align-items:center;justify-content:center;gap:8px;border-radius:inherit;background:#E2C285;color:#141210;font:800 15px/1 Manrope,sans-serif;opacity:0;transform:scale(.96);transition:opacity .2s ease,transform .25s ease;pointer-events:none}',
    '.bga-ok.on{opacity:1;transform:none}',
    '.bga-ok svg{width:20px;height:20px}.bga-ok path{stroke-dasharray:24;stroke-dashoffset:24;transition:stroke-dashoffset .45s ease .1s}.bga-ok.on path{stroke-dashoffset:0}',
    '@keyframes bgaPulse{0%{transform:scale(1)}30%{transform:scale(1.28)}60%{transform:scale(.94)}100%{transform:scale(1)}}',
    '@keyframes bgaPing{0%{box-shadow:0 0 0 0 rgba(226,194,133,.7)}100%{box-shadow:0 0 0 12px rgba(226,194,133,0)}}',
    '.bga-pulse{animation:bgaPulse .6s cubic-bezier(.3,.7,.3,1) 1,bgaPing .8s ease-out 1;border-radius:50%}',
    '.bga-rv{opacity:0;transform:translateY(22px);transition:opacity .7s ease,transform .7s cubic-bezier(.2,.8,.2,1)}.bga-rv.in{opacity:1;transform:none}'
  ].join('');
  function isProd() { return !!document.querySelector('.bg-pp') && !!document.querySelector('[data-bg-pcart]'); }

  /* sepet ikonu ve sayisi (ust menu) */
  function cartIcon() {
    var c = [].filter.call(document.querySelectorAll('body *'), function (e) {
      var r = e.getBoundingClientRect(); if (r.top > 80 || r.bottom < 0 || r.width < 20 || r.width > 60 || !e.offsetParent) return false;
      return [].some.call(e.querySelectorAll('.rich-text'), function (x) { return /^\d+$/.test(x.textContent.trim()); });
    });
    return c.length ? c[c.length - 1] : null;
  }
  function count() { var ci = cartIcon(); if (!ci) return null; var t = [].filter.call(ci.querySelectorAll('.rich-text'), function (x) { return /^\d+$/.test(x.textContent.trim()); })[0]; return t ? +t.textContent.trim() : null; }

  function ensureBar(btn) {
    var bar = document.querySelector('.bga-bar'); if (bar) return bar;
    bar = document.createElement('div'); bar.className = 'bga-bar'; bar.setAttribute('aria-live', 'polite');
    bar.innerHTML = '<div class="bga-msg"></div><div class="bga-tr"><i></i></div><div class="bga-st">' + (window.BG_YS ? '<span>Tüm kaplamalarda %20</span>' : '<span>1 kaplama</span><span>2 · 250 ₺ indirim</span><span>3+ · 500 ₺ indirim</span>') + '</div>';
    var host = btn;
    for (var i = 0; i < 6 && host.parentElement; i++) { var cs = getComputedStyle(host.parentElement); if (/flex|grid/.test(cs.display) && !/column/.test(cs.flexDirection) && host.parentElement.children.length > 1) host = host.parentElement; else if (/inline/.test(cs.display)) host = host.parentElement; else break; }
    host.parentNode.insertBefore(bar, host.nextSibling); return bar;
  }
  function showBar(btn, n) {
    var bar = ensureBar(btn), msg = bar.querySelector('.bga-msg'), fill = bar.querySelector('.bga-tr i'), sp = bar.querySelectorAll('.bga-st span');
    var k = Math.max(1, Math.min(3, n));
    msg.innerHTML = window.BG_YS ? 'Sepete eklendi, <b>%20 yıl sonu indirimi</b> sepette uygulanıyor.' : k === 1 ? 'Sepete eklendi. <b>1 kaplama daha</b> ekle, <b>250 ₺ indirim</b> kazan.' : k === 2 ? '<b>250 ₺ indirim</b> açıldı. Bir tane daha ekle, indirim <b>500 ₺</b> olsun.' : '<b>500 ₺ set indirimi</b> açıldı.';
    [].forEach.call(sp, function (s, i) { s.classList.toggle('on', i < k); });
    if (RM) { fill.style.transition = 'none'; bar.style.transition = 'none'; }
    fill.style.width = '0%';
    setTimeout(function () { bar.classList.add('on'); fill.style.width = [0, 18, 55, 100][k] + '%'; }, 30);
  }
  var local = 0;
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('[data-bg-pcart]'); if (!btn || !isProd()) return;
    if (/tükendi/i.test(btn.textContent) && !/sepete ekle/i.test(btn.textContent)) return;
    var before = count(), ci = cartIcon();
    /* v80: "Sepete eklendi" yalniz sepet sayisi gercekten artinca; artmazsa uyari (once tik her tiklamada cikiyordu) */
    function flash(msg, bad) {
      if (RM && !bad) return;
      if (getComputedStyle(btn).position === 'static') btn.style.position = 'relative';
      var ok = btn.querySelector('.bga-ok');
      if (!ok) { ok = document.createElement('div'); ok.className = 'bga-ok'; ok.setAttribute('aria-hidden', 'true'); btn.appendChild(ok); }
      ok.innerHTML = bad ? msg : '<svg viewBox="0 0 24 24" fill="none"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>' + msg;
      ok.classList.toggle('bga-bad', !!bad);
      ok.classList.remove('on'); void ok.offsetWidth; ok.classList.add('on'); clearTimeout(ok._t); ok._t = setTimeout(function () { ok.classList.remove('on'); }, bad ? 2600 : 1500);
    }
    function drawerOpen() { return [].some.call(document.querySelectorAll('div,span,p,h2,h3'), function (x) { if (x.children.length || !/^Alışveriş Sepetim/.test(x.textContent.trim())) return false; var r = x.getBoundingClientRect(); return r.width > 0 && r.right > 0 && r.left < innerWidth && getComputedStyle(x).visibility !== 'hidden'; }); }
    var wasOpen = drawerOpen();
    var t0 = Date.now();
    (function wait() {
      var now = count();
      if ((now !== null && before !== null && now > before) || (!wasOpen && drawerOpen())) { flash('Sepete eklendi'); done(now !== null ? now : (count() || 1)); return; }
      if (Date.now() - t0 > 4000) {
        var c3 = count();
        if (c3 === null || before === null) { flash('Sepete eklendi'); local++; done(c3 === null ? local : c3); }
        else flash('Sepete eklenemedi, tekrar dene', 1);
        return;
      }
      setTimeout(wait, 120);
    })();
    function done(n) {
      var c2 = cartIcon() || ci;
      if (c2 && !RM) { c2.classList.remove('bga-pulse'); void c2.offsetWidth; c2.classList.add('bga-pulse'); setTimeout(function () { c2.classList.remove('bga-pulse'); }, 900); }
      showBar(btn, n);
    }
  }, true);

  /* kaydirinca bir kez belirme */
  var io = null;
  function reveal() {
    if (RM || !('IntersectionObserver' in window)) return;
    var gal = document.querySelector('.bg-gal'); if (!gal) return;
    var gy = gal.getBoundingClientRect().bottom + scrollY;
    var list = [].filter.call(document.querySelectorAll('.bg26-set, [data-bg-rev], .bg-ft'), function (e) {
      if (e.getAttribute('data-bga5') || e.closest('.bg-pp,.bg-gal')) return false;
      var r = e.getBoundingClientRect(); return r.height > 80 && r.top + scrollY > gy - 40 && r.top > innerHeight * .9;
    });
    if (!list.length) return;
    if (!io) io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -12% 0px' });
    list.forEach(function (e) { e.setAttribute('data-bga5', '1'); e.classList.add('bga-rv'); io.observe(e); });
  }

  var q = false;
  function run() {
    if (!isProd()) return;
    if (!document.getElementById('bga-css')) { var s = document.createElement('style'); s.id = 'bga-css'; s.textContent = css; document.head.appendChild(s); }
    reveal();
  }
  function sch() { if (q) return; q = true; setTimeout(function () { q = false; run(); }, 400); }
  sch(); new MutationObserver(sch).observe(document.documentElement, { childList: true, subtree: true });
})();

/* ===== 24_cila.js ===== */
/* v37: denetim cilasi (Impeccable + Emil Kowalski + taste-skill, onizlemeden kalici): mobil urun sirasi, telefonda kucuk yuzen butonlar, okunur yazi boyu, basma tepkisi ve guclu ease-out, baslik ustu etiket/numara yok, buyuk harfli kucuk etiketler normal yazi, temali kaydirma cubugu/odak halkasi, telefonda iki satir baslik */
(function () {
  if (window.__bgCila) return; window.__bgCila = 1;
  var de = document.documentElement;
  for (var k = 1; k <= 7; k++) de.classList.add('bgv-' + k);
  var EZ = 'cubic-bezier(.23,1,.32,1)';
  de.style.setProperty('--bgv-gift', 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C9 3 12 5 12 8c0-3 3-5 4.5-5a2.5 2.5 0 0 1 0 5"/></svg>') + '")');
  var css = [
    '.bgv-rep{display:none!important}@media (max-width:760px){html.bgv-1 .bg-rep:not(.bgv-rep){display:none!important}html.bgv-1 .bgv-rep{display:flex!important}}',
    /* 3 - yuzen butonlar: telefonda kucuk yuvarlak ikonlar, icerik altta kalmasin */
    '@media (max-width:760px){',
    'html.bgv-3 .bg-kt-pill:not(.code){width:46px;height:46px;padding:0!important;justify-content:center;max-width:none}',
    'html.bgv-3 .bg-kt-pill:not(.code) > *{display:none!important}',
    'html.bgv-3 .bg-kt-pill:not(.code)::after{content:"";display:block;width:22px;height:22px;background:#141210;-webkit-mask:var(--bgv-gift) center/contain no-repeat;mask:var(--bgv-gift) center/contain no-repeat}',
    'html.bgv-3 .bg-wa{width:46px;height:46px;padding:0!important;justify-content:center;font-size:0!important}',
    'html.bgv-3 .bg-wa svg{width:22px;height:22px;margin:0}',
    'html.bgv-3 body{padding-bottom:72px}',
    '}',
    /* 5 - animasyon cilasi (Emil): basma tepkisi, guclu ease-out, hover yalnizca fareli cihazda, hareketi azalt */
    'html.bgv-5 button,html.bgv-5 [role=button],html.bgv-5 .bgs-go,html.bgv-5 .bg-btn,html.bgv-5 [data-bg-pcart],html.bgv-5 .bge-btn,html.bgv-5 .bgx-chips button,html.bgv-5 .bgs-cl button,html.bgv-5 .bgs-ar{transition-property:transform,background-color,border-color,color,box-shadow,opacity!important;transition-duration:160ms!important;transition-timing-function:' + EZ + '!important}',
    'html.bgv-5 button:active,html.bgv-5 [role=button]:active,html.bgv-5 .bgs-go:active,html.bgv-5 .bg-btn:active,html.bgv-5 [data-bg-pcart]:active,html.bgv-5 .bge-btn:active,html.bgv-5 .bgx-chips button:active,html.bgv-5 .bgs-cl button:active,html.bgv-5 .bgs-ar:active,html.bgv-5 a.bg-ds-card:active{transform:scale(.97)!important}',
    '@media (hover:none){html.bgv-5 .bg-ds-card:hover,html.bgv-5 .bg26-pop a:hover,html.bgv-5 .bgs-cl button:hover{transform:none!important}}',
    'html.bgv-5 [data-bg-pcart][data-bg-pcart][data-bg-pcart][data-bg-pcart][data-bg-pcart]:hover{box-shadow:none!important}',
    '@media (prefers-reduced-motion:reduce){html.bgv-5 .bg-marq-track,html.bgv-5 .bgs-fl,html.bgv-5 #bg-splash i{animation:none!important}}',
    /* 6 - tasarim cilasi (Impeccable): baslik ustu etiketler ve gereksiz numaralar yok, kaydirma cubugu ve odak halkasi temaya uygun */
    'html.bgv-6 .bg-eyebrow,html.bgv-6 .bgs-tag{display:none!important}',
    'html.bgv-6 #bge-5 h3 > i{display:none!important}',
    'html.bgv-6{scrollbar-color:#3A383F #0E0E0F;scrollbar-width:thin}',
    'html.bgv-6 ::-webkit-scrollbar{width:10px;height:10px}html.bgv-6 ::-webkit-scrollbar-track{background:#0E0E0F}html.bgv-6 ::-webkit-scrollbar-thumb{background:#3A383F;border-radius:10px;border:2px solid #0E0E0F}html.bgv-6 ::-webkit-scrollbar-thumb:hover{background:#C9A45C}',
    'html.bgv-6 :focus-visible{outline:2px solid #E2C285!important;outline-offset:3px!important;border-radius:6px}',
    'html.bgv-6 ::selection{background:#C9A45C;color:#141210}',
    /* 7 - mobil baslik iki satir */
    '@media (max-width:760px){html.bgv-7 .bgs h1{font-size:min(9.4vw,40px)!important;line-height:1.02!important}}'
  ].join('');
  var st = document.createElement('style'); st.id = 'bg-cila-css'; st.textContent = css; (document.head || de).appendChild(st);

  /* mobil urun sirasi: galeri altindaki not gizlenir, kopyasi desen seciminin altina konur */
  function mob() {
    var r = document.querySelector('.bg-gal .bg-rep') || document.querySelector('.bg-rep:not(.bgv-rep)'), pp = document.querySelector('.bg-pp'), c = document.querySelector('.bgv-rep');
    if (!r || !pp) { if (c && !pp) c.remove(); return; }
    if (!c) { c = r.cloneNode(true); c.classList.add('bgv-rep'); c.style.marginTop = '14px'; }
    /* v72: .bg-pp artik body'nin dogrudan cocugu; disina eklenince not footer'in altina dusuyordu. Notu desen kutusunun icine, en sona koy */
    if (c.parentNode !== pp) pp.appendChild(c);
  }
  /* kucuk yazilar 12,5 px; buyuk harfli kucuk etiketler normal yazi; 0x numaralari gizli. Her ogeyi bir kez kontrol eder */
  function tr(t) { var l = t.toLocaleLowerCase('tr'); return l.charAt(0).toLocaleUpperCase('tr') + l.slice(1); }
  function scan() {
    var all = document.querySelectorAll('body *');
    for (var j = 0; j < all.length; j++) {
      var e = all[j];
      if (e.__bgvS || !e.offsetParent) continue;
      var tn = null; for (var i = 0; i < e.childNodes.length; i++) if (e.childNodes[i].nodeType === 3 && e.childNodes[i].textContent.trim().length > 1) { tn = e.childNodes[i]; break; }
      if (!tn) continue;
      e.__bgvS = 1;
      var t = tn.textContent.trim(), cs = getComputedStyle(e), fs = parseFloat(cs.fontSize);
      if (/^0\d$/.test(t) && e.children.length === 0) { e.style.display = 'none'; continue; }
      var up = cs.textTransform === 'uppercase' || (t === t.toLocaleUpperCase('tr') && /[A-ZÇĞİÖŞÜ]{3}/.test(t));
      if (up && parseFloat(cs.letterSpacing) > .8 && fs < 14 && !e.matches('.bg-eyebrow,.bgs-tag')) {
        e.style.textTransform = 'none'; e.style.letterSpacing = '0';
        if (t === t.toLocaleUpperCase('tr')) tn.textContent = tn.textContent.replace(t, tr(t));
      }
      if (fs >= 9 && fs < 12) e.style.setProperty('font-size', '12.5px', 'important');
    }
  }
  var q = false;
  function run() { mob(); scan(); }
  function sch() { if (q) return; q = true; setTimeout(function () { q = false; run(); }, 400); }
  sch(); new MutationObserver(sch).observe(de, { childList: true, subtree: true });
  window.addEventListener('resize', mob);
})();

/* ===== 25_checkout.js ===== */
/* odeme sayfasi: ikas'in acik temasi okunur kalsin (koyu arka plan basliklari gorunmez yapiyordu) */
(function(){
  function on(){ return /^\/checkout/.test(location.pathname); }
  function apply(){
    var st = document.getElementById('bg-checkout');
    if (on()) {
      if (!st) { st = document.createElement('style'); st.id = 'bg-checkout'; st.textContent = 'html,body{background:#fff!important}html body input,html body select,html body textarea{background:#fff!important;color:#1A1A1C!important;border-color:#D4D4D8!important;border-radius:8px!important}html body input::placeholder,html body textarea::placeholder{color:#8A8A90!important}html body input:focus,html body select:focus,html body textarea:focus{border-color:#C9A45C!important;box-shadow:0 0 0 1px #C9A45C!important}'; (document.head || document.documentElement).appendChild(st); }
      document.documentElement.classList.add('bg-ready');
      /* daha once koyulastirilmis ogeleri geri al */
      [].forEach.call(document.querySelectorAll('[style*="important"]'), function(e){
        if (e.closest && e.closest('[class^="bg-"],[class*=" bg-"]')) return;
        ['background-color','color','border-color'].forEach(function(p){ if (e.style.getPropertyPriority(p) === 'important') e.style.removeProperty(p); });
      });
    } else if (st) st.remove();
  }
  apply(); setInterval(apply, 1000);
})();

/* ===== 26_sepet.js ===== */
/* v40: sepet cekmecesinde drone'a eklenen kumanda / gozluk kaplamasini ayri satir olarak goster.
   ikas cekmecesi kisisellestirme secimlerini listelemiyor; urun sayfasinda "Sepete Ekle"ye basildigi anda
   secimleri (urun adi + desen + ekler) kaydedip cekmecedeki ayni satirin altina yaziyoruz. */
(function () {
  if (window.__bgSepet) return; window.__bgSepet = 1;
  var KEY = 'bg_cart_ex', NONE = 'İstemiyorum', EK = 1000;
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } }
  function save(a) { try { localStorage.setItem(KEY, JSON.stringify(a.slice(-30))); } catch (e) {} }
  function clean(t) { return String(t).split('·')[0].split('(')[0].replace(/\+?\s*[\d.]+\s*₺/, '').trim(); }
  function kind(sel) { for (var i = 0; i < sel.options.length; i++) if (/Goggles/.test(sel.options[i].text)) return 'Gözlük'; return 'Kumanda'; }
  function pname() { try { return window.__IKAS_DATA__.pageSpecificData.name; } catch (e) { return ''; } }
  function pdesen() {
    var el = document.querySelector('.bg-gal-cap span') || document.querySelector('.bg-pp-h em');
    return el ? (el.textContent || '').trim() : '';
  }

  /* 1 - urun sayfasinda Sepete Ekle: secimleri kaydet (secim eksikse 13_v27 tiklamayi zaten durdurur) */
  document.addEventListener('click', function (e) {
    if (!document.querySelector('.bg27k')) return;
    var n = e.target, hit = 0;
    for (var i = 0; i < 5 && n; i++, n = n.parentElement) if (/^Sepete Ekle(\s|·|$)/.test((n.textContent || '').trim())) { hit = 1; break; }
    if (!hit) return;
    var ex = [];
    [].forEach.call(document.querySelectorAll('select'), function (s) {
      var o = s.options[s.selectedIndex]; if (!s.value || !o) return;
      var t = o.text.trim(); if (!t || t.indexOf(NONE) === 0 || /^Seçiniz/.test(t)) return;
      var bm = /^\s*([1-9])\s*(adet\s*)?batarya/i.exec(t); if (bm) { ex.push({ k: 'Batarya kaplaması', t: bm[1] + ' adet', f: 1 }); return; }
      if (!/DJI|RC|Goggles/.test(t)) return;
      ex.push({ k: kind(s), t: clean(t) });
    });
    var nm = pname(), ds = pdesen(); if (!nm) return;
    var a = load().filter(function (r) { return !(r.n === nm && r.d === ds); });
    a.push({ n: nm, d: ds, x: ex, at: Date.now() }); save(a);
  }, true);

  /* 2 - cekmece: ayni urun + desen satirinin altina ekleri yaz */
  var CSS = '.bg-cx{margin-top:4px;display:flex;flex-direction:column;gap:2px}.bg-cx span{font:600 12px/1.35 Manrope,sans-serif;color:#E2C285}.bg-cx small{font:500 11px/1.3 Manrope,sans-serif;color:#8E8A83}';
  function css() { if (document.getElementById('bg-cx-css')) return; var s = document.createElement('style'); s.id = 'bg-cx-css'; s.textContent = CSS; document.head.appendChild(s); }
  function drawer() {
    var h = [].filter.call(document.querySelectorAll('div,h2,h3,span'), function (e) { return e.children.length === 0 && /^Alışveriş Sepetim/.test((e.textContent || '').trim()); })[0];
    if (!h) return null;
    var p = h; for (var i = 0; i < 8 && p; i++) { p = p.parentElement; if (p && p.querySelectorAll('a').length && /Toplam/.test(p.textContent || '')) return p; }
    return null;
  }
  function run() {
    var dr = drawer(); if (!dr) return;
    var recs = load(); if (!recs.length) return;
    css();
    [].forEach.call(dr.querySelectorAll('div'), function (lab) {
      if (lab.children.length || (lab.textContent || '').trim() !== 'Desen') return;
      var row = lab.parentElement; if (!row || row.children.length !== 2) return;
      var ds = (row.children[1].textContent || '').trim();
      /* urun adi: yukari cikip ilk link metni */
      var box = row, nm = '';
      for (var i = 0; i < 5 && box && !nm; i++) { box = box.parentElement; var a = box && box.querySelector('a'); if (a && (a.textContent || '').trim()) nm = (a.textContent || '').trim(); }
      if (!nm) return;
      var r = null; for (var j = recs.length - 1; j >= 0; j--) if (recs[j].n === nm && recs[j].d === ds) { r = recs[j]; break; }
      var old = row.nextElementSibling && row.nextElementSibling.classList.contains('bg-cx') ? row.nextElementSibling : null;
      if (!r || !r.x.length) { if (old) old.remove(); return; }
      var html = r.x.map(function (x) { return '<span>+ ' + x.k + ': ' + x.t.replace(/[<>&]/g, '') + (x.f ? '' : ' · ' + (/RC Motion/i.test(x.t) ? 750 : EK).toLocaleString('tr-TR') + ' ₺') + '</span>'; }).join('') + (r.x.some(function (x) { return !x.f; }) ? '<small>Drone ile birlikte indirimli fiyat, aynı desende üretilir</small>' : '');
      if (old) { if (old.innerHTML !== html) old.innerHTML = html; return; }
      var d = document.createElement('div'); d.className = 'bg-cx'; d.innerHTML = html; row.parentNode.insertBefore(d, row.nextSibling);
    });
  }
  var q = 0; function sch() { if (q) return; q = 1; setTimeout(function () { q = 0; try { run(); } catch (e) {} }, 200); }
  function go() { new MutationObserver(sch).observe(document.documentElement, { childList: true, subtree: true }); setInterval(sch, 1200); sch(); }
  if (document.readyState !== 'loading') go(); else document.addEventListener('DOMContentLoaded', go);
})();

/* ===== 27_marka.js ===== */
/* v43: marka kategori sayfalari artik gercek ikas sayfalari (/sony-kamera, /canon-lens ...): Google icin ayri URL.
   Burada: eski "-kaplama" adresleri yeni slug'a yonlendir; mobil menude marka listesinin basina "Tum kameralar" satiri;
   kok sayfada hash degisirse (eski /kamera#sony baglantilari) ilgili marka cipine bas. */
(function () {
  if (window.__bgMarka) return; window.__bgMarka = 1;
  var BG = window.__BG || {}, CATS = BG.CATS || {};
  var ROOTS = { kamera: 'Tüm kameralar', lens: 'Tüm lensler', drone: 'Tüm dronelar', 'aksiyon-kamera': 'Tüm aksiyon kameraları', gimbal: 'Tüm gimballer' };
  /* marka slug -> kok (duz slug'lar); hash'li olanlar zaten kok sayfada */
  var SUB = {};
  Object.keys(CATS).forEach(function (k) { CATS[k].subs.forEach(function (s) { if (s[1].indexOf('#') < 0) SUB[s[1]] = CATS[k].root; }); });
  /* eski adresler */
  var MAP = { 'tamron-lens': '/lens', 'tamron-lens-kaplama': '/lens' };
  Object.keys(SUB).forEach(function (s) { MAP[s + '-kaplama'] = '/' + s; });
  function clean(h) { return (h || '').replace(/^\/|\/$/g, '').split('?')[0].split('#')[0]; }
  function legacy(h) { if (!h || h.charAt(0) !== '/') return null; return MAP[clean(h)] || null; }
  var to = legacy(location.pathname);
  if (to) { try { location.replace(to); } catch (e) {} return; }
  function rootOfHref(h) { if (!h || h.charAt(0) !== '/') return ''; var c = clean(h); if (SUB[c]) return SUB[c]; var m = h.match(/^\/(kamera|lens|drone|aksiyon-kamera|gimbal)#/); return m ? m[1] : ''; }
  function fix() {
    var done = [];
    [].forEach.call(document.querySelectorAll('a[href]'), function (a) {
      var t = legacy(a.getAttribute('href')); if (t) a.setAttribute('href', t);
    });
    [].forEach.call(document.querySelectorAll('a[href]'), function (a) {
      var h = a.getAttribute('href'), r = rootOfHref(h);
      if (!r || a.closest('.bg26-chips,.bg26-mm,.bg27,.bg26-bar,footer,.ikas-editor-v1,.bg26-catdesc,.bg36-dz,.bg36-pr,.bg36-home,.bg-mk')) return;   /* v49: yazi ve aciklama icindeki marka linkleri menu listesi degil */
      /* ayni kokun en az 2 marka linkini iceren en yakin ata = liste; a'yi iceren dogrudan cocugu = satir */
      var list = a.parentElement, item = a, guard = 0;
      while (list && guard++ < 8 && [].filter.call(list.querySelectorAll('a[href]'), function (x) { return rootOfHref(x.getAttribute('href')) === r; }).length < 2) { item = list; list = list.parentElement; }
      if (!list || list === document.body || done.indexOf(list) >= 0) return; done.push(list);
      if (list.querySelector('[data-bg-all]') || [].some.call(list.querySelectorAll('a[href]'), function (x) { return clean(x.getAttribute('href')) === r && !x.closest('[data-bg-all]'); })) return;
      while (item.parentElement !== list) item = item.parentElement;
      var c = item.cloneNode(true), ca = c.tagName === 'A' ? c : [].filter.call(c.querySelectorAll('a[href]'), function (x) { return rootOfHref(x.getAttribute('href')) === r; })[0];
      if (!ca) return;
      [].forEach.call(c.querySelectorAll('a'), function (x) { if (x !== ca) x.remove(); });
      ca.setAttribute('href', '/' + r); c.setAttribute('data-bg-all', '1');
      var leaf = ca; while (leaf.children.length === 1) leaf = leaf.children[0];
      if (!leaf.children.length) leaf.textContent = ROOTS[r]; else ca.textContent = ROOTS[r];
      list.insertBefore(c, list.firstElementChild);
    });
  }
  /* kok kategori sayfasinda hash degisirse ilgili marka cipine bas */
  function chip() {
    var bar = document.querySelector('.bg26-chips'); if (!bar) return;
    var root = clean(location.pathname), k = null;
    for (var x in CATS) if (CATS[x].root === root) k = x;
    if (!k) return;
    var h = (location.hash || '').toLowerCase().replace(/^#/, '');
    var want = h ? (BG.subByHash ? BG.subByHash(CATS[k], h) : '') : root;
    if (!want) return;
    var a = [].filter.call(bar.querySelectorAll('a'), function (x) { return x.getAttribute('href') === '/' + want; })[0];
    if (a && !a.classList.contains('on')) a.click();
  }
  window.addEventListener('hashchange', chip);
  var q = 0; function sch() { if (q) return; q = 1; setTimeout(function () { q = 0; try { fix(); } catch (e) {} }, 150); }
  function go() { fix(); new MutationObserver(sch).observe(document.documentElement, { childList: true, subtree: true }); }
  if (document.readyState !== 'loading') go(); else document.addEventListener('DOMContentLoaded', go);
})();

/* ===== 28_kusursuz.js ===== */
/* v40: kusursuz denetimi - mobil hediye ikonu, kategori sayfasinda ikas cubugu/sayfalama, desen ve kargo etiketleri kesilmesin, politika sayfasi aralik, sayfa basliklari */
(function () {
  if (window.__bgKus) return; window.__bgKus = 1;
  var GIFT = 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C9 3 12 5 12 8c0-3 3-5 4.5-5a2.5 2.5 0 0 1 0 5"/></svg>') + '")';
  var css = [
    ':root{--bgv-gift:' + GIFT + '}',
    '@media (max-width:760px){html .bg-kt-pill:not(.code)::after{-webkit-mask-image:' + GIFT + ';mask-image:' + GIFT + '}}',
    /* desen etiketleri: tek satirda kesme yerine iki satira kadar */
    '.bg-pp-one b,.bg-pp-one small{white-space:normal;overflow:hidden;text-overflow:clip;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;word-break:normal;overflow-wrap:normal;hyphens:manual}',
    '.bg-pp-one.lng b{display:block;white-space:nowrap;overflow:visible;margin:0 -3px;font-size:9px;letter-spacing:-.25px}',
    /* kargo kutusu yazilari kesilmesin */
    '.bg26-ship b,.bg26-ship small{white-space:normal;overflow:visible;text-overflow:clip}',
    '@media(max-width:420px){.bg26-ship small{font-size:10.5px;line-height:1.25}}',
    /* politika/bilgi sayfalari okunur aralik */
    'html.bg-kus-page .rich-text p{margin:0 0 12px!important;line-height:1.65!important}',
    'html.bg-kus-page .rich-text h1,html.bg-kus-page .rich-text h2,html.bg-kus-page .rich-text h3{margin:22px 0 10px!important;line-height:1.3!important}',
    'html.bg-kus-page .rich-text ul,html.bg-kus-page .rich-text ol{margin:0 0 12px!important;padding-left:20px!important;line-height:1.65!important}',
    'html.bg-kus-page .rich-text li{margin:0 0 6px!important}',
    /* arama onerileri: model adi + rozet kutudan tasmasin */
    '.bg-sr-g a{min-width:0}',
    '.bg-sr-g a>span:first-child{flex:1 1 auto!important;min-width:0;display:flex;flex-wrap:wrap;align-items:center;gap:3px 6px}',
    '.bg-sr-g a .bg26-pv{margin:0!important}',
    '.bg-kus-hide{display:none!important}'
  ].join('');
  var st = document.createElement('style'); st.id = 'bg-kus'; st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  var TITLES = {
    '/pages/kargo-ve-teslimat': 'Kargo ve Teslimat | Betaguard',
    '/pages/iade-kosullari': 'İade Koşulları | Betaguard',
    '/pages/kvkk': 'Gizlilik ve KVKK | Betaguard',
    '/pages/mesafeli-satis-sozlesmesi': 'Mesafeli Satış Sözleşmesi | Betaguard',
    '/pages/kunye': 'Künye | Betaguard',
    /* v56: basligi genel kalan sayfalar */
    '/pages/sss': 'Sık Sorulan Sorular | Betaguard',
    '/pages/order-tracking': 'Sipariş Takibi | Betaguard',
    '/pages/ticari-elektronik-ileti-onayi': 'Ticari Elektronik İleti Onayı | Betaguard',
    '/account/login': 'Giriş Yap | Betaguard',
    '/account/register': 'Üye Ol | Betaguard',
    '/account/forgot-password': 'Şifremi Unuttum | Betaguard',
    '/cart': 'Sepetim | Betaguard'
  };
  var DESCS = {
    '/pages/sss': 'Betaguard kaplama hakkında sık sorulan sorular: cihaza zarar verir mi, nasıl uygulanır, kargo ve iade süreci nasıl işler.',
    '/pages/kargo-ve-teslimat': 'Betaguard siparişlerinde kargo ve teslimat: gönderim süresi, kargo ücreti ve teslimat koşulları.',
    '/pages/iade-kosullari': 'Betaguard iade ve değişim koşulları: kişiye özel üretilen kaplamalarda iade ve hatalı ürün süreci.'
  };

  /* kategori sayfasinda bizim izgara varken ikas siralama secicisi ve sayfalama gereksiz */
  function hideIkas(){
    var g = document.querySelector('.bg27'); if (!g) return;
    var n = g;
    while (n && n.parentElement && n.parentElement !== document.body) {
      var p = n.parentElement;
      [].forEach.call(p.children, function (c) {
        if (c === n || c.classList.contains('bg-kus-hide') || c.querySelector('.bg27,.bg26-bar,.bg26-catdesc')) return;
        if (/^bg/.test(c.className + '')) return;
        var t = c.textContent.replace(/\s+/g, ' ').trim();
        if (/^Öne Çıkanlar/.test(t) && t.length < 400) c.classList.add('bg-kus-hide');
        else if (/^[\d\s.…<>‹›«»]+$/.test(t) && t.length < 40 && c.offsetHeight < 90) c.classList.add('bg-kus-hide');
      });
      n = p;
    }
  }
  /* erisilebilirlik: sayfada "main" landmark yok (Lighthouse). #app > div altindaki en yuksek
     cocuk (ust bar/menu disindaki asil icerik) role="main" olur; tek bir tane kalir. */
  function mainLandmark(){
    if (document.querySelector('main, [role="main"]')) return;
    var app = document.getElementById('app'), w = app && app.firstElementChild; if (!w) return;
    var best = null, bh = 300;
    [].forEach.call(w.children, function (c) { if (c.offsetHeight > bh && !c.querySelector('.bg-ft, footer')) { best = c; bh = c.offsetHeight; } });
    if (best) best.setAttribute('role', 'main');
  }
  function run(){
    var p = location.pathname.replace(/\/$/, '');
    var isPage = p.indexOf('/pages/') === 0;
    document.documentElement.classList.toggle('bg-kus-page', isPage);
    if (TITLES[p] && document.title !== TITLES[p]) document.title = TITLES[p];
    if (DESCS[p]) { var md = document.querySelector('meta[name="description"]'); if (!md) { md = document.createElement('meta'); md.setAttribute('name', 'description'); document.head.appendChild(md); } if (md.getAttribute('content') !== DESCS[p]) md.setAttribute('content', DESCS[p]); }
    hideIkas(); mainLandmark();
    [].forEach.call(document.querySelectorAll('.bg-pp-one:not(.lng-ok)'), function (x) { var b = x.querySelector('b'); if (!b) return; x.classList.add('lng-ok'); if (b.textContent.trim().length > 8) x.classList.add('lng'); });
  }
  var tm = 0; new MutationObserver(function(){ if (!tm) tm = setTimeout(function(){ tm = 0; run(); }, 150); }).observe(document.documentElement, { childList: true, subtree: true });
  run();
})();

/* ===== 29_tukendi.js ===== */
/* v41: tukenen desenler. Liste ikas script'inin ilk satirinda: window.BG_TUKENDI=['Royal Gold', ...]
   Urun sayfasinda desen karti soluk + "Tükendi", secilirse sepete ekle kapanir ve not cikar. */
(function () {
  if (window.__bgTk) return; window.__bgTk = 1;
  function norm(s) { return String(s || '').toLocaleLowerCase('tr').replace(/\s+/g, ' ').trim(); }
  /* ogeler: 'Royal Gold' (hemen) ya da ['Carbon','2026-11-05T14:00'] (o saatten itibaren, Turkiye saati) */
  function list() {
    var l = window.BG_TUKENDI, now = Date.now();
    return (Array.isArray(l) ? l : []).map(function (x) {
      if (Array.isArray(x)) { var t = Date.parse(String(x[1] || '').replace(/(T\d\d:\d\d)$/, '$1:00+03:00')); return isNaN(t) || now >= t ? norm(x[0]) : ''; }
      return norm(x);
    }).filter(Boolean);
  }
  var css = [
    '.bg-pp-one.bg-tk{position:relative}',
    '.bg-pp-one.bg-tk img,.bg-pp-one.bg-tk .bg-pp-ph{filter:grayscale(1) brightness(.55)}',
    '.bg-pp-one.bg-tk b,.bg-pp-one.bg-tk small{opacity:.55}',
    '.bg-pp-one.bg-tk::after{content:"Tükendi";position:absolute;left:50%;top:30%;transform:translate(-50%,-50%);padding:2px 6px;border-radius:999px;background:#141210;border:1px solid #E2C285;color:#E2C285;font:700 9.5px/1.3 Manrope,sans-serif;white-space:nowrap;pointer-events:none}',
    'html.bg-tk-sel [data-bg-pcart]{opacity:.4!important;pointer-events:none!important;filter:grayscale(1)}',
    '.bg-tk-note{margin:10px 0 0;padding:11px 14px;border:1px solid #E2C285;border-radius:12px;background:#1A1712;color:#F2EFEA;font:500 13px/1.5 Manrope,sans-serif}',
    '.bg-tk-note b{color:#E2C285}.bg-tk-note a{color:#E2C285!important;text-decoration:underline}',
    /* v73: az kalan desenler (window.BG_AZ) */
    '.bg-pp-one.bg-az{position:relative}',
    '.bg-pp-one.bg-az::after{content:"Son stoklar";position:absolute;left:50%;top:-7px;transform:translateX(-50%);padding:1px 6px;border-radius:999px;background:#C8412F;color:#fff;font:700 8.5px/1.4 Manrope,sans-serif;white-space:nowrap;pointer-events:none;box-shadow:0 0 0 2px #0E0E0F;animation:bgAzP 1.8s ease-in-out infinite}',
    '@keyframes bgAzP{50%{background:#E05A44}}',
    '@media (prefers-reduced-motion:reduce){.bg-pp-one.bg-az::after{animation:none}}',
    '.bg-az-note{margin:10px 0 0;padding:10px 14px;border:1px solid #C8412F;border-radius:12px;background:#1C1210;color:#F2EFEA;font:500 13px/1.5 Manrope,sans-serif}',
    '.bg-az-note b{color:#F08A78}',
    /* v84: on siparis desenleri (window.BG_ON, kargo tarihi window.BG_ON_T) */
    '.bg-pp-one.bg-on{position:relative}',
    '.bg-pp-one.bg-on::after{content:"Ön sipariş";position:absolute;left:50%;top:-7px;transform:translateX(-50%);padding:1px 6px;border-radius:999px;background:#E2C285;color:#141210;font:700 8.5px/1.4 Manrope,sans-serif;white-space:nowrap;pointer-events:none;box-shadow:0 0 0 2px #0E0E0F}',
    '.bg-on-note{margin:10px 0 0;padding:11px 14px;border:1px solid #E2C285;border-radius:12px;background:#1A1712;color:#F2EFEA;font:500 13px/1.5 Manrope,sans-serif}',
    '.bg-on-note b{color:#E2C285}'
  ].join('');
  var st = document.createElement('style'); st.id = 'bg-tk'; st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  function azList() { var l = window.BG_AZ; return (Array.isArray(l) ? l : []).map(norm).filter(Boolean); }
  function onList() { var l = window.BG_ON; return (Array.isArray(l) ? l : []).map(norm).filter(Boolean); }
  function run() {
    var L = list(), Z = azList(), O = onList(), sel = null, azSel = null, onSel = null;
    [].forEach.call(document.querySelectorAll('.bg-pp-one[title]'), function (b) {
      var out = L.indexOf(norm(b.getAttribute('title'))) > -1;
      if (out !== b.classList.contains('bg-tk')) b.classList.toggle('bg-tk', out);
      if (out && b.classList.contains('on')) sel = b.getAttribute('title');
      var az = !out && Z.indexOf(norm(b.getAttribute('title'))) > -1;
      if (az !== b.classList.contains('bg-az')) b.classList.toggle('bg-az', az);
      if (az && b.classList.contains('on')) azSel = b.getAttribute('title');
      var po = !out && O.indexOf(norm(b.getAttribute('title'))) > -1;
      if (po !== b.classList.contains('bg-on')) b.classList.toggle('bg-on', po);
      if (po && b.classList.contains('on')) onSel = b.getAttribute('title');
    });
    var de = document.documentElement, has = de.classList.contains('bg-tk-sel');
    if (!!sel !== has) de.classList.toggle('bg-tk-sel', !!sel);
    var note = document.querySelector('.bg-tk-note'), btn = document.querySelector('[data-bg-pcart]');
    if (sel && btn) {
      if (!note) { note = document.createElement('div'); note.className = 'bg-tk-note'; btn.insertAdjacentElement('afterend', note); }
      var h = '<b>' + sel.replace(/[<>&"]/g, '') + '</b> şu an tükendi. Başka bir desen seçebilir ya da stok için <a href="https://wa.me/905353211911" target="_blank" rel="noopener">WhatsApp\'tan</a> sorabilirsin.';
      if (note.innerHTML !== h) note.innerHTML = h;
    } else if (note) note.remove();
    var an = document.querySelector('.bg-az-note');
    if (azSel && btn && !sel) {
      if (!an) { an = document.createElement('div'); an.className = 'bg-az-note'; btn.insertAdjacentElement('afterend', an); }
      var ah = '<b>' + azSel.replace(/[<>&"]/g, '') + '</b> deseninde son stoklar. Tükenmeden siparişini ver.';
      if (an.innerHTML !== ah) an.innerHTML = ah;
    } else if (an) an.remove();
    var on = document.querySelector('.bg-on-note');
    if (onSel && btn && !sel) {
      if (!on) { on = document.createElement('div'); on.className = 'bg-on-note'; btn.insertAdjacentElement('afterend', on); }
      var oh = '<b>' + onSel.replace(/[<>&"]/g, '') + '</b> ön siparişte. Siparişin <b>' + String(window.BG_ON_T || '24 Aralık').replace(/[<>&"]/g, '') + '</b>\'ta kargoya verilir. Sepetinde başka ürün varsa hepsi birlikte gönderilir.';
      if (on.innerHTML !== oh) on.innerHTML = oh;
    } else if (on) on.remove();
  }
  /* son guvenlik: tukenmis desen seciliyken sepete ekleme tiklamasini durdur */
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('[data-bg-pcart]')) run();
    if (!document.documentElement.classList.contains('bg-tk-sel')) return;
    if (e.target.closest && e.target.closest('[data-bg-pcart]')) { e.preventDefault(); e.stopPropagation(); }
  }, true);
  var tm = 0; new MutationObserver(function () { if (!tm) tm = setTimeout(function () { tm = 0; run(); }, 80); }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  setInterval(run, 60000);
  run();
})();

/* ===== 30_ld.js ===== */
/* v42: Google urun yapilandirilmis verisi (Search Console uyarilari): ikas'in Product JSON-LD'sine
   marka adi, kargo bilgisi (2.000 TL ustu ucretsiz, alti 200 TL; 1-2 is gunu hazirlik, 1-3 gun teslim)
   ve iade politikasi (kisiye ozel uretim: cayma yok) eklenir; bos priceValidUntil temizlenir. */
(function () {
  if (window.__bgLd) return; window.__bgLd = 1;
  function shipping(price) {
    return {
      '@type': 'OfferShippingDetails',
      shippingRate: { '@type': 'MonetaryAmount', value: price >= 2000 ? 0 : 200, currency: 'TRY' },
      shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'TR' },
      deliveryTime: {
        '@type': 'ShippingDeliveryTime',
        handlingTime: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 2, unitCode: 'DAY' },
        transitTime: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 3, unitCode: 'DAY' }
      }
    };
  }
  var RETURN = {
    '@type': 'MerchantReturnPolicy',
    applicableCountry: 'TR',
    returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted',
    merchantReturnLink: 'https://betaguard.com.tr/pages/iade-kosullari'
  };
  function patch() {
    var ss = document.querySelectorAll('script[type="application/ld+json"]:not([data-bg-ld])');
    for (var i = 0; i < ss.length; i++) {
      var s = ss[i], j;
      if (!/"@type"\s*:\s*"Product"/.test(s.textContent)) continue;
      try { j = JSON.parse(s.textContent); } catch (e) { continue; }
      j.brand = { '@type': 'Brand', name: 'Betaguard' };
      var offers = Array.isArray(j.offers) ? j.offers : (j.offers ? [j.offers] : []);
      offers.forEach(function (o) {
        if (!o.priceValidUntil) delete o.priceValidUntil;
        o.shippingDetails = shipping(parseFloat(o.price) || 0);
        o.hasMerchantReturnPolicy = RETURN;
      });
      s.setAttribute('data-bg-ld', '1');
      s.textContent = JSON.stringify(j);
    }
  }
  var tm = 0;
  new MutationObserver(function () { if (!tm) tm = setTimeout(function () { tm = 0; patch(); }, 200); })
    .observe(document.documentElement, { childList: true, subtree: true });
  patch();
})();

/* ===== 31_blog.js ===== */
/* v44: blog SEO ve gorunum. /blog listesi: baslik+aciklama, "Blog Basligi" yerine gercek H1;
   yazi sayfasi: kapak gorseli uzerine okunurluk golgesi, BlogPosting yapilandirilmis verisi;
   her sayfada: mobil menu cekmecesindeki gizli H1'i (DESENINI SEC) div'e cevir (tek H1 kalsin). */
(function () {
  if (window.__bgBlog) return; window.__bgBlog = 1;
  var css = [
    '.bg-blog-hero{position:relative}',
    '.bg-blog-hero::after{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(180deg,rgba(10,10,11,.15) 0%,rgba(10,10,11,.55) 100%)}',
    '.bg-blog-hero h1{position:relative;z-index:2;text-shadow:0 2px 14px rgba(0,0,0,.7)}',
    '.bg-blog-hero > *:not(img){z-index:2}',
    '.bg-blog-h1{font:inherit;margin:0}'
  ].join('');
  var st = document.createElement('style'); st.id = 'bg-blog'; st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
  function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function setMeta(t, d) {
    if (t && document.title !== t) document.title = t;
    if (!d) return;
    var m = document.querySelector('meta[name="description"]');
    if (!m) { m = document.createElement('meta'); m.setAttribute('name', 'description'); document.head.appendChild(m); }
    if (m.getAttribute('content') !== d) m.setAttribute('content', d);
  }
  function demoteDrawerH1() {
    [].forEach.call(document.querySelectorAll('.overlay h1, [class*="overlay"] h1'), function (h) {
      if (h.closest('.bg27, main, article')) return;
      var d = document.createElement('div'); d.className = h.className; d.innerHTML = h.innerHTML; d.setAttribute('data-bg-was-h1', '1');
      h.parentNode.replaceChild(d, h);
    });
  }
  function blogList() {
    setMeta('Blog: Kamera, Lens ve Drone Kaplama Yazıları | Betaguard', 'Kamera, lens, drone ve gimbal kaplaması hakkında rehberler: nasıl uygulanır, cihaza zarar verir mi, hangi desen hangi kullanıma yakışır, drone için nelere dikkat etmeli.');
    var bt = null;
    [].forEach.call(document.querySelectorAll('div.rich-text'), function (e) { if (!bt && e.textContent.trim() === 'Blog Başlığı') bt = e; });
    if (bt && !bt.querySelector('h1')) bt.innerHTML = '<h1 class="bg-blog-h1">Blog</h1>';
  }
  function blogPost() {
    var h1 = document.querySelector('main h1, article h1, h1'); if (!h1 || h1.closest('.overlay')) return;
    /* kapak: h1 ile ayni kapsayicida img olan en yakin ata */
    var w = h1.parentElement, hero = null;
    for (var i = 0; i < 5 && w && w !== document.body; i++) { if (w.querySelector('img') && !w.querySelector('article, .rich-text p')) { hero = w; break; } w = w.parentElement; }
    if (hero && !hero.classList.contains('bg-blog-hero')) hero.classList.add('bg-blog-hero');
    if (document.getElementById('bg-blog-ld')) return;
    var img = hero && hero.querySelector('img'); var md = document.querySelector('meta[name="description"]');
    var can = document.querySelector('link[rel="canonical"]');
    var ld = { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: h1.textContent.trim(), inLanguage: 'tr',
      mainEntityOfPage: (can && can.getAttribute('href')) || location.href.split('?')[0],
      author: { '@type': 'Organization', name: 'Betaguard', url: 'https://betaguard.com.tr' },
      publisher: { '@type': 'Organization', name: 'Betaguard', url: 'https://betaguard.com.tr' } };
    if (img && img.currentSrc) ld.image = [img.currentSrc];
    if (md && md.getAttribute('content')) ld.description = md.getAttribute('content');
    var s = document.createElement('script'); s.type = 'application/ld+json'; s.id = 'bg-blog-ld'; s.textContent = JSON.stringify(ld);
    document.head.appendChild(s);
  }
  /* ust menu ve mobil cekmeceye "Rehber" baglantisi (Aksiyon Kamera'nin yanina) */
  function navLink() {
    [].forEach.call(document.querySelectorAll('a[href]'), function (a) {
      if (a.getAttribute('href') !== '/aksiyon-kamera' || a.textContent.trim() !== 'Aksiyon Kamera') return;
      if (a.closest('footer, .bg-ft, .bg26-mm, .bg27, .bg26-bar, [data-bg-insta], main')) return;
      /* kardes menu ogelerini (Gimbal vb.) iceren en yakin ata = liste; a'yi iceren dogrudan cocugu = oge */
      var p = a.parentElement, guard = 0;
      while (p && guard++ < 6 && !p.querySelector('a[href="/gimbal"]')) p = p.parentElement;
      if (!p || p === document.body || p.querySelector('[data-bg-blog]')) return;
      var item = a; while (item.parentElement !== p) item = item.parentElement;
      var c = item.cloneNode(true), ca = c.tagName === 'A' ? c : c.querySelector('a[href]');
      if (!ca) return;
      /* acilir panel vb. ek cocuklari at, sadece baglanti kalsin */
      [].forEach.call(c.querySelectorAll('a[href]'), function (x) { if (x !== ca) x.remove(); });
      var q = ca.parentElement; while (q && q !== c) { [].forEach.call([].slice.call(q.children), function (ch) { if (ch !== ca && !ch.contains(ca)) ch.remove(); }); q = q.parentElement; }
      if (c !== ca) [].forEach.call([].slice.call(c.children), function (ch) { if (ch !== ca && !ch.contains(ca)) ch.remove(); });
      ca.setAttribute('href', '/blog'); ca.removeAttribute('data-bg-href');
      var leaf = ca; while (leaf.children.length === 1 && leaf.firstElementChild.tagName !== 'SVG') leaf = leaf.firstElementChild;
      if (!leaf.children.length) leaf.textContent = 'Blog'; else ca.textContent = 'Blog';
      c.setAttribute('data-bg-blog', '1');
      item.insertAdjacentElement('afterend', c);
    });
  }
  function run() {
    demoteDrawerH1(); navLink();
    var p = location.pathname.replace(/\/$/, '');
    if (p === '/blog') blogList();
    else if (p.indexOf('/blog/') === 0) blogPost();
    else { var old = document.getElementById('bg-blog-ld'); if (old) old.remove(); }
  }
  var tm = 0;
  new MutationObserver(function () { if (!tm) tm = setTimeout(function () { tm = 0; run(); }, 200); }).observe(document.documentElement, { childList: true, subtree: true });
  run();
})();

/* ===== 32_uretim.js ===== */
/* v45: "kesim" dili -> "üretim" dili. ikas tarafindaki metinler (urun aciklamalari, kategori/blog/sayfa
   icerikleri, meta aciklamalar) CSV/duzenleme ile guncellenene kadar ve gozden kacan her yer icin
   sayfadaki metin dugumlerinde sozcuk duzeltmesi. Yalnizca kaplama-uretim anlamindaki kaliplar degisir;
   "keskin", "kesişen", "makasla kesip" gibi sozcuklere dokunulmaz. */
(function () {
  if (window.__bgUretim) return; window.__bgUretim = 1;
  var R = [
    [/Kesimin seçtiğiniz modele/g, 'Kaplamanın seçtiğiniz modele'],
    [/Kesim cihazıma/g, 'Kaplama cihazıma'],
    [/Kesim hatası/g, 'Üretim hatası'],
    [/kesim hatası/g, 'üretim hatası'],
    [/Hatalı kesim/g, 'Hatalı üretim'],
    [/hatalı kesim/g, 'hatalı üretim'],
    [/isim değil, kesim\./g, 'isim değil, üretim şekli.'],
    [/kesimini hazırlayalım/g, 'senin için üretelim'],
    [/kesim yapıp yapamayacağımızı/g, 'üretip üretemeyeceğimizi'],
    [/kesimi olup olmadığını/g, 'üretip üretemeyeceğimizi'],
    [/kesimi var mı/g, 'üretebiliyor muyuz'],
    [/kesimi varsa/g, 'üretebiliyorsak'],
    [/basılıp kesilir/g, 'üretilir'],
    [/basılır ve kesilir/g, 'üretilir'],
    [/basılır, kesilir ve/g, 'üretilir ve'],
    [/basıp kesiyoruz/g, 'üretiyoruz'],
    [/kesilip üretilen/g, 'üretilen'],
    [/parçanın kesimleri/g, 'parçanın açıklıkları'],
    [/\bkesilen\b/g, 'üretilen'],
    [/\bKesilen\b/g, 'Üretilen'],
    [/kesilmiş/g, 'üretilmiş'],
    [/Kesilmiş/g, 'Üretilmiş'],
    [/kesildiğinden/g, 'üretildiğinden'],
    [/kesildiği/g, 'üretildiği'],
    [/kesilmesi/g, 'üretilmesi'],
    [/kesilir/g, 'üretilir'],
    [/Kesilir/g, 'Üretilir'],
    [/kesiyoruz/g, 'üretiyoruz'],
    [/özel kesimli/g, 'özel üretilen'],
    [/özel kesim/g, 'özel üretim'],
    [/ÖZEL KESİM/g, 'ÖZEL ÜRETİM'],
    [/hassas kesim/g, 'hassas üretim'],
    [/Hassas kesim/g, 'Hassas üretim'],
    [/birebir kesim/g, 'birebir üretim'],
    [/kesim kaplama/g, 'üretim kaplama'],
    [/Kesim kaplama/g, 'Üretim kaplama']
  ];
  var Q = /kes/i;
  function fix(s) { if (!Q.test(s)) return s; for (var i = 0; i < R.length; i++) s = s.replace(R[i][0], R[i][1]); return s; }
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, NOSCRIPT: 1, CODE: 1, PRE: 1 };
  function walk(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, chg = 0;
    while ((n = w.nextNode())) {
      var d = n.data; if (!Q.test(d)) continue;
      var p = n.parentNode; if (!p || SKIP[p.nodeName]) continue;
      var v = fix(d); if (v !== d) { n.data = v; chg++; }
    }
    return chg;
  }
  function metas() {
    var t = fix(document.title); if (t !== document.title) document.title = t;
    [].forEach.call(document.querySelectorAll('meta[name="description"],meta[property="og:description"],meta[name="twitter:description"],meta[property="og:title"]'), function (m) {
      var c = m.getAttribute('content') || '', v = fix(c); if (v !== c) m.setAttribute('content', v);
    });
    [].forEach.call(document.querySelectorAll('#app [alt],#app [title],#app [aria-label],#app [placeholder]'), function (e) {
      ['alt', 'title', 'aria-label', 'placeholder'].forEach(function (a) { var c = e.getAttribute(a); if (c && Q.test(c)) { var v = fix(c); if (v !== c) e.setAttribute(a, v); } });
    });
  }
  function run() { var app = document.getElementById('app') || document.body; if (!app) return; walk(app); metas(); }
  var tm = 0;
  new MutationObserver(function () { if (!tm) tm = setTimeout(function () { tm = 0; run(); }, 250); }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  run();
  window.__bgFixKesim = fix;
})();

/* ===== 33_arama.js ===== */
/* v46: ust menu arama paneli. "Ara..." yazisi beyaz; arama kutusu bosken ikas'in rastgele urunleri
   yerine guncel/populer cihazlar gosterilir. Yazmaya baslayinca ikas sonuclari aynen gorunur.
   ikas'in React dugumleri degistirilmez: orijinal izgara sadece gizlenir, kopyasi yanina eklenir.
   v51: kartlar tek desen (Line Black) yerine tum serilerden desenlerle gelir; yarisi en cok tercih edilenler
   (Tactical Black, Royal Gold, Royal Black, Tactical Grey/Red), yarisi diger seriler. Tukenen desen kapak olmaz.
   Karta tiklaninca urun o desenle acilir. Desen adi yazilirsa ("royal gold", "a7 iv tactical", "kirmizi") o desenle gosterilir. */
(function () {
  if (window.__bgArama) return; window.__bgArama = 1;
  /* bos aramada gosterilen cihazlar: en cok siparis edilenler (A7 IV, FE 24-70 GM II) + her turden guncel bir model */
  var PICK = ['sony-alpha-a7-iv-kaplama', 'sony-fe-24-70mm-f2-8-gm-ii-lens-kaplama', 'dji-mini-5-pro-kaplama', 'sony-fx3-kaplama',
    'canon-eos-r6-mark-iii-kaplama', 'dji-osmo-pocket-4-kaplama', 'dji-rs-5-kaplama', 'insta360-x5-kaplama'];
  var st = document.createElement('style'); st.id = 'bg-arama';
  st.textContent = '.bg-ara-ph{color:#F2F0EB!important;opacity:.85}.bg-ara-hide{display:none!important}.bg-ara-g{background:transparent!important}.bg-ara-all{background:#C9A45C!important;cursor:pointer;margin-top:20px!important;margin-bottom:24px!important}.bg-ara-all,.bg-ara-all *{color:#0E0E0F!important;font-weight:700}.bg-ara-dn{font:600 11px/1.2 Manrope,sans-serif;letter-spacing:.02em;color:#C9A45C;margin-top:-2px}';
  (document.head || document.documentElement).appendChild(st);
  function fmt(n) { return Number(n).toLocaleString('tr-TR') + ' ₺'; }
  function run() {
    var B = window.__BG; if (!B || !B.BYSLUG) return;
    [].forEach.call(document.querySelectorAll('.overlay div.rich-text:not(.bg-ara-ph)'), function (e) { if (e.textContent.trim() === 'Ara...') e.classList.add('bg-ara-ph'); });
    [].forEach.call(document.querySelectorAll('.overlay div.rich-text:not(.bg-ara-allt)'), function (e) { if (/^Tümünü Gör$/i.test(e.textContent.trim())) { e.classList.add('bg-ara-allt'); if (e.parentElement) e.parentElement.classList.add('bg-ara-all'); } });
    var ins = [].filter.call(document.querySelectorAll('.overlay input'), function (i) { return i.type !== 'hidden' && i.type !== 'checkbox' && i.offsetWidth > 0; });
    ins.forEach(one);
  }
  function one(inp) {
    var B = window.__BG; var ov = inp.closest('.overlay');
    var anchors = [].filter.call(ov.querySelectorAll('a[href*="?desen="]'), function (a) { return a.querySelector('img') && !a.closest('.bg-ara-grid'); });
    if (anchors.length && !ov.__bgTpl) { ov.__bgTpl = anchors[0].parentElement.cloneNode(true); ov.__bgGrid = anchors[0].parentElement.parentElement; }
    if (!ov.__bgTpl) return;
    var grid0 = ov.__bgGrid; if (!grid0 || !grid0.parentElement) { if (!anchors.length) return; grid0 = ov.__bgGrid = anchors[0].parentElement.parentElement; }
    var grids = []; anchors.forEach(function (a) { var g = a.parentElement && a.parentElement.parentElement; if (g && grids.indexOf(g) < 0) grids.push(g); });
    var mine = ov.querySelector('.bg-ara-grid');
    if (!mine) { mine = grid0.cloneNode(false); mine.classList.add('bg-ara-grid'); mine.removeAttribute('id'); }
    /* v79: kendi izgaramiz ikas izgarasinin hemen arkasinda, "Tumunu Gor" dugmesinin ustunde durur */
    if (mine.parentElement !== grid0.parentElement || mine.previousElementSibling !== grid0) grid0.parentElement.insertBefore(mine, grid0.nextSibling);
    /* v50: yazilan aramada ikas'in siralamasi yerine model adina gore alaka sirasi ("canon r" -> EOS R ilk) */
    var q = inp.value.trim(), list = null, pats = null, S = window.__bg26 && window.__bg26.search;
    function picks() { return PICK.map(function (s) { return B.BYSLUG[s]; }).filter(Boolean); }
    if (q && S) {
      var sr = S(q); pats = sr.pats; list = sr.list.slice(0, 8);
      if (!list.length && (sr.blank || (sr.pats && !sr.rest))) list = picks();   /* yalniz "kaplama" ya da yalniz desen adi yazildi: populer cihazlar (o desenle) */
    } else if (q) list = (window.__bg26 && window.__bg26.find) ? window.__bg26.find(q).slice(0, 8) : [];
    else list = picks();
    if (mine.__q !== q) {
      mine.__q = q; mine.innerHTML = '';
      var cov = pats && pats.length ? list.map(function (d, k) { return pats[k % pats.length]; }) : (B.mix ? B.mix(list.length) : []);
      list.forEach(function (d, k) {
        var w = ov.__bgTpl.cloneNode(true), a = w.querySelector('a'); if (!a) return;
        var cv = cov[k] || 'line-black', dn = (B.DSLUG && B.DSLUG[cv]) || '';
        a.setAttribute('href', '/' + d.s); a.setAttribute('data-bg-v', cv);   /* desen tiklama aninda adrese eklenir (36_seo2 jit) */
        var im = a.querySelector('img');
        if (im) {
          im.removeAttribute('srcset'); im.removeAttribute('sizes');
          im.onerror = function () { this.onerror = null; this.src = B.img(d, cv); };
          im.src = B.timg ? B.timg(d, cv) : B.img(d, cv); im.alt = d.b + ' ' + d.m + ' ' + dn + ' kaplama';
        }
        var tx = a.querySelectorAll('div.rich-text');
        if (tx[0]) tx[0].textContent = d.b + ' ' + d.m + ' Kaplama';
        if (tx[1]) tx[1].textContent = fmt(d.p);
        if (tx[0] && dn) { var lb = document.createElement('div'); lb.className = 'bg-ara-dn'; lb.textContent = dn; tx[0].parentNode.insertBefore(lb, tx[0].nextSibling); }
        mine.appendChild(w);
      });
    }
    if (!inp.__bgAra) { inp.__bgAra = 1; inp.addEventListener('input', function () { setTimeout(run, 0); setTimeout(run, 400); setTimeout(run, 1200); }); }
    grids.concat([mine]).forEach(function (g) { if (!g.classList.contains('bg-ara-g')) g.classList.add('bg-ara-g'); });
    var ours = list.length > 0;
    grids.forEach(function (g) { if (g.classList.contains('bg-ara-hide') !== ours) g.classList.toggle('bg-ara-hide', ours); });
    if (mine.classList.contains('bg-ara-hide') === ours) mine.classList.toggle('bg-ara-hide', !ours);
  }
  var tm = 0;
  new MutationObserver(function () { if (!tm) tm = setTimeout(function () { tm = 0; try { run(); } catch (e) {} }, 150); }).observe(document.documentElement, { childList: true, subtree: true });
  try { run(); } catch (e) {}
})();

/* ===== 35_rcmotion.js ===== */
/* v47: RC Motion kumanda fiyati (tek basina 1.250 TL, drone setiyle 750 TL). Avata sayfalarindaki
   ikas aciklama metnindeki eski "1.000 TL / tek basina 1.500 TL" kumanda cumlesini sayfada duzeltir. */
(function () {
  if (window.__bgRcm) return; window.__bgRcm = 1;
  var OLD = /Kumanda kaplamasını sipariş adımında 1\.000 ₺ ile ekleyebilirsin \(tek başına 1\.500 ₺\)/g;
  var NEW = 'RC Motion kumanda kaplamasını sipariş adımında 750 ₺ ile ekleyebilirsin (tek başına 1.250 ₺)';
  function isAvata() { return /avata/i.test(location.pathname); }
  function run() {
    if (!isAvata()) return;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) { if (n.data.indexOf('ekleyebilirsin') < 0) continue; var v = n.data.replace(OLD, NEW); if (v !== n.data) n.data = v; }
  }
  var t = 0;
  function later() { clearTimeout(t); t = setTimeout(run, 120); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  new MutationObserver(later).observe(document.documentElement, { childList: true, subtree: true });
})();

/* ===== 36_seo2.js ===== */
/* v49: SEO ic link yapisi.
   (1) Kart linkleri temiz (canonical) urun adresine gider; karttaki desen (data-bg-v) tiklama aninda adrese eklenir.
       Boylece Google ?desen= varyantlarini degil asil urun sayfasini gorur, ziyaretci yine karttaki desenle acar.
   (2) Kategori / marka sayfasinda o kategorideki TUM modellerin metin dizini (izgara 24 kart gosteriyor).
   (3) Urun sayfasinda ayni markanin komsu modelleri, marka sayfasi ve model listesi linkleri; modelin diger yazilislari.
   (4) Urun ve kategori basliginda "(Skin)" es anlamlisi; /pages/markalar icin kendi basligi.
   Yerlesim: bloklar yalnizca yoksa ya da yanlis siradaysa tasinir (baska bloklarla yer kavgasi olmasin). */
(function () {
  if (window.__bgSeo2) return; window.__bgSeo2 = 1;
  var TYPE = { K: 'kamera', L: 'lens', D: 'drone', A: 'aksiyon kamera', G: 'gimbal' };
  var DZ3 = ['/blog/drone-gimbal-aksiyon-kamera-kaplama-modelleri', 'Drone, gimbal ve aksiyon kamera modelleri'];
  var DIZ = { K: ['/blog/kamera-kaplama-modelleri', 'Kamera modelleri'], L: ['/blog/lens-kaplama-modelleri', 'Lens modelleri'], D: DZ3, A: DZ3, G: DZ3 };
  var css = [
    '.bg36-dz,.bg36-pr{width:100%;flex-basis:100%;box-sizing:border-box;align-self:stretch;font-family:Manrope,sans-serif;color:#A9A59D}',
    '.bg36-dz{margin:28px 0 12px;padding:24px 0 0;border-top:1px solid #2F2E33}',
    '.bg36-pr{max-width:1192px;margin:36px auto 10px;padding:24px 24px 0;border-top:1px solid #2F2E33}',
    '.bg36-dz h2,.bg36-pr h2{font:700 17px/1.3 Manrope,sans-serif;color:#E7E4DE;margin:0 0 6px}',
    '.bg36-dz h2 small{font:500 12.5px/1 Manrope,sans-serif;color:#8E8A83;margin-left:6px}',
    '.bg36-dz p,.bg36-pr p{font:400 13.5px/1.6 Manrope,sans-serif;margin:0 0 12px;max-width:760px}',
    '.bg36-g{display:flex;flex-wrap:wrap;gap:6px 6px;margin:10px 0 6px}',
    '.bg36-d{margin:0;border-bottom:1px solid #1E1D21}',
    '.bg36-d summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:8px;padding:12px 0;font:700 12px/1.2 Manrope,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#C9A45C}',
    '.bg36-d summary::-webkit-details-marker{display:none}',
    '.bg36-d summary small{font:500 12px/1 Manrope,sans-serif;letter-spacing:0;text-transform:none;color:#8E8A83}',
    '.bg36-d summary::after{content:"";margin-left:auto;width:7px;height:7px;border-right:2px solid #8E8A83;border-bottom:2px solid #8E8A83;transform:rotate(45deg);transition:transform .2s}',
    '.bg36-d[open] summary::after{transform:rotate(-135deg)}',
    '.bg36-d .bg36-g{margin:0 0 14px}',
    '.bg36-g a{display:inline-block;padding:6px 11px;border:1px solid #2A292E;border-radius:999px;background:#141416;color:#CFCBC4;text-decoration:none;font:500 12.5px/1.25 Manrope,sans-serif}',
    '.bg36-g a:hover{border-color:#C9A45C;color:#F2F0EB}',
    '.bg36-f{margin-top:14px!important;font-size:13px!important}',
    '.bg36-f a,.bg36-home a{color:#E2C285;text-decoration:none;font:600 13px/1.6 Manrope,sans-serif;letter-spacing:0}',
    '.bg36-f a:hover,.bg36-home a:hover{text-decoration:underline}',
    '.bg36-pr .bg36-a{color:#8E8A83;font-size:12.5px;margin-top:10px}',
    'div.ikas-editor-v1 a{color:#E2C285!important;text-decoration:underline;text-decoration-color:rgba(226,194,133,.32)!important;text-underline-offset:3px}',
    'div.ikas-editor-v1 a:hover{text-decoration-color:#E2C285!important}',
    '.bg36-home{margin:18px 0 0;font:500 13px/1.6 Manrope,sans-serif;color:#8E8A83;text-align:center}',
    '@media (max-width:640px){.bg36-pr{padding:20px 16px 0}.bg36-g a{font-size:12px;padding:6px 10px}}'
  ].join('');
  var st = document.createElement('style'); st.id = 'bg-seo2'; st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function BG() { return window.__BG && window.__BG.BYSLUG && window.__BG.CATS ? window.__BG : null; }
  var CACHE = null;
  function all(b) { if (CACHE) return CACHE; var o = b.BYSLUG, r = []; for (var k in o) r.push(o[k]); CACHE = r; return r; }
  function inBrand(d, bn) { return !bn || d.b === bn || (bn === 'DJI Osmo' && d.b === 'DJI'); }
  function cmp(a, b) { return a.b.localeCompare(b.b, 'tr') || a.m.localeCompare(b.m, 'tr', { numeric: true }); }

  /* (1) tiklama aninda desen parametresi */
  function jit(e) {
    var t = e.target, a = t && t.closest ? t.closest('a[data-bg-v]') : null; if (!a) return;
    var h = a.getAttribute('href') || '', v = a.getAttribute('data-bg-v');
    if (v && h && h.indexOf('?') < 0) a.setAttribute('href', h + '?desen=' + v);
  }
  ['pointerdown', 'mousedown', 'touchstart', 'click', 'auxclick', 'contextmenu', 'keydown'].forEach(function (ev) {
    document.addEventListener(ev, jit, { capture: true, passive: true });
  });

  /* marka sayfasi (yoksa kok kategori) */
  function hub(b, d) {
    var c = b.CATS[d.t]; if (!c) return null;
    for (var i = 0; i < c.subs.length; i++) {
      var s = c.subs[i]; if (s[1].indexOf('#') >= 0) continue;
      if (s[0] === 'DJI Osmo') { if (d.b === 'DJI') return ['/' + s[1], 'DJI Osmo']; continue; }
      if (s[0] === d.b) return ['/' + s[1], s[0] + ' ' + TYPE[d.t]];
    }
    return ['/' + c.root, TYPE[d.t]];
  }

  /* (2) kategori / marka sayfasi: tum modeller */
  function dizin() {
    var b = BG(); if (!b) return;
    var p = location.pathname.replace(/^\/|\/$/g, ''), k = null, bn = '';
    for (var x in b.CATS) { var c = b.CATS[x]; if (c.root === p) { k = x; bn = ''; } for (var i = 0; i < c.subs.length; i++) if (c.subs[i][1] === p) { k = x; bn = c.subs[i][0]; } }
    var old = document.querySelector('.bg36-dz');
    if (!k) { if (old) old.remove(); return; }
    var host = document.querySelector('.bg27'); if (!host) return;
    var cd = document.querySelector('.bg26-catdesc'), after = cd && cd.style.display !== 'none' && cd.parentElement === host.parentElement ? cd : host;
    if (old && old.getAttribute('data-sig') === p) { if (old.parentElement !== after.parentElement || !(after.compareDocumentPosition(old) & 4)) after.insertAdjacentElement('afterend', old); return; }
    if (old) old.remove();
    var list = all(b).filter(function (d) { return d.t === k && inBrand(d, bn); }).sort(cmp);
    if (!list.length) return;
    var label = bn ? (bn === 'DJI Osmo' ? 'DJI Osmo' : bn + ' ' + TYPE[k]) : TYPE[k];
    var html = '<h2>Tüm ' + esc(label) + ' kaplama modelleri' + (bn ? '' : ' <small>' + list.length + ' model</small>') + '</h2>' +
      '<p>Kaplama (skin) ürettiğimiz ' + esc(label) + ' modellerinin tam listesi. Modelinin adına tıkla; 39 deseni o cihazın kendi görseli üzerinde görürsün.</p>';
    var wide = window.innerWidth > 640, gi = 0;   /* mobilde kapali; cok uzun listede (lens) yalnizca ilk marka acik */
    function grp(title, items, full) {
      var op = wide && (list.length <= 250 || gi === 0) ? ' open' : ''; gi++;
      return '<details class="bg36-d"' + op + '><summary>' + esc(title) + ' <small>' + items.length + ' model</small></summary><div class="bg36-g">' +
        items.map(function (d) { return '<a href="/' + d.s + '" title="' + esc(d.b + ' ' + d.m) + ' kaplama">' + esc(full ? d.b + ' ' + d.m : d.m) + '</a>'; }).join('') + '</div></details>';
    }
    if (bn) {
      html += grp(label + ' modelleri', list, true);
    } else {
      var by = {}, order = [];
      list.forEach(function (d) { if (!by[d.b]) { by[d.b] = []; order.push(d.b); } by[d.b].push(d); });
      order.sort(function (a, c2) { return by[c2].length - by[a].length || a.localeCompare(c2, 'tr'); });
      order.forEach(function (br) { html += grp(br, by[br], false); });
    }
    html += '<p class="bg36-f">Model listeleri: <a href="' + DIZ.K[0] + '">' + DIZ.K[1] + '</a> · <a href="' + DIZ.L[0] + '">' + DIZ.L[1] + '</a> · <a href="' + DZ3[0] + '">' + DZ3[1] + '</a> · <a href="/blog/dogru-kaplama-model-secimi">Doğru modeli seçmek</a></p>';
    var box = document.createElement('section'); box.className = 'bg36-dz'; box.setAttribute('data-sig', p); box.setAttribute('aria-label', label + ' kaplama modelleri');
    box.innerHTML = html;
    after.insertAdjacentElement('afterend', box);
  }

  /* modelin diger yazilislari (kamera, drone, gimbal, aksiyon; lenslerde yok) */
  var ROM = { II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7 };
  function aliases(d) {
    if (d.t === 'L' || /[\/(]/.test(d.m)) return [];
    var m = d.m.replace(/^Alpha (?=\d)/, 'A').replace(/^Alpha /, '').replace(/^EOS /, '').replace(/^Lumix (DC-|DMC-)?/, ''), out = [];
    function add(x) { x = String(x).trim(); if (x.length > 1 && x !== d.m && out.indexOf(x) < 0) out.push(x); }
    if (m !== d.m) add(m);
    if (d.t === 'A' && d.b === 'DJI' && /^Osmo /.test(m)) { var os = m.replace(/^Osmo /, ''); if (/[a-z]/i.test(os) && /\d/.test(os)) add(os); }
    var hero = d.b === 'GoPro' ? /^Hero (\d+)/.exec(m) : null; if (hero) add('Hero' + hero[1]);
    var ar = m.replace(/\b(Mark )?(VII|VI|IV|V|III|II)\b/g, function (s, mk, r) { return (mk || '') + ROM[r]; }); if (ar !== m) add(ar);
    var nm = m.replace(/\bMark (VII|VI|IV|V|III|II)\b/g, '$1'); if (nm !== m) add(nm);
    if (!/Mark/.test(m)) { var cp = m.replace(/[\s-]+/g, ''); if (cp !== m && cp.length <= 8 && /\d/.test(cp) && /[a-z]/i.test(cp)) add(cp); }
    var sm = /^A7([RSC]?) (II|III|IV|V|VI)$/.exec(m); if (sm) add('A7' + sm[1] + 'M' + ROM[sm[2]]);
    return out.slice(0, 4);
  }

  /* (3) urun sayfasi: ayni markanin komsu modelleri */
  function urun() {
    var b = BG(); if (!b || !b.cur) return;
    var d = b.cur(), old = document.querySelector('.bg36-pr');
    if (!d) { if (old) old.remove(); return; }
    var info = document.querySelector('[data-bg-pinfo]'); if (!info) return;
    var anchor = info.parentElement && info.parentElement.parentElement; if (!anchor || !anchor.parentElement) return;
    var set = document.querySelector('.bg26-set'), after = set && set.parentElement === anchor.parentElement ? set : anchor;
    if (old && old.getAttribute('data-sig') === d.s) { if (old.parentElement !== after.parentElement || !(after.compareDocumentPosition(old) & 4)) after.insertAdjacentElement('afterend', old); return; }
    if (old) old.remove();
    var sib = all(b).filter(function (x) { return x.t === d.t && x.b === d.b; }).sort(cmp), i = sib.indexOf(d), pick = [];
    for (var j = 1; j <= 6 && pick.length < sib.length - 1; j++) {
      var a1 = sib[(i + j) % sib.length], a2 = sib[(i - j + sib.length * 2) % sib.length];
      if (a1 !== d && pick.indexOf(a1) < 0) pick.push(a1);
      if (a2 !== d && pick.indexOf(a2) < 0) pick.push(a2);
    }
    pick.sort(cmp);
    var h = hub(b, d), dz = DIZ[d.t], al = aliases(d), nm = d.b + ' ' + d.m;
    var html = '';
    if (pick.length) html += '<h2>Diğer ' + esc(d.b + ' ' + TYPE[d.t]) + ' kaplamaları</h2><div class="bg36-g">' + pick.map(function (x) { return '<a href="/' + x.s + '" title="' + esc(x.b + ' ' + x.m) + ' kaplama">' + esc(x.b + ' ' + x.m) + '</a>'; }).join('') + '</div>';
    html += '<p class="bg36-f">' + (h ? '<a href="' + h[0] + '">Tüm ' + esc(h[1]) + ' kaplamaları</a> · ' : '') + (dz ? '<a href="' + dz[0] + '">' + esc(dz[1]) + '</a> · ' : '') + '<a href="/blog/kamera-kaplama-nasil-uygulanir">Nasıl uygulanır?</a> · <a href="/blog/kamera-kaplamasi-zarar-verir-mi">Cihaza zarar verir mi?</a></p>';
    html += '<p class="bg36-a">' + esc(nm) + ' kaplaması; skin, sticker ya da wrap olarak da bilinir.' + (al.length ? ' Modelin diğer yazılışları: ' + esc(al.join(', ')) + '.' : '') + '</p>';
    var box = document.createElement('section'); box.className = 'bg36-pr'; box.setAttribute('data-sig', d.s); box.setAttribute('aria-label', 'Diğer ' + d.b + ' modelleri');
    box.innerHTML = html;
    after.insertAdjacentElement('afterend', box);
  }

  /* (4) basliklar */
  function setMeta(t, dsc) {
    if (t && document.title !== t) document.title = t;
    if (!dsc) return;
    var m = document.querySelector('meta[name="description"]');
    if (!m) { m = document.createElement('meta'); m.setAttribute('name', 'description'); document.head.appendChild(m); }
    if (m.getAttribute('content') !== dsc) m.setAttribute('content', dsc);
  }
  function isCat(b) {
    var p = location.pathname.replace(/^\/|\/$/g, '');
    for (var x in b.CATS) { var c = b.CATS[x]; if (c.root === p) return true; for (var i = 0; i < c.subs.length; i++) if (c.subs[i][1] === p) return true; }
    return false;
  }
  function baslik() {
    var b = BG(); if (!b) return;
    if ((b.cur && b.cur()) || isCat(b)) {
      var m = /^(.+ Kaplama) \| 39 Desen \| Betaguard$/.exec(document.title);
      if (m) document.title = m[1] + ' (Skin) | 39 Desen | Betaguard';
      return;
    }
    if (location.pathname.replace(/\/$/, '') === '/pages/markalar' && /^Kamera, Lens ve Drone Kaplama/.test(document.title))
      setMeta('Markalar: Sony, Canon, Nikon, Fujifilm ve DJI Kaplama | Betaguard', 'Betaguard kaplama üretilen markalar: Sony, Canon, Nikon, Fujifilm, Panasonic, Sigma, Tamron, DJI, GoPro ve Insta360. Markanı seç, modelini bul, 39 deseni cihazının üstünde gör.');
  }

  /* ana sayfa: model listelerine metin linkleri */
  function home() {
    var row = document.querySelector('.bg36-home');
    if (location.pathname !== '/') { if (row) row.remove(); return; }
    var pop = document.querySelector('.bg26-pop'); if (!pop) return;
    if (row && row.parentElement === pop) return;
    if (row) row.remove();
    row = document.createElement('div'); row.className = 'bg36-home';
    row.innerHTML = 'Model listeleri: <a href="' + DIZ.K[0] + '">' + DIZ.K[1] + '</a> · <a href="' + DIZ.L[0] + '">' + DIZ.L[1] + '</a> · <a href="' + DZ3[0] + '">' + DZ3[1] + '</a> · <a href="/blog">Blog</a>';
    pop.appendChild(row);   /* bolumun icinde: ana sayfa bolum siralamasi (22_sira) disarida birakmasin */
  }

  /* ikas'in tam ekran panelleri (arama, sepet, mobil menu) z-index 4 ile geliyor; urun sayfasindaki
     desen izgarasi ve galeri ustune cikiyordu. Sabit (fixed) ve tiklanabilir panelleri en uste al. */
  /* v51: sinif adi bilerek "bg-" ile baslamiyor. 00_main darken() "bg-" sinifli kapsayicilarin icini atlar; "bg-ovtop" adi yuzunden
     sepet cekmecesinin alt bolumu (ara toplam / toplam) beyaz kaliyor, yazilar okunmuyordu. */
  var zs = document.createElement('style'); zs.textContent = '.bgovtop{z-index:2147482500!important;background-color:rgba(8,8,9,.72)!important}' +
    /* mobil menudeki "Giris Yap": ikas acik zemin + beyaz yazi veriyordu (okunmuyordu) -> altin zemin, koyu yazi */
    '.bgloginbtn{background:#C9A45C!important;border-color:#C9A45C!important}.bgloginbtn,.bgloginbtn *{color:#141210!important;font-weight:700!important}' +
    /* genel urun sayfasi: baslik alt yazisi iki kez cikiyordu (hem sarmalayici hem icindeki h1 data-bg-ptitle tasiyor) */
    '[data-bg-ptitle] [data-bg-ptitle]::after{content:none!important;display:none!important}'; (document.head || document.documentElement).appendChild(zs);
  function katman() {
    [].forEach.call(document.querySelectorAll('.overlay:not(.bgovtop)'), function (o) {
      var cs = getComputedStyle(o); if (cs.position === 'fixed' && cs.pointerEvents !== 'none') o.classList.add('bgovtop');
    });
    [].forEach.call(document.querySelectorAll('.overlay a[href="/account/login"]:not(.bgloginbtn)'), function (a) {
      var m = /rgba?\((\d+), (\d+), (\d+)/.exec(getComputedStyle(a).backgroundColor);
      if (m && +m[1] > 200 && +m[2] > 200 && +m[3] > 200) a.classList.add('bgloginbtn');
    });
  }
  function run() { try { katman(); } catch (e) {} try { dizin(); } catch (e) {} try { urun(); } catch (e) {} try { baslik(); } catch (e) {} try { home(); } catch (e) {} }
  var q = 0;
  function sch() { if (q) return; q = 1; setTimeout(function () { q = 0; run(); }, 300); }
  function go() { run(); new MutationObserver(sch).observe(document.documentElement, { childList: true, subtree: true }); }
  if (document.readyState !== 'loading') setTimeout(go, 500); else document.addEventListener('DOMContentLoaded', function () { setTimeout(go, 500); });
  var last = location.href; setInterval(function () { if (location.href !== last) { last = location.href; sch(); } }, 500);
})();

/* ===== 37_mbar.js ===== */
/* v52: mobil urun sayfasi alt cubugu.
   Sorun: 39 desenlik izgara telefonda ~1150 px. Desen secerken cihaz gorseli yukarida ekran disinda kaliyor (secilen desen
   cihazin ustunde gorulmuyor), "Sepete Ekle" ise ~2 ekran asagida. Cozum: gorsel ekrandan cikinca alta sabit bir cubuk gelir:
   secili desenle cihazin kucuk gorseli + desen adi + fiyat + Sepete Ekle. Cubuktaki dugme sayfadaki gercek dugmeye tiklar;
   kumanda secimi uyarisi, tukendi kontrolu ve sepete ekleme animasyonu aynen calisir. Yalniz cihaz sayfalarinda ve 767 px altinda. */
(function () {
  if (window.__bgMbar) return; window.__bgMbar = 1;
  var MQ = window.matchMedia ? window.matchMedia('(max-width: 767px)') : null;
  if (!MQ) return;
  var css = [
    '.bg-mbar{position:fixed;left:0;right:0;bottom:0;z-index:940;display:none;align-items:center;gap:10px;padding:8px 12px calc(8px + env(safe-area-inset-bottom,0px));background:rgba(17,17,19,.97);border-top:1px solid #2A292E;box-shadow:0 -10px 30px rgba(0,0,0,.45);transform:translateY(110%);transition:transform .22s ease;font-family:Manrope,sans-serif;box-sizing:border-box}',
    '@media (max-width:767px){.bg-mbar{display:flex}}',
    '.bg-mbar.on{transform:none}',
    '.bg-mbar-th{flex:none;width:52px;height:52px;padding:0;border:1px solid #2A292E;border-radius:12px;background:#fff;overflow:hidden;cursor:pointer}',
    '.bg-mbar-th img{width:100%;height:100%;object-fit:contain;display:block}',
    '.bg-mbar-tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}',
    '.bg-mbar-tx b{font:700 13.5px/1.25 Manrope,sans-serif;color:#E2C285;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.bg-mbar-tx span{font:600 12.5px/1.25 Manrope,sans-serif;color:#A9A59D;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.bg-mbar-go{flex:none;min-height:46px;padding:0 18px;border:0;border-radius:999px;background:#C9A45C;color:#141210;font:800 14.5px/1 Manrope,sans-serif;cursor:pointer;white-space:nowrap}',
    '.bg-mbar-go:active{transform:scale(.97)}',
    '.bg-mbar-go[disabled]{background:#2A292E;color:#8E8A83;cursor:default}',
    '@media (max-width:767px){html.bg-mbar-on .bg-wa{bottom:calc(84px + env(safe-area-inset-bottom,0px))!important}html.bg-mbar-on body{padding-bottom:72px}}',
    '@media (prefers-reduced-motion:reduce){.bg-mbar{transition:none}}'
  ].join('');
  var st = document.createElement('style'); st.id = 'bg-mbar-css'; st.textContent = css; (document.head || document.documentElement).appendChild(st);

  var bar = null, lastKey = '';
  function dev() { try { return window.__BG && window.__BG.cur ? window.__BG.cur() : null; } catch (e) { return null; } }
  function parts() {
    var btn = document.querySelector('[data-bg-pcart]'), gal = document.querySelector('.bg-gal'), pp = document.querySelector('.bg-pp');
    return btn && gal && pp ? { btn: btn, gal: gal, pp: pp } : null;
  }
  function desen() { var on = document.querySelector('.bg-pp-one.on'); return on ? (on.getAttribute('title') || '') : ''; }
  function price() { var p = document.querySelector('[data-bg-pprice]'); var m = p ? /[\d.]+\s*₺/.exec(p.textContent || '') : null; if (m && window.__bgYsP) { var n = parseInt(m[0].replace(/[^\d]/g, ''), 10); if (n) return window.__bgYsP(n).toLocaleString('tr-TR') + ' ₺'; } return m ? m[0] : ''; }
  function soldOut(btn) { return document.documentElement.classList.contains('bg-tk-sel') || (/tükendi/i.test(btn.textContent || '') && !/sepete ekle/i.test(btn.textContent || '')); }
  /* kucuk gorsel: galerideki secili varyant gorselinin 180 px hali (ikas CDN); bulunamazsa kendi onizlememiz */
  function thumb() {
    var im = document.querySelector('.bg-gal img'), u = im ? (im.currentSrc || im.getAttribute('src') || '') : '';
    if (/\/image_\d+\.(webp|jpe?g|png)/.test(u)) return u.replace(/\/image_\d+\./, '/image_180.');
    var B = window.__BG, d = dev(), s = B && B.SLUGOF ? B.SLUGOF[desen()] : '';
    if (B && d && s && B.timg) return B.timg(d, s);
    return u;
  }
  function ensure() {
    if (bar && document.body.contains(bar)) return bar;
    bar = document.createElement('div'); bar.className = 'bg-mbar'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Sepete ekle'); bar.setAttribute('aria-hidden', 'true');
    bar.innerHTML = '<button type="button" class="bg-mbar-th" aria-label="Önizlemeye dön"><img alt="" decoding="async"></button>' +
      '<div class="bg-mbar-tx"><b></b><span></span></div><button type="button" class="bg-mbar-go">Sepete Ekle</button>';
    document.body.appendChild(bar);
    bar.querySelector('.bg-mbar-th').addEventListener('click', function () {
      var g = document.querySelector('.bg-gal'); if (!g) return;
      window.scrollTo({ top: Math.max(0, g.getBoundingClientRect().top + window.pageYOffset - 84), behavior: 'smooth' });
    });
    bar.querySelector('.bg-mbar-go').addEventListener('click', function () {
      var p = parts(); if (!p || soldOut(p.btn)) return;
      var go = this, hit = p.btn.querySelector('.rich-text') || p.btn;
      hit.click();
      /* gercek dugmedeki "Sepete eklendi" onayini cubuga da yansit */
      setTimeout(function () {
        if (p.btn.querySelector('.bga-ok.on')) { go.textContent = '✓ Eklendi'; setTimeout(function () { go.textContent = 'Sepete Ekle'; lastKey = ''; sch(); }, 1600); }
      }, 120);
    });
    return bar;
  }
  function update() {
    var p = parts(), d = dev(), on = false;
    if (p && d && MQ.matches) {
      var g = p.gal.getBoundingClientRect(), b = p.btn.getBoundingClientRect(), vh = window.innerHeight || 0;
      var ckOn = document.documentElement.classList.contains('bg-ck-on');   /* cerez seridi aciksa ustune binme (07_v21) */
      on = g.bottom < 96 && !(b.top < vh - 6 && b.bottom > 64) && !ckOn;
    }
    var de = document.documentElement;
    /* not: classList.add/remove ve setAttribute deger degismese de mutasyon kaydi uretir; hepsi kosullu (gozlemcileri bos yere tetiklemesin) */
    if (!on) { if (bar && bar.classList.contains('on')) { bar.classList.remove('on'); bar.setAttribute('aria-hidden', 'true'); } if (de.classList.contains('bg-mbar-on')) de.classList.remove('bg-mbar-on'); return; }
    ensure();
    var nm = desen(), pr = price(), out = soldOut(p.btn), th = thumb(), key = [d.s, nm, pr, out, th].join('|');
    if (key !== lastKey) {
      lastKey = key;
      var im = bar.querySelector('img');
      if (th && im.getAttribute('src') !== th) {
        im.onerror = function () { this.onerror = null; var B = window.__BG, sl = B && B.SLUGOF ? B.SLUGOF[nm] : ''; if (B && sl && B.img) this.src = B.img(d, sl); };
        im.setAttribute('src', th);
      }
      bar.querySelector('.bg-mbar-tx b').textContent = nm || (d.b + ' ' + d.m);
      bar.querySelector('.bg-mbar-tx span').textContent = (nm ? d.m + (pr ? ' · ' : '') : '') + pr;
      var go = bar.querySelector('.bg-mbar-go');
      if (out) { go.disabled = true; go.textContent = 'Tükendi'; } else { go.disabled = false; if (!/Eklendi/.test(go.textContent)) go.textContent = 'Sepete Ekle'; }
    }
    if (!bar.classList.contains('on')) { bar.classList.add('on'); bar.setAttribute('aria-hidden', 'false'); }
    if (!de.classList.contains('bg-mbar-on')) de.classList.add('bg-mbar-on');
  }
  var tk = 0;
  function sch() { if (tk) return; tk = 1; (window.requestAnimationFrame || setTimeout)(function () { tk = 0; try { update(); } catch (e) {} }); }
  window.addEventListener('scroll', sch, { passive: true });
  window.addEventListener('resize', sch, { passive: true });
  document.addEventListener('click', function () { setTimeout(sch, 60); setTimeout(sch, 500); setTimeout(sch, 1400); }, true);   /* desen secimi: ad hemen, gorsel biraz sonra guncellenir */
  setInterval(sch, 1500);   /* SPA gecisleri ve gec yuklenen bolumler */
})();

/* ===== 38_markalar.js ===== */
/* v56: /pages/markalar. ikas'in bu sayfadaki hazir "marka logolari" blogu bos kalmisti (linki "#" olan 3 yer tutucu
   gorsel); sayfa site haritasinda ve basligi "Markalar: Sony, Canon..." oldugu halde icerik yoktu. Yer tutucular gizlenir,
   yerine cihaz listesinden (devices.json) uretilen marka dizini gelir: tur basina marka kartlari (model sayisi + ornek cihaz
   gorseli), kendi sayfasi olmayan markalar icin arama linkleri. Logo cizilmez; marka adi duz yazidir. */
(function () {
  if (window.__bgMk) return; window.__bgMk = 1;
  var WA = 'https://wa.me/905353211911';
  var css = [
    '.bg-mk-ph{display:none!important}',
    '.bg-mk{width:100%;flex-basis:100%;box-sizing:border-box;margin:8px 0 40px;color:#F2F0EB;font-family:Manrope,sans-serif;text-align:left}',
    '.bg-mk h1{margin:0 0 10px!important;font:italic 800 38px/1.05 Archivo,sans-serif!important;color:#F2F0EB!important;letter-spacing:-.01em}',
    '.bg-mk-lead{margin:0 0 28px;max-width:620px;font:500 15.5px/1.6 Manrope,sans-serif;color:#A9A59D}',
    '.bg-mk-sec{margin:0 0 30px}',
    '.bg-mk-sh{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin:0 0 14px;padding:0 0 10px;border-bottom:1px solid #1F1E23}',
    '.bg-mk-sh h2{margin:0!important;font:800 20px/1.2 Archivo,sans-serif!important;color:#F2F0EB!important}',
    '.bg-mk-sh a{font:700 13px/1.2 Manrope,sans-serif;color:#C9A45C;text-decoration:none;white-space:nowrap}',
    '.bg-mk-sh a:hover{color:#E2C285}',
    '.bg-mk-g{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px}',
    '@media (max-width:1100px){.bg-mk-g{grid-template-columns:repeat(4,minmax(0,1fr))}}',
    '@media (max-width:760px){.bg-mk-g{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.bg-mk h1{font-size:30px!important}.bg-mk-lead{font-size:14.5px;margin-bottom:22px}}',
    '.bg-mk-c{display:flex;flex-direction:column;min-width:0;border:1px solid #26252A;border-radius:16px;background:#141416;overflow:hidden;text-decoration:none;color:#F2F0EB;transition:border-color .2s,transform .2s}',
    '.bg-mk-c:hover{border-color:#C9A45C;transform:translateY(-2px)}',
    '.bg-mk-c .im{display:block;aspect-ratio:1/1;background:#fff;overflow:hidden}',
    '.bg-mk-c .im img{width:100%;height:100%;object-fit:contain;display:block;transition:transform .35s}',
    '.bg-mk-c:hover .im img{transform:scale(1.04)}',
    '.bg-mk-c .tx{display:flex;flex-direction:column;gap:5px;padding:12px 14px 14px}',
    '.bg-mk-c b{font:800 16px/1.2 Archivo,sans-serif;color:#F2F0EB;overflow-wrap:anywhere}',
    '.bg-mk-c small{font:700 12px/1 Manrope,sans-serif;color:#C9A45C}',
    '.bg-mk-o{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:14px 0 0}',
    '.bg-mk-o .l{font:600 12.5px/1 Manrope,sans-serif;color:#8E8A83;margin-right:2px}',
    '.bg-mk-o a{display:inline-flex;align-items:center;gap:6px;min-height:34px;padding:0 13px;border:1px solid #26252A;border-radius:999px;background:#141416;color:#D9D5CE;font:600 13px/1 Manrope,sans-serif;text-decoration:none;transition:border-color .2s,color .2s}',
    '.bg-mk-o a:hover{border-color:#C9A45C;color:#fff}',
    '.bg-mk-o a i{font-style:normal;font-weight:600;color:#8E8A83;font-size:12px}',
    '.bg-mk-end{margin:6px 0 0;padding:16px 18px;border:1px solid #3A3426;border-radius:14px;background:#1B1912;font:500 14.5px/1.55 Manrope,sans-serif;color:#D9D5CE}',
    '.bg-mk-end a{color:#E2C285;font-weight:700;text-decoration:underline;text-underline-offset:2px}',
    '@media (prefers-reduced-motion:reduce){.bg-mk-c,.bg-mk-c .im img{transition:none}}'
  ].join('');
  var st = document.createElement('style'); st.id = 'bg-mk-css'; st.textContent = css; (document.head || document.documentElement).appendChild(st);

  var NAMES = { K: 'Kamera', L: 'Lens', D: 'Drone', A: 'Aksiyon Kamera', G: 'Gimbal' };
  var ORDER = ['K', 'L', 'D', 'A', 'G'];
  /* kartta gorunecek ornek cihaz: tur|marka -> slug (yoksa o markanin listedeki ilk cihazi) */
  var SHOW = {
    'K|Sony': 'sony-alpha-a7-iv-kaplama', 'K|Canon': 'canon-eos-r6-mark-ii-kaplama', 'K|Nikon': 'nikon-z6-iii-kaplama', 'K|Fujifilm': 'fujifilm-x-t5-kaplama',
    'K|Panasonic': 'panasonic-lumix-s5-ii-s5-iix-kaplama', 'L|Sony': 'sony-fe-24-70mm-f2-8-gm-ii-lens-kaplama', 'L|Canon': 'canon-rf-24-70mm-f2-8-l-is-usm-lens-kaplama',
    'L|Nikon': 'nikon-z-24-70mm-f2-8-s-lens-kaplama', 'L|Fujifilm': 'fujifilm-xf-16-55mm-f2-8-r-lm-wr-lens-kaplama', 'L|Sigma': 'sigma-24-70mm-f2-8-dg-dn-ii-art-sony-e-lens-kaplama',
    'L|Tamron': 'tamron-28-75mm-f2-8-di-iii-vxd-g2-for-sony-e-lens-kaplama', 'D|DJI': 'dji-mini-4-pro-kaplama', 'A|DJI': 'dji-osmo-pocket-3-kaplama',
    'A|GoPro': 'gopro-hero-9-10-11-12-black-kaplama', 'A|Insta360': 'insta360-x5-kaplama', 'G|DJI': 'dji-rs-4-kaplama', 'G|Zhiyun': 'zhiyun-weebill-s-kaplama'
  };
  /* kartlarda ayni desen yan yana gelmesin: sirayla en cok tercih edilenler */
  var PAT = ['tactical-black', 'royal-gold', 'tactical-red', 'royal-black', 'line-cyan', 'tactical-grey', 'hexagonal-red', 'royal-navy', 'tactical-green', 'nexus-cyan', 'carbon', 'line-red', 'topografik-navy', 'tactical-blue', 'hexagonal-blue', 'nexus-red', 'topografik-red'];
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function isPage() { return location.pathname.replace(/\/$/, '') === '/pages/markalar'; }

  function html(B) {
    var all = [], k;
    for (k in B.BYSLUG) all.push(B.BYSLUG[k]);
    var pi = 0, out = '';
    ORDER.forEach(function (t) {
      var c = B.CATS[t]; if (!c) return;
      var list = all.filter(function (d) { return d.t === t; }); if (!list.length) return;
      var cnt = {}, first = {};
      list.forEach(function (d) { cnt[d.b] = (cnt[d.b] || 0) + 1; if (!first[d.b]) first[d.b] = d; });
      /* kendi sayfasi olan markalar (CATS sirasi): "DJI Osmo" alt sayfasi DJI markasidir */
      var cards = [], used = {};
      c.subs.forEach(function (s) {
        var bn = s[0] === 'DJI Osmo' ? 'DJI' : s[0]; if (!cnt[bn]) return;
        used[bn] = 1; cards.push({ b: bn, lb: s[0], href: '/' + s[1], n: cnt[bn] });
      });
      var rest = Object.keys(cnt).filter(function (b) { return !used[b]; }).sort(function (a, b) { return cnt[b] - cnt[a] || a.localeCompare(b, 'tr'); });
      /* sayfasi olmayan ama modeli cok olan markalar da kart olur (arama sayfasina gider) */
      rest.slice().forEach(function (b) { if (cnt[b] >= 10) { cards.push({ b: b, lb: b, href: '/search?s=' + encodeURIComponent(b), n: cnt[b] }); rest.splice(rest.indexOf(b), 1); } });
      out += '<div class="bg-mk-sec"><div class="bg-mk-sh"><h2>' + esc(NAMES[t]) + '</h2><a href="/' + esc(c.root) + '">Tüm ' + esc(NAMES[t].toLocaleLowerCase('tr')) + ' modelleri (' + list.length + ') →</a></div><div class="bg-mk-g">' +
        cards.map(function (x) {
          var d = B.BYSLUG[SHOW[t + '|' + x.b]] || first[x.b], ds = PAT[pi++ % PAT.length], src = '', fb = '';
          try { if (B.out && B.out(ds)) ds = B.cover(d); src = B.timg(d, ds); fb = B.img(d, ds); } catch (e) {}
          return '<a class="bg-mk-c" href="' + esc(x.href) + '" aria-label="' + esc(x.lb + (x.lb === x.b ? ' ' + NAMES[t] : '') + ' kaplama, ' + x.n + ' model') + '">' +
            '<span class="im">' + (src ? '<img loading="lazy" decoding="async" width="400" height="400" alt="' + esc(d.b + ' ' + d.m + ' kaplama') + '" src="' + esc(src) + '" onerror="this.onerror=null;this.src=\'' + esc(fb) + '\'">' : '') + '</span>' +
            '<span class="tx"><b>' + esc(x.lb) + '</b><small>' + x.n + ' model</small></span></a>';
        }).join('') + '</div>' +
        (rest.length ? '<div class="bg-mk-o"><span class="l">Diğer markalar:</span>' + rest.map(function (b) { return '<a href="/search?s=' + encodeURIComponent(b) + '">' + esc(b) + ' <i>' + cnt[b] + '</i></a>'; }).join('') + '</div>' : '') +
        '</div>';
    });
    return '<h1>Markalar</h1><p class="bg-mk-lead">Kaplama ürettiğimiz markalar ve model sayıları. Markanı seç, modelini bul, 39 deseni cihazının üstünde gör.</p>' + out +
      '<p class="bg-mk-end">Markan ya da modelin listede yok mu? <a href="' + WA + '" target="_blank" rel="noopener">WhatsApp\'tan yaz</a>, üretebiliyorsak hemen söyleyelim.</p>';
  }
  function lca(a) { var n = a[0]; while (n && !a.every(function (x) { return n.contains(x); })) n = n.parentElement; return n; }
  function run() {
    var sec = document.querySelector('.bg-mk');
    if (!isPage()) {
      if (sec) sec.remove();
      [].forEach.call(document.querySelectorAll('.bg-mk-ph'), function (e) { e.classList.remove('bg-mk-ph'); });
      return;
    }
    if (sec && sec.isConnected) return;
    var B = window.__BG; if (!B || !B.BYSLUG || !B.CATS || !B.timg) return;
    /* ikas yer tutuculari: linki "#" olan, tema varsayilan gorselli kutular (ust menu, alt bilgi ve cekmece disinda) */
    var ph = [].filter.call(document.querySelectorAll('#app a[href="#"]'), function (a) {
      return a.querySelector('img[src*="/theme-images/"]') && !a.closest('header,footer,nav,.overlay,[class*="overlay"],.bg-mk');
    });
    if (!ph.length) return;
    var row = ph.length > 1 ? lca(ph) : ph[0].parentElement;
    if (!row || !row.parentElement || row.id === 'app' || row.querySelector('header,footer,.bg-ft')) return;
    row.classList.add('bg-mk-ph');
    sec = document.createElement('section'); sec.className = 'bg-mk'; sec.setAttribute('aria-label', 'Markalar');
    sec.innerHTML = html(B);
    row.parentElement.insertBefore(sec, row);
  }
  var tm = 0;
  function sch() { if (tm) return; tm = setTimeout(function () { tm = 0; try { run(); } catch (e) {} }, 120); }
  sch();
  new MutationObserver(sch).observe(document.documentElement, { childList: true, subtree: true });
})();

/* ===== 39_giris.js ===== */
/* v58: "Google ile giriş yap" (ve diger sosyal girisler). ikas'in /api/sf/ms/<saglayici>/login/authenticate ucu, ayar eksikken
   hata sayfasina KALICI yonlendirme donuyor ve tarayici bunu onbellege aliyor: ayar duzeltildikten sonra da o tarayici agdan
   sormadan eski hatayi goruyor, dugmeye basinca hicbir sey olmuyordu (19.11.2026'da olculdu: onbellekten 2 ms'de
   SETTINGS_NOT_FOUND, agdan sorulunca Google adresi). Tema bu istegi her zaman agdan ister. */
(function () {
  if (window.__bgSL) return; window.__bgSL = 1;
  var f = window.fetch; if (typeof f !== 'function') return;
  var RE = /\/api\/sf\/ms\/[^\/?#]+\/login\/authenticate/;
  window.fetch = function (u, o) {
    try {
      var s = typeof u === 'string' ? u : (u && u.url) || '';
      if (RE.test(s) && !(o && o.cache)) { var n = {}, k; for (k in (o || {})) n[k] = o[k]; n.cache = 'no-store'; return f.call(this, u, n); }
    } catch (e) {}
    return f.apply(this, arguments);
  };
})();

/* ===== 40_yilsonu_popup.js ===== */
/* v64: yil sonu kampanyasi giris ekrani (1-15 Aralik 2026).
   Yatay kart: solda teklif (canli metin), sagda farkli desenlerde bes cihaz; drone kartin ust kenarindan tasar.
   900 px altinda ustte cihazlar, altta metin. Oturum basina bir kez; odeme/hesap/sepet sayfalarinda gosterilmez.
   Onizleme: adrese ?yilsonu eklenince tarih ve oturum kosulu aranmaz. */
(function () {
  var force = /[?&#](yilsonu|songun)\b/.test(location.search + location.hash);
  if ((!window.BG_YS && !force) || window.__bgYsPop) return; window.__bgYsPop = 1;
  if (/^\/(checkout|account|cart)/.test(location.pathname)) return;
  if (window.innerHeight < 440) return; /* cok basik ekran (yatay telefon): kart sigmaz, sonraki sayfada denenir */
  /* v81: son gun modu (15 Aralik TR): baslik "Bugün son gün", canli geri sayim; bugun herkes bir kez daha gorur */
  var END = Date.UTC(2026, 11, 27, 20, 59, 59);
  function trDay(t) { return Math.floor((t + 3 * 36e5) / 864e5); }
  var SG = (Date.now() <= END && trDay(Date.now()) === trDay(END)) || /[?&#]songun\b/.test(location.search + location.hash);
  function hms() { var r = Math.max(0, END - Date.now()), h = Math.floor(r / 36e5), m = Math.floor(r % 36e5 / 6e4), sc = Math.floor(r % 6e4 / 1e3); return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m + ':' + (sc < 10 ? '0' : '') + sc; }
  var KEY = SG ? 'bg_ys_pop2_sg' : 'bg_ys_pop2';
  if (!force) { try { if (sessionStorage.getItem(KEY)) return; } catch (e) {} }
  var B = 'https://cdn.jsdelivr.net/gh/BedirhanAkyz/betaguard-onizleme@be80079143a83e31b983e978b49a9b548c00f653/img/site/yilsonu-';
  var EZ = 'cubic-bezier(.2,.8,.2,1)';
  var css =
    '.bgys{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;background:rgba(5,5,6,.84);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);opacity:0;transition:opacity .35s ease;font-size:min(max(11.5px,1vw),2.1vh,17px);touch-action:none;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent}' +
    '.bgys.on{opacity:1}' +
    '.bgys *{box-sizing:border-box;font-size:inherit}' +
    '.bgys-c{position:relative;width:72em;height:36em;border-radius:1.75em;background:radial-gradient(34em 24em at 71% 60%,rgba(201,164,92,.54),rgba(201,164,92,.17) 55%,rgba(201,164,92,0) 100%),#121214;box-shadow:0 0 0 1px rgba(201,164,92,.4),0 2.5em 6em rgba(0,0,0,.7);transform:translateY(1.2em) scale(.97);transition:transform .55s ' + EZ + ';outline:0}' +
    '.bgys.on .bgys-c{transform:none}' +
    '.bgys-t{position:absolute;left:4em;top:0;bottom:0;width:26.5em;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;color:#F2F0EB;font-family:Manrope,system-ui,sans-serif;text-align:left}' +
    '.bgys-l{font-weight:600;font-size:1.25em;line-height:1.2;color:#E2C285}' +
    '.bgys-n{font:italic 900 10.6em/.92 Archivo,Manrope,sans-serif;color:#E2C285;letter-spacing:-.015em;margin:.03em 0 0 -.035em;white-space:nowrap}' +
    '.bgys-s{font-weight:700;font-size:2em;line-height:1.2;margin-top:.12em}' +
    '.bgys-p{margin-top:1.05em;padding:.52em 1em .5em;border:1.5px solid #C9A45C;border-radius:999px;font:italic 900 1.45em/1 Archivo,Manrope,sans-serif;color:#E2C285;white-space:nowrap}' +
    '.bgys-b{display:inline-flex;align-items:center;justify-content:center;margin:2.05em 0 0;padding:1.05em 1.9em;border:0;border-radius:999px;background:#E2C285;color:#141210;font:700 1.0625em/1 Manrope,system-ui,sans-serif;letter-spacing:0;white-space:nowrap;cursor:pointer;box-shadow:none;transition:background-color .16s ease,transform .16s ease}' +
    '.bgys-b:hover{background:#EDD29C}.bgys-b:active{transform:scale(.97)}' +
    /* tema genelindeki :focus-visible kurali (altin cerceve + 6px kose) kartta ve yuvarlak dugmelerde bozmasin */
    'html .bgys .bgys-c:focus,html .bgys .bgys-c:focus-visible{outline:0!important;border-radius:1.75em}' +
    'html .bgys .bgys-b:focus-visible{outline:2px solid #F2F0EB!important;outline-offset:3px!important;border-radius:999px}' +
    'html .bgys .bgys-x:focus-visible{outline:2px solid #F2F0EB!important;outline-offset:3px!important;border-radius:50%}' +
    '.bgys-d{margin-top:1.05em;font-size:.95em;line-height:1.4;color:#A3A09A}' +
    '.bgys-cd{display:block;margin-bottom:.2em;color:#F2F0EB;font-weight:600}.bgys-cd b{color:#E2C285;font-weight:800;font-variant-numeric:tabular-nums;letter-spacing:.02em}' +
    '.bgys-sg{display:inline-flex;align-items:center;gap:.45em}.bgys-sg i{width:.55em;height:.55em;border-radius:50%;background:#E5484D;box-shadow:0 0 0 0 rgba(229,72,77,.6);animation:bgysPulse 1.4s ease-out infinite}' +
    '@keyframes bgysPulse{to{box-shadow:0 0 0 .7em rgba(229,72,77,0)}}' +
    '.bgys-st{position:absolute;left:29.69em;top:4.53em;width:42.31em;aspect-ratio:677/498.5;pointer-events:none}' +
    '.bgys-st img{position:absolute;display:block;max-width:none;border:0;-webkit-user-select:none;user-select:none}' +
    '.bgys-g{left:0;top:0;width:100%;height:100%}' +
    '.bgys-dr{left:17.95%;top:-31.19%;width:53.18%;height:auto;will-change:transform}' +
    '.bgys-x{position:absolute;top:.9em;right:.9em;width:2.5em;height:2.5em;margin:0;padding:0;border:1px solid rgba(242,240,235,.2);border-radius:50%;background:rgba(18,18,20,.72);color:#F2F0EB;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background-color .16s ease,border-color .16s ease}' +
    '.bgys-x:hover{background:#26252A;border-color:rgba(242,240,235,.45)}' +
    '.bgys-x svg{width:1em;height:1em;display:block}' +
    '@keyframes bgysUp{from{opacity:0;transform:translateY(.9em)}to{opacity:1;transform:none}}' +
    '@keyframes bgysRise{from{opacity:0;transform:translateY(5%)}to{opacity:1;transform:none}}' +
    '@keyframes bgysFly{from{opacity:0;transform:translate(48%,-56%) rotate(16deg) scale(.8)}to{opacity:1;transform:none}}' +
    '@keyframes bgysHov{from{transform:translateY(0) rotate(0deg)}to{transform:translateY(-3.2%) rotate(1.1deg)}}' +
    '.bgys.on .bgys-t>*{animation:bgysUp .55s ' + EZ + ' both}' +
    '.bgys.on .bgys-t>*:nth-child(1){animation-delay:.12s}.bgys.on .bgys-t>*:nth-child(2){animation-delay:.18s}.bgys.on .bgys-t>*:nth-child(3){animation-delay:.24s}.bgys.on .bgys-t>*:nth-child(4){animation-delay:.3s}.bgys.on .bgys-t>*:nth-child(5){animation-delay:.36s}.bgys.on .bgys-t>*:nth-child(6){animation-delay:.42s}' +
    '.bgys.on .bgys-g{animation:bgysRise .7s ' + EZ + ' .1s both}' +
    '.bgys.on .bgys-dr{animation:bgysFly .95s ' + EZ + ' .3s both,bgysHov 3.4s ease-in-out 1.25s infinite alternate}' +
    '@media (max-width:899px){' +
      '.bgys{font-size:min(4.3vw,2.1vh,20px);font-size:min(4.3vw,2.1dvh,20px)}' +
      '.bgys-c{width:21.5em;height:auto;display:flex;flex-direction:column;background:radial-gradient(17em 13em at 50% 9.5em,rgba(201,164,92,.54),rgba(201,164,92,.16) 55%,rgba(201,164,92,0) 100%),#121214}' +
      '.bgys-st{position:relative;left:auto;top:auto;order:-1;width:19.5em;margin:3em auto 0}' +
      '.bgys-t{position:static;width:auto;padding:.9em 1.5em 1.5em;align-items:center;text-align:center}' +
      '.bgys-l{font-size:1em}.bgys-n{font-size:6.3em;margin-left:0}.bgys-s{font-size:1.45em}' +
      '.bgys-p{font-size:1.15em;margin-top:.85em}' +
      '.bgys-b{align-self:stretch;margin-top:1.2em;font-size:1.05em}.bgys-d{margin-top:.85em;font-size:.84em}.bgys-d span{display:block}' +
      '.bgys-x{top:-1.05em;right:-.45em;background:#18181A}' +
    '}' +
    '@media (prefers-reduced-motion:reduce){.bgys,.bgys *{animation:none!important;transition:none!important}}';
  var root, last;
  function close() {
    if (!root) return;
    var el = root; root = null;
    el.classList.remove('on'); setTimeout(function () { el.remove(); }, 380);
    document.removeEventListener('keydown', onKey, true);
    if (last && last.focus) { try { last.focus({ preventScroll: true }); } catch (e) {} }
  }
  function onKey(e) {
    if (!root) return;
    if (e.key === 'Escape') { e.stopPropagation(); close(); return; }
    if (e.key === 'Tab') {
      var f = root.querySelectorAll('button'), a = document.activeElement, i = Array.prototype.indexOf.call(f, a);
      e.preventDefault();
      f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus();
    }
  }
  function show() {
    if (document.querySelector('.bgys')) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var el = document.createElement('div'); el.className = 'bgys';
    el.innerHTML =
      '<div class="bgys-c" role="dialog" aria-modal="true" tabindex="-1" aria-label="' + (SG ? 'Bugün son gün. ' : '') + 'Yıl sonu indirimi uzatıldı: tüm kaplamalarda yüzde 20">' +
        '<div class="bgys-t">' +
          (SG ? '<div class="bgys-l bgys-sg"><i></i>' + (END - Date.now() <= 108e5 ? 'Son saatler' : 'Son 24 saat') + '</div>' : '<div class="bgys-l">Yoğun istek üzerine uzatıldı</div>') +
          '<div class="bgys-n">%20</div>' +
          '<div class="bgys-s">tüm kaplamalarda</div>' +
          '<div class="bgys-p">20–27 Aralık</div>' +
          '<button type="button" class="bgys-b">Alışverişe başla</button>' +
          (SG ? '<div class="bgys-d"><span class="bgys-cd">Bitmesine <b>' + hms() + '</b> kaldı</span><span>Bu gece 23:59\'da bitiyor. İndirim sepette otomatik uygulanır.</span></div>' : '<div class="bgys-d">27 Aralık Pazar gecesi bitiyor. <span>İndirim sepette otomatik uygulanır.</span></div>') +
        '</div>' +
        '<div class="bgys-st">' +
          '<img class="bgys-g" alt="Farklı desenlerde kaplanmış kamera, lens, gimbal ve aksiyon kameraları" src="' + B + 'sahne.webp" srcset="' + B + 'sahne-m.webp 800w, ' + B + 'sahne.webp 1354w" sizes="(max-width:899px) 84vw, 44vw">' +
          '<img class="bgys-dr" alt="" src="' + B + 'drone.webp" srcset="' + B + 'drone-m.webp 460w, ' + B + 'drone.webp 720w" sizes="(max-width:899px) 45vw, 24vw">' +
        '</div>' +
        '<button type="button" class="bgys-x" aria-label="Kapat"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg></button>' +
      '</div>';
    el.addEventListener('click', function (e) {
      if (e.target === el || (e.target.closest && e.target.closest('.bgys-x,.bgys-b'))) close();
    });
    var imgs = el.querySelectorAll('img'), left = imgs.length, done = false;
    function go() {
      if (done) return; done = true;
      if (!force) { try { sessionStorage.setItem(KEY, '1'); } catch (e) {} }
      root = el; last = document.activeElement;
      if (SG) { var cdb = el.querySelector('.bgys-cd b'); var iv = setInterval(function () { if (!document.body.contains(el)) { clearInterval(iv); return; } if (cdb) cdb.textContent = hms(); }, 1000); }
      document.body.appendChild(el);
      document.addEventListener('keydown', onKey, true);
      requestAnimationFrame(function () { requestAnimationFrame(function () {
        el.classList.add('on');
        try { el.firstChild.focus({ preventScroll: true }); } catch (e) {}
      }); });
    }
    function one() { if (--left <= 0) go(); }
    Array.prototype.forEach.call(imgs, function (im) {
      if (im.complete && im.naturalWidth) one();
      else { im.addEventListener('load', one); im.addEventListener('error', function () { im.style.display = 'none'; one(); }); }
    });
    setTimeout(go, 6000);
  }
  function start() { setTimeout(show, force ? 300 : 1400); }
  if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
})();

/* ===== 41_yilsonu_fiyat.js ===== */
/* v66: yil sonu kampanyasi boyunca (BG_YS) fiyatlar her yerde indirimli gorunsun: eski fiyat ustu cizili, yanina %25 indirimli fiyat.
   Sepet cekmecesi ve odeme haric (orada ikas zaten indirimli tutari gosteriyor). Onizleme: adrese ?ysfiyat ekle.
   React'in yonettigi metne dokunmamak icin metin degismez; yeni fiyat data-ysn ozelligi + ::after ile cizilir. */
(function () {
  var force = /[?&]ysfiyat\b/.test(location.search);
  if ((!window.BG_YS && !force) || window.__bgYsF) return; window.__bgYsF = 1;
  var RATE = 0.80;
  window.__bgYsP = function (n) { return Math.round(n * RATE); };
  function num(t) {
    t = String(t).trim(); var m;
    if ((m = /^([\d.]+)(?:,(\d\d))?\s?₺$/.exec(t))) return parseFloat(m[1].replace(/\./g, '') + (m[2] ? '.' + m[2] : ''));
    if ((m = /^₺\s?([\d,]+)(?:\.(\d\d))?$/.exec(t))) return parseFloat(m[1].replace(/,/g, '') + (m[2] ? '.' + m[2] : ''));
    return NaN;
  }
  /* v73: 'Kargo Ucreti' urunu (200 TL) kampanya disi; ikas'ta da haric tutuldu */
  function haric(n) { return n === 200; }
  function fmt(n) { return Math.round(n).toLocaleString('tr-TR') + ' ₺'; }
  var css = 'html [data-ysn][data-ysn]{text-decoration:line-through!important;text-decoration-thickness:1.5px!important;text-decoration-color:rgba(163,160,154,.9)!important;color:#8E8A83!important;-webkit-text-fill-color:#8E8A83!important;white-space:nowrap}' +
    'html [data-ysn][data-ysn]::after{content:attr(data-ysn);display:inline-block;margin-left:.42em;text-decoration:none!important;color:#E2C285!important;-webkit-text-fill-color:#E2C285!important;font-weight:800}' +
    'html [data-bg-pprice][data-ysn][data-ysn]{font-size:19px!important;font-weight:700!important}' +
    'html [data-bg-pprice][data-ysn][data-ysn]::after{font:800 30px Archivo,sans-serif;margin-left:12px;vertical-align:-4px}' +
    'html:not(.bg-hasprice) [data-bg-pprice][data-ysn]::after,html.bg-nomodel [data-bg-pprice][data-ysn]::after{display:none!important}' +
    '.ys-o{text-decoration:line-through;text-decoration-thickness:1.5px;color:#8E8A83;font-weight:600;margin-right:.4em}.ys-n{color:#E2C285;font-weight:800}.ys-r{display:block;margin-top:2px;font-size:.88em;font-weight:500;opacity:.75}';
  var st = document.createElement('style'); st.id = 'bg-ysf-css'; st.textContent = css; (document.head || document.documentElement).appendChild(st);
  var PR = /^(₺\s?[\d.,]+|[\d.,]+\s?₺)$/;
  function cartOverlay(e) {
    var o = e.closest('.overlay'); if (!o) return false;
    return !!o.querySelector('a[href*="/cart"],a[href*="checkout"]') || /Ara Toplam|Ödemeye Geç|Sepetim/i.test(o.textContent || '');
  }
  function skip(e) {
    return !!e.closest('.bgx,[data-bgx2k],.bgk-sum,.pcz,.pcz-price,[data-bg-zero],.bg26-cart,.bga,.bgys') || cartOverlay(e);
  }
  function leaf(e) {
    if (e.closest('.ys-o,.ys-n,.ys-r,.bg-kis-ys')) return;   /* v69: kendi yazdigimiz fiyatlara tekrar dokunma */
    var tx = (e.textContent || '').trim();
    if (!PR.test(tx)) { if (e.hasAttribute('data-ysn')) { e.removeAttribute('data-ysn'); e.removeAttribute('data-yso'); } return; }
    if (e.getAttribute('data-yso') === tx) return;
    var n = num(tx); if (!(n > 0) || haric(n) || skip(e)) { e.removeAttribute('data-ysn'); return; }
    e.setAttribute('data-yso', tx); e.setAttribute('data-ysn', fmt(n * RATE));
  }
  /* temanin kendi urettigi "fiyat + <small>" kaliplari: ilk metin dugumunu sar (React disi icerik) */
  function mixed(e) {
    var t = e.firstChild; if (!t || t.nodeType !== 3) return;
    var full = t.nodeValue.trim(), m = /^(₺\s?[\d.,]+|[\d.,]+\s?₺)(\s*·.*)?$/.exec(full); if (!m) return;   /* v72: "2.000 ₺ · 39 desen" de */
    var tx = m[1], rest = m[2] || '';
    var n = num(tx); if (!(n > 0) || haric(n) || skip(e)) return;
    var w = document.createElement('span'); w.className = 'bg-kis-ys'; w.innerHTML = '<span class="ys-o">' + tx + '</span><span class="ys-n">' + fmt(n * RATE) + '</span>' + (rest ? '' : ' ');
    e.replaceChild(w, t);
    if (rest) { var r2 = document.createElement('span'); r2.className = 'ys-r'; r2.textContent = rest.replace(/^\s*·\s*/, ''); e.insertBefore(r2, w.nextSibling); }
  }
  var busy = 0;
  function scan() {
    busy = 0;
    if (/^\/(checkout|cart|account)/.test(location.pathname)) return;
    var all = document.body.querySelectorAll('div,span,p,b,strong,em,small');
    for (var i = 0; i < all.length; i++) {
      var e = all[i];
      var mc = e.firstChild && e.firstChild.nodeType === 3 && /(^|\s)(pr|bg[\w-]*)(\s|$)/.test(e.className || '') && e.closest('[class*="bg"]');
      if (!e.children.length && mc && /·/.test(e.textContent)) mixed(e);
      else if (!e.children.length) leaf(e);
      else if (e.firstChild && e.firstChild.nodeType === 3 && /(^|\s)(pr|bg[\w-]*)(\s|$)/.test(e.className || '') && e.closest('[class*="bg"]')) mixed(e);
    }
  }
  function q() { if (!busy) { busy = 1; (window.requestAnimationFrame || setTimeout)(function () { setTimeout(scan, 60); }); } }
  function start() {
    scan();
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) { var t = ms[i].target; if (t && t.nodeType === 1 && t.id === 'bg-ysf-css') continue; q(); return; }
    }).observe(document.body, { subtree: true, childList: true, characterData: true });
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();

/* ===== 42_kis.js ===== */
/* v67: kis modu (1 Aralik - 7 Ocak): Noel sapkali logo + hafif bulanik kar yagisi. Onizleme: ?kis */
(function () {
  var t = Date.now(), force = /[?&]kis\b/.test(location.search);
  if (!(force || (t >= 1796072400000 && t < 1799355600000)) || window.__bgKis) return; window.__bgKis = 1;   /* 01.12.2026 - 08.01.2027 TR */
  var SRC = 'https://cdn.jsdelivr.net/gh/BedirhanAkyz/betaguard-onizleme@be80079143a83e31b983e978b49a9b548c00f653/img/site/kis-logo.webp';
  var css = 'img[data-bg-kislogo]{height:82px!important;width:auto!important;max-width:none!important;object-fit:contain!important;margin:-16px 0 -12px -6px!important}' +
    '@media (max-width:760px){img[data-bg-kislogo]{height:52px!important;margin:-9px 0 -7px -4px!important}}' +
    '#bg-kar{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1;opacity:.6}html.bg-kar body{background-color:transparent!important}' +
    /* v77: #app'e z-index:1 vermek ikas'in arama/sepet/menu panellerini #app icine hapsediyordu; urun galerisi, desen paneli,
       isiklar ve WhatsApp butonu (body'de, #app disinda) panellerin USTUNE cikiyordu (mobilde sepet/arama arkada kaliyordu).
       Kar artik z-index:-1 ile sayfanin arkasinda; body zemini seffaf, koyu zemin html'de. */
    '@media (prefers-reduced-motion:reduce){#bg-kar{display:none}}';
  var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);

  /* logo: sayfanin ustundeki ikas logosu (df5961f1) */
  function logo() {
    var L = document.querySelectorAll('#app img[src*="df5961f1"],#app img[srcset*="df5961f1"]');
    for (var i = 0; i < L.length; i++) {
      var im = L[i]; if (im.hasAttribute('data-bg-kislogo') || im.hasAttribute('data-bg-flogo')) continue;
      var r = im.getBoundingClientRect(); if (r.top > 160 || r.width < 40) continue;
      im.removeAttribute('srcset'); im.removeAttribute('sizes'); im.src = SRC; im.alt = 'Betaguard'; im.setAttribute('data-bg-kislogo', '1');
    }
  }
  /* kar: az sayida, bulanik, yavas; sekme gizliyken durur */
  function kar() {
    if (/^\/(checkout|cart)/.test(location.pathname) || document.getElementById('bg-kar')) return;
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var c = document.createElement('canvas'); c.id = 'bg-kar'; c.setAttribute('aria-hidden', 'true'); document.body.insertBefore(c, document.body.firstChild); document.documentElement.classList.add('bg-kar');   /* v67c: kar modullerin arkasinda */
    var x = c.getContext('2d'), W, H, dpr = Math.min(2, window.devicePixelRatio || 1), F = [], last = 0;
    function size() { W = innerWidth; H = innerHeight; c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); addEventListener('resize', size);
    var n = W < 700 ? 26 : 48;
    var spr = {};
    function sprite(r) {   /* yumusak kenarli kar tanesi (bulanik) */
      var k = Math.round(r * 2) / 2; if (spr[k]) return spr[k];
      var s = document.createElement('canvas'), z = Math.ceil(k * 6); s.width = s.height = z * 2; var g = s.getContext('2d');
      var gr = g.createRadialGradient(z, z, 0, z, z, z); gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(.35, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(0, 0, z * 2, z * 2); return (spr[k] = s);
    }
    for (var i = 0; i < n; i++) F.push(mk(true));
    function mk(any) { var r = Math.random(); r = r < .7 ? 1 + Math.random() * 1.2 : 2.2 + Math.random() * 2.2; return { x: Math.random() * W, y: any ? Math.random() * H : -20, r: r, v: .25 + r * .18 + Math.random() * .2, a: .35 + Math.random() * .5, w: Math.random() * 6.28, ws: .004 + Math.random() * .008 }; }
    function fr(ts) {
      if (document.hidden) { last = 0; requestAnimationFrame(fr); return; }
      var dt = last ? Math.min(3, (ts - last) / 16.7) : 1; last = ts;
      x.clearRect(0, 0, W, H);
      for (var i = 0; i < F.length; i++) {
        var f = F[i]; f.w += f.ws * dt; f.y += f.v * dt; f.x += Math.sin(f.w) * .35 * dt;
        if (f.y > H + 20 || f.x < -30 || f.x > W + 30) { F[i] = mk(false); continue; }
        var s = sprite(f.r), z = s.width / 2; x.globalAlpha = f.a; x.drawImage(s, f.x - z, f.y - z);
      }
      x.globalAlpha = 1; requestAnimationFrame(fr);
    }
    requestAnimationFrame(fr);
  }

  /* v68: kis detaylari - duyuru serdinde altin parilti + kar tanesi, ana modullerin ust kenarinda yumusak kar birikintisi, altin butonlarda parilti */
  var css2 = '.bg-kis-ann{background:linear-gradient(90deg,#C9A45C 0%,#F2E3BE 22%,#C9A45C 44%,#C9A45C 100%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:bgKisSh 6s linear infinite}' +
    '.bg-kis-sf{display:inline-block;width:11px;height:11px;margin:0 9px;vertical-align:-1px;opacity:.85;background:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23E2C285%27 stroke-width=%271.8%27 stroke-linecap=%27round%27%3E%3Cpath d=%27M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 2 3-2M9 20l3-2 3 2M4 10.5l3.5-.2-1.4-3.3M20 13.5l-3.5.2 1.4 3.3M4 13.5l3.5.2-1.4 3.3M20 10.5l-3.5-.2 1.4-3.3%27/%3E%3C/svg%3E") center/contain no-repeat}' +
    '@keyframes bgKisSh{0%{background-position:120% 0}100%{background-position:-100% 0}}' +
    '.bg-kis-cap{position:absolute;z-index:2;pointer-events:none;filter:drop-shadow(0 3px 4px rgba(0,0,0,.45))}' +
    '.bgs-pill.g,[data-bg-pcart],.bgx-btn.g,.bgys-b{background-image:linear-gradient(105deg,transparent 40%,rgba(255,255,255,.38) 50%,transparent 60%)!important;background-size:260% 100%!important;background-repeat:no-repeat!important;animation:bgKisGl 5.5s ease-in-out infinite}' +
    '@keyframes bgKisGl{0%,62%{background-position:130% 0}100%{background-position:-30% 0}}' +
    '@media (prefers-reduced-motion:reduce){.bg-kis-ann,.bgs-pill.g,[data-bg-pcart],.bgx-btn.g{animation:none!important}}';
  var st2 = document.createElement('style'); st2.textContent = css2; (document.head || document.documentElement).appendChild(st2);
  function ann() {
    var L = document.querySelectorAll('#app .rich-text');
    for (var i = 0; i < L.length; i++) {
      var e = L[i]; if (e.hasAttribute('data-bg-kisann') || e.children.length) continue;
      if (!/^Yıl sonu/.test((e.textContent || '').trim())) continue;
      var r = e.getBoundingClientRect(); if (r.top + scrollY > 60) continue;
      e.setAttribute('data-bg-kisann', '1');
      var t = e.textContent.trim(); e.textContent = '';
      var a = document.createElement('i'); a.className = 'bg-kis-sf'; var b = a.cloneNode(); var m = document.createElement('span'); m.className = 'bg-kis-ann'; m.textContent = t;
      e.appendChild(a); e.appendChild(m); e.appendChild(b);
    }
  }
  function capSvg(w, h, seed) {
    var r = seed, rnd = function () { r = (r * 9301 + 49297) % 233280; return r / 233280; };
    var n = Math.max(6, Math.round(w / 26)), pts = [], base = h - 2;
    for (var i = 0; i <= n; i++) { var u = i / n, tp = Math.sin(Math.PI * u), y = base - (h * .45 + rnd() * h * .5) * Math.pow(tp, .45); pts.push([u * w, y]); }
    var d = 'M0 ' + base;
    for (i = 1; i < pts.length; i++) { var p0 = pts[i - 1], p1 = pts[i], mx = (p0[0] + p1[0]) / 2; d += ' Q' + p0[0].toFixed(1) + ' ' + p0[1].toFixed(1) + ' ' + mx.toFixed(1) + ' ' + ((p0[1] + p1[1]) / 2).toFixed(1); }
    d += ' L' + w + ' ' + base + ' Q' + w * .5 + ' ' + (h + 3) + ' 0 ' + base + 'Z';
    return 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + (h + 4) + '" viewBox="0 0 ' + w + ' ' + (h + 4) + '"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#eef1f6"/><stop offset="1" stop-color="#cfd6e2"/></linearGradient></defs><path d="' + d + '" fill="url(#g)"/></svg>');
  }
  var CAPS = [], capEls = {};   /* v71: kart ustu birikintiler kaldirildi; yerine ekran altinda kaydirdikca biriken kar */
  function caps() {
    if (/^\/(checkout|cart)/.test(location.pathname)) return;
    CAPS.forEach(function (c) {
      var el = document.querySelector(c[0]), k = c[3], cap = capEls[k];
      if (!el || !el.offsetParent) { if (cap) cap.style.display = 'none'; return; }
      var r = el.getBoundingClientRect(); if (r.width < 200) return;
      var mob = innerWidth < 700, w = Math.round(c[1] === 'w' ? r.width : r.width * (mob ? Math.min(.6, c[2] * 1.7) : c[2])), h = mob ? 16 : 24;
      if (!cap) { cap = capEls[k] = document.createElement('div'); cap.className = 'bg-kis-cap'; cap.setAttribute('aria-hidden', 'true'); document.body.appendChild(cap); }
      if (cap.__w !== w) { cap.__w = w; cap.style.width = w + 'px'; cap.style.height = (h + 4) + 'px'; cap.style.background = 'url("' + capSvg(w, h, 7 + k * 13) + '") 0 0/100% 100% no-repeat'; }
      var x = c[1] === 'l' ? r.left + 30 : c[1] === 'r' ? r.right - 30 - w : r.left;
      cap.style.display = ''; cap.style.left = Math.round(x + scrollX) + 'px'; cap.style.top = Math.round(r.top + scrollY - h + 3) + 'px';
    });
  }
  var ct = 0; function capsSoon() { if (ct) return; ct = setTimeout(function () { ct = 0; caps(); }, 120); }
  addEventListener('resize', capsSoon); addEventListener('load', capsSoon);
  try { new ResizeObserver(capsSoon).observe(document.documentElement); } catch (e) {}
  setInterval(function () { caps(); garland(); }, 1500);
  var et = 0; function exSoon() { if (et) return; et = setTimeout(function () { et = 0; tags(); cd(); spark(); garland(); innerSnow(); }, 200); }
  addEventListener('resize', function () { if (gar) gar.__w = 0; garland(); });

  /* v69: menu altinda isik zinciri, kategori kartlarinda %25 etiketi, urun sayfasinda geri sayim, vitrinde altin isiltilar */
  var END = Date.UTC(2026, 11, 27, 20, 59, 59);   /* 27 Aralik 23:59:59 TR */
  var css3 = '.bg-kis-gar{position:absolute;z-index:3;pointer-events:none;height:30px}' +
    '.bg-kis-gar i{position:absolute;width:7px;height:10px;margin:-1px 0 0 -3.5px;border-radius:50% 50% 45% 45%;background:var(--c);box-shadow:0 0 6px 1px var(--c),0 0 14px 3px var(--g);animation:bgKisTw var(--d) ease-in-out infinite alternate;animation-delay:var(--t)}' +
    '.bg-kis-gar i::before{content:"";position:absolute;left:1.5px;top:-3px;width:4px;height:4px;border-radius:1px;background:#3a3630}' +
    '@keyframes bgKisTw{0%{opacity:.35;filter:saturate(.7)}100%{opacity:1}}' +
    '.bg-kis-tag{position:absolute;top:10px;right:10px;z-index:2;padding:4px 9px 4px 8px;border-radius:999px;background:linear-gradient(135deg,#E9CF96,#C9A45C);color:#141210;font:800 11px/1 Manrope,sans-serif;letter-spacing:.02em;box-shadow:0 4px 12px rgba(0,0,0,.35);display:inline-flex;align-items:center;gap:4px}' +
    '.bg-kis-tag svg{width:10px;height:10px;display:block}' +
    '.bg-deal .bg-kis-cd{display:block!important;margin-top:8px;padding-top:8px;border-top:1px solid rgba(201,164,92,.22);font:600 12.5px/1.4 Manrope,sans-serif!important;color:#C8C4BC!important}.bg-deal .bg-kis-cd em{display:inline!important;font-style:normal;font-weight:800;color:#E2C285;font-variant-numeric:tabular-nums}' +
    '.bg-kis-spk{position:absolute;inset:0;pointer-events:none;z-index:1;overflow:hidden;border-radius:inherit;mix-blend-mode:screen}' +
    '.bg-kis-spk i{position:absolute;width:var(--s);height:var(--s);border-radius:50%;background:radial-gradient(circle,rgba(255,226,160,.9),rgba(226,194,133,.25) 45%,rgba(226,194,133,0) 70%);animation:bgKisSp var(--d) ease-in-out infinite;animation-delay:var(--t);opacity:0}' +
    '@keyframes bgKisSp{0%,100%{opacity:0;transform:scale(.6)}50%{opacity:.85;transform:scale(1)}}' +
    '@media (prefers-reduced-motion:reduce){.bg-kis-gar i,.bg-kis-spk i{animation:none!important;opacity:.8}}' +
    '@media (max-width:760px){.bg-kis-tag{top:8px;right:8px;font-size:10px;padding:3px 7px}}';
  var st3 = document.createElement('style'); st3.textContent = css3; (document.head || document.documentElement).appendChild(st3);
  var SF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7"/></svg>';
  /* isik zinciri: menu satirinin altinda, sarkan tel uzerinde ampuller */
  var gar = null;
  function garland() {
    if (/^\/(checkout|cart)/.test(location.pathname)) return;
    var nav = null, A = document.querySelectorAll('#app a');
    for (var i = 0; i < A.length; i++) { var rb = A[i].getBoundingClientRect(); if (A[i].textContent.trim() === 'Blog' && rb.width > 0 && rb.top > 0 && rb.top < 140) { nav = A[i]; break; } }
    if (!nav) nav = document.querySelector('[data-bg-kislogo]');   /* v70: mobilde menu linkleri gizli, logonun satirini kullan */
    if (!nav) return;
    var row = nav; for (var k = 0; k < 4 && row.parentElement; k++) { row = row.parentElement; if (row.getBoundingClientRect().width > innerWidth * .5) break; }
    var r = row.getBoundingClientRect(); if (r.width < 300) return;
    var w = Math.round(r.width), top = Math.round(r.bottom + scrollY - 3);
    if (!gar) { gar = document.createElement('div'); gar.className = 'bg-kis-gar'; gar.setAttribute('aria-hidden', 'true'); document.body.appendChild(gar); }
    if (gar.__w !== w) {
      gar.__w = w; gar.style.width = w + 'px';
      var sw = innerWidth < 700 ? 3 : 5, seg = w / sw, sag = 14, path = 'M0 2', bulbs = '', cols = [['#F6D58E', 'rgba(226,194,133,.55)'], ['#FFF4DC', 'rgba(255,236,200,.5)'], ['#E9B95C', 'rgba(233,185,92,.55)']], n = 0;
      for (var j = 0; j < sw; j++) {
        var x0 = j * seg, x1 = x0 + seg; path += ' Q' + (x0 + seg / 2).toFixed(1) + ' ' + (2 + sag * 2) + ' ' + x1.toFixed(1) + ' 2';
        var per = innerWidth < 700 ? 4 : 6;
        for (var q = 1; q < per; q++) {
          var u = q / per, bx = x0 + seg * u, by = 2 + sag * 2 * 2 * u * (1 - u), c = cols[n++ % 3];
          bulbs += '<i style="left:' + bx.toFixed(1) + 'px;top:' + (by + 2).toFixed(1) + 'px;--c:' + c[0] + ';--g:' + c[1] + ';--d:' + (1.6 + (n % 5) * .45).toFixed(2) + 's;--t:' + (-(n % 7) * .37).toFixed(2) + 's"></i>';
        }
      }
      gar.innerHTML = '<svg width="' + w + '" height="30" style="position:absolute;left:0;top:0;overflow:visible"><path d="' + path + '" fill="none" stroke="#4a4438" stroke-width="1.2"/></svg>' + bulbs;
    }
    gar.style.left = Math.round(r.left + scrollX) + 'px'; gar.style.top = top + 'px';
  }
  /* kategori/arama kartlari (temanin kendi kartlari): %25 etiketi */
  function tags() {
    if (!window.BG_YS) return;
    var L = document.querySelectorAll('[class*="bg26"] .im, [class*="bg26"] .th, .bg27-c .im');
    for (var i = 0; i < L.length; i++) {
      var e = L[i]; if (e.querySelector('.bg-kis-tag') || !e.closest('a[href]') || !e.querySelector('img')) continue;
      if (e.getBoundingClientRect().width < 120) continue;
      if (getComputedStyle(e).position === 'static') e.style.position = 'relative';
      var t = document.createElement('span'); t.className = 'bg-kis-tag'; t.innerHTML = SF + '%20'; e.appendChild(t);
    }
  }
  /* urun sayfasi kampanya kutusu: geri sayim */
  function cd() {
    /* v78: sayfada iki .bg-deal var (biri gizli); yalniz ilkine yaziliyordu, geri sayim hic gorunmuyordu -> hepsine */
    var B = document.querySelectorAll('.bg-deal'); if (!B.length || !window.BG_YS) return;
    var ms = END - Date.now();
    var d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4);
    var t = 'Kampanyanın bitmesine <em>' + (d ? d + ' gün ' + h + ' saat' : h + ' saat ' + m + ' dk') + '</em> kaldı';
    for (var i = 0; i < B.length; i++) {
      var b = B[i], e = b.querySelector('.bg-kis-cd');
      if (ms <= 0) { if (e) e.remove(); continue; }
      if (!e) { e = document.createElement('span'); e.className = 'bg-kis-cd'; b.appendChild(e); }
      if (e.innerHTML !== t) e.innerHTML = t;
    }
  }
  /* vitrin: kartin kenarlarinda seyrek altin isiltilar */
  function spark() {
    var s = document.querySelector('section.bgs'); if (!s || s.querySelector('.bg-kis-spk')) return;
    var w = document.createElement('div'); w.className = 'bg-kis-spk'; w.setAttribute('aria-hidden', 'true'); var h = '';
    var P = [[4, 12], [9, 78], [16, 40], [27, 88], [46, 8], [61, 92], [74, 16], [83, 70], [93, 30], [97, 86], [55, 60], [38, 22]];
    P.forEach(function (p, i) { var sz = 6 + (i * 7) % 12; h += '<i style="left:' + p[0] + '%;top:' + p[1] + '%;--s:' + sz + 'px;--d:' + (3.2 + (i % 4) * .9).toFixed(1) + 's;--t:' + (-(i * .83) % 4).toFixed(2) + 's"></i>'; });
    w.innerHTML = h; s.appendChild(w);
  }

  /* v70: kartlarin icinde, icerigin arkasinda hafif kar (mobilde modul aralari dar oldugu icin asil kar burada gorunur) */
  var inn = [];
  function innerSnow() {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    ['section.bgs', '[data-bge5]', '#bgx-2'].forEach(function (sel) {
      var box = document.querySelector(sel); if (!box || box.querySelector(':scope > .bg-kis-in')) return;
      if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
      [].forEach.call(box.children, function (ch) {
        var cs = getComputedStyle(ch); if (cs.position === 'static') ch.style.position = 'relative'; if (cs.zIndex === 'auto') ch.style.zIndex = '1';
      });
      var c = document.createElement('canvas'); c.className = 'bg-kis-in'; c.setAttribute('aria-hidden', 'true');
      c.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;border-radius:inherit;opacity:.95';
      box.insertBefore(c, box.firstChild); inn.push({ c: c, box: box, F: [] });
    });
  }
  var spr2 = {};
  function sp2(r) { var k = Math.round(r * 2) / 2; if (spr2[k]) return spr2[k]; var s = document.createElement('canvas'), z = Math.ceil(k * 6); s.width = s.height = z * 2; var g = s.getContext('2d'), gr = g.createRadialGradient(z, z, 0, z, z, z); gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(.35, 'rgba(255,255,255,.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, z * 2, z * 2); return (spr2[k] = s); }
  var lastI = 0;
  function innFrame(ts) {
    requestAnimationFrame(innFrame);
    if (document.hidden || !inn.length) { lastI = 0; return; }
    var dt = lastI ? Math.min(3, (ts - lastI) / 16.7) : 1; lastI = ts;
    inn.forEach(function (o) {
      var c = o.c; if (!c.isConnected) return;
      var r = c.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight || r.width < 50) return;
      var dpr = Math.min(2, window.devicePixelRatio || 1), W = r.width, H = r.height;
      if (c.width !== Math.round(W * dpr) || c.height !== Math.round(H * dpr)) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); }
      var x = c.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H);
      var want = Math.round(Math.min(40, Math.max(14, W * H / 16000)));
      while (o.F.length < want) o.F.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() < .75 ? .9 + Math.random() * 1.1 : 2 + Math.random() * 1.8, v: .2 + Math.random() * .35, a: .3 + Math.random() * .45, w: Math.random() * 6.28, ws: .005 + Math.random() * .008 });
      o.F.forEach(function (f) {
        f.w += f.ws * dt; f.y += f.v * dt; f.x += Math.sin(f.w) * .3 * dt;
        if (f.y > H + 10) { f.y = -10; f.x = Math.random() * W; }
        var s2 = sp2(f.r), z = s2.width / 2; x.globalAlpha = f.a; x.drawImage(s2, f.x - z, f.y - z);
      });
      x.globalAlpha = 1;
    });
  }
  requestAnimationFrame(innFrame);

  /* v71: asagi kaydirdikca ekranin altinda biriken kar; sona yaklasinca kartopu yuvarlanip kardan adama donusur */
  var pile = null, sman = null, pw = 0;
  function pileSvg(w, h) {
    var n = Math.max(5, Math.round(w / 70)), d = 'M0 ' + h + ' L0 ' + (h * .55).toFixed(1), seed = 3, rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    var px = 0, py = h * .55;
    for (var i = 1; i <= n; i++) { var x = w * i / n, y = h * (.18 + rnd() * .38), cx = (px + x) / 2; d += ' Q' + cx.toFixed(1) + ' ' + (Math.min(py, y) - h * (.12 + rnd() * .14)).toFixed(1) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1); px = x; py = y; }
    d += ' L' + w + ' ' + h + 'Z';
    return '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none" style="display:block"><defs><linearGradient id="bgkp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#e9edf4"/><stop offset="1" stop-color="#c9d2df"/></linearGradient></defs><path d="' + d + '" fill="url(#bgkp)"/></svg>';
  }
  var SMAN = '<svg viewBox="0 0 80 120" width="100%" height="100%" style="overflow:visible;display:block">' +
    '<defs><radialGradient id="bgks" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#e6ebf2"/><stop offset="1" stop-color="#bcc6d4"/></radialGradient></defs>' +
    '<g class="b3"><circle cx="40" cy="96" r="22" fill="url(#bgks)"/></g>' +
    '<g class="b2"><circle cx="40" cy="62" r="16" fill="url(#bgks)"/><circle cx="40" cy="57" r="1.8" fill="#1b1a1d"/><circle cx="40" cy="64" r="1.8" fill="#1b1a1d"/><circle cx="40" cy="71" r="1.8" fill="#1b1a1d"/>' +
    '<path d="M25 58 L10 47 M14 50 L9 44 M14 50 L8 51" stroke="#5a3e26" stroke-width="2" stroke-linecap="round" fill="none" class="arm"/><path d="M55 58 L69 49" stroke="#5a3e26" stroke-width="2" stroke-linecap="round" fill="none"/></g>' +
    '<g class="b1"><circle cx="40" cy="36" r="12" fill="url(#bgks)"/><circle cx="36" cy="33" r="1.6" fill="#1b1a1d"/><circle cx="44" cy="33" r="1.6" fill="#1b1a1d"/><path d="M40 37 L49 39 L40 40Z" fill="#E8862A"/>' +
    '<path d="M35.5 41.5 Q40 44 44.5 41.5" stroke="#1b1a1d" stroke-width="1.3" fill="none" stroke-linecap="round"/></g>' +
    '<g class="acc"><path d="M28 47 Q40 53 52 47 L52 51 Q40 57 28 51Z" fill="#C9A45C"/><path d="M47 50 L50 63 L45 63 L44 51Z" fill="#B48E46"/>' +
    '<path d="M27 26 Q40 21 53 26 L52 29 Q40 25 28 29Z" fill="#f4f4f6"/><path d="M29 26 Q33 8 49 9 Q58 12 60 22 Q55 17 51 18 Q48 21 51 26Z" fill="#B3121F"/><circle cx="60" cy="23" r="3.6" fill="#f4f4f6"/></g></svg>';
  function pileInit() {
    if (pile || /^\/(checkout|cart|account)/.test(location.pathname)) return;
    var cs = '#bg-kis-pile{position:fixed;left:0;right:0;bottom:var(--mb,0px);height:56px;z-index:35;pointer-events:none;transform-origin:50% 100%;transform:scaleY(0);transition:transform .35s ease-out;filter:drop-shadow(0 -2px 6px rgba(0,0,0,.35))}' +
      '#bg-kis-sman{position:fixed;left:18px;bottom:calc(var(--mb,0px) + var(--ph,0px) - 10px);width:80px;height:120px;z-index:36;pointer-events:none;filter:drop-shadow(0 4px 8px rgba(0,0,0,.45))}' +
      '#bg-kis-sman .ball{position:absolute;left:0;bottom:0;width:44px;height:44px;border-radius:50%;background:radial-gradient(circle at 38% 32%,#fff,#e6ebf2 70%,#bcc6d4);will-change:transform}' +
      '#bg-kis-sman .man{position:absolute;inset:0}#bg-kis-sman .man g{transform-box:fill-box;transform-origin:50% 100%;transition:transform .45s cubic-bezier(.34,1.56,.64,1),opacity .3s}' +
      '#bg-kis-sman .arm{transform-origin:25px 58px;animation:bgKisWave 2.4s ease-in-out infinite}@keyframes bgKisWave{0%,100%{transform:rotate(0)}50%{transform:rotate(-14deg)}}' +
      '@media (max-width:760px){#bg-kis-pile{height:64px}#bg-kis-sman{left:10px;width:66px;height:99px}}' +
      '@media (prefers-reduced-motion:reduce){#bg-kis-pile{transition:none}#bg-kis-sman .arm{animation:none}}';
    var st = document.createElement('style'); st.textContent = cs; document.head.appendChild(st);
    pile = document.createElement('div'); pile.id = 'bg-kis-pile'; pile.setAttribute('aria-hidden', 'true'); document.body.appendChild(pile);
    sman = document.createElement('div'); sman.id = 'bg-kis-sman'; sman.setAttribute('aria-hidden', 'true');
    sman.innerHTML = '<div class="ball"></div><div class="man">' + SMAN + '</div>'; document.body.appendChild(sman);
    var ptQ = 0; addEventListener('scroll', function () { if (ptQ) return; ptQ = 1; requestAnimationFrame(function () { ptQ = 0; pileTick(); }); }, { passive: true }); addEventListener('resize', function () { pw = 0; pileTick(); });
    pileTick();
  }
  var smanW = 0, pw2 = 0;
  function cl(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function pileTick() {
    if (!pile) return;
    var w = innerWidth, mob = w < 760, H = mob ? 64 : 56;
    if (pw !== w) { pw = w; pile.innerHTML = pileSvg(w, H); }
    var max = document.documentElement.scrollHeight - innerHeight, p = max > 200 ? cl(scrollY / max) : 0;
    var mbar = document.documentElement.classList.contains('bg-mbar-on') && document.querySelector('.bg-mbar');
    var mb = mbar && mbar.offsetHeight ? mbar.offsetHeight : 0;
    if (pw2 !== w) { pw2 = w; smanW = sman.offsetWidth; }
    document.documentElement.style.setProperty('--mb', mb + 'px');
    var ph = cl(p / .85);                                   /* birikinti: %85'te tam boy */
    pile.style.transform = 'scaleY(' + (ph * (mob ? 1 : .8)).toFixed(3) + ')';
    document.documentElement.style.setProperty('--ph', Math.round(H * ph * (mob ? 1 : .8) * .55) + 'px');
    /* kartopu: %50-%80 arasi soldan yuvarlanip buyur, sonra kardan adam kurulur */
    var ball = sman.querySelector('.ball'), man = sman.querySelector('.man'), sw = smanW || (smanW = sman.offsetWidth) || 64;
    var q = cl((p - .5) / .3), r = .25 + .75 * q;           /* boyut */
    var x = -sw + (sw * .16 + sw) * q;                       /* soldan gelir */
    ball.style.width = ball.style.height = Math.round(sw * .69) + 'px';
    ball.style.left = Math.round((sw - sw * .69) / 2) + 'px';
    ball.style.transform = 'translateX(' + (x - (sw - sw * .69) / 2 + sw * .16).toFixed(1) + 'px) scale(' + r.toFixed(3) + ') rotate(' + Math.round(q * 540) + 'deg)';
    ball.style.transformOrigin = '50% 100%';
    var built = p >= .8;
    ball.style.opacity = q > 0 && !built ? 1 : 0;
    var g = man.querySelectorAll('svg > g');
    var st = [built, p >= .87, p >= .93, p >= .97];          /* alt, orta, bas, aksesuar */
    for (var i = 0; i < g.length; i++) { var on = st[i]; g[i].style.opacity = on ? 1 : 0; g[i].style.transform = on ? 'scale(1)' : 'scale(.2) translateY(8px)'; }
  }
  function extras() { garland(); tags(); cd(); spark(); innerSnow(); pileInit(); }
  setInterval(cd, 30000);
  function go() { logo(); kar(); ann(); caps(); extras(); }
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
  /* v75: degisiklik basina degil, kare basina en fazla bir kez (logo/ann yerlesim olcuyor; yuklemede yuzlerce kez zorunlu layout) */
  var moQ = 0;
  new MutationObserver(function () { if (moQ) return; moQ = 1; requestAnimationFrame(function () { moQ = 0; logo(); ann(); capsSoon(); exSoon(); }); }).observe(document.documentElement, { subtree: true, childList: true });
})();

/* ===== 43_mobil.js ===== */
/* v77: mobil duzeltmeler.
   1) Arama/sepet panelindeki urun kartlari hover'da ikas'in acik gri zeminine (#F2F2F2) donuyordu, beyaz yazi kayboluyordu
      (mobilde dokununca takili kalan hover). Koyu zemin + altin kenar.
   3) Cerez seridi (z-index 2) urun galerisi/desen paneli (z 5) altinda kaliyor, yari saydam zemininden desenler okunuyordu.
   2) Kisa ekranli telefonlarda sepet cekmecesinde "Setini tamamla" blogu yer kapliyor, sepetteki urun listesi ~110px'e
      sikisiyordu (adet/sil dugmeleri gorunmuyordu). Kisa ekranda tavsiye 2 urune iner, liste en az 150px kalir. */
(function () {
  if (window.__bg43) return; window.__bg43 = 1;
  var css =
    '.bg-ck{z-index:9980!important}.bg-ck>div{background:#0E0E0F!important;border:1px solid #2A2720!important}' +
    '.bgovtop [class*="group_"]:hover{background-color:#18181A!important}' +
    '.bgovtop [class*="group_"]:hover *{color:inherit}' +
    '@media (max-width:760px) and (max-height:860px){' +
      '.bg26-cart-g>a:nth-child(n+3){display:none!important}' +
      '.bg26-cart{padding-top:10px!important;padding-bottom:10px!important}' +
    '}' +
    '@media (max-width:760px){.bgovtop .bg26-cart{flex:none!important}}';
  var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);

  /* sepet listesi kapsayicisi (bg26-cart'tan hemen onceki kaydirilabilir kutu) cok kuculmesin */
  function liste() {
    var c = document.querySelector('.bg26-cart'); if (!c || window.innerWidth > 760) return;
    var p = c.previousElementSibling;
    if (p && !p.hasAttribute('data-bg-sl') && getComputedStyle(p).overflowY === 'auto') { p.setAttribute('data-bg-sl', ''); p.style.minHeight = '150px'; }
  }
  var q = 0;
  function sch() { if (q) return; q = 1; setTimeout(function () { q = 0; try { liste(); } catch (e) {} }, 250); }
  function go() { new MutationObserver(sch).observe(document.body, { childList: true, subtree: true }); sch(); }
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
})();

/* ===== 44_son_gunler.js ===== */
/* v78: yil sonu kampanyasinin son gunleri.
   1) Duyuru cubugu: "Yil sonu: ..." -> "Son N gün: ..." (15 Aralik 23:59 TR'ye kadar, her dakika guncellenir; son gun "Bugün son gün").
   2) Yilbasi hediyesi notu: urun sayfasindaki kampanya kutusunda (.bg-deal) ve sepette, 24 Aralik'a kadar.
      Gercek bilgi: siparisler 1-2 is gunu icinde kargoya veriliyor. */
(function () {
  if (window.__bg44) return; window.__bg44 = 1;
  var END = Date.UTC(2026, 11, 27, 20, 59, 59);      /* 15 Aralik 23:59:59 TR */
  var GIFT_END = Date.UTC(2026, 11, 28, 9, 0, 0);    /* 28 Aralik 12:00 TR: Yilbasina yetismesi icin son siparis */
  var css =
    '.bg44-gift{display:flex;gap:8px;align-items:flex-start;margin-top:8px;padding-top:8px;border-top:1px dashed #3A3426;font:600 12px/1.4 Manrope,sans-serif;color:#E2C285}' +
    '.bg44-gift svg{flex:none;width:16px;height:16px;margin-top:1px}' +
    '.bg44-gift span{color:#D8D4CB;font-weight:500}.bg44-gift b{color:#E2C285;font-weight:700}' +
    '.bg26-cart .bg44-gift{margin:0 0 10px;padding:0;border:0}';
  var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);
  var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18M12 8c-2-4-6-4-6-1.5S9 8 12 8zm0 0c2-4 6-4 6-1.5S15 8 12 8z"/></svg>';

  function trDay(t) { return Math.floor((t + 3 * 36e5) / 864e5); }   /* TR takvim gunu */
  function kalan() { var now = Date.now(); if (now > END) return -1; return trDay(END) - trDay(now) + 1; }

  function ann() {
    var n = kalan(); if (n < 1) return;
    var lab = n === 1 ? 'Bugün son gün' : 'Son ' + n + ' gün';
    var clk = '';
    if (n === 1) { var r = Math.max(0, END - Date.now()), h = Math.floor(r / 36e5), m = Math.floor(r % 36e5 / 6e4), sc = Math.floor(r % 6e4 / 1e3); clk = ' · ' + (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m + ':' + (sc < 10 ? '0' : '') + sc; }
    var L = document.querySelectorAll('.bg-kis-ann');
    for (var i = 0; i < L.length; i++) {
      var e = L[i]; if (e.children.length) continue;
      var o = e.getAttribute('data-bg44');
      if (!o) {
        var t = (e.textContent || '').trim(); if (!/^Yıl sonu:/.test(t)) continue;
        if (e.getBoundingClientRect().top + scrollY > 60) continue;   /* yalniz en ustteki duyuru cubugu */
        o = t; e.setAttribute('data-bg44', o);
      }
      var nt = o.replace(/^Yıl sonu:\s*/, lab + ': ') + clk;
      if (e.textContent !== nt) e.textContent = nt;
    }
  }
  function gift() {
    if (Date.now() > GIFT_END) return;
    var html = ICON + '<div><b>Yılbaşına yetişsin:</b> <span><b>28 Aralık 12:00</b>\'ye kadar verilen siparişler stoktan 1–2 iş gününde kargoda.</span></div>';
    var D = document.querySelectorAll('.bg-deal');   /* sayfada birden fazla (biri gizli) */
    for (var i = 0; i < D.length; i++) {
      var g = D[i].querySelector('.bg44-gift');
      if (!g) { g = document.createElement('div'); g.className = 'bg44-gift'; g.innerHTML = html; D[i].appendChild(g); }
      else if (g.nextElementSibling) D[i].appendChild(g);   /* geri sayimin altinda kalsin */
    }
    var c = document.querySelector('.bg26-cart');
    if (c && !c.querySelector('.bg44-gift')) {
      var n = c.querySelector('.bg26-cart-n');
      if (n) { var h = document.createElement('div'); h.className = 'bg44-gift'; h.innerHTML = ICON + '<div><b>Yılbaşına yetişsin:</b> <span>28 Aralık 12:00\'ye kadar sipariş ver, stoktan 1–2 iş gününde kargoda.</span></div>'; n.parentNode.insertBefore(h, n.nextSibling); }
    }
  }
  function run() { try { ann(); } catch (e) {} try { gift(); } catch (e) {} }
  var q = 0;
  function sch() { if (q) return; q = 1; setTimeout(function () { q = 0; run(); }, 300); }
  function go() { run(); new MutationObserver(sch).observe(document.body, { childList: true, subtree: true }); setInterval(run, 60000); if (kalan() === 1) setInterval(function () { try { ann(); } catch (e) {} }, 1000); }
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
})();

/* ===== 45_fiyat_sayac.js ===== */
/* v82: fiyatlarin altina canli geri sayim (yil sonu kampanyasi bitene kadar, 15 Aralik 23:59 TR).
   Urun sayfasi: ana fiyatin altinda "Kampanyanın bitmesine 13:29:33".
   Urun kartlari: indirimli fiyatin altinda kucuk saat satiri. Sepet/odeme ve popup haric. */
(function () {
  if (window.__bg45) return; window.__bg45 = 1;
  var END = Date.UTC(2026, 11, 27, 20, 59, 59);
  if (!window.BG_YS || Date.now() > END) return;
  var css =
    '.bg45-cd{display:flex;align-items:center;gap:8px;margin:8px 0 2px;font:600 13px/1.3 Manrope,sans-serif;color:#C8C4BC}' +
    '.bg45-cd b{font:800 15px/1 Archivo,Manrope,sans-serif;color:#E2C285;font-variant-numeric:tabular-nums;letter-spacing:.02em}' +
    '.bg45-dot{flex:none;width:8px;height:8px;border-radius:50%;background:#E5484D;animation:bg45p 1.4s ease-out infinite}' +
    '@keyframes bg45p{0%{box-shadow:0 0 0 0 rgba(229,72,77,.55)}100%{box-shadow:0 0 0 7px rgba(229,72,77,0)}}' +
    '.bg45-mini{display:flex;align-items:center;gap:5px;margin-top:3px;font:600 11px/1.2 Manrope,sans-serif;color:#A3A09A;white-space:nowrap}' +
    '.bg45-mini b{color:#E2C285;font-weight:800;font-variant-numeric:tabular-nums}' +
    '.bg45-mini .bg45-dot{width:6px;height:6px}' +
    '@media (prefers-reduced-motion:reduce){.bg45-dot{animation:none}}';
  var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);

  function trDay(t) { return Math.floor((t + 3 * 36e5) / 864e5); }
  function clock() {
    var r = Math.max(0, END - Date.now()), d = Math.floor(r / 864e5), h = Math.floor(r % 864e5 / 36e5), m = Math.floor(r % 36e5 / 6e4), s = Math.floor(r % 6e4 / 1e3);
    var p = function (x) { return (x < 10 ? '0' : '') + x; };
    return (d ? d + 'g ' : '') + p(h) + ':' + p(m) + ':' + p(s);
  }
  function lastDay() { return trDay(Date.now()) === trDay(END); }
  function skip(e) {
    return !!e.closest('.bgx,[data-bgx2k],.bgk-sum,.pcz,.bg26-cart,.bga,.bgys,.overlay,[class*="cart" i],[class*="checkout" i]');
  }
  function place() {
    if (/^\/(checkout|cart|account)/.test(location.pathname)) return;
    /* urun sayfasi ana fiyat */
    var P = document.querySelectorAll('[data-bg-pprice]');
    for (var i = 0; i < P.length; i++) {
      var p = P[i]; if (skip(p)) continue;
      var nx = p.nextElementSibling;
      if (!nx || !nx.classList || !nx.classList.contains('bg45-cd')) {
        var c = document.createElement('div'); c.className = 'bg45-cd';
        c.innerHTML = '<span class="bg45-dot"></span><span>' + (lastDay() ? 'Bugün son gün · bitmesine' : 'Kampanyanın bitmesine') + '</span><b>' + clock() + '</b>';
        p.parentNode.insertBefore(c, p.nextSibling);
      }
    }
    /* kartlardaki indirimli fiyatlar */
    var Y = document.querySelectorAll('[data-ysn]');
    for (var j = 0; j < Y.length; j++) {
      var y = Y[j]; if (y.hasAttribute('data-bg-pprice') || skip(y)) continue;
      if (!y.closest('a[href]')) continue;   /* yalniz urun kartlari */
      var n2 = y.nextElementSibling;
      if (n2 && n2.classList && n2.classList.contains('bg45-mini')) continue;
      var m = document.createElement('span'); m.className = 'bg45-mini';
      m.innerHTML = '<span class="bg45-dot"></span><b>' + clock() + '</b>';
      y.parentNode.insertBefore(m, y.nextSibling);
    }
  }
  function tick() {
    if (Date.now() > END) { var A = document.querySelectorAll('.bg45-cd,.bg45-mini'); for (var k = 0; k < A.length; k++) A[k].remove(); return; }
    var t = clock(), B = document.querySelectorAll('.bg45-cd b,.bg45-mini b');
    for (var i = 0; i < B.length; i++) if (B[i].textContent !== t) B[i].textContent = t;
  }
  var q = 0;
  function sch() { if (q) return; q = 1; setTimeout(function () { q = 0; try { place(); } catch (e) {} }, 400); }
  function go() {
    try { place(); } catch (e) {}
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) { var t = ms[i].target; if (t && t.closest && t.closest('.bg45-cd,.bg45-mini')) continue; sch(); return; }
    }).observe(document.body, { childList: true, subtree: true });
    setInterval(tick, 1000);
  }
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
})();

/* ===== 46_line_red.js ===== */
/* Line Red baski tonu (Aralik 2026): ikas'taki eski (soguk kirmizi) Line Red resimleri sitede yenisiyle degisir.
   Desen kutusu ve kolaj 00_main.js u() icinden (window.__bgLRF), sepet satiri buradan degisir. Urun sayfasindaki ana resme
   dokunulmaz: 00_main.js onu ikas adresinden taniyor, gorunen sahne zaten yeni gorselle ciziliyor. ikas kaydina dokunmaz. */
(function () {
  if (window.__bgLR) return; window.__bgLR = 1;
  var M = '/images/3343706a-8edb-4c74-a651-8671f39feb90/', S = 'https://cdn.jsdelivr.net/gh/BedirhanAkyz/betaguard-onizleme@be80079143a83e31b983e978b49a9b548c00f653/img/site/';
  var FIX = { 'd8c63126-eb23-4b27-a42a-7f0a92962f11': S + 'kutu-line-red.webp', '4596f2a2-1395-4770-8308-c29ff69be314': S + 'kolaj-line-red.webp' };
    window.__bgLRF = FIX;
  function yeni(slug) {
    var a = window.__BG, d = a && a.BYSLUG && a.BYSLUG[slug]; return d ? a.img(d, 'line-red') : '';
  }
  /* sepet satiri: "Desen Line Red" yazan satirin urun adindan */
  var ADLAR = null;
  function adla(t) {
    var a = window.__BG; if (!a || !a.BYSLUG) return '';
    if (!ADLAR) ADLAR = Object.keys(a.BYSLUG).map(function (k) { var d = a.BYSLUG[k]; return [d.b + ' ' + d.m + (d.t === 'L' ? ' Lens' : '') + ' Kaplama', k]; }).sort(function (x, y) { return y[0].length - x[0].length; });
    for (var i = 0; i < ADLAR.length; i++) if (t.indexOf(ADLAR[i][0]) >= 0) return ADLAR[i][1];
    return '';
  }
  function sepet(im) {
    var e = im;
    for (var i = 0; i < 7 && e; i++, e = e.parentElement) {
      var t = (e.textContent || '').replace(/\s+/g, ' ');
      if (t.length > 260) return '';
      if (/Desen:? ?Line Red/.test(t)) { if (e.querySelectorAll('img[src*="' + M + '"]').length > 1) return ''; return yeni(adla(t)); }
    }
    return '';
  }
  function bak(im) {
    var s = im.getAttribute('src') || im.currentSrc || '', k = s.indexOf(M); if (k < 0) return;
    var id = s.slice(k + M.length).split('/')[0], u = (id.charAt(0) === 'd' && FIX[id]) || (im.getBoundingClientRect().width < 200 && sepet(im)); if (!u) return;
    im.removeAttribute('srcset'); im.setAttribute('src', u);
  }
  function hepsi(n) { if (n.nodeType !== 1) return; if (n.tagName === 'IMG') bak(n); else if (n.querySelectorAll) [].forEach.call(n.querySelectorAll('img'), bak); }
  function go() {
    hepsi(document.body);
    new MutationObserver(function (l) {
      l.forEach(function (m) { if (m.type === 'attributes') bak(m.target); else [].forEach.call(m.addedNodes, hepsi); });
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['src', 'srcset'] });
    /* sepet satirinda metin resimden sonra gelebilir */
    var n = 0, t = setInterval(function () { hepsi(document.body); if (++n > 5) clearInterval(t); }, 1500);
    document.addEventListener('click', function () { setTimeout(function () { hepsi(document.body); }, 700); setTimeout(function () { hepsi(document.body); }, 2000); }, true);
  }
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
})();

/* ===== 47_kargo.js ===== */
/* v74: /kargo-ucreti sayfasi. Ozel musterilere gonderilen 200 TL'lik kargo odemesi icin sade odeme sayfasi.
   Temanin urun blogu gizlenir (sokulmez); "Sepete ekle" onun kendi dugmesine tiklar. Baska sayfaya gecilince her sey geri alinir.
   Urun fiziksel: teslimat adresi odeme sayfasinda alinir. Ikinci kargo ucreti ikas "Kargo dahil" kampanyasiyla sifirlanir. */
(function () {
  if (window.__bgKargo) return; window.__bgKargo = 1;
  var D = document, H = D.documentElement;
  function on() { return /^\/kargo-ucreti\/?$/.test(location.pathname); }
  var css =
    'html.bg-krg #app>div>.bg-krg-x,html.bg-krg #app>.bg-krg-x{position:absolute!important;left:0;top:0;width:100%;height:0!important;min-height:0!important;overflow:hidden!important;opacity:0!important;pointer-events:none!important}' +
    'html.bg-krg .bgys,html.bg-krg .bg45-cd{display:none!important}' +
    '.bgkr{box-sizing:border-box;max-width:1120px;margin:0 auto;padding:72px 24px 88px;color:#F2F0EB;font-family:Manrope,system-ui,sans-serif;text-align:left}' +
    '.bgkr *{box-sizing:border-box}.bgkr p,.bgkr h1,.bgkr h2,.bgkr ol{margin:0;padding:0}' +
    '.bgkr-g{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,440px);gap:72px;align-items:center}' +
    '.bgkr h1{font:italic 900 clamp(40px,5.2vw,64px)/1.02 Archivo,Manrope,sans-serif;letter-spacing:-.015em;color:#F2F0EB;text-wrap:balance}' +
    '.bgkr-d{margin-top:20px!important;max-width:44ch;font-size:17px;line-height:1.6;color:#B9B5AD}' +
    '.bgkr-p{margin-top:32px!important;font:800 44px/1 Archivo,Manrope,sans-serif;color:#E2C285;font-variant-numeric:tabular-nums}' +
    '.bgkr-a{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}' +
    'html .bgkr .bgkr-b{display:inline-flex;align-items:center;justify-content:center;min-height:54px;padding:0 34px;border-radius:999px;border:1.5px solid #E2C285;background:#E2C285;color:#141210;font:700 17px/1 Manrope,system-ui,sans-serif;text-decoration:none;cursor:pointer;transition:background .2s,transform .12s}' +
    'html .bgkr .bgkr-b:hover{background:#EDD29C}html .bgkr .bgkr-b:active{transform:scale(.98)}html .bgkr .bgkr-b[disabled]{opacity:.65;cursor:default}' +
    'html .bgkr .bgkr-w{background:transparent;color:#F2F0EB;border-color:rgba(242,240,235,.28);padding:0 26px}html .bgkr .bgkr-w:hover{background:rgba(242,240,235,.07)}' +
    'html .bgkr .bgkr-b:focus-visible{outline:2px solid #F2F0EB!important;outline-offset:3px!important;border-radius:999px!important}' +
    /* gonderi etiketi: sayfanin tek susu */
    '.bgkr-e{position:relative;background:#EFE9DC;color:#1A1712;border-radius:10px;transform:rotate(-2.5deg);box-shadow:0 30px 70px -20px rgba(0,0,0,.9),0 0 90px -10px rgba(201,164,92,.28);overflow:hidden}' +
    '.bgkr-e:before{content:"";display:block;height:10px;background:#C9A45C}' +
    '.bgkr-r{display:flex;justify-content:space-between;gap:20px;padding:18px 24px;border-bottom:1.5px solid #1A1712}' +
    '.bgkr-r>div{min-width:0}.bgkr-r span{display:block;font-size:13px;line-height:1.3;color:#6A6153}.bgkr-r b{display:block;margin-top:3px;font:800 19px/1.25 Archivo,Manrope,sans-serif;color:#1A1712}' +
    '.bgkr-r.t b{font:italic 900 27px/1 Archivo,Manrope,sans-serif;margin:0}.bgkr-r.t{align-items:center}.bgkr-r.t svg{width:40px;height:40px;flex:none}' +
    '.bgkr-r .s{text-align:right}' +
    '.bgkr-c{padding:22px 24px 24px}.bgkr-c svg{display:block;width:100%;height:64px}' +
    '.bgkr-s{list-style:none;counter-reset:k;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-top:76px!important;border-top:1px solid rgba(201,164,92,.35)}' +
    '.bgkr-s li{counter-increment:k;padding:24px 28px 0 0}.bgkr-s li+li{padding-left:28px;border-left:1px solid rgba(242,240,235,.09)}' +
    '.bgkr-s h2{font:800 18px/1.3 Archivo,Manrope,sans-serif;color:#F2F0EB}.bgkr-s h2:before{content:counter(k) ". ";color:#E2C285}' +
    '.bgkr-s p{margin-top:8px;font-size:15px;line-height:1.55;color:#A3A09A}' +
    '@media(max-width:860px){.bgkr{padding:36px 20px 64px}.bgkr-g{grid-template-columns:minmax(0,1fr);gap:44px}.bgkr-d{font-size:16px}.bgkr-p{margin-top:24px!important;font-size:40px}.bgkr-a .bgkr-b{width:100%}.bgkr-e{transform:rotate(-1.5deg);max-width:420px;width:94%;margin:0 auto}' +
    '.bgkr-s{grid-template-columns:minmax(0,1fr);margin-top:52px!important}.bgkr-s li,.bgkr-s li+li{padding:20px 0;border-left:0}.bgkr-s li+li{border-top:1px solid rgba(242,240,235,.09)}}' +
    '@media(prefers-reduced-motion:reduce){html .bgkr .bgkr-b{transition:none}}';
  var bars = '', x = 0, W = [3, 1, 2, 1, 1, 4, 1, 2, 3, 1, 1, 2, 4, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 4, 1, 1, 2, 1, 3, 1, 2, 2, 1, 4, 1, 3, 1, 1, 2, 1, 4, 2, 1, 3, 1, 2, 1, 1, 3, 2];
  for (var i = 0; i < W.length; i++) { if (!(i % 2)) bars += '<rect x="' + x + '" width="' + W[i] + '" height="20"/>'; x += W[i]; }
  function wa() {
    var a = D.querySelector('a.bg-wa[href],a[href*="wa.me"],a[href*="api.whatsapp"]'), m = a && /(?:wa\.me\/|phone=)\+?(\d{10,15})/.exec(a.href);
    return m ? 'https://wa.me/' + m[1] + '?text=' + encodeURIComponent('Merhaba, kargo ücreti hakkında sorum var: ') : '';
  }
  function html() {
    var w = wa();
    return '<div class="bgkr-g"><div><h1>Kargo ücreti</h1>' +
      '<p class="bgkr-d">Betaguard ekibiyle konuştuğun gönderinin kargo bedeli. Üzerine ayrıca kargo ücreti eklenmez.</p>' +
      '<p class="bgkr-p">200 ₺</p><div class="bgkr-a"><button type="button" class="bgkr-b bgkr-k">Kargo ücretini öde</button>' +
      (w ? '<a class="bgkr-b bgkr-w" target="_blank" rel="noopener" href="' + w + '">WhatsApp’tan sor</a>' : '') + '</div></div>' +
      '<div class="bgkr-e" aria-hidden="true"><div class="bgkr-r t"><b>BETAGUARD</b><svg viewBox="0 0 40 40" fill="none" stroke="#1A1712" stroke-width="2.4" stroke-linejoin="round"><path d="M20 4 35 11.5v17L20 36 5 28.500v-17z"/><path d="M5 11.5 20 19l15-7.500M20 19v17M12.500 7.800l15 7.500v5"/></svg></div>' +
      '<div class="bgkr-r"><div><span>Gönderen</span><b>Betaguard, İzmir</b></div><div class="s"><span>Alıcı</span><b>Sen</b></div></div>' +
      '<div class="bgkr-r"><div><span>Kargo firması</span><b>Aras Kargo</b></div><div class="s"><span>Bedel</span><b>200 ₺</b></div></div>' +
      '<div class="bgkr-c"><svg viewBox="0 0 ' + x + ' 20" preserveAspectRatio="none" fill="#1A1712" shape-rendering="crispEdges">' + bars + '</svg></div></div></div>' +
      '<ol class="bgkr-s"><li><h2>Sepetine ekle</h2><p>Kargo ücreti sepetine eklenir, oradan ödeme sayfasına geçersin.</p></li>' +
      '<li><h2>Adresini yaz ve öde</h2><p>Teslimat adresini ödeme sayfasında yazarsın. Paketin o adrese gönderilir.</p></li>' +
      '<li><h2>Paketin yola çıksın</h2><p>Gönderini hazırlayıp Aras Kargo’ya teslim ediyoruz.</p></li></ol>';
  }
  function native() {
    var L = D.querySelectorAll('.bg-krg-x *');
    for (var i = L.length - 1; i >= 0; i--) if ((L[i].textContent || '').trim() === 'Sepete Ekle' && !L[i].closest('a') && !L[i].children.length && !/Çok Satanlar/.test((L[i].closest('.bg-krg-x') || {}).textContent.slice(0, 40))) return L[i];
    return null;
  }
  function mark() {
    var m = D.querySelector('#app>div'); if (!m) return null;
    var P = null, c = m.children, i;
    for (i = 0; i < c.length; i++) {
      var e = c[i]; if (e.classList.contains('bgkr') || i === 0) continue;
      if (!P) P = e;
      if (!e.classList.contains('bg-krg-x') && !e.querySelector('footer') && !/Mesafeli Satış|Gizlilik ve Çerez|KVKK/i.test(e.textContent || '')) e.classList.add('bg-krg-x');
    }
    var R = D.querySelectorAll('#app>*')  /* yorum eklentisi golge agacta: metni bos gorunur */; for (i = 0; i < R.length; i++) if (R[i] !== m && !(R[i].textContent || '').trim()) R[i].classList.add('bg-krg-x');
    return P;
  }
  function run() {
    var S = D.querySelector('.bgkr');
    if (!on()) { if (H.classList.contains('bg-krg')) { H.classList.remove('bg-krg'); if (S) S.remove(); var X = D.querySelectorAll('.bg-krg-x'); for (var j = 0; j < X.length; j++) X[j].classList.remove('bg-krg-x'); } return; }
    if (!D.getElementById('bg-krg-css')) { var st = D.createElement('style'); st.id = 'bg-krg-css'; st.textContent = css; D.head.appendChild(st); }
    var P = mark(); if (!P) return;
    if (!S && native()) {
      S = D.createElement('section'); S.className = 'bgkr'; S.innerHTML = html(); P.parentNode.insertBefore(S, P);
      H.classList.add('bg-krg');
      S.querySelector('.bgkr-k').addEventListener('click', function () {
        var n = native(), b = this; if (!n) return; n.click(); b.disabled = true; b.textContent = 'Ekleniyor…';
        setTimeout(function () { b.disabled = false; b.textContent = 'Kargo ücretini öde'; }, 2200);
      });
    }
  }
  var q = 0; function sch() { if (q) return; q = 1; setTimeout(function () { q = 0; try { run(); } catch (e) {} }, 120); }
  function go() { sch(); new MutationObserver(sch).observe(D.body, { childList: true, subtree: true }); }
  if (D.body) go(); else D.addEventListener('DOMContentLoaded', go);
})();

/* ===== 48_drone_alt.js ===== */
/* v48: menude Drone altina "Gözlük" ve "Kumanda" satirlari. Tema menusunde yalniz DJI vardi, gozlukler bulunamiyordu.
   Mobil cekmece ve masaustu acilir liste ayni yapida: liste > a. DJI satiri kopyalanir, React dugumlerine dokunulmaz.
   Listenin basina "Tüm dronelar" satirini 27_marka ekler (ayni kokten 2+ baglanti olunca). */
(function () {
  if (window.__bgDroneAlt) return; window.__bgDroneAlt = 1;
  var ROWS = [['gozluk', 'Gözlük'], ['kumanda', 'Kumanda']];
  function fix() {
    [].forEach.call(document.querySelectorAll('a[href="/dji-drone"]:not([data-bg-alt]):not([data-bg-all])'), function (a) {
      if (a.closest('.bg26-chips,.bg26-mm,.bg26-bar,.bg27,footer,.ikas-editor-v1,.bg26-catdesc,.bg36-dz,.bg36-pr,.bg36-home,.bg-mk')) return;
      var list = a.parentElement; if (!list || list.querySelector('[data-bg-alt]')) return;
      if (!/^DJI$/i.test(a.textContent.trim())) return;
      var after = a;
      ROWS.forEach(function (r) {
        var c = a.cloneNode(true); c.setAttribute('href', '/drone#' + r[0]); c.setAttribute('data-bg-alt', r[0]);
        var tw = document.createTreeWalker(c, NodeFilter.SHOW_TEXT), t, ok = 0;
        while ((t = tw.nextNode())) if (t.data.trim()) { t.data = ok ? '' : r[1]; ok = 1; }
        c.addEventListener('click', function (e) {
          e.preventDefault(); e.stopPropagation();
          var same = /^\/drone\/?$/.test(location.pathname); location.href = '/drone#' + r[0]; if (same) location.reload();
        });
        list.insertBefore(c, after.nextSibling); after = c;
      });
    });
  }
  var q = 0; function sch() { if (q) return; q = 1; setTimeout(function () { q = 0; try { fix(); } catch (e) {} }, 150); }
  function go() { fix(); new MutationObserver(sch).observe(document.documentElement, { childList: true, subtree: true }); }
  if (document.readyState !== 'loading') go(); else document.addEventListener('DOMContentLoaded', go);
})();

/* ===== 49_son24.js ===== */
/* v83: kampanyanin son 24 saati (27 Aralik 2026 23:59:59 TR'ye kadar). Yalniz gercek bitis saatine gore calisir, sure bitince kendiliginden kalkar.
   1) Ust serit: altin zemin + canli sayac. 2) Urun sayfasi: fiyatin altinda sayac kutusu ("yarin 2.000 TL, simdi 400 TL kazanc").
   3) Mobil sepet cubugunun ustunde ince sayac. 4) Sepet cekmecesinde sayac satiri. Son 3 saatte yazi "Son saatler" olur.
   Onizleme: adrese ?songun ekle. */
(function () {
  if (window.__bg49) return; window.__bg49 = 1;
  var END = Date.UTC(2026, 11, 27, 20, 59, 59), force = /[?&#]songun\b/.test(location.search + location.hash);
  if (/^\/(checkout|account)/.test(location.pathname)) return;
  function left() { return END - Date.now(); }
  function on() { var r = left(); return r > 0 && (force || r <= 864e5); }
  if (left() <= 0) return;
  /* rakam ve fiyatlar metin degil data-v + ::before: 41 (fiyat) ve diger tarayicilar dokunmaz, her saniye DOM taramasi tetiklenmez */
  var css =
    '[data-v49]::before{content:attr(data-v49)}' +
    '.bg49-bar{position:absolute;inset:0;z-index:3;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;align-content:center;gap:4px 14px;padding:4px 12px;box-sizing:border-box;background:#E2C285;color:#141210;font:700 14px/1.2 Manrope,sans-serif;text-align:center;overflow:hidden}' +
    '.bg49-bar strong{font:italic 900 16px/1 Archivo,Manrope,sans-serif;white-space:nowrap}' +
    '.bg49-bar::after{content:"";position:absolute;top:0;bottom:0;left:-30%;width:22%;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.5),rgba(255,255,255,0));transform:skewX(-18deg);animation:bg49s 5s ease-in-out infinite;pointer-events:none}' +
    '@keyframes bg49s{0%,55%{left:-30%}100%{left:125%}}' +
    '.bg49-t{display:inline-flex;align-items:center;gap:4px;font:800 15px/1 Archivo,Manrope,sans-serif;font-variant-numeric:tabular-nums}' +
    '.bg49-t b{display:inline-block;min-width:2em;padding:5px 4px;box-sizing:border-box;border-radius:6px;background:#141210;color:#E2C285;font:inherit;text-align:center}' +
    '.bg49-t i{font-style:normal;opacity:.75}' +
    'html.bg49 .bg45-cd{display:none!important}' +
    '.bg49-box{margin:12px 0 6px;padding:14px 16px;border:1.5px solid #C9A45C;border-radius:14px;background:#1B1912;box-sizing:border-box;font:500 13.5px/1.45 Manrope,sans-serif;color:#D8D4CB}' +
    '.bg49-h{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 14px;margin-bottom:9px}' +
    '.bg49-h strong{display:inline-flex;align-items:center;gap:9px;font:italic 900 19px/1 Archivo,Manrope,sans-serif;color:#F2F0EB}' +
    '.bg49-h strong::before{content:"";width:9px;height:9px;border-radius:50%;background:#E5484D;animation:bg49p 1.4s ease-out infinite}' +
    '@keyframes bg49p{0%{box-shadow:0 0 0 0 rgba(229,72,77,.6)}100%{box-shadow:0 0 0 8px rgba(229,72,77,0)}}' +
    '.bg49-box .bg49-t{font-size:20px;color:#E2C285}.bg49-box .bg49-t b{padding:7px 5px;background:#E2C285;color:#141210}' +
    '.bg49-box em{font-style:normal;font-weight:800;color:#E2C285;white-space:nowrap}' +
    '.bg49-mb{position:absolute;left:0;right:0;bottom:100%;padding:6px 12px;background:#E2C285;color:#141210;font:700 12.5px/1.2 Manrope,sans-serif;text-align:center;font-variant-numeric:tabular-nums}' +
    '.bg49-mb b{font-weight:800}' +
    '.bg-mbar:not(.on) .bg49-mb{visibility:hidden}' +
    '@media (max-width:767px){html.bg49.bg-mbar-on .bg-wa{bottom:calc(114px + env(safe-area-inset-bottom,0px))!important}}' +
    '.bg49-ct{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 10px;padding:9px 12px;border-radius:10px;background:#E2C285;color:#141210;font:700 12.5px/1.3 Manrope,sans-serif}' +
    '.bg49-ct b{font:800 15px/1 Archivo,Manrope,sans-serif;font-variant-numeric:tabular-nums;white-space:nowrap}' +
    '.bg49-bar>span:last-child,.bg49-ct>span{font:inherit!important;color:inherit!important}html.bg49 .bg26-cart-n{display:none!important}' +
    '@media (max-width:640px){.bg49-bar{font-size:12.5px}.bg49-bar strong{font-size:14.5px}.bg49-bar .bg49-t{font-size:13.5px}.bg49-bar .bg49-t b{padding:4px 3px}}' +
    '@media (prefers-reduced-motion:reduce){.bg49-bar::after{display:none}.bg49-h strong::before{animation:none}}';
  var st = document.createElement('style'); st.id = 'bg49-css'; st.textContent = css; (document.head || document.documentElement).appendChild(st);
  function p2(x) { return (x < 10 ? '0' : '') + x; }
  function hms() { var r = Math.max(0, left()); return [p2(Math.floor(r / 36e5)), p2(Math.floor(r % 36e5 / 6e4)), p2(Math.floor(r % 6e4 / 1e3))]; }
  function lab() { return left() <= 108e5 ? 'Son saatler' : 'Son 24 saat'; }
  var T = '<span class="bg49-t" role="timer" aria-live="off"><b data-v49=""></b><i>:</i><b data-v49=""></b><i>:</i><b data-v49=""></b></span>';
  function tl(n) { return Math.round(n).toLocaleString('tr-TR') + ' ₺'; }
  function bar() {
    var L = document.querySelectorAll('.bg-kis-ann');
    for (var i = 0; i < L.length; i++) {
      var p = L[i], g = 0;
      while (p && g++ < 7 && getComputedStyle(p).position !== 'relative') p = p.parentElement;
      if (!p || g > 7 || p.offsetHeight > 130 || p.offsetHeight < 24 || p.getBoundingClientRect().top + pageYOffset > 60 || p.querySelector('.bg49-bar')) continue;
      var b = document.createElement('div'); b.className = 'bg49-bar';
      b.innerHTML = '<strong data-l49></strong>' + T + '<span>%20 indirim Pazar gecesi bitiyor</span>'; p.appendChild(b);
    }
  }
  function box() {
    var P = document.querySelectorAll('[data-bg-pprice]');
    for (var i = 0; i < P.length; i++) {
      var p = P[i], m = /[\d.]+/.exec((p.textContent || '').replace(/\s/g, '')), n = m ? parseInt(m[0].replace(/\./g, ''), 10) : 0;
      var x = p.nextElementSibling; while (x && !x.classList.contains('bg49-box') && /bg45-cd/.test(x.className)) x = x.nextElementSibling;
      var has = x && x.classList.contains('bg49-box') ? x : null;
      if (!(n > 200) || p.closest('.bg26-cart,.bg-mbar,.bgys')) { if (has) has.remove(); continue; }
      if (has && has.getAttribute('data-n') === String(n)) continue;
      if (has) has.remove();
      var d = document.createElement('div'); d.className = 'bg49-box'; d.setAttribute('data-n', n);
      d.innerHTML = '<div class="bg49-h"><strong data-l49></strong>' + T + '</div>Pazar gecesi 23:59\'dan sonra fiyat <em data-v49="' + tl(n) + '"></em>. Şimdi alırsan <em data-v49="' + tl(n * .2) + '"></em> kazancın var.';
      p.parentNode.insertBefore(d, p.nextSibling);
    }
  }
  function rest() {
    var m = document.querySelector('.bg-mbar');
    if (m && !m.querySelector('.bg49-mb')) { var a = document.createElement('div'); a.className = 'bg49-mb'; a.innerHTML = '%20 indirimin bitmesine <b data-c49 data-v49=""></b>'; m.appendChild(a); }
    var c = document.querySelector('.bg26-cart');
    if (c && !c.querySelector('.bg49-ct')) { var e = document.createElement('div'); e.className = 'bg49-ct'; e.innerHTML = '<span>Sepetindeki %20 indirimin bitmesine</span><b data-c49 data-v49=""></b>'; c.insertBefore(e, c.firstChild); }
  }
  function off() { [].forEach.call(document.querySelectorAll('.bg49-bar,.bg49-box,.bg49-mb,.bg49-ct'), function (x) { x.remove(); }); document.documentElement.classList.remove('bg49'); }
  function set(e, v) { if (e && e.getAttribute('data-v49') !== v) e.setAttribute('data-v49', v); }
  function tick() {
    var t = hms(), s = t.join(':'), l = lab();
    [].forEach.call(document.querySelectorAll('.bg49-t'), function (x) { var b = x.querySelectorAll('b'); set(b[0], t[0]); set(b[1], t[1]); set(b[2], t[2]); });
    [].forEach.call(document.querySelectorAll('[data-c49]'), function (x) { set(x, s); });
    [].forEach.call(document.querySelectorAll('[data-l49]'), function (x) { if (x.textContent !== l) x.textContent = l; });
  }
  var was = false;
  function run() {
    if (!on()) { if (was) { off(); was = false; } return; }
    was = true; document.documentElement.classList.add('bg49');
    try { bar(); } catch (e) {} try { box(); } catch (e) {} try { rest(); } catch (e) {}
    tick();
  }
  function go() { run(); setInterval(run, 1000); }
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
})();
