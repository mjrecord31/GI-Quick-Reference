/*
  Site-wide animation switch (all pages)
  ======================================
  Adds a "Motion" on/off button beside the colour-theme buttons. When motion is off:
    - CSS animations are frozen (html.gi-anim-off)
    - SVG (SMIL) animations are paused, including diagrams redrawn later
  The choice is remembered on this device (localStorage 'gi-anim'). With no saved choice,
  motion starts off when the device asks for reduced motion.
  Other scripts can read window.GIAnim.on() and listen for the 'gi-anim' event on document.
*/
(function () {
  'use strict';
  var KEY = 'gi-anim', root = document.documentElement;
  var on = true;
  try {
    var sv = localStorage.getItem(KEY);
    if (sv === 'off') on = false;
    else if (sv !== 'on' && window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) on = false;
  } catch (e) {}

  var css = document.createElement('style');
  css.textContent =
    'html.gi-anim-off *:not([data-anim-local="play"] *),html.gi-anim-off *:not([data-anim-local="play"] *)::before,html.gi-anim-off *:not([data-anim-local="play"] *)::after{animation-play-state:paused!important}' +
    '.ux-anim{display:inline-flex;border:1px solid var(--btnline,var(--line));border-radius:999px;overflow:hidden;background:var(--btn,var(--paper));margin-left:6px;flex:none}' +
    '.ux-anim button{font:inherit;font-size:13px;font-weight:700;border:0;background:transparent;color:var(--btnfg,var(--ink));padding:6px 11px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;white-space:nowrap}' +
    '.ux-anim button[aria-pressed="true"]{background:var(--blue,#1565C0);color:var(--paper,#fff)}' +
    '.ux-anim svg{width:15px;height:15px;flex:none}' +
    '@media (max-width:600px){.ux-anim .ux-anim-l{display:none}.ux-anim button{padding:6px 10px}}';
  document.head.appendChild(css);

  var IC_ON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h3l3-7 4 14 3-7h5"/></svg>';
  var IC_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 12h18"/><path d="M9 7v10M15 7v10"/></svg>';

  function pauseAll() { if (on) return; document.querySelectorAll('svg:not([data-anim-local="play"])').forEach(function (s) { try { s.pauseAnimations(); } catch (e) {} }); }
  function apply() {
    root.classList.toggle('gi-anim-off', !on);
    document.querySelectorAll('.ux-anim button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(on));
      b.setAttribute('aria-label', on ? 'Animations on. Turn animations off' : 'Animations off. Turn animations on');
      b.innerHTML = (on ? IC_ON : IC_OFF) + '<span class="ux-anim-l">Motion ' + (on ? 'on' : 'off') + '</span>';
    });
    if (on) {
      /* resume diagrams that are not paused by their own controls */
      document.querySelectorAll('svg').forEach(function (s) {
        if (s.closest('.vp-paused') || s.__userPaused) return;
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
  }
  /* diagrams redraw themselves: keep new animations paused while motion is off */
  var pend = false;
  new MutationObserver(function () {
    if (on || pend) return; pend = true;
    requestAnimationFrame(function () { pend = false; pauseAll(); });
  }).observe(document.documentElement, { childList: true, subtree: true });

  root.classList.toggle('gi-anim-off', !on);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(build, 0); });
  else setTimeout(build, 0);
  window.GIAnim = { on: function () { return on; } };
})();
