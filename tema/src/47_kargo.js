/* v74: /kargo-ucreti sayfasi. Ozel musterilere gonderilen 200 TL'lik kargo odemesi icin sade odeme sayfasi.
   Temanin urun blogu gizlenir (sokulmez); "Sepete ekle" onun kendi dugmesine tiklar. Baska sayfaya gecilince her sey geri alinir.
   Urun "dijital" oldugu icin odemede adres sorulmuyor: adres WhatsApp adiminda istenir. */
(function () {
  if (window.__bgKargo) return; window.__bgKargo = 1;
  var D = document, H = D.documentElement;
  function on() { return /^\/kargo-ucreti\/?$/.test(location.pathname); }
  var css =
    'html.bg-krg #app>div>.bg-krg-x,html.bg-krg #app>.bg-krg-x{position:absolute!important;left:0;top:0;width:100%;height:0!important;min-height:0!important;overflow:hidden!important;opacity:0!important;pointer-events:none!important}' +
    'html.bg-krg .bgys,html.bg-krg .bg45-cd{display:none!important}' +
    '.bgkr{box-sizing:border-box;max-width:1120px;margin:0 auto;padding:72px 24px 88px;color:#F2F0EB;font-family:Manrope,system-ui,sans-serif;text-align:left}' +
    '.bgkr *{box-sizing:border-box}.bgkr p,.bgkr h1,.bgkr h2,.bgkr ol{margin:0;padding:0}' +
    '.bgkr-g{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,440px);gap:72px;align-items:center}' +
    '.bgkr h1{font:italic 900 clamp(40px,5.2vw,64px)/1.02 Archivo,Manrope,sans-serif;letter-spacing:-.015em;color:#F2F0EB;text-wrap:balance}' +
    '.bgkr-d{margin-top:20px!important;max-width:44ch;font-size:17px;line-height:1.6;color:#B9B5AD}' +
    '.bgkr-p{margin-top:32px!important;font:800 44px/1 Archivo,Manrope,sans-serif;color:#E2C285;font-variant-numeric:tabular-nums}' +
    '.bgkr-a{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}' +
    'html .bgkr .bgkr-b{display:inline-flex;align-items:center;justify-content:center;min-height:54px;padding:0 34px;border-radius:999px;border:1.5px solid #E2C285;background:#E2C285;color:#141210;font:700 17px/1 Manrope,system-ui,sans-serif;text-decoration:none;cursor:pointer;transition:background .2s,transform .12s}' +
    'html .bgkr .bgkr-b:hover{background:#EDD29C}html .bgkr .bgkr-b:active{transform:scale(.98)}html .bgkr .bgkr-b[disabled]{opacity:.65;cursor:default}' +
    'html .bgkr .bgkr-w{background:transparent;color:#F2F0EB;border-color:rgba(242,240,235,.28);padding:0 26px}html .bgkr .bgkr-w:hover{background:rgba(242,240,235,.07)}' +
    'html .bgkr .bgkr-b:focus-visible{outline:2px solid #F2F0EB!important;outline-offset:3px!important;border-radius:999px!important}' +
    /* gonderi etiketi: sayfanin tek susu */
    '.bgkr-e{position:relative;background:#EFE9DC;color:#1A1712;border-radius:10px;transform:rotate(-2.5deg);box-shadow:0 30px 70px -20px rgba(0,0,0,.9),0 0 90px -10px rgba(201,164,92,.28);overflow:hidden}' +
    '.bgkr-e:before{content:"";display:block;height:10px;background:#C9A45C}' +
    '.bgkr-r{display:flex;justify-content:space-between;gap:20px;padding:18px 24px;border-bottom:1.5px solid #1A1712}' +
    '.bgkr-r>div{min-width:0}.bgkr-r span{display:block;font-size:13px;line-height:1.3;color:#6A6153}.bgkr-r b{display:block;margin-top:3px;font:800 19px/1.25 Archivo,Manrope,sans-serif;color:#1A1712}' +
    '.bgkr-r.t b{font:italic 900 27px/1 Archivo,Manrope,sans-serif;margin:0}.bgkr-r.t{align-items:center}.bgkr-r.t svg{width:40px;height:40px;flex:none}' +
    '.bgkr-r .s{text-align:right}' +
    '.bgkr-c{padding:22px 24px 24px}.bgkr-c svg{display:block;width:100%;height:64px}' +
    '.bgkr-s{list-style:none;counter-reset:k;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-top:76px!important;border-top:1px solid rgba(201,164,92,.35)}' +
    '.bgkr-s li{counter-increment:k;padding:24px 28px 0 0}.bgkr-s li+li{padding-left:28px;border-left:1px solid rgba(242,240,235,.09)}' +
    '.bgkr-s h2{font:800 18px/1.3 Archivo,Manrope,sans-serif;color:#F2F0EB}.bgkr-s h2:before{content:counter(k) ". ";color:#E2C285}' +
    '.bgkr-s p{margin-top:8px;font-size:15px;line-height:1.55;color:#A3A09A}' +
    '@media(max-width:860px){.bgkr{padding:36px 20px 64px}.bgkr-g{grid-template-columns:minmax(0,1fr);gap:44px}.bgkr-d{font-size:16px}.bgkr-p{margin-top:24px!important;font-size:40px}.bgkr-a .bgkr-b{width:100%}.bgkr-e{transform:rotate(-1.5deg);max-width:420px;width:94%;margin:0 auto}' +
    '.bgkr-s{grid-template-columns:minmax(0,1fr);margin-top:52px!important}.bgkr-s li,.bgkr-s li+li{padding:20px 0;border-left:0}.bgkr-s li+li{border-top:1px solid rgba(242,240,235,.09)}}' +
    '@media(prefers-reduced-motion:reduce){html .bgkr .bgkr-b{transition:none}}';
  var bars = '', x = 0, W = [3, 1, 2, 1, 1, 4, 1, 2, 3, 1, 1, 2, 4, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 4, 1, 1, 2, 1, 3, 1, 2, 2, 1, 4, 1, 3, 1, 1, 2, 1, 4, 2, 1, 3, 1, 2, 1, 1, 3, 2];
  for (var i = 0; i < W.length; i++) { if (!(i % 2)) bars += '<rect x="' + x + '" width="' + W[i] + '" height="20"/>'; x += W[i]; }
  function wa() {
    var a = D.querySelector('a.bg-wa[href],a[href*="wa.me"],a[href*="api.whatsapp"]'), m = a && /(?:wa\.me\/|phone=)\+?(\d{10,15})/.exec(a.href);
    return m ? 'https://wa.me/' + m[1] + '?text=' + encodeURIComponent('Merhaba, kargo ücretini ödedim.\nSipariş numaram: \nAd soyad: \nTeslimat adresi: ') : '';
  }
  function html() {
    var w = wa();
    return '<div class="bgkr-g"><div><h1>Kargo ücreti</h1>' +
      '<p class="bgkr-d">Betaguard ekibiyle konuştuğun gönderinin kargo bedeli. Üzerine ayrıca kargo ücreti eklenmez.</p>' +
      '<p class="bgkr-p">200 ₺</p><div class="bgkr-a"><button type="button" class="bgkr-b bgkr-k">Kargo ücretini öde</button>' +
      (w ? '<a class="bgkr-b bgkr-w" target="_blank" rel="noopener" href="' + w + '">WhatsApp’tan adresini yaz</a>' : '') + '</div></div>' +
      '<div class="bgkr-e" aria-hidden="true"><div class="bgkr-r t"><b>BETAGUARD</b><svg viewBox="0 0 40 40" fill="none" stroke="#1A1712" stroke-width="2.4" stroke-linejoin="round"><path d="M20 4 35 11.5v17L20 36 5 28.500v-17z"/><path d="M5 11.5 20 19l15-7.500M20 19v17M12.500 7.800l15 7.500v5"/></svg></div>' +
      '<div class="bgkr-r"><div><span>Gönderen</span><b>Betaguard, İzmir</b></div><div class="s"><span>Alıcı</span><b>Sen</b></div></div>' +
      '<div class="bgkr-r"><div><span>Kargo firması</span><b>Aras Kargo</b></div><div class="s"><span>Bedel</span><b>200 ₺</b></div></div>' +
      '<div class="bgkr-c"><svg viewBox="0 0 ' + x + ' 20" preserveAspectRatio="none" fill="#1A1712" shape-rendering="crispEdges">' + bars + '</svg></div></div></div>' +
      '<ol class="bgkr-s"><li><h2>Ödemeni yap</h2><p>Kargo ücreti sepetine eklenir, ödemeyi oradan tamamlarsın.</p></li>' +
      '<li><h2>Adresini yaz</h2><p>Ödeme sayfası adres sormaz. Sipariş numaranı ve teslimat adresini WhatsApp’tan gönder.</p></li>' +
      '<li><h2>Paketin yola çıksın</h2><p>Gönderini hazırlayıp Aras Kargo’ya teslim ediyoruz.</p></li></ol>';
  }
  function native() {
    var L = D.querySelectorAll('.bg-krg-x *');
    for (var i = L.length - 1; i >= 0; i--) if ((L[i].textContent || '').trim() === 'Sepete Ekle' && !L[i].closest('a') && !L[i].children.length && !/Çok Satanlar/.test((L[i].closest('.bg-krg-x') || {}).textContent.slice(0, 40))) return L[i];
    return null;
  }
  function mark() {
    var m = D.querySelector('#app>div'); if (!m) return null;
    var P = null, c = m.children, i;
    for (i = 0; i < c.length; i++) {
      var e = c[i]; if (e.classList.contains('bgkr') || i === 0) continue;
      if (!P) P = e;
      if (!e.classList.contains('bg-krg-x') && !e.querySelector('footer') && !/Mesafeli Satış|Gizlilik ve Çerez|KVKK/i.test(e.textContent || '')) e.classList.add('bg-krg-x');
    }
    var R = D.querySelectorAll('#app>*')  /* yorum eklentisi golge agacta: metni bos gorunur */; for (i = 0; i < R.length; i++) if (R[i] !== m && !(R[i].textContent || '').trim()) R[i].classList.add('bg-krg-x');
    return P;
  }
  function run() {
    var S = D.querySelector('.bgkr');
    if (!on()) { if (H.classList.contains('bg-krg')) { H.classList.remove('bg-krg'); if (S) S.remove(); var X = D.querySelectorAll('.bg-krg-x'); for (var j = 0; j < X.length; j++) X[j].classList.remove('bg-krg-x'); } return; }
    if (!D.getElementById('bg-krg-css')) { var st = D.createElement('style'); st.id = 'bg-krg-css'; st.textContent = css; D.head.appendChild(st); }
    var P = mark(); if (!P) return;
    if (!S && native()) {
      S = D.createElement('section'); S.className = 'bgkr'; S.innerHTML = html(); P.parentNode.insertBefore(S, P);
      H.classList.add('bg-krg');
      S.querySelector('.bgkr-k').addEventListener('click', function () {
        var n = native(), b = this; if (!n) return; n.click(); b.disabled = true; b.textContent = 'Ekleniyor…';
        setTimeout(function () { b.disabled = false; b.textContent = 'Kargo ücretini öde'; }, 2200);
      });
    }
  }
  var q = 0; function sch() { if (q) return; q = 1; setTimeout(function () { q = 0; try { run(); } catch (e) {} }, 120); }
  function go() { sch(); new MutationObserver(sch).observe(D.body, { childList: true, subtree: true }); }
  if (D.body) go(); else D.addEventListener('DOMContentLoaded', go);
})();
