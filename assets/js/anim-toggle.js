/*
  Site-wide animation switch (all pages)
  ======================================
  Adds a "Motion" on/off button beside the colour-theme buttons. When motion is off:
    - CSS animations are frozen (html.gi-anim-off)
    - SVG (SMIL) animations are paused, including diagrams redrawn later
  Motion starts OFF (every diagram paused, each with its own Play button). Turning it on is
  remembered on this device (localStorage 'gi-anim2'), except when the device asks for reduced motion.
  Other scripts can read window.GIAnim.on() and listen for the 'gi-anim' event on document.
*/
(function () {
  'use strict';
  /* animations start paused: each diagram has its own Play / Pause button, and the page switch
     ("Motion") turns autoplay on for every diagram. New key so earlier saved choices reset to paused. */
  var KEY = 'gi-anim2', root = document.documentElement;
  var on = false;
  try {
    if (localStorage.getItem(KEY) === 'on' && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) on = true;
  } catch (e) {}

  var css = document.createElement('style');
  css.textContent =
    'html.gi-anim-off *:not([data-anim-local="play"] *),html.gi-anim-off *:not([data-anim-local="play"] *)::before,html.gi-anim-off *:not([data-anim-local="play"] *)::after{animation-play-state:paused!important}' +
    '.ux-anim{display:inline-flex;border:1px solid var(--btnline,var(--line));border-radius:999px;overflow:hidden;background:var(--btn,var(--paper));margin-left:6px;flex:none}' +
    '.ux-anim button{font:inherit;font-size:13px;font-weight:700;border:0;background:transparent;color:var(--btnfg,var(--ink));padding:6px 11px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;white-space:nowrap}' +
    '.ux-anim button[aria-pressed="true"]{background:var(--blue,#1565C0);color:var(--paper,#fff)}' +
    '.ux-anim svg{width:15px;height:15px;flex:none}' +
    '@media (max-width:600px){.ux-anim .ux-anim-l{display:none}.ux-anim button{padding:6px 10px}}' +
    '[data-motion="paused"] *,[data-motion="paused"] *::before,[data-motion="paused"] *::after,svg[data-anim-paused] *{animation-play-state:paused!important}' +
    '.gi-mpause-hd{font:inherit;font-size:13px;font-weight:600;border:1px solid var(--btnline,var(--line));background:var(--btn,var(--paper));color:var(--btnfg,var(--ink));border-radius:999px;padding:5px 12px;cursor:pointer}.gi-mpause-hd:hover{background:var(--hover,var(--soft))}' +
    '.gi-mpause{display:inline-flex!important;align-items:center;gap:5px}button.gi-mpause svg{width:13px!important;height:13px!important;min-width:0!important;max-width:none;fill:currentColor;flex:none;display:inline-block}';
  document.head.appendChild(css);

  var IC_PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';
  var IC_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>';
  var IC_ON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h3l3-7 4 14 3-7h5"/></svg>';
  var IC_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 12h18"/><path d="M9 7v10M15 7v10"/></svg>';

  function pauseAll() {
    document.querySelectorAll(on ? '[data-motion="paused"] svg' : 'svg').forEach(function (s) {
      if (!on && s.closest('[data-anim-local="play"]')) return;
      try { s.pauseAnimations(); } catch (e) {}
    });
  }
  function apply() {
    root.classList.toggle('gi-anim-off', !on);
    document.querySelectorAll('.ux-anim button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(on));
      b.setAttribute('aria-label', on ? 'Animations play automatically. Pause all animations' : 'Animations paused. Play all animations');
      b.innerHTML = (on ? IC_PAUSE : IC_PLAY) + '<span class="ux-anim-l">' + (on ? 'Pause all' : 'Play all') + '</span>';
    });
    /* a site-wide change overrides each figure's own pause / play */
    locals.forEach(function (c) { c.__gm = null; mark(c); });
    if (on) {
      /* resume diagrams that are not paused by their own controls */
      document.querySelectorAll('svg').forEach(function (s) {
        if (s.closest('.vp-paused') || s.closest('[data-motion="paused"]') || s.__userPaused) return;
        try { s.unpauseAnimations(); } catch (e) {}
      });
    } else pauseAll();
    try { document.dispatchEvent(new CustomEvent('gi-anim', { detail: { on: on } })); } catch (e) {}
  }
  function build() {
    document.querySelectorAll('.pagetabs').forEach(function (nav) {
      if (nav.querySelector('.ux-anim')) return;
      var g = document.createElement('div'); g.className = 'ux-anim'; g.setAttribute('role', 'group'); g.setAttribute('aria-label', 'Animations');
      var b = document.createElement('button'); b.type = 'button';
      b.addEventListener('click', function () { on = !on; try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch (e) {} apply(); });
      g.appendChild(b);
      var th = nav.querySelector('.ux-theme');
      if (th && th.nextSibling) nav.insertBefore(g, th.nextSibling); else nav.appendChild(g);
    });
    apply();
    figButtons();
  }
  /* ---------- per-figure Pause / Play motion button ----------
     c.__gm: null = follow the site-wide switch, 'paused' or 'play' = this figure's own choice */
  var locals = new Set();
  var IC_P = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z"/></svg>';
  var IC_R = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2l10 6-10 6z"/></svg>';
  function running(c) { return c.__gm ? c.__gm === 'play' : on; }
  function mark(c) {
    if (c.__gm === 'paused') c.setAttribute('data-motion', 'paused'); else c.removeAttribute('data-motion');
    if (c.__gm === 'play') c.setAttribute('data-anim-local', 'play'); else if (c.__gmLocal) c.removeAttribute('data-anim-local');
    c.__gmLocal = c.__gm === 'play';
    var run = running(c);
    (c.__gmBtns || []).forEach(function (b) {
      b.innerHTML = (run ? IC_P : IC_R) + '<span class="lbl">' + (run ? 'Pause animation' : 'Play animation') + '</span>';
      b.setAttribute('aria-label', run ? 'Pause the moving parts of this diagram' : 'Play the moving parts of this diagram');
      b.setAttribute('aria-pressed', String(!run));
    });
  }
  function setLocal(c, run) {
    c.__gm = run === on ? null : (run ? 'play' : 'paused');
    mark(c);
    c.querySelectorAll('svg').forEach(function (s) {
      if (!run) { try { s.pauseAnimations(); } catch (e) {} return; }
      if (s.__userPaused) return;
      try { s.unpauseAnimations(); } catch (e) {}
    });
  }
  /* returns a button that pauses / plays every animation inside container c */
  function pauseButton(c) {
    locals.add(c);
    c.__gmBtns = c.__gmBtns || [];
    var b = document.createElement('button'); b.type = 'button'; b.className = 'gi-mpause';
    b.addEventListener('click', function (e) { e.stopPropagation(); setLocal(c, !running(c)); });
    c.__gmBtns.push(b);
    if (!c.__gmHooked) {
      c.__gmHooked = true;
      /* the figure's own step Play button means "run it": start its animation too */
      c.addEventListener('click', function (e) {
        var t = e.target.closest && e.target.closest('.vp-play,.vp-mplay,[data-act="play"]');
        if (t && !running(c)) setTimeout(function () { setLocal(c, true); }, 0);
      }, true);
    }
    mark(c);
    return b;
  }
  function animated(el) {
    if (el.querySelector('animate,animateMotion,animateTransform')) return true;
    try { return el.getAnimations({ subtree: true }).some(function (a) { return a.effect && a.effect.getComputedTiming().iterations === Infinity; }); } catch (e) { return false; }
  }
  /* built-in figure types */
  function figButtons() {
    document.querySelectorAll('.pfig').forEach(function (f) {
      if (f.querySelector('.gi-mpause') || !animated(f)) return;
      var ctl = f.querySelector('.pfig-ctrl'), b = pauseButton(f);
      if (ctl) { var ref = ctl.querySelector('[data-act="reset"]'); ref && ref.nextSibling ? ctl.insertBefore(b, ref.nextSibling) : ctl.appendChild(b); return; }
      /* figures without step controls: the button goes in the title bar */
      var hd = f.querySelector('.pfig-head'); b.classList.add('gi-mpause-hd');
      if (hd) hd.appendChild(b); else f.insertBefore(b, f.firstChild);
    });
    document.querySelectorAll('.vp-player').forEach(function (pl) {
      var ctl = pl.querySelector('.vp-ctrl'); if (!ctl || ctl.querySelector('.gi-mpause')) return;
      var b = pauseButton(pl), pp = ctl.querySelector('[data-act="next"]');
      pp && pp.nextSibling ? ctl.insertBefore(b, pp.nextSibling) : ctl.appendChild(b);
    });
  }

  /* diagrams redraw themselves: keep new animations paused while motion is off (site-wide or per figure) */
  var pend = false;
  new MutationObserver(function () {
    if (pend || (on && !document.querySelector('[data-motion="paused"]'))) return; pend = true;
    requestAnimationFrame(function () { pend = false; pauseAll(); });
  }).observe(document.documentElement, { childList: true, subtree: true });

  root.classList.toggle('gi-anim-off', !on);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(build, 0); });
  else setTimeout(build, 0);
  window.addEventListener('load', function () { setTimeout(figButtons, 50); });
  window.GIAnim = { on: function () { return on; }, pauseButton: pauseButton, animated: animated, running: running };
})();
