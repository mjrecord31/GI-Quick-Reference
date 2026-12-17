/*
  Research & Evidence: behavior
  =============================
  Renders the landing page, topic research pages (timeline, evolution notes, study cards),
  and the guideline view from window.RESEARCH (research-data.js) and window.RESEARCH_TOPICS
  (research-topics.js). No dependencies.

  Routes:  #research            landing
           #rxg-<group>         landing, scrolled to a category
           #rt-<topic>          topic, Landmark Research tab
           #rt-<topic>-guidelines  topic, Current Guidelines tab
           #rs-<study>          topic of that study, study opened
           #rg-<guideline>      topic of that guideline, guideline opened
*/
(function () {
  'use strict';
  var R = window.RESEARCH, T = window.RESEARCH_TOPICS, app = document.getElementById('rx-app');
  if (!R || !T || !app) return;

  var DES = R.designs, LETTER = { rct: 'R', meta: 'M', sr: 'S', cohort: 'C', retro: 'Rt', obs: 'O', consensus: 'Cs' };
  var STUDY = {}, GL = {};
  R.studies.forEach(function (s) { STUDY[s.id] = s; });
  R.guidelines.forEach(function (g) { GL[g.id] = g; });
  var GROUP = {}; T.groups.forEach(function (g) { GROUP[g.id] = g; });
  var narrow = window.matchMedia ? matchMedia('(max-width: 760px)') : { matches: false };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function norm(s) { return String(s || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, ''); }
  function studiesFor(k) { return R.studies.filter(function (s) { return s.topic === k; }).sort(function (a, b) { return a.year - b.year || a.short.localeCompare(b.short); }); }
  function inTopic(g, k) { return g.topic === k || (g.alsoTopics || []).indexOf(k) > -1; }
  function guidelinesFor(k) { return R.guidelines.filter(function (g) { return inTopic(g, k); }); }
  function topicName(k) { return T.topics[k] ? T.topics[k].name : k; }
  function glShort(g) { var m = /\(([^)]+)\)/.exec(g.org); return (m ? m[1] : g.org) + ' ' + g.year; }
  function doiLink(doi) { return doi ? '<a href="https://doi.org/' + esc(doi) + '" target="_blank" rel="noopener">doi:' + esc(doi) + '</a>' : '<span class="rx-badge warn">DOI not available</span>'; }
  function pmLink(pmid) { return pmid ? '<a href="https://pubmed.ncbi.nlm.nih.gov/' + esc(pmid) + '/" target="_blank" rel="noopener">PubMed ' + esc(pmid) + '</a>' : ''; }
  function fadeIn(el) { el.classList.add('rx-fade'); requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('in'); }); }); }
  function scrollToEl(el) {
    if (!el) return;
    var g = document.querySelector('.gs-wrap'), off = 0;
    if (g) { var p = getComputedStyle(g).position; if (p === 'sticky' || p === 'fixed') off = g.getBoundingClientRect().height; }
    window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.pageYOffset - off - 10), behavior: 'instant' });
  }
  function yearsOf(list) { if (!list.length) return null; var y = list.map(function (s) { return s.year; }); return [Math.min.apply(null, y), Math.max.apply(null, y)]; }

  /* ---------- state ---------- */
  var st = { view: null, topic: null, tab: 'research', sel: null, chain: null, f: null, landingQ: '' };
  function freshFilters(list) {
    var y = yearsOf(list) || [1900, 2100];
    return { from: y[0], to: y[1], designs: Object.keys(DES).reduce(function (o, k) { o[k] = true; return o; }, {}), land: false, pc: false, q: '' };
  }

  /* ---------- routing ---------- */
  function parse(h) {
    h = decodeURIComponent((h || '').replace(/^#/, ''));
    var m;
    if ((m = /^rt-(.+)-guidelines$/.exec(h)) && T.topics[m[1]]) return { view: 'topic', topic: m[1], tab: 'guidelines' };
    if ((m = /^rt-(.+)$/.exec(h)) && T.topics[m[1]]) return { view: 'topic', topic: m[1], tab: 'research' };
    if ((m = /^rf-(.+)$/.exec(h)) && T.topics[m[1]]) return { view: 'topic', topic: m[1], tab: 'research', anchor: 'rx-future' };
    if ((m = /^rs-(.+)$/.exec(h)) && STUDY[m[1]]) return { view: 'topic', topic: STUDY[m[1]].topic, tab: 'research', study: m[1] };
    if ((m = /^rg-(.+)$/.exec(h)) && GL[m[1]]) return { view: 'topic', topic: (st.topic && inTopic(GL[m[1]], st.topic)) ? st.topic : GL[m[1]].topic, tab: 'guidelines', guideline: m[1] };
    if ((m = /^rxg-(.+)$/.exec(h)) && GROUP[m[1]]) return { view: 'landing', group: m[1] };
    return { view: 'landing' };
  }
  function route(scrollTop) {
    var r = parse(location.hash);
    if (r.view === 'landing') {
      if (st.tlFs) fsState(false);
      st.view = 'landing'; st.topic = null; renderLanding();
      var g = r.group && document.getElementById('rxg-' + r.group);
      if (g) scrollToEl(g); else if (scrollTop) window.scrollTo(0, 0);
      return;
    }
    var newTopic = st.topic !== r.topic || st.view !== 'topic';
    if (st.tlFs && (newTopic || r.tab !== 'research')) fsState(false);
    st.view = 'topic'; st.tab = r.tab;
    if (newTopic) { st.topic = r.topic; st.sel = null; st.chain = null; st.f = freshFilters(studiesFor(r.topic)); }
    if (r.study) { st.sel = r.study; st.chain = null; ensureVisible(STUDY[r.study]); }
    renderTopic();
    var target = r.study ? document.getElementById('rs-' + r.study) : r.guideline ? document.getElementById('rg-' + r.guideline) : r.anchor ? document.getElementById(r.anchor) : null;
    if (r.study && !narrow.matches) target = document.getElementById('rx-timeline') || target;
    if (r.guideline && target) openCard(target, true);
    if (r.study && narrow.matches && target) openCard(target, true);
    if (target) setTimeout(function () { scrollToEl(target); }, 30);
    else if (scrollTop || newTopic) window.scrollTo(0, 0);
  }
  function go(hash) { if (location.hash === '#' + hash) route(true); else location.hash = hash; }
  window.addEventListener('hashchange', function () { route(true); });

  /* ---------- side navigation ---------- */
  function subnav(items) {
    var nav = document.getElementById('rx-subnav'); if (!nav) return;
    nav.innerHTML = items.map(function (i) { return i.href ? '<a href="' + i.href + '">' + esc(i.label) + '</a>' : '<a href="#" data-scroll="' + i.scroll + '">' + esc(i.label) + '</a>'; }).join('');
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-scroll]'); if (!a) return;
    e.preventDefault(); var el = document.getElementById(a.getAttribute('data-scroll')); scrollToEl(el);
  });

  /* ---------- landing ---------- */
  function topicStats(k) {
    var s = studiesFor(k), g = guidelinesFor(k), y = yearsOf(s);
    return { n: s.length, years: y, gl: g.filter(function (x) { return x.status === 'current'; }).length, curated: s.length > 0 || g.length > 0 };
  }
  function renderLanding() {
    var curatedTopics = Object.keys(T.topics).filter(function (k) { return topicStats(k).curated; });
    var html = '<section class="hero" id="research"><div class="kicker">Research &amp; Evidence</div>' +
      '<h1>Landmark Research &amp; Current Guidelines</h1>' +
      '<p>See how today\'s GI recommendations were built: the trials, meta-analyses and cohort studies that shaped practice, how the evidence changed over time, what current society guidelines say, and where research is heading next. Topics follow the same structure as the clinical topics pages.</p>' +
      '<div class="rx-stats"><div class="rx-stat"><b>' + curatedTopics.length + ' / ' + Object.keys(T.topics).length + '</b><span>topics curated</span></div>' +
      '<div class="rx-stat"><b>' + R.studies.length + '</b><span>studies</span></div>' +
      '<div class="rx-stat"><b>' + R.guidelines.length + '</b><span>guidelines</span></div>' +
      '<div class="rx-stat"><b>' + esc(R.verifiedOn) + '</b><span>last verified</span></div></div>' +
      '<div class="rx-warn"><b>How this section is built.</b> Every study and guideline was checked against its PubMed record (title, journal, year, PMID, DOI), and numbers come from the published abstract. Items that could not be fully verified are labeled. Topics without verified content say so rather than show placeholder studies. Always read the source publication before applying a recommendation.</div>' +
      '<div class="rx-search"><input type="search" id="rx-tq" placeholder="Find a topic (e.g. bleeding, cirrhosis, pancreatitis)…" aria-label="Find a research topic" value="' + esc(st.landingQ) + '"></div>' +
      '<nav class="rx-catnav" aria-label="Research categories">' + T.groups.map(function (g) { return '<a href="#rxg-' + g.id + '">' + esc(g.name) + '</a>'; }).join('') + '</nav></section>';
    html += T.groups.map(function (g) {
      return '<section class="section rx-group" id="rxg-' + g.id + '" data-group="' + g.id + '"><h2>' + esc(g.name) + '</h2><div class="rx-cards">' +
        g.topics.map(topicCard).join('') + '</div></section>';
    }).join('');
    html += '<div class="rx-empty" id="rx-noresults" hidden>No topics match that search.</div>';
    app.innerHTML = html; fadeIn(app);
    var q = document.getElementById('rx-tq');
    q.addEventListener('input', function () { st.landingQ = q.value; filterLanding(); });
    filterLanding();
    subnav([{ href: '#research', label: 'Research home' }].concat(T.groups.map(function (g) { return { href: '#rxg-' + g.id, label: g.name }; })));
    document.title = 'Research & Evidence · GI Quick Reference';
  }
  function topicCard(k) {
    var t = T.topics[k], s = topicStats(k);
    var meta = s.curated
      ? '<span><b>' + s.n + '</b> ' + (s.n === 1 ? 'study' : 'studies') + '</span>' + (s.years ? '<span><b>' + s.years[0] + '–' + s.years[1] + '</b></span>' : '') + '<span><b>' + s.gl + '</b> current guidelines</span>'
      : '<span class="rx-badge">Not yet curated</span>';
    return '<article class="rx-card' + (s.curated ? '' : ' is-pending') + '" data-k="' + k + '" data-text="' + esc(norm(t.name + ' ' + t.heading + ' ' + t.summary)) + '">' +
      '<h3>' + esc(t.name) + (s.curated ? ' <span class="rx-badge ok">Verified evidence</span>' : '') + '</h3>' +
      '<p>' + esc(t.summary) + '</p><div class="rx-meta">' + meta + '</div>' +
      '<div class="btnrow"><a class="btn" href="#rt-' + k + '">Explore Research</a><a class="btn" href="#rt-' + k + '-guidelines">Current Guidelines</a></div></article>';
  }
  function filterLanding() {
    var q = norm(st.landingQ).trim(), any = false;
    app.querySelectorAll('.rx-group').forEach(function (sec) {
      var shown = 0;
      sec.querySelectorAll('.rx-card').forEach(function (c) { var ok = !q || c.getAttribute('data-text').indexOf(q) > -1; c.hidden = !ok; if (ok) shown++; });
      sec.hidden = !shown; if (shown) any = true;
    });
    var nr = document.getElementById('rx-noresults'); if (nr) nr.hidden = any;
  }

  /* ---------- topic page ---------- */
  function renderTopic() {
    var k = st.topic, t = T.topics[k], g = GROUP[t.group], data = R.topics[k], list = studiesFor(k), gls = guidelinesFor(k), y = yearsOf(list);
    var html = '<p class="rx-crumb"><a href="#research">Research &amp; Evidence</a> › <a href="#rxg-' + g.id + '">' + esc(g.name) + '</a> › ' + esc(t.name) + '</p>' +
      '<section class="hero" id="rt-' + k + '"><div class="kicker">' + esc(g.name) + ' · Research &amp; Evidence</div>' +
      '<h1>' + esc(t.heading) + '</h1>' +
      '<p>' + esc(data ? data.intro : t.summary) + '</p>' +
      (list.length || gls.length ? '<div class="rx-stats"><div class="rx-stat"><b>' + list.length + '</b><span>landmark studies</span></div>' +
        (y ? '<div class="rx-stat"><b>' + y[0] + '–' + y[1] + '</b><span>years covered</span></div>' : '') +
        '<div class="rx-stat"><b>' + list.filter(function (s) { return s.practiceChanging; }).length + '</b><span>practice-changing</span></div>' +
        '<div class="rx-stat"><b>' + gls.filter(function (x) { return x.status === 'current'; }).length + '</b><span>current guidelines</span></div></div>' : '') +
      '<div class="btnrow" style="margin-top:14px"><a class="btn" href="index.html#topic-' + k + '">← Back to clinical topic: ' + esc(t.name) + '</a><a class="btn" href="#research">All research topics</a></div></section>' +
      '<div class="rx-tabs" role="tablist" aria-label="Evidence views">' +
      tabBtn('research', 'Landmark Research') + tabBtn('guidelines', 'Current Guidelines') + '</div>' +
      '<div id="rxp-research" role="tabpanel" aria-labelledby="rxt-research"' + (st.tab === 'research' ? '' : ' hidden') + '>' + (st.tab === 'research' ? researchPanel(k, list, data) : '') + '</div>' +
      '<div id="rxp-guidelines" role="tabpanel" aria-labelledby="rxt-guidelines"' + (st.tab === 'guidelines' ? '' : ' hidden') + '>' + (st.tab === 'guidelines' ? guidelinePanel(k, gls) : '') + '</div>';
    app.innerHTML = html; fadeIn(app);
    wireTabs();
    if (st.tab === 'research' && list.length) { buildFilters(list); drawStudies(); }
    var items = [{ href: '#research', label: '← Research home' }, { scroll: 'rt-' + k, label: t.name }];
    if (st.tab === 'research' && list.length) items.push({ scroll: 'rx-timeline', label: 'Evidence timeline' }, { scroll: 'rx-evolution', label: 'Evidence evolution' });
    if (st.tab === 'research' && data && data.future && data.future.length) items.push({ scroll: 'rx-future', label: 'Future directions' });
    if (st.tab === 'research' && list.length) items.push({ scroll: 'rx-list', label: 'Study cards' });
    items.push({ href: '#rt-' + k + (st.tab === 'research' ? '-guidelines' : ''), label: st.tab === 'research' ? 'Current guidelines' : 'Landmark research' });
    items.push({ href: 'index.html#topic-' + k, label: 'Clinical topic ↗' });
    subnav(items);
    document.title = t.name + ' · Research & Evidence · GI Quick Reference';
  }
  function tabBtn(id, label) {
    var on = st.tab === id;
    return '<button class="rx-tab" role="tab" type="button" id="rxt-' + id + '" aria-controls="rxp-' + id + '" aria-selected="' + on + '" tabindex="' + (on ? 0 : -1) + '">' + label + '</button>';
  }
  function wireTabs() {
    var tabs = app.querySelectorAll('.rx-tab');
    tabs.forEach(function (b, i) {
      b.addEventListener('click', function () { var id = b.id.slice(4); if (id !== st.tab) go('rt-' + st.topic + (id === 'guidelines' ? '-guidelines' : '')); });
      b.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'Home' && e.key !== 'End') return;
        e.preventDefault();
        var n = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        tabs[n].click(); setTimeout(function () { var t = document.getElementById(tabs[n].id); if (t) t.focus(); }, 0);
      });
    });
  }

  function placeholder(kind, k) {
    var t = T.topics[k];
    return '<section class="section"><h2>' + (kind === 'research' ? 'Landmark research not yet curated' : 'Guidelines not yet verified for this section') + '</h2>' +
      '<div class="rx-warn"><b>Placeholder: requires verification.</b> ' + (kind === 'research'
        ? 'Landmark studies and future directions for ' + esc(t.name) + ' have not yet been checked against their source publications, so none are shown. This page does not list unverified studies or speculative future directions.'
        : 'Current guidelines for ' + esc(t.name) + ' have not yet been checked for this section, so none are listed as current guidance here.') + '</div>' +
      '<p>The clinical topic cites the guidelines it is based on (see the chips at the top of the topic).</p>' +
      '<div class="btnrow"><a class="btn" href="index.html#topic-' + k + '">Open the clinical topic: ' + esc(t.name) + '</a><a class="btn" href="#rt-gib">See the completed example (GI bleed)</a></div></section>';
  }

  /* ---------- research panel ---------- */
  function researchPanel(k, list, data) {
    if (!list.length) return placeholder('research', k);
    var themes = data.themes.filter(function (th) { return list.some(function (s) { return s.theme === th.id; }); });
    var html = '<section class="section" id="rx-timeline"><div class="rx-h2row"><h2>Evidence timeline</h2><span class="rx-note">' + list.length + ' studies, ' + yearsOf(list).join('–') + '</span></div>' +
      '<p class="rx-note">Each row is a clinical question. Select a study to see the details; dashed lines link studies that built on each other.</p>' +
      legend() + '<div class="rx-filters" id="rx-filters"></div>' +
      '<div id="rx-tlwrap" data-themes="' + esc(themes.map(function (t) { return t.id; }).join(',')) + '"></div>' +
      '<div class="rx-detail" id="rx-detail"></div></section>';
    html += '<section class="section" id="rx-evolution"><h2>Evidence evolution</h2><p class="rx-note">How the answer to each question changed over time. Select “Highlight on timeline” to trace a thread.</p><div class="rx-evo">' +
      data.evolution.map(function (e, i) {
        return '<div class="rx-evo-card"><h3>' + esc(e.title) + '</h3><p>' + esc(e.text) + '</p><div class="rx-chain">' +
          e.studies.map(function (id, j) { var s = STUDY[id]; return (j ? '<i aria-hidden="true">→</i>' : '') + '<button type="button" class="d-' + s.design + '" data-open="' + id + '">' + esc(s.short) + ' ' + s.year + '</button>'; }).join('') +
          '</div><button type="button" class="rx-toggle" data-chain="' + i + '" aria-pressed="' + (st.chain === i) + '">Highlight on timeline</button></div>';
      }).join('') + '</div></section>';
    html += futurePanel(data);
    html += '<section class="section" id="rx-list"><div class="rx-h2row"><h2>Study cards</h2><span class="rx-note" id="rx-listcount"></span></div><div id="rx-cards"></div></section>';
    return html;
  }
  var FSTATUS = { entering: ['Entering guidelines', 'ok'], open: ['Open question', 'warn'], debate: ['Active debate', 'pc'], early: ['Early research', ''] };
  function futurePanel(data) {
    if (!data.future || !data.future.length) return '';
    return '<section class="section" id="rx-future"><div class="rx-h2row"><h2>Future directions</h2><span class="rx-note">' + data.future.length + ' threads to watch</span></div>' +
      '<p class="rx-note">Where the field is heading: new devices, drugs and strategies being tested now, and the open questions that current guidelines leave unresolved. These are not recommendations. Each point is tied to a published study or guideline statement, checked against PubMed.</p>' +
      '<div class="rx-fut">' + data.future.map(function (f) {
        var s = FSTATUS[f.status] || ['', ''];
        return '<article class="rx-fut-card" id="rxf-' + f.id + '"><div class="rx-badges" style="margin:0 0 6px"><span class="rx-badge ' + s[1] + '">' + s[0] + '</span></div>' +
          '<h3>' + esc(f.title) + '</h3><p>' + esc(f.summary) + '</p>' +
          '<h4>Newest evidence</h4><ul>' + f.evidence.map(function (e) {
            return '<li>' + esc(e.text) + ' <span class="rx-src"><i>' + esc(e.cite) + '</i> · ' + doiLink(e.doi) + (e.doi2 ? ' · ' + doiLink(e.doi2) : '') + '</span></li>';
          }).join('') + '</ul>' +
          '<h4>Where guidelines stand</h4><p>' + esc(f.guideline) + '</p>' +
          '<h4>Still unanswered</h4><ul class="rx-q">' + f.open.map(function (q) { return '<li>' + esc(q) + '</li>'; }).join('') + '</ul></article>';
      }).join('') + '</div><p class="rx-ver">Sources verified against PubMed records and abstracts on ' + esc(R.verifiedOn) + '. Results from single trials and meta-analyses can change as new evidence appears.</p></section>';
  }
  function legend() {
    return '<div class="rx-legend" aria-label="Legend">' + Object.keys(DES).map(function (k) { return '<span class="d-' + k + '"><i class="sw"></i>' + esc(DES[k].short) + '</span>'; }).join('') +
      '<span><i class="sw land"></i>Landmark study</span><span><i class="sw pc"></i>Practice-changing (cited by a current guideline)</span></div>';
  }

  /* filters */
  function qExample(list) {
    var by = list.slice().sort(function (x, y) { return y.year - x.year; });
    var acr = by.filter(function (s) { return s.acronym; }).slice(0, 1).map(function (s) { return s.acronym; });
    var old = by.slice(-1).map(function (s) { return s.short; });
    var kw = by.length ? (by[0].keywords || '').split(' ').slice(-1) : [];
    return acr.concat(old, kw).filter(Boolean).join(', ');
  }
  function buildFilters(list) {
    var box = document.getElementById('rx-filters'), f = st.f, yr = yearsOf(list), years = [];
    for (var y = yr[0]; y <= yr[1]; y++) years.push(y);
    var present = Object.keys(DES).filter(function (k) { return list.some(function (s) { return s.design === k; }); });
    var opts = function (sel) { return years.map(function (y) { return '<option' + (y === sel ? ' selected' : '') + '>' + y + '</option>'; }).join(''); };
    box.innerHTML =
      '<div class="rx-frow"><input type="search" id="rx-q" placeholder="Search title, acronym, author or concept (e.g. ' + esc(qExample(list)) + ')…" aria-label="Search studies" value="' + esc(f.q) + '"></div>' +
      '<div class="rx-frow" role="group" aria-label="Study design">' + present.map(function (k) {
        return '<button type="button" class="rx-chip d-' + k + '" data-design="' + k + '" aria-pressed="' + !!f.designs[k] + '"><i class="sw"></i>' + esc(DES[k].short) + '</button>';
      }).join('') + '</div>' +
      '<div class="rx-frow"><label>From <select id="rx-from" aria-label="From year">' + opts(f.from) + '</select></label><label>to <select id="rx-to" aria-label="To year">' + opts(f.to) + '</select></label>' +
      '<button type="button" class="rx-toggle" id="rx-land" aria-pressed="' + f.land + '">Landmark only</button>' +
      '<button type="button" class="rx-toggle" id="rx-pc" aria-pressed="' + f.pc + '">Practice-changing only</button>' +
      (present.indexOf('rct') > -1 ? '<button type="button" class="rx-toggle" id="rx-onlyrct" aria-pressed="false">RCTs only</button>' : '') +
      (present.indexOf('meta') > -1 ? '<button type="button" class="rx-toggle" id="rx-onlymeta" aria-pressed="false">Meta-analyses only</button>' : '') +
      '<button type="button" class="btn-reset" id="rx-reset" style="margin-top:0">Reset filters</button><span class="rx-count" id="rx-count" role="status"></span></div>';
    var q = document.getElementById('rx-q'), timer;
    q.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(function () { f.q = q.value; drawStudies(); }, 120); });
    box.querySelectorAll('[data-design]').forEach(function (b) { b.addEventListener('click', function () { var k = b.getAttribute('data-design'); f.designs[k] = !f.designs[k]; b.setAttribute('aria-pressed', f.designs[k]); syncOnly(); drawStudies(); }); });
    document.getElementById('rx-from').addEventListener('change', function (e) { f.from = +e.target.value; if (f.from > f.to) { f.to = f.from; document.getElementById('rx-to').value = f.to; } drawStudies(); });
    document.getElementById('rx-to').addEventListener('change', function (e) { f.to = +e.target.value; if (f.to < f.from) { f.from = f.to; document.getElementById('rx-from').value = f.from; } drawStudies(); });
    document.getElementById('rx-land').addEventListener('click', function (e) { f.land = !f.land; e.currentTarget.setAttribute('aria-pressed', f.land); drawStudies(); });
    document.getElementById('rx-pc').addEventListener('click', function (e) { f.pc = !f.pc; e.currentTarget.setAttribute('aria-pressed', f.pc); drawStudies(); });
    ['rct', 'meta'].forEach(function (d) {
      var b = document.getElementById('rx-only' + d); if (!b) return;
      b.addEventListener('click', function () {
        var only = b.getAttribute('aria-pressed') !== 'true';
        Object.keys(f.designs).forEach(function (k) { f.designs[k] = only ? k === d : true; });
        box.querySelectorAll('[data-design]').forEach(function (c) { c.setAttribute('aria-pressed', !!f.designs[c.getAttribute('data-design')]); });
        syncOnly(); drawStudies();
      });
    });
    document.getElementById('rx-reset').addEventListener('click', function () { st.f = freshFilters(list); st.chain = null; buildFilters(list); drawStudies(); syncChainButtons(); });
    syncOnly();
  }
  function syncOnly() {
    var f = st.f, on = Object.keys(f.designs).filter(function (k) { return f.designs[k]; });
    ['rct', 'meta'].forEach(function (d) { var b = document.getElementById('rx-only' + d); if (b) b.setAttribute('aria-pressed', on.length === 1 && on[0] === d); });
  }
  function matches(s) {
    var f = st.f;
    if (!f.designs[s.design] || s.year < f.from || s.year > f.to) return false;
    if (f.land && !s.landmark) return false;
    if (f.pc && !s.practiceChanging) return false;
    if (f.q) {
      var hay = norm([s.title, s.acronym, s.short, s.authors, s.journal, s.year, s.keywords, s.question, s.population, s.intervention, s.comparator, s.significance, DES[s.design].label].concat(s.findings.map(function (x) { return x.text; })).join(' '));
      var terms = norm(f.q).split(/\s+/).filter(Boolean);
      if (!terms.every(function (t) { return hay.indexOf(t) > -1; })) return false;
    }
    return true;
  }
  function ensureVisible(s) { if (s && st.f && !matches(s)) st.f = freshFilters(studiesFor(s.topic)); }

  /* draw timeline + list according to filters */
  function drawStudies() {
    var list = studiesFor(st.topic), vis = list.filter(matches);
    if (st.sel && !vis.some(function (s) { return s.id === st.sel; })) st.sel = null;
    if (!st.sel && vis.length && !narrow.matches) st.sel = vis.filter(function (s) { return s.landmark; })[0] ? vis.filter(function (s) { return s.landmark; })[0].id : vis[0].id;
    var c = document.getElementById('rx-count'); if (c) c.textContent = 'Showing ' + vis.length + ' of ' + list.length + ' studies';
    var wrap = document.getElementById('rx-tlwrap');
    fsSync();
    if (narrow.matches && !st.tlFs) { wrap.innerHTML = fsBar() + vertical(vis); document.getElementById('rx-detail').innerHTML = ''; document.getElementById('rx-list').hidden = true; wireCards(wrap); wireBar(wrap); }
    else { document.getElementById('rx-list').hidden = narrow.matches; horizontal(wrap, list, vis); drawDetail(vis); if (!narrow.matches) drawList(vis); }
  }

  /* timeline view controls: zoom and full screen */
  function fsBar() {
    return '<button type="button" class="btn rx-fsbtn" data-z="fs" aria-pressed="' + !!st.tlFs + '">' + (st.tlFs ? 'Exit full screen' : 'Full screen') + '</button>';
  }
  function wireBar(wrap) {
    wrap.querySelectorAll('[data-z]').forEach(function (b) {
      b.addEventListener('click', function () {
        var z = b.getAttribute('data-z');
        if (z === 'fs') { setFs(!st.tlFs); return; }
        zoomTo(z);
      });
    });
  }
  function zoomTo(z) {
    var info = st.tlInfo; if (!info) return;
    var zs = st.tlZoom || (st.tlZoom = {}), cur = info.ppy / info.base, minF = Math.min(info.fit / info.base, 1), next;
    if (z === 'fit') next = 'fit';
    else if (z === 'reset') next = 1;
    else if (z === 'in') next = Math.min(cur * 1.25, 4);
    else next = cur / 1.25 <= minF + 0.001 ? 'fit' : cur / 1.25;
    if (next !== 'fit' && Math.abs(next - 1) < 0.03) next = 1;
    /* keep the year at the centre of the view in place */
    var sc = document.querySelector('#rx-tlwrap .rx-tl-scroll');
    if (sc) st.tlCenter = info.y0 + (sc.scrollLeft + sc.clientWidth / 2 - PAD_L) / info.ppy;
    zs[st.topic] = next; drawStudies();
    var again = document.querySelector('#rx-tlwrap [data-z="' + z + '"]');
    if (again && !again.disabled) again.focus(); else { var any = document.querySelector('#rx-tlwrap [data-z]:not([disabled])'); if (any) any.focus(); }
  }
  function fsState(on) { st.tlFs = on; document.documentElement.classList.toggle('rx-fs-open', on); }
  function fsSync() {
    var sec = document.getElementById('rx-timeline'), on = !!st.tlFs; if (!sec) return;
    sec.classList.toggle('rx-fs', on);
    if (on) { sec.setAttribute('role', 'dialog'); sec.setAttribute('aria-modal', 'true'); sec.setAttribute('aria-label', 'Evidence timeline, full screen'); }
    else { sec.removeAttribute('role'); sec.removeAttribute('aria-modal'); sec.removeAttribute('aria-label'); }
  }
  function setFs(on) {
    var sec = document.getElementById('rx-timeline'); if (!sec) return;
    fsState(on);
    if (st.tlScroll) delete st.tlScroll[st.topic];
    drawStudies();
    var bar = sec.querySelector('.rx-tlbar, .rx-fsbtn');
    sec.scrollTop = on && bar ? Math.max(bar.offsetTop - 8, 0) : 0; /* open on the timeline; filters stay above */
    var b = sec.querySelector('[data-z="fs"]'); if (b) b.focus({ preventScroll: true });
    if (!on) sec.scrollIntoView({ block: 'start' });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && st.tlFs) { e.preventDefault(); setFs(false); }
  });

  /* horizontal timeline */
  var LANE_H = 128, LINE_Y = 78, PAD_L = 44, PAD_R = 56, AXIS_H = 30;
  function horizontal(wrap, all, vis) {
    var themeIds = wrap.getAttribute('data-themes').split(','), themes = R.topics[st.topic].themes.filter(function (t) { return themeIds.indexOf(t.id) > -1; });
    var y = yearsOf(all), y0 = Math.floor((y[0] - 3) / 5) * 5, y1 = Math.ceil((y[1] + 3) / 5) * 5;
    var tlScroll = st.tlScroll || (st.tlScroll = {}), prevScroll = tlScroll[st.topic] != null ? tlScroll[st.topic] : null;
    /* Smallest gap (in years) between studies in the same lane: scale so adjacent markers do not overlap. */
    var minGap = 99;
    themes.forEach(function (th) {
      var ys = all.filter(function (s) { return s.theme === th.id; }).map(function (s) { return s.year; }).sort(function (a, b) { return a - b; });
      for (var i = 1; i < ys.length; i++) if (ys[i] > ys[i - 1]) minGap = Math.min(minGap, ys[i] - ys[i - 1]);
    });
    var avail = Math.max(wrap.clientWidth - 2, 280), fit = Math.max((avail - PAD_L - PAD_R) / (y1 - y0), 3),
        base = Math.max(fit, 14, Math.min(42 / minGap, 44)), zf = (st.tlZoom || {})[st.topic];
    var ppy = zf === 'fit' ? fit : zf ? base * zf : base, W = PAD_L + PAD_R + (y1 - y0) * ppy;
    var center = st.tlCenter; st.tlCenter = null;
    st.tlInfo = { base: base, fit: fit, ppy: ppy, y0: y0 };
    var pct = Math.round(ppy / base * 100), canOut = ppy > fit + 0.5, canIn = ppy < base * 4 - 0.01, fits = W <= avail + 1;
    var bar = '<div class="rx-tlbar" role="toolbar" aria-label="Timeline view">' +
      '<span class="rx-tlbar-grp"><button type="button" class="btn rx-zbtn" data-z="out" aria-label="Zoom out"' + (canOut ? '' : ' disabled') + '>−</button>' +
      '<span class="rx-zval" aria-live="polite"><span class="sr-only">Zoom </span>' + pct + '%</span>' +
      '<button type="button" class="btn rx-zbtn" data-z="in" aria-label="Zoom in"' + (canIn ? '' : ' disabled') + '>+</button></span>' +
      '<button type="button" class="btn" data-z="fit" aria-pressed="' + (zf === 'fit') + '">Fit to screen</button>' +
      (pct !== 100 ? '<button type="button" class="btn" data-z="reset">Reset zoom</button>' : '') +
      fsBar() + '</div>';
    var H = themes.length * LANE_H + AXIS_H, X = function (yr) { return PAD_L + (yr - y0) * ppy; };
    var visIds = {}; vis.forEach(function (s) { visIds[s.id] = 1; });
    var pos = {};
    var html = bar + '<div class="rx-tl' + (ppy < base * 0.85 ? ' rx-tl-compact' : '') + '"><div class="rx-tl-scroll" tabindex="-1"><div class="rx-tl-inner" style="width:' + W + 'px;height:' + H + 'px">';
    themes.forEach(function (th, i) {
      var top = i * LANE_H;
      html += '<div class="rx-lane" style="top:' + top + 'px;height:' + LANE_H + 'px"><span class="rx-lane-label">' + esc(th.label) + '</span><div class="rx-lane-line" style="top:' + LINE_Y + 'px;left:12px"></div></div>';
      var lastX = -1e9, flip = false;
      var lane = all.filter(function (s) { return s.theme === th.id; }), perYear = {}, seen = {};
      lane.forEach(function (s) { perYear[s.year] = (perYear[s.year] || 0) + 1; });
      lane.forEach(function (s) {
        /* studies from the same year in the same row sit side by side, 32px apart */
        var k = seen[s.year] = (seen[s.year] || 0) + 1, x = X(s.year) + (k - (perYear[s.year] + 1) / 2) * 32, yy = top + LINE_Y;
        if (visIds[s.id]) { flip = (x - lastX < 120) ? !flip : false; lastX = x; }
        pos[s.id] = { x: x, y: yy };
        var cls = 'rx-m d-' + s.design + (s.landmark ? ' land' : '') + (flip ? ' lab-above' : ' lab-below') + (visIds[s.id] ? '' : ' hidden') + (st.sel === s.id ? ' sel' : '') +
          (st.chain != null && R.topics[st.topic].evolution[st.chain].studies.indexOf(s.id) < 0 ? ' dim' : '');
        var label = s.year + ', ' + s.short + ', ' + DES[s.design].label + (s.landmark ? ', landmark' : '') + (s.practiceChanging ? ', practice-changing' : '');
        html += '<button type="button" class="' + cls + '" style="left:' + x + 'px;top:' + yy + 'px" data-id="' + s.id + '" aria-label="' + esc(label) + '" aria-pressed="' + (st.sel === s.id) + '"' + (visIds[s.id] ? '' : ' tabindex="-1"') + '>' +
          '<span class="rx-dot" aria-hidden="true">' + LETTER[s.design] + (s.practiceChanging ? '<i class="rx-pcmark"></i>' : '') + '</span>' +
          '<span class="rx-mlabel" aria-hidden="true">' + esc(s.short) + '<small>' + s.year + '</small></span></button>';
      });
    });
    var svg = '<svg class="rx-conn" width="' + W + '" height="' + H + '" aria-hidden="true">';
    all.forEach(function (s) {
      s.related.forEach(function (r) {
        var a = pos[s.id], b = pos[r.id]; if (!a || !b || !visIds[s.id] || !visIds[r.id]) return;
        var on = st.sel && (st.sel === s.id || st.sel === r.id), d;
        if (Math.abs(a.y - b.y) < 1) d = 'M' + a.x + ' ' + a.y + ' Q' + ((a.x + b.x) / 2) + ' ' + (a.y + 34) + ' ' + b.x + ' ' + b.y;
        else { var mx = (a.x + b.x) / 2; d = 'M' + a.x + ' ' + a.y + ' C' + mx + ' ' + a.y + ' ' + mx + ' ' + b.y + ' ' + b.x + ' ' + b.y; }
        svg += '<path d="' + d + '" class="' + (on ? 'on' : st.sel ? 'off' : '') + '"><title></title></path>';
      });
    });
    svg += '</svg>';
    html += svg + '<div class="rx-axis">';
    var step = ppy * 5 < 60 ? 10 : 5;
    for (var t = y0; t <= y1; t += step) html += '<span class="rx-tick" style="left:' + X(t) + 'px">' + t + '</span>';
    html += '</div></div></div></div><p class="rx-tl-hint">Tip: use Tab to reach a study, then ← / → to move through studies in date order. Press + or − to zoom' + (fits ? '' : ', or scroll sideways to see the rest') + (st.tlFs ? '. Press Esc to leave full screen.' : '.') + (ppy < base * 0.85 ? ' Zoomed out: study names show on hover or focus.' : '') + '</p>';
    wrap.innerHTML = html.replace(/<title><\/title>/g, '');
    var sc = wrap.querySelector('.rx-tl-scroll');
    if (center != null) sc.scrollLeft = X(center) - sc.clientWidth / 2;
    else if (prevScroll != null) sc.scrollLeft = prevScroll;
    else if (st.sel && pos[st.sel] && pos[st.sel].x > sc.clientWidth - 80) sc.scrollLeft = pos[st.sel].x - sc.clientWidth / 2;
    else if (!st.sel && W > sc.clientWidth) sc.scrollLeft = W; /* wide timeline: open on the most recent studies */
    sc.addEventListener('scroll', function () { tlScroll[st.topic] = sc.scrollLeft; }, { passive: true });
    wireBar(wrap);
    wrap.querySelector('.rx-tl').addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === '+' || e.key === '=') { e.preventDefault(); zoomTo('in'); }
      else if (e.key === '-' || e.key === '_') { e.preventDefault(); zoomTo('out'); }
    });
    wrap.querySelectorAll('.rx-m').forEach(function (b) {
      b.addEventListener('click', function () { select(b.getAttribute('data-id'), true); });
      b.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault(); step2(e.key === 'ArrowRight' ? 1 : -1, true);
      });
    });
  }
  function visibleList() { return studiesFor(st.topic).filter(matches); }
  function step2(dir, focusMarker) {
    var v = visibleList(); if (!v.length) return;
    var i = v.findIndex(function (s) { return s.id === st.sel; }), n = i < 0 ? 0 : Math.min(Math.max(i + dir, 0), v.length - 1);
    select(v[n].id, focusMarker);
  }
  function select(id, focusMarker) {
    st.sel = id; drawStudies();
    if (focusMarker) { var m = document.querySelector('.rx-m[data-id="' + id + '"]'); if (m) { m.focus({ preventScroll: true }); var sc = m.closest('.rx-tl-scroll'), r = m.getBoundingClientRect(), sr = sc.getBoundingClientRect(); if (r.left < sr.left + 20 || r.right > sr.right - 20) sc.scrollLeft += (r.left - sr.left) - sc.clientWidth / 2; } }
    try { history.replaceState(null, '', '#rs-' + id); } catch (_) {}
  }
  function drawDetail(vis) {
    var box = document.getElementById('rx-detail'); if (!box) return;
    var s = STUDY[st.sel];
    if (!s) { box.innerHTML = vis.length ? '' : '<div class="rx-empty">No studies match these filters. <button type="button" class="btn-reset" data-reset>Reset filters</button></div>'; wireReset(box); return; }
    var i = vis.findIndex(function (x) { return x.id === s.id; });
    box.innerHTML = '<div class="rx-detail-nav"><button type="button" class="btn" data-step="-1"' + (i <= 0 ? ' disabled' : '') + '>← Earlier study</button><button type="button" class="btn" data-step="1"' + (i >= vis.length - 1 ? ' disabled' : '') + '>Later study →</button><span class="rx-pos">Study ' + (i + 1) + ' of ' + vis.length + ' shown</span></div>' + card(s, true, 'rxd-');
    box.querySelectorAll('[data-step]').forEach(function (b) { b.addEventListener('click', function () { step2(+b.getAttribute('data-step'), false); }); });
    wireCards(box);
  }
  function wireReset(box) { var b = box.querySelector('[data-reset]'); if (b) b.addEventListener('click', function () { document.getElementById('rx-reset').click(); }); }
  function drawList(vis) {
    var box = document.getElementById('rx-cards'), c = document.getElementById('rx-listcount');
    if (c) c.textContent = vis.length + ' shown, oldest first';
    box.innerHTML = vis.length ? vis.map(function (s) { return card(s, false, 'rs-'); }).join('') : '<div class="rx-empty">No studies match these filters.</div>';
    wireCards(box);
  }

  /* vertical timeline (narrow screens) */
  function vertical(vis) {
    if (!vis.length) return '<div class="rx-empty">No studies match these filters.</div>';
    var html = '<div class="rx-vt">', last = null;
    vis.forEach(function (s) { if (s.year !== last) { html += '<div class="rx-vt-year">' + s.year + '</div>'; last = s.year; } html += card(s, st.sel === s.id, 'rs-'); });
    return html + '</div>';
  }

  /* study card */
  function card(s, open, prefix) {
    var bid = prefix + s.id, d = DES[s.design];
    var badges = '<span class="rx-badge design d-' + s.design + '">' + esc(d.short) + '</span>' +
      (s.landmark ? '<span class="rx-badge land">★ Landmark</span>' : '') +
      (s.practiceChanging ? '<span class="rx-badge pc">◆ Practice-changing</span>' : '') +
      (s.verification.status === 'verified' ? '<span class="rx-badge ok">Verified</span>' : '<span class="rx-badge warn">Partially verified</span>');
    var f = function (h, body, wide) { return '<div class="rx-f' + (wide ? ' wide' : '') + '"><h4>' + h + '</h4>' + body + '</div>'; };
    var findings = '<ul>' + s.findings.map(function (x) { return '<li>' + (x.endpoint !== 'other' ? '<span class="rx-ep ' + x.endpoint + '">' + x.endpoint + '</span>' : '') + esc(x.text) + '</li>'; }).join('') + '</ul>';
    var rel = s.related.length || R.studies.some(function (o) { return o.related.some(function (r) { return r.id === s.id; }); })
      ? f('Related studies', '<div class="rx-rel">' + s.related.map(function (r) { var o = STUDY[r.id]; return '<button type="button" data-open="' + o.id + '">→ ' + esc(o.short) + ' ' + o.year + ': ' + esc(r.rel) + '</button>'; }).join('') +
        R.studies.filter(function (o) { return o.related.some(function (r) { return r.id === s.id; }); }).map(function (o) { var r = o.related.filter(function (r) { return r.id === s.id; })[0]; return '<button type="button" data-open="' + o.id + '">← ' + esc(o.short) + ' ' + o.year + ': ' + esc(r.rel) + '</button>'; }).join('') + '</div>', true) : '';
    var body =
      '<div class="rx-fields">' +
      f('A · Identification', '<p><b>' + esc(s.title) + '</b><br>' + esc(s.authors) + ' <i>' + esc(s.citation) + '</i>' + (s.acronym ? '<br>Acronym: ' + esc(s.acronym) : '') + '<br>Design: ' + esc(d.label) + '</p>', true) +
      f('B · Clinical question', '<p>' + esc(s.question) + '</p>') +
      f('C · Population & sample size', '<p>' + esc(s.population) + '<br><b>n = ' + esc(s.n) + '</b></p>') +
      f('D · Intervention vs comparator', '<p><b>Intervention:</b> ' + esc(s.intervention) + '<br><b>Comparator:</b> ' + esc(s.comparator) + '</p>', true) +
      f('E · Major findings', findings, true) +
      f('F · Clinical significance', '<p>' + esc(s.significance) + '</p>') +
      f('G · Impact on practice', '<p>' + esc(s.impact) + (s.practiceChanging && s.pcBasis ? '<br><span class="rx-note"><b>Guideline basis:</b> ' + esc(s.pcBasis) + '</span>' : '') + '</p>') +
      f('H · Limitations', '<p>' + esc(s.limitations) + '</p>', true) +
      f('I · Original publication', '<div class="rx-links2">' + doiLink(s.doi) + pmLink(s.pmid) + '</div>', true) +
      rel + '</div>' +
      '<div class="rx-ver">Verification: <b>' + (s.verification.status === 'verified' ? 'verified' : 'partially verified') + '</b> against the ' + esc(s.verification.source) + ' on ' + esc(s.verification.date) + '.' + (s.verification.note ? ' ' + esc(s.verification.note) : '') + '</div>';
    return '<article class="rx-study d-' + s.design + (s.landmark ? ' land' : '') + '" id="' + bid + '">' +
      '<button type="button" class="rx-shead" aria-expanded="' + !!open + '" aria-controls="' + bid + '-b">' +
      '<span class="rx-year">' + s.year + '</span><span class="rx-stitle"><b>' + esc(s.short) + (s.acronym && s.short.indexOf(s.acronym) < 0 ? ' (' + esc(s.acronym) + ')' : '') + '</b>' +
      '<span class="rx-cite">' + esc(s.title) + ' · <i>' + esc(s.journal) + '</i> ' + s.year + '</span><span class="rx-badges">' + badges + '</span></span><span class="rx-chev" aria-hidden="true"></span></button>' +
      '<div class="rx-sbody" id="' + bid + '-b"' + (open ? '' : ' hidden') + '>' + body + '</div></article>';
  }
  function openCard(el, open) {
    var h = el.querySelector('.rx-shead'), b = h && document.getElementById(h.getAttribute('aria-controls'));
    if (!h || !b) return; h.setAttribute('aria-expanded', open); b.hidden = !open;
  }
  function wireCards(box) {
    box.querySelectorAll('.rx-shead').forEach(function (h) {
      h.addEventListener('click', function () { openCard(h.parentNode, h.getAttribute('aria-expanded') !== 'true'); });
    });
    box.querySelectorAll('[data-open]').forEach(function (b) { b.addEventListener('click', function () { openStudy(b.getAttribute('data-open')); }); });
  }
  function openStudy(id) {
    var s = STUDY[id]; if (!s) return;
    if (!matches(s)) { st.f = freshFilters(studiesFor(st.topic)); buildFilters(studiesFor(st.topic)); }
    st.sel = id; drawStudies();
    try { history.replaceState(null, '', '#rs-' + id); } catch (_) {}
    var el = narrow.matches ? document.getElementById('rs-' + id) : document.getElementById('rx-timeline');
    if (narrow.matches && el) openCard(el, true);
    scrollToEl(el);
  }
  app.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.rx-evo [data-open]'); if (b) { openStudy(b.getAttribute('data-open')); return; }
    var c = e.target.closest && e.target.closest('[data-chain]'); if (!c) return;
    var i = +c.getAttribute('data-chain'); st.chain = st.chain === i ? null : i; syncChainButtons();
    if (st.chain != null) { var first = R.topics[st.topic].evolution[i].studies[0]; if (!matches(STUDY[first])) { st.f = freshFilters(studiesFor(st.topic)); buildFilters(studiesFor(st.topic)); } st.sel = first; }
    drawStudies();
    if (st.chain != null) scrollToEl(document.getElementById(narrow.matches ? 'rx-tlwrap' : 'rx-timeline'));
  });
  function syncChainButtons() { app.querySelectorAll('[data-chain]').forEach(function (b) { b.setAttribute('aria-pressed', +b.getAttribute('data-chain') === st.chain); }); }

  /* ---------- guidelines panel ---------- */
  var STATUS = { current: ['Current', 'ok'], partial: ['Partially superseded', 'warn'], superseded: ['Superseded', 'bad'] };
  function guidelinePanel(k, gls) {
    if (!gls.length) return placeholder('guidelines', k);
    var cur = gls.filter(function (g) { return g.status === 'current'; }).sort(function (a, b) { return b.year - a.year; });
    var old = gls.filter(function (g) { return g.status !== 'current'; }).sort(function (a, b) { return b.year - a.year; });
    var html = '<section class="section" id="rt-' + k + '-guidelines"><div class="rx-h2row"><h2>Current clinical guidelines</h2><span class="rx-note">' + cur.length + ' current · last verified ' + esc(R.verifiedOn) + '</span></div>' +
      '<div class="rx-warn"><b>Read before use.</b> Recommendations are paraphrased from each guideline\'s PubMed abstract. Strength and evidence quality are shown only where the abstract states them. Where the abstract does not list recommendations, none are shown and the guideline is marked as partially verified. Always check the full guideline.</div>' +
      cur.map(glCard).join('') + '</section>';
    var diffs = (R.differences || {})[k] || [];
    if (diffs.length) {
      var dm = (R.diffMeta || {})[k] || {};
      html += '<section class="section" id="rx-diff"><h2>' + esc(dm.title || 'Where societies differ') + '</h2><p class="rx-note">' + esc(dm.note || 'Side-by-side positions on the same question, taken from the guideline summaries above. Superseded positions are labeled.') + '</p><div class="rx-diff"><table class="rx-gtable"><thead><tr><th style="width:24%">Question</th><th>Positions</th></tr></thead><tbody>' +
        diffs.map(function (d) {
          return '<tr><td data-l="Question"><b>' + esc(d.question) + '</b></td><td data-l="Positions"><ul style="margin:0;padding-left:16px">' + d.positions.map(function (p) {
            var g = GL[p[0]]; return '<li><a href="#rg-' + g.id + '"><b>' + esc(glShort(g)) + '</b></a>' + (g.status !== 'current' ? ' <span class="rx-badge ' + STATUS[g.status][1] + '">' + STATUS[g.status][0] + '</span>' : '') + ': ' + esc(p[1]) + '</li>';
          }).join('') + '</ul></td></tr>';
        }).join('') + '</tbody></table></div></section>';
    }
    if (old.length) html += '<section class="section" id="rx-historical"><h2>Superseded and historical guidelines</h2><p class="rx-note">Kept for context. Where a newer version exists, follow the newer one.</p>' + old.map(glCard).join('') + '</section>';
    return html;
  }
  function glCard(g) {
    var s = STATUS[g.status], ver = g.verification.status === 'verified';
    var sup = g.supersededBy && GL[g.supersededBy] ? '<a href="#rg-' + g.supersededBy + '">' + esc(glShort(GL[g.supersededBy])) + '</a>' : '';
    var recs = g.recommendations.length
      ? '<table class="rx-gtable"><thead><tr><th>Recommendation</th><th style="width:20%">Strength</th><th style="width:18%">Evidence quality</th></tr></thead><tbody>' +
        g.recommendations.map(function (r) { return '<tr><td data-l="Recommendation">' + esc(r.text) + '</td><td data-l="Strength">' + esc(r.strength) + '</td><td data-l="Evidence quality">' + esc(r.quality) + '</td></tr>'; }).join('') + '</tbody></table>'
      : '<div class="rx-warn"><b>Recommendations not reproduced: unverified on this site.</b> ' + esc(g.recNote) + '</div>';
    var body = '<div class="rx-gmeta">' +
      '<div><b>Organization</b>' + esc(g.org) + '</div><div><b>Region</b>' + esc(g.region) + '</div><div><b>Year</b>' + g.year + '</div><div><b>Last update</b>' + esc(g.lastUpdate) + '</div>' +
      '<div><b>Status</b>' + s[0] + (sup ? ' by ' + sup : '') + '</div><div><b>Last verified</b>' + esc(g.lastVerified) + '</div><div><b>Grading</b>' + esc(g.grading) + '</div></div>' +
      '<p style="margin:12px 0 0"><b>Scope:</b> ' + esc(g.scope) + '</p>' + recs +
      (g.recommendations.length && g.recNote ? '<p class="rx-note" style="margin-top:8px">' + esc(g.recNote) + '</p>' : '') +
      '<div class="rx-links2" style="margin-top:10px"><span>Official publication:</span>' + doiLink(g.doi) + pmLink(g.pmid) + '</div>' +
      '<div class="rx-ver">' + esc(g.citation) + '. Verification: <b>' + (ver ? 'verified' : 'partially verified') + '</b>. ' + esc(g.verification.note) + '</div>';
    return '<article class="rx-gl' + (g.status === 'superseded' ? ' superseded' : '') + '" id="rg-' + g.id + '"><button type="button" class="rx-shead" aria-expanded="false" aria-controls="rg-' + g.id + '-b">' +
      '<span class="rx-gl-yr">' + g.year + '</span><span class="rx-stitle"><b>' + esc(g.title) + '</b><span class="rx-cite">' + esc(g.org) + '</span><span class="rx-badges">' +
      '<span class="rx-badge ' + s[1] + '">' + s[0] + '</span><span class="rx-badge">' + esc(g.region) + '</span>' +
      (ver ? '<span class="rx-badge ok">Verified</span>' : '<span class="rx-badge warn">' + (g.recommendations.length ? 'Partially verified' : 'Recommendations unverified') + '</span>') +
      (g.recommendations.length ? '<span class="rx-badge">' + g.recommendations.length + (g.recommendations.length === 1 ? ' recommendation' : ' recommendations') + '</span>' : '') + '</span></span><span class="rx-chev" aria-hidden="true"></span></button>' +
      '<div class="rx-sbody" id="rg-' + g.id + '-b" hidden>' + body + '</div></article>';
  }
  app.addEventListener('click', function (e) {
    var h = e.target.closest && e.target.closest('#rxp-guidelines .rx-shead'); if (h) openCard(h.parentNode, h.getAttribute('aria-expanded') !== 'true');
    var a = e.target.closest && e.target.closest('#rxp-guidelines a[href^="#rg-"]');
    if (a) { e.preventDefault(); var id = a.getAttribute('href').slice(1), el = document.getElementById(id); if (el) { openCard(el, true); scrollToEl(el); try { history.replaceState(null, '', '#' + id); } catch (_) {} } }
  });

  /* ---------- relayout ---------- */
  var rt;
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { if (st.view === 'topic' && st.tab === 'research' && document.getElementById('rx-tlwrap')) drawStudies(); }, 150); });
  if (narrow.addEventListener) narrow.addEventListener('change', function () { if (st.view === 'topic' && st.tab === 'research' && document.getElementById('rx-tlwrap')) drawStudies(); });

  /* global search hook (see reveal() in research.html) */
  window.Research = {
    reveal: function (id) {
      if (!id) return;
      try { history.replaceState(null, '', '#' + id); } catch (_) {}
      route(false);
    }
  };
  route(false);
})();
