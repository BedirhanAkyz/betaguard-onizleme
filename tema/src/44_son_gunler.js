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
