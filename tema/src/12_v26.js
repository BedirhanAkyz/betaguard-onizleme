/* v26: cihaz bazli ilanlar - cihaz sayfasi, Setini tamamla, cihaz secici, kategori marka cipleri, populer cihazlar, eski urun yonlendirme */
(function(){
  if (window.__bgV26) return; window.__bgV26 = 1;
  var D = __DEVICES__;
  var CDN = 'https://cdn.jsdelivr.net/gh/BedirhanAkyz/betaguard-onizleme@__SHA__/img/';
  var WA = 'https://wa.me/905353211911';
  var TYPE = { K: 'Kamera', L: 'Lens', D: 'Drone', A: 'Aksiyon Kamera', G: 'Gimbal' };
  var DESEN = ['Line Black','Line White','Line Navy','Line Blue','Line Cyan','Line Red','Tactical Black','Tactical Grey','Tactical Green','Tactical Blue','Tactical Red','Carbon','Royal Black','Royal Navy','Royal Gold','Mono Black','Mono White','Mono Red','Mono Blue','Mono Green','Mono Yellow','Mono Orange','Mono Pink','Mono Brown','Topografik Black','Topografik White','Topografik Navy','Topografik Blue','Topografik Green','Topografik Red','Nexus White','Nexus Blue','Nexus Cyan','Nexus Red','Hexagonal Silver','Hexagonal Blue','Hexagonal Green','Hexagonal Red','Lego'];
  function slug(s){ return String(s).normalize('NFKD').replace(/[̀-ͯ]/g,'').replace(/ı/g,'i').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''); }
  var DSLUG = {}; DESEN.forEach(function(n){ DSLUG[slug(n)] = n; });
  /* alt kategoriler: ikas'ta gercek sayfasi olanlar duz slug (SEO icin ayri URL), olmayanlar kok#marka (ayni sayfada filtre) */
  var CATS = {
    K: { root: 'kamera', subs: [['Sony','sony-kamera'],['Canon','canon-kamera'],['Nikon','nikon-kamera'],['Fujifilm','fujifilm-kamera'],['Panasonic','panasonic-kamera']] },
    L: { root: 'lens', subs: [['Sony','sony-lens'],['Canon','canon-lens'],['Nikon','nikon-lens'],['Fujifilm','fujifilm-lens'],['Sigma','sigma-lens']] },
    D: { root: 'drone', subs: [['DJI','dji-drone']] },
    A: { root: 'aksiyon-kamera', subs: [['DJI Osmo','dji-osmo'],['GoPro','aksiyon-kamera#gopro'],['Insta360','aksiyon-kamera#insta360']] },
    G: { root: 'gimbal', subs: [['DJI','gimbal#dji'],['Zhiyun','gimbal#zhiyun']] }
  };
  var TURCAT = { 'Kamera': '/kamera', 'Lens': '/lens', 'Drone': '/drone', 'Aksiyon Kamera': '/aksiyon-kamera', 'Gimbal': '/gimbal' };
  var BYSLUG = {}, BYKEY = {};
  D.forEach(function(d){ d = { s: d[0], t: d[1], b: d[2], m: d[3], p: d[4], f: d[5] }; BYSLUG[d.s] = d; BYKEY[(d.b + '|' + d.m).toLowerCase()] = d; d.key = searchKey(d); });
  var ALL = Object.keys(BYSLUG).map(function(k){ return BYSLUG[k]; });

  function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(n){ return Number(n).toLocaleString('tr-TR') + ' ₺'; }
  /* sonradan eklenen cihazlar: gorseller yeni commit'te, GitHub raw'dan */
  var XB = { 'drone-dji-flip': 'https://raw.githubusercontent.com/BedirhanAkyz/betaguard-onizleme/ab4a71d5c7c9b1786f5107a2dcc3abda98e0dd0e/img/' };
  /* v57: cihaz gorselleri kucuk agacli commit'lerde (araclar/gorsel_parca.py, "gorsel-parca" dali). Buyuk agacli commit'te
     jsDelivr her 6 istekten birine "Package size exceeded" (403) donuyordu; kucuk agacta donmuyor, 40 haneli SHA ile yanit kalici.
     GP = parca commit'leri, GI = her cihazin parca harfi (devices.json sirasiyla). Parcasi olmayan klasor eski tabana duser. */
  var GP = __GP_SHAS__, GI = '__GP_IDX__', GA = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ', GPOK = {};
  D.forEach(function(d, i){ var k = GI ? GA.indexOf(GI.charAt(i)) : -1; if (k >= 0 && GP[k]) { XB[d[5]] = 'https://cdn.jsdelivr.net/gh/BedirhanAkyz/betaguard-onizleme@' + GP[k] + '/img/'; GPOK[d[5]] = 1; } });
  window.__bgXB = XB;
  function base(f){ return XB[f] || CDN; }
  function img(d, desen){ return base(d.f) + d.f + '/' + (desen || 'line-black') + '.webp'; }
  /* kart kucuk gorseli: kapak desenleri icin 400px onizleme (img/<ds>/t/), yoksa tam boy */
  var THUMB = {}; ['royal-gold','tactical-blue','line-cyan','hexagonal-red','topografik-navy','nexus-cyan','carbon','royal-navy','tactical-green','line-red','hexagonal-blue','nexus-red','topografik-red','tactical-red','royal-black','hexagonal-green','line-black'].forEach(function(k){ THUMB[k] = 1; });
  /* v51: en cok satan iki desenin (Tactical Black, Tactical Grey) onizlemeleri ayri, kucuk agacli bir commit'te ("kapak-onizleme" dali,
     araclar/kapak_onizleme.py ile uretildi). Kucuk agac jsDelivr'in 50 MB paket sinirinin altinda kaldigi icin hemen ve sorunsuz sunulur. */
  var THUMB2 = { 'tactical-black': 1, 'tactical-grey': 1 }, TCDN = 'https://cdn.jsdelivr.net/gh/BedirhanAkyz/betaguard-onizleme@7fbfc2c9/img/';
  /* v57: parca commit'lerinde Tactical Black / Grey onizlemeleri de ayni klasorde (t/) */
  function timg(d, desen){ desen = desen || 'line-black'; return THUMB2[desen] ? (GPOK[d.f] ? XB[d.f] : TCDN) + d.f + '/t/' + desen + '.webp' : THUMB[desen] ? base(d.f) + d.f + '/t/' + desen + '.webp' : img(d, desen); }
  function tattr(d, desen){ return 'src="' + timg(d, desen) + '" width="400" height="400" onerror="this.onerror=null;this.src=\'' + img(d, desen) + '\'"'; }
  /* v51: tukenen desenler (BG_TUKENDI) kapak / vitrin olarak kullanilmaz; kapaklar satis verisine gore agirlikli.
     Kasim 2026 siparis + sepet verisi: Tactical Black, Royal Black, Royal Gold, Tactical Grey, Tactical Red one cikiyor. */
  var OUT = {};
  (function(){
    var l = window.BG_TUKENDI, now = Date.now();
    (Array.isArray(l) ? l : []).forEach(function(x){
      var nm = x, on = true;
      if (Array.isArray(x)) { nm = x[0]; var t = Date.parse(String(x[1] || '').replace(/(T\d\d:\d\d)$/, '$1:00+03:00')); on = isNaN(t) || now >= t; }
      if (on && nm) OUT[slug(nm)] = 1;
    });
  })();
  function isOut(s){ return !!OUT[s]; }
  var BEST = ['tactical-black','royal-gold','royal-black','tactical-grey','tactical-red'].filter(function(s){ return !OUT[s]; });
  var COVN = 0;
  var COVERS = ['royal-gold','tactical-black','line-cyan','royal-black','hexagonal-red','tactical-grey','topografik-navy','nexus-cyan','carbon','royal-navy','tactical-red','line-red','hexagonal-blue','nexus-red','tactical-green','topografik-red']
    .map(function(s){ return OUT[s] ? (BEST[(COVN++) % (BEST.length || 1)] || 'line-black') : s; });   /* tukenenin yerine en cok satanlar, sirayla */
  function cover(d){ return COVERS[ALL.indexOf(d) % COVERS.length]; }
  /* vitrin listesi (ana sahne cipleri, set olusturucu, karsilastirma, test onerisi): tukenen desenin yerine en cok satanlardan
     listede olmayan ve iki komsusuyla ayni seriden olmayan gelir; liste uzunlugu degismez */
  function fam(s){ return String(s || '').split('-')[0]; }
  function feat(list){
    var spare = BEST.concat(['tactical-green','royal-navy','nexus-red','line-black','topografik-red','hexagonal-blue','mono-yellow'], Object.keys(DSLUG)).filter(function(s, i, a){ return a.indexOf(s) === i && list.indexOf(s) < 0 && !OUT[s]; });
    var out = list.slice();
    for (var i = 0; i < out.length; i++) {
      if (!OUT[out[i]] || !spare.length) continue;
      var k = 0;
      for (var j = 0; j < spare.length; j++) if (fam(spare[j]) !== fam(out[i - 1]) && fam(spare[j]) !== fam(out[i + 1])) { k = j; break; }
      out[i] = spare.splice(k, 1)[0];
    }
    return out;
  }
  /* 12 vitrin deseni: ilk sirada marka rengi (Royal Gold), en cok satanlar agirlikli, kalan serilerden birer desen */
  var FEATURED = feat(['royal-gold','tactical-black','topografik-navy','royal-black','nexus-cyan','tactical-grey','hexagonal-red','line-cyan','mono-white','carbon','line-red','mono-orange']);
  /* arama paneli kapaklari: yarisi en cok satanlar, yarisi diger serilerden; her sayfa acilisinda diger seriler doner */
  /* diger seriler: once 400px onizlemesi olan renkler (panel hizli acilsin); Mono ve Lego'nun onizlemesi yok, tam boy gelir */
  var SERI = [['line-cyan','line-red','line-black'],['nexus-red','nexus-cyan'],['hexagonal-red','hexagonal-green','hexagonal-blue'],['topografik-navy','topografik-red'],['mono-white','mono-yellow','mono-orange'],['lego'],['carbon']];
  var SEED = Math.floor(Math.random() * 1000);
  function mix(n, seed){
    seed = seed == null ? SEED : seed;
    /* en cok satanlar sirasi: ilk kart bir Royal (Tactical Black kucuk gorselde duz siyah gorunuyor, ilk kartta sonuk kaliyor),
       ikinci sirada Tactical Black, sonra digerleri; iki Royal ve kalan Tactical'lar sayfa acilisina gore yer degistirir */
    var roy = BEST.filter(function(s){ return fam(s) === 'royal'; }), tac = BEST.filter(function(s){ return fam(s) !== 'royal'; }), b = [], i;
    if (seed % 2) { roy.reverse(); tac = tac.slice(0, 1).concat(tac.slice(1).reverse()); }
    while (roy.length || tac.length) { if (roy.length) b.push(roy.shift()); if (tac.length) b.push(tac.shift()); }
    var ser = SERI.map(function(a){ return a.filter(function(s){ return !OUT[s]; }); }).filter(function(a){ return a.length; });
    var out = [], bi = 0, oi = 0;
    for (i = 0; i < n; i++) {
      if ((i % 2 === 0 || !ser.length) && b.length) out.push(b[bi++ % b.length]);
      else if (ser.length) { var a = ser[(oi + seed) % ser.length]; out.push(a[(Math.floor(oi / ser.length) + (seed % 3 === 2 ? 1 : 0)) % a.length]); oi++; }
      else out.push('line-black');
    }
    return out;
  }
  function setCover(c, href){
    var dv = BYSLUG[href.split('?')[0].replace(/^\/|\/$/g, '')]; if (!dv) return href;
    var cv = cover(dv), url = img(dv, cv), nh = '/' + dv.s + '?desen=' + cv;
    [].forEach.call(c.querySelectorAll('a[href]'), function(a){ var h = a.getAttribute('href'); if (h && h.split('?')[0].replace(/\/$/, '') === '/' + dv.s && h !== nh) a.setAttribute('href', nh); });
    [].forEach.call(c.querySelectorAll('img'), function(im){
      if (im.closest('.bg26-cnt')) return;
      if (im.getAttribute('src') !== url) { im.removeAttribute('srcset'); im.removeAttribute('sizes'); im.setAttribute('src', url); im.style.objectFit = 'contain'; }
      var pc = im.parentElement; if (pc && pc.tagName === 'PICTURE') [].forEach.call(pc.querySelectorAll('source'), function(so){ so.remove(); });
    });
    return nh;
  }
  function cur(){ return BYSLUG[location.pathname.replace(/^\/|\/$/g, '')] || null; }
  function curDesen(){ var m = /[?&]desen=([a-z0-9-]+)/.exec(location.search); return m && DSLUG[m[1]] ? m[1] : 'line-black'; }
  /* not: roman() dosyanin basinda (cihaz listesi kurulurken) cagrilir; bu yuzden tablo fonksiyonun icinde, disaridaki bir var'a bagli degil */
  function roman(s){ var R = { ii: '2', iii: '3', iv: '4', v: '5', vi: '6', vii: '7' }; return s.replace(/\b(vii|vi|iv|v|iii|ii)\b/g, function(r){ return R[r]; }); }
  function searchKey(d){
    var n = (d.b + ' ' + d.m + ' ' + (d.t === 'L' ? 'lens objektif' : TYPE[d.t])).toLowerCase();
    var r = roman(n.replace(/\bmark\s*/g, ''));
    var c = r.replace(/[^a-z0-9]/g, '');
    var m = r.replace(/\s+(\d)\b/g, 'm$1').replace(/[^a-z0-9]/g, '');
    return n + ' ' + r + ' ' + c + ' ' + m;
  }
  /* v51 arama: kelime basi eslesmesi ("neo" artik "caNON EOs" icinde eslesmez), bitisik yazimlar ("x100vi", "a7cii", "rx100m7"),
     dolgu kelimeleri ("a7 iv kaplama", "sony lens skin") ve desen adiyla arama ("royal gold", "a7 iv tactical", "kirmizi"). */
  var STOPW = {}; 'kaplama kaplamasi kaplamalari kaplamalar skin skins sticker stiker wrap folyo icin fiyat fiyati fiyatlari betaguard model modeli'.split(' ').forEach(function(w){ STOPW[w] = 1; });
  function fold(s){ return String(s == null ? '' : s).normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/\u0131/g, 'i').toLowerCase(); }
  function words(s){ return s.split(/[^a-z0-9]+/).filter(Boolean); }
  function unmark(t){ return t.replace(/\bm(?:ar)?k\.?\s*(?=(?:\d|vii|vi|iv|v|iii|ii)\b)/g, ' ').replace(/\bmark\b/g, ' '); }
  function gsplit(t){ return t.replace(/(\d)(vii|vi|iv|v|iii|ii)\b/g, '$1 $2').replace(/\b([a-z]+\d+[a-z])(vii|vi|iv|v|iii|ii)\b/g, '$1 $2'); }
  function variant(ws){
    var str = '', a = {}, w0 = {};
    ws.forEach(function(w){ a[str.length] = 1; w0[str.length] = 1; var m = /^[a-z]+(?=\d)/.exec(w); if (m) a[str.length + m[0].length] = 1; str += w; });
    return { s: str, a: a, w: w0 };
  }
  function index(d){
    if (d.ix) return d.ix;
    var n = fold(d.b + ' ' + d.m + ' ' + (d.t === 'L' ? 'lens objektif' : TYPE[d.t])).replace(/(\d)[.,](\d)/g, '$1$2'), n1 = gsplit(n), r = roman(unmark(n1));
    var list = [words(n), words(n1), words(r), words(r).map(function(w){ return /^\d$/.test(w) ? 'm' + w : w; }), words(r.replace(/\b(oss|usm|stm)\b/g, ' '))], seen = {}, out = [];
    if (/\bosmo mobile\b/.test(r)) list.push(words(r.replace(/\bosmo mobile\b/, 'om')));   /* yaygin kisaltma: "om 8" */
    list.forEach(function(ws){ var k = ws.join(' '); if (!seen[k]) { seen[k] = 1; out.push(variant(ws)); } });
    return (d.ix = out);
  }
  function isNum(c){ return c >= '0' && c <= '9'; }
  /* 2: kelime basinda (ya da "a6700" -> "6700" gibi harften sonraki rakamda) baslayan eslesme; birden cok kelimeye yayiliyorsa
        ("zve10" = zv+e10, "70200" = 70+200mm) kelime sonunda ya da rakam/harf gecisinde bitmeli ("z8", "Z 85mm" ile eslesmesin).
     1: kelime icinde ama ayirt edici (3+ karakter, rakamli: "6700"); 0: yok */
  function lvl(d, t){
    var ix = index(d), best = 0;
    for (var i = 0; i < ix.length; i++) {
      var str = ix[i].s, p = str.indexOf(t);
      while (p >= 0) {
        if (ix[i].a[p]) {
          var e = p + t.length, cross = false;
          for (var k = p + 1; k < e; k++) if (ix[i].w[k]) { cross = true; break; }
          if (!cross || e >= str.length || ix[i].w[e] || isNum(str.charAt(e - 1)) !== isNum(str.charAt(e))) return 2;
        }
        if (t.length >= 3 && /\d/.test(t)) best = 1;
        p = str.indexOf(t, p + 1);
      }
    }
    return best;
  }
  function qtoks(q, split){
    var t = unmark(fold(q)).replace(/(\d)[.,](\d)/g, '$1$2');
    if (split) t = roman(gsplit(t));
    return words(t).filter(function(w){ return !STOPW[w]; });
  }
  function match(q, type, split){
    var toks = qtoks(q, split); if (!toks.length) return null;
    var strict = [], loose = [];
    ALL.forEach(function(d){
      if (type && d.t !== type) return;
      var mn = 2;
      for (var i = 0; i < toks.length && mn; i++) mn = Math.min(mn, lvl(d, toks[i]));
      if (mn === 2) strict.push(d); else if (mn === 1) loose.push(d);
    });
    return { strict: strict, loose: loose };
  }
  function find(q, type){
    var a = match(q, type, false), b = match(q, type, true);
    if (!a && !b) return ALL.filter(function(d){ return !type || d.t === type; });   /* bos ya da yalniz dolgu kelimesi: hepsi */
    var pick = [], got = {};
    function add(l){ l.forEach(function(d){ if (!got[d.s]) { got[d.s] = 1; pick.push(d); } }); }
    if (a) add(a.strict); if (b) add(b.strict);
    if (!pick.length) { if (a) add(a.loose); if (b) add(b.loose); }
    if (!pick.length) {   /* "hero12", "gopro12": harf-rakam sinirindan bolup bir kez daha dene */
      var q2 = String(q).replace(/([A-Za-z])(\d)/g, '$1 $2').replace(/(\d)([A-Za-z])/g, '$1 $2');
      if (q2 !== q) { var c = match(q2, type, true); if (c) { add(c.strict); if (!pick.length) add(c.loose); } q = pick.length ? q2 : q; }
    }
    /* populerlik: kamera / lens / gimbalde satis ve bilinirlik sirasi (rank); drone ve aksiyon kamerada once cikis yili (en yeni model ustte) */
    var rk = typeof rank !== 'function' ? function(){ return 0; } : function(d){ return (d.t === 'D' || d.t === 'A') && typeof yr === 'function' ? (yr(d) - 2000) * 10 + rank(d) / 10 : rank(d); };
    var rs = pick.map(function(d, i){ return [rel(d, q), rk(d), i, d]; }), top = -1e9;
    rs.forEach(function(x){ if (x[0] > top) top = x[0]; });
    if (top >= 600) rs = rs.filter(function(x){ return x[0] >= 0; });   /* net eslesme varsa zayif eslesmeleri gosterme */
    /* sira: once alaka kademesi (tam ad > tum kelimeler > ad basi > kelime basi); ayni kademede en iyi eslesmeyle ayni turdeki
       cihazlar once ("mini" -> once dronelar, sonra RS Mini gimballer; "24-70" -> lensler), sonra populerlik (en cok satanlar),
       en son ad yakinligi. Boylece "24-70" aramasinda kisa adli lens degil en cok satilan Sony GM II ilk siraya gelir. */
    function tier(v){ return v > 900 ? 4 : v > 700 ? 3 : v > 500 ? 2 : v > 200 ? 1 : 0; }
    var bestT = '', bestV = -1e9;
    rs.forEach(function(x){ if (x[0] > bestV) { bestV = x[0]; bestT = x[3].t; } });
    if (bestV === 900) bestT = '';   /* yalniz marka yazildi ("sony"): tur onceligi yok, dogrudan populerlik */
    rs.sort(function(x, y){ return tier(y[0]) - tier(x[0]) || (y[3].t === bestT ? 1 : 0) - (x[3].t === bestT ? 1 : 0) || y[1] - x[1] || y[0] - x[0] || x[2] - y[2]; });
    return rs.map(function(x){ return x[3]; });
  }
  function nrm(s){ return roman(gsplit(unmark(fold(s)).replace(/(\d)[.,](\d)/g, '$1$2'))).replace(/[^a-z0-9]+/g, ' ').trim(); }
  /* alaka: 1000 tam ad; 800 her kelime modelde tam bir kelime; 600 adin basi; 300 her kelime bir kelimenin basi; yoksa eksi */
  function rel(d, q){
    var r = rel1(nrm(d.m), d, q);
    if (/osmo mobile/i.test(d.m)) r = Math.max(r, rel1(nrm(d.m.replace(/osmo mobile/i, 'OM')), d, q) - 1);   /* "om 8" */
    return r;
  }
  function rel1(m, d, q){
    var b = nrm(d.b).replace(/ /g, '');
    var bq = nrm(q).split(' ').filter(function(w){ return w && !STOPW[w] && !/^(kamera|lens|objektif|drone|gimbal|aksiyon)$/.test(w); }).join(' ');
    bq = bq.replace(new RegExp('^' + b + '\\b\\s*'), '').trim();
    if (!bq) return 900;   /* yalniz marka / tur yazilmis: markanin kendi urunleri, populerlik sirasiyla */
    var mc = m.replace(/ /g, ''), qc = bq.replace(/ /g, '');
    /* ad basindaki seri on eki atlanir: kamerada "EOS / Alpha / Osmo", lenste odak uzakligindan onceki her sey ("FE", "RF", "NIKKOR Z", "AT-X") */
    var mw = d.t === 'L' ? m.replace(/^[a-z ]+(?=\d)/, '') : m.replace(/^(eos|alpha|lumix( dc| dmc)?|osmo|hero) /, ''), mwc = mw.replace(/ /g, '');
    if (mc === qc || mwc === qc) return 1000 - m.length;
    var ws = m.split(' '), qt = bq.split(' ');
    /* tum kelimeler modelde tam kelime ve arama modelin ilk kelimesiyle basliyor ("r5" -> "R5 Mark II"; ama "fx" -> "Tokina ... Pro FX" degil) */
    if ((qt[0] === ws[0] || qt[0] === mw.split(' ')[0]) && qt.every(function(t){ return t.length > 1 && ws.indexOf(t) >= 0; })) return 800 - m.length;
    if (mc.indexOf(qc) === 0 || mwc.indexOf(qc) === 0) return 600 - m.length;
    var all = qt.every(function(t){ return ws.some(function(w){ return w.indexOf(t) === 0 || w.replace(/^[a-z]+(?=\d)/, '').indexOf(t) === 0; }); });
    return (all ? 300 : -100) - m.length;
  }
  /* desen adiyla arama */
  var SERW = { royal: 'royal', tactical: 'tactical', taktik: 'tactical', kamuflaj: 'tactical', camo: 'tactical', line: 'line', mono: 'mono', topografik: 'topografik', topographic: 'topografik', nexus: 'nexus', hexagonal: 'hexagonal', altigen: 'hexagonal', lego: 'lego', carbon: 'carbon', karbon: 'carbon' };
  var COLW = { black: 'black', siyah: 'black', white: 'white', beyaz: 'white', navy: 'navy', lacivert: 'navy', blue: 'blue', mavi: 'blue', cyan: 'cyan', turkuaz: 'cyan', red: 'red', kirmizi: 'red', grey: 'grey', gray: 'grey', gri: 'grey', green: 'green', yesil: 'green', gold: 'gold', altin: 'gold', yellow: 'yellow', sari: 'yellow', orange: 'orange', turuncu: 'orange', pink: 'pink', pembe: 'pink', brown: 'brown', kahverengi: 'brown', silver: 'silver', gumus: 'silver' };
  function patSort(l){ return l.slice().sort(function(x, y){ return (OUT[x] ? 1 : 0) - (OUT[y] ? 1 : 0) || (BEST.indexOf(x) < 0 ? 9 : BEST.indexOf(x)) - (BEST.indexOf(y) < 0 ? 9 : BEST.indexOf(y)); }); }
  function patQ(q, colorOnly){
    var toks = words(fold(q)).filter(function(w){ return !STOPW[w]; }), ser = null, col = null, rest = [];
    toks.forEach(function(t){ if (!ser && SERW[t]) ser = SERW[t]; else if (!col && COLW[t]) col = COLW[t]; else rest.push(t); });
    var keys = Object.keys(DSLUG), pats;
    if (ser) {
      pats = keys.filter(function(k){ return k === ser || k.indexOf(ser + '-') === 0; });
      if (col && pats.indexOf(ser + '-' + col) >= 0) pats = [ser + '-' + col];
    } else if (colorOnly && col) pats = keys.filter(function(k){ return k.split('-')[1] === col; });
    else return null;
    return pats.length ? { pats: patSort(pats), rest: rest.join(' ') } : null;
  }
  /* -> { list: cihazlar, pats: desen araması ise desenler, blank: anlamli kelime yok } */
  /* drone altinda uc alt tur: drone / gozluk / kumanda (sayfa cipleri, menu satirlari ve arama ayni ayrimi kullanir) */
  var KINDS = { drone: ['Drone', 'Drone'], gozluk: ['Gözlük', 'Drone Gözlüğü'], kumanda: ['Kumanda', 'Drone Kumandası'] };
  function kindOf(d){ return d.t !== 'D' ? '' : /Goggles/.test(d.m) ? 'gozluk' : /^RC|Remote Controller/.test(d.m) ? 'kumanda' : 'drone'; }
  /* v84: drone / gimbal / aksiyon kamerada gorselli seri kartlari. [id, ad, baslik, test, kart cihazi] */
  var GRP = {
    D: [['mini', 'Mini ve Flip', 'DJI Mini ve Flip', function(d){ return kindOf(d) === 'drone' && /^(Mini|Mavic Mini|Flip|Lito)/.test(d.m); }, 'Mini 5 Pro', 'royal-gold'],
        ['air', 'Air', 'DJI Air', function(d){ return kindOf(d) === 'drone' && /^(Air|Mavic Air)/.test(d.m); }, 'Air 3S', 'tactical-green'],
        ['mavic', 'Mavic', 'DJI Mavic', function(d){ return kindOf(d) === 'drone' && /^Mavic (Pro|\d)/.test(d.m); }, 'Mavic 4 Pro', 'line-red'],
        ['fpv', 'Avata ve Neo', 'DJI Avata ve Neo', function(d){ return kindOf(d) === 'drone' && /^(Avata|Neo)/.test(d.m); }, 'Avata 2', 'tactical-blue'],
        ['diger', 'Phantom ve diğer', 'Phantom, Inspire, Spark ve Tello', function(d){ return kindOf(d) === 'drone' && /^(Phantom|Inspire|Spark|Tello)/.test(d.m); }, 'Phantom 4 / 4 Pro', 'royal-navy'],
        ['gozluk', 'Gözlük', 'Drone Gözlüğü', function(d){ return kindOf(d) === 'gozluk'; }, 'Goggles 3', 'nexus-red'],
        ['kumanda', 'Kumanda', 'Drone Kumandası', function(d){ return kindOf(d) === 'kumanda'; }, 'RC 2', 'topografik-white']],
    G: [['rs', 'DJI RS', 'DJI RS', function(d){ return d.b === 'DJI' && /^RS/.test(d.m); }, 'RS 5', 'line-white'],
        ['ronin', 'DJI Ronin', 'DJI Ronin', function(d){ return d.b === 'DJI' && /^Ronin/.test(d.m); }, 'Ronin-S', 'tactical-red'],
        ['zhiyun', 'Zhiyun', 'Zhiyun', function(d){ return d.b === 'Zhiyun' && !/^Smooth/.test(d.m); }, 'Weebill S', 'nexus-cyan'],
        ['moza-feiyu', 'Moza ve Feiyu', 'Moza ve Feiyu', function(d){ return d.b === 'Moza' || d.b === 'Feiyu'; }, 'AirCross 2', 'royal-gold'],
        ['telefon', 'Telefon gimbalı', 'Telefon Gimbalı', function(d){ return /^(Osmo Mobile|OM |Smooth)/.test(d.m); }, 'Osmo Mobile 8', 'line-blue']],
    A: [['action', 'Osmo Action', 'DJI Osmo Action', function(d){ return d.b === 'DJI' && /^Osmo Action/.test(d.m); }, 'Osmo Action 6', 'lego'],
        ['pocket', 'Osmo Pocket', 'DJI Osmo Pocket', function(d){ return d.b === 'DJI' && /^Osmo Pocket/.test(d.m); }, 'Osmo Pocket 3', 'royal-gold'],
        ['osmo-360', 'Osmo 360 ve Nano', 'DJI Osmo 360 ve Nano', function(d){ return d.b === 'DJI' && /^Osmo (360|Nano)/.test(d.m); }, 'Osmo 360', 'nexus-red'],
        ['gopro', 'GoPro', 'GoPro', function(d){ return d.b === 'GoPro'; }, 'Hero 9 / 10 / 11 / 12 Black', 'tactical-blue'],
        ['insta360', 'Insta360 X', 'Insta360 X', function(d){ return d.b === 'Insta360' && /X\d/.test(d.m); }, 'X5', 'line-cyan'],
        ['insta360-diger', 'Insta360 Ace, GO, Luna', 'Insta360 Ace, GO ve Luna', function(d){ return d.b === 'Insta360' && !/X\d/.test(d.m); }, 'Ace Pro', 'carbon']]
  };
  function grpOf(t, id){ return (GRP[t] || []).filter(function(x){ return x[0] === id; })[0] || null; }
  function inKind(d, t, id){ if (!id) return true; var g = grpOf(t, id); return g ? g[3](d) : kindOf(d) === id; }
  function kindOk(t, id){ return !!(grpOf(t, id) || t === 'D' && KINDS[id]); }
  function grpTiles(k, root, total){
    var L = ALL.filter(function(d){ return d.t === k; });
    return '<a href="/' + root + '" class="bg50-all on" data-kind=""><span class="im"><b>' + total + '</b></span><span class="nm">Tümü</span><small>' + total + ' model</small></a>' +
      GRP[k].map(function(g){
        var l = L.filter(g[3]); if (!l.length) return '';
        var d = l.filter(function(x){ return x.m === g[4]; })[0] || l[0];
        return '<a href="/' + root + '#' + g[0] + '" data-kind="' + g[0] + '"><span class="im"><img decoding="async" ' + tattr(d, g[5]) + ' alt="' + esc(g[2]) + ' kaplama"></span><span class="nm">' + esc(g[1]) + '</span><small>' + l.length + ' model</small></a>';
      }).join('');
  }
  function tyOf(d){ var k = kindOf(d); return k ? KINDS[k][0] : TYPE[d.t]; }
  /* "gozluk", "avata gozlugu", "dji kumanda royal gold": Turkce tur adi yazilinca o turun modelleri */
  function kindQ(q, type){
    if (type && type !== 'D') return null;
    var k = '', rest = words(fold(q)).filter(function(w){ var m = /^(gozlu[kg]|goggle$)/.test(w) ? 'gozluk' : /^kumanda/.test(w) ? 'kumanda' : ''; if (m) k = k || m; return !m; });
    if (!k) return null;
    var all = ALL.filter(function(d){ return kindOf(d) === k; }).sort(function(a, b){ return yr(b) - yr(a); }), px = patQ(rest.join(' '), true), rs = px ? px.rest : rest.join(' ');
    var l = rs && qtoks(rs, false).length ? find(rs, 'D').filter(function(d){ return kindOf(d) === k; }) : [];
    return { list: l.length ? l : all, pats: px ? px.pats : null, rest: 'x' };
  }
  function search(q, type){
    var kq = kindQ(q, type); if (kq) return kq;
    if (!qtoks(q, false).length) return { list: [], pats: null, blank: true };
    var px = patQ(q, false);
    if (!px) { var l = find(q, type); if (l.length) return { list: l, pats: null }; px = patQ(q, true); }
    if (!px) return { list: [], pats: null };
    return { list: px.rest ? find(px.rest, type) : [], pats: px.pats, rest: px.rest };
  }
  window.__bgIsDev = function(){ return !!cur(); };
  window.__bgDevices = ALL;

  /* ---------- css ---------- */
  var css = [
    /* urun karti: sade, tek tip gorsel karo */
    '.bg26-card-img{background:#fff!important;border-radius:16px!important;aspect-ratio:1/1;object-fit:contain!important;width:100%!important;height:auto!important;padding:0;box-sizing:border-box}',
    '.bg26-cnt{display:flex;width:100%;align-items:center;gap:6px;margin:4px 0 2px;font:600 11.5px/1.2 Manrope,sans-serif;color:#A9A59D}',
    '.bg26-cnt i{width:12px;height:12px;border-radius:50%;background:conic-gradient(#C9A45C,#2B6CB0,#C53030,#2F855A,#E2E8F0,#C9A45C);display:inline-block}',
    '.bg26-btn{background:#1A1A1D!important;border:1px solid #3A383F!important;border-radius:999px!important;cursor:pointer}',
    '.bg26-btn *{color:#F2F0EB!important}',
    '.bg26-btn:hover{border-color:#C9A45C!important}',
    '.bg26-hide{display:none!important}',
    /* marka cipleri */
    '.bg26-chips{display:flex;flex-wrap:wrap;justify-content:flex-start;gap:8px;margin:4px 0 12px}',
    '.bg26-chips a{display:inline-flex;align-items:center;gap:6px;padding:9px 16px;border:1px solid #2F2E33;border-radius:999px;background:#151517;color:#E7E4DE;text-decoration:none;font:600 13.5px/1 Manrope,sans-serif;transition:border-color .15s}',
    '.bg26-chips a:hover{border-color:#C9A45C}',
    '.bg26-chips a.on{background:#C9A45C;border-color:#C9A45C;color:#141210}',
    '.bg26-chips a small{font-size:11.5px;opacity:.7}',
    'html .bg26-bar.bg50-bar{display:block!important;height:auto!important;background:none!important;border:0!important;border-radius:0!important;overflow:visible!important;margin:6px 0 14px!important;padding:0!important}',
    '.bg50-h{margin:0 0 4px;font:500 13px/1.5 Manrope,sans-serif;color:#9C978E}.bg50-h a{color:#E2C285;font-weight:700;text-decoration:none}.bg50-h a:hover{text-decoration:underline}',
    '.bg26-chips.bg50{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);flex-wrap:nowrap;gap:12px;margin:0 0 14px}',
    'html .bg26-chips.bg50 a{display:flex;flex-direction:column;align-items:stretch;gap:0;padding:0 0 11px;border:1px solid #2A292E;border-radius:16px;background:#141416;color:#F2F0EB;overflow:hidden;text-align:center;transition:border-color .18s,transform .18s}',
    'html .bg26-chips.bg50 a:hover{border-color:#7A6740;transform:translateY(-2px)}',
    'html .bg26-chips.bg50 a:focus-visible{outline:2px solid #E2C285;outline-offset:2px}',
    'html .bg26-chips.bg50 a.on{border-color:#E2C285;background:#1B1912;box-shadow:0 0 0 1px #E2C285;color:#E2C285}',
    '.bg50 .im{display:flex;align-items:center;justify-content:center;aspect-ratio:1/1;background:#fff;overflow:hidden}',
    '.bg50 .im img{width:100%;height:100%;object-fit:contain;display:block;transform:scale(1.06);transition:transform .3s}.bg50 a:hover .im img{transform:scale(1.13)}',
    '.bg50 .bg50-all .im{background:linear-gradient(150deg,#2A2415,#141210)}.bg50 .bg50-all .im b{font:italic 900 40px/1 Archivo,Manrope,sans-serif;color:#E2C285}',
    '.bg50 .nm{display:flex;align-items:center;justify-content:center;min-height:36px;margin-top:9px;padding:0 8px;font:700 14px/1.25 Manrope,sans-serif;text-wrap:balance}',
    'html .bg26-chips.bg50 a small{font:500 12px/1.2 Manrope,sans-serif;color:#9C978E;opacity:1}',
    '@media (max-width:767px){.bg26-chips.bg50{grid-auto-columns:112px;gap:10px;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:none;margin:0 -14px 12px;padding:2px 14px 4px;scroll-snap-type:x proximity}.bg26-chips.bg50::-webkit-scrollbar{display:none}html .bg26-chips.bg50 a{scroll-snap-align:center;border-radius:14px}.bg50 .nm{font-size:13px;min-height:33px;margin-top:7px;padding:0 6px}.bg50 .bg50-all .im b{font-size:34px}}',
    '@media (prefers-reduced-motion:reduce){.bg26-chips.bg50 a,.bg50 .im img{transition:none}}',
    '.bg26-hint{display:flex;flex-wrap:wrap;justify-content:flex-start;align-items:center;gap:10px 18px;margin:0 0 18px;font:500 13px/1.5 Manrope,sans-serif;color:#A9A59D}',
    '.bg26-hint b{color:#E2C285;font-weight:700}',
    '.bg26-hint a{color:#E2C285}',
    '.bg26-catdesc{width:100%;flex-basis:100%;box-sizing:border-box;margin:36px 0 12px;padding:24px 0 0;border-top:1px solid #2F2E33;align-self:stretch;font:400 14.5px/1.65 Manrope,sans-serif;color:#A9A59D}',
    '.bg26-catdesc .bg26-cd-body{max-width:760px}',
    '.bg26-catdesc h2{font:700 17px/1.3 Manrope,sans-serif;color:#E7E4DE;margin:0 0 10px}',
    '.bg26-catdesc p{margin:0 0 10px}.bg26-catdesc strong{color:#E7E4DE}.bg26-catdesc ul{margin:0 0 10px 18px;padding:0}.bg26-catdesc a{color:#E2C285}',
    /* setini tamamla */
    '.bg26-set{max-width:1192px;margin:40px auto 10px;padding:0 24px;box-sizing:border-box}',
    '.bg26-set-h{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:10px 24px;margin-bottom:16px}',
    '.bg26-set h2{margin:0;font:italic 800 30px/1.1 Archivo,sans-serif!important;color:#F2F0EB}',
    '.bg26-set p{margin:6px 0 0;font:400 14px/1.55 Manrope,sans-serif;color:#A9A59D}',
    '.bg26-off{display:inline-flex;gap:8px;align-items:center;padding:8px 14px;border:1px solid #3A3426;border-radius:999px;background:#1B1912;color:#E2C285;font:700 12.5px/1.3 Manrope,sans-serif}',
    '.bg26-row{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(200px,1fr);gap:14px;overflow-x:auto;padding-bottom:8px;scroll-snap-type:x mandatory}',
    '.bg26-row::-webkit-scrollbar{height:6px}.bg26-row::-webkit-scrollbar-thumb{background:#2F2E33;border-radius:9px}',
    '.bg26-it{scroll-snap-align:start;display:flex;flex-direction:column;border:1px solid #232227;border-radius:16px;background:#141416;overflow:hidden;text-decoration:none;color:#F2F0EB;transition:border-color .15s,transform .15s}',
    '.bg26-it:hover{border-color:#C9A45C;transform:translateY(-2px)}',
    '.bg26-it .im{position:relative;background:#fff;aspect-ratio:1/1;overflow:hidden}',
    '.bg26-it .im img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;padding:0;box-sizing:border-box}',
    '.bg26-it .tx{padding:12px 14px 14px;display:flex;flex-direction:column;gap:4px}',
    '.bg26-it .ty{font:700 10.5px/1 Manrope,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#C9A45C}',
    '.bg26-it .nm{font:700 14px/1.35 Manrope,sans-serif}',
    '.bg26-it .pr{font:600 13px/1.3 Manrope,sans-serif;color:#B9B5AD}',
    '.bg26-it .go{margin-top:6px;font:700 12.5px/1 Manrope,sans-serif;color:#E2C285}',
    '@media (max-width:640px){.bg26-set{padding:0 16px}.bg26-set h2{font-size:24px!important}.bg26-row{grid-auto-columns:72%}}',
    /* uyumluluk satiri */
    '.bg26-fit{display:inline-flex;align-items:center;gap:8px;margin:10px 0 2px;padding:7px 12px;border-radius:10px;background:#122017;border:1px solid #1F3A28;color:#9AE6B4;font:600 12.5px/1.35 Manrope,sans-serif}',
    '.bg26-fit svg{flex:none}',
    /* cihaz secici pencere */
    '.bg26-ov{position:fixed;inset:0;z-index:2147483000;background:rgba(8,8,9,.72);backdrop-filter:blur(4px);display:flex;align-items:flex-start;justify-content:center;padding:6vh 16px 16px;box-sizing:border-box}',
    '.bg26-md{width:100%;max-width:760px;max-height:86vh;display:flex;flex-direction:column;background:#121214;border:1px solid #2A292E;border-radius:20px;box-shadow:0 30px 80px rgba(0,0,0,.55);overflow:hidden;color:#F2F0EB;font-family:Manrope,sans-serif}',
    '.bg26-md-h{padding:20px 22px 14px;border-bottom:1px solid #222126}',
    '.bg26-md-t{display:flex;align-items:center;justify-content:space-between;gap:12px}',
    '.bg26-md-t h3{margin:0;font:italic 800 24px/1.1 Archivo,sans-serif!important}',
    '.bg26-x{width:36px;height:36px;border-radius:50%;border:1px solid #2F2E33;background:#18181A;color:#E7E4DE;font-size:20px;line-height:1;cursor:pointer}',
    '.bg26-ds{display:inline-flex;align-items:center;gap:8px;margin:8px 0 12px;font:600 13px/1.3 Manrope,sans-serif;color:#B9B5AD}',
    '.bg26-ds b{color:#E2C285}',
    '.bg26-in{width:100%;box-sizing:border-box;padding:13px 16px;border-radius:12px;border:1px solid #3A383F;background:#18181A;color:#F2F0EB;font:500 15px Manrope,sans-serif;outline:none}',
    '.bg26-in:focus{border-color:#C9A45C}',
    '.bg26-tabs{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}',
    '.bg26-tabs button{padding:7px 13px;border-radius:999px;border:1px solid #2F2E33;background:#151517;color:#D6D2CA;font:600 12.5px Manrope,sans-serif;cursor:pointer}',
    '.bg26-tabs button.on{background:#C9A45C;border-color:#C9A45C;color:#141210}',
    '.bg26-list{overflow-y:auto;padding:10px 12px 6px}',
    '.bg26-li{display:grid;grid-template-columns:64px 1fr auto;align-items:center;gap:12px;padding:8px 10px;border-radius:12px;text-decoration:none;color:#F2F0EB}',
    '.bg26-li:hover,.bg26-li:focus{background:#1C1C1F;outline:none}',
    '.bg26-li .th{width:64px;height:48px;border-radius:8px;background:#F4F3F0;display:flex;align-items:center;justify-content:center;overflow:hidden}',
    '.bg26-li .th img{width:100%;height:100%;object-fit:contain}',
    '.bg26-li .n{font:700 14px/1.3 Manrope,sans-serif}.bg26-li .n small{display:block;font:500 12px/1.3 Manrope,sans-serif;color:#8E8A83}',
    '.bg26-li .p{font:700 13px Manrope,sans-serif;color:#E2C285;white-space:nowrap}',
    '.bg26-grp{padding:12px 10px 4px;font:700 11px/1 Manrope,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#8E8A83}',
    '.bg26-empty{padding:22px 12px;font:500 14px/1.6 Manrope,sans-serif;color:#B9B5AD}',
    '.bg26-md-f{padding:12px 22px 16px;border-top:1px solid #222126;font:500 13px/1.6 Manrope,sans-serif;color:#A9A59D}',
    '.bg26-md-f a{color:#E2C285}',
    '@media (max-width:640px){.bg26-ov{padding:0}.bg26-md{max-height:100vh;height:100%;border-radius:0}}',
    '.bg26-mm{position:fixed;z-index:2147482000;min-width:260px;padding:14px;background:#141416;border:1px solid #2A292E;border-radius:16px;box-shadow:0 24px 60px rgba(0,0,0,.5);display:none;font-family:Manrope,sans-serif}',
    '.bg26-mm.on{display:block}',
    '.bg26-mm b{display:block;margin:0 4px 8px;font:700 11px/1 Manrope,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#8E8A83}',
    '.bg26-mm a{display:flex;justify-content:space-between;gap:16px;padding:9px 10px;border-radius:10px;color:#F2F0EB;text-decoration:none;font:600 14px/1.2 Manrope,sans-serif}',
    '.bg26-mm a:hover{background:#1F1F23;color:#E2C285}',
    '.bg26-mm a small{color:#8E8A83;font-weight:500}',
    '.bg26-mm .all{margin-top:6px;border-top:1px solid #232227;padding-top:12px;color:#E2C285}',
    '.bg26-mm button{width:100%;margin-top:8px;padding:10px;border-radius:999px;border:1px solid #3A383F;background:#18181A;color:#F2F0EB;font:700 13px Manrope,sans-serif;cursor:pointer}',
    '.bg26-mm button:hover{border-color:#C9A45C}',
    /* cihaz sayfasi basligi */
    'html.bg26-dev [data-bg-ptitle]{font-size:38px!important;line-height:1.05!important}',
    'html.bg26-dev [data-bg-ptitle]::after{content:attr(data-bg26-sub)!important;color:#9AE6B4!important;font-weight:600!important;font-size:15px!important}',
    '@media (max-width:640px){html.bg26-dev [data-bg-ptitle]{font-size:30px!important}}',
    'html.bg26-dev .bg26-nodrone{display:none!important}',
    /* populer cihazlar */
    '.bg26-pop{max-width:1500px;margin:36px auto 0;padding:0 24px;box-sizing:border-box}',
    '.bg26-pop-h{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:10px 24px;margin-bottom:16px}',
    '.bg26-pop h2{margin:0;font:italic 800 34px/1.05 Archivo,sans-serif!important;color:#F2F0EB}',
    '.bg26-pop p{margin:6px 0 0;font:400 14.5px/1.55 Manrope,sans-serif;color:#A9A59D;max-width:560px}',
    '.bg26-pop-tabs{display:flex;flex-wrap:wrap;gap:6px}',
    '.bg26-pop-tabs a{padding:8px 14px;border-radius:999px;border:1px solid #2F2E33;background:#151517;color:#D6D2CA;text-decoration:none;font:600 12.5px Manrope,sans-serif}',
    '.bg26-pop-tabs a:hover{border-color:#C9A45C;color:#E2C285}',
    '.bg26-pop-g{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:14px}',
    '@media (max-width:1100px){.bg26-pop-g{grid-template-columns:repeat(4,minmax(0,1fr))}}',
    '@media (max-width:640px){.bg26-pop{padding:0 16px;margin-top:28px}.bg26-pop h2{font-size:26px!important}.bg26-pop-g{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}}',
    '.bg26-pop-g .bg26-it .im{aspect-ratio:1/1}',
    '.bg26-pop-more{display:flex;justify-content:center;margin-top:18px}',
    '.bg26-pop-more a{padding:12px 22px;border-radius:999px;border:1px solid #3A383F;color:#F2F0EB;text-decoration:none;font:700 13.5px Manrope,sans-serif}',
    '.bg26-pop-more a:hover{border-color:#C9A45C;color:#E2C285}',
    /* v27: akilli kategori izgarasi */
    '.bg27{width:100%;flex-basis:100%;box-sizing:border-box;margin:4px 0 28px}',
    '.bg27-h{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:10px 20px;margin:0 0 14px}',
    '.bg27-h h1{margin:0;font:italic 800 32px/1.05 Archivo,sans-serif!important;color:#F2F0EB}',
    '.bg27-h .bg27-sub{display:block;margin-top:6px;font:500 13.5px/1.5 Manrope,sans-serif;color:#A9A59D;font-style:normal}',
    '.bg27-tools{display:flex;flex-wrap:wrap;align-items:center;gap:8px}',
    '.bg27-in{min-width:260px;padding:11px 14px 11px 38px;border:1px solid #2F2E33;border-radius:999px;background:#151517 url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23A9A59D%27 stroke-width=%272%27%3E%3Ccircle cx=%2711%27 cy=%2711%27 r=%277%27/%3E%3Cpath d=%27m20 20-3.5-3.5%27/%3E%3C/svg%3E") 13px center/16px no-repeat;color:#F2F0EB;font:500 14px Manrope,sans-serif;outline:none}',
    '.bg27-in:focus{border-color:#C9A45C}',
    '.bg27-sort{padding:11px 14px;border:1px solid #2F2E33;border-radius:999px;background:#151517;color:#D6D2CA;font:600 13px Manrope,sans-serif;cursor:pointer}',
    '.bg27-g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}',
    '@media (max-width:1100px){.bg27-g{grid-template-columns:repeat(3,minmax(0,1fr))}}',
    '@media (max-width:640px){.bg27-g{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.bg27-h h1{font-size:26px!important}.bg27-in{min-width:0;flex:1}.bg27-tools{width:100%;flex-wrap:nowrap}html.bg27-on .bg26-hint span:nth-child(2){display:none}.bg27-c .nm{font-size:13.5px;min-height:0}.bg27-c .tx{padding:10px 11px 12px}.bg27-c .go{padding:8px 10px;font-size:12px}}',
    '.bg27-c{display:flex;flex-direction:column;border:1px solid #26252A;border-radius:16px;background:#141416;overflow:hidden;text-decoration:none;color:#F2F0EB;transition:border-color .2s,transform .2s}',
    '.bg27-c:hover{border-color:#C9A45C;transform:translateY(-2px)}',
    '.bg27-c .im{position:relative;aspect-ratio:1/1;background:#fff;overflow:hidden}',
    '.bg27-c .im img{width:100%;height:100%;object-fit:contain;display:block;transition:transform .35s}',
    '.bg27-c:hover .im img{transform:scale(1.04)}',
    '.bg27-c .im .tag{position:absolute;left:10px;top:10px;padding:5px 9px;border-radius:999px;background:#C9A45C;color:#141210;font:800 10.5px/1 Manrope,sans-serif;letter-spacing:.06em}',
    '.bg27-c .im .nw{background:#9AE6B4}',
    '.bg27-c .tx{display:flex;flex-direction:column;gap:3px;padding:12px 14px 14px}',
    '.bg27-c .ty{font:700 10.5px Manrope,sans-serif;letter-spacing:.1em;color:#C9A45C;text-transform:uppercase}',
    '.bg27-c .nm{font:700 15px/1.3 Manrope,sans-serif;color:#F2F0EB;min-height:2.6em}',
    '.bg27-c .pr{display:flex;justify-content:space-between;align-items:center;margin-top:4px;font:800 15px Manrope,sans-serif;color:#F2F0EB}',
    '.bg27-c .pr small{font:500 11.5px Manrope,sans-serif;color:#9AE6B4}',
    '.bg27-c .pr{white-space:nowrap}',
    'html.bg-cart-open .bg-wa,html.bg-cart-open .bg-kt-pill{display:none!important}',
    '@media(max-width:640px){.bg27-c .pr{flex-direction:column;align-items:flex-start;gap:2px}.bg27-c .pr small{font-size:11px}}',
    '.bg27-c .go{margin-top:10px;padding:10px 12px;border-radius:999px;border:1px solid #3A383F;text-align:center;font:700 13px Manrope,sans-serif;color:#F2F0EB;transition:background .2s,color .2s,border-color .2s}',
    '.bg27-c:hover .go{background:#C9A45C;border-color:#C9A45C;color:#141210}',
    '.bg27-more{display:flex;justify-content:center;gap:10px;margin:22px 0 0}',
    '.bg27-more button{padding:12px 24px;border-radius:999px;border:1px solid #3A383F;background:transparent;color:#F2F0EB;font:700 13.5px Manrope,sans-serif;cursor:pointer}',
    '.bg27-more button:hover{border-color:#C9A45C;color:#E2C285}',
    '.bg27-empty{padding:40px 20px;text-align:center;color:#A9A59D;font:500 14.5px/1.6 Manrope,sans-serif;border:1px dashed #2F2E33;border-radius:16px}',
    '.bg27-empty a{color:#E2C285}',
    '.bg27-g>.bg27-empty,.bg27-g>.bg27-sep{grid-column:1/-1}',
    '.bg27-sep{margin:10px 0 0;font:italic 800 22px/1.2 Archivo,sans-serif;color:#F2F0EB}',
    '.bg27s .bg27-in{min-width:320px}@media (max-width:640px){.bg27s .bg27-in{min-width:0}}',
    'html.bg27-on .bg26-hide,html.bg27-on .bg27-ikas{display:none!important}',
    'html.bg27-on a[href*="?page="],html.bg27-on a[href*="&page="]{display:none!important}',
    /* gimbal (henuz ilan yok) ve fazla bolumler */
    '[data-bg-wall]{display:none!important}',
    /* urun sayfasi kargo satiri */
    '.bg26-ship{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:12px 0 6px;font-family:Manrope,sans-serif}',
    '.bg26-ship>div{display:flex;align-items:center;gap:9px;padding:9px 11px;border:1px solid #26252A;border-radius:12px;background:#141316;min-width:0}',
    '.bg26-ship svg{flex:none;width:18px;height:18px;color:#E2C285}',
    '.bg26-ship span{display:flex;flex-direction:column;min-width:0}',
    '.bg26-ship b{font:700 12.5px/1.25 Manrope,sans-serif;color:#F2EFEA;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.bg26-ship small{font:500 11px/1.3 Manrope,sans-serif;color:#9C988F;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '@media(max-width:420px){.bg26-ship{gap:6px}.bg26-ship>div{flex-direction:column;align-items:flex-start;gap:5px;padding:8px 9px}.bg26-ship b{font-size:12px}}',
    /* sepet cekmecesi: setini tamamla */
    '.bg26-cart{margin:14px 0 6px;padding:14px;border:1px solid #2A292E;border-radius:14px;background:#141416;font-family:Manrope,sans-serif}',
    '.bg26-cart-h{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px}',
    '.bg26-cart-h b{font:700 13.5px/1.3 Manrope,sans-serif;color:#F2F0EB}.bg26-cart-h small{font:600 11.5px/1.3 Manrope,sans-serif;color:#E2C285}',
    '.bg26-cart-n{margin:0 0 10px;padding:8px 10px;border-radius:10px;background:#1B1912;border:1px solid #3A3426;color:#E2C285;font:600 12px/1.4 Manrope,sans-serif}',
    /* v78: 3+ kaplamada %30 hatirlatmasi daha belirgin: buyuk yazi + ilerleme cubugu */
    '.bg26-up{display:block;font:600 13.5px/1.4 Manrope,sans-serif;color:#F2F0EB}.bg26-up b{color:#E2C285}',
    '.bg26-bar{display:block;height:6px;border-radius:6px;background:#2A2720;margin:8px 0 6px;overflow:hidden}.bg26-bar i{display:block;height:100%;background:linear-gradient(90deg,#B8913F,#E2C285);border-radius:6px}',
    '.bg26-sm{display:block;font:600 11px/1.3 Manrope,sans-serif;color:#A9A59D}',
    '.bg26-cart-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}',
    '.bg26-cart-g a{display:flex;gap:8px;align-items:center;padding:6px;border:1px solid #232227;border-radius:10px;background:#18181A;text-decoration:none;color:#F2F0EB}',
    '.bg26-cart-g a:hover{border-color:#C9A45C}',
    '.bg26-cart-g .im{width:54px;height:40px;border-radius:7px;background:#F4F3F0;flex:none;overflow:hidden}.bg26-cart-g .im img{width:100%;height:100%;object-fit:contain}',
    '.bg26-cart-g .n{font:600 11.5px/1.3 Manrope,sans-serif;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.bg26-cart-g .p{font:600 11px/1.2 Manrope,sans-serif;color:#A9A59D;margin-top:2px}',
    /* 404 */
    '.bg26-404{width:100%;box-sizing:border-box;min-height:60vh;display:flex;align-items:center;justify-content:center;padding:60px 24px;background:#0E0E0F;color:#F2F0EB;font-family:Manrope,sans-serif;text-align:center}',
    '.bg26-404>div{width:100%;max-width:720px;margin:0 auto}.bg26-404 h1{margin:0 0 10px;font:italic 800 40px/1.05 Archivo,sans-serif!important}.bg26-404 p{margin:0 auto 22px;max-width:520px;color:#A9A59D;font:400 15px/1.6 Manrope,sans-serif}',
    '.bg26-404 .r{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}.bg26-404 .r a,.bg26-404 .r button{padding:12px 20px;border-radius:999px;border:1px solid #3A383F;background:#18181A;color:#F2F0EB;text-decoration:none;font:700 13.5px Manrope,sans-serif;cursor:pointer}.bg26-404 .r .g{background:#C9A45C;border-color:#C9A45C;color:#141210}',
    /* ana sayfa arama onerileri: onizlemeli rozet */
    '.bg26-pv{display:inline-block;margin-left:8px;padding:2px 7px;border-radius:999px;background:#1F3A28;color:#9AE6B4;font:700 10.5px/1.4 Manrope,sans-serif;vertical-align:middle}'
  ].join('');
  var st = document.createElement('style'); st.id = 'bg-theme-css26'; st.textContent = css; (document.head || document.documentElement).appendChild(st);

  /* ---------- cihaz secici pencere ---------- */
  var ov = null;
  function openPicker(desen, type){
    closePicker();
    var dn = DSLUG[desen] ? desen : null, tp = type || '';
    ov = document.createElement('div'); ov.className = 'bg26-ov';
    ov.innerHTML = '<div class="bg26-md" role="dialog" aria-modal="true" aria-label="Cihazını seç">' +
      '<div class="bg26-md-h"><div class="bg26-md-t"><h3>Hangi cihazın için?</h3><button class="bg26-x" aria-label="Kapat">×</button></div>' +
      (dn ? '<div class="bg26-ds">Seçtiğin desen: <b>' + esc(DSLUG[dn]) + '</b> · cihazını seç, bu desenle açalım.</div>' : '<div class="bg26-ds">Cihazını seç; tüm desenleri kendi cihazının üzerinde gör.</div>') +
      '<input class="bg26-in" type="search" placeholder="Model yaz: A7 IV, R6 Mark II, Mini 4 Pro, 24-70…" autocomplete="off">' +
      '<div class="bg26-tabs">' + [['', 'Tümü'], ['K', 'Kamera'], ['L', 'Lens'], ['D', 'Drone'], ['A', 'Aksiyon'], ['G', 'Gimbal']].map(function(t){ return '<button data-t="' + t[0] + '"' + (t[0] === tp ? ' class="on"' : '') + '>' + t[1] + '</button>'; }).join('') + '</div></div>' +
      '<div class="bg26-list"></div>' +
      '<div class="bg26-md-f">Cihazın listede yok mu? <a href="/betaguard-kaplama' + (dn ? '?desen=' + dn : '') + '">780+ modelin hepsine buradan sipariş ver</a> ya da <a href="' + WA + '" target="_blank" rel="noopener">WhatsApp\'tan yaz</a>.</div></div>';
    document.body.appendChild(ov);
    var inp = ov.querySelector('.bg26-in'), list = ov.querySelector('.bg26-list');
    function render(){
      var sr = inp.value.trim() ? search(inp.value, tp) : null, r = sr ? sr.list : find('', tp), ps = !dn && sr && sr.pats ? sr.pats : null;
      if (sr && !r.length && (sr.blank || (sr.pats && !sr.rest))) r = find('', tp);
      if (!r.length) { list.innerHTML = '<div class="bg26-empty">Bu aramayla eşleşen önizlemeli ilan yok. Aşağıdaki bağlantıdan 780+ model arasından seçebilir ya da bize yazabilirsin.</div>'; return; }
      var html = '', last = '';
      r.slice(0, 120).forEach(function(d, k){
        var g = TYPE[d.t] + ' · ' + d.b;
        if (!sr && g !== last) { html += '<div class="bg26-grp">' + esc(g) + '</div>'; last = g; }   /* aramada sira alakaya gore: marka basliklari tekrar tekrar cikmasin */
        var cv = dn || (ps ? ps[k % ps.length] : cover(d));
        html += '<a class="bg26-li" href="/' + d.s + '" data-bg-v="' + cv + '"><span class="th"><img loading="lazy" decoding="async" ' + tattr(d, cv) + ' alt="' + esc(d.b + ' ' + d.m) + ' ' + esc(DSLUG[cv] || '') + ' kaplama"></span><span class="n">' + esc(d.b + ' ' + d.m) + '<small>' + TYPE[d.t] + ' kaplama · 39 desen</small></span><span class="p">' + fmt(d.p) + '</span></a>';
      });
      list.innerHTML = html;
    }
    inp.addEventListener('input', render);
    inp.addEventListener('keydown', function(e){ if (e.key === 'Enter') { var a = list.querySelector('a.bg26-li'); if (a) { var h = a.getAttribute('href'), v = a.getAttribute('data-bg-v'); location.href = h + (v && h.indexOf('?') < 0 ? '?desen=' + v : ''); } } });
    [].forEach.call(ov.querySelectorAll('.bg26-tabs button'), function(b){ b.addEventListener('click', function(){ tp = b.getAttribute('data-t'); [].forEach.call(ov.querySelectorAll('.bg26-tabs button'), function(x){ x.classList.toggle('on', x === b); }); render(); }); });
    ov.addEventListener('click', function(e){ if (e.target === ov || e.target.closest('.bg26-x')) closePicker(); });
    document.addEventListener('keydown', escKey);
    render(); setTimeout(function(){ try { inp.focus(); } catch (e) {} }, 60);
  }
  function escKey(e){ if (e.key === 'Escape') closePicker(); }
  function closePicker(){ if (ov) { ov.remove(); ov = null; document.removeEventListener('keydown', escKey); } }
  window.bgOpenPicker = openPicker;
  window.__bg26 = { find: function(q,t){ return find(q,t); }, search: function(q,t){ return search(q,t); }, comp: function(s){ return companions(BYSLUG[s]); } };

  function parseQ(h){
    if (!/^\/betaguard-kaplama\?/.test(h)) return null;
    var p = {}; (h.split('?')[1] || '').split('&').forEach(function(kv){ var i = kv.indexOf('='); if (i > 0) { try { p[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, ' ')); } catch (x) {} } });
    return p;
  }
  /* ---------- tiklama yonlendirmeleri ---------- */
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[href]'); if (!a || a.closest('.bg26-ov')) return;
    var h = a.getAttribute('href') || '';
    var pr = parseQ(h);
    if (pr && pr.cihaz && BYKEY[pr.cihaz.toLowerCase()]) { e.preventDefault(); e.stopPropagation(); location.href = '/' + BYKEY[pr.cihaz.toLowerCase()].s + (pr.desen ? '?desen=' + pr.desen : ''); return; }
    if (pr && pr.tur && TURCAT[pr.tur] && !pr.desen) { e.preventDefault(); e.stopPropagation(); location.href = TURCAT[pr.tur]; return; }
    var m = /^\/betaguard-kaplama\?desen=([a-z0-9-]+)$/.exec(h);
    if (m && !/^\/betaguard-kaplama/.test(location.pathname)) { e.preventDefault(); e.stopPropagation(); openPicker(m[1]); return; }
    if (h === '/betaguard-kaplama' && a.classList.contains('bg-go')) {
      var inp = a.parentElement && a.parentElement.querySelector('input');
      var r = inp && inp.value.trim() ? find(inp.value) : [];
      e.preventDefault(); e.stopPropagation();
      if (r.length === 1) location.href = '/' + r[0].s; else openPicker(null, '');
      if (r.length > 1 && ov) { var i2 = ov.querySelector('.bg26-in'); i2.value = inp.value; i2.dispatchEvent(new Event('input')); }
      return;
    }
    if (/^\/betaguard-kaplama\/?$/.test(h) && /^(Seriler|Tüm desenler)$/i.test(a.textContent.trim())) { e.preventDefault(); e.stopPropagation(); var sec = document.querySelector('[data-bg-desen]'); if (sec && location.pathname === '/') sec.scrollIntoView({ behavior: 'smooth', block: 'start' }); else location.href = '/#desenler'; return; }
    if (/^\/betaguard-kaplama\/?$/.test(h) && (a.classList.contains('bg24-sec') || /Cihazını seç|Desenleri gör|Tüm ürünler/i.test(a.textContent))) { e.preventDefault(); e.stopPropagation(); openPicker(null); }
  }, true);

  /* ---------- link yeniden yazma (arama onerileri, tur karolari) ---------- */
  function rewrite(){
    [].forEach.call(document.querySelectorAll('a[href^="/betaguard-kaplama?"]'), function(a){
      if (a.getAttribute('data-bg26')) return;
      var h = a.getAttribute('href'), q = h.split('?')[1] || '', p = {};
      q.split('&').forEach(function(kv){ var i = kv.indexOf('='); if (i > 0) p[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, ' ')); });
      if (p.cihaz) {
        var d = BYKEY[p.cihaz.toLowerCase()];
        if (d) { a.setAttribute('href', '/' + d.s + (p.desen ? '?desen=' + p.desen : '')); a.setAttribute('data-bg26', '1'); var sp = a.querySelector('span'); if (sp && !a.querySelector('.bg26-pv')) sp.insertAdjacentHTML('beforeend', '<i class="bg26-pv">önizlemeli</i>'); }
      } else if (p.tur && TURCAT[p.tur] && !p.desen) { a.setAttribute('href', TURCAT[p.tur]); a.setAttribute('data-bg26', '1'); }
    });
  }

  /* ---------- cihaz sayfasi ---------- */
  var MOUNT = function(d){
    var m = d.m;
    if (d.b === 'Sony') { if (d.t === 'L') return 'sony-e'; return /RX100|^ZV-1/.test(m) ? null : 'sony-e'; }
    if (d.b === 'Canon') { if (d.t === 'L') return 'canon-rf'; return /^EOS R/.test(m) ? 'canon-rf' : null; }
    if (d.b === 'Nikon') { if (d.t === 'L') return 'nikon-z'; return /^Z/i.test(m) ? 'nikon-z' : null; }
    if (d.b === 'Fujifilm') { if (d.t === 'L') return /^GF /.test(m) ? 'fuji-g' : 'fuji-x'; if (/^GFX/.test(m)) return 'fuji-g'; return /^X100/.test(m) ? null : 'fuji-x'; }
    return null;
  };
  var APSC = /A6\d00|ZV-E10|FX30|R10|R50|R7|R100|Z30|Z50|^X-/;
  var LPOP = [['24-70', 10], ['70-200', 9], ['24-105', 8], ['50mm', 8], ['35mm', 8], ['85mm', 7], ['16-35', 7], ['28-70', 7], ['20mm', 6], ['24mm', 6], ['14', 5], ['100-400', 5], ['200-600', 5], ['18-135', 6], ['11mm', 6], ['18-140', 6], ['23mm', 6], ['33mm', 6], ['56mm', 6]];
  var CPOP = ['Alpha A7 IV', 'Alpha A7 III / A7R III', 'FX3', 'Alpha A7C II', 'Alpha A6700', 'ZV-E10 II', 'Alpha A7 V', 'FX30', 'EOS R6 Mark II', 'EOS R5', 'EOS R8', 'EOS R6', 'EOS R', 'EOS RP', 'EOS R7', 'EOS R10', 'Z6 III', 'Zf', 'Z8', 'Z6 II / Z7 II', 'X-T5', 'X-S10', 'X-H2S', 'GFX100S'];
  function score(dev, c){
    var s = 0;
    if (c.t === 'L') { LPOP.forEach(function(k){ if (new RegExp('(^|[^0-9])' + k[0].replace('-', '\\-')).test(c.m)) s = Math.max(s, k[1]); }); var apsLens = /^E |DX|^Fujinon XF|^XF /.test(c.m); if (APSC.test(dev.m) && apsLens) s += 4; if (!APSC.test(dev.m) && apsLens && dev.b === 'Sony') s -= 3; }
    else { var i = CPOP.indexOf(c.m); s = i >= 0 ? 30 - i : 0; }
    return s;
  }
  function companions(dev){
    var mt = MOUNT(dev), out = [];
    if (dev.t === 'K' && mt) out = ALL.filter(function(c){ return c.t === 'L' && MOUNT(c) === mt; });
    else if (dev.t === 'L' && mt) out = ALL.filter(function(c){ return c.t === 'K' && MOUNT(c) === mt; });
    else if (dev.t === 'D') out = ALL.filter(function(c){ return c.t === 'A'; }).concat(ALL.filter(function(c){ return c.t === 'D' && c.s !== dev.s; }));
    else if (dev.t === 'A') out = ALL.filter(function(c){ return c.t === 'A' && c.s !== dev.s; }).concat(ALL.filter(function(c){ return c.t === 'D'; }));
    if (dev.t === 'K' || dev.t === 'L') out.sort(function(a, b){ return score(dev, b) - score(dev, a); });
    if (dev.t === 'K') {
      var seen = {}, first = [], rest = [];
      out.forEach(function(c){ var g = (c.m.match(/\d+(-\d+)?mm/) || [c.m])[0]; if (seen[g]) rest.push(c); else { seen[g] = 1; first.push(c); } });
      out = first.concat(rest);
    }
    return out.slice(0, 8);
  }
  function setTitle(dev){
    if (dev.t === 'K') return 'Lensini de aynı desenle kaplat';
    if (dev.t === 'L') return 'Bu lensle kullanılan gövdeler';
    if (dev.t === 'D') return 'Dronunun yanına: Osmo ve diğerleri';
    return 'Setini tamamla';
  }
  function renderSet(dev){
    var info = document.querySelector('[data-bg-pinfo]'); if (!info) return;
    var anchor = info.parentElement && info.parentElement.parentElement; if (!anchor || !anchor.parentElement) return;
    var ds = curDesen(), list = companions(dev);
    var box = document.querySelector('.bg26-set');
    var sig = dev.s + '|' + ds;
    if (box && box.getAttribute('data-sig') === sig) return;
    if (!list.length) { if (box) box.remove(); return; }
    if (!box) { box = document.createElement('section'); box.className = 'bg26-set'; anchor.parentElement.insertBefore(box, anchor.nextSibling); }
    box.setAttribute('data-sig', sig);
    box.innerHTML = '<div class="bg26-set-h"><div><span class="bg-eyebrow">SETİNİ TAMAMLA</span><h2>' + esc(setTitle(dev)) + '</h2><p>Seçtiğin <b style="color:#E2C285">' + esc(DSLUG[ds]) + '</b> deseniyle açılır; kombin tek seferde gelsin.</p></div><span class="bg26-off">2 kaplamaya 250 ₺ · 3 ve üzerine 500 ₺ indirim</span></div>' +
      '<div class="bg26-row">' + list.map(function(c){
        return '<a class="bg26-it" href="/' + c.s + '" data-bg-v="' + ds + '"><span class="im"><img loading="lazy" ' + tattr(c, ds) + ' alt="' + esc(c.b + ' ' + c.m) + ' ' + esc(DSLUG[ds]) + ' kaplama"></span><span class="tx"><span class="ty">' + TYPE[c.t] + '</span><span class="nm">' + esc(c.b + ' ' + c.m) + '</span><span class="pr">' + fmt(c.p) + '</span><span class="go">Bu desenle gör →</span></span></a>';
      }).join('') + '</div>';
  }
  function fitLine(dev){
    var t = document.querySelector('[data-bg-ptitle]');
    var sub = '✓ ' + dev.b + ' ' + dev.m + ' için özel üretim · 39 desen' + (dev.t !== 'D' || /Goggles|^RC|Remote Controller/.test(dev.m) ? '' : /^(Tello|Spark|Inspire 1|Phantom 3 Pro|Phantom 4 \/ 4 Pro)$/.test(dev.m) ? ' · kumanda kaplaması dahil' : /Avata/.test(dev.m) ? ' · RC Motion kumanda +750 ₺ · gözlük +1.000 ₺' : ' · kumanda kaplaması +1.000 ₺') + ' · 1-2 iş gününde kargoda';
    if (t && t.getAttribute('data-bg26-sub') !== sub) t.setAttribute('data-bg26-sub', sub);
    var old = document.querySelector('.bg26-fit'); if (old) old.remove();
    var combo = /^(Tello|Spark|Inspire 1|Phantom 3 Pro|Phantom 4 \/ 4 Pro)$/.test(dev.m), acc = /Goggles|^RC|Remote Controller/.test(dev.m);
    [].forEach.call(document.querySelectorAll('[data-bg-pinfo] li'), function(li){
      if (!li.hasAttribute('data-bg-dl') && !/Drone siparişlerinde/.test(li.textContent)) return;
      if (!li.hasAttribute('data-bg-dl')) li.setAttribute('data-bg-dl', '1');
      li.classList.toggle('bg26-nodrone', dev.t !== 'D' || acc);
      var tx = combo ? 'Bu modelde kumanda kaplaması fiyata dahildir' : /Avata/.test(dev.m) ? 'RC Motion kumanda kaplaması 750 ₺ (tek başına 1.250 ₺), gözlük kaplaması 1.000 ₺ ile eklenir (tek başına 1.500 ₺)' : 'Kumanda kaplaması siparişte 1.000 ₺ ile eklenir (tek başına 1.500 ₺)';
      if (li.textContent !== tx) li.textContent = tx;
    });
    var rep = document.querySelector('.bg-rep');
    var sp = rep && (rep.querySelector('p') || rep.lastElementChild);
    if (sp && sp.getAttribute('data-bg26') !== dev.s + '2') { sp.setAttribute('data-bg26', dev.s + '2'); sp.innerHTML = repTxt(dev); }
    else if (sp && !/üzerinde hazırlandı/.test(sp.textContent)) { sp.innerHTML = repTxt(dev); }
  }
  function repTxt(dev){
    var yuz = (dev.t === 'K' || dev.t === 'L' || dev.t === 'A')
      ? ' Cihazın <b>plastik ve kauçuk</b> kısımlarına <b>siyah dokulu</b> kaplama, <b>metal</b> kısımlarına seçtiğin desen uygulanır.'
      : '';
    return '<b>Görseller ' + esc(dev.b + ' ' + dev.m) + ' üzerinde hazırlandı.</b>' + yuz + ' Görseller temsilidir; desen yerleşimi üretimde küçük farklılıklar gösterebilir, renkler ekran ayarına göre değişebilir.';
  }
  function devPage(){
    var dev = cur(); if (!dev) return;
    var de0 = document.documentElement; if (!de0.classList.contains('bg-hasprice') || !de0.classList.contains('bg26-dev')) de0.classList.add('bg-hasprice', 'bg26-dev');
    fitLine(dev); shipLine(dev); renderSet(dev);
  }

  /* ---------- kategori sayfalari ---------- */
  function subByHash(c, h){ for (var i = 0; i < c.subs.length; i++) { var x = c.subs[i][1]; if (x === c.root + '#' + h || x === h + '-' + c.root || x === h) return x; } return ''; }
  function catInfo(){
    var p = location.pathname.replace(/^\/|\/$/g, '');
    for (var k in CATS) {
      var c = CATS[k];
      if (c.root === p) { var h = (location.hash || '').toLowerCase().replace(/^#/, ''); return { k: k, on: h ? subByHash(c, h) : '' }; }
      for (var i = 0; i < c.subs.length; i++) if (c.subs[i][1] === p) return { k: k, on: p };
    }
    return null;
  }
  function cardRoot(leaf){
    var c = leaf;
    for (var i = 0; i < 8 && c; i++) { c = c.parentElement; if (c && c.querySelector('img') && c.querySelector('a[href*="-kaplama"]')) return c; }
    return null;
  }
  function lca(a, b){ var s = []; for (var x = a; x; x = x.parentElement) s.push(x); for (var y = b; y; y = y.parentElement) if (s.indexOf(y) >= 0) return y; return null; }
  function isProductPage(){ try { if (window.__IKAS_DATA__ && window.__IKAS_DATA__.pageType) return window.__IKAS_DATA__.pageType === 'PRODUCT'; } catch (e) {} return /-kaplama\/?$/.test(location.pathname); }
  function cards(){
    var grid = null, roots = [];
    if (isProductPage()) return null;
    [].forEach.call(document.querySelectorAll('.rich-text'), function(x){
      if (x.children.length || !/^(Sepete Ekle|Desen seç)$/i.test(x.textContent.trim()) || x.closest('[data-bg-pinfo]') || cur()) return;
      var c = cardRoot(x); if (!c || c.closest('.bg26-ov')) return;
      roots.push(c);
      var a = c.querySelector('a[href]'), href = a ? a.getAttribute('href') : '';
      if (/^\/betaguard-kaplama/.test(href) && catInfo()) { c.classList.add('bg26-hide'); return; }
      if (!/-kaplama/.test(href)) return;
      if (x.textContent.trim() !== 'Desen seç') x.textContent = 'Desen seç';
      href = setCover(c, href);
      var btn = x.parentElement;
      var t = x.nextElementSibling; if (t && /Tükendi/.test(t.textContent)) t.classList.add('bg26-hide');
      if (btn && !btn.getAttribute('data-bg26')) {
        btn.setAttribute('data-bg26', '1'); btn.classList.add('bg26-btn');
        btn.addEventListener('click', function(e){ e.preventDefault(); e.stopPropagation(); location.href = href; }, true);
      }
      var im = c.querySelector('img'); if (im && !im.classList.contains('bg26-card-img')) im.classList.add('bg26-card-img');
      [].forEach.call(c.querySelectorAll('.rich-text'), function(r){ var m = /^₺\s?([\d,]+)\.00$/.exec(r.textContent.trim()); if (m && !r.children.length) r.textContent = fmt(Number(m[1].replace(/,/g, ''))); });
      var nm = [].slice.call(c.querySelectorAll('a .rich-text')).find(function(r){ return /Kaplama$/.test(r.textContent.trim()); });
      var na = nm && nm.closest('a');
      if (na && !c.querySelector('.bg26-cnt')) na.insertAdjacentHTML('afterend', '<div class="bg26-cnt"><i></i>39 desen · önizlemeli</div>');
    });
    if (catInfo()) [].forEach.call(document.querySelectorAll('a[href^="/betaguard-kaplama"] img'), function(im){ var r = im; for (var i = 0; i < 9 && r; i++) { r = r.parentElement; if (r && r.querySelectorAll('a[href^="/betaguard-kaplama"]').length >= 2) break; } if (r && r.querySelectorAll('img').length === 1 && !r.closest('header')) r.classList.add('bg26-hide'); });
    var vis = roots.filter(function(r){ return !r.classList.contains('bg26-hide'); });
    if (vis.length > 1) grid = lca(vis[0], vis[1]);
    return grid;
  }
  function catPage(grid){
    var ci = catInfo(); if (!ci || !grid || document.querySelector('.bg26-chips')) return;
    var c = CATS[ci.k];
    var n = function(sl){ var t = sl ? ALL.filter(function(d){ return d.t === ci.k && c.subs.some(function(s){ return s[1] === sl && (d.b === s[0] || s[0] === 'DJI Osmo' && d.b === 'DJI'); }); }).length : ALL.filter(function(d){ return d.t === ci.k; }).length; return t; };
    var bar = document.createElement('div'); bar.className = 'bg26-bar'; bar.style.cssText = 'width:100%;flex-basis:100%;align-self:stretch;box-sizing:border-box';
    bar.className = 'bg26-bar bg50-bar';
    bar.innerHTML = (GRP[ci.k] ? '<div class="bg26-chips bg50" role="group" aria-label="' + TYPE[ci.k] + ' serileri">' + grpTiles(ci.k, c.root, n('')) + '</div>' :
      '<div class="bg26-chips"><a href="/' + c.root + '"' + (ci.on ? '' : ' class="on"') + '>Tümü <small>' + n('') + '</small></a>' + c.subs.map(function(s){ return '<a href="/' + s[1] + '"' + (ci.on === s[1] ? ' class="on"' : '') + '>' + esc(s[0]) + ' <small>' + n(s[1]) + '</small></a>'; }).join('') + '</div>') +
      '<p class="bg50-h">Modelin yok mu? <a href="#" data-bg26-open="' + ci.k + '">Cihazını ara</a> ya da <a href="' + WA + '" target="_blank" rel="noopener">WhatsApp\'tan sor</a></p>';
    grid.parentElement.insertBefore(bar, grid);
    bar.querySelector('[data-bg26-open]').addEventListener('click', function(e){ e.preventDefault(); openPicker(null, ci.k); });
    catDesc(grid);
  }
  /* kategori aciklamasi (tema gostermiyor): grid altina SEO metni */
  function catDesc(grid){
    try {
      var p = window.__IKAS_DATA__ && window.__IKAS_DATA__.pageSpecificData; if (!p || !p.description || !p.name) return;
      var sl = p.name.toLowerCase().replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      if (location.pathname.replace(/^\/|\/$/g, '') !== sl) return;
      var old = document.querySelector('.bg26-catdesc'); if (old) { if (old.getAttribute('data-id') === p.id) return; old.remove(); }
      var box = document.createElement('div'); box.className = 'bg26-catdesc'; box.setAttribute('data-id', p.id);
      box.innerHTML = '<h2>' + esc(p.name) + ' kaplama hakkında</h2><div class="bg26-cd-body">' + p.description + '</div>';
      grid.insertAdjacentElement('afterend', box);
    } catch (e) {}
  }


  /* ---------- ust menu acilir paneli (tema alt menu gostermezse) ---------- */
  var MMK = { '/kamera': 'K', '/lens': 'L', '/drone': 'D', '/aksiyon-kamera': 'A', '/gimbal': 'G' };
  var mm = null, mmT = null;
  function mmHide(){ mmT = setTimeout(function(){ if (mm) mm.classList.remove('on'); }, 180); }
  function mmShow(a, k){
    clearTimeout(mmT);
    if (!mm) { mm = document.createElement('div'); mm.className = 'bg26-mm'; document.body.appendChild(mm); mm.addEventListener('mouseenter', function(){ clearTimeout(mmT); }); mm.addEventListener('mouseleave', mmHide); }
    var c = CATS[k], n = function(b){ return ALL.filter(function(d){ return d.t === k && (d.b === b || b === 'DJI Osmo' && d.b === 'DJI'); }).length; };
    mm.innerHTML = '<b>' + TYPE[k] + ' kaplama</b>' + c.subs.map(function(s){ return '<a href="/' + s[1] + '">' + esc(s[0]) + ' <small>' + n(s[0]) + ' model</small></a>'; }).join('') +
      '<a class="all" href="/' + c.root + '">Tüm ' + TYPE[k].toLowerCase() + ' modelleri →</a><button type="button">Modelini ara</button>';
    mm.querySelector('button').onclick = function(){ mm.classList.remove('on'); openPicker(null, k); };
    var r = a.getBoundingClientRect(); mm.style.left = Math.max(12, r.left - 12) + 'px'; mm.style.top = (r.bottom + 10) + 'px'; mm.classList.add('on');
  }
  function wireMenu(){
    return;   /* menu tiklaninca direkt kategori sayfasi acilsin, acilir panel yok */
    if (window.innerWidth < 1024) return;
    [].forEach.call(document.querySelectorAll('a[href]'), function(a){
      var k = MMK[a.getAttribute('href')]; if (!k || a.getAttribute('data-bg26mm')) return;
      var r = a.getBoundingClientRect(); if (r.top > 140 || r.height === 0) return;
      a.setAttribute('data-bg26mm', '1');
      a.addEventListener('mouseenter', function(){ clearTimeout(mmT); setTimeout(function(){ var native = [].some.call(document.querySelectorAll('a[href$="-kamera-kaplama"],a[href$="-lens-kaplama"]'), function(x){ var b = x.getBoundingClientRect(); return b.height > 0 && b.top < 400 && !x.closest('.bg26-mm,.bg26-bar,.bg26-set'); }); if (!native && a.matches(':hover')) mmShow(a, k); }, 200); });
      a.addEventListener('mouseleave', mmHide);
    });
  }

  /* ---------- ana sayfa: populer cihazlar ---------- */
  var POP = ['sony-alpha-a7-iv-kaplama','sony-alpha-a6700-kaplama','sony-zv-e10-ii-kaplama','sony-fx3-kaplama','canon-eos-r6-mark-ii-kaplama','canon-eos-r50-kaplama','nikon-z6-iii-kaplama','nikon-zf-kaplama','fujifilm-x-t5-kaplama','dji-mini-4-pro-kaplama','dji-air-3s-kaplama','dji-osmo-pocket-3-kaplama'];
  function popHome(){
    if (location.pathname !== '/' || document.querySelector('.bg26-pop')) return;
    var find = document.querySelector('.bg-find'); if (!find || !find.parentElement) return;
    var list = POP.map(function(k){ return BYSLUG[k]; }).filter(Boolean); if (!list.length) return;
    var sec = document.createElement('section'); sec.className = 'bg26-pop';
    sec.innerHTML = '<div class="bg26-pop-h"><div><h2>En çok kaplanan cihazlar</h2><p>Her cihazın sayfasında 39 deseni o cihazın üzerinde görebilirsin.</p></div>' +
      '<div class="bg26-pop-tabs"><a href="/kamera">Tüm kameralar</a><a href="/lens">Tüm lensler</a><a href="/drone">Dronelar</a><a href="/aksiyon-kamera">Aksiyon</a><a href="/gimbal">Gimbal</a></div></div>' +
      '<div class="bg26-pop-g">' + list.map(function(d, i){ var cv = COVERS[i % COVERS.length]; return '<a class="bg26-it" href="/' + d.s + '" data-bg-v="' + cv + '"><span class="im"><img loading="lazy" ' + tattr(d, cv) + ' alt="' + esc(d.b + ' ' + d.m) + ' kaplama"></span><span class="tx"><span class="ty">' + TYPE[d.t] + '</span><span class="nm">' + esc(d.b + ' ' + d.m) + '</span><span class="pr">' + fmt(d.p) + ' · 39 desen</span></span></a>'; }).join('') + '</div>' +
      '<div class="bg26-pop-more"><a href="#" data-bg26-open="">Tüm modellerde ara (' + ALL.length + ')</a></div>';
    find.parentElement.insertBefore(sec, find.nextSibling);
    sec.querySelector('[data-bg26-open]').addEventListener('click', function(e){ e.preventDefault(); openPicker(null, ''); });
  }
  /* ---------- eski genel urun: cihaz sayfasi varsa oraya gonder ---------- */
  (function(){
    if (!/^\/betaguard-kaplama\/?$/.test(location.pathname)) return;
    var p = parseQ('/betaguard-kaplama' + location.search) || {};
    if (p.cihaz && BYKEY[p.cihaz.toLowerCase()]) location.replace('/' + BYKEY[p.cihaz.toLowerCase()].s + (p.desen ? '?desen=' + p.desen : ''));
  })();

  /* ---------- urun sayfasi: kargo / teslimat satiri ---------- */
  function shipLine(dev){
    var pr = document.querySelector('[data-bg-pprice]'); if (!pr || document.querySelector('.bg26-ship')) return;
    var el = document.createElement('div'); el.className = 'bg26-ship';
    var IC = {kargo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h11v9H3z"/><path d="M14 9h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>', saat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>', hed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M3.5 13h17M12 9v11"/><path d="M12 9c-2.5 0-4.5-1-4.5-2.7S9.6 4 12 9zM12 9c2.5 0 4.5-1 4.5-2.7S14.4 4 12 9z"/></svg>'};
    el.innerHTML = '<div>' + IC.kargo + '<span><b>' + (dev.p >= 2000 ? 'Kargo ücretsiz' : 'Kargo 200 ₺') + '</b><small>' + (dev.p >= 2000 ? 'Aras Kargo ile' : '2.000 ₺ üzeri ücretsiz') + '</small></span></div>' +
      '<div>' + IC.saat + '<span><b>1-2 iş günü</b><small>içinde kargoda</small></span></div>' +
      '<div>' + IC.hed + '<span><b>Uygulama seti</b><small>hediye</small></span></div>';
    pr.parentNode.insertBefore(el, pr.nextSibling);
  }
  /* ---------- sepet cekmecesi: setini tamamla ---------- */
  function cartUpsell(){
    var head = [].slice.call(document.querySelectorAll('.rich-text')).find(function(e){ return e.children.length === 0 && /^Alışveriş Sepetim/.test(e.textContent.trim()); });
    var hv = !!(head && head.getBoundingClientRect().width > 0 && head.getBoundingClientRect().right > 0 && head.getBoundingClientRect().left < window.innerWidth);
    document.documentElement.classList.toggle('bg-cart-open', hv);
    if (!head) { var old = document.querySelector('.bg26-cart'); if (old) old.remove(); return; }
    var root = head; for (var i = 0; i < 8 && root; i++) { root = root.parentElement; var r = root.getBoundingClientRect(); if (r.width > 300 && r.height > 400) break; }
    if (!root) return;
    var items = [].slice.call(root.querySelectorAll('a[href*="-kaplama"]')).filter(function(a){ return !a.closest('.bg26-cart'); }).map(function(a){ return a.getAttribute('href').split('?')[0].replace(/^\//, ''); });
    items = items.filter(function(v, i, arr){ return arr.indexOf(v) === i; });
    var devs = items.map(function(sl){ return BYSLUG[sl]; }).filter(Boolean);
    var tot = root.querySelector('.rich-text') ? [].slice.call(root.querySelectorAll('.rich-text')).find(function(e){ return e.children.length === 0 && e.textContent.trim() === 'Toplam'; }) : null;
    var foot = tot; for (var j = 0; j < 4 && foot; j++) { if (foot.parentElement === root) break; foot = foot.parentElement; }
    if (!foot || !devs.length) { var o2 = document.querySelector('.bg26-cart'); if (o2) o2.remove(); return; }
    var ds = 'line-black'; var dt = [].slice.call(root.querySelectorAll('.rich-text')).find(function(e){ return e.children.length === 0 && DSLUG[slug(e.textContent.trim())]; }); if (dt) ds = slug(dt.textContent.trim());
    var n = [].slice.call(root.querySelectorAll('a[href*="-kaplama"] img, a[href*="betaguard-kaplama"] img')).filter(function(im){ return !im.closest('.bg26-cart'); }).length || devs.length;
    var seen = {}; items.forEach(function(k){ seen[k] = 1; });
    var rec = []; devs.forEach(function(d){ companions(d).forEach(function(c){ if (!seen[c.s] && rec.indexOf(c) < 0) rec.push(c); }); });
    rec = rec.slice(0, 4);
    var sig = items.join(',') + '|' + ds + '|' + n; var box = document.querySelector('.bg26-cart');
    if (box && box.getAttribute('data-sig') === sig) return;
    if (!box) { box = document.createElement('div'); box.className = 'bg26-cart'; }
    box.setAttribute('data-sig', sig);
    var note = window.BG_YS ? ('✓ Yıl sonu: tüm kaplamalarda <b>%20 indirim</b> ödemede uygulanır') : n >= 3 ? '✓ 3 kaplama: 500 ₺ indirim ödemede uygulanır' : n === 2 ? '✓ 250 ₺ indirim ödemede uygulanır · 3. kaplamada toplam 500 ₺' : 'Bir kaplama daha ekle, <b>250 ₺ indirim</b> kazan';
    box.innerHTML = '<div class="bg26-cart-h"><b>Setini tamamla</b><small>' + esc(DSLUG[ds]) + ' deseniyle</small></div><div class="bg26-cart-n">' + note + '</div>' +
      (rec.length ? '<div class="bg26-cart-g">' + rec.map(function(c){ return '<a href="/' + c.s + '?desen=' + ds + '"><span class="im"><img loading="lazy" ' + tattr(c, ds) + ' alt="' + esc(c.b + ' ' + c.m) + ' kaplama"></span><span><span class="n">' + esc(c.b + ' ' + c.m) + '</span><span class="p">' + fmt(c.p) + '</span></span></a>'; }).join('') + '</div>' : '');
    if (box.parentElement !== root) root.insertBefore(box, foot);
  }
  /* ---------- 404 ---------- */
  function notFound(){
    if (document.querySelector('.bg26-404')) return;
    var t = [].slice.call(document.querySelectorAll('.rich-text,h1,h2')).find(function(e){ return e.children.length === 0 && /Aradığınız sayfa bulunamadı/.test(e.textContent); });
    if (!t) return;
    var box = t.parentElement && t.parentElement.parentElement; if (!box) return;
    box.className = 'bg26-404'; box.removeAttribute('style');
    box.innerHTML = '<div><span class="bg-eyebrow">404</span><h1>Bu sayfa yok ama cihazın var</h1><p>Aradığın sayfa taşınmış ya da kaldırılmış olabilir. Cihazını aşağıdan bulabilir ya da kategorilere dönebilirsin.</p><div class="r"><button class="g" data-bg26-open="">Cihazını ara</button><a href="/kamera">Kamera</a><a href="/lens">Lens</a><a href="/drone">Drone</a><a href="/">Ana sayfa</a></div></div>';
    box.querySelector('[data-bg26-open]').addEventListener('click', function(){ openPicker(null, ''); });
  }

  /* ---------- v27: akilli kategori izgarasi (anlik filtre, arama, populerlik sirasi) ---------- */
  var BRANDRANK = { Sony: 0, Canon: 1, Nikon: 2, Fujifilm: 3, DJI: 0, Panasonic: 4, Sigma: 5, Tamron: 6, GoPro: 1, Insta360: 2, Zhiyun: 1 };
  var NEW = /\b(V|IV|III|II)\b$|Mark (II|III|IV)|Z6 III|Z8|Z9|Zf|R6 Mark II|R5 Mark II|R8|A7C II|A7 V|A6700|ZV-E10 II|X-T5|X-H2|Mini 5|Air 3S|Mavic 4|Neo 2|Avata 2|Osmo 360|Pocket 3|RS 4|RS 5|Action 5/;
  function rank(d){
    var r = 0, i = POP.indexOf(d.s); if (i >= 0) r += 100 - i * 4;
    i = CPOP.indexOf(d.m); if (i >= 0) r += 60 - i * 2;
    if (d.t === 'L') LPOP.forEach(function(k){ if (new RegExp('(^|[^0-9])' + k[0].replace('-', '\\-')).test(d.m)) r = Math.max(r, k[1] * 3); });
    if (NEW.test(d.m)) r += 6;
    r -= (BRANDRANK[d.b] === undefined ? 7 : BRANDRANK[d.b]) * 2;
    if (/^(E |DX|XC|EF-S|EF |AF-S|AF-P|D\d{2,4}\b|NEX|Alpha A5|Coolpix|PowerShot|1[0-9]00D|Rebel)/.test(d.m)) r -= 4;
    return r;
  }
  /* drone + aksiyon: en guncel model ustte (cikis yili.ay); drone aksesuarlari (kumanda/gozluk) drone'lardan sonra */
  var YEAR = {
    'Lito X1': 2026.04, 'Lito 1': 2026.04, 'Avata 360': 2026.02, 'Mini 5 Pro': 2025.09, 'Neo 2': 2025.11, 'Mavic 4 Pro': 2025.05, 'Flip': 2025.01, 'Air 3S': 2024.10, 'Neo': 2024.09,
    'Avata 2': 2024.04, 'Mini 4 Pro': 2023.09, 'Air 3': 2023.07, 'Mavic 3 Pro': 2023.04, 'Mini 3': 2022.12, 'Mavic 3 Classic': 2022.11, 'Avata': 2022.08,
    'Mini 3 Pro': 2022.05, 'Mavic 3': 2021.11, 'Air 2S': 2021.04, 'Mavic Mini 2': 2020.11, 'Mavic Air 2': 2020.04, 'Mavic Mini': 2019.10, 'Tello': 2018.01,
    'Mavic Air': 2018.01, 'Spark': 2017.05, 'Phantom 4 / 4 Pro': 2016.11, 'Mavic Pro': 2016.09, 'Phantom 3 Pro': 2015.04, 'Phantom 3': 2015.04, 'Inspire 1': 2014.11,
    'Goggles N3': 2024.09, 'Goggles 3': 2024.04, 'RC Motion 3': 2024.04, 'Goggles Integra': 2023.04, 'RC 2': 2023.07, 'RC Motion 2': 2022.08, 'RC': 2022.05,
    'FPV Goggles V2': 2021.03, 'RC-N1 / N2 / N3': 2020.04,
    'Osmo Pocket 4P': 2026.03, 'X6': 2026.04, 'Luna Ultra': 2026.01, 'Osmo Pocket 4': 2025.11, 'Osmo Action 6': 2025.11, 'Osmo Nano': 2025.09, 'Osmo 360': 2025.07,
    'X5': 2025.04, 'X4 Air': 2025.09, 'Osmo Action 5 Pro': 2024.09, 'X4': 2024.04, 'Osmo Pocket 3': 2023.10, 'GO 3': 2023.06, 'Ace Pro': 2023.11,
    'Hero 9 / 10 / 11 / 12 Black': 2023.09, 'X3': 2022.09, 'Osmo Action 2': 2021.10, 'One X2': 2020.10, 'Osmo Pocket 2': 2020.10, 'Hero 8 Black': 2019.10,
    'Max': 2019.10, 'Hero 7 Black': 2018.09, 'Hero 7 Silver / White': 2018.09, 'Osmo Pocket': 2018.11, 'Hero 5': 2016.09 };
  function yr(d){ var y = YEAR[d.m] || 2000; if (d.t === 'D' && /^(RC|Goggles|FPV Goggles)/.test(d.m)) y -= 100; return y; }
  /* gimbal: populerlik sirasi */
  var GPOP = ['RS 4 Mini', 'RS 4', 'Osmo Mobile 8', 'RS 4 Pro', 'RS 3 Mini', 'RS 5', 'RS 3', 'Osmo Mobile SE', 'Weebill S', 'RS 3 Pro', 'Smooth X', 'Weebill Lab', 'RSC 2',
    'Osmo Mobile 3', 'Crane 2', 'Ronin SC', 'Ronin-S', 'RS 2', 'OM 4 SE', 'Smooth 4', 'AirCross 2', 'Weebill', 'Plus', 'A2000'];
  function gi(d){ var i = GPOP.indexOf(d.m); return i < 0 ? 99 : i; }
  function popCmp(a, b){ return rank(b) - rank(a) || a.b.localeCompare(b.b) || a.m.localeCompare(b.m, 'tr'); }
  function catCmp(a, b){
    if (a.t === 'D' || a.t === 'A') { var d = yr(b) - yr(a); if (d) return d; }
    if (a.t === 'G') { var g = gi(a) - gi(b); if (g) return g; }
    return popCmp(a, b);
  }
  var SORTS = { pop: ['Popüler', catCmp],
                az: ['A → Z', function(a, b){ return a.b.localeCompare(b.b) || a.m.localeCompare(b.m, 'tr', { numeric: true }); }],
                pl: ['Fiyat ↑', function(a, b){ return a.p - b.p || a.m.localeCompare(b.m, 'tr'); }],
                ph: ['Fiyat ↓', function(a, b){ return b.p - a.p || a.m.localeCompare(b.m, 'tr'); }] };
  var LIMIT = 24;
  function brandOf(sl, c){ var s = c.subs.filter(function(x){ return x[1] === sl; })[0]; return s ? s[0] : ''; }
  function inBrand(d, bn){ return !bn || d.b === bn || (bn === 'DJI Osmo' && d.b === 'DJI'); }
  /* ikas'in kendi siralama/filtre cubugu bizim izgarada ise yaramiyor: her genislikte gizle */
  function hideTb(){
    [].forEach.call(document.querySelectorAll('div,span,button'), function(e){
      if (e.children.length || !/^(Öne Çıkanlar|Filtreler)$/.test(e.textContent.trim()) || e.offsetHeight <= 0 || e.closest('.bg27,.bg26-bar,header')) return;
      var r = e; for (var i = 0; i < 6 && r.parentElement; i++) { var p = r.parentElement; if (/Öne Çıkanlar/.test(p.textContent) && /Filtreler/.test(p.textContent) && p.textContent.trim().length < 60) r = p; else break; }
      if (!r.classList.contains('bg27-ikas')) r.classList.add('bg27-ikas');
    });
  }
  function smartGrid(grid){
    var ci = catInfo(); if (!ci) return;
    var host = document.querySelector('.bg27');
    if (host) { if (grid && !grid.classList.contains('bg27-ikas')) grid.classList.add('bg27-ikas'); hideTb(); return; }
    var bar = document.querySelector('.bg26-bar'); if (!bar || !grid) return;
    var c = CATS[ci.k], bn = brandOf(ci.on, c);
    /* base = kategorinin TUM markalari; marka filtresi st.brand ile list() icinde (cip ile marka degisince bos kalmasin) */
    var base = ALL.filter(function(d){ return d.t === ci.k; });
    if (!base.filter(function(d){ return inBrand(d, bn); }).length) return;
    document.documentElement.classList.add('bg27-on'); grid.classList.add('bg27-ikas');
    var sq = ''; try { sq = new URLSearchParams(location.search).get('s') || ''; } catch (x) {}   /* v50: ikas arama sayfasi (?s=) da ayni alaka sirasini kullanir */
    var st = { q: sq, sort: 'pop', n: LIMIT, brand: sq ? '' : bn, kind: '' };
    var TOPS = {};
    function topset(b){ if (!TOPS[b]) { var l = base.filter(function(d){ return inBrand(d, b); }), t = {}; l.slice().sort(popCmp).slice(0, Math.min(12, Math.ceil(l.length / 6))).forEach(function(d){ t[d.s] = 1; }); TOPS[b] = t; } return TOPS[b]; }
    host = document.createElement('section'); host.className = 'bg27'; host.setAttribute('aria-label', TYPE[ci.k] + ' kaplama modelleri');
    host.innerHTML = '<div class="bg27-h"><h1>' + esc((bn ? bn + ' ' : '') + TYPE[ci.k]) + ' Kaplama</h1><small class="bg27-sub"></small>' +
      '<div class="bg27-tools"><input class="bg27-in" type="search" placeholder="Model ara: ' + (ci.k === 'L' ? '24-70, 50mm, 70-200…' : ci.k === 'K' ? 'A7 IV, R6, Z6 III…' : ci.k === 'D' ? 'Mini 4 Pro, Air 3S…' : ci.k === 'G' ? 'RS 4, Weebill…' : 'Pocket 3, Hero…') + '" autocomplete="off" aria-label="Model ara">' +
      '<select class="bg27-sort" aria-label="Sırala">' + Object.keys(SORTS).map(function(k){ return '<option value="' + k + '">' + (k === 'pop' && (ci.k === 'D' || ci.k === 'A') ? 'En yeni' : SORTS[k][0]) + '</option>'; }).join('') + '</select></div></div>' +
      '<div class="bg27-g"></div><div class="bg27-more"></div>';
    bar.insertAdjacentElement('afterend', host);
    /* ikas'in kendi baslik satirini ve siralama arac cubugunu gizle (bizim izgara yerini aldi) */
    try {
      var pn = (window.__IKAS_DATA__ && window.__IKAS_DATA__.pageSpecificData && window.__IKAS_DATA__.pageSpecificData.name) || TYPE[ci.k];
      var bt = bar.getBoundingClientRect().top;
      [].forEach.call(document.querySelectorAll('div,span,h1,h2,h3'), function(e){
        if (e.children.length || e.offsetHeight <= 0 || e.textContent.trim() !== pn || e.getBoundingClientRect().top >= bt || e.closest('header,nav,a,button,.bg27,.bg26-bar,.bg26-ov,.bg-mob,[data-bg-top]') || e.getBoundingClientRect().top < 72) return;
        var r = e; for (var i = 0; i < 3 && r.parentElement; i++) { var pt = r.parentElement.textContent.trim().replace(/\s+/g, ' '); if (new RegExp('^' + pn.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*\\(\\s*\\d+ ürün\\s*\\)$').test(pt)) r = r.parentElement; else break; }
        r.classList.add('bg27-ikas');
      });
      var tb = [].filter.call(document.querySelectorAll('div'), function(e){ return e.offsetHeight > 0 && e.offsetHeight < 80 && /Öne Çıkanlar/.test(e.textContent) && /Sütun|Filtre/.test(e.textContent) && !e.contains(bar) && !e.closest('.bg27'); });
      tb.sort(function(a, b){ return b.offsetWidth - a.offsetWidth; }); if (tb[0]) tb[0].classList.add('bg27-ikas');
    } catch (x) {}
    var g = host.querySelector('.bg27-g'), more = host.querySelector('.bg27-more'), sub = host.querySelector('.bg27-sub'), inp = host.querySelector('.bg27-in'), sel = host.querySelector('.bg27-sort');
    if (sq && inp) inp.value = sq;
    function list(){
      var l = base.filter(function(d){ return inBrand(d, st.brand) && inKind(d, ci.k, st.kind); });
      st.pats = null;
      if (st.q.trim()) {   /* aramada alaka sirasi; bu turde yoksa tum cihazlar; desen adi yazildiysa o desenle */
        var sr = search(st.q, ci.k); st.pats = sr.pats;
        if (sr.blank || (sr.pats && !sr.rest)) return l.slice().sort(SORTS[st.sort][1]);
        var fr = sr.list.filter(function(d){ return inBrand(d, st.brand) && inKind(d, ci.k, st.kind); });
        if (!fr.length && st.kind) fr = sr.list;
        if (fr.length) return fr;
        var al = search(st.q); st.pats = al.pats; return al.list;
      }
      l = l.slice().sort(SORTS[st.sort][1]);
      return l;
    }
    function card(d, i){
      var cv = st.pats ? st.pats[i % st.pats.length] : COVERS[(i + ALL.indexOf(d)) % COVERS.length], nt = d.t === 'D' || d.t === 'A', top = !nt && !!topset(st.brand)[d.s], nw = nt ? yr(d) >= 2025 : (!top && NEW.test(d.m) && rank(d) > 0);
      return '<a class="bg27-c" href="/' + d.s + '" data-bg-v="' + cv + '"><span class="im">' + (top ? '<span class="tag">POPÜLER</span>' : nw ? '<span class="tag nw">YENİ MODEL</span>' : '') + '<img loading="lazy" decoding="async" ' + tattr(d, cv) + ' alt="' + esc(d.b + ' ' + d.m) + ' ' + esc(DSLUG[cv] || '') + ' kaplama"></span>' +
        '<span class="tx"><span class="ty">' + tyOf(d) + ' · ' + esc(d.b) + '</span><span class="nm">' + esc(d.m) + '</span><span class="pr">' + fmt(d.p) + '<small>39 desen · önizlemeli</small></span><span class="go">Desen seç →</span></span></a>';
    }
    function draw(){
      var l = list(), show = l.slice(0, st.n);
      sub.textContent = l.length + ' model' + (st.q.trim() ? ' bulundu' : '') + ' · her birinde 39 desen · 1-2 iş gününde kargoda';
      g.innerHTML = show.length ? show.map(card).join('') : '<div class="bg27-empty">Bu aramayla eşleşen önizlemeli model yok.<br>Modelin listede yoksa <a href="#" data-bg27-open>cihazını ara</a> ya da <a href="' + WA + '" target="_blank" rel="noopener">WhatsApp\'tan yaz</a>, üretebiliyorsak hemen söyleyelim.</div>';
      more.innerHTML = l.length > show.length ? '<button type="button" data-more>Daha fazla göster <span style="opacity:.7">(' + (l.length - show.length) + ')</span></button><button type="button" data-all>Tümünü göster</button>' : '';
    }
    host.addEventListener('click', function(e){
      var b = e.target.closest('button,[data-bg27-open]'); if (!b) return; e.preventDefault();
      if (b.hasAttribute('data-more')) { st.n += LIMIT; draw(); }
      else if (b.hasAttribute('data-all')) { st.n = 9999; draw(); }
      else if (b.hasAttribute('data-bg27-open')) openPicker(null, ci.k);
    });
    inp.addEventListener('input', function(){ st.q = inp.value; st.n = LIMIT; draw(); });
    sel.addEventListener('change', function(){ st.sort = sel.value; st.n = LIMIT; draw(); });
    /* drone alt turleri: /drone#gozluk, /drone#kumanda */
    function setKind(k, go){
      st.kind = kindOk(ci.k, k) ? k : ''; st.brand = ''; st.n = LIMIT; draw();
      var g = grpOf(ci.k, st.kind), on = null;
      [].forEach.call(bar.querySelectorAll('.bg26-chips a'), function(x){ var y = (x.getAttribute('data-kind') || '') === st.kind; x.classList.toggle('on', y); x.setAttribute('aria-pressed', y ? 'true' : 'false'); if (y) on = x; });
      if (on && go) { var w = on.parentElement; w.scrollTo({ left: Math.max(0, on.offsetLeft - (w.clientWidth - on.offsetWidth) / 2), behavior: 'smooth' }); }
      host.querySelector('h1').firstChild.textContent = (g ? g[2] : st.kind ? KINDS[st.kind][1] : TYPE[ci.k]) + ' Kaplama';
      if (ci.k === 'D') inp.placeholder = 'Model ara: ' + (st.kind === 'gozluk' ? 'Goggles 3, N3…' : st.kind === 'kumanda' ? 'RC 2, RC-N3…' : 'Mini 4 Pro, Air 3S…');
      var cd = document.querySelector('.bg26-catdesc'); if (cd) cd.style.display = st.kind === 'gozluk' || st.kind === 'kumanda' ? 'none' : '';
      if (go) window.scrollTo({ top: Math.max(0, bar.getBoundingClientRect().top + window.pageYOffset - 110), behavior: 'smooth' });
    }
    function hashKind(){ return (location.hash || '').toLowerCase().replace(/^#/, ''); }
    if (GRP[ci.k]) window.addEventListener('hashchange', function(){ if (!host.isConnected || !catInfo() || catInfo().k !== ci.k) return; var h = kindOk(ci.k, hashKind()) ? hashKind() : ''; if (h !== st.kind) { st.q = inp.value = ''; setKind(h, true); } });
    /* marka cipleri: sayfa yenilemeden filtrele */
    bar.addEventListener('click', function(e){
      var a = e.target.closest('.bg26-chips a'); if (!a) return;
      if (GRP[ci.k]) {
        e.preventDefault(); e.stopPropagation(); var kd = a.getAttribute('data-kind') || '';
        st.q = inp.value = ''; setKind(kd, true);
        try { history.replaceState(history.state, '', '/' + c.root + (kd ? '#' + kd : '')); } catch (x) {}
        return;
      }
      var sl = (a.getAttribute('href') || '').replace(/^\//, ''), nb = sl === c.root ? '' : brandOf(sl, c);
      if (sl !== c.root && !nb) return;
      e.preventDefault(); e.stopPropagation();
      st.brand = nb; st.n = LIMIT; draw();
      [].forEach.call(bar.querySelectorAll('.bg26-chips a'), function(x){ x.classList.toggle('on', x === a); });
      host.querySelector('h1').firstChild.textContent = (nb ? nb + ' ' : '') + TYPE[ci.k] + ' Kaplama';
      var cd = document.querySelector('.bg26-catdesc'); if (cd) cd.style.display = nb === bn ? '' : 'none';   /* ikas aciklamasi ilk acilan markaya ait */
      try { history.replaceState(null, '', '/' + sl); } catch (x) {}
      window.scrollTo({ top: host.getBoundingClientRect().top + window.pageYOffset - 90, behavior: 'smooth' });
    }, true);
    if (GRP[ci.k] && kindOk(ci.k, hashKind())) setKind(hashKind());
    else { draw(); if (GRP[ci.k] && bn) { var one = bar.querySelector('[data-kind=""]'); if (one) one.classList.remove('on'); } }
  }
  /* ---------- v51: arama sayfasi (/search?s=...) ----------
     ikas'in kendi listesi alakasiz siraliydi ("canon r" -> adaptor ve EF lensler), desen adi yazilinca 740 urunu rastgele
     diziyordu ve bazi kartlar gorselsiz geliyordu. Yerine ust arama paneliyle ayni motor: alaka sirali cihazlar, karisik desenler. */
  /* site ici arama sonuc sayfalari Google dizinine girmesin (ince / kopya icerik); baska sayfaya gecince etiket kalkar */
  function searchRobots(){
    var on = /^\/search\/?$/.test(location.pathname), m = document.querySelector('meta[name="robots"][data-bg-sr]');
    if (on && !m) { m = document.createElement('meta'); m.setAttribute('name', 'robots'); m.setAttribute('content', 'noindex,follow'); m.setAttribute('data-bg-sr', '1'); (document.head || document.documentElement).appendChild(m); }
    else if (!on && m) m.remove();
  }
  function searchPage(){
    searchRobots();
    if (!/^\/search\/?$/.test(location.pathname)) return;
    var q = ''; try { q = (new URLSearchParams(location.search).get('s') || '').trim(); } catch (x) {}
    var app = document.getElementById('app') || document.body;
    var host = document.querySelector('.bg27s'), col = null, row = null;
    if (host && host.parentElement && app.contains(host)) col = host.parentElement;   /* baslik satiri gizlendikten sonra yeniden aranmaz */
    else {
      if (host) { host.remove(); host = null; }
      var h = [].slice.call(app.querySelectorAll('.rich-text,h1,h2')).find(function(x){ return x.children.length === 0 && x.textContent.trim() === 'Arama' && x.offsetWidth > 0; });
      if (!h) return;
      row = h.parentElement;
      while (row.parentElement && row.parentElement !== app && getComputedStyle(row.parentElement).display.indexOf('flex') >= 0 && getComputedStyle(row.parentElement).flexDirection === 'row') row = row.parentElement;
      col = row.parentElement; if (!col || col === document.body || col === app) return;
    }
    function hide(){ [].forEach.call(col.children, function(c){ if (c !== host && !c.classList.contains('bg27-ikas')) c.classList.add('bg27-ikas'); }); }
    if (host && host.__urlq === q) { hide(); return; }   /* adresteki arama degismedi (kutuya yazilan daraltma korunur) */
    document.documentElement.classList.add('bg27-on');
    if (!host) {
      host = document.createElement('section'); host.className = 'bg27 bg27s'; host.setAttribute('aria-label', 'Arama sonuçları');
      host.innerHTML = '<div class="bg27-h"><div><h1>Arama</h1><small class="bg27-sub"></small></div>' +
        '<div class="bg27-tools"><input class="bg27-in" type="search" placeholder="Model ya da desen: A7 IV, Mini 4 Pro, Royal Gold…" autocomplete="off" aria-label="Model ya da desen ara"></div></div>' +
        '<div class="bg27-g"></div><div class="bg27-more"></div>';
      col.insertBefore(host, row.nextSibling);
      host.addEventListener('click', function(e){
        var b = e.target.closest('button,[data-bg27-open]'); if (!b) return; e.preventDefault();
        if (b.hasAttribute('data-more')) { host.__n += LIMIT; host.__draw(); }
        else if (b.hasAttribute('data-all')) { host.__n = 9999; host.__draw(); }
        else if (b.hasAttribute('data-bg27-open')) openPicker(null, '');
      });
      host.querySelector('.bg27-in').addEventListener('input', function(){ host.__q = this.value.trim(); host.__n = LIMIT; host.__draw(); });
      host.__draw = function(){
        var qq = host.__q, sr = search(qq), l = sr.list, pats = sr.pats && sr.pats.length ? sr.pats : null, none = false, cov = mix(16);
        if (sr.blank || (pats && !sr.rest)) l = ALL.slice().sort(popCmp);
        else if (!l.length) { none = true; pats = null; l = POP.map(function(k){ return BYSLUG[k]; }).filter(Boolean); }
        var show = l.slice(0, host.__n);
        function one(d, i){
          var cv = pats ? pats[i % pats.length] : cov[i % cov.length];
          return '<a class="bg27-c" href="/' + d.s + '" data-bg-v="' + cv + '"><span class="im"><img loading="lazy" decoding="async" ' + tattr(d, cv) + ' alt="' + esc(d.b + ' ' + d.m) + ' ' + esc(DSLUG[cv] || '') + ' kaplama"></span>' +
            '<span class="tx"><span class="ty">' + tyOf(d) + ' · ' + esc(d.b) + '</span><span class="nm">' + esc(d.m) + '</span><span class="pr">' + fmt(d.p) + '<small>' + esc(DSLUG[cv] || '39 desen') + ' · 39 desen</small></span><span class="go">Desen seç →</span></span></a>';
        }
        host.querySelector('h1').textContent = qq ? '“' + qq + '”' : 'Tüm modeller';
        host.querySelector('.bg27-sub').textContent = none ? 'Bu aramayla eşleşen model bulamadık.'
          : (pats ? (pats.length === 1 ? DSLUG[pats[0]] + ' deseniyle ' : pats.length + ' desenle ') : '') + l.length + ' model · her birinde 39 desen · 1-2 iş gününde kargoda';
        host.querySelector('.bg27-g').innerHTML =
          (none ? '<div class="bg27-empty">Yazımı kontrol edip yalnız model adını deneyebilirsin (ör. “a7 iv”, “mini 4 pro”, “24-70”).<br>Modelin listede yoksa <a href="#" data-bg27-open>tüm modellerde ara</a> ya da <a href="' + WA + '" target="_blank" rel="noopener">WhatsApp\'tan yaz</a>, üretebiliyorsak hemen söyleyelim.</div><div class="bg27-sep">En çok kaplanan cihazlar</div>' : '') +
          show.map(one).join('');
        host.querySelector('.bg27-more').innerHTML = l.length > show.length ? '<button type="button" data-more>Daha fazla göster <span style="opacity:.7">(' + (l.length - show.length) + ')</span></button><button type="button" data-all>Tümünü göster</button>' : '';
      };
    }
    host.__urlq = q; host.__q = q; host.__n = LIMIT;
    var inp = host.querySelector('.bg27-in'); if (inp.value.trim() !== q) inp.value = q;
    host.__draw(); hide();
  }

  /* ---------- dongu ---------- */
  /* diger bloklar icin kucuk API (13_v27 kumanda secimi kullanir) */
  var SLUGOF = {}; DESEN.forEach(function(n){ SLUGOF[n] = slug(n); });
  window.__BG = { CDN: CDN, DSLUG: DSLUG, SLUGOF: SLUGOF, curDesen: curDesen, cur: cur, img: img, timg: timg, BYSLUG: BYSLUG, CATS: CATS, subByHash: subByHash, mix: mix, feat: feat, featured: FEATURED, out: isOut, cover: cover, best: BEST };

  var q = false;
  function run(){ try { rewrite(); var g = cards(); catPage(g); smartGrid(g); devPage(); wireMenu(); popHome(); cartUpsell(); notFound(); } catch (e) {} try { searchPage(); } catch (e) {} }
  function sch(){ if (q) return; q = true; setTimeout(function(){ q = false; run(); }, 120); }
  function go(){ run(); if (location.hash === '#desenler') { var tries = 0; (function t(){ var sec = document.querySelector('[data-bg-desen]'); if (sec) sec.scrollIntoView({ block: 'start' }); else if (tries++ < 30) setTimeout(t, 200); })(); } new MutationObserver(sch).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-bg-ptitle', 'data-bg-pinfo'] }); }
  if (document.readyState !== 'loading') setTimeout(go, 300); else document.addEventListener('DOMContentLoaded', function(){ setTimeout(go, 300); });
  var lastUrl = location.href;
  setInterval(function(){ if (location.href !== lastUrl) { lastUrl = location.href; var b = document.querySelector('.bg26-set'); if (b) b.removeAttribute('data-sig'); sch(); } }, 500);
})();
