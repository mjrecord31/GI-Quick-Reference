/* Sidebar focus: the "On this page" list follows what is being read.
   The open topic currently on screen is highlighted and its sections are shown;
   other topics fold back to a single line unless the reader expanded them with
   their own arrow. The sidebar scrolls to keep the current topic in view.
   Only acts on pages that list more than one topic. */
(function () {
  var nav = document.getElementById('nav');
  if (!nav) return;
  var items = Array.prototype.slice.call(nav.querySelectorAll('.navtopic[data-topic]'));
  if (items.length < 2) return;
  var aside = nav.closest('aside');
  var pairs = items.map(function (n) { return { nav: n, topic: document.getElementById(n.dataset.topic) }; })
    .filter(function (p) { return p.topic; });
  var current = null;
  var userOpened = new Set();
  var userClosed = new Set(); /* the current topic, folded by the reader's own arrow */

  function sub(n) { return n.querySelector('.subnav'); }
  function setSub(n, open) {
    var s = sub(n), b = n.querySelector('.navchev');
    if (!s || s.hidden === !open) return;
    s.hidden = !open;
    if (b) b.setAttribute('aria-expanded', String(open));
  }
  /* The reader's own arrow clicks are respected: a topic they opened stays open */
  items.forEach(function (n) {
    var b = n.querySelector('.navchev');
    if (b) b.addEventListener('click', function () {
      setTimeout(function () {
        var s = sub(n), open = s && !s.hidden;
        if (current && n === current.nav) { if (open) userClosed.delete(n); else userClosed.add(n); return; }
        if (open) userOpened.add(n); else userOpened.delete(n);
      }, 0);
    });
  });

  function isOpen(t) {
    var tg = t.querySelector('.topic-toggle');
    return tg ? tg.getAttribute('aria-expanded') === 'true' : true;
  }
  function keepInView(n) {
    if (!aside || aside.scrollHeight <= aside.clientHeight + 2) return;
    var a = aside.getBoundingClientRect(), r = n.getBoundingClientRect();
    var row = (n.querySelector('.navrow') || n).getBoundingClientRect();
    if (row.top < a.top + 60 || row.bottom > a.bottom - 40) {
      aside.scrollTop += row.top - a.top - Math.min(140, a.height * 0.25);
    }
  }
  function setCurrent(p) {
    if (p === current) return;
    if (current) current.nav.classList.remove('nav-current');
    current = p; userClosed.clear();
    if (!p) return;
    p.nav.classList.add('nav-current');
    var sct = p.nav.closest('.navsect');
    if (sct && sct.__open) { var body = sct.querySelector('.navsect-body'); if (body && body.hidden) sct.__open(true); }
  }
  /* current topic expanded, the rest folded (unless the reader opened them), current kept in view */
  function tidy() {
    items.forEach(function (n) {
      if (current && n === current.nav) setSub(n, !userClosed.has(n));
      else if (!userOpened.has(n)) setSub(n, false);
    });
    if (current) keepInView(current.nav);
  }
  function update() {
    var line = window.innerHeight * 0.3, found = null;
    for (var i = 0; i < pairs.length; i++) {
      var t = pairs[i].topic;
      if (!isOpen(t)) continue;
      var r = t.getBoundingClientRect();
      if (r.top <= line && r.bottom > line) { found = pairs[i]; break; }
    }
    if (found) setCurrent(found);
    else if (current && !isOpen(current.topic)) setCurrent(null);
    tidy();
  }
  var ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () { ticking = false; update(); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  /* opening or closing a topic changes what is on screen */
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.topic-toggle, #nav a, [data-expand], [data-collapse]')) setTimeout(update, 350);
  });
  window.addEventListener('hashchange', function () { setTimeout(update, 350); });
  setTimeout(update, 400);
})();
