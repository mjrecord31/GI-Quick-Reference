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

  /* Tables wider than the screen: show a 'swipe' hint above them (phone layout only) */
  var IC_SWIPE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  function checkWrap(w) {
    var hint = w.previousElementSibling && w.previousElementSibling.classList.contains('mb-swipe') ? w.previousElementSibling : null;
    var wide = mq.matches && w.clientWidth > 0 && w.scrollWidth > w.clientWidth + 4;
    if (wide && !hint) {
      hint = document.createElement('div'); hint.className = 'mb-swipe';
      hint.innerHTML = IC_SWIPE + '<span>Swipe for more columns</span>';
      w.parentNode.insertBefore(hint, w);
      w.addEventListener('scroll', function () {
        var h = w.previousElementSibling;
        if (h && h.classList.contains('mb-swipe')) h.classList.toggle('done', w.scrollLeft + w.clientWidth >= w.scrollWidth - 4);
      }, { passive: true });
    } else if (!wide && hint) hint.parentNode.removeChild(hint);
  }
  /* Mark short cells so mobile.css keeps them on one line */
  document.querySelectorAll('.tablewrap td, .tablewrap th').forEach(function (c) {
    var t = c.textContent.replace(/\s+/g, ' ').trim();
    if (t.length && (t.length <= 12 || /^[<>≤≥~±]?\s?[\d.,–-]+\s?\S{0,6}$/.test(t))) c.classList.add('mb-nw');
  });
  /* Wrap each comparison sign + number in a span that mobile.css keeps unbroken.
     Runs only in the phone layout, so the desktop page is untouched; text content is unchanged. */
  var glued = false;
  function glueSigns() {
    if (glued || !mq.matches) return; glued = true;
    var main = document.querySelector('main'); if (!main) return;
    var re = /[<>≤≥]\s?[~±]?\d(?:[\d.,]*\d)?(?:[–-]\d(?:[\d.,]*\d)?)?(?:\s?(?:%|×))?/g;
    var w = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!/[<>≤≥]\s?[~±]?\d/.test(n.data)) return NodeFilter.FILTER_REJECT;
        var p = n.parentElement;
        if (!p || p.closest('svg, script, style, textarea, input, select, .mb-keep, .gs')) return NodeFilter.FILTER_REJECT;
        /* in a flex or grid box each text piece would become its own item and change the layout */
        if (/flex|grid/.test(getComputedStyle(p).display)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach(function (n) {
      var t = n.data, last = 0, m, frag = document.createDocumentFragment(); re.lastIndex = 0;
      while ((m = re.exec(t))) {
        if (m.index > last) frag.appendChild(document.createTextNode(t.slice(last, m.index)));
        var sp = document.createElement('span'); sp.className = 'mb-keep'; sp.textContent = m[0]; frag.appendChild(sp);
        last = m.index + m[0].length;
      }
      if (last < t.length) frag.appendChild(document.createTextNode(t.slice(last)));
      n.parentNode.replaceChild(frag, n);
    });
  }
  glueSigns();
  if (mq.addEventListener) mq.addEventListener('change', glueSigns); else if (mq.addListener) mq.addListener(glueSigns);

  var wraps = document.querySelectorAll('.tablewrap');
  if (wraps.length && window.ResizeObserver) {
    var ro = new ResizeObserver(function (es) { es.forEach(function (e) { checkWrap(e.target); }); });
    wraps.forEach(function (w) { ro.observe(w); });
  }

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
