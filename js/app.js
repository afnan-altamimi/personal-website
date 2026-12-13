/*
 * Interface: views (galaxy / portfolio), routing, language, panels, project dialog.
 * Content lives in content.js, templates in render.js, the 3D scene in galaxy.js.
 */
import { site, ui, sections, projects } from './content.js';
import * as R from './render.js';

const $ = s => document.querySelector(s);
const root = document.documentElement;
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse = matchMedia('(pointer: coarse)').matches;
const SECS = ['about', ...sections.map(s => s.id)];
let lang = root.lang === 'ar' ? 'ar' : 'en';
let G = null;            // galaxy API once loaded
let panelId = null;      // section shown in the galaxy panel
let filter = 'all';
const t = () => ui[lang];
const isGx = () => root.classList.contains('gx');
const title = id => id === 'about' ? R.esc(ui[lang].aboutA) : R.esc(sections.find(s => s.id === id)[lang]);

/* ---------- rendering ---------- */
function navHTML() {
  return `<nav id="nav" aria-label="${R.esc(t().sections)}">${SECS.map(id => `<a href="#${id}" data-sec="${id}">${title(id)}</a>`).join('')}</nav>`;
}
function renderAll() {
  const T = t();
  root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-t]').forEach(el => { el.textContent = T[el.dataset.t]; });
  $('#hero').innerHTML = R.hero(lang);
  $('#hero').setAttribute('aria-label', lang === 'ar' ? 'مقدمة' : 'Introduction');
  $('#nav').outerHTML = navHTML();
  $('#pf').innerHTML = R.portfolio(lang);
  applyFilter(document.querySelector('#pf .pgrid'));
  const lg = $('#lg'); lg.textContent = T.lang; lg.lang = T.langCode;
  $('#rbtn').textContent = T.resume; $('#rbtn').href = 'resume.html' + (lang === 'ar' ? '#ar' : '');
  updateViewBtn();
  $('#menu').setAttribute('aria-label', T.menu);
  $('.mark').setAttribute('aria-label', lang === 'ar' ? 'نبذة عن أفنان التميمي' : 'About Afnan Altamimi');
  $('#menu').innerHTML = `<button class="btn x" type="button" data-close-menu>${R.esc(T.close)}</button>` +
    SECS.map(id => `<a href="#${id}" data-sec="${id}">${title(id)}</a>`).join('') +
    `<div class="row"><a class="btn" href="#portfolio" data-view="portfolio">${R.esc(T.portfolio)}</a><a class="btn" href="#galaxy" data-view="galaxy">${R.esc(T.galaxy)}</a><a class="btn" href="resume.html${lang === 'ar' ? '#ar' : ''}">${R.esc(T.resume)}</a></div>`;
  $('#hint').textContent = coarse ? T.hintTouch : T.hintMouse;
  renderLabels();
  if (panelId) fillPanel(panelId);
  if ($('#pdlg').open) fillDialog($('#pdlg').dataset.id);
  document.title = lang === 'ar' ? 'أفنان التميمي | قائدة تطوير البرمجيات المؤسسية' : 'Afnan Altamimi | Enterprise Lead Software Developer';
}
function updateViewBtn() {
  const v = $('#vbtn'), T = t();
  if (root.classList.contains('nogl')) { v.hidden = true; return; }
  if (isGx()) { v.textContent = T.portfolio; v.href = '#portfolio'; v.dataset.view = 'portfolio'; }
  else { v.textContent = T.galaxy; v.href = '#galaxy'; v.dataset.view = 'galaxy'; }
}

/* ---------- views ---------- */
function setView(v, target) {
  if (v === 'galaxy' && (root.classList.contains('nogl') || !G && galaxyFailed)) v = 'portfolio';
  const gx = v === 'galaxy';
  root.classList.toggle('gx', gx); root.classList.toggle('pv', !gx);
  updateViewBtn(); closeMenu();
  if (gx) {
    closePanel(); root.classList.remove('away'); window.scrollTo(0, 0);
    if (G) { G.resume(); G.home(); }
    else loadGalaxy();
    if (location.hash && location.hash !== '#galaxy') history.replaceState(null, '', '#galaxy');
  } else {
    closePanel();
    if (G) setTimeout(() => { if (!isGx()) G.pause(); }, 900);
    root.classList.remove('away');
    requestAnimationFrame(() => {
      const el = target && document.getElementById(target);
      if (el) el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' }); else window.scrollTo(0, 0);
    });
  }
}

/* ---------- routing (plain #name hashes) ---------- */
function route(initial) {
  const h = decodeURIComponent(location.hash.slice(1));
  if (h.startsWith('project-') && projects.some(p => 'project-' + p.id === h)) {
    if (initial) { if (isGx()) setView('portfolio', 'projects'); else document.getElementById('projects')?.scrollIntoView(); }
    openProject(h.slice(8), false); return;
  }
  if ($('#pdlg').open) closeDialog(false);
  if (!h || h === 'galaxy') { if (!isGx() && !initial) setView('galaxy'); return; }
  if (h === 'portfolio') { if (isGx()) setView('portfolio'); else if (!initial) window.scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }); return; }
  if (document.getElementById(h) || SECS.includes(h)) {
    if (isGx()) setView('portfolio', h);
    else { const el = document.getElementById(h); if (el) { openDetails(el); el.scrollIntoView({ behavior: initial || RM ? 'auto' : 'smooth' }); } }
  }
}
addEventListener('hashchange', () => route(false));

/* ---------- galaxy ---------- */
let galaxyFailed = false, introDone = false;
const panelEl = $('#panel');
function shift() {
  if (!panelEl.classList.contains('open') && !(G && G.flying && (G.focus !== -1))) return { x: 0, y: 0 };
  if (innerWidth <= 760) return { x: 0, y: innerHeight * .22 };
  const w = Math.min(540, innerWidth * .44);
  return { x: (lang === 'ar' ? -1 : 1) * w * .5, y: 0 };
}
function renderLabels() {
  const box = $('#labels');
  box.innerHTML = sections.map(s => `<button type="button" class="lbl off" data-planet="${s.planet}" data-sec="${s.id}"><i></i><span>${R.esc(s[lang])}</span></button>`).join('') +
    `<button type="button" class="lbl a off" data-sec="about"><span>${R.esc(t().aboutA)}</span></button>`;
}
function frame(info, state, a) {
  const show = state === 'home' && isGx() && !panelEl.classList.contains('open');
  const rtl = lang === 'ar';
  const btns = $('#labels').children;
  sections.forEach((s, k) => {
    const b = btns[k], o = info[s.planet];
    const vis = show && o.vis && o.x > -50 && o.x < innerWidth + 50 && o.y > 70 && o.y < innerHeight - 20;
    b.classList.toggle('off', !vis);
    if (vis) { const lx = rtl ? o.x - o.r - b.offsetWidth + 12 : o.x + o.r; b.style.transform = `translate3d(${lx.toFixed(1)}px,${o.y.toFixed(1)}px,0)`; }
  });
  const ab = btns[sections.length], av = show && a.vis;
  ab.classList.toggle('off', !av);
  if (av) ab.style.transform = `translate3d(${(a.x - ab.offsetWidth / 2).toFixed(1)}px,${a.y.toFixed(1)}px,0)`;
}
async function loadGalaxy() {
  if (G || galaxyFailed || root.classList.contains('nogl') || loadGalaxy.busy) return;
  loadGalaxy.busy = true;
  try {
    const mod = await import('./galaxy.js');
    G = await mod.start($('#c'), {
      reducedMotion: RM, shift, frame,
      ready() { if (!isGx()) G.pause(); },
      introDone() { introDone = true; if (isGx()) { $('#hint').classList.remove('off'); } }
    });
    if (!isGx()) G.pause();
  } catch (e) {
    galaxyFailed = true; root.classList.add('nogl'); console.warn('Galaxy unavailable:', e && e.message);
    if (isGx()) setView('portfolio');
  }
}
function focusSection(id) {
  if (!G) return;
  G.interact(); hideHint();
  root.classList.add('away');
  closePanel();
  const wait = id === 'about' ? G.focusA() : G.focusPlanet(sections.find(s => s.id === id).planet);
  panelId = id;
  clearTimeout(focusSection.tm);
  focusSection.tm = setTimeout(() => { if (panelId === id) openPanel(id); }, wait);
}
function fillPanel(id) {
  const T = t();
  const i = SECS.indexOf(id), prev = SECS[(i + SECS.length - 1) % SECS.length], next = SECS[(i + 1) % SECS.length];
  let html = R.section(id, lang).replace(/ id="([^"]+)"/g, (m, v) => v === id + '-h' ? ' id="panel-h"' : ` data-id="${v}"`);
  html += `<div class="pbar"><button class="round" type="button" data-psec="${prev}" aria-label="${R.esc(T.prev)}: ${title(prev)}"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M10 3 5 8l5 5"/></svg></button>` +
    `<button class="round" type="button" data-psec="${next}" aria-label="${R.esc(T.next)}: ${title(next)}"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M6 3l5 5-5 5"/></svg></button>` +
    `<span class="grow"></span><button class="btn" type="button" data-home>${R.esc(T.back)}</button></div>` +
    `<a class="plink" href="#${id}">${R.esc(T.inPortfolio)}</a>`;
  panelEl.innerHTML = html;
  applyFilter(panelEl.querySelector('.pgrid'));
}
function openPanel(id) {
  fillPanel(id); panelEl.scrollTop = 0;
  panelEl.classList.add('open');
  panelEl.focus({ preventScroll: true });
}
function closePanel() { panelEl.classList.remove('open'); panelId = null; }
function goHome() { closePanel(); root.classList.remove('away'); if (G) G.home(); }
let hintHidden = false;
function hideHint() { if (hintHidden || !introDone) return; hintHidden = true; setTimeout(() => $('#hint').classList.add('off'), 2500); }

/* canvas picking */
const cv = $('#c');
let down = null, hvT = 0;
cv.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; if (G) G.interact(); hideHint(); });
cv.addEventListener('pointerup', e => {
  if (!down || !G || G.state === 'intro' || G.flying) return;
  const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y), dt = performance.now() - down.t; down = null;
  if (moved < 8 && dt < 500) {
    const i = G.pick(e.clientX, e.clientY);
    if (i === -2) focusSection('about');
    else if (i >= 0) { const s = sections.find(q => q.planet === i); if (s && s.id !== panelId) focusSection(s.id); }
  }
});
cv.addEventListener('pointermove', e => {
  if (coarse || !G || G.flying) return; const now = performance.now(); if (now - hvT < 70) return; hvT = now;
  const i = G.pick(e.clientX, e.clientY); cv.style.cursor = i !== -1 ? 'pointer' : 'grab';
});
cv.addEventListener('wheel', () => { if (G) G.interact(); hideHint(); }, { passive: true });

/* ---------- project dialog ---------- */
const dlg = $('#pdlg');
let dlgPushed = false;
function fillDialog(id) {
  dlg.dataset.id = id;
  dlg.querySelector('.in').innerHTML = `<button class="round x" type="button" data-close-dlg aria-label="${R.esc(t().close)}"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M4 4l8 8M12 4l-8 8"/></svg></button>` +
    R.projectDetail(id, lang, 'h2').replace('<h2 class="disp pt">', '<h2 class="disp pt" id="pd-h">');
  dlg.querySelector('.in').scrollTop = 0;
}
function openProject(id, push = true) {
  fillDialog(id);
  if (push && location.hash !== '#project-' + id) { history.pushState(null, '', '#project-' + id); dlgPushed = true; }
  if (!dlg.open) dlg.showModal();
}
function closeDialog(nav = true) {
  if (dlg.open) dlg.close();
  if (nav && location.hash.startsWith('#project-')) {
    if (dlgPushed) { dlgPushed = false; history.back(); }
    else history.replaceState(null, '', isGx() ? '#galaxy' : '#projects');
  }
}
dlg.addEventListener('cancel', e => { e.preventDefault(); closeDialog(); });
dlg.addEventListener('click', e => { if (e.target === dlg) closeDialog(); });

/* ---------- filters ---------- */
function applyFilter(grid) {
  if (!grid) return;
  let n = 0;
  grid.querySelectorAll('.pc').forEach(li => { const on = filter === 'all' || li.dataset.tags.split(' ').includes(filter); li.hidden = !on; if (on) n++; });
  const box = grid.parentElement;
  box.querySelectorAll('.fb').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === filter)));
  const c = box.querySelector('.count'); if (c) c.textContent = t().showing(n);
}

/* ---------- misc ---------- */
function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(toast.tm); toast.tm = setTimeout(() => el.classList.remove('on'), 1800); }
async function copy(text, msg) { try { await navigator.clipboard.writeText(text); toast(msg); } catch (e) { toast(text); } }
function openDetails(el) { const d = el.matches('details') ? el : el.querySelector('details'); if (d) d.open = true; }
function closeMenu() { $('#menu').classList.remove('open'); $('#mbtn').setAttribute('aria-expanded', 'false'); }
function goto(id, scope) {
  if (scope === panelEl) { const el = panelEl.querySelector(`[data-id="${id}"]`); if (el) { openDetails(el); el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' }); return; } }
  if (isGx()) { setView('portfolio', id); history.replaceState(null, '', '#' + id); return; }
  const el = document.getElementById(id); if (el) { openDetails(el); el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' }); }
}

document.addEventListener('click', e => {
  const a = e.target.closest('a,button'); if (!a) return;
  const d = a.dataset;
  if (d.view) { e.preventDefault(); setView(d.view); if (d.view === 'portfolio') history.replaceState(null, '', '#portfolio'); return; }
  if (d.project) { e.preventDefault(); openProject(d.project); return; }
  if (d.closeDlg !== undefined) { closeDialog(); return; }
  if (d.goto) {
    e.preventDefault();
    const inDlg = a.closest('dialog');
    if (inDlg) closeDialog();
    goto(d.goto, a.closest('#panel') || null); return;
  }
  if (d.filter) { filter = d.filter; document.querySelectorAll('.pgrid').forEach(applyFilter); return; }
  if (d.copy) { copy(`${site.url}/#${d.copy}`, t().copied); return; }
  if (d.copyemail !== undefined) { copy(site.email, t().emailCopied); return; }
  if (d.psec) { focusSection(d.psec); return; }
  if (d.home !== undefined) { goHome(); return; }
  if (d.closeMenu !== undefined) { closeMenu(); $('#mbtn').focus(); return; }
  if (d.sec && isGx() && G && !a.closest('#pf')) { e.preventDefault(); closeMenu(); focusSection(d.sec); return; }
  if (d.sec && isGx() && !G) { e.preventDefault(); closeMenu(); setView('portfolio', d.sec); history.replaceState(null, '', '#' + d.sec); return; }
  if (a.closest('#menu') && a.getAttribute('href')?.startsWith('#')) closeMenu();
  if (a.classList.contains('plink')) { e.preventDefault(); goto(panelId || 'about'); history.replaceState(null, '', a.getAttribute('href')); return; }
});
$('#lg').addEventListener('click', () => { lang = lang === 'en' ? 'ar' : 'en'; try { localStorage.setItem('aa-lang', lang); } catch (e) {} renderAll(); });
$('#mbtn').addEventListener('click', () => { const m = $('#menu'); m.classList.add('open'); $('#mbtn').setAttribute('aria-expanded', 'true'); m.querySelector('a,button').focus(); });
addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if ($('#menu').classList.contains('open')) { closeMenu(); $('#mbtn').focus(); return; }
    if (dlg.open) return;
    if (isGx() && panelEl.classList.contains('open')) { goHome(); return; }
  }
  if (isGx() && panelId && !dlg.open && (e.key === 'ArrowRight' || e.key === 'ArrowLeft') && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
    const dir = (e.key === 'ArrowRight' ? 1 : -1) * (lang === 'ar' ? -1 : 1);
    const i = SECS.indexOf(panelId); focusSection(SECS[(i + dir + SECS.length) % SECS.length]);
  }
});
document.addEventListener('gesturestart', e => { if (isGx()) e.preventDefault(); });

/* ---------- boot ---------- */
renderAll();
route(true);
if (!root.classList.contains('nogl')) {
  const go = () => loadGalaxy();
  // load the 3D engine once the content has painted; it is never required to read the content
  // (in portfolio view it loads only when the visitor switches to the galaxy).
  // Progressive enhancement: the text is painted and interactive first, then the GPU work starts.
  const later = () => setTimeout(() => (window.requestIdleCallback || setTimeout)(go, { timeout: 800 }), 1800);
  if (isGx()) { if (document.readyState === 'complete') later(); else addEventListener('load', later, { once: true }); }
}
