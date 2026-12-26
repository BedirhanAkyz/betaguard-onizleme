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
