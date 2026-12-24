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
