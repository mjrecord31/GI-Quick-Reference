/*
  GI physiology: moving layers for the stepwise figures
  =====================================================
  Each figure (.pfig#id) gets particles that travel along its real pathways: ions through
  transporters, blood through the portal system, bile around the enterohepatic loop,
  nerve signals and hormones to their targets.

  Items use the same switches as the drawing itself, so the page's own step / overlay code
  shows and hides them:
    only : 'steps'  shown only on these steps ('0' = overview)          -> data-only
    ov   : 'keys'   shown only with one of these overlays                -> data-ov
    hide : 'keys'   hidden with one of these overlays                    -> data-ovhide
  Item types:
    {f:path, c:colour, n, dur, r, lbl, drop}   particles moving along a path (fade in/out)
    {wave:[x,y,w,h], c, dur}                   band sweeping left → right (contraction / slow wave)
    {pulse:[x,y,r], c, dur}                    expanding ring
    {cursor:[x0,y0,x1,y1], dur}                time cursor sweeping a chart
    {track:path, c, r, dur, t:[t0,t1]}         one marker that runs the path between t0 and t1 of each loop
  Colours: acid base bile panc nerve art vein horm fat (the figure palette) or any CSS colour.
  Motion follows the site-wide Motion switch (anim-toggle.js).
*/
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var PAL = { acid: 1, base: 1, bile: 1, panc: 1, nerve: 1, art: 1, vein: 1, horm: 1, fat: 1 };
  function col(c) { return PAL[c] ? 'var(--c-' + c + ')' : (c || 'var(--c-ink)'); }

  var SPEC = {
    'pf-swallow': [
      { f: 'M190,40 L190,360', c: 'fat', n: 1, dur: 5, r: 8, only: '0' },
      { f: 'M80,38 C120,34 160,40 190,64', c: 'fat', n: 1, dur: 2.2, r: 8, only: '1' },
      { f: 'M190,30 L190,112', c: 'fat', n: 1, dur: 1.4, r: 8, only: '2' },
      { f: 'M190,262 L190,362', c: 'fat', n: 2, dur: 2.4, r: 7, only: '4', hide: 'achal hh scl' },
      { f: 'M190,110 L190,290', c: 'base', n: 4, dur: 2.6, r: 3.6, only: '5', hide: 'achal' },
      { f: 'M190,250 L190,292', c: 'fat', n: 2, dur: 3.4, r: 6, ov: 'achal' },
      { f: 'M190,336 L190,206', c: 'acid', n: 3, dur: 2.6, r: 3.6, ov: 'hh' },
      { f: 'M190,342 L190,250', c: 'acid', n: 3, dur: 2.8, r: 3.6, ov: 'scl' }
    ],
    'pf-hrm': [
      { cursor: [70, 30, 598, 280], dur: 6 },
      { track: 'M165,66 L415,232', c: '#fff', r: 5, dur: 6, t: [0.17, 0.65], hide: 'a1 a2 a3 jh abs' }
    ],
    'pf-parietal': [
      { f: 'M14,78 C90,76 170,86 240,95', c: 'nerve', n: 3, dur: 1.8, r: 3.4, only: '0 1' },
      { f: 'M60,82 C60,180 66,260 74,326', c: 'nerve', n: 2, dur: 2.2, r: 3.4, only: '1' },
      { f: 'M132,352 C170,356 196,396 222,400 L232,402 C236,320 238,240 242,197', c: 'horm', n: 4, dur: 3.4, r: 3.6, only: '0 2', hide: 'aig' },
      { f: 'M92,330 C100,298 112,276 124,258', c: 'horm', n: 2, dur: 1.8, r: 3.6, only: '2', hide: 'aig' },
      { f: 'M190,240 C214,252 228,264 242,271', c: 'fat', n: 3, dur: 1.4, r: 3.6, only: '0 3', hide: 'h2' },
      { f: 'M352,142 C362,140 376,140 376,120 L376,24', c: 'acid', n: 4, dur: 2.4, r: 6.5, lbl: 'H', only: '0 4', hide: 'ppi pcab aig' },
      { f: 'M446,338 L446,398', c: 'base', n: 3, dur: 1.8, r: 3.6, only: '4', hide: 'ppi pcab aig' },
      { f: 'M648,190 C690,240 680,390 600,392 L180,392 C156,392 142,384 134,374', c: 'acid', n: 4, dur: 5, r: 3.2, only: '5' },
      { f: 'M600,62 L600,146', c: 'acid', n: 2, dur: 1.6, r: 3.2, only: '5' },
      { f: 'M560,384 C520,400 300,404 240,400 L232,402 C236,320 238,240 242,197', c: 'horm', n: 7, dur: 3, r: 3.6, ov: 'zes' }
    ],
    'pf-entero': [
      { f: 'M70,30 L70,200 C70,262 110,272 110,334', c: 'base', n: 4, dur: 3.6, r: 6.5, lbl: 'G', only: '0 1', hide: 'cel lac' },
      { f: 'M56,30 L56,150', c: 'base', n: 2, dur: 2, r: 3, only: '1', hide: 'cel' },
      { f: 'M170,30 L170,200 C170,262 116,276 112,334', c: 'horm', n: 3, dur: 3.8, r: 6.5, lbl: 'F', only: '1', hide: 'cel' },
      { f: 'M300,30 L300,200 C300,262 350,272 350,334', c: 'base', n: 3, dur: 3.6, r: 6.5, lbl: 'AA', only: '0 2', hide: 'cel' },
      { f: 'M400,30 L400,200 C400,262 356,276 352,334', c: 'acid', n: 3, dur: 3.8, r: 4, only: '2', hide: 'cel' },
      { f: 'M510,64 L510,140 C520,190 560,200 565,236 L565,372', c: 'fat', n: 4, dur: 4.4, r: 4.5, only: '0 3', hide: 'cel abl' },
      { f: 'M660,30 L660,322', c: 'fat', n: 3, dur: 3.6, r: 3, only: '3', hide: 'cel' },
      { f: 'M510,64 L510,140 C520,190 560,200 565,232', c: 'fat', n: 3, dur: 3.6, r: 4.5, ov: 'abl' },
      { pulse: [565, 236, 18], c: 'acid', dur: 1.8, ov: 'abl' },
      { f: 'M196,296 L196,344', c: 'base', n: 3, dur: 1.6, r: 6, lbl: 'Na', only: '4' },
      { f: 'M216,344 L216,296', c: 'fat', n: 2, dur: 1.8, r: 6, lbl: 'K', only: '4' },
      { f: 'M10,40 L690,40', c: 'panc', n: 7, dur: 6, r: 3.6, ov: 'cel' },
      { f: 'M30,22 L230,22', c: 'base', n: 3, dur: 4, r: 3.4, ov: 'lac' }
    ],
    'pf-colon': [
      { f: 'M100,26 L100,150', c: 'base', n: 3, dur: 2.4, r: 6.5, lbl: 'Na', only: '0 1', hide: 'cf' },
      { f: 'M120,150 L120,26', c: 'acid', n: 2, dur: 2.4, r: 6, lbl: 'H', only: '1' },
      { f: 'M170,26 L170,150', c: '#7d8a83', n: 2, dur: 2.4, r: 6, lbl: 'Cl', only: '1' },
      { f: 'M290,26 L290,150', c: 'base', n: 3, dur: 2.2, r: 6.5, lbl: 'Na', only: '0 2' },
      { f: 'M360,150 L360,26', c: 'fat', n: 2, dur: 2.4, r: 6, lbl: 'K', only: '2' },
      { f: 'M580,30 L580,150', c: 'fat', n: 3, dur: 2.6, r: 4, only: '0 3' },
      { f: 'M440,330 L440,150 L440,26', c: 'acid', n: 3, dur: 3.2, r: 6, lbl: 'Cl', only: '4', hide: 'cf' },
      { f: 'M640,60 L640,320', c: 'base', n: 4, dur: 3.6, r: 5, drop: 1, hide: 'sec osm' },
      { f: 'M424,108 L424,30', c: 'acid', n: 3, dur: 1.6, r: 5.5, lbl: 'Cl', ov: 'sec' },
      { f: 'M456,108 L456,30', c: 'acid', n: 3, dur: 1.6, r: 5.5, lbl: 'Cl', ov: 'sec' },
      { f: 'M620,300 L620,40', c: 'base', n: 5, dur: 2.6, r: 5, drop: 1, ov: 'sec osm' }
    ],
    'pf-panc': [
      { f: 'M625,26 L625,424', c: 'fat', n: 3, dur: 6, r: 5, only: '0 1 4' },
      { f: 'M568,114 C530,150 560,330 520,346', c: 'horm', n: 3, dur: 2.6, r: 3.6, only: '0 2' },
      { f: 'M446,300 L446,256', c: 'base', n: 2, dur: 1.4, r: 3.4, only: '2' },
      { f: 'M226,198 C300,222 420,252 594,300', c: 'base', n: 6, dur: 5, r: 3.6, only: '0 2', hide: 'cf' },
      { f: 'M568,190 C470,150 330,128 244,152', c: 'horm', n: 3, dur: 2.6, r: 3.6, only: '0 3' },
      { f: 'M16,22 C50,40 70,70 96,100', c: 'nerve', n: 3, dur: 1.6, r: 3.4, only: '3' },
      { f: 'M226,198 C300,222 420,252 594,300', c: 'panc', n: 6, dur: 5, r: 3.6, only: '3 4', hide: 'cf' },
      { f: 'M226,198 C300,222 360,238 400,246', c: 'panc', n: 3, dur: 9, r: 3.6, ov: 'cf' },
      { pulse: [150, 170, 60], c: 'acid', dur: 1.8, ov: 'ap' }
    ],
    'pf-portal': [
      { f: 'M300,430 L300,340 C290,290 260,230 232,182', c: 'vein', n: 5, dur: 4.4, r: 4, ring: 1, only: '0 1', hide: 'pre' },
      { f: 'M618,330 C500,330 400,340 300,340 C290,290 260,230 232,182', c: 'vein', n: 6, dur: 6, r: 4, ring: 1, only: '0 1', hide: 'pre' },
      { f: 'M520,430 C520,380 512,350 506,334', c: 'vein', n: 2, dur: 2.4, r: 3.4, ring: 1, only: '1' },
      { f: 'M226,300 C222,250 222,210 222,182', c: 'art', n: 3, dur: 2.2, r: 3.6, ring: 1, only: '0 1' },
      { f: 'M80,80 q8,10 0,20 q-8,10 0,20 q8,10 0,20', c: 'vein', n: 2, dur: 2.6, r: 2.8, ring: 1, only: '2', hide: 'sin' },
      { f: 'M140,80 q8,10 0,20 q-8,10 0,20 q8,10 0,20', c: 'vein', n: 2, dur: 2.6, r: 2.8, ring: 1, only: '2', hide: 'sin' },
      { f: 'M320,70 C360,62 380,58 400,56', c: 'vein', n: 3, dur: 1.8, r: 3.6, ring: 1, only: '0 3', hide: 'post' },
      { f: 'M411,438 L411,4', c: 'vein', n: 5, dur: 5, r: 4, ring: 1, only: '0 3' },
      { f: 'M296,318 C330,260 420,200 470,150 L476,142 q7,-8 0,-16 q-7,-8 0,-16 q7,-8 0,-16 q-7,-8 0,-16', c: 'vein', n: 4, dur: 4.6, r: 3.6, ring: 1, only: '5' },
      { f: 'M626,272 C612,246 590,230 566,218', c: 'vein', n: 2, dur: 2.2, r: 3.4, ring: 1, only: '5' },
      { f: 'M68,182 L68,346', c: 'vein', n: 2, dur: 2.6, r: 3.4, ring: 1, only: '5' },
      { f: 'M296,318 C330,260 420,200 470,150 L476,142 q7,-8 0,-16 q-7,-8 0,-16 q7,-8 0,-16 q-7,-8 0,-16', c: 'vein', n: 5, dur: 3.6, r: 3.6, ring: 1, ov: 'pre sin post' },
      { f: 'M68,182 L68,346', c: 'vein', n: 3, dur: 2.2, r: 3.4, ring: 1, ov: 'sin post' }
    ],
    'pf-bili': [
      { f: 'M60,100 L566,100', c: 'fat', n: 4, dur: 7, r: 4.5, only: '0 1 2 3', hide: 'obs' },
      { f: 'M60,100 L566,100', c: 'fat', n: 7, dur: 4.5, r: 4.5, ov: 'hem' },
      { f: 'M566,100 L566,196', c: 'bile', n: 2, dur: 2.4, r: 4.5, only: '0 3 4', hide: 'obs dj' },
      { f: 'M566,266 L130,266', c: 'panc', n: 4, dur: 6, r: 4.5, only: '0 4 5', hide: 'obs' },
      { f: 'M336,266 L336,282', c: 'fat', n: 1, dur: 1.4, r: 3.6, only: '5' },
      { f: 'M566,104 C566,140 460,140 377,100', c: 'bile', n: 3, dur: 3.2, r: 4.5, ov: 'obs dj' },
      { pulse: [572, 56, 30], c: 'fat', dur: 2, ov: 'gil cn' }
    ],
    'pf-nh3': [
      { f: 'M150,198 L264,198', c: 'acid', n: 3, dur: 2.2, r: 4, only: '0 1 2', hide: 'lact' },
      { f: 'M320,144 A56,56 0 1 1 319.9,144', c: 'horm', n: 4, dur: 4, r: 4, only: '0 2', hide: 'ucd' },
      { f: 'M372,160 C440,120 520,90 586,70', c: 'horm', n: 3, dur: 2.8, r: 4, only: '0 2', hide: 'ucd' },
      { f: 'M380,240 L470,214', c: 'acid', n: 2, dur: 2, r: 3.6, only: '3' },
      { f: 'M560,180 L586,180', c: 'acid', n: 1, dur: 1.2, r: 3.4, only: '4' },
      { f: 'M560,298 L586,298', c: 'acid', n: 2, dur: 1.2, r: 3.4, only: '5' },
      { pulse: [640, 298, 34], c: 'acid', dur: 2.2, only: '5' },
      { f: 'M170,230 C220,400 520,390 586,320', c: 'acid', n: 6, dur: 4, r: 4, ov: 'he' },
      { pulse: [640, 298, 34], c: 'acid', dur: 2.2, ov: 'he ucd' },
      { f: 'M130,226 L20,226', c: 'acid', n: 3, dur: 2.4, r: 3.6, ov: 'lact' }
    ],
    'pf-ehc': [
      { f: 'M180,132 L180,256', c: 'bile', n: 3, dur: 2.4, r: 4, only: '0 1' },
      { f: 'M180,214 L204,200', c: 'bile', n: 1, dur: 1, r: 3.6, only: '2' },
      { pulse: [246, 196, 34], c: 'base', dur: 2.6, only: '2' },
      { f: 'M214,200 L184,214 L180,258', c: 'bile', n: 3, dur: 1.6, r: 4, only: '3' },
      { f: 'M196,277 L566,277', c: 'bile', n: 5, dur: 6, r: 4, only: '0 4' },
      { f: 'M604,262 C650,200 650,74 560,64 L302,64', c: 'bile', n: 5, dur: 5, r: 4, only: '0 5', hide: 'short' },
      { f: 'M640,294 L640,336', c: 'bile', n: 1, dur: 1.6, r: 3.6, only: '6', hide: 'short' },
      { f: 'M574,262 C520,190 420,150 302,120', c: 'horm', n: 3, dur: 3, r: 3.6, only: '6', hide: 'short' },
      { f: 'M630,294 L630,338', c: 'bile', n: 4, dur: 1.4, r: 4, ov: 'short' },
      { f: 'M196,277 L440,277', c: 'bile', n: 3, dur: 4, r: 4, ov: 'seq' }
    ],
    'pf-ens': [
      { f: 'M40,110 L280,110', c: 'nerve', n: 3, dur: 2.4, r: 3.4, only: '0 1', hide: 'hirsch' },
      { f: 'M40,198 L280,198', c: 'nerve', n: 3, dur: 3, r: 3.4, only: '0 1', hide: 'hirsch achal op dm' },
      { wave: [20, 130, 280, 50], c: 'fat', dur: 3, only: '0 2', hide: 'dm op' },
      { f: 'M256,335 L410,335', c: 'panc', n: 3, dur: 1.8, r: 3.6, only: '3' },
      { pulse: [140, 335, 22], c: 'nerve', dur: 1.6, only: '3' },
      { f: 'M110,82 L110,106', c: 'horm', n: 3, dur: 1.2, r: 3, only: '5' },
      { pulse: [110, 74, 14], c: 'horm', dur: 1.6, only: '5' }
    ],
    'pf-stones': [
      { f: 'M120,286 L200,220', c: 'acid', n: 1, dur: 3, r: 6, only: '1', hide: 'chol bs stasis pig' },
      { f: 'M120,286 L200,220', c: 'acid', n: 1, dur: 3, r: 6, ov: 'chol' },
      { f: 'M120,286 L250,240', c: 'acid', n: 1, dur: 3, r: 6, ov: 'bs' },
      { pulse: [200, 220, 26], c: 'acid', dur: 1.8, only: '2', hide: 'chol bs stasis pig' },
      { pulse: [160, 262, 22], c: 'fat', dur: 2.4, ov: 'stasis' }
    ],
    'pf-mmc': [
      { cursor: [60, 30, 680, 172], dur: 12 }
    ],
    'pf-absmap': [
      { f: 'M16,170 L688,170', c: 'fat', n: 6, dur: 11, r: 4 }
    ],
    'pf-horm': [
      { f: 'M32,148 L672,148', c: 'fat', n: 5, dur: 11, r: 4 }
    ]
  };

  function el(tag, attrs, parent) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }
  function f2(x) { return (Math.round(x * 100) / 100).toString(); }
  function wrap(it, layer) {
    var g = el('g', { 'class': 'ph-it' }, layer);
    if (it.only) g.setAttribute('data-only', it.only);
    if (it.ov) g.setAttribute('data-ov', it.ov);
    if (it.hide) g.setAttribute('data-ovhide', it.hide);
    return g;
  }
  function particles(it, g) {
    var n = it.n || 3, dur = it.dur || 3, r = it.r || 4;
    for (var i = 0; i < n; i++) {
      var p = el('g', { 'class': 'ph-pt' }, g), begin = '-' + f2(dur * i / n) + 's';
      if (it.drop) el('path', { d: 'M0,' + (-r * 1.4) + ' C' + f2(r * .7) + ',' + f2(-r * .5) + ' ' + r + ',' + f2(r * .1) + ' ' + r + ',' + f2(r * .5) + ' A' + r + ',' + r + ' 0 0 1 ' + (-r) + ',' + f2(r * .5) + ' C' + (-r) + ',' + f2(r * .1) + ' ' + f2(-r * .7) + ',' + f2(-r * .5) + ' 0,' + (-r * 1.4) + ' Z', fill: col(it.c) }, p);
      else if (it.ring) el('circle', { r: r, fill: 'var(--paper,#fff)', stroke: col(it.c), 'stroke-width': 2.2 }, p);
      else el('circle', { r: r, fill: col(it.c) }, p);
      if (it.lbl) { var t = el('text', { y: f2(r * .36), 'text-anchor': 'middle', 'class': 'ph-lbl', 'font-size': f2(Math.max(6, r * (it.lbl.length > 1 ? .95 : 1.25))) }, p); t.textContent = it.lbl; }
      el('animateMotion', { dur: dur + 's', begin: begin, repeatCount: 'indefinite', path: it.f }, p);
      el('animate', { attributeName: 'opacity', values: '0;1;1;0', keyTimes: '0;.1;.86;1', dur: dur + 's', begin: begin, repeatCount: 'indefinite' }, p);
    }
  }
  function build(fig, items) {
    var svg = fig.querySelector('.pfig-svgwrap>svg'); if (!svg || svg.querySelector('.ph-anim')) return;
    var layer = el('g', { 'class': 'ph-anim', 'aria-hidden': 'true' });
    /* above the drawing, below the labels added last; simplest: append */
    svg.appendChild(layer);
    items.forEach(function (it) {
      var g = wrap(it, layer);
      if (it.f) particles(it, g);
      else if (it.wave) {
        var w = it.wave, bw = Math.max(24, w[2] * .14);
        var rc = el('rect', { x: w[0], y: w[1], width: f2(bw), height: w[3], rx: 4, fill: col(it.c), 'class': 'ph-wave' }, g);
        el('animate', { attributeName: 'x', values: f2(w[0] - bw) + ';' + f2(w[0] + w[2]), dur: (it.dur || 3) + 's', repeatCount: 'indefinite' }, rc);
        el('animate', { attributeName: 'opacity', values: '0;.55;.55;0', keyTimes: '0;.12;.88;1', dur: (it.dur || 3) + 's', repeatCount: 'indefinite' }, rc);
      } else if (it.pulse) {
        var c = el('circle', { cx: it.pulse[0], cy: it.pulse[1], r: 2, fill: 'none', stroke: col(it.c), 'stroke-width': 2.5, 'class': 'ph-pulse' }, g);
        el('animate', { attributeName: 'r', values: '2;' + it.pulse[2], dur: (it.dur || 2) + 's', repeatCount: 'indefinite' }, c);
        el('animate', { attributeName: 'opacity', values: '.9;0', dur: (it.dur || 2) + 's', repeatCount: 'indefinite' }, c);
      } else if (it.cursor) {
        var q = it.cursor, ln = el('line', { x1: q[0], x2: q[0], y1: q[1], y2: q[3], 'class': 'ph-cursor' }, g);
        el('animate', { attributeName: 'x1', values: q[0] + ';' + q[2], dur: it.dur + 's', repeatCount: 'indefinite' }, ln);
        el('animate', { attributeName: 'x2', values: q[0] + ';' + q[2], dur: it.dur + 's', repeatCount: 'indefinite' }, ln);
      } else if (it.track) {
        var m = el('circle', { r: it.r || 5, fill: col(it.c), 'class': 'ph-track' }, g);
        el('animateMotion', { dur: it.dur + 's', repeatCount: 'indefinite', path: it.track, keyPoints: '0;0;1;1', keyTimes: '0;' + it.t[0] + ';' + it.t[1] + ';1', calcMode: 'linear' }, m);
        el('animate', { attributeName: 'opacity', values: '0;1;0', keyTimes: '0;' + it.t[0] + ';' + it.t[1], calcMode: 'discrete', dur: it.dur + 's', repeatCount: 'indefinite' }, m);
      }
      /* starting visibility (the page's own code updates it on every step / overlay change) */
      if (it.only) g.classList.toggle('show2', it.only.split(' ').indexOf('0') >= 0);
    });
    if (window.GIAnim && !window.GIAnim.on()) { try { svg.pauseAnimations(); } catch (e) {} }
  }

  var css = document.createElement('style');
  css.textContent =
    '.pfig .ph-anim{pointer-events:none}' +
    '.pfig .ph-pt{filter:drop-shadow(0 0 1.5px rgba(0,0,0,.28))}' +
    '.pfig .ph-lbl{fill:#fff;font-weight:800;font-family:inherit;paint-order:normal}' +
    '.pfig .ph-cursor{stroke:var(--c-ink);stroke-width:1.6;stroke-dasharray:4 3;opacity:.7}' +
    '.pfig .ph-track{stroke:var(--c-ink);stroke-width:1.5}' +
    '.pfig svg.stepping .ph-anim [data-only].show2{opacity:1}';
  document.head.appendChild(css);

  function init() { Object.keys(SPEC).forEach(function (id) { var fig = document.getElementById(id); if (fig) build(fig, SPEC[id]); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.PhysAnim = { specs: SPEC };
})();
