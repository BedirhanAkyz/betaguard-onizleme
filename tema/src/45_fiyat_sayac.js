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
