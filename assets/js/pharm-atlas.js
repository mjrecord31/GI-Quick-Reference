/*
  Visual GI Pharmacology Atlas: page logic
  ========================================
  Reads window.PHARM (pharm-data.js) and window.PHARM_ART (pharm-art.js) and builds:
    1. Anatomy explorer      #pa-explorer   (click/tap/keyboard any structure -> info panel)
    2. Mechanism atlas       #pa-atlas      (module tabs, drug badges on the artwork, 5-step chain)
    3. IBD therapeutics      #pa-ibd        (master pathway map, views, filters, drug cards)
    4. Comparison dashboard  #pa-compare
    5. Liver management maps #pa-liver      (static HTML in the page; drug chips are wired here)
    6. Study mode            #pa-study
  Public hook for the site search: window.PharmAtlas.reveal(id)
*/
(function () {
  'use strict';
  var D = window.PHARM, ART = window.PHARM_ART;
  if (!D || !ART) return;
  var C = D.classes, G = D.drugs, S = D.structures;

  /* ---------------------------------------------------------------- utils */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function el(tag, attrs, html) { var e = document.createElement(tag); for (var k in attrs || {}) e.setAttribute(k, attrs[k]); if (html != null) e.innerHTML = html; return e; }
  function clsOf(drugId) { return C[G[drugId].cls]; }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  var SYS = { acid: 'var(--c-sto)', gerd: 'var(--c-eso)', motility: 'var(--c-ner)', emesis: 'var(--c-ner)', constip: 'var(--c-col)', diarrhea: 'var(--c-col)', ibs: 'var(--c-col)',
    he: 'var(--c-liv)', portal: 'var(--c-liv)', ascites: 'var(--c-liv)', pancreas: 'var(--c-pan)', biliary: 'var(--c-gb)', ibd: 'var(--c-imm)',
    hp: 'var(--c-sto)', eoe: 'var(--c-eso)', cdi: 'var(--c-col)', hrs: 'var(--c-liv)', chol: 'var(--c-gb)', liverrx: 'var(--c-liv)' };

  /* shared marker defs, once per page */
  document.body.insertAdjacentHTML('afterbegin', '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
    '<marker id="pa-mk-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#7a857e"/></marker></defs></svg>');

  /* ---------------------------------------------------------------- scene rendering */
  function renderScene(host, scene, opts) {
    opts = opts || {};
    var a = ART[scene]();
    host.innerHTML = '<svg class="pa-svg' + (opts.inflamed ? ' inflamed' : '') + '" data-scene="' + scene + '" viewBox="' + (opts.vb || a.vb) + '" role="group" aria-label="' + esc(a.title) + '">' +
      '<title>' + esc(a.title) + '</title>' + a.svg + '<g class="pa-badges"></g></svg>';
    var svg = host.firstChild;
    svg.__art = a;
    var app = host.closest('.pa-app'); if (app && app.__zoomSync) app.__zoomSync();
    if (!opts.explore) {
      svg.classList.add('pa-noexplore');
      $$('.pa-s', svg).forEach(function (g) { g.removeAttribute('tabindex'); g.removeAttribute('role'); });
    }
    return svg;
  }
  function badges(svg, classIds, onPick) {
    var a = svg.__art, layer = $('.pa-badges', svg), out = '';
    var used = {};
    classIds.forEach(function (cid) {
      var c = C[cid], h = (svg.__hookOverride && svg.__hookOverride[c.hook]) || a.hooks[c.hook];
      if (!h) return;
      var key = h[0] + ',' + h[1], off = used[key] || 0; used[key] = off + 1;
      var bx = h[0], by = h[1] + off * 30, w = Math.max(44, c.short.length * 8 + 22);
      var tx = h[2], ty = h[3];
      /* keep the badge (and its pointer) inside a cropped view so no class drops off the figure */
      var vb = (svg.getAttribute('viewBox') || '').split(/[\s,]+/).map(Number);
      if (vb.length === 4 && vb.every(isFinite)) {
        var cl = function (v, lo, hi) { return Math.min(Math.max(v, lo), hi); };
        bx = cl(bx, vb[0] + w / 2 + 8, vb[0] + vb[2] - w / 2 - 8); by = cl(by, vb[1] + 20, vb[1] + vb[3] - 20);
        tx = cl(tx, vb[0] + 10, vb[0] + vb[2] - 10); ty = cl(ty, vb[1] + 10, vb[1] + vb[3] - 10);
      }
      var ang = Math.atan2(ty - by, tx - bx);
      var bar = 'M' + (tx - 7 * Math.sin(ang)).toFixed(1) + ',' + (ty + 7 * Math.cos(ang)).toFixed(1) + ' L' + (tx + 7 * Math.sin(ang)).toFixed(1) + ',' + (ty - 7 * Math.cos(ang)).toFixed(1);
      out += '<g class="pa-badge" data-cls="' + cid + '" tabindex="0" role="button" aria-label="' + esc(c.name) + '">' +
        '<path class="bl" d="M' + bx + ',' + by + ' L' + tx + ',' + ty + '"/><path class="bt" d="' + bar + '"/>' +
        '<rect class="halo" x="' + (bx - w / 2 - 6) + '" y="' + (by - 17) + '" width="' + (w + 12) + '" height="34" rx="17"/>' +
        '<rect x="' + (bx - w / 2) + '" y="' + (by - 12) + '" width="' + w + '" height="24" rx="12"/>' +
        '<text x="' + bx + '" y="' + (by + 4) + '" text-anchor="middle">' + esc(c.short) + '</text><title>' + esc(c.name) + '</title></g>';
    });
    layer.innerHTML = out;
    $$('.pa-badge', layer).forEach(function (b) {
      function go() { onPick(b.getAttribute('data-cls')); }
      b.addEventListener('click', go);
      b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
  }
  function highlight(svg, cid) {
    var hl = cid ? (C[cid].hl || []) : [];
    svg.classList.toggle('pa-focus', !!(cid && hl.length));
    $$('[data-p]', svg).forEach(function (g) {
      var parts = g.getAttribute('data-p').split(' ');
      g.classList.toggle('on', parts.some(function (x) { return hl.indexOf(x) >= 0; }));
    });
    $$('.pa-badge', svg).forEach(function (b) { var me = b.getAttribute('data-cls') === cid; b.classList.toggle('sel', me); b.classList.toggle('dim', !!cid && !me); });
  }

  /* ---------------------------------------------------------------- shared card builders */
  function chainHTML(c) {
    var L = ['Drug', 'Anatomic location', 'Molecular target', 'Physiologic effect', 'Clinical benefit'];
    return '<div class="pa-chain" role="list">' + c.chain.map(function (x, i) { return '<div role="listitem"><small>' + L[i] + '</small>' + (i === 0 ? '<b>' + esc(x) + '</b>' : esc(x)) + '</div>'; }).join('') + '</div>';
  }
  function list(a) { return '<ul>' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; }
  function drugChips(c, active) {
    return '<div class="pa-chips">' + c.drugs.map(function (d) { return '<button type="button" class="pa-chip drug" data-drug="' + d + '" aria-pressed="' + (d === active) + '">' + esc(G[d].name) + '</button>'; }).join('') + '</div>';
  }
  function classCard(cid, drugId, extra) {
    var c = C[cid], d = drugId && G[drugId];
    var h = '<div class="pa-classhead"><div><div class="pa-region">' + esc(c.short) + ' · drug class</div><h3>' + esc(c.name) + '</h3></div></div>';
    h += drugChips(c, drugId);
    if (d) h += '<p style="margin-top:10px"><b>' + esc(d.name) + '.</b> ' + esc(d.note || 'Shares the class mechanism below.') + (d.route ? ' <span class="pa-region">Route: ' + esc(d.route) + '</span>' : '') + '</p>';
    h += '<h4>Mechanism</h4><p>' + esc(c.mech) + '</p>';
    h += '<h4>Molecular target</h4><p>' + esc(c.target) + '</p>';
    h += '<h4>Physiologic effect</h4><p>' + esc(c.phys) + '</p>';
    h += '<h4>Indications</h4>' + list(c.uses);
    h += '<div class="pa-pearl"><b>High-yield pearl</b>' + esc(c.pearl) + '</div>';
    h += '<div class="pa-pearl board"><b>Board pearl</b>' + esc(c.board) + '</div>';
    h += '<h4>Major adverse effects</h4>' + list(c.ae);
    if (extra) {
      h += '<div class="pa-pearl pit"><b>Clinical pitfall</b>' + esc(c.pitfall) + '</div>';
      h += '<div class="pa-qa"><b>Common test question</b><p>' + esc(c.q.q) + '</p><button type="button" class="pa-btn" data-reveal>Show answer</button><p class="ans" hidden>' + esc(c.q.a) + '</p></div>';
    }
    return h;
  }
  function wireCard(root, onDrug) {
    $$('[data-drug]', root).forEach(function (b) { b.addEventListener('click', function () { onDrug(b.getAttribute('data-drug')); }); });
    $$('[data-reveal]', root).forEach(function (b) { b.addEventListener('click', function () { var a = b.nextElementSibling; a.hidden = !a.hidden; b.textContent = a.hidden ? 'Show answer' : 'Hide answer'; }); });
  }

  /* ================================================================ 1. EXPLORER */
  var EXV = [
    { id: 'trunk', name: 'Abdominal organs' }, { id: 'gland', name: 'Gastric gland' }, { id: 'wall', name: 'Gut wall & ENS' },
    { id: 'emesis', name: 'Brain–gut axis' }, { id: 'ibd', name: 'Mucosal immune system' }
  ];
  var ex = { view: 'trunk', sel: null };
  function explorerInit() {
    var root = $('#pa-explorer-app'); if (!root) return;
    root.innerHTML = '<div class="pa-tabs" role="tablist" aria-label="Explorer views">' + EXV.map(function (v) { return '<button type="button" class="pa-tab" role="tab" data-v="' + v.id + '">' + v.name + '</button>'; }).join('') + '</div>' +
      '<div class="pa-stage"><div class="pa-figure pa-explore"><div class="pa-figcap"><span>Hover, tap or Tab to a structure, then Enter.</span><b id="pa-ex-name"></b></div><div id="pa-ex-fig"></div><div id="pa-ex-anim" class="pa-anim-bar" hidden></div></div>' +
      '<div role="region" aria-label="Structure details" class="pa-panel-html" id="pa-ex-panel" aria-live="polite"></div></div>';
    $$('.pa-tab', root).forEach(function (b) { b.addEventListener('click', function () { explorerView(b.getAttribute('data-v')); }); });
    zoomable(root);
    explorerView('trunk');
    explorerSelect('parietal', true);
  }
  function explorerView(v) {
    ex.view = v;
    $$('#pa-explorer-app .pa-tab').forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-v') === v)); });
    var svg = renderScene($('#pa-ex-fig'), v, { explore: true, inflamed: v === 'ibd' });
    $$('.pa-s', svg).forEach(function (g) {
      var id = g.getAttribute('data-s');
      if (!S[id]) { g.classList.remove('pa-s'); g.removeAttribute('tabindex'); g.removeAttribute('role'); return; }
      g.setAttribute('aria-label', S[id].name);
      g.insertAdjacentHTML('afterbegin', '<title>' + esc(S[id].name) + '</title>');
      g.addEventListener('click', function (e) { e.stopPropagation(); explorerSelect(id); });
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); explorerSelect(id); } });
      g.addEventListener('mouseenter', function () { $('#pa-ex-name').textContent = S[id].name; });
      g.addEventListener('mouseleave', function () { $('#pa-ex-name').textContent = ex.sel ? S[ex.sel].name : ''; });
    });
    markSel();
    if (window.PharmAnim && window.PharmAnim.ambient) window.PharmAnim.ambient(svg, v, $('#pa-ex-anim'));
  }
  function markSel() { $$('#pa-ex-fig .pa-s').forEach(function (g) { g.classList.toggle('sel', g.getAttribute('data-s') === ex.sel); }); }
  function explorerSelect(id, quiet) {
    var st = S[id]; if (!st) return;
    if (!quiet && st.view && st.view !== ex.view && !$('#pa-ex-fig [data-s="' + id + '"]')) explorerView(st.view);
    ex.sel = id; markSel();
    $('#pa-ex-name').textContent = st.name;
    var cls = st.classes.filter(function (c) { return C[c]; });
    var drugs = []; cls.forEach(function (c) { C[c].drugs.forEach(function (d) { if (drugs.indexOf(d) < 0) drugs.push(d); }); });
    var h = '<div class="pa-region">' + esc(st.region) + '</div><h3>' + esc(st.name) + '</h3>';
    h += '<h4>Anatomy</h4><p>' + esc(st.anat) + '</p>';
    h += '<h4>Relevant drugs</h4>' + (drugs.length ? '<div class="pa-chips">' + drugs.map(function (d) { return '<button type="button" class="pa-chip drug" data-go="' + d + '">' + esc(G[d].name) + '</button>'; }).join('') + '</div>' : '<p class="pa-empty">No drug acts here directly.</p>');
    h += '<h4>Molecular targets</h4>' + list(st.targets);
    if (cls.length) {
      h += '<h4>Mechanism</h4><ul>' + cls.map(function (c) { return '<li><b>' + esc(C[c].short) + ':</b> ' + esc(C[c].chain[2]) + '</li>'; }).join('') + '</ul>';
      h += '<h4>Physiology</h4><ul>' + cls.map(function (c) { return '<li><b>' + esc(C[c].short) + ':</b> ' + esc(C[c].chain[3]) + '</li>'; }).join('') + '</ul>';
      h += '<h4>Clinical uses</h4><ul>' + cls.map(function (c) { return '<li><b>' + esc(C[c].short) + ':</b> ' + esc(C[c].chain[4]) + '</li>'; }).join('') + '</ul>';
    }
    h += '<div class="pa-pearl"><b>High-yield pearl</b>' + esc(st.pearl) + '</div><div class="pa-pearl board"><b>Board pearl</b>' + esc(st.board) + '</div>';
    if (cls.length) h += '<h4>Major side effects</h4><ul>' + cls.map(function (c) { return '<li><b>' + esc(C[c].short) + ':</b> ' + esc(C[c].ae.slice(0, 2).join('; ')) + '</li>'; }).join('') + '</ul>';
    var p = $('#pa-ex-panel'); p.innerHTML = h; p.scrollTop = 0;
    $$('[data-go]', p).forEach(function (b) { b.addEventListener('click', function () { openDrug(b.getAttribute('data-go'), true); }); });
  }

  /* ================================================================ 2. MECHANISM ATLAS */
  var at = { mod: null, cls: null, drug: null, svg: null };
  function atlasInit() {
    var root = $('#pa-atlas-app'); if (!root) return;
    root.innerHTML = '<div class="pa-tabs" role="tablist" aria-label="Physiologic systems">' + D.modules.map(function (m) {
      return '<button type="button" class="pa-tab" role="tab" id="pa-mod-' + m.id + '" data-m="' + m.id + '"><span class="dot" style="background:' + SYS[m.id] + '"></span>' + esc(m.title) + '</button>';
    }).join('') + '</div><p id="pa-at-intro" class="pa-intro"></p><div id="pa-at-cls" class="pa-chips" style="margin-bottom:6px"></div><div id="pa-at-chain"></div><div id="pa-at-anim" class="pa-anim-bar" hidden></div>' +
      '<div class="pa-stage"><div class="pa-figure"><div class="pa-figcap"><span id="pa-at-kicker"></span><span>Click a <b style="color:var(--c-med)">blue drug badge</b> to light up its target</span></div><div id="pa-at-fig"></div></div>' +
      '<div role="region" aria-label="Drug class details" class="pa-panel-html" id="pa-at-panel" aria-live="polite"></div></div>';
    $$('.pa-tab', root).forEach(function (b) { b.addEventListener('click', function () { atlasModule(b.getAttribute('data-m')); }); });
    zoomable(root);
    atlasModule('acid');
  }
  function atlasModule(mid, cid, drugId) {
    var m = D.modules.filter(function (x) { return x.id === mid; })[0]; if (!m) return;
    at.mod = mid;
    $$('#pa-atlas-app .pa-tab').forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-m') === mid)); });
    $('#pa-at-intro').textContent = m.intro;
    $('#pa-at-kicker').textContent = m.kicker;
    at.svg = renderScene($('#pa-at-fig'), m.scene, {});
    badges(at.svg, m.classes, function (c) { atlasClass(c); });
    $('#pa-at-cls').innerHTML = m.classes.map(function (c) { return '<button type="button" class="pa-chip" data-c="' + c + '" aria-pressed="false">' + esc(C[c].name) + '</button>'; }).join('');
    $$('#pa-at-cls .pa-chip').forEach(function (b) { b.addEventListener('click', function () { atlasClass(b.getAttribute('data-c')); }); });
    atlasClass(cid || m.classes[0], drugId);
  }
  function atlasClass(cid, drugId) {
    at.cls = cid; at.drug = drugId || null;
    highlight(at.svg, cid);
    if (window.PharmAnim) window.PharmAnim.apply(at.svg, cid, $('#pa-at-anim'));
    $$('#pa-at-cls .pa-chip').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-c') === cid)); });
    var c = C[cid], ch = c.chain.slice(); if (drugId) ch[0] = G[drugId].name;
    $('#pa-at-chain').innerHTML = chainHTML({ chain: ch });
    var p = $('#pa-at-panel'); p.innerHTML = classCard(cid, drugId, true); p.scrollTop = 0;
    wireCard(p, function (d) { atlasClass(cid, d); });
  }

  /* ================================================================ 3. IBD CENTER */
  var IBDV = [
    { id: 'master', name: 'Master pathway map' }, { id: 'mucosal', name: 'Mucosal inflammation' }, { id: 'cytokine', name: 'Cytokine network' },
    { id: 'traffic', name: 'Lymphocyte trafficking' }, { id: 'tnf', name: 'TNF pathway' }, { id: 'jak', name: 'JAK–STAT' },
    { id: 'biologic', name: 'Biologic target map' }, { id: 'small', name: 'Small-molecule target map' }
  ];
  var VIEWCLS = { cytokine: ['il1223', 'il23', 'tnf', 'thio', 'mtx', 'cni'], traffic: ['integrin', 's1p'], tnf: ['tnf', 'steroid', 'budes'], jak: ['jak'], mucosal: ['asa', 'tnf', 'il1223', 'il23', 'steroid'] };
  var IBDCLS = Object.keys(C).filter(function (k) { return C[k].ibd; });
  var ib = { view: 'master', filter: 'all', cls: 'tnf', drug: null, inflamed: true, svg: null };
  var KIND = { biologic: 'Biologic', small: 'Small molecule', conventional: 'Conventional' };
  function ibdInit() {
    var root = $('#pa-ibd-app'); if (!root) return;
    root.innerHTML = '<div class="pa-tabs" role="tablist" aria-label="IBD views">' + IBDV.map(function (v) { return '<button type="button" class="pa-tab" role="tab" data-v="' + v.id + '">' + v.name + '</button>'; }).join('') + '</div>' +
      '<div class="pa-ibd-tools"><div class="pa-seg" role="group" aria-label="Filter drug classes">' +
      ['all', 'biologic', 'small', 'conventional'].map(function (f) { return '<button type="button" data-f="' + f + '">' + (f === 'all' ? 'All therapies' : KIND[f] + 's') + '</button>'; }).join('') +
      '</div><div class="pa-seg" role="group" aria-label="Mucosa state"><button type="button" data-i="0">Healthy mucosa</button><button type="button" data-i="1">Inflamed mucosa</button></div></div>' +
      '<div id="pa-ibd-cls" class="pa-ibd-cls"></div><div id="pa-ibd-chain"></div>' +
      '<div class="pa-stage wide"><div class="pa-figure"><div class="pa-figcap"><span id="pa-ibd-cap">Signature figure: every IBD therapy placed on the inflammatory cascade</span></div><div id="pa-ibd-fig"></div><div id="pa-ibd-anim" class="pa-anim-bar" hidden></div></div>' +
      '<div role="region" aria-label="IBD therapy details" class="pa-panel-html" id="pa-ibd-panel" aria-live="polite"></div></div>';
    $$('#pa-ibd-app .pa-tab').forEach(function (b) { b.addEventListener('click', function () { ibdView(b.getAttribute('data-v')); }); });
    $$('#pa-ibd-app [data-f]').forEach(function (b) { b.addEventListener('click', function () { ib.filter = b.getAttribute('data-f'); ibdDraw(); }); });
    $$('#pa-ibd-app [data-i]').forEach(function (b) { b.addEventListener('click', function () { ib.inflamed = b.getAttribute('data-i') === '1'; ibdDraw(); }); });
    zoomable(root);
    ibdView('master');
  }
  function ibdVisible() {
    var f = ib.view === 'biologic' ? 'biologic' : ib.view === 'small' ? 'small' : ib.filter;
    var list = IBDCLS.filter(function (k) { return f === 'all' || C[k].ibd === f; });
    if (VIEWCLS[ib.view]) list = list.filter(function (k) { return VIEWCLS[ib.view].indexOf(k) >= 0; });
    return list;
  }
  function ibdView(v) { ib.view = v; ibdDraw(); }
  function ibdDraw() {
    $$('#pa-ibd-app .pa-tab').forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-v') === ib.view)); });
    var lockF = ib.view === 'biologic' || ib.view === 'small';
    $$('#pa-ibd-app [data-f]').forEach(function (b) { var f = b.getAttribute('data-f'); b.setAttribute('aria-pressed', String(lockF ? f === (ib.view === 'small' ? 'small' : 'biologic') : f === ib.filter)); b.disabled = lockF; });
    $$('#pa-ibd-app [data-i]').forEach(function (b) { b.setAttribute('aria-pressed', String((b.getAttribute('data-i') === '1') === ib.inflamed)); });
    var a = ART.ibd();
    ib.svg = renderScene($('#pa-ibd-fig'), 'ibd', { vb: a.views[ib.view], inflamed: ib.inflamed });
    if (window.PharmAnim && window.PharmAnim.ambient) window.PharmAnim.ambient(ib.svg, 'ibd', $('#pa-ibd-anim'));
    ib.svg.__hookOverride = (a.viewHooks || {})[ib.view] || null;
    var vis = ibdVisible();
    badges(ib.svg, vis, function (c) { ibdClass(c); });
    $('#pa-ibd-cls').innerHTML = vis.map(function (k) { return '<button type="button" class="pa-chip" data-c="' + k + '" aria-pressed="false"><span class="k">' + KIND[C[k].ibd] + '</span>' + esc(C[k].name) + '</button>'; }).join('');
    $$('#pa-ibd-cls .pa-chip').forEach(function (b) { b.addEventListener('click', function () { ibdClass(b.getAttribute('data-c')); }); });
    var CAP = { master: 'Signature figure: every IBD therapy placed on the inflammatory cascade', mucosal: 'Barrier breach → innate activation → epithelial injury. Toggle healthy vs inflamed.', cytokine: 'Dendritic cells make IL-12 (→ Th1) and IL-23 (→ Th17); both share p40.',
      traffic: 'S1P modulators keep lymphocytes in the node; anti-integrins keep them out of the gut.', tnf: 'TNF → TNFR → NF-κB → adhesion molecules, cytokines, tissue injury', jak: 'Receptor → JAK → STAT → nucleus → inflammatory genes',
      biologic: 'Monoclonal antibodies: TNF, α4β7, p40, p19', small: 'Oral small molecules: JAK inhibitors and S1P modulators' };
    $('#pa-ibd-cap').textContent = CAP[ib.view];
    ibdClass(vis.indexOf(ib.cls) >= 0 ? ib.cls : vis[0], ib.drug);
  }
  function ibdClass(cid, drugId) {
    if (!cid) return;
    ib.cls = cid; ib.drug = drugId || null;
    highlight(ib.svg, cid);
    $$('#pa-ibd-cls .pa-chip').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-c') === cid)); });
    var ch = C[cid].chain.slice(); if (drugId) ch[0] = G[drugId].name;
    $('#pa-ibd-chain').innerHTML = chainHTML({ chain: ch });
    var p = $('#pa-ibd-panel'); p.innerHTML = classCard(cid, drugId, true); p.scrollTop = 0;
    wireCard(p, function (d) { ibdClass(cid, d); });
  }

  /* ================================================================ 4. COMPARISON DASHBOARD */
  var CMPF = [['target', 'Target'], ['pathway', 'Pathway'], ['molecule', 'Molecule type'], ['route', 'Route'], ['admin', 'Administration'], ['cd', 'Crohn disease'], ['uc', 'Ulcerative colitis'], ['onset', 'Onset'], ['monitor', 'Monitoring'], ['ae', 'Major adverse effects']];
  var cmpSel = ['tnf', 'integrin', 'il23', 'jak'];
  function compareInit() {
    var root = $('#pa-compare-app'); if (!root) return;
    var saved = store('pa-cmp'); if (saved) { try { var a = JSON.parse(saved).filter(function (k) { return C[k] && C[k].cmp; }); if (a.length) cmpSel = a; } catch (e) { } }
    root.innerHTML = '<div class="pa-cmp-pick" role="group" aria-label="Choose up to five therapies">' + IBDCLS.map(function (k) { return '<button type="button" class="pa-chip" data-k="' + k + '">' + esc(C[k].name) + '</button>'; }).join('') + '</div><div class="pa-cmp" id="pa-cmp"></div>';
    $$('.pa-chip', root).forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-k'), i = cmpSel.indexOf(k);
        if (i >= 0) { if (cmpSel.length > 1) cmpSel.splice(i, 1); } else { cmpSel.push(k); if (cmpSel.length > 5) cmpSel.shift(); }
        store('pa-cmp', JSON.stringify(cmpSel)); compareDraw();
      });
    });
    compareDraw();
  }
  function compareDraw() {
    $$('#pa-compare-app .pa-chip').forEach(function (b) { b.setAttribute('aria-pressed', String(cmpSel.indexOf(b.getAttribute('data-k')) >= 0)); });
    var n = cmpSel.length, h = '<div class="pa-cmp-grid" style="grid-template-columns:150px repeat(' + n + ',minmax(160px,1fr))"><div class="h f">Field</div>';
    cmpSel.forEach(function (k) { h += '<div class="h">' + esc(C[k].name) + '<div class="pa-region" style="margin-top:2px">' + esc(C[k].drugs.map(function (d) { return G[d].name; }).join(', ')) + '</div></div>'; });
    CMPF.forEach(function (f) {
      h += '<div class="f">' + f[1] + '</div>';
      cmpSel.forEach(function (k) {
        var v = C[k].cmp[f[0]], cls = '';
        if (f[0] === 'cd' || f[0] === 'uc') cls = /^(Not|None)/.test(v) ? 'no' : 'yes';
        h += '<div class="' + cls + '">' + esc(v) + '</div>';
      });
    });
    $('#pa-cmp').innerHTML = h + '</div>';
  }

  /* ================================================================ 5. liver maps: chips */
  function liverInit() {
    $$('#pa-liver [data-go]').forEach(function (b) { b.addEventListener('click', function () { openDrug(b.getAttribute('data-go'), true); }); });
  }

  /* ================================================================ 5b. OTHER GI DRUGS (classes without artwork) */
  var MORE = [
    { id: 'iron', name: 'Iron replacement', cls: ['ironpo', 'ironiv'] },
    { id: 'endo', name: 'Endoscopy: prep &amp; sedation', cls: ['prep', 'benzo', 'sedopi', 'propofol', 'reversal', 'glucagon'] },
    { id: 'wilson', name: 'Wilson disease', cls: ['chelator', 'zinc'] },
    { id: 'hdv', name: 'Hepatitis D', cls: ['ntcp'] },
    { id: 'inf', name: 'Infectious esophagitis', cls: ['azole', 'herpav'] },
    { id: 'tx', name: 'Transplant immunosuppression', cls: ['cni', 'mpa', 'mtor'] },
    { id: 'bleed', name: 'Bleeding', cls: ['antifib'] }
  ].map(function (g) { g.cls = g.cls.filter(function (c) { return C[c]; }); return g; }).filter(function (g) { return g.cls.length; });
  function moreGroupOf(cid) { return MORE.filter(function (g) { return g.cls.indexOf(cid) >= 0; })[0]; }
  function moreInit() {
    var root = $('#pa-more-app'); if (!root) return;
    root.innerHTML = '<div class="pa-tabs" role="tablist" aria-label="Drug groups">' + MORE.map(function (g) {
      return '<button type="button" class="pa-tab" role="tab" data-g="' + g.id + '">' + g.name + '</button>'; }).join('') + '</div>' +
      '<div class="pa-chips pa-more-cls" id="pa-more-cls"></div><div class="pa-panel-html pa-more-panel" id="pa-more-card" aria-live="polite"></div>';
    $$('.pa-tab', root).forEach(function (b) { b.addEventListener('click', function () { moreShow(b.getAttribute('data-g')); }); });
    moreShow(MORE[0].id);
  }
  function moreShow(gid, cid, d) {
    var g = MORE.filter(function (x) { return x.id === gid; })[0]; if (!g) return;
    cid = cid && g.cls.indexOf(cid) >= 0 ? cid : g.cls[0];
    $$('#pa-more-app .pa-tab').forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-g') === gid)); });
    var bar = $('#pa-more-cls');
    bar.innerHTML = g.cls.length > 1 ? g.cls.map(function (c) { return '<button type="button" class="pa-chip" data-c="' + c + '" aria-pressed="' + (c === cid) + '">' + esc(C[c].name) + '</button>'; }).join('') : '';
    $$('[data-c]', bar).forEach(function (b) { b.addEventListener('click', function () { moreShow(gid, b.getAttribute('data-c')); }); });
    var card = $('#pa-more-card');
    card.innerHTML = classCard(cid, d || null, true) + '<h4>How it works, step by step</h4>' + chainHTML(C[cid]);
    wireCard(card, function (dd) { moreShow(gid, cid, dd); });
  }
  /* ================================================================ 6. STUDY MODE */
  var st = { drug: null, known: 0, review: 0 };
  var ALLD = Object.keys(G);
  function studyInit() {
    var root = $('#pa-study-app'); if (!root) return;
    var opts = '<option value="">Choose a medication…</option>';
    var seen = {};
    Object.keys(C).forEach(function (cid) {
      if (seen[cid]) return; seen[cid] = 1;
      opts += '<optgroup label="' + esc(C[cid].name) + '">' + C[cid].drugs.map(function (d) { return '<option value="' + d + '">' + esc(G[d].name) + '</option>'; }).join('') + '</optgroup>';
    });
    root.innerHTML = '<div class="pa-study-top"><label class="sr-only" for="pa-study-sel">Medication</label><select id="pa-study-sel">' + opts + '</select>' +
      '<button type="button" class="pa-btn primary" id="pa-study-rand">Random drug</button><button type="button" class="pa-btn" id="pa-study-ibd">Random IBD drug</button>' +
      '<button type="button" class="pa-btn" id="pa-study-all">Reveal all</button><span class="pa-score" id="pa-score"></span></div><div id="pa-study-body"></div>';
    $('#pa-study-sel').addEventListener('change', function () { if (this.value) studyDrug(this.value); });
    $('#pa-study-rand').addEventListener('click', function () { studyDrug(ALLD[Math.floor(Math.random() * ALLD.length)]); });
    $('#pa-study-ibd').addEventListener('click', function () { var a = ALLD.filter(function (d) { return clsOf(d).ibd; }); studyDrug(a[Math.floor(Math.random() * a.length)]); });
    $('#pa-study-all').addEventListener('click', function () { $$('#pa-study-body .ans').forEach(function (a) { a.hidden = false; }); $$('#pa-study-body [data-r]').forEach(function (b) { b.textContent = 'Hide'; }); });
    studyDrug('pantoprazole');
  }
  function studyDrug(d) {
    st.drug = d; $('#pa-study-sel').value = d;
    var c = clsOf(d), g = G[d];
    var Q = [['1', 'Where does it act?', c.chain[1]], ['2', 'What does it target?', c.target], ['3', 'What physiologic effect does it produce?', c.chain[3]], ['4', 'What diseases does it treat?', c.uses.join(' · ')]];
    var h = '<p class="pa-region">' + esc(c.name) + '</p><h3 class="pa-study-drug">' + esc(g.name) + '</h3><div class="pa-study" style="margin-top:10px">';
    Q.forEach(function (q) { h += '<div class="pa-card-q"><div style="display:flex;gap:10px;align-items:center"><span class="ico">' + q[0] + '</span><h4>' + q[1] + '</h4></div><button type="button" class="pa-btn" data-r>Reveal</button><p class="ans" hidden>' + esc(q[2]) + '</p></div>'; });
    h += '</div><div class="pa-qa" style="margin-top:12px"><b>Board-style question</b><p>' + esc(c.q.q) + '</p><button type="button" class="pa-btn" data-r>Reveal</button><p class="ans" hidden>' + esc(c.q.a) + '</p></div>';
    h += '<div class="pa-pearl"><b>Pearl to remember</b>' + esc(c.pearl) + '</div>';
    h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button type="button" class="pa-btn" id="pa-knew">✓ I knew it</button><button type="button" class="pa-btn" id="pa-rev">↺ Needs review</button><button type="button" class="pa-btn" id="pa-show">See it on the atlas</button></div>';
    var b = $('#pa-study-body'); b.innerHTML = h;
    $$('[data-r]', b).forEach(function (x) { x.addEventListener('click', function () { var a = x.nextElementSibling; a.hidden = !a.hidden; x.textContent = a.hidden ? 'Reveal' : 'Hide'; }); });
    function next(k) { st[k]++; score(); studyDrug(ALLD[Math.floor(Math.random() * ALLD.length)]); }
    $('#pa-knew').addEventListener('click', function () { next('known'); });
    $('#pa-rev').addEventListener('click', function () { next('review'); });
    $('#pa-show').addEventListener('click', function () { openDrug(d, true); });
    score();
  }
  function score() { $('#pa-score').textContent = (st.known + st.review) ? ('Session: ' + st.known + ' known · ' + st.review + ' to review') : ''; }

  /* ================================================================ drug finder + routing */
  function moduleFor(cid) {
    var m = D.modules.filter(function (x) { return x.classes.indexOf(cid) >= 0; })[0];
    return m ? m.id : null;
  }
  function openDrug(d, scroll) {
    var c = clsOf(d), cid = G[d].cls;
    if (c.ibd) {
      if (ibdVisible().indexOf(cid) < 0) { ib.view = 'master'; ib.filter = 'all'; ibdDraw(); }
      ibdClass(cid, d);
      if (scroll) $('#pa-ibd').scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      var m = moduleFor(cid);
      if (!m) {
        if (cid === 'sbpabx') { var chip = $('#pa-liver [data-go="' + d + '"]'); if (scroll) { (chip || $('#pa-liver')).scrollIntoView({ behavior: 'smooth', block: chip ? 'center' : 'start' }); if (chip) chip.focus({ preventScroll: true }); } return; }
        var mg = moreGroupOf(cid);
        if (mg && $('#pa-more-app')) { moreShow(mg.id, cid, d); if (scroll) $('#pa-more').scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
        studyDrug(d); if (scroll) $('#pa-study').scrollIntoView({ behavior: 'smooth', block: 'start' }); return; /* e.g. tranexamic acid: no artwork */
      }
      atlasModule(m, cid, d);
      if (scroll) $('#pa-atlas').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
  function finderInit() {
    var inp = $('#pa-find-q'), box = $('#pa-find-res'); if (!inp) return;
    var sel = -1, items = [];
    var idx = ALLD.map(function (d) { var c = clsOf(d); return { d: d, s: (G[d].name + ' ' + c.name + ' ' + c.short + ' ' + c.target).toLowerCase() }; });
    function draw() {
      var q = inp.value.trim().toLowerCase();
      if (!q) { box.hidden = true; inp.setAttribute('aria-expanded', 'false'); return; }
      items = idx.filter(function (x) { return x.s.indexOf(q) >= 0; }).sort(function (a, b) { return (G[a.d].name.toLowerCase().indexOf(q) === 0 ? 0 : 1) - (G[b.d].name.toLowerCase().indexOf(q) === 0 ? 0 : 1); }).slice(0, 10);
      sel = items.length ? 0 : -1;
      box.innerHTML = items.length ? items.map(function (x, i) { return '<button type="button" role="option" id="pa-fo-' + i + '" aria-selected="' + (i === sel) + '" data-d="' + x.d + '"><span>' + esc(G[x.d].name) + '</span><small>' + esc(clsOf(x.d).name) + '</small></button>'; }).join('') : '<div style="padding:10px 12px" class="pa-empty">No match</div>';
      box.hidden = false; inp.setAttribute('aria-expanded', 'true');
      $$('button', box).forEach(function (b) { b.addEventListener('click', function () { pick(b.getAttribute('data-d')); }); });
    }
    function pick(d) { box.hidden = true; inp.value = G[d].name; inp.setAttribute('aria-expanded', 'false'); openDrug(d, true); }
    inp.addEventListener('input', draw);
    inp.addEventListener('keydown', function (e) {
      if (box.hidden || !items.length) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length; $$('button', box).forEach(function (b, i) { b.setAttribute('aria-selected', String(i === sel)); }); inp.setAttribute('aria-activedescendant', 'pa-fo-' + sel); }
      else if (e.key === 'Enter') { e.preventDefault(); pick(items[Math.max(sel, 0)].d); }
      else if (e.key === 'Escape') { box.hidden = true; }
    });
    document.addEventListener('click', function (e) { if (!box.contains(e.target) && e.target !== inp) box.hidden = true; });
  }

  /* site-search hook: ids are pa-drug-<id>, pa-mod-<id>, pa-s-<id> */
  function reveal(id) {
    if (!id || id.indexOf('pa-') !== 0) return false;
    var m;
    if ((m = /^pa-drug-(.+)$/.exec(id)) && G[m[1]]) { openDrug(m[1], true); return true; }
    if ((m = /^pa-mod-(.+)$/.exec(id))) { atlasModule(m[1]); $('#pa-atlas').scrollIntoView({ block: 'start' }); return true; }
    if ((m = /^pa-s-(.+)$/.exec(id)) && S[m[1]]) { explorerSelect(m[1]); $('#pa-explorer').scrollIntoView({ block: 'start' }); return true; }
    return false;
  }


  /* ================================================================ ZOOM + FULL SCREEN
     Every figure (explorer, mechanism atlas, IBD map) gets a toolbar: zoom out, level, zoom in,
     fit, full screen. Zoom works by rewriting the SVG viewBox, so text stays crisp at any level.
       mouse   Ctrl/⌘ + wheel (any time) or plain wheel (in full screen); drag to pan when zoomed
       touch   pinch to zoom, one-finger drag to pan when zoomed
       keys    + / − / 0 with focus in the figure; Esc leaves full screen
     Full screen shows the whole section (tabs, chips, figure, details panel). It uses the browser's
     Fullscreen API when allowed and always falls back to a fixed overlay (iframes, iPhone). */
  var MAXZ = 8;
  function zoomable(app) {
    var fig = $('.pa-figure', app), host = $('[id$="-fig"]', fig), cap = $('.pa-figcap', fig);
    var z = { svg: null, base: null, vb: null };
    var bar = el('div', { 'class': 'pa-zbar', role: 'toolbar', 'aria-label': 'Figure zoom' },
      '<button type="button" data-z="out" aria-label="Zoom out" title="Zoom out (−)">−</button>' +
      '<span class="pa-zlvl" aria-live="polite">100%</span>' +
      '<button type="button" data-z="in" aria-label="Zoom in" title="Zoom in (+)">+</button>' +
      '<button type="button" data-z="fit" aria-label="Fit figure" title="Fit (0)">Fit</button>' +
      '<button type="button" data-z="fs" class="pa-fsbtn" aria-pressed="false" title="Full screen">' +
      '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M1 5V1h4M11 1h4v4M15 11v4h-4M5 15H1v-4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg><span>Full screen</span></button>');
    cap.appendChild(bar);
    host.setAttribute('tabindex', '0');
    host.setAttribute('aria-label', 'Figure. Plus and minus keys zoom, zero fits.');
    function sync() {   /* adopt a freshly rendered svg */
      var svg = $('svg.pa-svg', host);
      if (svg && svg !== z.svg) {
        z.svg = svg; z.base = svg.getAttribute('viewBox').split(/[\s,]+/).map(Number); z.vb = z.base.slice();
        svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
        apply();
      }
      return z.svg;
    }
    function level() { return z.base[2] / z.vb[2]; }
    function apply() {
      var b = z.base, v = z.vb;
      v[2] = Math.min(b[2], Math.max(b[2] / MAXZ, v[2])); v[3] = v[2] * b[3] / b[2];
      v[0] = Math.min(b[0] + b[2] - v[2], Math.max(b[0], v[0]));
      v[1] = Math.min(b[1] + b[3] - v[3], Math.max(b[1], v[1]));
      z.svg.setAttribute('viewBox', v.map(function (n) { return +n.toFixed(2); }).join(' '));
      var L = level();
      $('.pa-zlvl', bar).textContent = Math.round(L * 100) + '%';
      $('[data-z="out"]', bar).disabled = L <= 1.001; $('[data-z="fit"]', bar).disabled = L <= 1.001;
      $('[data-z="in"]', bar).disabled = L >= MAXZ - 0.001;
      fig.classList.toggle('pa-zoomed', L > 1.001);
    }
    function toSvg(cx, cy) {   /* client px -> svg user units */
      var m = z.svg.getScreenCTM(); if (!m) return null;
      var pt = z.svg.createSVGPoint(); pt.x = cx; pt.y = cy; return pt.matrixTransform(m.inverse());
    }
    function zoomBy(f, cx, cy) {
      if (!sync()) return;
      var P = (cx == null) ? { x: z.vb[0] + z.vb[2] / 2, y: z.vb[1] + z.vb[3] / 2 } : toSvg(cx, cy);
      if (!P) return;
      var nw = Math.min(z.base[2], Math.max(z.base[2] / MAXZ, z.vb[2] / f)), k = nw / z.vb[2];
      z.vb = [P.x - (P.x - z.vb[0]) * k, P.y - (P.y - z.vb[1]) * k, nw, z.vb[3] * k];
      apply();
    }
    function fit() { if (sync()) { z.vb = z.base.slice(); apply(); } }
    function panPx(dx, dy) { var m = z.svg.getScreenCTM(); if (!m) return; z.vb[0] -= dx / m.a; z.vb[1] -= dy / m.d; apply(); }

    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var a = b.getAttribute('data-z');
      if (a === 'in') zoomBy(1.5); else if (a === 'out') zoomBy(1 / 1.5); else if (a === 'fit') fit(); else if (a === 'fs') toggleFs();
    });
    host.addEventListener('wheel', function (e) {
      if (!(e.ctrlKey || e.metaKey || app.classList.contains('pa-fs'))) return;
      e.preventDefault();
      zoomBy(Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0022)), e.clientX, e.clientY);
    }, { passive: false });
    fig.addEventListener('keydown', function (e) {
      if (e.target.closest && e.target.closest('input,select,textarea')) return;
      if (e.key === '+' || e.key === '=') { e.preventDefault(); zoomBy(1.5); }
      else if (e.key === '-' || e.key === '_') { e.preventDefault(); zoomBy(1 / 1.5); }
      else if (e.key === '0') { e.preventDefault(); fit(); }
      else if (e.target === host && level() > 1.001 && /^Arrow/.test(e.key)) {
        e.preventDefault(); var d = 40; panPx(e.key === 'ArrowLeft' ? d : e.key === 'ArrowRight' ? -d : 0, e.key === 'ArrowUp' ? d : e.key === 'ArrowDown' ? -d : 0);
      }
    });

    /* pointer pan + pinch; a drag never turns into a click on a structure or badge */
    var pts = {}, drag = null, pinch = null, swallow = false;
    host.addEventListener('pointerdown', function (e) {
      if (!sync() || (e.pointerType === 'mouse' && e.button !== 0)) return;
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(pts);
      if (ids.length === 2) {
        var a = pts[ids[0]], b = pts[ids[1]];
        pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1 }; drag = null; swallow = true;
        ids.forEach(function (id) { try { host.setPointerCapture(+id); } catch (_) { } });
      } else if (ids.length === 1) drag = { x: e.clientX, y: e.clientY, id: e.pointerId, moved: false };
    });
    host.addEventListener('pointermove', function (e) {
      if (!pts[e.pointerId]) return;
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(pts);
      if (pinch && ids.length >= 2) {
        var a = pts[ids[0]], b = pts[ids[1]], d = Math.hypot(a.x - b.x, a.y - b.y) || 1;
        zoomBy(d / pinch.d, (a.x + b.x) / 2, (a.y + b.y) / 2); pinch.d = d; e.preventDefault(); return;
      }
      if (!drag || drag.id !== e.pointerId || level() <= 1.001) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.moved && Math.hypot(dx, dy) < 5) return;
      if (!drag.moved) { drag.moved = true; swallow = true; fig.classList.add('pa-panning'); try { host.setPointerCapture(e.pointerId); } catch (_) { } }
      panPx(dx, dy); drag.x = e.clientX; drag.y = e.clientY; e.preventDefault();
    });
    var lastTap = null, tapZoomAt = 0;
    function up(e) {
      if (e.type === 'pointerup' && e.pointerType === 'touch' && !pinch && !(drag && drag.moved) && Object.keys(pts).length === 1) {
        var now = Date.now();
        if (lastTap && now - lastTap.t < 320 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 30) { zoomBy(2, e.clientX, e.clientY); tapZoomAt = now; lastTap = null; }
        else lastTap = { t: now, x: e.clientX, y: e.clientY };
      }
      delete pts[e.pointerId];
      if (Object.keys(pts).length < 2) pinch = null;
      if (drag && drag.id === e.pointerId) drag = null;
      fig.classList.remove('pa-panning');
      if (swallow && !Object.keys(pts).length) setTimeout(function () { swallow = false; }, 0);
    }
    host.addEventListener('pointerup', up); host.addEventListener('pointercancel', up);
    host.addEventListener('click', function (e) { if (swallow) { e.stopPropagation(); e.preventDefault(); swallow = false; } }, true);
    host.addEventListener('dblclick', function (e) { if (Date.now() - tapZoomAt < 500) { e.preventDefault(); return; } if (sync()) { e.preventDefault(); zoomBy(e.shiftKey ? 1 / 2 : 2, e.clientX, e.clientY); } });

    /* full screen */
    var native = false;
    function setFs(on) {
      app.classList.toggle('pa-fs', on);
      document.documentElement.classList.toggle('pa-fs-lock', on);
      var b = $('.pa-fsbtn', bar); b.setAttribute('aria-pressed', String(on));
      $('span', b).textContent = on ? 'Exit full screen' : 'Full screen';
      b.title = on ? 'Exit full screen (Esc)' : 'Full screen';
      if (on) { app.setAttribute('role', 'dialog'); app.setAttribute('aria-modal', 'true'); app.setAttribute('aria-label', (app.closest('section').querySelector('h2') || {}).textContent || 'Figure'); }
      else { app.removeAttribute('role'); app.removeAttribute('aria-modal'); app.removeAttribute('aria-label'); }
      requestAnimationFrame(function () { if (z.svg) apply(); });
    }
    function toggleFs() {
      var on = !app.classList.contains('pa-fs');
      if (on) {
        $$('.pa-app.pa-fs').forEach(function (o) { if (o !== app && o.__exitFs) o.__exitFs(); });
        setFs(true); host.focus({ preventScroll: true });
        if (app.requestFullscreen && !document.fullscreenElement) {
          try { var pr = app.requestFullscreen({ navigationUI: 'hide' }); native = true; if (pr && pr.catch) pr.catch(function () { native = false; }); } catch (_) { native = false; }
        }
      } else exitFs();
    }
    function exitFs() {
      setFs(false);
      if (native && document.fullscreenElement === app && document.exitFullscreen) { try { var pr = document.exitFullscreen(); if (pr && pr.catch) pr.catch(function () { }); } catch (_) { } }
      native = false;
      app.scrollIntoView({ block: 'start' });
    }
    app.__exitFs = exitFs;
    document.addEventListener('fullscreenchange', function () {
      if (native && document.fullscreenElement !== app && app.classList.contains('pa-fs')) { native = false; exitFs(); }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && app.classList.contains('pa-fs')) { e.preventDefault(); exitFs(); } });
    app.classList.add('pa-app');
    app.__zoomSync = sync;
    return { sync: sync, fit: fit };
  }

  explorerInit(); atlasInit(); ibdInit(); compareInit(); liverInit(); moreInit(); studyInit(); finderInit();
  window.PharmAtlas = { reveal: reveal, openDrug: openDrug, explorerSelect: explorerSelect, atlasModule: atlasModule, ibdView: ibdView };
  if (/^#pa-(drug|mod|s)-/.test(location.hash)) setTimeout(function () { reveal(location.hash.slice(1)); }, 50);
})();
