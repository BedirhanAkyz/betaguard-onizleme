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
