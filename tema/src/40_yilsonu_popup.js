/* v63: yil sonu kampanyasi giris ekrani (1-15 Aralik 2026). Oturum basina bir kez, odeme/hesap sayfalarinda gosterilmez. */
(function () {
  if (!window.BG_YS || window.__bgYsPop) return; window.__bgYsPop = 1;
  if (/^\/(checkout|account|cart)/.test(location.pathname)) return;
  var KEY = 'bg_ys_pop';
  try { if (sessionStorage.getItem(KEY)) return; } catch (e) {}
  var IMG = 'https://cdn.jsdelivr.net/gh/BedirhanAkyz/betaguard-onizleme@2b63a31a0b84953d10b457f2ace5465670d31a78/img/site/yilsonu-popup.webp';
  var css = '.bgys{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(6,6,7,.78);opacity:0;transition:opacity .35s ease;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}' +
    '.bgys.on{opacity:1}.bgys-c{position:relative;width:min(420px,86vw);transform:translateY(18px) scale(.97);transition:transform .45s cubic-bezier(.2,.8,.2,1)}.bgys.on .bgys-c{transform:none}' +
    '.bgys-c img{display:block;width:100%;height:auto;max-height:74vh;object-fit:contain;border-radius:22px;border:1px solid rgba(201,164,92,.55);box-shadow:0 30px 80px rgba(0,0,0,.6)}' +
    '.bgys-x{position:absolute;top:-14px;right:-14px;width:40px;height:40px;border-radius:50%;border:1px solid rgba(201,164,92,.6);background:#141416;color:#F2F0EB;font:600 22px/1 system-ui;cursor:pointer;display:flex;align-items:center;justify-content:center}' +
    '.bgys-b{display:block;margin:14px auto 0;padding:15px 22px;border:0;border-radius:999px;background:#E2C285;color:#0E0E10;font:700 16px/1.1 Manrope,Inter,system-ui,sans-serif;cursor:pointer;width:100%}' +
    '.bgys-n{margin-top:10px;text-align:center;color:#8E8A83;font:500 13px/1.4 Manrope,Inter,system-ui,sans-serif}';
  function close(el) { try { sessionStorage.setItem(KEY, '1'); } catch (e) {} el.classList.remove('on'); setTimeout(function () { el.remove(); }, 350); document.removeEventListener('keydown', onKey); }
  var root;
  function onKey(e) { if (e.key === 'Escape' && root) close(root); }
  function show() {
    if (document.querySelector('.bgys')) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    root = document.createElement('div'); root.className = 'bgys'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', 'Yıl sonu indirimi');
    root.innerHTML = '<div class="bgys-c"><button type="button" class="bgys-x" aria-label="Kapat">×</button>' +
      '<img src="' + IMG + '" alt="Yıl sonu indirimi: tüm kaplamalarda %25, 3 ve üzeri kaplamada %30, 1–15 Aralık">' +
      '<button type="button" class="bgys-b">Desenleri keşfet</button><div class="bgys-n">İndirim sepette otomatik uygulanır · 15 Aralık\'a kadar</div></div>';
    root.addEventListener('click', function (e) {
      if (e.target === root || e.target.classList.contains('bgys-x') || e.target.classList.contains('bgys-b')) close(root);
    });
    document.addEventListener('keydown', onKey);
    var img = root.querySelector('img');
    function go() { document.body.appendChild(root); requestAnimationFrame(function () { root.classList.add('on'); }); root.querySelector('.bgys-b').focus({ preventScroll: true }); }
    if (img.complete) go(); else { img.onload = go; img.onerror = function () {}; }
  }
  function start() { setTimeout(show, 1400); }
  if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
})();
