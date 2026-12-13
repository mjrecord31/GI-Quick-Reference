/*
  Full-screen text controls (all pages)
  =====================================
  When any figure enters full screen (shell figures: .vz-full; pharmacology atlas apps: .pa-app.pa-fs;
  visual pathway players: .vp-player.vp-fs; surgical anatomy side by side: .anat-stage.anat-fs2)
  a small "Text" group is added to that figure's toolbar:
    A−  /  size %  /  A+    scales every SVG label in the figure (60%–250%) and the step description
    Contrast               bolder labels, a halo behind labels that sit on the page background,
                           and faint/grey labels darkened; dimmed parts of a diagram are made more visible
  Settings are remembered on this device (localStorage 'gi-fs-text') and re-applied when the figure redraws.
  Leaving full screen restores the figure exactly as it was.
*/
(function () {
  'use strict';
  var KEY = 'gi-fs-text', STEPS = [0.6, 0.75, 0.9, 1, 1.15, 1.3, 1.5, 1.75, 2, 2.5];
  var st = { scale: 1, hc: false };
  try { var sv = JSON.parse(localStorage.getItem(KEY) || 'null'); if (sv) { if (STEPS.indexOf(sv.scale) >= 0) st.scale = sv.scale; st.hc = !!sv.hc; } } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }

  var css = document.createElement('style');
  css.textContent =
    '.fst{display:inline-flex;align-items:center;gap:4px;margin-right:auto;flex-wrap:nowrap}.fst[hidden]{display:none!important}' +
    '.fst .fst-l{font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin-right:2px}' +
    '.fst button{font:inherit;font-size:13px;font-weight:800;min-width:34px;height:32px;padding:0 9px;border-radius:8px;border:1px solid var(--btnline,var(--line));background:var(--btn,var(--paper));color:var(--btnfg,var(--ink));cursor:pointer}' +
    '.fst button:disabled{opacity:.45;cursor:default}' +
    '.fst .gi-mpause{gap:5px;margin-left:4px}.fst .gi-mpause svg{width:12px;height:12px;fill:currentColor}' +
    '@media (max-width:600px){.fst .gi-mpause .lbl{display:none}}' +
    '.fst button[aria-pressed="true"]{background:var(--blue,#1565C0);border-color:var(--blue,#1565C0);color:var(--paper,#fff)}' +
    '.fst .fst-pct{font-size:12px;color:var(--muted);min-width:40px;text-align:center;font-variant-numeric:tabular-nums}' +
    '.fst .fst-a1{font-size:11px}.fst .fst-a2{font-size:15px}' +
    '.fst-hc svg text{font-weight:700}' +
    '.fst-hc svg text.fst-halo{paint-order:stroke;stroke:var(--paper,#fff);stroke-width:3.2px;stroke-linejoin:round;stroke-opacity:.92}' +
    '.fst-hc svg text.fst-dark{fill:var(--ink,#111)!important}' +
    '.fst-hc .pa-svg.pa-focus [data-p]:not(.on){opacity:.62!important}' +
    '.fst-hc svg [opacity="0.35"],.fst-hc svg [opacity=".35"]{opacity:.7}' +
    '@media (max-width:600px){.fst .fst-l{display:none}.fst{margin-right:0}}' +
    /* stepwise figures (physiology): description beside (wide) or right under (narrow) the diagram, large and scrollable */
    '.vz-full{--c-dim:.5}.vz-full.fst-hc{--c-dim:.7}' +
    '.vz-full.fst-capfig .fst-side{display:flex;flex-direction:column;min-height:0;overflow:auto;overscroll-behavior:contain;background:var(--paper)}' +
    '.vz-full.fst-capfig .fst-side>*{flex:none}' +
    '.vz-full.fst-capfig .fst-side .pcap{font-size:calc(16.5px * var(--fst-s,1));line-height:1.55;padding:14px 18px 16px;min-height:0;border:0;border-left:4px solid var(--h3,var(--accent,#2e6b4f));background:var(--wash);margin:6px 0}' +
    '.vz-full.fst-capfig .fst-side .pcap b{font-size:1.08em}.vz-full.fst-capfig .fst-side .pcap p{margin:6px 0 0}' +
    '.vz-full.fst-capfig .fst-side .pfig-ctrl{border-top:0}' +
    /* anatomy: the structure description (figcaption) */
    '.vz-full.fst-capfig .fst-side>figcaption{zoom:var(--fst-s,1);font-size:16px;line-height:1.55;padding:12px 14px;margin:0 0 8px;border-left:4px solid var(--h3,var(--accent,#2e6b4f));background:var(--wash,transparent)}' +
    '.vz-full.fst-capfig .fst-side>figcaption:empty,.vz-full.fst-capfig .fst-side>figcaption:not(:has(*:not(:empty))){display:none}' +
    '.vz-full.fst-capfig .fst-side>.anat-legend{margin:0}' +
    /* visual pathway player: step buttons, then the description, then modes and paths */
    '.vp-fs .vp-fspanel>.vp-ctrl{order:1}.vp-fs .vp-fspanel>.vp-side{order:2}.vp-fs .vp-fspanel>.vp-top{order:3;position:static}' +
    '.vp-fs .vp-fspanel>.vp-road{order:4}.vp-fs .vp-fspanel>.vp-paths{order:5}.vp-fs .vp-fspanel>.vp-sliders{order:6}' +
    '.vp-fs .vp-fspanel>.vp-side{border-bottom:1px solid var(--line)}' +
    '.vp-fs .vp-fspanel>.vp-side>*{zoom:var(--fst-s,1)}.vp-fs .vp-fspanel .vp-now{font-size:16.5px}' +
    /* drag handle between the diagram and the text panel */
    '.fst-split{position:relative;flex:none;touch-action:none;user-select:none;-webkit-user-select:none;cursor:col-resize;min-width:14px;min-height:14px;background:transparent;outline:none;z-index:2}' +
    '.fst-split::before{content:"";position:absolute;background:var(--line);top:0;bottom:0;left:50%;width:1px;transform:translateX(-50%)}' +
    '.fst-split::after{content:"";position:absolute;left:50%;top:50%;width:6px;height:44px;margin:-22px 0 0 -3px;border-radius:4px;background:var(--muted);opacity:.55;transition:opacity .15s,background .15s}' +
    '.fst-split.fst-v{cursor:row-resize}' +
    '.fst-split.fst-v::before{left:0;right:0;top:50%;bottom:auto;width:auto;height:1px;transform:translateY(-50%)}' +
    '.fst-split.fst-v::after{width:44px;height:6px;margin:-3px 0 0 -22px}' +
    '.fst-split:hover::after,.fst-split.fst-drag::after{opacity:1;background:var(--blue,#1565C0)}' +
    '.fst-split:focus-visible::after{opacity:1;background:var(--blue,#1565C0);box-shadow:0 0 0 3px color-mix(in srgb,var(--blue,#1565C0) 30%,transparent)}' +
    'html.fst-dragging,html.fst-dragging *{cursor:inherit!important;user-select:none!important}' +
    'html.fst-dragging.fst-dh{cursor:col-resize!important}html.fst-dragging.fst-dv{cursor:row-resize!important}' +
    /* visual player */
    '.vp-player.vp-fs.fst-split-on{grid-template-columns:minmax(0,1fr) 14px var(--fst-pw,clamp(290px,30vw,380px))}' +
    '.vp-player.vp-fs.fst-split-on>.vp-fspanel{border-left:0}' +
    '@media (max-width:700px),(max-aspect-ratio:4/5){.vp-player.vp-fs.fst-split-on{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) 14px minmax(0,var(--fst-ph,48%))}.vp-player.vp-fs.fst-split-on>.vp-fspanel{border-top:0}}' +
    /* pharmacology atlas */
    '.pa-app.pa-fs.fst-split-on>.pa-stage{column-gap:0;row-gap:0;grid-template-columns:minmax(0,1fr) 14px var(--fst-pw,minmax(300px,380px))}' +
    '@media (max-width:1000px){.pa-app.pa-fs.fst-split-on>.pa-stage{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) 14px minmax(0,var(--fst-ph,40%))}}' +
    /* pharmacology atlas: the detail panel */
    '.pa-app.pa-fs .pa-panel-html>*{zoom:var(--fst-s,1)}' +
    '@media (min-width:900px){' +
      '.vz-full.fst-capfig{display:grid!important;grid-template-columns:minmax(0,1fr) 14px var(--fst-pw,clamp(320px,31vw,480px));grid-template-rows:auto auto minmax(0,1fr);column-gap:0}' +
      '.vz-full.fst-capfig>*{grid-column:1/-1}' +
      '.vz-full.fst-capfig>.vz-t{grid-column:1;grid-row:3;min-height:0}' +
      '.vz-full.fst-capfig>.fst-split{grid-column:2;grid-row:3}' +
      '.vz-full.fst-capfig>.fst-side{grid-column:3;grid-row:3;padding-left:8px}' +
      '.vz-full.fst-capfig .vz-t:not(.vz-zoomed)>svg{max-height:100%}' +
    '}' +
    '@media (max-width:899.98px){' +
      '.vz-full.fst-capfig{overflow:hidden!important}' +
      '.vz-full.fst-capfig>.vz-t{flex:1 1 auto;min-height:28dvh}' +
      '.vz-full.fst-capfig>.fst-side{flex:0 1 auto;max-height:52dvh}' +
      '.vz-full.fst-capfig.fst-sized>.fst-side{flex:none;height:var(--fst-ph);max-height:none}' +
      '.vz-full.fst-capfig .vz-t:not(.vz-zoomed)>svg{max-height:100%}' +
    '}';
  document.head.appendChild(css);

  /* ---------- colour helpers (for the contrast mode) ---------- */
  function rgb(c) { var m = /rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)(?:[, /]+([\d.]+))?/.exec(c || ''); return m ? [+m[1], +m[2], +m[3], m[4] == null ? 1 : +m[4]] : null; }
  function lum(c) { var a = c.slice(0, 3).map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2]; }
  function ratio(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function pageBg(el) {
    for (var e = el; e && e.nodeType === 1; e = e.parentElement) { var c = rgb(getComputedStyle(e).backgroundColor); if (c && c[3] > 0.5) return c; }
    return rgb(getComputedStyle(document.body).backgroundColor) || [255, 255, 255, 1];
  }

  /* ---------- applying to one full-screen container ---------- */
  var SKIP = '.pa-pt text, .pa-ion text, .fst text';
  function texts(box) { return Array.prototype.filter.call(box.querySelectorAll('svg text, svg tspan[font-size], svg tspan[style*="font-size"]'), function (t) { return !t.closest('.pa-pt, .pa-ion, .vz-bar, .pa-zbar, .fst'); }); }
  function applyTo(box) {
    var bg = pageBg(box);
    box.classList.toggle('fst-hc', st.hc);
    box.style.setProperty('--fst-s', st.scale);
    texts(box).forEach(function (t) {
      if (t.__fs0 == null) { t.__fsInline = t.style.fontSize; t.__fs0 = parseFloat(getComputedStyle(t).fontSize) || 0; }
      if (t.__fs0) { if (st.scale === 1) t.style.fontSize = t.__fsInline; else t.style.fontSize = (t.__fs0 * st.scale).toFixed(2) + 'px'; }
      if (t.tagName.toLowerCase() !== 'text') return;
      t.classList.remove('fst-halo', 'fst-dark');
      if (!st.hc) return;
      var f = rgb(getComputedStyle(t).fill);
      if (!f) return;
      var r = ratio(f, bg);
      if (r >= 4.5) t.classList.add('fst-halo');
      else if (r >= 1.5) t.classList.add('fst-dark', 'fst-halo');   /* grey or faint label on the background */
      /* r < 1.5: light text drawn on a coloured shape: leave it */
    });
    fitViewBox(box);
  }
  /* Larger labels can run past the drawing's edge and be clipped by the viewBox: widen it just enough.
     Not for the pharmacology atlas, whose zoom rewrites its own viewBox. */
  function figSvgs(box) { return Array.prototype.filter.call(box.querySelectorAll('svg[viewBox]'), function (s) { return !s.parentNode.closest('svg') && !s.classList.contains('pa-svg') && !s.closest('button, .vz-bar, .fst') && s.querySelector('text'); }); }
  function fitViewBox(box) {
    figSvgs(box).forEach(function (svg) {
      var cur = svg.getAttribute('viewBox');
      if (svg.__fsVBset !== cur) svg.__fsVBorig = cur;          /* the page drew (or redrew) it: adopt its own viewBox */
      var o = svg.__fsVBorig.split(/[\s,]+/).map(Number);
      if (o.length !== 4 || o.some(isNaN)) return;
      var nv = svg.__fsVBorig;
      if (st.scale > 1) {
        var m = svg.getScreenCTM(); if (!m) return; m = m.inverse();
        var x0 = o[0], y0 = o[1], x1 = o[0] + o[2], y1 = o[1] + o[3], pad = Math.max(o[2], o[3]) * 0.012;
        svg.querySelectorAll('text').forEach(function (t) {
          if (t.closest('.pa-pt, .pa-ion')) return;
          var r = t.getBoundingClientRect(); if (!r.width) return;
          [[r.left, r.top], [r.right, r.bottom]].forEach(function (c) {
            var p = svg.createSVGPoint(); p.x = c[0]; p.y = c[1]; p = p.matrixTransform(m);
            x0 = Math.min(x0, p.x - pad); y0 = Math.min(y0, p.y - pad); x1 = Math.max(x1, p.x + pad); y1 = Math.max(y1, p.y + pad);
          });
        });
        nv = [x0, y0, x1 - x0, y1 - y0].map(function (n) { return +n.toFixed(1); }).join(' ');
      }
      if (nv !== cur) svg.setAttribute('viewBox', nv);
      svg.__fsVBset = nv;
    });
  }
  function restoreViewBox(box) {
    figSvgs(box).forEach(function (svg) {
      if (svg.__fsVBorig && svg.getAttribute('viewBox') === svg.__fsVBset) svg.setAttribute('viewBox', svg.__fsVBorig);
      svg.__fsVBorig = svg.__fsVBset = null;
    });
  }
  function restore(box) {
    restoreViewBox(box);
    box.classList.remove('fst-hc');
    box.style.removeProperty('--fst-s');
    texts(box).forEach(function (t) {
      if (t.__fs0 != null) { t.style.fontSize = t.__fsInline || ''; t.__fs0 = null; }
      t.classList.remove('fst-halo', 'fst-dark');
    });
  }

  /* ---------- toolbar group ---------- */
  /* where the group goes: pharmacology = beside the zoom bar inside the (wrapping) caption row; shell = start of .vz-bar */
  function slotFor(box) {
    /* surgical anatomy side-by-side full screen: the shared header bar */
    var hb = box.querySelector(':scope > .anat-fs2bar');
    if (hb) return { parent: hb, before: hb.querySelector('.anat-fs2one') };
    var fsb = box.querySelector('.pa-fsbtn');
    if (fsb) { var zb = fsb.parentNode; return { parent: zb.parentNode, before: zb }; }
    var vb = box.querySelector('.vz-bar');
    return vb ? { parent: vb, before: vb.firstChild } : null;
  }
  function sync(group) {
    var i = STEPS.indexOf(st.scale);
    group.querySelector('.fst-pct').textContent = Math.round(st.scale * 100) + '%';
    group.querySelector('.fst-dn').disabled = i <= 0;
    group.querySelector('.fst-up').disabled = i >= STEPS.length - 1;
    group.querySelector('.fst-hcb').setAttribute('aria-pressed', String(st.hc));
  }
  /* full screen hides the page's Motion switch, so every animated view keeps a Pause control in reach */
  var IC_P = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z"/></svg>';
  var IC_R = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2l10 6-10 6z"/></svg>';
  function vis(el) { return !!el && !el.closest('[hidden]') && el.getClientRects().length > 0; }
  function motion(box, g) {
    var old = g.querySelector('.fst-mot');
    var own = box.querySelector('.gi-mpause:not(.fst-mot), .pa-anim-play');
    if (own && vis(own)) { if (old) old.remove(); return; }
    /* pharmacology: the diagram's own "Physiology in motion" / "Watch it work" bar sits outside the full-screen box */
    var app = box.closest('[id$="-app"]'), bar = app && app.querySelector('.pa-anim-bar:not([hidden]) .pa-anim-play');
    if (bar) {
      if (!old || !old.classList.contains('fst-proxy')) {
        if (old) old.remove();
        old = document.createElement('button'); old.type = 'button'; old.className = 'gi-mpause fst-mot fst-proxy';
        old.addEventListener('click', function () {
          var b2 = app.querySelector('.pa-anim-bar:not([hidden]) .pa-anim-play'); if (b2) b2.click();
          setTimeout(function () { motion(box, g); }, 0);
        });
        g.appendChild(old);
      }
      var run = bar.getAttribute('aria-pressed') === 'true';
      old.innerHTML = (run ? IC_P : IC_R) + '<span class="lbl">' + (run ? 'Pause' : 'Play') + '</span>';
      old.setAttribute('aria-label', run ? 'Pause the animation' : 'Play the animation');
      old.setAttribute('aria-pressed', String(!run));
      return;
    }
    if (old && old.classList.contains('fst-proxy')) { old.remove(); old = null; }
    if (!window.GIAnim || !GIAnim.animated(box)) { if (old) old.remove(); return; }
    if (!old) { old = GIAnim.pauseButton(box); old.classList.add('fst-mot'); g.appendChild(old); }
  }
  function ensureGroup(box) {
    var sl = slotFor(box); if (!sl) return null;
    var g = sl.parent.querySelector(':scope > .fst');
    if (g) { g.hidden = false; sync(g); motion(box, g); return g; }
    g = document.createElement('div'); g.className = 'fst'; g.setAttribute('role', 'group'); g.setAttribute('aria-label', 'Label text size and contrast');
    g.innerHTML = '<span class="fst-l" aria-hidden="true">Text</span>' +
      '<button type="button" class="fst-dn" aria-label="Smaller text"><span class="fst-a1">A</span>−</button>' +
      '<span class="fst-pct" aria-live="polite"></span>' +
      '<button type="button" class="fst-up" aria-label="Larger text"><span class="fst-a2">A</span>+</button>' +
      '<button type="button" class="fst-hcb" aria-pressed="false" aria-label="High-contrast labels">Contrast</button>';
    sl.parent.insertBefore(g, sl.before);
    function step(d) { var i = STEPS.indexOf(st.scale); i = Math.max(0, Math.min(STEPS.length - 1, i + d)); st.scale = STEPS[i]; save(); refreshAll(); }
    g.querySelector('.fst-dn').addEventListener('click', function () { step(-1); });
    g.querySelector('.fst-up').addEventListener('click', function () { step(1); });
    g.querySelector('.fst-hcb').addEventListener('click', function () { st.hc = !st.hc; save(); refreshAll(); });
    sync(g);
    motion(box, g);
    return g;
  }

  /* ---------- stepwise figures: move controls + description into a side panel while full screen ---------- */
  function capLayout(box) {
    if (!box.classList.contains('vz-full') || box.__fstOrig) return;
    var cap = box.querySelector(':scope > .pcap, :scope > figcaption'), wrap = box.querySelector(':scope > .vz-t');
    if (!cap || !wrap) return;
    var kids = Array.prototype.slice.call(box.children), after = kids.slice(kids.indexOf(wrap) + 1).filter(function (n) { return n.tagName !== 'SCRIPT' && !n.hidden; });
    box.__fstOrig = kids;
    var side = document.createElement('div'); side.className = 'fst-side';
    var ctrl = after.filter(function (n) { return n.classList.contains('pfig-ctrl'); });
    var rest = after.filter(function (n) { return n !== cap && ctrl.indexOf(n) < 0; });
    ctrl.concat([cap], rest).forEach(function (n) { side.appendChild(n); });
    box.appendChild(side);
    box.classList.add('fst-capfig');
    requestAnimationFrame(function () { window.dispatchEvent(new Event('resize')); });   /* let the zoom code refit the drawing */
  }
  function capUnlayout(box) {
    var orig = box.__fstOrig; if (!orig) return;
    var side = box.querySelector(':scope > .fst-side'), ref = null;
    for (var i = orig.length - 1; i >= 0; i--) { if (orig[i].parentNode !== box) box.insertBefore(orig[i], ref); ref = orig[i]; }
    if (side) side.remove();
    box.classList.remove('fst-capfig');
    box.__fstOrig = null;
  }

  /* ---------- resizable text panel ---------- */
  var PKEY = 'gi-fs-pane', pane = {};
  try { pane = JSON.parse(localStorage.getItem(PKEY) || '{}') || {}; } catch (e) { pane = {}; }
  function savePane() { try { localStorage.setItem(PKEY, JSON.stringify(pane)); } catch (e) {} }
  /* {host: grid/flex container, fig: diagram element, panel: text panel, cls: element that carries the size variables} */
  function splitParts(box) {
    var c = box.classList;
    if (c.contains('fst-capfig')) return { host: box, fig: box.querySelector(':scope > .vz-t'), panel: box.querySelector(':scope > .fst-side'), cls: box };
    if (c.contains('vp-player')) return { host: box, fig: box.querySelector(':scope > .vp-body'), panel: box.querySelector(':scope > .vp-fspanel'), cls: box };
    if (c.contains('pa-app')) { var stg = box.querySelector(':scope > .pa-stage'); if (!stg) return null;
      return { host: stg, fig: stg.querySelector(':scope > .pa-figure'), panel: stg.querySelector(':scope > .pa-panel-html'), cls: box }; }
    return null;
  }
  function sideBySide(pp) { var f = pp.fig.getBoundingClientRect(), q = pp.panel.getBoundingClientRect(); return q.left >= f.right - 2; }
  function applyPane(box) {
    var pp = box.__fstSplit; if (!pp) return;
    var st2 = pp.cls.style;
    if (pane.w) st2.setProperty('--fst-pw', (pane.w * 100).toFixed(2) + '%'); else st2.removeProperty('--fst-pw');
    if (pane.h) st2.setProperty('--fst-ph', (pane.h * 100).toFixed(2) + '%'); else st2.removeProperty('--fst-ph');
    pp.cls.classList.toggle('fst-sized', !!pane.h);
    orient(box);
  }
  function orient(box) {
    var pp = box.__fstSplit; if (!pp || !pp.el.isConnected) return;
    var h = sideBySide(pp);
    pp.el.classList.toggle('fst-v', !h);
    pp.el.setAttribute('aria-orientation', h ? 'vertical' : 'horizontal');
    var hb = pp.host.getBoundingClientRect(), pb = pp.panel.getBoundingClientRect();
    var frac = h ? pb.width / (hb.width || 1) : pb.height / (hb.height || 1);
    pp.el.setAttribute('aria-valuenow', Math.round(frac * 100));
  }
  var rzPend = false;
  function nudgeLayout() { if (rzPend) return; rzPend = true; requestAnimationFrame(function () { rzPend = false; window.dispatchEvent(new Event('resize')); }); }
  function ensureSplit(box) {
    var pp = splitParts(box); if (!pp || !pp.fig || !pp.panel) return;
    var el = box.__fstSplit && box.__fstSplit.el;
    if (!el) {
      el = document.createElement('div'); el.className = 'fst-split'; el.tabIndex = 0;
      el.setAttribute('role', 'separator'); el.setAttribute('aria-label', 'Resize the text panel (drag, or use the arrow keys; double-click to reset)');
      el.setAttribute('aria-valuemin', '15'); el.setAttribute('aria-valuemax', '80');
      wireSplit(box, el);
    }
    pp.el = el; box.__fstSplit = pp;
    if (el.parentNode !== pp.host || el.nextElementSibling !== pp.panel) pp.host.insertBefore(el, pp.panel);
    pp.cls.classList.add('fst-split-on');
    applyPane(box);
  }
  function removeSplit(box) {
    var pp = box.__fstSplit; if (!pp) return;
    if (pp.el.parentNode) pp.el.parentNode.removeChild(pp.el);
    pp.cls.classList.remove('fst-split-on', 'fst-sized');
    pp.cls.style.removeProperty('--fst-pw'); pp.cls.style.removeProperty('--fst-ph');
    box.__fstSplit = null;
  }
  function setFrac(box, horiz, f) {
    if (horiz) pane.w = Math.max(0.15, Math.min(0.75, f)); else pane.h = Math.max(0.15, Math.min(0.8, f));
    applyPane(box); nudgeLayout();
  }
  function wireSplit(box, el) {
    var drag = null;
    el.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      var pp = box.__fstSplit; if (!pp) return;
      drag = { horiz: sideBySide(pp), id: e.pointerId };
      try { el.setPointerCapture(e.pointerId); } catch (x) {}
      el.classList.add('fst-drag');
      document.documentElement.classList.add('fst-dragging', drag.horiz ? 'fst-dh' : 'fst-dv');
      e.preventDefault();
    });
    el.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var r = box.__fstSplit.host.getBoundingClientRect();
      setFrac(box, drag.horiz, drag.horiz ? (r.right - e.clientX) / r.width : (r.bottom - e.clientY) / r.height);
    });
    function end() {
      if (!drag) return; drag = null; el.classList.remove('fst-drag');
      document.documentElement.classList.remove('fst-dragging', 'fst-dh', 'fst-dv');
      savePane(); nudgeLayout();
    }
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end); el.addEventListener('lostpointercapture', end);
    el.addEventListener('dblclick', function () { var h = sideBySide(box.__fstSplit); if (h) delete pane.w; else delete pane.h; savePane(); applyPane(box); nudgeLayout(); });
    el.addEventListener('keydown', function (e) {
      var pp = box.__fstSplit; if (!pp) return;
      var h = sideBySide(pp), hb = pp.host.getBoundingClientRect(), pb = pp.panel.getBoundingClientRect();
      var cur = h ? pb.width / hb.width : pb.height / hb.height, d = e.shiftKey ? 0.1 : 0.04, k = e.key;
      /* arrows toward the diagram make the text panel bigger */
      var grow = h ? (k === 'ArrowLeft') : (k === 'ArrowUp'), shrink = h ? (k === 'ArrowRight') : (k === 'ArrowDown');
      if (grow || shrink) { setFrac(box, h, cur + (grow ? d : -d)); savePane(); e.preventDefault(); }
      else if (k === 'Home' || k === 'End') { setFrac(box, h, k === 'Home' ? 0.8 : 0.15); savePane(); e.preventDefault(); }
    });
  }
  window.addEventListener('resize', function () { active.forEach(function (a) { orient(a.box); }); });

  /* ---------- tracking which containers are full screen ---------- */
  var active = [];   /* {box, mo} */
  function isFull(el) { var c = el.classList; return c.contains('vz-full') || (c.contains('pa-app') && c.contains('pa-fs')) || (c.contains('vp-player') && c.contains('vp-fs')) || (c.contains('anat-stage') && c.contains('anat-fs2')); }
  function refreshAll() { active.forEach(function (a) { var g = ensureGroup(a.box); if (g) sync(g); applyTo(a.box); }); }
  function enter(box) {
    if (active.some(function (a) { return a.box === box; })) return;
    capLayout(box);
    var a = { box: box, pend: false };
    a.mo = new MutationObserver(function (list) {
      if (a.pend) return;
      /* ignore our own style/class writes on <text> */
      if (!list.some(function (m) { return m.type === 'childList'; })) return;
      a.pend = true;
      requestAnimationFrame(function () { a.pend = false; if (active.indexOf(a) >= 0) { ensureGroup(box); ensureSplit(box); applyTo(box); } });
    });
    a.mo.observe(box, { childList: true, subtree: true });
    active.push(a);
    ensureGroup(box);
    ensureSplit(box);
    requestAnimationFrame(function () { applyTo(box); orient(box); });
  }
  function leave(box) {
    active = active.filter(function (a) { if (a.box !== box) return true; a.mo.disconnect(); return false; });
    restore(box);
    removeSplit(box);
    capUnlayout(box);
    var sl = slotFor(box), g = sl && sl.parent.querySelector(':scope > .fst');
    if (g) g.hidden = true;
  }
  function check(el) { if (isFull(el)) enter(el); else if (active.some(function (a) { return a.box === el; })) leave(el); }
  new MutationObserver(function (list) {
    list.forEach(function (m) { if (m.target.nodeType === 1 && (m.target.classList.contains('vz-full') || m.target.classList.contains('pa-app') || m.target.classList.contains('vp-player') || m.target.classList.contains('anat-stage') || active.some(function (a) { return a.box === m.target; }))) check(m.target); });
  }).observe(document.body, { attributes: true, attributeFilter: ['class'], subtree: true });
  /* theme changes alter colours: recompute the contrast classes */
  new MutationObserver(function () { if (active.length) refreshAll(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  window.GIFsText = { state: st, refresh: refreshAll };
})();
