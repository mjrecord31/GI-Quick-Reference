/*
  Visual GI Pharmacology Atlas: SVG artwork
  =========================================
  window.PHARM_ART[scene]() -> { vb, title, svg, hooks }

  Conventions inside the artwork
    data-s="id"    a clickable anatomic structure (window.PHARM.structures[id])
    data-p="a b"   parts that light up when a drug class lists them in `hl`
    class="infl"   only drawn in the inflamed state (IBD map);  class="norm": only when healthy
    hooks          where a drug badge sits: [badgeX, badgeY, targetX, targetY]
  Colors come from CSS custom properties (assets/css/pharm-atlas.css), so dark mode is automatic.
*/
(function () {
  'use strict';

  /* ---------- tiny helpers ---------- */
  function t(x, y, s, cls, anchor) {
    var lines = String(s).split('\n'), out = '';
    for (var i = 0; i < lines.length; i++) out += '<tspan x="' + x + '" dy="' + (i ? '1.15em' : '0') + '">' + lines[i] + '</tspan>';
    return '<text x="' + x + '" y="' + y + '" class="' + (cls || 'pa-t') + '"' + (anchor ? ' text-anchor="' + anchor + '"' : '') + '>' + out + '</text>';
  }
  function lead(x1, y1, x2, y2) { return '<path class="pa-lead" d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '"/>'; }
  function arr(d, cls) { return '<path class="pa-arr ' + (cls || '') + '" d="' + d + '" marker-end="url(#pa-mk-arr)"/>'; }
  function s(id, inner, label) { return '<g class="pa-s" data-s="' + id + '" tabindex="0" role="button" aria-label="' + (label || id) + '">' + inner + '</g>'; }
  function p(parts, inner, extra) { return '<g data-p="' + parts + '"' + (extra || '') + '>' + inner + '</g>'; }
  function ion(x, y, txt, cls) { return '<g class="pa-ion ' + (cls || '') + '"><circle cx="' + x + '" cy="' + y + '" r="11"/>' + t(x, y + 4, txt, 'pa-ion-t', 'middle') + '</g>'; }
  function rec(x, y, label, cls, rot) {   /* membrane receptor glyph */
    return '<g class="pa-rec ' + (cls || '') + '" transform="translate(' + x + ',' + y + ')' + (rot ? ' rotate(' + rot + ')' : '') + '"><rect x="-7" y="-14" width="14" height="28" rx="6"/>' +
      (label ? '<text class="pa-rec-t" x="0" y="' + (rot === 180 ? '-20' : '28') + '" text-anchor="middle"' + (rot ? ' transform="rotate(' + (-rot) + ' 0 ' + (rot === 180 ? -24 : 24) + ')"' : '') + '>' + label + '</text>' : '') + '</g>';
  }
  function node(x, y, r, label, cls) { return '<g class="pa-node ' + (cls || '') + '"><circle cx="' + x + '" cy="' + y + '" r="' + r + '"/>' + t(x, y + 4, label, 'pa-node-t', 'middle') + '</g>'; }
  function pill(x, y, w, label, cls) { return '<g class="pa-pill ' + (cls || '') + '"><rect x="' + (x - w / 2) + '" y="' + (y - 13) + '" width="' + w + '" height="26" rx="13"/>' + t(x, y + 4, label, 'pa-pill-t', 'middle') + '</g>'; }
  function dots(list, cls, r) { var o = ''; for (var i = 0; i < list.length; i++) o += '<circle class="' + cls + '" cx="' + list[i][0] + '" cy="' + list[i][1] + '" r="' + (r || 3.5) + '"/>'; return o; }
  function tcell(x, y, lab, cls) { return '<g class="pa-cell ' + (cls || 'tc') + '"><circle cx="' + x + '" cy="' + y + '" r="17"/><circle class="nuc" cx="' + (x - 3) + '" cy="' + (y - 2) + '" r="9"/>' + (lab ? t(x, y + 32, lab, 'pa-ts', 'middle') : '') + '</g>'; }

  var ART = {};

  /* ===================================================================== organ map (explorer) */
  ART.trunk = function () {
    var o = '';
    o += '<path class="pa-body" d="M230,8 C190,40 120,70 110,150 L96,560 C96,700 190,770 360,770 C530,770 624,700 624,560 L610,150 C600,70 530,40 490,8"/>';
    /* liver */
    o += s('liver', '<path class="o-liv" d="M118,214 C140,160 280,150 368,186 C392,196 392,214 370,228 C336,248 292,262 240,288 C196,308 150,304 130,282 C110,260 106,236 118,214 Z"/><path class="o-liv-ln" d="M268,170 C262,200 252,240 236,286"/>', 'Liver');
    /* hepatic artery & portal vein */
    o += s('hepart', '<path class="o-art" d="M338,392 C320,360 300,330 286,300 C276,280 262,272 252,268"/>', 'Hepatic artery');
    o += s('portalv', '<path class="o-vein" d="M300,420 C288,380 270,330 250,290 C246,282 240,276 232,272"/><path class="o-vein thin" d="M300,420 C340,416 400,410 452,396"/><path class="o-vein thin" d="M300,420 C302,450 306,480 310,520"/>', 'Portal vein');
    /* gallbladder + CBD */
    o += s('gallbladder', '<path class="o-gb" d="M176,282 C170,300 176,326 196,332 C214,336 226,318 222,298 C220,286 212,278 204,276 Z"/>', 'Gallbladder');
    o += s('cbd', '<path class="o-duct" d="M218,286 C226,300 234,320 238,350"/><path class="o-duct dash" d="M238,350 L242,384"/><path class="o-duct" d="M242,384 C246,400 250,412 256,424"/>', 'Common bile duct');
    /* esophagus + LES */
    o += s('esophagus', '<path class="o-eso-tube" d="M300,22 C302,90 306,160 316,222"/>', 'Esophagus');
    /* stomach */
    o += s('stomach', '<path class="o-sto" d="M318,238 C330,212 374,198 404,216 C444,240 452,302 432,348 C414,392 362,404 318,390 L296,382 L298,362 C330,366 360,358 372,334 C384,310 370,282 346,268 C332,260 322,254 318,238 Z"/>', 'Stomach');
    o += s('les', '<path class="o-les" d="M311,220 L326,224 L323,244 L308,240 Z"/>', 'Lower esophageal sphincter');
    /* pancreas + duct */
    o += s('pancreas', '<path class="o-pan" d="M262,402 C258,430 262,452 282,458 C300,462 312,446 330,438 C370,422 420,416 462,400 C476,394 474,380 460,380 C420,384 370,396 330,404 C306,408 288,400 270,396 Z"/>', 'Pancreas');
    o += s('panc-duct', '<path class="o-pduct" d="M258,428 C278,428 300,430 330,422 C370,412 420,402 458,390"/>', 'Pancreatic duct');
    /* duodenum */
    o += s('duodenum', '<path class="o-sb-tube" d="M298,374 C282,372 266,372 256,380 C246,392 246,430 248,452 C252,474 280,480 312,478 C334,476 346,466 352,446"/>', 'Duodenum');
    /* colon frame */
    o += s('colon-asc', '<path class="o-col-tube" d="M184,640 C176,560 168,460 164,370 C163,352 170,344 180,344"/><circle class="o-col" cx="186" cy="648" r="18"/>', 'Ascending colon and cecum');
    o += s('colon-trans', '<path class="o-col-tube" d="M180,344 C230,400 300,430 340,428 C400,426 450,400 482,340"/>', 'Transverse colon');
    o += s('colon-desc', '<path class="o-col-tube" d="M482,340 C496,336 504,346 504,362 C504,450 500,540 496,600"/>', 'Descending colon');
    o += s('colon-sig', '<path class="o-col-tube" d="M496,600 C494,650 450,676 410,664 C380,656 360,668 356,690"/>', 'Sigmoid colon');
    o += s('rectum', '<path class="o-col-tube rect" d="M356,690 C354,712 354,730 356,748"/>', 'Rectum');
    /* small bowel loops (drawn after the colon so loops read on top in the middle) */
    o += s('jejunum', '<path class="o-sb-tube" d="M352,446 C390,452 446,466 440,490 C434,514 320,494 298,514 C276,536 450,528 450,556 C450,584 330,566 320,590"/>', 'Jejunum');
    o += s('ileum', '<path class="o-sb-tube" d="M320,590 C312,616 430,612 420,636 C410,660 290,646 262,630 C240,618 220,636 204,646"/>', 'Terminal ileum');
    /* labels */
    var L = [
      [40, 196, 'Liver', 130, 220], [40, 252, 'Hepatic artery', 262, 274], [40, 300, 'Gallbladder', 178, 304], [40, 346, 'Common bile duct', 236, 340],
      [40, 400, 'Portal vein', 286, 380], [40, 446, 'Duodenum', 248, 440], [40, 540, 'Ascending colon', 170, 540], [40, 690, 'Cecum', 172, 660], [40, 610, 'Terminal ileum', 250, 628],
      [690, 60, 'Esophagus', 304, 80], [690, 236, 'LES', 326, 232], [690, 300, 'Stomach', 440, 300], [690, 384, 'Pancreas', 462, 392], [690, 418, 'Pancreatic duct', 400, 404],
      [690, 470, 'Transverse colon', 400, 422], [690, 540, 'Jejunum', 450, 550], [690, 600, 'Descending colon', 500, 590], [690, 676, 'Sigmoid colon', 470, 664], [690, 740, 'Rectum', 358, 740]
    ];
    var lab = '';
    L.forEach(function (l) {
      var right = l[0] > 400;
      lab += lead(right ? l[0] - 70 : l[0] + 4 + l[2].length * 6.2, l[1] - 4, l[3], l[4]);
      lab += t(right ? l[0] : l[0], l[1], l[2], 'pa-lab', right ? 'end' : 'start');
    });
    return { vb: '0 0 720 780', title: 'Abdominal organ map', svg: o + '<g class="pa-labels">' + lab + '</g>', hooks: {} };
  };

  /* ===================================================================== gastric gland + parietal cell */
  ART.gland = function () {
    var o = '';
    /* lumen */
    o += s('stomach', p('acid', '<rect class="o-lumen-sto" x="0" y="0" width="760" height="82"/>' + t(18, 26, 'Gastric lumen · pH 1–2', 'pa-h') +
      ion(330, 46, 'H⁺', 'h') + ion(420, 36, 'H⁺', 'h') + ion(520, 52, 'H⁺', 'h') + ion(250, 58, 'H⁺', 'h') + ion(600, 34, 'Cl⁻', 'cl')), 'Gastric lumen');
    /* surface epithelium + mucus */
    var surf = '<path class="o-mucus" d="M0,82 L760,82 L760,98 L0,98 Z"/>';
    for (var i = 0; i < 38; i++) { if (i * 20 > 620) break; surf += '<rect class="o-epi" x="' + (i * 20) + '" y="98" width="20" height="24"/>'; }
    surf += t(250, 114, 'Mucus–bicarbonate layer · surface epithelium', 'pa-ts');
    o += s('gastric-mucosa', surf, 'Gastric mucosa');
    /* H. pylori in the mucus layer */
    o += p('hp', '<g class="o-bact"><rect x="470" y="84" width="22" height="9" rx="4.5"/><rect x="510" y="88" width="22" height="9" rx="4.5"/><rect x="552" y="83" width="22" height="9" rx="4.5"/></g>' + t(460, 74, 'H. pylori under the mucus', 'pa-ts'));
    /* ulcer */
    o += p('ulcer', s('gastric-mucosa', '<path class="o-ulcer" d="M620,98 C640,98 650,140 690,142 C730,144 740,100 760,98 L760,122 C740,150 650,160 620,122 Z"/>' + t(690, 172, 'Ulcer base', 'pa-ts', 'middle'), 'Ulcer base'));
    /* gland */
    var g = '<path class="o-gland" d="M62,122 L62,452 C62,496 190,496 190,452 L190,122 Z"/><path class="o-glandlum" d="M118,122 L118,470 L134,470 L134,122 Z"/>';
    for (var y = 128; y < 200; y += 24) g += '<rect class="o-mucneck" x="66" y="' + y + '" width="48" height="22" rx="6"/><rect class="o-mucneck" x="138" y="' + y + '" width="48" height="22" rx="6"/>';
    o += s('gastric-mucosa', g, 'Gastric gland');
    var par = '';
    [[90, 222], [162, 236], [90, 268], [162, 286], [90, 316]].forEach(function (c) { par += '<path class="o-parietal" d="M' + (c[0] - 24) + ',' + (c[1] - 18) + ' L' + (c[0] + 24) + ',' + (c[1] - 4) + ' L' + (c[0] + 24) + ',' + (c[1] + 14) + ' L' + (c[0] - 24) + ',' + (c[1] + 20) + ' Z"/><circle class="nucp" cx="' + (c[0] - 6) + '" cy="' + (c[1] + 2) + '" r="6"/>'; });
    o += s('parietal', p('parietal', par), 'Parietal cell');
    o += s('ecl', p('ecl', '<rect class="o-ecl" x="140" y="322" width="44" height="30" rx="10"/>' + dots([[150, 330], [158, 342], [168, 332], [176, 344]], 'grn-y', 2.5)), 'ECL cell');
    var ch = '';
    [[90, 370], [162, 380], [90, 414], [162, 424], [126, 458]].forEach(function (c) { ch += '<rect class="o-chief" x="' + (c[0] - 24) + '" y="' + (c[1] - 16) + '" width="48" height="32" rx="8"/>' + dots([[c[0] - 10, c[1] - 6], [c[0] + 4, c[1] - 8], [c[0] + 10, c[1] + 4], [c[0] - 4, c[1] + 6]], 'grn-p', 2.5); });
    o += s('chief', ch, 'Chief cell');
    o += lead(196, 160, 214, 160) + t(218, 164, 'Mucous neck', 'pa-ts');
    o += lead(196, 260, 214, 250) + t(218, 254, 'Parietal cells', 'pa-ts');
    o += lead(188, 338, 214, 338) + t(218, 342, 'ECL cell', 'pa-ts');
    o += lead(196, 410, 214, 410) + t(218, 414, 'Chief cells', 'pa-ts');
    /* zoom wedge */
    o += '<path class="pa-zoom" d="M114,222 L330,176 M114,222 L330,444"/>';
    /* big parietal cell */
    var c = '<rect class="o-parietal big" x="330" y="172" width="290" height="276" rx="40"/>' + t(346, 198, 'Parietal cell', 'pa-h');
    c += '<path class="o-canal" d="M470,172 L470,320 C470,334 510,334 510,320 L510,172"/>';
    c += t(518, 190, 'Secretory canaliculus', 'pa-ts');
    c += p('pump', '<g class="pa-pump"><rect x="456" y="206" width="22" height="22" rx="5"/><rect x="502" y="236" width="22" height="22" rx="5"/><rect x="456" y="266" width="22" height="22" rx="5"/></g>' +
      t(560, 244, 'H⁺/K⁺ ATPase', 'pa-tb') + t(560, 260, 'final common pathway', 'pa-ts'));
    c += p('acid', arr('M490,300 L490,150', 'acid') + ion(490, 140, 'H⁺', 'h'));
    c += ion(445, 300, 'K⁺', 'k') + ion(536, 300, 'Cl⁻', 'cl');
    c += '<g class="pa-node2">' + pill(400, 370, 92, 'cAMP · PKA', 'msg') + pill(566, 370, 70, 'Ca²⁺', 'msg') + '</g>';
    c += arr('M400,356 C410,330 440,300 462,286') + arr('M566,356 C556,330 532,300 518,286');
    c += t(348, 420, 'HCO₃⁻ to blood', 'pa-ts') + arr('M360,402 L340,402');
    o += s('parietal', c, 'Parietal cell (zoomed)');
    /* basolateral receptors */
    o += p('h2', rec(400, 448, 'H2', 'h2'));
    o += rec(490, 448, 'M3', 'm3') + rec(580, 448, 'CCK2', 'cck');
    o += arr('M400,432 L400,388') + arr('M490,432 C490,410 540,400 556,386') + arr('M580,432 L572,386');
    /* ligand sources */
    o += s('ecl', p('ecl hist', '<rect class="o-ecl" x="370" y="492" width="60" height="34" rx="12"/>' + t(400, 541, 'ECL cell', 'pa-ts', 'middle') + dots([[388, 486], [402, 480], [414, 488]], 'hist', 4)), 'ECL cell (histamine)');
    o += p('hist', t(436, 488, 'Histamine', 'pa-ts'));
    o += '<path class="o-nerve" d="M470,530 C478,510 486,500 490,486"/><circle class="o-nerve-end" cx="490" cy="484" r="7"/>' + t(470, 548, 'Vagus: ACh', 'pa-ts', 'middle');
    o += '<path class="o-cap" d="M540,500 L760,500 L760,522 L540,522 Z"/>' + dots([[566, 511], [600, 511], [640, 511]], 'gastrin', 4) + t(660, 540, 'Capillary: gastrin', 'pa-ts', 'middle');
    o += s('g-cell', '<rect class="o-gcell" x="690" y="430" width="52" height="34" rx="12"/>' + t(716, 451, 'G', 'pa-tb', 'middle') + t(716, 422, 'Antral G cell', 'pa-ts', 'middle') + arr('M716,464 L716,498'), 'G cell');
    return { vb: '0 0 760 560', title: 'Gastric gland and parietal cell', svg: o,
      hooks: { 'h-pump': [660, 214, 526, 238], 'h-h2': [312, 492, 394, 456], 'h-lumenacid': [150, 52, 238, 56], 'h-ulcer': [716, 36, 690, 136],
        'h-pcab': [700, 304, 480, 280], 'h-miso': [400, 146, 400, 112], 'h-hpabx': [480, 146, 500, 96], 'h-bismuth': [560, 146, 540, 96] } };
  };

  /* ===================================================================== GERD */
  ART.gerd = function () {
    var o = '';
    o += s('esophagus', '<path class="o-eso" d="M330,10 L380,10 L382,236 L328,236 Z"/><path class="o-eso-lum" d="M346,10 L364,10 L366,236 L344,236 Z"/>' +
      p('eros', '<path class="o-eros" d="M346,160 l-6,16 M364,170 l6,18 M347,200 l-6,14 M364,206 l6,14"/>'), 'Distal esophagus');
    o += lead(326, 120, 230, 120) + t(222, 116, 'Distal esophagus', 'pa-lab', 'end') + t(222, 132, 'squamous epithelium', 'pa-ts', 'end');
    o += p('eros', lead(342, 186, 230, 196) + t(222, 200, 'Erosive esophagitis', 'pa-ts', 'end'));
    /* diaphragm */
    o += '<path class="o-diaph" d="M10,214 Q170,252 316,250 L316,272 Q170,276 10,240 Z"/><path class="o-diaph" d="M394,250 Q560,252 750,214 L750,240 Q560,276 394,272 Z"/>';
    o += t(40, 270, 'Crural diaphragm', 'pa-ts');
    /* stomach */
    o += s('stomach', '<path class="o-sto" d="M330,286 C300,300 284,352 298,404 C318,462 402,502 502,496 C602,490 646,420 626,350 C610,300 566,280 514,282 C462,284 412,292 382,286 Z"/>' +
      '<path class="o-meal" d="M300,330 C380,324 540,324 630,334 C640,380 630,440 590,470 C540,500 420,500 352,470 C316,452 296,410 300,330 Z"/>' + t(470, 430, 'Meal (buffers acid)', 'pa-ts', 'middle'), 'Stomach');
    o += p('pocket', '<path class="o-pocket" d="M330,300 C380,292 480,292 560,304 L560,322 C480,332 380,332 330,320 Z"/>');
    o += p('raft', '<path class="o-raft" d="M330,288 C380,280 480,280 560,292 L560,304 C480,294 380,294 330,302 Z"/>');
    o += s('les', '<path class="o-les" d="M322,236 L336,236 L338,288 L324,288 Z M374,236 L388,236 L386,288 L372,288 Z"/>', 'Lower esophageal sphincter');
    o += lead(390, 262, 640, 196) + t(648, 192, 'LES', 'pa-lab') + t(648, 208, 'transient relaxations', 'pa-ts');
    o += p('pocket', lead(560, 314, 650, 300) + t(658, 296, 'Acid pocket', 'pa-lab') + t(658, 312, 'unbuffered acid on', 'pa-ts') + t(658, 326, 'top of the meal', 'pa-ts'));
    o += p('raft', t(658, 260, 'Alginate raft', 'pa-ts raftlab'));
    o += p('refl', arr('M356,300 C354,260 352,220 354,150', 'reflux') + t(372, 150, 'Reflux', 'pa-tb acidtxt'));
    /* parietal source */
    o += s('parietal', p('parietal', '<g class="o-wallcells">' + dots([[626, 380], [628, 400], [624, 420], [618, 440]], 'parcell', 7) + '</g>'), 'Parietal cells');
    o += lead(636, 410, 690, 420) + t(694, 410, 'Parietal', 'pa-ts') + t(694, 424, 'cells (body)', 'pa-ts');
    return { vb: '0 0 790 520', title: 'Reflux at the esophagogastric junction', svg: o,
      hooks: { 'h-pump': [700, 468, 630, 420], 'h-h2': [600, 500, 620, 438], 'h-raft': [460, 258, 450, 290], 'h-lumenacid': [214, 420, 300, 420], 'h-pcab': [740, 360, 632, 396] } };
  };

  /* ===================================================================== motility / ENS */
  ART.motility = function () {
    var o = '';
    o += s('stomach', '<path class="o-sto" d="M70,70 C120,30 210,40 230,100 C245,150 240,200 270,240 C285,258 305,268 334,276 L334,312 C290,310 250,298 210,276 C130,232 60,180 50,120 C46,100 56,80 70,70 Z"/>', 'Stomach');
    o += p('muscle', '<path class="o-ring" d="M220,212 C236,230 254,222 260,206 M252,250 C266,268 284,262 288,246"/>');
    o += s('duodenum', '<path class="o-sb-tube" d="M336,304 C360,304 372,330 370,380 C368,420 360,450 340,470"/>', 'Duodenum');
    o += p('empty', arr('M160,190 C220,240 270,280 330,302', 'flow') + t(150, 330, 'Antral contractions push', 'pa-ts') + t(150, 346, 'chyme through the pylorus', 'pa-ts'));
    o += t(100, 120, 'Stomach', 'pa-lab') + t(326, 500, 'Duodenum', 'pa-lab', 'end');
    o += '<path class="pa-zoom" d="M262,228 L420,60 M262,228 L420,470"/>';
    o += '<rect class="pa-panel" x="420" y="40" width="350" height="440" rx="18"/>' + t(440, 66, 'Myenteric neuromuscular junction', 'pa-h');
    o += s('ens', '<path class="o-axon" d="M520,168 C560,200 600,230 640,262"/><circle class="o-neuron" cx="500" cy="150" r="32"/>' + t(470, 208, 'Myenteric neuron', 'pa-ts', 'middle') + '<circle class="o-term" cx="648" cy="270" r="16"/>' + dots([[642, 266], [652, 274], [648, 262]], 'ves', 3), 'Myenteric neuron');
    o += p('d2', rec(470, 118, 'D2', 'd2', -30) + dots([[440, 96], [450, 86]], 'da', 4) + t(424, 112, 'Dopamine', 'pa-ts', 'end'));
    o += t(460, 92, '−', 'pa-inh', 'middle');
    o += p('ht4', rec(532, 122, '5-HT4', 'ht4', 30) + dots([[560, 96], [572, 104]], 'ht', 4) + t(586, 96, 'Serotonin', 'pa-ts'));
    o += t(548, 100, '+', 'pa-act', 'middle');
    o += p('ach', dots([[640, 296], [656, 302], [634, 312], [664, 318], [648, 324]], 'ach', 4) + t(676, 304, 'ACh', 'pa-tb'));
    o += s('ens', '', 'ENS');
    o += p('muscle', '<path class="o-smc" d="M440,372 C520,330 700,330 760,372 C700,414 520,414 440,372 Z"/>' + t(470, 400, 'Smooth muscle cell', 'pa-ts'));
    o += p('ach', rec(648, 344, 'M3', 'm3', 180));
    o += p('motilin', rec(720, 352, 'Motilin R', 'mot', 180) + dots([[730, 316], [742, 324]], 'mot', 4));
    o += t(560, 380, 'Ca²⁺ → contraction', 'pa-tb', 'middle');
    o += t(440, 452, 'More ACh at the junction = stronger, coordinated', 'pa-ts') + t(440, 468, 'antral contractions = faster gastric emptying', 'pa-ts');
    return { vb: '0 0 790 500', title: 'Enteric nervous system and gastric emptying', svg: o,
      hooks: { 'h-d2': [470, 210, 468, 130], 'h-ht4': [600, 150, 536, 128], 'h-motilin': [718, 440, 720, 366], 'h-glp1': [150, 410, 196, 246] } };
  };

  /* ===================================================================== emesis circuit */
  ART.emesis = function () {
    var o = '';
    o += '<path class="o-brain" d="M90,190 C70,100 160,24 300,22 C430,20 540,70 560,150 C570,196 540,224 500,226 L420,226 C400,226 390,236 388,252 L386,300 L330,300 L330,250 C326,232 300,226 260,226 L160,226 C120,226 96,214 90,190 Z"/>';
    o += '<path class="o-cereb" d="M430,228 C460,250 520,262 556,236 C566,220 560,206 548,200"/>';
    o += t(150, 90, 'Cortex', 'pa-lab') + t(150, 106, 'anticipation, smell,', 'pa-ts') + t(150, 120, 'pain, anxiety', 'pa-ts');
    o += arr('M220,124 C250,170 280,220 302,248', 'nerve');
    /* CTZ */
    o += s('ctz', p('ctz', node(400, 206, 22, 'CTZ', 'ctz')) + t(400, 176, 'Area postrema', 'pa-ts', 'middle'), 'Area postrema (CTZ)');
    o += p('d2', rec(426, 222, '', 'd2', 50)) + p('ht3', '') ;
    o += '<path class="o-vessel" d="M470,170 C450,190 430,196 418,200"/>' + t(478, 160, 'Blood: drugs, toxins,', 'pa-ts') + t(478, 174, 'uremia, chemotherapy', 'pa-ts');
    /* NTS */
    o += s('vomitc', p('nts', node(322, 268, 30, 'NTS', 'nts')) + t(322, 316, 'Vomiting center', 'pa-tb', 'middle') + t(322, 332, 'NTS + central pattern generator', 'pa-ts', 'middle'), 'Vomiting center');
    o += arr('M382,216 C360,230 348,244 344,252', 'nerve');
    /* vestibular */
    o += p('vest', '<path class="o-vest" d="M640,180 m-26,0 a26,26 0 1,0 52,0 a26,26 0 1,0 -52,0 M640,154 C660,140 690,150 690,170"/>' + t(640, 230, 'Vestibular system', 'pa-ts', 'middle') + t(640, 244, 'motion, vertigo', 'pa-ts', 'middle'));
    o += p('vest h1 m1', arr('M612,190 C520,250 420,270 356,270', 'nerve'));
    /* vagus to gut */
    o += s('vagus', p('vagaff', '<path class="o-vagus" d="M308,298 C300,350 300,400 330,440 C350,466 380,476 420,478"/>' + t(276, 380, 'Vagal', 'pa-tb', 'end') + t(276, 396, 'afferents', 'pa-tb', 'end')), 'Vagal afferents');
    o += p('vagaff', arr('M318,430 C306,400 302,360 306,318', 'nerve'));
    /* gut segment */
    o += s('duodenum', '<path class="o-sb" d="M360,450 L740,450 L740,520 L360,520 Z"/>' + t(560, 540, 'Gut wall (stomach, small bowel)', 'pa-ts', 'middle'), 'Gut');
    o += p('ec', '<rect class="o-ec" x="420" y="462" width="40" height="34" rx="10"/>' + t(440, 484, 'EC', 'pa-tb', 'middle') + dots([[426, 456], [440, 448], [454, 456]], 'ht', 4));
    o += p('ht3', rec(420, 478, '', 'ht3', 90));
    o += t(476, 474, 'Enterochromaffin cell', 'pa-ts') + t(476, 488, 'releases serotonin', 'pa-ts');
    o += t(620, 474, 'Chemotherapy,', 'pa-ts') + t(620, 488, 'radiation, infection', 'pa-ts') + arr('M614,478 L540,478');
    /* output */
    o += arr('M300,282 C220,330 150,360 110,400', 'out') + t(40, 420, 'Output: vomiting reflex', 'pa-tb') + t(40, 436, 'diaphragm + abdominal muscles,', 'pa-ts') + t(40, 450, 'LES relaxes, salivation', 'pa-ts');
    /* receptor legend at the NTS */
    o += p('nk1', '<g>' + rec(290, 244, '', 'nk1', -40) + '</g>');
    return { vb: '0 0 760 560', title: 'Emetic circuitry', svg: o,
      hooks: { 'h-ht3': [330, 518, 414, 482], 'h-ctz': [470, 260, 428, 222], 'h-vest': [520, 290, 500, 256], 'h-vestm': [600, 300, 580, 220], 'h-nk1': [200, 268, 290, 256],
        'h-olz': [600, 100, 420, 200], 'h-dex': [150, 210, 300, 258], 'h-cb1': [210, 330, 300, 282] } };
  };

  /* ===================================================================== gut wall + colonocyte */
  ART.wall = function () {
    var o = '';
    o += s('colon', p('lumen', '<rect class="o-lumen-col" x="20" y="20" width="390" height="110" rx="10"/>') + t(32, 42, 'Colonic lumen', 'pa-h'), 'Colon lumen');
    o += p('fiber', '<path class="o-fiber" d="M52,70 c10,-10 20,10 30,0 s20,10 30,0 M56,94 c10,-10 20,10 30,0 s20,10 30,0"/>' + t(84, 120, 'Fiber gel', 'pa-ts', 'middle'));
    o += p('osm', dots([[160, 64], [176, 78], [192, 62], [170, 96], [196, 92]], 'osm', 5) + t(180, 120, 'Osmotic solute', 'pa-ts', 'middle'));
    o += p('water', dots([[140, 84], [206, 76], [150, 104], [214, 104], [120, 64]], 'h2o', 4));
    o += p('bile', '<g class="o-ba">' + '<path d="M290,62 l10,-6 l10,6 l0,12 l-10,6 l-10,-6 Z"/><path d="M320,86 l10,-6 l10,6 l0,12 l-10,6 l-10,-6 Z"/><path d="M296,96 l10,-6 l10,6 l0,12 l-10,6 l-10,-6 Z"/></g>' + t(318, 124, 'Bile acids', 'pa-ts', 'middle'));
    o += p('bact', '<g class="o-bact"><rect x="226" y="30" width="22" height="10" rx="5"/><rect x="252" y="44" width="22" height="10" rx="5"/><rect x="230" y="58" width="22" height="10" rx="5"/></g>');
    o += p('gas', '<g class="o-gas"><circle cx="380" cy="42" r="8"/><circle cx="393" cy="62" r="6"/><circle cx="375" cy="82" r="7"/></g>');
    o += p('toxin', dots([[214, 116], [246, 112], [276, 118]], 'tox', 5) + t(246, 104, 'Toxins A/B', 'pa-ts', 'middle'));
    var epi = ''; for (var i = 0; i < 13; i++) epi += '<rect class="o-epi-col" x="' + (20 + i * 30) + '" y="130" width="30" height="30"/>';
    o += s('intestinal-mucosa', epi, 'Epithelium');
    o += s('lamina', '<rect class="o-lp" x="20" y="160" width="390" height="80"/>', 'Lamina propria and submucosa');
    o += s('ens', '<path class="o-plexus" d="M60,212 L160,206 L260,212 L360,206"/>' + dots([[60, 212], [160, 206], [260, 212], [360, 206]], 'neur', 7), 'Submucosal plexus');
    o += t(32, 182, 'Submucosa · submucosal plexus (secretion)', 'pa-ts');
    o += p('muscle', '<rect class="o-musc" x="20" y="240" width="390" height="60"/>' + t(32, 262, 'Circular muscle', 'pa-ts'));
    o += s('ens', p('mp', '<rect class="o-mpband" x="20" y="300" width="390" height="34"/><path class="o-plexus" d="M150,318 L240,318 L340,318"/>' + dots([[150, 318], [240, 318], [340, 318]], 'neur', 9)), 'Myenteric plexus');
    o += t(28, 321, 'Myenteric plexus', 'pa-ts');
    o += p('muscle', '<rect class="o-musc long" x="20" y="334" width="390" height="46"/>' + t(32, 362, 'Longitudinal muscle', 'pa-ts'));
    o += p('m3', rec(200, 262, 'M3', 'm3', 180)) + p('m3 muscle', arr('M156,308 C170,290 186,282 194,280', 'nerve'));
    o += p('mu', rec(240, 302, 'μ', 'mu', 0));
    o += p('ht4', rec(340, 302, '', 'ht4', 0) + t(352, 296, '5-HT4', 'pa-rec-t'));
    o += p('aff', '<path class="o-aff" d="M394,140 C400,200 386,260 398,320 C408,380 392,420 398,470"/>' + t(392, 490, 'Visceral afferent:', 'pa-ts', 'end') + t(392, 504, 'pain to spinal cord & brain', 'pa-ts', 'end'));
    o += p('ht3w', rec(396, 214, '', 'ht3w', 90) + t(388, 236, '5-HT3', 'pa-rec-t', 'end'));
    o += t(32, 420, 'Enteric nervous system: ACh contracts, NO/VIP relax', 'pa-ts');
    /* colonocyte panel */
    o += '<rect class="pa-panel" x="440" y="20" width="370" height="500" rx="18"/>' + t(456, 44, 'Colonocyte: ion & water transport', 'pa-h');
    o += '<rect class="o-lumen-col" x="456" y="56" width="338" height="80" rx="8"/>' + t(560, 72, 'Lumen', 'pa-ts');
    o += s('intestinal-mucosa', '<rect class="o-colonocyte" x="470" y="136" width="150" height="250" rx="14"/><rect class="o-colonocyte" x="630" y="136" width="150" height="250" rx="14"/>' +
      '<circle class="nuc" cx="545" cy="330" r="18"/><circle class="nuc" cx="705" cy="330" r="18"/>', 'Colonocytes');
    o += p('gcc', rec(500, 138, 'GC-C', 'gcc') + pill(530, 200, 64, 'cGMP', 'msg') + arr('M506,154 L520,186'));
    o += p('cftr cl', rec(580, 138, 'CFTR', 'cftr') + arr('M580,124 L580,96', 'cl') + t(590, 100, 'Cl⁻ HCO₃⁻', 'pa-ts'));
    o += p('gcc cftr', arr('M552,200 C566,190 576,170 578,158'));
    o += p('clc2 cl', rec(660, 138, 'ClC-2', 'clc2') + arr('M660,124 L660,96', 'cl') + t(668, 100, 'Cl⁻', 'pa-ts'));
    o += p('nhe3 na', rec(746, 138, 'NHE3', 'nhe3') + arr('M738,96 L738,124', 'na') + t(730, 92, 'Na⁺', 'pa-ts', 'end') + arr('M756,124 L756,96', 'h') + t(764, 92, 'H⁺', 'pa-ts'));
    o += p('water', arr('M625,370 L625,100', 'water') + t(612, 260, 'H₂O follows Cl⁻', 'pa-ts', 'end') + t(612, 274, '(secretion)', 'pa-ts', 'end'));
    o += p('water na', arr('M770,170 L770,380', 'water') + t(762, 250, 'H₂O follows Na⁺', 'pa-ts', 'end') + t(762, 264, '(absorption)', 'pa-ts', 'end'));
    o += p('aff gcc', arr('M520,216 C510,280 500,350 500,396') + pill(500, 410, 98, 'cGMP out', 'msg') + '<path class="o-aff" d="M456,460 C520,450 600,470 700,456"/>' + t(470, 484, 'Pain afferent: extracellular cGMP', 'pa-ts') + t(470, 498, 'reduces firing', 'pa-ts'));
    o += rec(700, 384, '', 'nak', 180) + t(700, 412, 'Na⁺/K⁺ ATPase', 'pa-ts', 'middle');
    return { vb: '0 0 830 540', title: 'Gut wall, enteric nervous system and colonocyte transport', svg: o,
      hooks: { 'h-fiber': [84, 150, 84, 100], 'h-osm': [176, 150, 178, 92], 'h-bile': [318, 150, 312, 96], 'h-bismuth': [250, 90, 290, 76], 'h-stim': [130, 450, 150, 328],
        'h-mu': [230, 450, 240, 316], 'h-ht4': [330, 450, 340, 316], 'h-m3': [260, 214, 206, 248], 'h-gcc': [494, 80, 500, 124], 'h-clc2': [700, 70, 662, 124], 'h-nhe3': [762, 66, 748, 124],
        'h-pam': [230, 450, 240, 316], 'h-soft': [318, 150, 206, 80], 'h-a2': [790, 450, 772, 300], 'h-sst': [84, 150, 110, 140], 'h-glp2': [176, 150, 176, 140],
        'h-tca': [130, 450, 396, 300], 'h-ht3w': [330, 450, 396, 222], 'h-rifax': [176, 150, 236, 50], 'h-gas': [380, 150, 382, 66],
        'h-cdiabx': [176, 150, 236, 50], 'h-fmt': [84, 150, 228, 40], 'h-bezlo': [330, 150, 268, 118] } };
  };

  /* ===================================================================== hepatic encephalopathy */
  ART.he = function () {
    var o = '';
    o += t(30, 300, 'Protein, urea,', 'pa-ts') + t(30, 314, 'GI blood', 'pa-ts') + arr('M60,324 L60,350');
    o += s('colon', p('colon', '<path class="o-col-seg" d="M30,360 L420,360 L420,450 L30,450 Z"/>' + t(44, 380, 'Colon', 'pa-h')), 'Colon');
    o += p('bact', '<g class="o-bact"><rect x="80" y="400" width="26" height="12" rx="6"/><rect x="150" y="420" width="26" height="12" rx="6"/><rect x="220" y="396" width="26" height="12" rx="6"/><rect x="300" y="420" width="26" height="12" rx="6"/></g>' + t(100, 444, 'Urease-producing bacteria', 'pa-ts'));
    o += p('nh3', ion(130, 392, 'NH₃', 'nh3') + ion(260, 430, 'NH₃', 'nh3') + ion(350, 392, 'NH₃', 'nh3'));
    o += p('lact', ion(190, 392, 'NH₄⁺', 'nh4') + ion(390, 430, 'NH₄⁺', 'nh4') + t(250, 474, 'Acidic pH traps NH₄⁺ → excreted in stool', 'pa-ts', 'middle') + arr('M40,440 L10,440', 'out'));
    o += s('portalv', p('nh3', '<path class="o-vein" d="M380,360 C390,300 410,240 450,170"/>' + t(430, 300, 'Portal vein', 'pa-lab')), 'Portal vein');
    o += s('liver', '<path class="o-liv cirr" d="M430,90 C470,40 600,40 640,80 C660,110 640,160 600,170 C540,184 470,176 440,150 C420,130 418,108 430,90 Z"/>' + dots([[470, 100], [510, 90], [560, 96], [600, 110], [490, 140], [540, 140], [590, 146]], 'nodule', 9) + t(536, 30, 'Cirrhotic liver: urea cycle fails', 'pa-tb', 'middle'), 'Liver');
    o += p('nh3', '<path class="o-shunt" d="M420,250 C500,250 600,220 660,190"/>' + t(560, 262, 'Portosystemic shunts', 'pa-ts', 'middle'));
    o += p('nh3', arr('M640,120 C680,110 700,110 720,110'));
    o += '<path class="o-brain" d="M690,110 C690,60 740,36 780,50 C820,64 820,130 790,150 C760,170 700,160 690,110 Z"/>' + t(660, 186, 'Brain', 'pa-lab');
    o += t(660, 206, 'Astrocytes: NH₃ → glutamine', 'pa-ts') + t(660, 220, '→ swelling, altered', 'pa-ts') + t(660, 234, 'neurotransmission', 'pa-ts');
    return { vb: '0 0 830 490', title: 'Ammonia from colon to brain', svg: o,
      hooks: { 'h-lact': [190, 330, 190, 380], 'h-rifax': [300, 330, 236, 402] } };
  };

  /* ===================================================================== portal circulation */
  ART.portal = function () {
    var o = '';
    o += p('heart', '<path class="o-heart" d="M110,150 C60,110 60,60 100,56 C120,54 130,70 130,80 C130,70 140,54 160,56 C200,60 200,110 150,150 L130,166 Z"/>' + t(130, 190, 'Heart (β1)', 'pa-tb', 'middle') + t(130, 206, 'cardiac output', 'pa-ts', 'middle'));
    o += '<path class="o-art" d="M140,166 C150,240 150,300 160,380"/>' + t(170, 260, 'Aorta → splanchnic', 'pa-ts') + t(170, 274, 'arteries', 'pa-ts');
    o += p('splanch', '<path class="o-gutbed" d="M90,390 L470,390 L470,470 L90,470 Z"/>' + '<path class="o-arteriole" d="M160,390 C170,410 160,430 180,450 M240,390 C250,410 240,430 260,450 M320,390 C330,410 320,430 340,450"/>' + t(104, 488, 'Splanchnic bed: arterioles (β2 dilate, α1 constrict)', 'pa-ts'));
    o += s('portalv', p('pv', '<path class="o-vein" d="M420,390 C440,320 470,260 480,200"/><path class="o-vein thin" d="M600,370 C540,360 480,330 460,300"/>' + t(492, 290, 'Portal vein', 'pa-lab')), 'Portal vein');
    o += '<path class="o-spleen" d="M600,340 C640,320 700,330 712,360 C720,390 680,404 640,396 C610,392 594,370 600,340 Z"/>' + t(656, 420, 'Spleen', 'pa-ts', 'middle');
    o += s('liver', p('liverres', '<path class="o-liv cirr" d="M380,110 C420,50 600,40 660,90 C690,120 660,180 600,196 C520,214 420,206 392,170 C372,148 368,128 380,110 Z"/>' + dots([[430, 110], [480, 100], [540, 96], [600, 110], [460, 160], [520, 160], [590, 160]], 'nodule', 9)) + t(520, 30, 'Liver: fibrosis + stellate cell tone', 'pa-tb', 'middle') + t(610, 226, 'intrahepatic resistance (α1)', 'pa-ts', 'middle'), 'Liver');
    o += '<path class="o-vein sys" d="M392,140 C300,120 220,110 180,100"/>' + t(290, 152, 'Hepatic veins → IVC', 'pa-ts', 'middle');
    o += p('varix', '<path class="o-varix" d="M700,90 C680,120 720,140 700,170 C680,200 720,220 700,250 C690,270 680,280 660,290"/>' + t(712, 76, 'Esophageal varices', 'pa-tb') + t(712, 92, 'portosystemic collaterals', 'pa-ts'));
    o += t(30, 30, 'Portal pressure = flow × resistance', 'pa-eq');
    o += t(30, 52, 'HVPG ≥ 10 mmHg: clinically significant · ≥ 12: varices bleed', 'pa-ts');
    return { vb: '0 0 870 500', title: 'Portal circulation', svg: o,
      hooks: { 'h-nsbb': [250, 160, 160, 110], 'h-carv': [520, 270, 520, 196], 'h-sst': [340, 350, 300, 410], 'h-vaso': [200, 340, 180, 420] } };
  };

  /* ===================================================================== nephron (ascites) */
  ART.nephron = function () {
    var o = '', steps = ['Portal hypertension', 'Splanchnic vasodilation (NO)', '↓ Effective arterial volume', 'RAAS · SNS · ADH activated', 'Kidney retains Na⁺ + water', 'Ascites'];
    steps.forEach(function (st, i) { o += p('step' + i, pill(140, 50 + i * 72, 230, st, i === 5 ? 'warn' : 'step')) + (i < 5 ? arr('M140,' + (64 + i * 72) + ' L140,' + (106 + i * 72)) : ''); });
    o += '<circle class="o-glom" cx="380" cy="80" r="30"/>' + t(380, 40, 'Glomerulus', 'pa-ts', 'middle');
    o += '<path class="o-tub" d="M410,84 C470,84 480,130 450,150 C420,170 440,200 470,200 L470,380 C470,420 530,420 530,380 L530,210 C530,180 600,170 620,200 C640,230 660,240 680,230 L700,230 L700,440"/>';
    o += t(436, 180, 'PCT', 'pa-ts', 'end');
    o += p('tal', '<path class="o-tub hl" d="M530,380 L530,220"/>' + t(540, 300, 'Thick ascending', 'pa-ts') + t(540, 314, 'limb', 'pa-ts'));
    o += p('nkcc2', rec(530, 330, 'NKCC2', 'nkcc', 90));
    o += t(600, 166, 'DCT', 'pa-ts');
    o += p('cd', '<path class="o-tub hl" d="M700,230 L700,440"/>' + t(712, 430, 'Collecting duct', 'pa-ts'));
    o += p('enac cd', rec(700, 330, 'ENaC', 'enac', 90));
    o += p('aldo', '<path class="o-adrenal" d="M740,120 C760,90 800,96 804,130 C806,150 780,160 760,154 C744,150 736,136 740,120 Z"/>' + t(776, 180, 'Adrenal', 'pa-ts', 'middle') + arr('M770,160 C760,220 740,280 716,320') + t(752, 240, 'Aldosterone', 'pa-ts'));
    o += arr('M690,330 L640,330', 'na') + t(640, 350, 'Na⁺ reabsorbed', 'pa-ts', 'end');
    return { vb: '0 0 820 470', title: 'Sodium retention in cirrhosis', svg: o,
      hooks: { 'h-loop': [460, 440, 528, 340], 'h-mra': [790, 400, 710, 334], 'h-enac': [610, 430, 694, 340],
        'h-vaso': [310, 122, 256, 122], 'h-a1': [310, 158, 256, 130], 'h-alb': [310, 200, 256, 194] } };
  };

  /* ===================================================================== pancreas → duodenum */
  ART.pancreas = function () {
    var o = '';
    o += s('stomach', '<path class="o-sto" d="M40,60 C90,20 200,30 230,90 C250,130 240,180 270,200 L290,214 L280,240 C230,240 170,220 120,190 C60,150 20,100 40,60 Z"/>' + t(100, 100, 'Stomach', 'pa-lab'), 'Stomach');
    o += p('enz', '<g class="o-caps"><ellipse cx="150" cy="140" rx="16" ry="9"/><ellipse cx="190" cy="160" rx="16" ry="9"/></g>' + t(120, 210, 'Enteric-coated microspheres', 'pa-ts') + t(120, 224, 'travel with food', 'pa-ts'));
    o += s('duodenum', p('duo', '<path class="o-sb-tube big" d="M284,228 C320,226 340,260 340,320 C340,380 330,410 380,420 C430,428 480,420 520,400"/>'), 'Duodenum');
    o += t(250, 330, 'Duodenum', 'pa-lab', 'end') + t(250, 346, 'pH > 5.5: coating', 'pa-ts', 'end') + t(250, 360, 'dissolves, enzymes mix', 'pa-ts', 'end') + t(250, 374, 'with chyme', 'pa-ts', 'end');
    o += s('pancreas', '<path class="o-pan fib" d="M352,290 C380,270 450,250 540,236 C600,226 640,232 640,250 C640,270 600,276 540,284 C470,294 420,320 370,340 C356,330 350,310 352,290 Z"/>' + dots([[420, 286], [480, 268], [560, 256], [600, 254]], 'fibro', 5) + t(520, 220, 'Pancreas: acinar loss (chronic pancreatitis,', 'pa-ts', 'middle') + t(520, 206, 'Exocrine insufficiency', 'pa-tb', 'middle'), 'Pancreas');
    o += s('panc-duct', '<path class="o-pduct" d="M342,318 C400,300 480,274 620,248"/>', 'Pancreatic duct');
    o += t(520, 234, 'cystic fibrosis, cancer, surgery)', 'pa-ts', 'middle');
    o += p('enz', dots([[352, 330], [362, 356], [346, 372], [370, 392]], 'lip', 5) + t(360, 452, 'Lipase · protease · amylase', 'pa-ts', 'middle'));
    o += '<rect class="pa-panel" x="560" y="300" width="250" height="150" rx="16"/>' + t(574, 324, 'Fat digestion & absorption', 'pa-h');
    o += p('micelle', pill(620, 354, 90, 'Triglyceride', 'msg') + arr('M666,354 L690,354') + pill(746, 354, 100, 'FFA + MG', 'msg') + '<circle class="o-micelle" cx="600" cy="412" r="20"/>' + t(630, 410, 'Bile acid micelle', 'pa-ts') + t(630, 424, '→ enterocyte (jejunum)', 'pa-ts') + arr('M746,370 C746,392 700,396 624,404'));
    return { vb: '0 0 830 470', title: 'Pancreatic enzyme replacement', svg: o,
      hooks: { 'h-pert': [180, 280, 300, 300] } };
  };

  /* ===================================================================== biliary */
  ART.biliary = function () {
    var o = '';
    o += s('liver', '<rect class="o-hep" x="30" y="40" width="200" height="150" rx="20"/>' + t(130, 30, 'Hepatocyte', 'pa-tb', 'middle'), 'Hepatocyte');
    o += p('chol', ion(80, 90, 'C', 'chol') + t(98, 94, 'Cholesterol', 'pa-ts')) + ion(80, 126, 'BA', 'ba') + t(98, 130, 'Bile acids', 'pa-ts') + ion(80, 162, 'PL', 'pl') + t(98, 166, 'Phospholipid', 'pa-ts');
    o += s('cbd', p('bileflow', '<path class="o-duct big" d="M230,116 C300,116 330,140 360,200 C380,240 380,300 400,380 L420,440"/>' + t(300, 100, 'Bile ducts', 'pa-ts')), 'Bile ducts');
    o += arr('M250,116 L296,116', 'bilearr');
    o += s('gallbladder', '<path class="o-gb" d="M380,250 C440,180 560,170 600,230 C630,280 600,350 530,360 C470,368 400,340 380,250 Z"/>' + t(560, 160, 'Gallbladder', 'pa-lab', 'middle'), 'Gallbladder');
    o += '<path class="o-duct" d="M380,254 C376,270 378,290 384,300"/>' + t(330, 280, 'Cystic', 'pa-ts', 'end') + t(330, 294, 'duct', 'pa-ts', 'end');
    o += p('stone', '<g class="o-stone"><circle cx="500" cy="300" r="22"/><circle cx="540" cy="270" r="15"/><circle cx="470" cy="260" r="12"/></g>' + t(500, 392, 'Cholesterol stones', 'pa-ts', 'middle'));
    o += '<rect class="pa-panel" x="640" y="40" width="170" height="380" rx="16"/>' + t(654, 64, 'Bile saturation', 'pa-h');
    o += '<defs><linearGradient id="pa-sat" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="var(--c-gb)"/><stop offset=".5" stop-color="var(--c-sb)"/><stop offset="1" stop-color="var(--c-imm)"/></linearGradient></defs>';
    o += '<rect x="670" y="90" width="26" height="300" rx="12" fill="url(#pa-sat)"/>';
    o += t(706, 104, 'Supersaturated', 'pa-ts') + t(706, 118, 'stones form', 'pa-ts') + t(706, 242, 'Saturation', 'pa-ts') + t(706, 256, 'index = 1', 'pa-ts') + t(706, 380, 'Unsaturated', 'pa-ts') + t(706, 394, 'stones dissolve', 'pa-ts');
    o += '<path class="pa-lead" d="M664,240 L702,240"/>';
    o += p('chol', '<path class="o-marker" d="M660,130 l-12,-8 l0,16 Z"/>');
    o += p('chol stone', '<path class="o-marker on2" d="M660,350 l-12,-8 l0,16 Z"/>' + arr('M652,146 C640,220 640,290 652,336', 'udca'));
    /* nuclear receptors (hepatocyte) */
    o += p('fxr', pill(60, 214, 54, 'FXR', 'msg')) + p('ppar', pill(124, 214, 60, 'PPAR', 'msg')) + p('pxr', pill(190, 214, 54, 'PXR', 'msg'));
    o += t(30, 244, 'Nuclear receptors reshape bile', 'pa-ts');
    /* itch pathway */
    o += p('itch', t(30, 318, 'Itch pathway', 'pa-tb') + '<path class="o-aff" d="M30,372 C110,352 190,392 300,366"/>' + t(30, 392, 'Skin sensory nerve', 'pa-ts') +
      rec(110, 360, '', 'mrg', 0) + t(110, 340, 'MRGPRX4', 'pa-rec-t', 'middle') + rec(230, 378, '', 'mu', 0) + t(230, 410, 'μ-opioid', 'pa-rec-t', 'middle') +
      pill(150, 438, 210, 'CNS: opioid & serotonin tone', 'msg') + t(170, 334, 'bile acids, LPA (autotaxin)', 'pa-ts'));
    /* terminal ileum and enterohepatic circulation */
    o += s('ileum', p('asbt', '<rect class="o-sb" x="30" y="494" width="300" height="44" rx="16"/>' + t(42, 560, 'Terminal ileum', 'pa-tb') + rec(200, 494, '', 'asbt', 0) + t(214, 486, 'ASBT (IBAT)', 'pa-rec-t')) +
      '<g class="o-ba"><path d="M80,506 l8,-5 l8,5 l0,10 l-8,5 l-8,-5 Z"/><path d="M120,514 l8,-5 l8,5 l0,10 l-8,5 l-8,-5 Z"/></g>', 'Terminal ileum');
    o += p('ehc', arr('M16,500 C4,420 4,300 26,196', 'bilearr') + t(22, 470, '95% of bile acids return', 'pa-ts') + t(22, 484, 'to the liver', 'pa-ts'));
    o += arr('M330,516 L380,516') + t(388, 520, 'Not reabsorbed → colon (diarrhea)', 'pa-ts');
    return { vb: '0 0 830 590', title: 'Bile, enterohepatic circulation and cholestatic itch', svg: o,
      hooks: { 'h-udca': [300, 236, 96, 100], 'h-fxr': [60, 270, 60, 228], 'h-ppar': [124, 270, 124, 228], 'h-pxr': [190, 270, 190, 228],
        'h-opant': [300, 330, 236, 372], 'h-ssri': [330, 450, 256, 440], 'h-ibat': [420, 470, 206, 500], 'h-bile': [440, 560, 128, 518] } };
  };

  /* ===================================================================== IBD master map */
  ART.ibd = function () {
    var o = '';
    /* lumen */
    o += s('intestinal-mucosa', '<rect class="o-lumen-col" x="0" y="0" width="1200" height="84"/>' + t(16, 24, 'Lumen: bacteria and food antigens', 'pa-h'), 'Intestinal lumen');
    o += '<g class="o-bact">' + [[200, 46], [330, 34], [470, 50], [620, 30], [700, 56], [880, 40]].map(function (b) { return '<rect x="' + b[0] + '" y="' + b[1] + '" width="24" height="11" rx="5.5"/>'; }).join('') + '</g>';
    o += s('lamina', '<rect class="o-lp" x="0" y="132" width="1200" height="336"/>' + t(16, 456, 'Lamina propria', 'pa-h'), 'Lamina propria');
    /* epithelium with crypts */
    var e = '<path class="o-mucus" d="M0,84 L1200,84 L1200,92 L0,92 Z"/>';
    for (var i = 0; i < 40; i++) {
      var x = i * 30;
      if (x >= 420 && x < 540) { e += '<rect class="o-epi-col norm" x="' + x + '" y="92" width="30" height="40"/>'; continue; }
      e += '<rect class="o-epi-col" x="' + x + '" y="92" width="30" height="40"/>';
    }
    [80, 260, 640].forEach(function (cx) { e += '<path class="o-crypt" d="M' + (cx - 18) + ',132 L' + (cx - 18) + ',204 C' + (cx - 18) + ',224 ' + (cx + 18) + ',224 ' + (cx + 18) + ',204 L' + (cx + 18) + ',132"/>'; });
    o += s('intestinal-mucosa', p('epi', e), 'Epithelial barrier and crypts');
    o += '<g class="infl"><path class="o-ulcer" d="M420,92 C440,96 450,150 480,152 C510,154 520,96 540,92 L540,128 C520,176 440,176 420,128 Z"/>' + t(480, 190, 'Ulcer: barrier lost', 'pa-ts acidtxt', 'middle') +
      '<g class="o-bact">' + '<rect x="456" y="118" width="20" height="10" rx="5"/><rect x="492" y="138" width="20" height="10" rx="5"/></g>' +
      dots([[640, 196], [632, 182], [648, 186]], 'neut', 5) + t(640, 240, 'Crypt abscess', 'pa-ts', 'middle') + '</g>';
    o += '<g class="norm">' + t(480, 190, 'Intact barrier, tight junctions', 'pa-ts', 'middle') + '</g>';
    /* Peyer's patch */
    o += s('peyers', '<path class="o-dome" d="M990,92 C1010,44 1140,44 1160,92 Z"/><ellipse class="o-follicle" cx="1075" cy="176" rx="88" ry="62"/>' + dots([[1030, 160], [1060, 186], [1100, 150], [1120, 190], [1075, 210], [1046, 200], [1100, 222], [1075, 140]], 'lymph', 6) + t(1075, 266, "Peyer's patch (ileum)", 'pa-tb', 'middle') + t(1075, 282, 'M cells sample antigen', 'pa-ts', 'middle'), "Peyer's patch");
    /* lamina propria */
    /* innate cells */
    o += p('mac', '<g class="pa-cell mac"><path d="M120,250 C110,220 150,206 170,222 C196,214 214,240 200,262 C214,290 180,308 160,294 C130,306 104,282 120,250 Z"/><circle class="nuc" cx="160" cy="258" r="12"/></g>' + t(160, 330, 'Macrophage', 'pa-tb', 'middle'));
    o += p('tnf', '<g class="infl">' + dots([[212, 236], [226, 250], [216, 268], [236, 230]], 'tnfm', 5) + '</g>' + t(240, 226, 'TNF', 'pa-tb tnfc'));
    o += p('dc', '<g class="pa-cell dc"><path d="M300,250 L320,226 L334,250 L362,240 L346,264 L366,284 L336,282 L324,308 L314,282 L286,288 L304,266 Z"/><circle class="nuc" cx="326" cy="264" r="10"/></g>' + t(326, 330, 'Dendritic cell', 'pa-tb', 'middle'));
    o += '<g class="infl">' + arr('M460,160 C420,190 380,210 350,236', 'bactin') + '</g>';
    o += p('il12', dots([[400, 260]], 'il12', 7) + t(400, 246, 'IL-12', 'pa-ts', 'middle') + t(400, 284, 'p35/p40', 'pa-ts', 'middle'));
    o += p('il23', dots([[400, 350]], 'il23', 7) + t(400, 336, 'IL-23', 'pa-ts', 'middle') + t(400, 374, 'p19/p40', 'pa-ts', 'middle'));
    o += arr('M350,276 C366,270 378,264 390,262') + arr('M346,296 C366,320 380,336 392,344');
    /* T cells */
    o += p('tcell prolif', tcell(520, 300, 'Naive T cell') + '<g class="pa-prolif">' + tcell(560, 270, '', 'tc sm') + '</g>' + t(520, 360, 'proliferation', 'pa-ts', 'middle'));
    o += p('tcell th1', tcell(680, 230, 'Th1', 'th1') + t(680, 206, 'IFN-γ', 'pa-ts', 'middle'));
    o += p('tcell th17', tcell(680, 370, 'Th17', 'th17') + t(726, 388, 'IL-17, IL-22', 'pa-ts'));
    o += p('il12', arr('M412,258 C520,220 600,220 660,226')) + p('il23', arr('M412,352 C520,380 600,380 660,372'));
    o += arr('M540,290 L660,240') + arr('M540,312 L660,362');
    o += '<g class="infl">' + arr('M690,212 C680,180 640,160 560,140', 'cyto') + t(700, 176, 'cytokines injure epithelium', 'pa-ts') + '</g>';
    /* venule + trafficking */
    o += s('traffic', p('vessel', '<path class="o-venule" d="M900,132 L900,468 L948,468 L948,132 Z"/>' + t(924, 124, 'Venule', 'pa-ts', 'middle')) +
      p('madcam', '<g class="o-madcam"><rect x="896" y="236" width="8" height="24" rx="3"/><rect x="896" y="300" width="8" height="24" rx="3"/></g>' + t(892, 230, 'MAdCAM-1', 'pa-ts', 'end')) +
      p('traffic', tcell(930, 260, '', 'tc') + tcell(930, 400, '', 'tc') + '<g class="o-a4b7"><rect x="908" y="252" width="8" height="16" rx="3"/></g>' + t(960, 264, 'α4β7', 'pa-tb') + arr('M904,274 C860,300 820,310 780,320', 'migr') + t(800, 344, 'Homing into', 'pa-ts', 'middle') + t(800, 358, 'the gut wall', 'pa-ts', 'middle') + arr('M924,180 L924,226', 'blood')), 'Gut venule: lymphocyte homing');
    o += s('traffic', p('vessel', '<path class="o-lymphatic" d="M1075,238 C1080,300 1040,360 1020,420 C1004,470 990,500 980,530"/>' + t(1052, 400, 'Lymphatic to', 'pa-ts') + t(1052, 414, 'mesenteric node', 'pa-ts')), 'Lymphatic');
    /* lower panels */
    o += '<rect class="pa-panel" x="12" y="486" width="370" height="262" rx="16"/>' + t(28, 512, 'TNF pathway', 'pa-h');
    o += p('tnf', '<g class="pa-tnf"><circle cx="90" cy="560" r="9"/><circle cx="104" cy="560" r="9"/><circle cx="97" cy="547" r="9"/></g>' + t(124, 556, 'TNF-α trimer', 'pa-ts') + t(124, 570, '(soluble + membrane)', 'pa-ts'));
    o += '<rect class="o-cellbox" x="40" y="600" width="320" height="130" rx="14"/>';
    o += p('tnf', rec(98, 600, 'TNFR1/2', 'tnfr') + arr('M98,572 L98,588'));
    o += p('nfkb', pill(160, 650, 90, 'NF-κB', 'msg') + '<circle class="o-nucl" cx="260" cy="670" r="34"/>' + t(260, 674, 'nucleus', 'pa-ts', 'middle') + arr('M206,652 L228,660'));
    o += p('endo', t(54, 712, '→ adhesion molecules, IL-1, IL-6,', 'pa-ts') + t(54, 726, 'MMPs, epithelial apoptosis', 'pa-ts'));
    o += '<rect class="pa-panel" x="396" y="486" width="384" height="262" rx="16"/>' + t(412, 512, 'Cytokine receptor → JAK → STAT', 'pa-h');
    o += '<rect class="o-cellbox" x="420" y="560" width="340" height="170" rx="14"/>';
    o += p('receptor', '<g class="pa-cr"><rect x="470" y="540" width="12" height="44" rx="4"/><rect x="490" y="540" width="12" height="44" rx="4"/></g>' + t(486, 534, 'IL-6, IFN-γ, IL-23 …', 'pa-ts', 'middle'));
    o += p('jakstat', '<g class="pa-jak"><rect x="452" y="588" width="26" height="20" rx="6"/><rect x="494" y="588" width="26" height="20" rx="6"/></g>' + t(486, 626, 'JAK', 'pa-tb', 'middle') +
      pill(580, 600, 70, 'STAT-P', 'msg') + pill(580, 642, 80, 'STAT dimer', 'msg') + arr('M522,598 L544,600') + arr('M580,614 L580,628'));
    o += p('nucleus', '<circle class="o-nucl" cx="690" cy="676" r="38"/>' + t(690, 672, 'Gene', 'pa-ts', 'middle') + t(690, 686, 'transcription', 'pa-ts', 'middle') + arr('M620,650 L652,664'));
    o += t(430, 742, 'One JAK inhibitor blocks many cytokine signals at once', 'pa-ts');
    o += '<rect class="pa-panel" x="796" y="486" width="392" height="262" rx="16"/>' + t(812, 512, 'Mesenteric lymph node', 'pa-h');
    o += s('traffic', p('node', '<path class="o-node" d="M850,560 C870,520 1000,516 1030,560 C1050,600 1030,660 990,680 C940,700 870,690 850,650 C836,620 838,590 850,560 Z"/>' + dots([[900, 580], [940, 600], [980, 590], [910, 630], [960, 650], [1000, 630]], 'lymph', 7)), 'Lymph node');
    o += p('s1pgrad', '<defs><linearGradient id="pa-s1p" x1="0" x2="1"><stop offset="0" stop-color="var(--c-s1p)" stop-opacity=".1"/><stop offset="1" stop-color="var(--c-s1p)" stop-opacity=".9"/></linearGradient></defs><rect x="1040" y="600" width="130" height="22" rx="11" fill="url(#pa-s1p)"/>' + t(1104, 594, 'S1P gradient', 'pa-ts', 'middle') + t(1050, 640, 'low', 'pa-ts') + t(1166, 640, 'high', 'pa-ts', 'end'));
    o += p('traffic node', tcell(1034, 676, '', 'tc') + '<g class="o-s1pr"><rect x="1048" y="668" width="8" height="16" rx="3"/></g>' + t(1066, 686, 'S1P1 receptor', 'pa-ts') + arr('M1050,700 C1100,720 1140,700 1160,660', 'migr') + t(1132, 734, 'egress to lymph', 'pa-ts', 'middle'));
    o += t(812, 734, 'Lymphocytes primed here acquire α4β7', 'pa-ts');
    return { vb: '0 0 1200 760', title: 'IBD inflammatory cascade', svg: o,
      views: { master: '0 0 1200 760', mucosal: '0 0 960 470', cytokine: '90 180 680 290', traffic: '780 100 420 660', tnf: '0 476 400 284', jak: '386 476 404 284', biologic: '0 0 1200 760', small: '0 0 1200 760' },
      hooks: { 'h-asa': [100, 54, 140, 94], 'h-gc': [330, 610, 182, 650], 'h-bud': [320, 708, 200, 660], 'h-thio': [470, 410, 514, 318], 'h-mtx': [580, 410, 528, 320],
        'h-tnf': [220, 512, 108, 556], 'h-a4b7': [1010, 200, 914, 258], 'h-p40': [380, 200, 398, 252], 'h-p19': [330, 430, 404, 358], 'h-jak': [480, 676, 486, 606], 'h-s1p': [1120, 560, 1052, 674], 'h-cni': [690, 440, 566, 282] },
      /* cropped views: the TNF-pathway inset is off-frame, so point at the macrophage making TNF */
      viewHooks: { mucosal: { 'h-tnf': [140, 172, 215, 238], 'h-gc': [60, 395, 128, 300] }, cytokine: { 'h-tnf': [150, 412, 212, 258] } } };
  };

  /* ===================================================================== hepatocyte (liver drugs) */
  ART.hepatocyte = function () {
    var o = '';
    o += '<rect class="o-cap" x="0" y="0" width="830" height="56"/>' + t(16, 34, 'Sinusoid: portal and arterial blood', 'pa-h');
    o += s('liver', '<rect class="o-hep" x="110" y="80" width="470" height="390" rx="34"/>' + t(128, 108, 'Hepatocyte', 'pa-h'), 'Hepatocyte');
    o += '<circle class="o-nucl" cx="220" cy="350" r="62"/>' + t(220, 434, 'Nucleus', 'pa-ts', 'middle');
    o += p('napqi', pill(250, 160, 200, 'Acetaminophen → NAPQI', 'msg') + arr('M250,174 L250,194') + pill(250, 208, 160, 'Glutathione', 'msg') + t(250, 240, 'GSH neutralizes NAPQI (CYP2E1)', 'pa-ts', 'middle'));
    o += p('hbv', node(196, 336, 14, '', '') + t(196, 318, 'cccDNA', 'pa-ts', 'middle') + arr('M232,326 C250,312 260,304 268,300') + pill(345, 300, 150, 'pgRNA → RT → DNA', 'msg') +
      arr('M345,286 C345,220 340,120 346,62') + t(354, 270, 'HBV', 'pa-tb'));
    o += p('thrb', rec(246, 370, '', 'thr', 0) + t(246, 400, 'THR-β', 'pa-rec-t', 'middle'));
    o += p('hcv', '<rect class="o-cellbox" x="396" y="116" width="160" height="116" rx="14"/>' + pill(476, 140, 140, 'NS3/4A protease', 'msg') + pill(476, 172, 140, 'NS5A', 'msg') + pill(476, 204, 140, 'NS5B polymerase', 'msg') +
      t(476, 250, 'HCV replication complex', 'pa-ts', 'middle'));
    o += p('lipid', '<circle class="o-micelle" cx="480" cy="352" r="42"/>' + t(480, 356, 'Fat droplet', 'pa-ts', 'middle') + pill(440, 446, 210, 'Mitochondria: fat β-oxidation', 'msg'));
    o += '<rect class="pa-panel" x="600" y="80" width="215" height="390" rx="16"/>';
    o += p('ahinfl', t(614, 106, 'Alcohol-associated\nhepatitis', 'pa-h') + dots([[640, 160], [664, 176], [690, 156], [720, 178], [650, 196], [700, 200]], 'neut', 7) + t(614, 226, 'Neutrophil infiltrate', 'pa-ts') +
      pill(708, 256, 186, 'NF-κB → IL-8, TNF', 'msg'));
    o += t(614, 320, 'Whole-body effects', 'pa-tb') + t(614, 344, 'GLP-1: less appetite and', 'pa-ts') + t(614, 358, 'insulin resistance → less', 'pa-ts') + t(614, 372, 'fat delivered to the liver', 'pa-ts');
    return { vb: '0 0 830 500', title: 'Drug targets inside the hepatocyte', svg: o,
      hooks: { 'h-nac': [55, 160, 150, 160], 'h-hbv': [55, 290, 270, 298], 'h-thrb': [55, 380, 238, 372], 'h-hcv': [476, 36, 476, 116],
        'h-glp1': [480, 486, 480, 460], 'h-ahs': [708, 36, 708, 160] } };
  };

  /* ===================================================================== eosinophilic esophagitis */
  ART.eoe = function () {
    var o = '';
    o += '<rect class="o-lumen-col" x="0" y="0" width="830" height="70"/>' + t(16, 26, 'Esophageal lumen: food antigens', 'pa-h') + dots([[400, 40], [440, 52], [480, 36], [520, 50], [560, 40]], 'agn', 5);
    var e = '';
    for (var r = 0; r < 5; r++) for (var c = 0; c < 19; c++) e += '<rect class="o-epi" x="' + (c * 30 - (r % 2 ? 15 : 0)) + '" y="' + (70 + r * 30) + '" width="30" height="30"/>';
    o += s('esophagus', '<clipPath id="pa-eoe-clip"><rect x="0" y="70" width="560" height="150"/></clipPath><g clip-path="url(#pa-eoe-clip)">' + e + '</g>', 'Esophageal epithelium');
    o += p('epi', pill(300, 146, 170, 'Eotaxin-3 (CCL26)', 'msg'));
    o += p('eos', dots([[100, 110], [180, 180], [440, 110], [500, 186], [60, 196]], 'eos', 8));
    o += s('lamina', '<rect class="o-lp" x="0" y="220" width="560" height="210"/>' + t(16, 420, 'Lamina propria', 'pa-h'), 'Lamina propria');
    o += p('th2', tcell(110, 300, 'Th2', 'th1') + dots([[170, 280], [190, 266], [180, 300]], 'il23', 6) + t(200, 262, 'IL-4, IL-13, IL-5', 'pa-ts') + arr('M180,286 C230,250 270,220 296,164'));
    o += p('il4r', rec(330, 230, '', 'il4r', 0) + t(346, 262, 'IL-4Rα', 'pa-rec-t'));
    o += '<path class="o-venule" d="M460,236 L460,420 L500,420 L500,236 Z"/>' + t(480, 446, 'Venule', 'pa-ts', 'middle');
    o += p('eos', dots([[480, 300], [480, 360]], 'eos', 8) + arr('M468,290 C430,260 430,230 446,196'));
    o += t(16, 240, 'Barrier loss (desmoglein-1, filaggrin ↓)', 'pa-ts');
    o += '<rect class="pa-panel" x="580" y="80" width="235" height="350" rx="16"/>';
    o += t(594, 108, 'Chronic inflammation', 'pa-h') + t(594, 140, '• Basal zone hyperplasia', 'pa-ts') + t(594, 162, '• Eosinophils ≥ 15/hpf', 'pa-ts') + t(594, 184, '• Fibrosis (TGF-β)', 'pa-ts') +
      t(594, 206, '• Rings, furrows, narrow caliber', 'pa-ts') + t(594, 228, '• Strictures, food impaction', 'pa-ts');
    return { vb: '0 0 830 470', title: 'Type 2 inflammation in eosinophilic esophagitis', svg: o,
      hooks: { 'h-stc': [200, 36, 200, 96], 'h-pump': [430, 36, 360, 140], 'h-il4r': [330, 452, 332, 246] } };
  };

  window.PHARM_ART = ART;
})();
