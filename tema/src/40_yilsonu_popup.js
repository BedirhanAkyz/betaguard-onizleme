/* v64: yil sonu kampanyasi giris ekrani (1-15 Aralik 2026).
   Yatay kart: solda teklif (canli metin), sagda farkli desenlerde bes cihaz; drone kartin ust kenarindan tasar.
   900 px altinda ustte cihazlar, altta metin. Oturum basina bir kez; odeme/hesap/sepet sayfalarinda gosterilmez.
   Onizleme: adrese ?yilsonu eklenince tarih ve oturum kosulu aranmaz. */
(function () {
  var force = /[?&#](yilsonu|songun)\b/.test(location.search + location.hash);
  if ((!window.BG_YS && !force) || window.__bgYsPop) return; window.__bgYsPop = 1;
  if (/^\/(checkout|account|cart)/.test(location.pathname)) return;
  if (window.innerHeight < 440) return; /* cok basik ekran (yatay telefon): kart sigmaz, sonraki sayfada denenir */
  /* v81: son gun modu (15 Aralik TR): baslik "Bugün son gün", canli geri sayim; bugun herkes bir kez daha gorur */
  var END = Date.UTC(2026, 11, 27, 20, 59, 59);
  function trDay(t) { return Math.floor((t + 3 * 36e5) / 864e5); }
  var SG = (Date.now() <= END && trDay(Date.now()) === trDay(END)) || /[?&#]songun\b/.test(location.search + location.hash);
  function hms() { var r = Math.max(0, END - Date.now()), h = Math.floor(r / 36e5), m = Math.floor(r % 36e5 / 6e4), sc = Math.floor(r % 6e4 / 1e3); return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m + ':' + (sc < 10 ? '0' : '') + sc; }
  var KEY = SG ? 'bg_ys_pop2_sg' : 'bg_ys_pop2';
  if (!force) { try { if (sessionStorage.getItem(KEY)) return; } catch (e) {} }
  var B = 'https://cdn.jsdelivr.net/gh/BedirhanAkyz/betaguard-onizleme@__SITE__/img/site/yilsonu-';
  var EZ = 'cubic-bezier(.2,.8,.2,1)';
  var css =
    '.bgys{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;background:rgba(5,5,6,.84);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);opacity:0;transition:opacity .35s ease;font-size:min(max(11.5px,1vw),2.1vh,17px);touch-action:none;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent}' +
    '.bgys.on{opacity:1}' +
    '.bgys *{box-sizing:border-box;font-size:inherit}' +
    '.bgys-c{position:relative;width:72em;height:36em;border-radius:1.75em;background:radial-gradient(34em 24em at 71% 60%,rgba(201,164,92,.54),rgba(201,164,92,.17) 55%,rgba(201,164,92,0) 100%),#121214;box-shadow:0 0 0 1px rgba(201,164,92,.4),0 2.5em 6em rgba(0,0,0,.7);transform:translateY(1.2em) scale(.97);transition:transform .55s ' + EZ + ';outline:0}' +
    '.bgys.on .bgys-c{transform:none}' +
    '.bgys-t{position:absolute;left:4em;top:0;bottom:0;width:26.5em;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;color:#F2F0EB;font-family:Manrope,system-ui,sans-serif;text-align:left}' +
    '.bgys-l{font-weight:600;font-size:1.25em;line-height:1.2;color:#E2C285}' +
    '.bgys-n{font:italic 900 10.6em/.92 Archivo,Manrope,sans-serif;color:#E2C285;letter-spacing:-.015em;margin:.03em 0 0 -.035em;white-space:nowrap}' +
    '.bgys-s{font-weight:700;font-size:2em;line-height:1.2;margin-top:.12em}' +
    '.bgys-p{margin-top:1.05em;padding:.52em 1em .5em;border:1.5px solid #C9A45C;border-radius:999px;font:italic 900 1.45em/1 Archivo,Manrope,sans-serif;color:#E2C285;white-space:nowrap}' +
    '.bgys-b{display:inline-flex;align-items:center;justify-content:center;margin:2.05em 0 0;padding:1.05em 1.9em;border:0;border-radius:999px;background:#E2C285;color:#141210;font:700 1.0625em/1 Manrope,system-ui,sans-serif;letter-spacing:0;white-space:nowrap;cursor:pointer;box-shadow:none;transition:background-color .16s ease,transform .16s ease}' +
    '.bgys-b:hover{background:#EDD29C}.bgys-b:active{transform:scale(.97)}' +
    /* tema genelindeki :focus-visible kurali (altin cerceve + 6px kose) kartta ve yuvarlak dugmelerde bozmasin */
    'html .bgys .bgys-c:focus,html .bgys .bgys-c:focus-visible{outline:0!important;border-radius:1.75em}' +
    'html .bgys .bgys-b:focus-visible{outline:2px solid #F2F0EB!important;outline-offset:3px!important;border-radius:999px}' +
    'html .bgys .bgys-x:focus-visible{outline:2px solid #F2F0EB!important;outline-offset:3px!important;border-radius:50%}' +
    '.bgys-d{margin-top:1.05em;font-size:.95em;line-height:1.4;color:#A3A09A}' +
    '.bgys-cd{display:block;margin-bottom:.2em;color:#F2F0EB;font-weight:600}.bgys-cd b{color:#E2C285;font-weight:800;font-variant-numeric:tabular-nums;letter-spacing:.02em}' +
    '.bgys-sg{display:inline-flex;align-items:center;gap:.45em}.bgys-sg i{width:.55em;height:.55em;border-radius:50%;background:#E5484D;box-shadow:0 0 0 0 rgba(229,72,77,.6);animation:bgysPulse 1.4s ease-out infinite}' +
    '@keyframes bgysPulse{to{box-shadow:0 0 0 .7em rgba(229,72,77,0)}}' +
    '.bgys-st{position:absolute;left:29.69em;top:4.53em;width:42.31em;aspect-ratio:677/498.5;pointer-events:none}' +
    '.bgys-st img{position:absolute;display:block;max-width:none;border:0;-webkit-user-select:none;user-select:none}' +
    '.bgys-g{left:0;top:0;width:100%;height:100%}' +
    '.bgys-dr{left:17.95%;top:-31.19%;width:53.18%;height:auto;will-change:transform}' +
    '.bgys-x{position:absolute;top:.9em;right:.9em;width:2.5em;height:2.5em;margin:0;padding:0;border:1px solid rgba(242,240,235,.2);border-radius:50%;background:rgba(18,18,20,.72);color:#F2F0EB;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background-color .16s ease,border-color .16s ease}' +
    '.bgys-x:hover{background:#26252A;border-color:rgba(242,240,235,.45)}' +
    '.bgys-x svg{width:1em;height:1em;display:block}' +
    '@keyframes bgysUp{from{opacity:0;transform:translateY(.9em)}to{opacity:1;transform:none}}' +
    '@keyframes bgysRise{from{opacity:0;transform:translateY(5%)}to{opacity:1;transform:none}}' +
    '@keyframes bgysFly{from{opacity:0;transform:translate(48%,-56%) rotate(16deg) scale(.8)}to{opacity:1;transform:none}}' +
    '@keyframes bgysHov{from{transform:translateY(0) rotate(0deg)}to{transform:translateY(-3.2%) rotate(1.1deg)}}' +
    '.bgys.on .bgys-t>*{animation:bgysUp .55s ' + EZ + ' both}' +
    '.bgys.on .bgys-t>*:nth-child(1){animation-delay:.12s}.bgys.on .bgys-t>*:nth-child(2){animation-delay:.18s}.bgys.on .bgys-t>*:nth-child(3){animation-delay:.24s}.bgys.on .bgys-t>*:nth-child(4){animation-delay:.3s}.bgys.on .bgys-t>*:nth-child(5){animation-delay:.36s}.bgys.on .bgys-t>*:nth-child(6){animation-delay:.42s}' +
    '.bgys.on .bgys-g{animation:bgysRise .7s ' + EZ + ' .1s both}' +
    '.bgys.on .bgys-dr{animation:bgysFly .95s ' + EZ + ' .3s both,bgysHov 3.4s ease-in-out 1.25s infinite alternate}' +
    '@media (max-width:899px){' +
      '.bgys{font-size:min(4.3vw,2.1vh,20px);font-size:min(4.3vw,2.1dvh,20px)}' +
      '.bgys-c{width:21.5em;height:auto;display:flex;flex-direction:column;background:radial-gradient(17em 13em at 50% 9.5em,rgba(201,164,92,.54),rgba(201,164,92,.16) 55%,rgba(201,164,92,0) 100%),#121214}' +
      '.bgys-st{position:relative;left:auto;top:auto;order:-1;width:19.5em;margin:3em auto 0}' +
      '.bgys-t{position:static;width:auto;padding:.9em 1.5em 1.5em;align-items:center;text-align:center}' +
      '.bgys-l{font-size:1em}.bgys-n{font-size:6.3em;margin-left:0}.bgys-s{font-size:1.45em}' +
      '.bgys-p{font-size:1.15em;margin-top:.85em}' +
      '.bgys-b{align-self:stretch;margin-top:1.2em;font-size:1.05em}.bgys-d{margin-top:.85em;font-size:.84em}.bgys-d span{display:block}' +
      '.bgys-x{top:-1.05em;right:-.45em;background:#18181A}' +
    '}' +
    '@media (prefers-reduced-motion:reduce){.bgys,.bgys *{animation:none!important;transition:none!important}}';
  var root, last;
  function close() {
    if (!root) return;
    var el = root; root = null;
    el.classList.remove('on'); setTimeout(function () { el.remove(); }, 380);
    document.removeEventListener('keydown', onKey, true);
    if (last && last.focus) { try { last.focus({ preventScroll: true }); } catch (e) {} }
  }
  function onKey(e) {
    if (!root) return;
    if (e.key === 'Escape') { e.stopPropagation(); close(); return; }
    if (e.key === 'Tab') {
      var f = root.querySelectorAll('button'), a = document.activeElement, i = Array.prototype.indexOf.call(f, a);
      e.preventDefault();
      f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus();
    }
  }
  function show() {
    if (document.querySelector('.bgys')) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var el = document.createElement('div'); el.className = 'bgys';
    el.innerHTML =
      '<div class="bgys-c" role="dialog" aria-modal="true" tabindex="-1" aria-label="' + (SG ? 'Bugün son gün. ' : '') + 'Yıl sonu indirimi uzatıldı: tüm kaplamalarda yüzde 20">' +
        '<div class="bgys-t">' +
          (SG ? '<div class="bgys-l bgys-sg"><i></i>' + (END - Date.now() <= 108e5 ? 'Son saatler' : 'Son 24 saat') + '</div>' : '<div class="bgys-l">Yoğun istek üzerine uzatıldı</div>') +
          '<div class="bgys-n">%20</div>' +
          '<div class="bgys-s">tüm kaplamalarda</div>' +
          '<div class="bgys-p">20–27 Aralık</div>' +
          '<button type="button" class="bgys-b">Alışverişe başla</button>' +
          (SG ? '<div class="bgys-d"><span class="bgys-cd">Bitmesine <b>' + hms() + '</b> kaldı</span><span>Bu gece 23:59\'da bitiyor. İndirim sepette otomatik uygulanır.</span></div>' : '<div class="bgys-d">27 Aralık Pazar gecesi bitiyor. <span>İndirim sepette otomatik uygulanır.</span></div>') +
        '</div>' +
        '<div class="bgys-st">' +
          '<img class="bgys-g" alt="Farklı desenlerde kaplanmış kamera, lens, gimbal ve aksiyon kameraları" src="' + B + 'sahne.webp" srcset="' + B + 'sahne-m.webp 800w, ' + B + 'sahne.webp 1354w" sizes="(max-width:899px) 84vw, 44vw">' +
          '<img class="bgys-dr" alt="" src="' + B + 'drone.webp" srcset="' + B + 'drone-m.webp 460w, ' + B + 'drone.webp 720w" sizes="(max-width:899px) 45vw, 24vw">' +
        '</div>' +
        '<button type="button" class="bgys-x" aria-label="Kapat"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg></button>' +
      '</div>';
    el.addEventListener('click', function (e) {
      if (e.target === el || (e.target.closest && e.target.closest('.bgys-x,.bgys-b'))) close();
    });
    var imgs = el.querySelectorAll('img'), left = imgs.length, done = false;
    function go() {
      if (done) return; done = true;
      if (!force) { try { sessionStorage.setItem(KEY, '1'); } catch (e) {} }
      root = el; last = document.activeElement;
      if (SG) { var cdb = el.querySelector('.bgys-cd b'); var iv = setInterval(function () { if (!document.body.contains(el)) { clearInterval(iv); return; } if (cdb) cdb.textContent = hms(); }, 1000); }
      document.body.appendChild(el);
      document.addEventListener('keydown', onKey, true);
      requestAnimationFrame(function () { requestAnimationFrame(function () {
        el.classList.add('on');
        try { el.firstChild.focus({ preventScroll: true }); } catch (e) {}
      }); });
    }
    function one() { if (--left <= 0) go(); }
    Array.prototype.forEach.call(imgs, function (im) {
      if (im.complete && im.naturalWidth) one();
      else { im.addEventListener('load', one); im.addEventListener('error', function () { im.style.display = 'none'; one(); }); }
    });
    setTimeout(go, 6000);
  }
  function start() { setTimeout(show, force ? 300 : 1400); }
  if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
})();
