/*
 * PatientLibrary: reusable patient-education gallery module
 * ==========================================================
 * Renders a searchable, filterable card gallery of printable PDFs with
 * favorites, "recently used", and Open / Download / Print actions.
 *
 * It knows nothing about GI diagrams specifically. Patient Education Diagrams
 * is the first collection; procedure handouts, diet handouts, bowel prep, IBD
 * and liver education, or endoscopy resources can each be another collection
 * on their own page (or another section of the same page):
 *
 *   PatientLibrary.create({
 *     root: document.getElementById('my-library'),   // empty container
 *     items: procedureHandouts,                        // same shape as patientDiagrams
 *     categories: ['Endoscopy', 'Colonoscopy', ...],   // filter buttons, in order
 *     namespace: 'handouts',                           // keeps favorites/recents separate
 *     labels: { item: 'handout', items: 'handouts' },
 *     thumbAction: 'labels'                            // optional: thumbnail click runs this action
 *   });
 *
 * ITEM SHAPE (see assets/patient-diagrams/metadata/patient-diagrams-data.js)
 *   { id, title, category, description, thumbnail, pdf, pdfBlank?, thumbnailBlank?, svg?, tags?, status? }
 *   With pdfBlank, the card gets a "Labels" on/off switch (and the page a switch for all
 *   cards); Open / Download / Print then act on whichever version is showing.
 *
 * EXTENDING: card actions are a registry. Every card gets the built-in
 * actions (open, download, print) plus any registered with
 * PatientLibrary.registerAction(). The planned "Draw Online" annotation canvas
 * plugs in here without touching the gallery code:
 *
 *   PatientLibrary.registerAction({
 *     id: 'draw',
 *     label: 'Draw online',
 *     icon: '<svg ...>',                       // optional inline SVG
 *     isAvailable: item => !!item.svg,         // only diagrams with a line drawing
 *     run: (item, ctx) => DrawOnline.open({    // ctx = { instance, button, card }
 *       baseLayer: item.svg, title: item.title,
 *       onSave: drawing => ...,                // save to localStorage / db
 *       exportAs: ['pdf', 'png']
 *     })
 *   });
 *
 * Instances also emit events (instance.on('action', fn)) so analytics or a
 * future "recently annotated" list can listen without changes here.
 *
 * STORAGE: favorites and recents live in localStorage under
 *   gi-pl:<namespace>:favorites   (array of ids)
 *   gi-pl:<namespace>:recent      (array of {id, t}, newest first, max 5)
 * Every read/write is wrapped so the page still works with storage blocked.
 */
(function (global) {
  'use strict';

  // ---------------------------------------------------------------- storage
  const store = {
    get(key, fallback) {
      try {
        const v = global.localStorage.getItem(key);
        return v ? JSON.parse(v) : fallback;
      } catch (e) { return fallback; }
    },
    set(key, value) {
      try { global.localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage blocked: keep in memory only */ }
    }
  };

  // ---------------------------------------------------------------- helpers
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  const ICON = {
    open: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    download: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
    print: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 9V4h10v5M7 17H5a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-2M7 14h10v6H7z"/></svg>',
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/></svg>',
    doc: '<svg viewBox="0 0 64 48" aria-hidden="true"><rect x="20" y="6" width="24" height="32" rx="2"/><path d="M25 14h14M25 20h14M25 26h9"/></svg>'
  };

  // ---------------------------------------------------------------- action registry
  // Built-in actions. Each: { id, label, icon, kind: 'link'|'button', attrs(item), run(item, ctx) }
  const ACTIONS = [
    {
      id: 'open', label: 'Open PDF', icon: ICON.open, kind: 'link', primary: true,
      // a plain link in a new tab: the gallery keeps its scroll position
      attrs: item => ({ href: item.pdf, target: '_blank', rel: 'noopener' })
    },
    {
      id: 'download', label: 'Download PDF', icon: ICON.download, kind: 'link',
      attrs: item => ({ href: item.pdf, download: item.fileName })
    },
    {
      id: 'print', label: 'Print', icon: ICON.print, kind: 'button',
      run: (item, ctx) => printPdf(item, ctx)
    }
  ];

  /**
   * Print a PDF: load it into a hidden frame and open the browser's print
   * dialog for it. Where that is blocked (some embedded viewers and mobile
   * browsers), fall back to opening the PDF in a new tab with a hint.
   */
  function printPdf(item, ctx) {
    const old = document.getElementById('pl-print-frame');
    if (old) old.remove();
    const frame = document.createElement('iframe');
    frame.id = 'pl-print-frame';
    frame.className = 'pl-print-frame';
    frame.title = 'Print ' + item.title;
    frame.setAttribute('aria-hidden', 'true');
    frame.tabIndex = -1;
    let done = false, loaded = false;
    const fallback = () => {
      if (done) return; done = true;
      const w = global.open(item.pdf, '_blank', 'noopener');
      ctx.instance.announce(w ? 'Opened ' + item.title + ' in a new tab. Use the print button there.'
                              : 'Could not open the print dialog. Use Open PDF, then print from the viewer.');
    };
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (isMobile) { fallback(); return; }               // mobile browsers cannot print a framed PDF
    frame.onload = () => {
      loaded = true;
      setTimeout(() => {
        try {
          frame.contentWindow.focus();
          frame.contentWindow.print();
          done = true;
          ctx.instance.announce('Print dialog opened for ' + item.title + '.');
        } catch (e) { fallback(); }
      }, 350);
    };
    setTimeout(() => { if (!loaded) fallback(); }, 5000);   // PDF never loaded in the frame
    frame.src = item.pdf;
    document.body.appendChild(frame);
  }

  // ---------------------------------------------------------------- instance
  function create(opts) {
    const root = opts.root;
    if (!root) throw new Error('PatientLibrary.create: root element is required');
    const ns = opts.namespace || 'default';
    const KEY_FAV = 'gi-pl:' + ns + ':favorites';
    const KEY_REC = 'gi-pl:' + ns + ':recent';
    const MAX_RECENT = opts.maxRecent || 5;
    // optional: clicking a thumbnail runs this registered action (e.g. the label viewer)
    const thumbAct = opts.thumbAction ? ACTIONS.find(a => a.id === opts.thumbAction) : null;
    const L = Object.assign({ item: 'diagram', items: 'diagrams' }, opts.labels || {});
    const items = (opts.items || []).filter(it => it && it.id && it.title);
    const byId = new Map(items.map(it => [it.id, it]));
    const categories = (opts.categories && opts.categories.length ? opts.categories
      : Array.from(new Set(items.map(it => it.category))));

    // Labels on/off: a page-wide default plus per-card overrides (both remembered).
    // Items with a pdfBlank version get a "Labels" switch; actions then use the chosen PDF.
    const KEY_LAB = 'gi-pl:' + ns + ':labels';
    const labStore = store.get(KEY_LAB, { all: true, cards: {} });
    let labelsAll = labStore.all !== false;
    const labelCards = Object.assign({}, labStore.cards || {});
    const hasBlank = it => !!it.pdfBlank;
    const showLabels = it => !hasBlank(it) || (it.id in labelCards ? labelCards[it.id] : labelsAll);
    /** The version of an item the actions should use (labeled or blank). */
    function view(it) {
      const lab = showLabels(it);
      return Object.assign({}, it, {
        labels: lab,
        baseTitle: it.title,
        pdf: lab ? it.pdf : it.pdfBlank,
        thumbnail: lab ? it.thumbnail : (it.thumbnailBlank || it.thumbnail),
        fileName: it.id + (lab ? '' : '-blank') + '.pdf',
        title: it.title + (lab ? '' : ' (blank, no labels)')
      });
    }
    function saveLabels() { store.set(KEY_LAB, { all: labelsAll, cards: labelCards }); }

    let favorites = new Set(store.get(KEY_FAV, []).filter(id => byId.has(id)));
    let recent = store.get(KEY_REC, []).filter(r => r && byId.has(r.id));
    let filter = 'all';
    let query = '';
    const listeners = {};

    const instance = {
      root, items, categories,
      on(evt, fn) { (listeners[evt] = listeners[evt] || []).push(fn); return instance; },
      emit(evt, data) { (listeners[evt] || []).forEach(fn => { try { fn(data); } catch (e) { console.error(e); } }); },
      setFilter(f) { filter = f; render(); },
      setQuery(q) { query = q; input.value = q; render(); },
      isFavorite: id => favorites.has(id),
      /** Turn labels on/off for one item (id) or, with no id, for every item. */
      setLabels(on, id) { if (id) labelCards[id] = !!on; else { labelsAll = !!on; Object.keys(labelCards).forEach(k => delete labelCards[k]); } saveLabels(); render(); },
      toggleFavorite,
      markUsed,
      render,
      announce
    };

    // ---- skeleton (built once; only the dynamic regions re-render)
    root.classList.add('pl');
    root.innerHTML =
      '<div class="pl-controls">' +
        '<div class="pl-search"><label class="pl-sr" for="pl-q-' + ns + '">Search ' + esc(L.items) + '</label>' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>' +
          '<input id="pl-q-' + ns + '" type="search" autocomplete="off" spellcheck="false" ' +
            'placeholder="Search ' + esc(L.items) + ' (e.g., colon, ERCP, hernia)" aria-describedby="pl-count-' + ns + '">' +
        '</div>' +
        '<div class="pl-filters" role="group" aria-label="Filter by category"></div>' +
        (items.some(hasBlank) ? '<div class="pl-labels-all"><button type="button" class="pl-switch" role="switch" data-pl="labels-all" aria-checked="true">' +
          '<span class="pl-switch-track" aria-hidden="true"><span class="pl-switch-dot"></span></span><span>Labels on all diagrams</span></button>' +
          '<span class="pl-hint">Off = blank templates. Open, Download and Print use the version shown on each card.</span></div>' : '') +
      '</div>' +
      '<p class="pl-count" id="pl-count-' + ns + '" aria-live="polite"></p>' +
      '<section class="pl-recent" aria-labelledby="pl-recent-h-' + ns + '" hidden>' +
        '<div class="pl-recent-head"><h2 id="pl-recent-h-' + ns + '">Recently used</h2>' +
        '<button type="button" class="pl-link" data-pl="clear-recent">Clear</button></div>' +
        '<ul class="pl-recent-list"></ul>' +
      '</section>' +
      '<div class="pl-groups"></div>' +
      '<div class="pl-live pl-sr" aria-live="assertive"></div>';

    const $ = sel => root.querySelector(sel);
    const input = $('input[type=search]');
    const filtersEl = $('.pl-filters');
    const groupsEl = $('.pl-groups');
    const countEl = $('.pl-count');
    const recentEl = $('.pl-recent');
    const liveEl = $('.pl-live');

    function announce(msg) { liveEl.textContent = ''; setTimeout(() => { liveEl.textContent = msg; }, 30); }

    // ---- filters
    function renderFilters() {
      const counts = {};
      items.forEach(it => { counts[it.category] = (counts[it.category] || 0) + 1; });
      const btns = [{ id: 'all', label: 'All', n: items.length }]
        .concat(categories.filter(c => counts[c]).map(c => ({ id: c, label: c, n: counts[c] })))
        .concat([{ id: 'favorites', label: 'Favorites', n: favorites.size, star: true }]);
      filtersEl.innerHTML = btns.map(b =>
        '<button type="button" class="pl-chip' + (b.star ? ' pl-chip-fav' : '') + '" data-filter="' + esc(b.id) + '" aria-pressed="' + (filter === b.id) + '">' +
          (b.star ? ICON.star : '') + '<span>' + esc(b.label) + '</span><span class="pl-chip-n" aria-label="' + b.n + ' ' + esc(L.items) + '">' + b.n + '</span>' +
        '</button>').join('');
    }

    // ---- matching
    function matches(it) {
      if (filter === 'favorites' && !favorites.has(it.id)) return false;
      if (filter !== 'all' && filter !== 'favorites' && it.category !== filter) return false;
      if (!query) return true;
      const hay = norm([it.title, it.category, it.description, (it.tags || []).join(' ')].join(' '));
      return norm(query).split(/\s+/).filter(Boolean).every(w => hay.includes(w));
    }

    // ---- one card
    function cardHTML(it) {
      const fav = favorites.has(it.id);
      const base = it;
      it = view(it);                                   // labeled or blank version
      const ready = !!it.pdf;
      const thumb = it.thumbnail
        ? '<img src="' + esc(it.thumbnail) + '" alt="" loading="lazy" decoding="async" width="640" height="480">'
        : '<div class="pl-ph">' + ICON.doc + '<span>Preview coming soon</span></div>';
      const actions = ACTIONS.filter(a => !a.isAvailable || a.isAvailable(it)).map(a => {
        const label = a.label + ': ' + it.title;
        if (!ready && (a.id === 'open' || a.id === 'download' || a.id === 'print'))
          return '<button type="button" class="pl-btn" disabled aria-label="' + esc(label) + ' (PDF not available yet)">' + (a.icon || '') + '<span>' + esc(a.label) + '</span></button>';
        if (a.kind === 'link') {
          const at = a.attrs(it);
          return '<a class="pl-btn' + (a.primary ? ' pl-btn-primary' : '') + '" data-action="' + esc(a.id) + '" aria-label="' + esc(label) + '"' +
            Object.keys(at).map(k => ' ' + k + '="' + esc(at[k]) + '"').join('') + '>' + (a.icon || '') + '<span>' + esc(a.label) + '</span></a>';
        }
        return '<button type="button" class="pl-btn" data-action="' + esc(a.id) + '" aria-label="' + esc(label) + '">' + (a.icon || '') + '<span>' + esc(a.label) + '</span></button>';
      }).join('');
      return '<li class="pl-card" id="pd-' + esc(it.id) + '" data-id="' + esc(it.id) + '">' +
        (thumbAct && (!thumbAct.isAvailable || thumbAct.isAvailable(it))
          ? '<button type="button" class="pl-thumb pl-thumb-btn" data-action="' + esc(thumbAct.id) + '" aria-label="' + esc(thumbAct.label + ': ' + base.title) + '">' + thumb + '</button>'
          : '<div class="pl-thumb">' + thumb + '</div>') +
        (hasBlank(base) ? '<button type="button" class="pl-switch pl-card-switch" role="switch" data-pl="labels" aria-checked="' + it.labels + '" ' +
          'aria-label="Labels on ' + esc(base.title) + '"><span class="pl-switch-track" aria-hidden="true"><span class="pl-switch-dot"></span></span>' +
          '<span>Labels ' + (it.labels ? 'on' : 'off') + '</span></button>' : '') +
        '<button type="button" class="pl-fav" data-pl="fav" aria-pressed="' + fav + '" aria-label="' + (fav ? 'Remove ' : 'Add ') + esc(it.title) + (fav ? ' from' : ' to') + ' favorites" title="' + (fav ? 'Remove from favorites' : 'Add to favorites') + '">' + ICON.star + '</button>' +
        '<div class="pl-body"><span class="pl-cat">' + esc(it.category) + (it.status === 'placeholder' ? ' · <em>placeholder</em>' : '') + '</span>' +
          '<h3 class="pl-title">' + esc(base.title) + '</h3><p class="pl-desc">' + esc(it.description) + '</p></div>' +
        '<div class="pl-actions">' + actions + '</div>' +
      '</li>';
    }

    // ---- gallery: favorites first (when viewing All), then each category in order
    function render() {
      renderFilters();
      const sw = root.querySelector('[data-pl="labels-all"]');
      if (sw) sw.setAttribute('aria-checked', String(labelsAll));
      const shown = items.filter(matches);
      const groups = [];
      if (filter === 'all' && favorites.size) {
        const favs = shown.filter(it => favorites.has(it.id));
        if (favs.length) groups.push({ key: 'favorites', title: 'Favorites', items: favs });
      }
      const rest = (filter === 'all' && favorites.size) ? shown.filter(it => !favorites.has(it.id)) : shown;
      categories.concat(Array.from(new Set(rest.map(it => it.category))).filter(c => !categories.includes(c)))
        .forEach(c => {
          const g = rest.filter(it => it.category === c);
          if (g.length) groups.push({ key: c, title: c, items: g });
        });
      if (filter === 'favorites' && groups.length) groups.forEach(g => { g.title = 'Favorites · ' + g.title; });

      groupsEl.innerHTML = groups.length ? groups.map(g =>
        '<section class="pl-group" id="pl-cat-' + slug(g.key) + '" aria-labelledby="pl-h-' + slug(g.key) + '">' +
          '<h2 class="pl-group-h" id="pl-h-' + slug(g.key) + '">' + (g.key === 'favorites' ? ICON.star : '') + esc(g.title) +
            ' <span class="pl-group-n">' + g.items.length + '</span></h2>' +
          '<ul class="pl-grid" role="list">' + g.items.map(cardHTML).join('') + '</ul>' +
        '</section>').join('')
        : '<div class="pl-empty" role="status">' +
            (filter === 'favorites' && !favorites.size
              ? '<b>No favorites yet.</b> Tap the star on any ' + esc(L.item) + ' to keep it here.'
              : '<b>No ' + esc(L.items) + ' match “' + esc(query) + '”.</b> Try another word or choose All.') +
          '</div>';
      countEl.textContent = shown.length === items.length ? items.length + ' ' + L.items
        : 'Showing ' + shown.length + ' of ' + items.length + ' ' + L.items;
      renderRecent();
      instance.emit('render', { filter, query, shown });
    }

    function renderRecent() {
      recent = recent.filter(r => byId.has(r.id)).slice(0, MAX_RECENT);
      recentEl.hidden = !recent.length;
      recentEl.querySelector('ul').innerHTML = recent.map(r => {
        const it = view(byId.get(r.id));
        return '<li><a class="pl-recent-item" href="' + esc(it.pdf || '#pd-' + it.id) + '"' + (it.pdf ? ' target="_blank" rel="noopener"' : '') +
          ' data-id="' + esc(it.id) + '" data-action="open">' +
          (it.thumbnail ? '<img src="' + esc(it.thumbnail) + '" alt="" loading="lazy">' : '<span class="pl-recent-ph">' + ICON.doc + '</span>') +
          '<span class="pl-recent-t">' + esc(byId.get(r.id).title) + (it.labels ? '' : ' <em>(blank)</em>') + '<small>' + esc(it.category) + '</small></span></a></li>';
      }).join('');
    }

    function toggleFavorite(id) {
      if (favorites.has(id)) favorites.delete(id); else favorites.add(id);
      store.set(KEY_FAV, Array.from(favorites));
      const it = byId.get(id);
      announce((favorites.has(id) ? 'Added ' : 'Removed ') + it.title + (favorites.has(id) ? ' to' : ' from') + ' favorites.');
      instance.emit('favorite', { item: it, favorite: favorites.has(id) });
    }

    function markUsed(id) {
      recent = [{ id, t: Date.now() }].concat(recent.filter(r => r.id !== id)).slice(0, MAX_RECENT);
      store.set(KEY_REC, recent);
      renderRecent();
    }

    // ---- events (delegated, so re-rendering never loses handlers)
    let qTimer = 0;
    input.addEventListener('input', () => {
      clearTimeout(qTimer);
      qTimer = setTimeout(() => { query = input.value.trim(); render(); }, 60);
    });
    input.addEventListener('keydown', e => {
      if (e.key === 'Escape' && input.value) { input.value = ''; query = ''; render(); e.stopPropagation(); }
    });
    filtersEl.addEventListener('click', e => {
      const b = e.target.closest('[data-filter]');
      if (!b) return;
      filter = b.dataset.filter;
      render();
      const again = filtersEl.querySelector('[data-filter="' + CSS.escape(filter) + '"]');
      if (again) again.focus();
    });
    root.addEventListener('click', e => {
      const fav = e.target.closest('[data-pl="fav"]');
      if (fav) {
        const id = fav.closest('.pl-card').dataset.id;
        toggleFavorite(id);
        render();
        const again = root.querySelector('#pd-' + CSS.escape(id) + ' [data-pl="fav"]');
        if (again) again.focus();
        return;
      }
      const lsw = e.target.closest('[data-pl="labels"]');
      if (lsw) {
        const id = lsw.closest('.pl-card').dataset.id;
        const it = byId.get(id);
        labelCards[id] = !showLabels(it);
        saveLabels();
        render();
        const again = root.querySelector('#pd-' + CSS.escape(id) + ' [data-pl="labels"]');
        if (again) again.focus();
        announce(it.title + ': labels ' + (labelCards[id] ? 'on' : 'off') + '.');
        return;
      }
      if (e.target.closest('[data-pl="labels-all"]')) {
        labelsAll = !labelsAll;
        Object.keys(labelCards).forEach(k => delete labelCards[k]);   // page-wide choice resets per-card choices
        saveLabels();
        render();
        root.querySelector('[data-pl="labels-all"]').focus();
        announce('Labels ' + (labelsAll ? 'on' : 'off') + ' for all diagrams.');
        return;
      }
      if (e.target.closest('[data-pl="clear-recent"]')) {
        recent = []; store.set(KEY_REC, recent); renderRecent(); announce('Recently used list cleared.');
        input.focus();
        return;
      }
      const act = e.target.closest('[data-action]');
      if (!act) return;
      const card = act.closest('.pl-card');
      const id = card ? card.dataset.id : act.dataset.id;
      const it = byId.get(id);
      if (!it) return;
      const a = ACTIONS.find(x => x.id === act.dataset.action);
      markUsed(id);                                   // opening, downloading and printing all count as "used"
      instance.emit('action', { action: act.dataset.action, item: it });
      if (a && a.run) { e.preventDefault(); a.run(view(it), { instance, button: act, card }); }
    });

    render();
    // deep link (#pd-<id>): scroll to and briefly highlight that card
    const h = decodeURIComponent((global.location.hash || '').slice(1));
    if (h && h.startsWith('pd-')) {
      const el = document.getElementById(h);
      if (el) { el.scrollIntoView({ block: 'center' }); el.classList.add('pl-flash'); setTimeout(() => el.classList.remove('pl-flash'), 2200); }
    }
    return instance;
  }

  global.PatientLibrary = {
    create,
    /** Add a card action (e.g., the future Draw Online canvas). Call before create(). */
    registerAction(action) {
      if (!action || !action.id || !(action.run || action.attrs)) throw new Error('registerAction: id and run() are required');
      ACTIONS.push(Object.assign({ kind: action.attrs ? 'link' : 'button' }, action));
    },
    actions: ACTIONS,
    printPdf
  };
})(window);
