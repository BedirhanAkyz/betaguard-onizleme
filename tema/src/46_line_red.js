/* Line Red baski tonu (Aralik 2026): ikas'taki eski (soguk kirmizi) Line Red resimleri sitede yenisiyle degisir.
   Desen kutusu ve kolaj 00_main.js u() icinden (window.__bgLRF), sepet satiri buradan degisir. Urun sayfasindaki ana resme
   dokunulmaz: 00_main.js onu ikas adresinden taniyor, gorunen sahne zaten yeni gorselle ciziliyor. ikas kaydina dokunmaz. */
(function () {
  if (window.__bgLR) return; window.__bgLR = 1;
  var M = '/images/3343706a-8edb-4c74-a651-8671f39feb90/', S = 'https://cdn.jsdelivr.net/gh/BedirhanAkyz/betaguard-onizleme@__SITE__/img/site/';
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
