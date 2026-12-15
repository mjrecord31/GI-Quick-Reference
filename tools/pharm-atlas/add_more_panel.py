"""Adds the 'Other GI drugs' panel (classes without artwork) to pharmacology.html and pharm-atlas.js. Idempotent."""
import os
ROOT = os.path.join(os.path.dirname(__file__), '..', '..')


def edit(path, fn):
    p = os.path.join(ROOT, path)
    s = open(p).read()
    t = fn(s)
    if t != s:
        open(p, 'w').write(t)


def html(s):
    if 'id="pa-more"' in s:
        return s
    a = '<section class="section searchable" id="pa-study">\n<div class="clinical-label">5 · Rapid review</div>'
    b = ('<section class="section searchable" id="pa-more">\n<div class="clinical-label">5 · Beyond the maps</div>\n<h2>Other GI drugs</h2>\n'
         '<p>Drugs used every day in GI practice that do not sit on one of the mechanism maps: iron replacement, bowel preparation and endoscopic sedation, '
         'Wilson disease, hepatitis D, infectious esophagitis, transplant immunosuppression and bleeding. Pick a group, then a class or drug.</p>\n'
         '<div id="pa-more-app"></div>\n</section>\n\n'
         '<section class="section searchable" id="pa-study">\n<div class="clinical-label">6 · Rapid review</div>')
    assert s.count(a) == 1
    s = s.replace(a, b)
    a = '<a href="#pa-study">Study mode</a>'
    assert s.count(a) == 1
    return s.replace(a, '<a href="#pa-more">Other GI drugs</a>\n' + a)


JS = r'''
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
'''


def js(s):
    if 'OTHER GI DRUGS' in s:
        return s
    a = '  /* ================================================================ 6. STUDY MODE */'
    assert s.count(a) == 1
    s = s.replace(a, JS.lstrip('\n') + a)
    a = "        studyDrug(d); if (scroll) $('#pa-study').scrollIntoView({ behavior: 'smooth', block: 'start' }); return; /* e.g. tranexamic acid: no artwork */"
    assert s.count(a) == 1
    b = ("        var mg = moreGroupOf(cid);\n"
         "        if (mg && $('#pa-more-app')) { moreShow(mg.id, cid, d); if (scroll) $('#pa-more').scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }\n" + a)
    s = s.replace(a, b)
    a = 'liverInit(); studyInit(); finderInit();'
    assert s.count(a) == 1
    return s.replace(a, 'liverInit(); moreInit(); studyInit(); finderInit();')


def css(s):
    if 'pa-more-panel' in s:
        return s
    return s.replace('@media print{', '.pa-more-panel{position:static;max-height:none;margin-top:10px}\n.pa-more-cls{margin:6px 0 4px}\n.pa-more-cls:empty{display:none}\n@media print{', 1)


edit('pharmacology.html', html)
edit('assets/js/pharm-atlas.js', js)
edit('assets/css/pharm-atlas.css', css)
print('ok')
