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
  var CAPS = [['section.bgs', 'l', .34, 0], ['#bgx-2', 'r', .28, 1], ['.bg-ft', 'w', 1, 2]], capEls = {};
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
  setInterval(caps, 1500);
  function go() { logo(); kar(); ann(); caps(); }
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
  new MutationObserver(function () { logo(); ann(); capsSoon(); }).observe(document.documentElement, { subtree: true, childList: true });
})();
