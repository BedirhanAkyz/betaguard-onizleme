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
