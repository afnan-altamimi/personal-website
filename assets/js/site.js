/* Afnan Altamimi — interaction layer. Every page works without this file. */
(function () {
  var d = document, root = d.documentElement, W = window;
  var RM = W.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE = W.matchMedia && matchMedia('(pointer: fine)').matches;
  root.classList.add('js');
  var base = root.getAttribute('data-root') || '/', ix = root.hasAttribute('data-ix');
  var raf = W.requestAnimationFrame.bind(W);

  /* ---- older shared links ---- */
  var legacy = W.__legacy;
  function fromLegacy() {
    if (!legacy || !location.hash) return false;
    var h = decodeURIComponent(location.hash.slice(1)), to = null;
    if (h.indexOf('project-') === 0) to = legacy.p[h.slice(8)] || '#work';
    else if (legacy.s[h] !== undefined) to = legacy.s[h];
    if (to === null) return false;
    if (to.indexOf('/#') === 0) to = to.slice(1);
    if (to === '') { history.replaceState(null, '', location.pathname + location.search); W.scrollTo(0, 0); return false; }
    if (to.charAt(0) === '#') { location.replace(to); return false; }
    var path = to.slice(1); if (ix && /\/$/.test(path)) path += 'index.html';
    location.replace(base + (root.lang === 'ar' ? 'ar/' : '') + path); return true;
  }
  if (fromLegacy()) return;
  W.addEventListener('hashchange', fromLegacy);

  /* ---- header: state, progress, menu, nav indicator ---- */
  var hdr = d.querySelector('.hdr'), prog = d.querySelector('.prog'), cprog = d.querySelector('.cprog');
  function onScroll() {
    var y = W.scrollY, max = d.documentElement.scrollHeight - innerHeight;
    if (hdr) hdr.classList.toggle('scrolled', y > 8);
    var p = max > 0 ? Math.min(1, y / max) : 0;
    if (prog) prog.style.setProperty('--p', p);
    if (cprog) cprog.style.setProperty('--p', p);
  }
  var sTick = false;
  W.addEventListener('scroll', function () { if (!sTick) { sTick = true; raf(function () { sTick = false; onScroll(); lit(); }); } }, { passive: true });
  if (hdr) {
    var mb = hdr.querySelector('.menu-b');
    if (mb) {
      var setM = function (o) { hdr.classList.toggle('open', o); mb.setAttribute('aria-expanded', o ? 'true' : 'false'); };
      mb.addEventListener('click', function () { setM(!hdr.classList.contains('open')); });
      hdr.querySelectorAll('.nav a').forEach(function (a) { a.addEventListener('click', function () { setM(false); }); });
      d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && hdr.classList.contains('open')) { setM(false); mb.focus(); } });
    }
  }
  var nav = d.querySelector('.nav'), ind = nav && nav.querySelector('.ind');
  function moveInd(a) {
    if (!ind) return;
    if (!a) { ind.style.opacity = 0; return; }
    ind.style.left = a.offsetLeft + 'px'; ind.style.width = a.offsetWidth + 'px'; ind.style.opacity = 1;
  }
  var navLinks = nav ? [].slice.call(nav.querySelectorAll('a[data-sec]')) : [];
  if (navLinks.length && 'IntersectionObserver' in W) {
    var secObs = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) {
          var on = a.getAttribute('data-sec') === en.target.id;
          if (on) { a.setAttribute('aria-current', 'true'); moveInd(a); } else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    navLinks.forEach(function (a) { var s = d.getElementById(a.getAttribute('data-sec')); if (s) secObs.observe(s); });
    var heroEl = d.querySelector('.hero');
    if (heroEl) new IntersectionObserver(function (es) { if (es[0].isIntersecting) { navLinks.forEach(function (a) { a.removeAttribute('aria-current'); }); moveInd(null); } }, { rootMargin: '-45% 0px -50% 0px' }).observe(heroEl);
    W.addEventListener('resize', function () { moveInd(nav.querySelector('a[aria-current]')); });
  }

  /* ---- reveal on scroll ---- */
  var rvs = d.querySelectorAll('.rv, .edge, .traj');
  if ('IntersectionObserver' in W && !RM) {
    var rvObs = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); rvObs.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -4% 0px', threshold: .02 });
    rvs.forEach(function (el) { rvObs.observe(el); });
  } else rvs.forEach(function (el) { el.classList.add('in'); });

  /* ---- count-up figures ---- */
  var cnts = d.querySelectorAll('.cnt');
  if (cnts.length && 'IntersectionObserver' in W && !RM) {
    var AR = '٠١٢٣٤٥٦٧٨٩';
    var toNum = function (s) { return +s.replace(/[٠-٩]/g, function (c) { return AR.indexOf(c); }); };
    var fmt = function (n, ar) { var s = String(n); return ar ? s.replace(/\d/g, function (c) { return AR[c]; }) : s; };
    var cObs = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return; cObs.unobserve(en.target);
        var el = en.target, raw = el.getAttribute('data-to'), ar = /[٠-٩]/.test(raw), to = toNum(raw), t0 = performance.now();
        (function step(t) { var k = Math.min(1, (t - t0) / 900), v = Math.round(to * (1 - Math.pow(1 - k, 3))); el.textContent = fmt(v, ar); if (k < 1) raf(step); })(t0);
      });
    }, { threshold: .6 });
    cnts.forEach(function (el) { cObs.observe(el); });
  }

  /* ---- pointer light on panels, magnetic buttons ---- */
  if (FINE && !RM) {
    d.addEventListener('pointermove', function (e) {
      var s = e.target.closest && e.target.closest('.spot');
      if (s) { var r = s.getBoundingClientRect(); s.style.setProperty('--mx', (e.clientX - r.left) + 'px'); s.style.setProperty('--my', (e.clientY - r.top) + 'px'); }
    }, { passive: true });
    d.querySelectorAll('.mag').forEach(function (b) {
      b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(); b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * .18) + 'px,' + ((e.clientY - r.top - r.height / 2) * .28) + 'px)'; });
      b.addEventListener('pointerleave', function () { b.style.transform = ''; });
    });
  }

  /* ---- hero system map ---- */
  var sys = d.querySelector('.sys');
  if (sys) (function () {
    var inner = sys.querySelector('.sys-in'), cap = sys.querySelector('.sys-cap'), def = cap.getAttribute('data-def');
    var base = [].slice.call(sys.querySelectorAll('path.base')), flows = [].slice.call(sys.querySelectorAll('path.flow'));
    var nodes = [].slice.call(sys.querySelectorAll('a.node'));
    var hot = -1;
    function setHot(i) {
      hot = i; sys.classList.toggle('hot-any', i >= 0);
      base.forEach(function (p, k) { p.classList.toggle('on', k === i); p.style.setProperty('--nh', i >= 0 && nodes[i] ? nodes[i].style.getPropertyValue('--nh') : ''); });
      flows.forEach(function (p, k) { p.classList.toggle('on', k === i); });
      nodes.forEach(function (n, k) { n.classList.toggle('on', k === i); });
      cap.textContent = i >= 0 ? nodes[i].getAttribute('data-cap') : def;
    }
    nodes.forEach(function (n, k) {
      n.addEventListener('pointerenter', function () { setHot(k); });
      n.addEventListener('pointerleave', function () { setHot(-1); });
      n.addEventListener('focus', function () { setHot(k); });
      n.addEventListener('blur', function () { setHot(-1); });
    });
    if (RM) return;
    // tilt
    if (FINE) {
      var hero = d.querySelector('.hero');
      hero.addEventListener('pointermove', function (e) {
        var r = sys.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        inner.style.setProperty('--ry', (x * 8).toFixed(2) + 'deg'); inner.style.setProperty('--rx', (-y * 8).toFixed(2) + 'deg');
      });
      hero.addEventListener('pointerleave', function () { inner.style.setProperty('--ry', '0deg'); inner.style.setProperty('--rx', '0deg'); });
    }
    // data packets travelling along the wires
    var cols = nodes.map(function (n) { return n.style.getPropertyValue('--nh'); }).concat(['#C5A5E1', '#C5A5E1']);
    var pk = [], len = base.map(function (p) { return p.getTotalLength(); });
    base.forEach(function (p, i) {
      for (var j = 0; j < 2; j++) {
        var s = d.createElement('span'); s.className = 'pk'; s.style.setProperty('--c', cols[i]); inner.appendChild(s);
        pk.push({ el: s, w: i, t: Math.random(), v: .00010 + Math.random() * .00008, dir: i >= 6 ? (j ? 1 : -1) : (j ? -1 : 1) });
      }
    });
    var run = false, last = 0, vis = true, W0 = 0, H0 = 0;
    function size() { W0 = sys.clientWidth; H0 = sys.clientHeight; }
    size(); W.addEventListener('resize', size);
    function frame(t) {
      if (!run) return;
      var dt = last ? Math.min(50, t - last) : 16; last = t;
      for (var i = 0; i < pk.length; i++) {
        var q = pk[i], sp = q.v * (hot === q.w ? 3.2 : 1);
        q.t += sp * dt * q.dir; if (q.t > 1) q.t -= 1; if (q.t < 0) q.t += 1;
        var pt = base[q.w].getPointAtLength(q.t * len[q.w]);
        var a = Math.sin(q.t * Math.PI);
        q.el.style.transform = 'translate(' + (pt.x / 100 * W0).toFixed(1) + 'px,' + (pt.y / 100 * H0).toFixed(1) + 'px)';
        q.el.style.opacity = (hot < 0 || hot === q.w ? 1 : .25) * a;
      }
      raf(frame);
    }
    function go() { var should = vis && !d.hidden; if (should && !run) { run = true; last = 0; raf(frame); } else if (!should) run = false; }
    if ('IntersectionObserver' in W) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; go(); }).observe(sys);
    d.addEventListener('visibilitychange', go); go();
  })();

  /* ---- work explorer tabs ---- */
  d.querySelectorAll('[data-tabs]').forEach(function (box) {
    var tabs = [].slice.call(box.querySelectorAll('[role=tab]'));
    function sel(i, focus) {
      tabs.forEach(function (t, k) {
        var on = k === i, p = d.getElementById(t.getAttribute('aria-controls'));
        t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
        if (on) { p.setAttribute('data-act', ''); p.classList.remove('enter'); void p.offsetWidth; p.classList.add('enter'); } else p.removeAttribute('data-act');
      });
      if (focus) tabs[i].focus();
      if (tabs[i].scrollIntoView && innerWidth < 900) tabs[i].scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: RM ? 'auto' : 'smooth' });
    }
    tabs.forEach(function (t, k) {
      t.addEventListener('click', function () { sel(k); });
      t.addEventListener('keydown', function (e) {
        var n = tabs.length, rtl = root.dir === 'rtl', i = null;
        if (e.key === 'ArrowDown' || e.key === (rtl ? 'ArrowLeft' : 'ArrowRight')) i = (k + 1) % n;
        if (e.key === 'ArrowUp' || e.key === (rtl ? 'ArrowRight' : 'ArrowLeft')) i = (k - 1 + n) % n;
        if (e.key === 'Home') i = 0; if (e.key === 'End') i = n - 1;
        if (i !== null) { e.preventDefault(); sel(i, true); }
      });
    });
  });

  /* ---- capability ↔ technology matrix ---- */
  d.querySelectorAll('[data-mx]').forEach(function (mx) {
    var caps = [].slice.call(mx.querySelectorAll('.cap')), techs = [].slice.call(mx.querySelectorAll('.tech'));
    function show(i) {
      var list = JSON.parse(caps[i].getAttribute('data-t'));
      caps.forEach(function (c, k) { c.setAttribute('aria-pressed', k === i); });
      techs.forEach(function (t) { t.classList.toggle('on', list.indexOf(t.getAttribute('data-k')) >= 0); });
    }
    caps.forEach(function (c, k) {
      c.addEventListener('click', function () { show(k); });
      if (FINE) c.addEventListener('pointerenter', function () { show(k); });
    });
    techs.forEach(function (t) {
      if (!FINE) return;
      t.addEventListener('pointerenter', function () {
        var key = t.getAttribute('data-k');
        caps.forEach(function (c, k) { if (JSON.parse(c.getAttribute('data-t')).indexOf(key) >= 0 && c.getAttribute('aria-pressed') !== 'true') { show(k); } });
      });
    });
  });

  /* ---- engineering diagrams: draw every link between neighbouring layers ---- */
  var SVGNS = 'http://www.w3.org/2000/svg';
  d.querySelectorAll('[data-arch]').forEach(function (fig) {
    var svg = fig.querySelector('.a-w'), cols = [].slice.call(fig.querySelectorAll('.col'));
    var nodes = cols.map(function (c) { return [].slice.call(c.querySelectorAll('.node2')); });
    var links = [];
    function draw() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      links = [];
      var fr = fig.getBoundingClientRect();
      if (fr.width < 600) {
        // narrow screens: one connector between stacked layers keeps the diagram readable
        var box = function (list) { var r = { l: 1e9, r: -1e9, t: 1e9, b: -1e9 }; list.forEach(function (n) { var q = n.getBoundingClientRect(); r.l = Math.min(r.l, q.left); r.r = Math.max(r.r, q.right); r.t = Math.min(r.t, q.top); r.b = Math.max(r.b, q.bottom); }); return r; };
        for (var m = 0; m < nodes.length - 1; m++) {
          var A = box(nodes[m]), B = box(nodes[m + 1]), cx = (fr.left + fr.right) / 2 - fr.left;
          var dv = 'M' + cx + ' ' + (A.b - fr.top) + ' V' + (B.t - fr.top - 22);
          ['b', 'p'].forEach(function (k) { var pth = d.createElementNS(SVGNS, 'path'); pth.setAttribute('d', dv); if (k === 'p') pth.setAttribute('class', 'p'); svg.appendChild(pth); });
        }
        fig.classList.add('wired'); return;
      }
      for (var c = 0; c < nodes.length - 1; c++) {
        nodes[c].forEach(function (a) {
          nodes[c + 1].forEach(function (b) {
            var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(), dd;
            var side = Math.abs(rb.top - ra.top) < Math.max(ra.height, rb.height) * 3 && Math.abs(rb.left - ra.left) > ra.width * .6;
            if (side) {
              var rtl = rb.left < ra.left;
              var x1 = (rtl ? ra.left : ra.right) - fr.left, y1 = ra.top + ra.height / 2 - fr.top;
              var x2 = (rtl ? rb.right : rb.left) - fr.left, y2 = rb.top + rb.height / 2 - fr.top, mx = (x1 + x2) / 2;
              dd = 'M' + x1 + ' ' + y1 + ' C' + mx + ' ' + y1 + ',' + mx + ' ' + y2 + ',' + x2 + ' ' + y2;
            } else {
              var X1 = ra.left + ra.width / 2 - fr.left, Y1 = ra.bottom - fr.top, X2 = rb.left + rb.width / 2 - fr.left, Y2 = rb.top - fr.top, my = (Y1 + Y2) / 2;
              dd = 'M' + X1 + ' ' + Y1 + ' C' + X1 + ' ' + my + ',' + X2 + ' ' + my + ',' + X2 + ' ' + Y2;
            }
            ['b', 'p'].forEach(function (k) {
              var pth = d.createElementNS(SVGNS, 'path'); pth.setAttribute('d', dd); if (k === 'p') pth.setAttribute('class', 'p'); svg.appendChild(pth);
              links.push({ a: a, b: b, el: pth });
            });
          });
        });
      }
      fig.classList.add('wired');
    }
    function hl(n) {
      fig.classList.toggle('hov', !!n);
      var on = [];
      links.forEach(function (L) { var hit = n && (L.a === n || L.b === n); L.el.classList.toggle('on', !!hit); if (hit) on.push(L.a, L.b); });
      nodes.forEach(function (col) { col.forEach(function (x) { x.classList.toggle('on', on.indexOf(x) >= 0); }); });
    }
    nodes.forEach(function (col) { col.forEach(function (x) {
      x.addEventListener('pointerenter', function () { hl(x); });
      x.addEventListener('pointerleave', function () { hl(null); });
    }); });
    // first draw marks the figure as wired, which changes the gaps, so draw twice
    var go = function () { draw(); draw(); };
    go();
    var tm; W.addEventListener('resize', function () { clearTimeout(tm); tm = setTimeout(go, 120); });
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(go);
    // panels on the home page start hidden; redraw when one becomes active
    var host = fig.closest('.xp-p');
    if (host && 'MutationObserver' in W) new MutationObserver(function () { if (host.hasAttribute('data-act')) raf(go); }).observe(host, { attributes: true, attributeFilter: ['data-act'] });
  });

  /* ---- engineering impact: before / after ---- */
  d.querySelectorAll('[data-imp]').forEach(function (box) {
    var bs = [].slice.call(box.querySelectorAll('.sw button'));
    function set(st) { box.setAttribute('data-state', st); bs.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-s') === st); }); }
    bs.forEach(function (b) { b.addEventListener('click', function () { set(b.getAttribute('data-s')); }); });
    // show the change once when the section first comes into view
    if (!RM && 'IntersectionObserver' in W) {
      set('before');
      var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); setTimeout(function () { if (box.getAttribute('data-state') === 'before' && !box.__touched) set('after'); }, 650); } }, { threshold: .35 });
      io.observe(box);
      bs.forEach(function (b) { b.addEventListener('click', function () { box.__touched = true; }); });
    }
  });

  /* ---- statement lit word by word while scrolling ---- */
  var litEl = d.querySelector('[data-lit]'), words = [];
  if (litEl && !RM) {
    var txt = litEl.textContent; litEl.textContent = '';
    txt.split(/(\s+)/).forEach(function (w) {
      if (/^\s+$/.test(w)) { litEl.appendChild(d.createTextNode(w)); return; }
      var s = d.createElement('span'); s.className = 'w'; s.textContent = w; litEl.appendChild(s); words.push(s);
    });
    litEl.setAttribute('aria-label', txt);
  }
  function lit() {
    if (!words.length) return;
    var r = litEl.getBoundingClientRect(), h = innerHeight;
    var k = Math.max(0, Math.min(1, (h * .85 - r.top) / (r.height + h * .35)));
    var n = Math.round(k * words.length);
    for (var i = 0; i < words.length; i++) words[i].classList.toggle('on', i < n);
  }

  /* ---- case study: table of contents ---- */
  var toc = d.querySelector('.toc');
  if (toc && 'IntersectionObserver' in W) {
    var tl = [].slice.call(toc.querySelectorAll('a'));
    var tObs = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) tl.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id); }); });
    }, { rootMargin: '-30% 0px -60% 0px' });
    tl.forEach(function (a) { var s = d.getElementById(a.getAttribute('href').slice(1)); if (s) tObs.observe(s); });
  }

  /* ---- archive rows opened from a link ---- */
  function openTarget() { var id = location.hash.slice(1); var el = id && d.getElementById(id); if (el && el.tagName === 'DETAILS') el.open = true; }
  openTarget(); W.addEventListener('hashchange', openTarget);

  /* ---- copy e-mail, print ---- */
  d.querySelectorAll('[data-copy]').forEach(function (b) {
    b.hidden = !navigator.clipboard;
    b.addEventListener('click', function () {
      navigator.clipboard.writeText(b.getAttribute('data-copy')).then(function () { var t = b.textContent; b.textContent = b.getAttribute('data-done'); setTimeout(function () { b.textContent = t; }, 1600); }, function () {});
    });
  });
  d.querySelectorAll('[data-print]').forEach(function (b) { b.addEventListener('click', function () { try { W.print(); } catch (e) {} }); });

  onScroll(); lit();
})();
