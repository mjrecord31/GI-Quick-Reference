/*
 * DiagramViewer: open a diagram in the page, choose which labels to keep, print it
 * ===============================================================================
 * Plugs into PatientLibrary through its action registry (no gallery changes):
 * every item with an `svg` gets a "Choose labels" button, and its thumbnail
 * opens the same viewer (PatientLibrary.create({ thumbAction: 'labels' })).
 *
 * How it works
 *   - The item's SVG (assets/patient-diagrams/svg/<id>.svg) is loaded inline.
 *     Each label in it is a <g class="pd-label" data-label="...">, written by
 *     tools/patient-diagrams/diagrams.py, so labels can be shown or hidden.
 *   - A checkbox list mirrors those groups; "All" / "None" shortcuts.
 *   - Print crops the drawing to what is still visible, so it fills a
 *     landscape Letter page, and prints only that (no notes or name lines).
 *   - The chosen labels are remembered per diagram in localStorage.
 *
 * This is also the base the planned Draw Online canvas can extend: the same
 * dialog, inline SVG and print pipeline, with a drawing layer on top.
 */
(function (global) {
  'use strict';
  if (!global.PatientLibrary) return;

  const KEY = id => 'gi-pl:viewer:' + id;
  const load = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage blocked */ } };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const svgCache = new Map();

  let dlg, figEl, listEl, titleEl, countEl, current = null, opener = null;

  function build() {
    dlg = document.createElement('dialog');
    dlg.className = 'pdv';
    dlg.setAttribute('aria-labelledby', 'pdv-title');
    dlg.innerHTML =
      '<div class="pdv-head"><h2 id="pdv-title"></h2>' +
        '<button type="button" class="pdv-close" data-v="close" aria-label="Close viewer">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
      '<div class="pdv-main">' +
        '<div class="pdv-fig" aria-live="polite"></div>' +
        '<div class="pdv-side">' +
          '<fieldset class="pdv-labels"><legend>Labels to keep <span class="pdv-count"></span></legend>' +
            '<div class="pdv-quick"><button type="button" class="pl-btn" data-v="all">All</button>' +
            '<button type="button" class="pl-btn" data-v="none">None</button></div>' +
            '<div class="pdv-list"></div></fieldset>' +
          '<button type="button" class="pl-btn pl-btn-primary pdv-print" data-v="print">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 9V4h10v5M7 17H5a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-2M7 14h10v6H7z"/></svg>' +
            '<span>Print this version</span></button>' +
          '<p class="pdv-tip">Prints the drawing full-page (landscape) with only the labels you kept. To save a PDF, choose “Save as PDF” in the print dialog.</p>' +
        '</div>' +
      '</div>';
    document.body.appendChild(dlg);
    figEl = dlg.querySelector('.pdv-fig');
    listEl = dlg.querySelector('.pdv-list');
    titleEl = dlg.querySelector('#pdv-title');
    countEl = dlg.querySelector('.pdv-count');

    dlg.addEventListener('click', e => {
      if (e.target === dlg) { dlg.close(); return; }                       // click on the backdrop
      const b = e.target.closest('[data-v]');
      if (!b) return;
      const v = b.dataset.v;
      if (v === 'close') dlg.close();
      if (v === 'all' || v === 'none') {
        listEl.querySelectorAll('input').forEach(cb => { cb.checked = v === 'all'; });
        apply();
      }
      if (v === 'print') printCurrent();
    });
    listEl.addEventListener('change', apply);
    dlg.addEventListener('close', () => { if (opener && opener.isConnected) opener.focus(); });
  }

  /** Show/hide label groups to match the checkboxes, refit, and remember. */
  function apply() {
    if (!current) return;
    const svg = figEl.querySelector('svg');
    const hidden = [];
    listEl.querySelectorAll('input').forEach(cb => {
      const g = current.groups[+cb.value];
      g.style.display = cb.checked ? '' : 'none';
      if (!cb.checked) hidden.push(g.dataset.label);
    });
    fit(svg);
    const n = current.groups.length;
    countEl.textContent = '(' + (n - hidden.length) + ' of ' + n + ')';
    save(KEY(current.item.id), hidden);
  }

  /** Crop the viewBox to the visible drawing so it fills the space (and the page). */
  function contentBox(svg, skip) {
    // Union of every visible shape's box in the SVG's own units, INCLUDING half the
    // stroke width (getBBox() alone ignores strokes, which clipped thick tubes).
    const inv = svg.getScreenCTM().inverse();
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    svg.querySelectorAll('path,line,circle,ellipse,rect,polygon,polyline,text').forEach(el => {
      if (el === skip || !el.getClientRects().length) return;          // hidden (display:none) or the page background
      const b = el.getBBox();
      if (!b.width && !b.height) return;
      const cs = getComputedStyle(el);
      const h = cs.stroke && cs.stroke !== 'none' ? (parseFloat(cs.strokeWidth) || 0) / 2 : 0;
      const m = inv.multiply(el.getScreenCTM());
      [[b.x - h, b.y - h], [b.x + b.width + h, b.y - h], [b.x - h, b.y + b.height + h], [b.x + b.width + h, b.y + b.height + h]].forEach(([x, y]) => {
        const X = m.a * x + m.c * y + m.e, Y = m.b * x + m.d * y + m.f;
        x0 = Math.min(x0, X); y0 = Math.min(y0, Y); x1 = Math.max(x1, X); y1 = Math.max(y1, Y);
      });
    });
    return { x: x0, y: y0, width: x1 - x0, height: y1 - y0 };
  }

  function fit(svg) {
    const bg = svg.querySelector(':scope > rect');
    const b = contentBox(svg, bg);
    if (!isFinite(b.width) || !b.width) return;
    const pad = 10, vb = [b.x - pad, b.y - pad, b.width + 2 * pad, b.height + 2 * pad];
    svg.setAttribute('viewBox', vb.join(' '));
    if (bg) { bg.setAttribute('x', vb[0]); bg.setAttribute('y', vb[1]); bg.setAttribute('width', vb[2]); bg.setAttribute('height', vb[3]); }
  }

  async function open(item, ctx) {
    if (!dlg) build();
    opener = ctx && ctx.button;
    const title = item.baseTitle || item.title;
    titleEl.textContent = title;
    figEl.innerHTML = '<p class="pdv-loading">Loading…</p>';
    listEl.innerHTML = '';
    current = null;
    if (!dlg.open) dlg.showModal();
    let text = svgCache.get(item.svg);
    try {
      if (!text) {
        const r = await fetch(item.svg);
        if (!r.ok) throw new Error(r.status);
        text = await r.text();
        svgCache.set(item.svg, text);
      }
    } catch (e) {
      figEl.innerHTML = '<p class="pdv-loading">Could not load this diagram. Use Open PDF instead.</p>';
      return;
    }
    const doc = new DOMParser().parseFromString(text, 'image/svg+xml');
    const svg = document.importNode(doc.documentElement, true);
    svg.removeAttribute('width'); svg.removeAttribute('height');
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    figEl.innerHTML = '';
    figEl.appendChild(svg);
    const groups = Array.from(svg.querySelectorAll('g.pd-label'));
    current = { item: Object.assign({}, item, { title }), groups };
    const hidden = new Set(load(KEY(item.id), []));
    listEl.innerHTML = groups.length ? groups.map((g, i) =>
      '<label class="pdv-item"><input type="checkbox" value="' + i + '"' + (hidden.has(g.dataset.label) ? '' : ' checked') + '>' +
      '<span>' + esc(g.dataset.label) + '</span></label>').join('')
      : '<p class="pdv-tip">This diagram has no labels to change.</p>';
    apply();
    const first = dlg.querySelector('.pdv-item input') || dlg.querySelector('[data-v="close"]');
    if (first) first.focus();
  }

  /** Print only the current drawing: a print-only container plus @media print rules in the CSS. */
  function printCurrent() {
    if (!current) return;
    let box = document.getElementById('pdv-printbox');
    if (!box) { box = document.createElement('div'); box.id = 'pdv-printbox'; document.body.appendChild(box); }
    const svg = figEl.querySelector('svg').cloneNode(true);
    box.innerHTML = '<div class="pdv-p-top"><b>' + esc(current.item.title) + '</b><span>' + esc(current.item.category || '') +
      ' · GI Quick Reference · simplified illustration, not to scale</span></div><div class="pdv-p-fig"></div>';
    box.querySelector('.pdv-p-fig').appendChild(svg);
    document.documentElement.classList.add('pdv-printing');
    const done = () => { document.documentElement.classList.remove('pdv-printing'); global.removeEventListener('afterprint', done); };
    global.addEventListener('afterprint', done);
    setTimeout(() => {
      try { global.print(); } catch (e) { done(); alert('Printing is blocked here. Open the page in its own tab to print.'); }
      setTimeout(done, 1500);   // some browsers never fire afterprint
    }, 60);
  }

  global.PatientLibrary.registerAction({
    id: 'labels',
    label: 'Choose labels',
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10M4 12h7M4 17h10M17 9l2 2 3-4M17 17l2 2 3-4"/></svg>',
    isAvailable: item => !!item.svg,
    run: (item, ctx) => open(item, ctx)
  });
  global.DiagramViewer = { open };
})(window);
