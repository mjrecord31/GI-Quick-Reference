/* Phone layout helpers: menu drawer and back-to-top button.
   The buttons exist on every screen size but mobile.css shows them only at 980px and below. */
(function () {
  var mq = window.matchMedia('(max-width: 980px)');
  var root = document.documentElement;
  var aside = document.querySelector('.shell > aside');
  var wrap = document.querySelector('.gs-wrap');
  if (!aside || !wrap) return;
  if (!aside.id) aside.id = 'site-menu';

  var IC_MENU = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  var IC_UP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';

  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'mb-menu';
  btn.setAttribute('aria-controls', aside.id); btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = IC_MENU + '<span>Menu</span>';
  wrap.insertBefore(btn, wrap.firstChild);

  var close = document.createElement('button');
  close.type = 'button'; close.className = 'mb-close'; close.setAttribute('aria-label', 'Close menu'); close.innerHTML = '&times;';
  if (mq.matches) aside.insertBefore(close, aside.firstChild);

  var back = document.createElement('div'); back.className = 'mb-backdrop'; back.setAttribute('aria-hidden', 'true');
  document.body.appendChild(back);

  var top = document.createElement('button');
  top.type = 'button'; top.className = 'mb-top'; top.setAttribute('aria-label', 'Back to top'); top.innerHTML = IC_UP;
  document.body.appendChild(top);

  function setOpen(open) {
    root.classList.toggle('mb-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      aside.setAttribute('role', 'dialog'); aside.setAttribute('aria-modal', 'true'); aside.setAttribute('aria-label', 'Site menu');
      setTimeout(function () { close.focus({ preventScroll: true }); }, 60);
    } else {
      aside.removeAttribute('role'); aside.removeAttribute('aria-modal'); aside.removeAttribute('aria-label');
    }
  }
  btn.addEventListener('click', function () { setOpen(!root.classList.contains('mb-open')); });
  close.addEventListener('click', function () { setOpen(false); btn.focus(); });
  back.addEventListener('click', function () { setOpen(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && root.classList.contains('mb-open')) { setOpen(false); btn.focus(); }
  });
  /* Following a link in the drawer (a section or another page) closes it; expand/collapse buttons do not */
  aside.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (a && mq.matches && root.classList.contains('mb-open')) setTimeout(function () { setOpen(false); }, 0);
  });

  /* Leaving the phone layout (rotate, resize) restores the normal sidebar */
  function onChange() {
    if (!mq.matches) {
      setOpen(false); setTabsHidden(false);
      if (close.parentNode) close.parentNode.removeChild(close);
    } else if (!close.parentNode) {
      aside.insertBefore(close, aside.firstChild);
    }
    measure();
  }
  if (mq.addEventListener) mq.addEventListener('change', onChange); else if (mq.addListener) mq.addListener(onChange);

  /* Hide the page-tabs row while scrolling down; bring it back on any scroll up or near the top */
  var tabs = wrap.querySelector('.pagetabs');
  var lastY = window.scrollY, ticking = false;
  function measure() {
    if (!tabs) return;
    var gap = parseFloat(getComputedStyle(wrap).rowGap) || 0;
    root.style.setProperty('--mb-tabs-h', (tabs.offsetHeight + gap) + 'px');
  }
  function setTabsHidden(h) { root.classList.toggle('mb-tabs-hidden', !!h); }
  measure();
  window.addEventListener('resize', measure);
  function onScroll() {
    var y = window.scrollY, dy = y - lastY;
    top.classList.toggle('show', y > window.innerHeight * 1.5);
    if (!mq.matches || root.classList.contains('mb-open')) { setTabsHidden(false); lastY = y; return; }
    if (y < 80) setTabsHidden(false);
    else if (dy > 6) setTabsHidden(true);
    else if (dy < -6) setTabsHidden(false);
    if (Math.abs(dy) > 6 || y < 80) lastY = y;
  }
  window.addEventListener('scroll', function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () { onScroll(); ticking = false; });
  }, { passive: true });
  /* Keyboard focus on a tab or control brings the row back */
  if (tabs) tabs.addEventListener('focusin', function () { setTabsHidden(false); });
  top.addEventListener('click', function () {
    var smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
  });
})();
