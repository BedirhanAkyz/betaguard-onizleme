/* v77: mobil duzeltmeler.
   1) Arama/sepet panelindeki urun kartlari hover'da ikas'in acik gri zeminine (#F2F2F2) donuyordu, beyaz yazi kayboluyordu
      (mobilde dokununca takili kalan hover). Koyu zemin + altin kenar.
   3) Cerez seridi (z-index 2) urun galerisi/desen paneli (z 5) altinda kaliyor, yari saydam zemininden desenler okunuyordu.
   2) Kisa ekranli telefonlarda sepet cekmecesinde "Setini tamamla" blogu yer kapliyor, sepetteki urun listesi ~110px'e
      sikisiyordu (adet/sil dugmeleri gorunmuyordu). Kisa ekranda tavsiye 2 urune iner, liste en az 150px kalir. */
(function () {
  if (window.__bg43) return; window.__bg43 = 1;
  var css =
    '.bg-ck{z-index:9980!important}.bg-ck>div{background:#0E0E0F!important;border:1px solid #2A2720!important}' +
    '.bgovtop [class*="group_"]:hover{background-color:#18181A!important}' +
    '.bgovtop [class*="group_"]:hover *{color:inherit}' +
    '@media (max-width:760px) and (max-height:860px){' +
      '.bg26-cart-g>a:nth-child(n+3){display:none!important}' +
      '.bg26-cart{padding-top:10px!important;padding-bottom:10px!important}' +
    '}' +
    '@media (max-width:760px){.bgovtop .bg26-cart{flex:none!important}}';
  var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);

  /* sepet listesi kapsayicisi (bg26-cart'tan hemen onceki kaydirilabilir kutu) cok kuculmesin */
  function liste() {
    var c = document.querySelector('.bg26-cart'); if (!c || window.innerWidth > 760) return;
    var p = c.previousElementSibling;
    if (p && !p.hasAttribute('data-bg-sl') && getComputedStyle(p).overflowY === 'auto') { p.setAttribute('data-bg-sl', ''); p.style.minHeight = '150px'; }
  }
  var q = 0;
  function sch() { if (q) return; q = 1; setTimeout(function () { q = 0; try { liste(); } catch (e) {} }, 250); }
  function go() { new MutationObserver(sch).observe(document.body, { childList: true, subtree: true }); sch(); }
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
})();
