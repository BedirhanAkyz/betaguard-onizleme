/* v67: kis modu (1 Aralik - 7 Ocak): Noel sapkali logo + hafif bulanik kar yagisi. Onizleme: ?kis */
(function () {
  var t = Date.now(), force = /[?&]kis\b/.test(location.search);
  if (!(force || (t >= 1796072400000 && t < 1799355600000)) || window.__bgKis) return; window.__bgKis = 1;   /* 01.12.2026 - 08.01.2027 TR */
  var SRC = 'https://cdn.jsdelivr.net/gh/BedirhanAkyz/betaguard-onizleme@__SITE__/img/site/kis-logo.webp';
  var css = 'img[data-bg-kislogo]{height:82px!important;width:auto!important;max-width:none!important;object-fit:contain!important;margin:-16px 0 -12px -6px!important}' +
    '@media (max-width:760px){img[data-bg-kislogo]{height:52px!important;margin:-9px 0 -7px -4px!important}}' +
    '#bg-kar{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;opacity:.6}html.bg-kar #app{position:relative;z-index:1}' +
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
  function go() { logo(); kar(); }
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
  new MutationObserver(function () { logo(); }).observe(document.documentElement, { subtree: true, childList: true });
})();
