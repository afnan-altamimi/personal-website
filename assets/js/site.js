/* Afnan Altamimi — small progressive enhancements. The site works fully without this file. */
(function () {
  var d = document, root = d.documentElement;
  root.classList.add('js');

  // Older shared links (#project-…, #portfolio, #galaxy…) from the previous site
  var legacy = window.__legacy;
  function fromLegacy() {
    if (!legacy || !location.hash) return false;
    var h = decodeURIComponent(location.hash.slice(1));
    var to = null;
    if (h.indexOf('project-') === 0) to = legacy.p[h.slice(8)] || '#work';
    else if (legacy.s[h] !== undefined) to = legacy.s[h];
    if (to === null) return false;
    if (to.indexOf('/#') === 0) to = to.slice(1);
    if (to === '') { history.replaceState(null, '', location.pathname + location.search); window.scrollTo(0, 0); }
    else if (to.charAt(0) === '#') location.replace(to);
    else { location.replace((root.lang === 'ar' ? '/ar' : '') + to); return true; }
    return false;
  }
  if (fromLegacy()) return;
  window.addEventListener('hashchange', fromLegacy);

  // Header: border on scroll, mobile menu
  var hdr = d.querySelector('.site-h');
  if (hdr) {
    var onS = function () { hdr.classList.toggle('scrolled', window.scrollY > 8); };
    onS(); window.addEventListener('scroll', onS, { passive: true });
    var b = hdr.querySelector('.menu-b');
    if (b) {
      var set = function (o) { hdr.classList.toggle('open', o); b.setAttribute('aria-expanded', o ? 'true' : 'false'); };
      b.addEventListener('click', function () { set(!hdr.classList.contains('open')); });
      hdr.querySelectorAll('.nav a').forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
      d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && hdr.classList.contains('open')) { set(false); b.focus(); } });
    }
  }

  // Open an archive row targeted by the hash
  function openTarget() {
    var id = location.hash.slice(1); if (!id) return;
    var el = d.getElementById(id);
    if (el && el.tagName === 'DETAILS') el.open = true;
  }
  openTarget(); window.addEventListener('hashchange', openTarget);

  // Copy e-mail
  d.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.hidden = !navigator.clipboard;
    btn.addEventListener('click', function () {
      navigator.clipboard.writeText(btn.getAttribute('data-copy')).then(function () {
        var t = btn.textContent; btn.textContent = btn.getAttribute('data-done');
        setTimeout(function () { btn.textContent = t; }, 1600);
      });
    });
  });

  // Gentle reveal on scroll
  var els = d.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < innerHeight) el.classList.add('in'); else io.observe(el);
    });
  } else els.forEach(function (el) { el.classList.add('in'); });

  // Mark current section in nav
  var links = d.querySelectorAll('.nav a[href*="#"]');
  if (links.length && 'IntersectionObserver' in window) {
    var map = {};
    links.forEach(function (a) { var id = a.getAttribute('href').split('#')[1]; var s = d.getElementById(id); if (s) map[id] = a; });
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var a = map[e.target.id]; if (!a) return;
        if (e.isIntersecting) { links.forEach(function (x) { x.removeAttribute('aria-current'); }); a.setAttribute('aria-current', 'true'); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { so.observe(d.getElementById(id)); });
  }
})();
