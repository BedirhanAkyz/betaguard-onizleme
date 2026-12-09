/* v67: kis modu (1 Aralik - 7 Ocak): Noel sapkali logo + hafif bulanik kar yagisi. Onizleme: ?kis */
(function () {
  var t = Date.now(), force = /[?&]kis\b/.test(location.search);
  if (!(force || (t >= 1796072400000 && t < 1799355600000)) || window.__bgKis) return; window.__bgKis = 1;   /* 01.12.2026 - 08.01.2027 TR */
  var SRC = 'https://cdn.jsdelivr.net/gh/BedirhanAkyz/betaguard-onizleme@__SITE__/img/site/kis-logo.webp';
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
  var END = Date.UTC(2026, 11, 15, 20, 59, 59);   /* 15 Aralik 23:59:59 TR */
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
      var t = document.createElement('span'); t.className = 'bg-kis-tag'; t.innerHTML = SF + '%25'; e.appendChild(t);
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
