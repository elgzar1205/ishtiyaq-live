/* Ishtiyaq Live - original animated entrance art (vector, transform/opacity only). */
(function () {
  var U = 0;
  var CSS = '.entx{position:fixed;left:0;right:0;top:0;bottom:0;z-index:99;pointer-events:none;overflow:hidden;animation:exfade 4.8s linear forwards}@keyframes exfade{0%,90%{opacity:1}100%{opacity:0}}'
    + '.exbg{position:absolute;left:0;right:0;top:0;bottom:0;background:radial-gradient(ellipse at 50% 42%,rgba(var(--c),.5),rgba(var(--c),.14) 48%,rgba(0,0,0,.4) 100%);animation:exbg 4.8s ease forwards}@keyframes exbg{0%{opacity:0}14%,84%{opacity:1}100%{opacity:0}}'
    + '.exact{position:absolute;top:27%;left:50%;width:min(125vw,560px);margin-left:calc(min(125vw,560px) / -2);animation:exmove 4.6s linear forwards;will-change:transform}'
    + '@keyframes exmove{0%{transform:translateX(-125vw)}45%{transform:translateX(-7vw)}55%{transform:translateX(7vw)}100%{transform:translateX(125vw)}}'
    + '.exact.hi{top:17%}.exact svg{display:block;width:100%;height:auto;overflow:visible}'
    + '.exin{animation:exbreath 1.1s ease-in-out infinite alternate}@keyframes exbreath{from{transform:scale(1)}to{transform:scale(1.035)}}'
    + '.exl{transform-box:fill-box;transform-origin:50% 6%;animation:exleg .46s ease-in-out infinite alternate}.exl.r{animation-direction:alternate-reverse}.exl.f{animation-duration:.27s}'
    + '@keyframes exleg{from{transform:rotate(-26deg)}to{transform:rotate(26deg)}}'
    + '.ext{transform-box:fill-box;transform-origin:100% 40%;animation:extail .8s ease-in-out infinite alternate}@keyframes extail{from{transform:rotate(-12deg)}to{transform:rotate(14deg)}}'
    + '.exbob{animation:exbob .46s ease-in-out infinite alternate}.exbob.f{animation-duration:.27s}@keyframes exbob{from{transform:translateY(0)}to{transform:translateY(-5px)}}'
    + '.exw{transform-box:fill-box;transform-origin:50% 50%;animation:exspin .3s linear infinite}@keyframes exspin{to{transform:rotate(360deg)}}'
    + '.exfl{transform-box:fill-box;transform-origin:50% 100%;animation:exfl .32s ease-in-out infinite alternate}@keyframes exfl{from{transform:scale(.8,.78)}to{transform:scale(1.12,1.3)}}'
    + '.excape{transform-box:fill-box;transform-origin:0 0;animation:excape .55s ease-in-out infinite alternate}@keyframes excape{from{transform:skewX(-7deg)}to{transform:skewX(9deg)}}'
    + '.exgl{animation:exgl .7s ease-in-out infinite alternate}@keyframes exgl{from{opacity:.35}to{opacity:1}}'
    + '.exfloat{animation:exfloat .9s ease-in-out infinite alternate}@keyframes exfloat{from{transform:translateY(0)}to{transform:translateY(-12px)}}'
    + '.exrec{animation:exrec .9s ease-out infinite}@keyframes exrec{0%,60%{transform:translateX(0)}70%{transform:translateX(-12px)}100%{transform:translateX(0)}}'
    + '.exfl2{animation:exblink .9s steps(1) infinite}@keyframes exblink{0%,58%{opacity:0}60%,70%{opacity:1}72%,100%{opacity:0}}'
    + '.exarm{transform-box:fill-box;transform-origin:50% 8%;animation:exleg .6s ease-in-out infinite alternate}'
    + '.exp{position:absolute;top:0;width:8px;height:8px;border-radius:50%;opacity:0;background:rgba(var(--pc),.95);animation:exfall var(--t) linear var(--d) infinite;will-change:transform,opacity}'
    + '.exp.up{top:auto;bottom:0;animation-name:exrise}.exp.coin{background:none;width:auto;height:auto;font-size:18px;line-height:1}'
    + '@keyframes exfall{0%{transform:translate3d(0,-6vh,0);opacity:0}10%{opacity:.95}100%{transform:translate3d(24px,106vh,0);opacity:.2}}'
    + '@keyframes exrise{0%{transform:translate3d(0,0,0) scale(1);opacity:0}15%{opacity:1}100%{transform:translate3d(18px,-70vh,0) scale(.3);opacity:0}}'
    + '.exclip{position:absolute;left:0;right:0;top:50%;display:flex;justify-content:center;transform:translateY(-50%);-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 9%,#000 91%,transparent 100%);mask-image:linear-gradient(to bottom,transparent 0,#000 9%,#000 91%,transparent 100%)}'
    + '.exclip video{display:block;width:min(100vw,460px);height:auto;max-height:86vh;object-fit:cover;background:#000}'
    + '.exstill *{animation:none!important}';

  function G(a, b, id) { return '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>'; }
  function flame(x, y, a, len, col, dl) {
    return '<g transform="translate(' + x + ',' + y + ') rotate(' + a + ')"><path class="exfl" style="animation-delay:-' + dl + 's" fill="' + col + '" d="M0,0 q-' + (len * .26) + ',-' + (len * .5) + ' 0,-' + len + ' q' + (len * .26) + ',' + (len * .5) + ' 0,' + len + 'z"/></g>';
  }
  function wheel(cx, cy, r, rim, tire) {
    var s = '';
    for (var i = 0; i < 5; i++) s += '<rect x="-2" y="' + (-r * .6) + '" width="4" height="' + (r * .6) + '" fill="' + rim + '" transform="rotate(' + (i * 72) + ')"/>';
    return '<g transform="translate(' + cx + ',' + cy + ')"><circle r="' + r + '" fill="' + (tire || '#14141a') + '"/><g class="exw">' + s + '<circle r="' + (r * .62) + '" fill="none" stroke="' + rim + '" stroke-width="3"/></g><circle r="' + (r * .2) + '" fill="' + rim + '"/></g>';
  }
  function leg(x, y, fill, cls, paw) {
    return '<g transform="translate(' + x + ',' + y + ')"><g class="exl ' + (cls || '') + '"><path fill="' + fill + '" d="M2,0 h18 q3,26 0,44 h-18 q-3,-18 0,-44z"/><ellipse cx="11" cy="46" rx="13" ry="6.5" fill="' + (paw || fill) + '"/></g></g>';
  }
  var EYES = function (x, y, c) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="5.5" ry="3.4" fill="' + c + '"/><circle cx="' + (x + 1) + '" cy="' + y + '" r="1.6" fill="#111"/>'; };

  /* ---------- four-legged animals (facing right) ---------- */
  function quad(o) {
    var id = 'q' + (++U), s = '';
    var body = o.body, dark = o.dark, bel = o.belly || body;
    s += '<defs>' + G(o.body2 || body, dark, id) + '</defs>';
    if (o.moon) s += '<circle cx="262" cy="92" r="78" fill="#fff6d8" opacity=".9"/><circle cx="278" cy="52" r="86" fill="rgba(' + o.moonShade + ')" opacity=".0"/>';
    if (o.gate) s += o.gate;
    s += '<ellipse cx="200" cy="212" rx="170" ry="9" fill="rgba(0,0,0,.35)"/>';
    s += '<g class="exbob' + (o.fast ? ' f' : '') + '">';
    var fc = o.fast ? 'f' : '';
    s += leg(112, 150, dark, 'r ' + fc, dark) + leg(238, 150, dark, 'r ' + fc, dark);
    s += '<g class="ext"><g transform="translate(106,120)"><path fill="' + (o.tail || body) + '" d="M0,0 Q-50,-14 -66,30 Q-70,52 -54,60 Q-50,30 -20,18z"/><path fill="' + (o.tailTip || dark) + '" d="M-54,60 Q-70,52 -66,30 Q-58,34 -54,60z"/></g></g>';
    if (o.cape) s += '<g class="excape"><path fill="' + o.cape + '" d="M236,98 Q200,92 150,104 Q90,130 52,176 Q120,150 170,150 Q220,140 252,118z"/><path fill="none" stroke="#f1c75b" stroke-width="3" d="M236,98 Q200,92 150,104 Q90,130 52,176"/></g>';
    s += '<ellipse cx="188" cy="' + (o.slim ? 132 : 126) + '" rx="' + (o.slim ? 92 : 90) + '" ry="' + (o.slim ? 33 : 41) + '" fill="url(#' + id + ')"/>';
    s += '<ellipse cx="188" cy="152" rx="70" ry="14" fill="' + bel + '" opacity=".55"/>';
    var i, st = '';
    if (o.stripes) for (i = 0; i < 8; i++) st += '<path d="M' + (112 + i * 19) + ',' + (92 - (i % 2) * 2) + ' q' + (i % 2 ? 7 : -7) + ',16 0,' + (30 + (i % 3) * 7) + '" stroke="' + o.stripes + '" stroke-width="7" fill="none" stroke-linecap="round"/>';
    if (o.spots) for (i = 0; i < 18; i++) st += '<circle cx="' + (104 + (i * 37) % 170) + '" cy="' + (104 + (i * 23) % 46) + '" r="' + (4 + (i % 3)) + '" fill="' + o.spots + '"/>';
    s += st;
    s += leg(134, 150, body, '', bel) + leg(262, 150, body, '', bel);
    /* neck + head */
    var hx = o.horse ? 0 : 0;
    if (o.horse) {
      s += '<path fill="' + body + '" d="M236,98 L286,40 Q304,34 312,48 L352,112 Q356,128 340,130 L300,112 L262,142 Q240,140 232,120z"/>';
      s += '<path fill="' + dark + '" d="M286,40 Q278,70 238,104 Q252,70 268,38z"/>';
      s += '<path fill="' + body + '" d="M300,44 l6,-24 l14,22z"/>';
      s += EYES(318, 62, o.eye) + '<circle cx="350" cy="118" r="3.4" fill="#111"/>';
      if (o.maneFlame) { for (i = 0; i < 6; i++) s += flame(262 - i * 7, 52 + i * 11, -18 - i * 4, 34, o.maneFlame, (i * .09).toFixed(2)); }
    } else {
      s += '<path fill="url(#' + id + ')" d="M232,112 Q262,66 296,74 L336,112 Q300,160 244,150z"/>';
      if (o.mane) {
        s += '<circle cx="306" cy="104" r="55" fill="' + o.mane[0] + '"/><circle cx="302" cy="106" r="40" fill="' + o.mane[1] + '"/>';
        if (o.mane[2]) s += '<circle cx="306" cy="104" r="55" fill="' + o.mane[2] + '" class="exgl" opacity=".5"/>';
        if (o.flames) for (i = 0; i < 11; i++) { var a = -150 + i * 32, rx = 306 + Math.cos(a * Math.PI / 180 + 1.5708) * 52, ry = 104 + Math.sin(a * Math.PI / 180 + 1.5708) * 52; s += flame(rx.toFixed(0), ry.toFixed(0), a + 180 + 0, 38 + (i % 3) * 10, o.flames[i % o.flames.length], (i * .07).toFixed(2)); }
      }
      s += '<ellipse cx="320" cy="102" rx="37" ry="31" fill="' + body + '"/>';
      if (o.ears === 'round') s += '<circle cx="298" cy="76" r="11" fill="' + body + '"/><circle cx="298" cy="76" r="5.5" fill="' + dark + '"/><circle cx="332" cy="72" r="11" fill="' + body + '"/><circle cx="332" cy="72" r="5.5" fill="' + dark + '"/>';
      else s += '<path fill="' + body + '" d="M296,80 l4,-38 l26,28z"/><path fill="' + body + '" d="M322,74 l16,-34 l14,36z"/><path fill="' + dark + '" d="M303,70 l1,-20 l12,16z"/>';
      s += '<ellipse cx="352" cy="114" rx="25" ry="15.5" fill="' + (o.muzzle || bel) + '"/>';
      s += EYES(332, 94, o.eye);
      s += '<path d="M346,98 q8,-4 16,2" stroke="' + dark + '" stroke-width="2.4" fill="none"/>';
      s += '<ellipse cx="373" cy="108" rx="6" ry="4.6" fill="#1c1018"/><path d="M350,124 q10,6 24,-2" stroke="#2a1218" stroke-width="2.6" fill="none"/>';
      if (o.stripes) s += '<path d="M310,76 l4,10 M322,74 l2,12 M334,76 l-2,10" stroke="' + o.stripes + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
      if (o.spots) s += '<circle cx="322" cy="112" r="3" fill="' + o.spots + '"/><circle cx="336" cy="122" r="3" fill="' + o.spots + '"/><path d="M334,98 q-2,16 0,24" stroke="' + o.spots + '" stroke-width="2.6" fill="none"/>';
      if (o.crown) s += '<path d="M296,58 l8,-22 l14,16 l12,-22 l12,22 l14,-14 l6,20 z" fill="#f4c542" stroke="#a8761a" stroke-width="2"/><circle cx="318" cy="46" r="4" fill="#e23b4e"/>';
      if (o.armor) s += '<path d="M238,106 Q272,100 296,128 L284,150 L240,144z" fill="' + o.armor + '"/><path d="M238,106 Q272,100 296,128" stroke="#fff3b0" stroke-width="2.4" fill="none"/><path d="M268,122 l8,10 l-8,10 l-8,-10z" fill="' + o.gem + '" class="exgl"/>';
    }
    s += '</g>';
    return s;
  }

  /* rider for the knight */
  function knight() {
    var s = '<g class="excape"><path fill="#241a4a" d="M200,88 Q150,92 100,130 Q70,150 52,190 Q116,150 160,142 Q196,134 224,118z"/><path fill="none" stroke="#7a5cff" stroke-width="2.6" d="M200,88 Q150,92 100,130 Q70,150 52,190"/></g>';
    s += '<path d="M206,100 l-6,-70" stroke="#d9e8ff" stroke-width="5" stroke-linecap="round" transform="translate(52,8) rotate(18 206 100)"/><path d="M262,8 l-3,-12" stroke="#7fd0ff" stroke-width="4" class="exgl"/>';
    s += '<rect x="188" y="64" width="44" height="58" rx="14" fill="#2c2f4a" stroke="#8a7bff" stroke-width="2.4"/><path d="M196,84 l28,0" stroke="#8a7bff" stroke-width="2.4"/><circle cx="210" cy="98" r="6" fill="#7fe3ff" class="exgl"/>';
    s += '<circle cx="212" cy="50" r="19" fill="#34385a" stroke="#8a7bff" stroke-width="2.4"/><rect x="214" y="44" width="22" height="7" rx="3" fill="#7fe3ff" class="exgl"/><path d="M196,34 q-22,-14 -42,0 q20,-2 36,10z" fill="#4a7bff" class="excape"/>';
    s += '<path d="M228,76 l32,16" stroke="#34385a" stroke-width="10" stroke-linecap="round"/>';
    return s;
  }

  /* ---------- vehicles (facing right) ---------- */
  function sports(o) {
    var id = 'c' + (++U), s = '<defs>' + G(o.c1, o.c2, id) + '</defs>';
    s += '<ellipse cx="200" cy="200" rx="190" ry="13" fill="' + o.neon + '" class="exgl" opacity=".55"/>';
    s += '<g class="exbob f">';
    s += '<path fill="url(#' + id + ')" d="M30,182 Q28,160 52,152 L118,142 Q150,112 196,106 L262,104 Q296,106 322,128 L362,146 Q384,152 384,172 L384,186 L30,186z"/>';
    s += '<path fill="' + o.glass + '" d="M150,138 Q172,116 200,112 L258,110 Q284,112 302,130z"/>';
    s += '<path d="M56,162 L352,158" stroke="' + o.neon + '" stroke-width="3.4" fill="none" class="exgl"/><path d="M130,150 L300,148" stroke="rgba(255,255,255,.4)" stroke-width="2" fill="none"/>';
    if (o.bolts) s += '<path d="M180,118 l-14,26 l12,0 l-10,22 l24,-30 l-12,0 l12,-18z" fill="#fff" class="exgl"/><path d="M300,126 l-8,16 l8,0 l-6,14" stroke="#bfe6ff" stroke-width="3" fill="none" class="exfl2"/>';
    s += '<path d="M372,150 l14,4 l-5,8 l-10,-2z" fill="#fff9c2"/><path d="M386,156 L520,118 L520,194z" fill="rgba(255,250,200,.22)" class="exgl"/><rect x="28" y="152" width="10" height="9" fill="#ff3b3b" class="exgl"/>';
    s += '<path d="M40,150 q-6,-18 14,-22 l60,4 l-4,10z" fill="' + o.c2 + '"/>';
    s += '<circle cx="110" cy="186" r="33" fill="#0b0b10"/><circle cx="300" cy="186" r="33" fill="#0b0b10"/>' + wheel(110, 186, 27, o.rim) + wheel(300, 186, 27, o.rim);
    return s + '</g>';
  }
  function jeep(o) {
    var id = 'j' + (++U), s = '<defs>' + G(o.c1, o.c2, id) + '</defs>';
    s += '<ellipse cx="200" cy="208" rx="180" ry="9" fill="rgba(0,0,0,.35)"/><g class="exbob f">';
    if (o.rack) s += '<path d="M130,84 L300,84 M140,80 v8 M180,80 v8 M220,80 v8 M260,80 v8" stroke="#aab" stroke-width="3" fill="none"/>';
    s += '<path fill="url(#' + id + ')" d="' + (o.suv ? 'M36,176 L36,128 Q38,118 52,116 L132,112 L160,86 L296,86 L330,114 L368,122 Q380,126 380,140 L380,178z' : 'M44,172 L44,132 L108,128 L126,96 L262,96 L284,128 L352,132 L358,176z') + '"/>';
    s += '<path fill="' + o.glass + '" d="' + (o.suv ? 'M168,112 L180,92 L290,92 L318,112z' : 'M134,124 L146,102 L254,102 L272,124z') + '"/>';
    s += '<path d="M' + (o.suv ? 190 : 196) + ',92 V122" stroke="' + o.c2 + '" stroke-width="4"/>';
    if (!o.suv) s += '<path d="M120,128 L130,94 L270,94 L284,128" stroke="#222" stroke-width="5" fill="none"/><circle cx="46" cy="146" r="22" fill="#15151a"/><circle cx="46" cy="146" r="11" fill="' + o.c2 + '"/>';
    s += '<rect x="340" y="136" width="26" height="22" rx="3" fill="#222"/><path d="M344,142 h18 M344,148 h18 M344,154 h18" stroke="#999" stroke-width="2"/><path d="M370,150 L500,112 L500,192z" fill="rgba(255,250,200,.2)" class="exgl"/><circle cx="366" cy="132" r="7" fill="#fff6b0"/>';
    var r = o.suv ? 30 : 38;
    s += '<circle cx="108" cy="' + (208 - r) + '" r="' + (r + 5) + '" fill="#0b0b10"/><circle cx="300" cy="' + (208 - r) + '" r="' + (r + 5) + '" fill="#0b0b10"/>' + wheel(108, 208 - r, r, o.rim, '#1b1b22') + wheel(300, 208 - r, r, o.rim, '#1b1b22');
    return s + '</g>';
  }
  function tank() {
    var id = 'k' + (++U), s = '<defs>' + G('#ffe58a', '#b07a10', id) + '</defs>';
    s += '<ellipse cx="200" cy="210" rx="190" ry="9" fill="rgba(0,0,0,.35)"/><g class="exbob f">';
    s += '<g class="exrec"><rect x="262" y="94" width="170" height="14" rx="4" fill="#d8a52a" stroke="#7a5410" stroke-width="2"/><rect x="424" y="90" width="14" height="22" rx="3" fill="#8a6414"/></g>';
    s += '<g class="exfl2"><path d="M440,101 l32,-14 l-10,14 l10,14z" fill="#ffd36a"/></g>';
    s += '<path fill="url(#' + id + ')" stroke="#7a5410" stroke-width="2.4" d="M130,120 L158,80 L290,80 L316,120z"/><circle cx="224" cy="68" r="12" fill="#d8a52a" stroke="#7a5410" stroke-width="2"/>';
    s += '<path fill="url(#' + id + ')" stroke="#7a5410" stroke-width="2.4" d="M58,150 L96,118 L330,118 L364,150z"/>';
    s += '<path d="M120,100 h16 M150,92 h110" stroke="#fff3b0" stroke-width="3" class="exgl"/>';
    s += '<rect x="46" y="148" width="330" height="56" rx="28" fill="#2a1d08" stroke="#d8a52a" stroke-width="3"/>';
    for (var i = 0; i < 5; i++) s += '<g transform="translate(' + (88 + i * 62) + ',176)"><circle r="19" fill="#b8861c" stroke="#ffe28a" stroke-width="2"/><g class="exw"><path d="M-12,0 h24 M0,-12 v24" stroke="#ffe28a" stroke-width="3"/></g></g>';
    return s + '</g>';
  }
  function bike(o) {
    var s = '<ellipse cx="200" cy="214" rx="170" ry="8" fill="rgba(0,0,0,.35)"/><g class="exbob f">';
    if (o.ghost) { for (var i = 0; i < 5; i++) s += flame(90 + (i - 2) * 16, 168, (i - 2) * 22, 34, '#58d4ff', (i * .06).toFixed(2)) + flame(310 + (i - 2) * 16, 168, (i - 2) * 22, 34, '#58d4ff', (i * .07 + .02).toFixed(2)); }
    s += '<g opacity="' + (o.ghost ? .92 : 1) + '">';
    s += '<g class="excape"><path d="M150,84 Q90,88 50,110 Q96,100 150,100z" fill="' + o.scarf + '"/></g>';
    s += '<path d="M96,184 L176,148 L240,148 L310,184" stroke="' + o.frame + '" stroke-width="9" fill="none" stroke-linejoin="round"/><path d="M310,184 L284,118 L262,108" stroke="#c9ced8" stroke-width="7" fill="none"/>';
    s += '<path fill="' + o.c1 + '" d="M170,142 Q212,108 266,126 L244,152 L174,152z"/><path fill="' + o.c2 + '" d="M126,150 Q150,138 176,142 L172,154 L120,160z"/><rect x="140" y="136" width="70" height="9" rx="4" fill="#161620"/>';
    s += '<path d="M236,148 L252,186 L232,186" stroke="#c9ced8" stroke-width="6" fill="none"/>' + flame(44, 176, -90, 34, o.fire || '#ff9a2e', '0');
    s += '<path d="M82,190 h-32" stroke="#999" stroke-width="7"/>';
    s += '<circle cx="96" cy="184" r="40" fill="#0b0b10"/><circle cx="310" cy="184" r="40" fill="#0b0b10"/>' + wheel(96, 184, 34, o.rim) + wheel(310, 184, 34, o.rim);
    s += '<path d="M196,138 Q214,92 236,86 L252,92 L238,130z" fill="' + o.suit + '"/><path d="M240,92 L274,108" stroke="' + o.suit + '" stroke-width="11" stroke-linecap="round"/><path d="M200,140 L224,170 L246,172" stroke="' + o.suit + '" stroke-width="12" stroke-linecap="round" fill="none"/>';
    s += '<circle cx="250" cy="72" r="19" fill="' + o.helm + '"/><path d="M252,66 h22 q4,0 4,8 h-26z" fill="' + o.visor + '" class="exgl"/>';
    if (o.ghost) s += '<path d="M232,60 Q250,40 270,64 L262,84z" fill="#10264a" opacity=".85"/>';
    return s + '</g></g>';
  }
  function carpet() {
    var s = '<g class="exfloat">';
    for (var i = 0; i < 7; i++) s += '<circle cx="' + (30 + i * 26) + '" cy="' + (210 - (i % 3) * 14) + '" r="3.2" fill="#ffe27a" class="exgl" style="animation-delay:-' + (i * .13) + 's"/>';
    s += '<path d="M44,150 Q110,126 196,150 T356,150 L346,182 Q270,200 196,178 T56,182z" fill="#6a2fc4" stroke="#f4c542" stroke-width="4"/>';
    s += '<path d="M70,160 Q120,144 196,160 T330,160 L324,172 Q262,184 196,170 T76,172z" fill="#8a52e8"/>';
    for (i = 0; i < 6; i++) s += '<path d="M' + (96 + i * 40) + ',166 l8,-8 l8,8 l-8,8z" fill="#f4c542"/>';
    for (i = 0; i < 6; i++) s += '<path d="M' + (50 + i * 3.4) + ',182 l-3,16 M' + (340 + i * 1.6) + ',182 l3,16" stroke="#f4c542" stroke-width="3"/><circle cx="' + (47 + i * 3.4) + '" cy="200" r="3" fill="#f4c542"/><circle cx="' + (343 + i * 1.6) + '" cy="200" r="3" fill="#f4c542"/>';
    s += '<path d="M178,148 Q196,92 226,100 Q246,108 240,150z" fill="#2fa6d6"/><path d="M168,150 Q200,138 250,150 L258,162 Q210,170 160,162z" fill="#e8b24a"/>';
    s += '<circle cx="214" cy="80" r="18" fill="#f2c9a0"/><path d="M196,76 Q214,46 234,74 Q214,64 196,76z" fill="#f4f0ff"/><circle cx="214" cy="52" r="5" fill="#e23b4e"/>';
    s += '<path d="M232,112 l34,-12" stroke="#2fa6d6" stroke-width="10" stroke-linecap="round"/><circle cx="270" cy="98" r="9" fill="#ffe27a" class="exgl"/>';
    return s + '</g>';
  }
  function mecha() {
    var id = 'm' + (++U), s = '<defs>' + G('#7a4be0', '#2e1a66', id) + '</defs>';
    s += '<ellipse cx="200" cy="214" rx="150" ry="9" fill="rgba(0,0,0,.4)"/><g class="exbob">';
    s += '<g transform="translate(150,150)"><g class="exl r"><rect x="0" y="0" width="38" height="52" rx="8" fill="#3b2a78"/><rect x="-4" y="46" width="52" height="16" rx="5" fill="#8f9bb8"/></g></g>';
    s += '<g transform="translate(120,16)"><g class="exarm" style="animation-direction:alternate-reverse"><rect x="0" y="40" width="26" height="76" rx="9" fill="#5a3bb0"/><circle cx="13" cy="124" r="14" fill="#8f9bb8"/></g></g>';
    s += '<rect x="132" y="48" width="112" height="108" rx="18" fill="url(#' + id + ')" stroke="#b9a8ff" stroke-width="3"/>';
    s += '<circle cx="188" cy="102" r="20" fill="#0a0620"/><circle cx="188" cy="102" r="13" fill="#57e6ff" class="exgl"/><path d="M146,70 h84 M146,134 h84" stroke="#b9a8ff" stroke-width="3"/>';
    s += '<rect x="168" y="14" width="46" height="36" rx="9" fill="#8f9bb8" stroke="#dfe6ff" stroke-width="2"/><rect x="176" y="24" width="34" height="8" rx="4" fill="#57e6ff" class="exgl"/><path d="M178,14 l-8,-14 M206,14 l8,-14" stroke="#dfe6ff" stroke-width="3"/>';
    s += '<rect x="226" y="30" width="46" height="26" rx="8" fill="#8f9bb8"/><rect x="266" y="36" width="58" height="12" rx="4" fill="#4a4f66"/><g class="exfl2"><path d="M326,42 l22,-8 l-6,8 l6,8z" fill="#7fe8ff"/></g>';
    s += '<rect x="112" y="40" width="46" height="34" rx="12" fill="#8f9bb8"/><rect x="226" y="62" width="40" height="24" rx="8" fill="#6d46d8"/>';
    s += '<g transform="translate(206,150)"><g class="exl"><rect x="0" y="0" width="38" height="52" rx="8" fill="#5a3bb0"/><rect x="-4" y="46" width="56" height="16" rx="5" fill="#b4bfda"/></g></g>';
    s += '<g transform="translate(246,64)"><g class="exarm"><rect x="0" y="0" width="24" height="70" rx="9" fill="#6d46d8"/><circle cx="12" cy="76" r="14" fill="#b4bfda"/></g></g>';
    return s + '</g>';
  }

  /* ---------- catalogue ---------- */
  var T = {
    wolf: { n: 'Moonn Wolf', c: '150,200,255', pt: 'snow', pc: '255,255,255', art: function () { return quad({ body: '#eef2ff', body2: '#ffffff', dark: '#9fb0d8', belly: '#dfe6ff', eye: '#7fe3ff', moon: 1, moonShade: '0,0,0', cape: '#cfd8ff', armor: '#c9972e', gem: '#58d4ff', tail: '#f4f6ff', tailTip: '#c9d4f6', muzzle: '#f7f9ff' }); } },
    thunder: { n: 'Thunder Ride', c: '60,140,255', pt: 'spark', pc: '140,210,255', art: function () { return sports({ c1: '#2a73ff', c2: '#0d1f66', glass: '#0a1030', neon: '#4fd0ff', rim: '#bfe6ff', bolts: 1 }); } },
    jeep: { n: 'Wild Jeep', c: '90,160,80', pt: 'dust', pc: '200,170,110', art: function () { return jeep({ c1: '#4f9a3c', c2: '#1f4f1c', glass: '#15301a', rim: '#d2a05a' }); } },
    moto: { n: 'Motorcycle', c: '255,200,60', pt: 'ember', pc: '255,190,70', art: function () { return bike({ c1: '#ffd43a', c2: '#d99a10', frame: '#2a2a33', rim: '#e8e8f0', suit: '#1d1d28', helm: '#ffd43a', visor: '#1a1030', scarf: '#e23b4e' }); } },
    carpet: { n: 'Flying Carpet', c: '170,100,255', pt: 'spark', pc: '255,226,122', hi: 1, art: carpet },
    prism: { n: 'Prism Lion', c: '180,110,255', pt: 'spark', pc: '255,255,255', art: function () { return quad({ body: '#f3dcff', body2: '#c9a2ff', dark: '#6a3fc0', belly: '#ffe9ff', eye: '#7fffe0', ears: 'round', mane: ['#7a4bff', '#ff62c8', '#3ee0ff'], flames: ['#5ee0ff', '#ff62c8', '#ffe35a', '#8a6bff'], muzzle: '#fff0ff' }); } },
    tank: { n: 'Golden Tank', c: '255,200,70', pt: 'dust', pc: '230,200,120', art: tank },
    rover: { n: 'Land Rover', c: '120,170,200', pt: 'dust', pc: '200,210,220', art: function () { return jeep({ suv: 1, rack: 1, c1: '#8fa4b8', c2: '#2c3b4c', glass: '#0e1822', rim: '#dfe6ee' }); } },
    soul: { n: 'Soul Vehicle', c: '60,200,255', pt: 'ember', pc: '110,220,255', up: 1, art: function () { return bike({ ghost: 1, c1: '#1c3b7a', c2: '#2a68c8', frame: '#10264a', rim: '#7fe8ff', suit: '#0c1a38', helm: '#0c1a38', visor: '#7fe8ff', scarf: '#58d4ff', fire: '#58d4ff' }); } },
    cheetah: { n: 'Cheetah', c: '255,190,60', pt: 'dust', pc: '230,190,120', art: function () { return quad({ body: '#f2c14e', body2: '#ffd978', dark: '#a86f12', belly: '#fff0c4', eye: '#7be36f', ears: 'round', spots: '#3a2208', slim: 1, fast: 1, tailTip: '#3a2208', muzzle: '#fff0c4' }); } },
    mecha: { n: 'Mecha Guardian', c: '130,90,255', pt: 'spark', pc: '120,230,255', art: mecha },
    luxury: { n: 'Wealth Luxury Car', c: '255,200,60', pt: 'coin', pc: '255,210,80', art: function () { return sports({ c1: '#ffe27a', c2: '#a8761a', glass: '#2a1a05', neon: '#ffd34a', rim: '#fff3b0' }); } },
    knight: { n: 'Dark Night Knight', c: '110,90,255', pt: 'ember', pc: '120,130,255', up: 1, art: function () { return quad({ horse: 1, body: '#20213a', body2: '#34385a', dark: '#0b0b18', belly: '#34385a', eye: '#7fe3ff', maneFlame: '#5b6bff', tail: '#3b46d8', tailTip: '#7fe3ff', slim: 1 }) + knight(); } },
    firelion: { n: 'Fire Lion', c: '255,120,30', pt: 'ember', pc: '255,160,50', up: 1, art: function () { return quad({ body: '#ffb23a', body2: '#ffcf5a', dark: '#b8400c', belly: '#ffe39a', eye: '#fff3a0', ears: 'round', mane: ['#ff5a14', '#ff9a2a', '#ffd23a'], flames: ['#ff4a0a', '#ffb02a', '#ffe35a'], tailTip: '#ff4a0a', muzzle: '#ffe9b0' }); } },
    temple: { n: 'Tiger Roar Temple', c: '255,110,40', pt: 'ember', pc: '255,150,50', up: 1, art: function () {
      var gate = '<rect x="40" y="40" width="26" height="170" fill="#7a1c14"/><rect x="334" y="40" width="26" height="170" fill="#7a1c14"/><path d="M14,46 Q200,-10 386,46 L366,66 Q200,16 34,66z" fill="#b8301c" stroke="#f4c542" stroke-width="3"/><rect x="66" y="74" width="268" height="12" fill="#f4c542"/><rect x="66" y="86" width="268" height="124" fill="#ff7a1c" opacity=".45" class="exgl"/>';
      return quad({ body: '#ff9a2a', body2: '#ffb84a', dark: '#6a2208', belly: '#ffe3a0', eye: '#fff3a0', ears: 'round', stripes: '#2a0e04', gate: gate, tailTip: '#2a0e04', muzzle: '#ffe9b8' }); } },
    tiger: { n: 'Tiger King', c: '255,150,40', pt: 'ember', pc: '255,190,70', up: 1, art: function () { return quad({ body: '#ff9a2a', body2: '#ffb84a', dark: '#7a300a', belly: '#ffe3a0', eye: '#fff3a0', ears: 'round', stripes: '#2a0e04', crown: 1, armor: '#c9972e', gem: '#e23b4e', cape: '#b01c2c', tailTip: '#2a0e04', muzzle: '#ffe9b8' }); } }
  };
  var ITEMS = [
    ['xwolf', 'wolf', 600000, 7], ['xthunder', 'thunder', 300000, 7], ['xjeep', 'jeep', 50000, 7], ['xmoto', 'moto', 130000, 7],
    ['xcarpet', 'carpet', 30000, 3], ['xprism', 'prism', 1000000, 15], ['xtank', 'tank', 250000, 7], ['xrover', 'rover', 180000, 7],
    ['xsoul', 'soul', 150000, 7], ['xcheetah', 'cheetah', 7500000, 15], ['xmecha', 'mecha', 2000000, 10], ['xluxury', 'luxury', 2000000, 10],
    ['xknight', 'knight', 10000000, 15], ['xfire', 'firelion', 9000000, 15], ['xtemple', 'temple', 8000000, 15], ['xtiger', 'tiger', 12000000, 15]
  ];
  var BYID = {}; ITEMS.forEach(function (r) { BYID[r[0]] = T[r[1]]; });

  function ensureCss() { if (document.getElementById('exCss')) return; var st = document.createElement('style'); st.id = 'exCss'; st.textContent = CSS; document.head.appendChild(st); }
  function svg(id, still) {
    var t = BYID[id]; if (!t) return '';
    return '<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg"' + (still ? ' class="exstill"' : '') + '>' + t.art() + '</svg>';
  }
  function parts(t, lite) {
    var n = lite ? 5 : 12, h = '';
    for (var i = 0; i < n; i++) {
      var d = (Math.random() * 3.6).toFixed(2), du = (2.2 + Math.random() * 2).toFixed(2);
      h += '<i class="exp' + (t.pt === 'coin' ? ' coin' : '') + (t.up || t.pt === 'ember' ? ' up' : '') + '" style="left:' + (Math.random() * 96).toFixed(0) + '%;--d:-' + d + 's;--t:' + du + 's;--pc:' + t.pc + '">' + (t.pt === 'coin' ? '\uD83E\uDE99' : '') + '</i>';
    }
    return h;
  }
  var CLIPS = { xthunder: { d: 5.3 }, xwolf: { d: 5.8 }, xtiger: { d: 6.1 }, xfire: { d: 7 }, xknight: { d: 5.9 } };
  function clipUrl(id, cb) {
    var c = CLIPS[id];
    if (c._u) { cb(c._u); return; }
    var k = 'ENTV_' + id, done = false;
    function fin(u) { if (done) return; done = true; if (u) c._u = u; cb(u); }
    function go() { try { fetch(window[k]).then(function (r) { return r.blob(); }).then(function (b) { window[k] = null; fin(URL.createObjectURL(b)); }).catch(function () { fin(null); }); } catch (e) { fin(null); } }
    if (window[k]) { go(); return; }
    var sc = document.createElement('script'); sc.src = 'entw-' + id + '.js?v=172'; sc.onload = go; sc.onerror = function () { fin(null); };
    document.head.appendChild(sc);
    setTimeout(function () { fin(null); }, 9000);
  }
  function playClip(id, barHtml, url) {
    var t = BYID[id], c = CLIPS[id]; ensureCss();
    var el = document.createElement('div'); el.className = 'entx'; el.style.setProperty('--c', t.c); el.style.animationDuration = (c.d + 0.5) + 's';
    el.innerHTML = '<div class="exbg" style="animation-duration:' + (c.d + 0.5) + 's"></div><div class="exclip"><video playsinline webkit-playsinline preload="auto" src="' + url + '"></video></div>' + (barHtml || '');
    document.body.appendChild(el);
    var v = el.querySelector('video'); try { v.muted = false; v.volume = 1; var p = v.play(); if (p && p.catch) p.catch(function () { try { v.muted = true; v.play(); } catch (e2) {} }); } catch (e) {}
    setTimeout(function () { try { v.pause(); v.removeAttribute('src'); v.load(); } catch (e) {} try { el.remove(); } catch (e) {} }, (c.d + 0.6) * 1000);
    return el;
  }
  function play(id, barHtml, lite) {
    var t = BYID[id]; if (!t) return null; ensureCss();
    if (CLIPS[id]) { clipUrl(id, function (u) { if (u) playClip(id, barHtml, u); else playVec(id, barHtml, lite); }); return null; }
    return playVec(id, barHtml, lite);
  }
  function playVec(id, barHtml, lite) {
    var t = BYID[id]; if (!t) return null; ensureCss();
    var el = document.createElement('div'); el.className = 'entx'; el.style.setProperty('--c', t.c);
    el.innerHTML = '<div class="exbg"></div><div class="exact' + (t.hi ? ' hi' : '') + '"><div class="exin">' + svg(id, false) + '</div></div>' + parts(t, lite) + (barHtml || '');
    document.body.appendChild(el);
    setTimeout(function () { try { el.remove(); } catch (e) {} }, 4900);
    return el;
  }
  window.ENTX = { pre: function (id) { try { if (CLIPS[id]) clipUrl(id, function () {}); } catch (e) {} }, clips: CLIPS, ITEMS: ITEMS, T: T, svg: svg, play: play, css: CSS, ensureCss: ensureCss, name: function (id) { return BYID[id] && BYID[id].n; } };
})();
