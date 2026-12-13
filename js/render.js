/*
 * Pure HTML templates built from content.js. No DOM access, so the same code
 * renders in the browser and in scripts/build.mjs (pre-rendering for SEO and no-JS).
 */
import { site, ui, toAr, profile, sections, orgs, experience, filters, projects, skills, education, leadership, contact, resumeData } from './content.js?v=3.2';

export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = (n, lang) => lang === 'ar' ? toAr(n) : String(n);
const domainOf = (p, lang) => filters.find(f => f.id === p.domain)[lang];
const orgOf = (p, lang) => p.org ? orgs[p.org][lang] : ui[lang].proWork;
const secTitle = (id, lang) => id === 'about' ? profile[lang].aboutTitle : sections.find(s => s.id === id)[lang];
const linkIcon = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6.5 9.5l3-3M7 4.5l1-1a2.5 2.5 0 013.5 3.5l-1 1M9 11.5l-1 1a2.5 2.5 0 01-3.5-3.5l1-1" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>';
const arrow = '<svg class="ar" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4.5L12 8l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';

export function head(id, lang, tag = 'h2') {
  const t = ui[lang];
  return `<header class="sh"><${tag} id="${id}-h" class="disp">${esc(secTitle(id, lang))}</${tag}><button class="cl" type="button" data-copy="${id}" aria-label="${esc(t.copyLink)}" title="${esc(t.copyLink)}">${linkIcon}</button></header>`;
}

export function hero(lang) {
  const p = profile[lang], t = ui[lang];
  return `<h1 class="disp" id="hn">${esc(p.name)}</h1>
<p class="alt" lang="${lang === 'ar' ? 'en' : 'ar'}">${esc(p.alt)}</p>
<p class="role">${esc(p.title)}</p>
<p class="sub">${esc(p.sub)}</p>
<p class="stm">${esc(p.statement)}</p>
<ul class="hl">${p.highlights.map(([v, l, w]) => `<li><b${w ? ' class="w"' : ''}>${esc(v)}</b><span>${esc(l)}</span></li>`).join('')}</ul>
<div class="cta"><a class="btn pri" href="#galaxy" data-view="galaxy">${esc(t.explore)}</a><a class="btn" href="#portfolio" data-view="portfolio">${esc(t.openPortfolio)}</a><a class="btn" href="resume.html${lang === 'ar' ? '#ar' : ''}" data-resume>${esc(t.resume)}</a></div>`;
}

export function about(lang) {
  const p = profile[lang];
  return `<div class="about">${p.about.map((x, i) => `<p${i === 0 ? ' class="lead"' : ''}>${esc(x)}</p>`).join('')}</div>
<ul class="hl hl2">${p.highlights.map(([v, l, w]) => `<li><b${w ? ' class="w"' : ''}>${esc(v)}</b><span>${esc(l)}</span></li>`).join('')}</ul>`;
}

export function timeline(lang) {
  const t = ui[lang], A = 2021, Z = 2027, now = 2026.95;
  const pos = y => ((y - A) / (Z - A) * 100).toFixed(2);
  const bar = (from, to, label, sub, target, cls) =>
    `<button type="button" class="seg ${cls}" data-goto="${target}" style="inset-inline-start:${pos(from)}%;width:${(pos(to) - pos(from)).toFixed(2)}%"><span>${esc(label)}</span><small>${esc(sub)}</small></button>`;
  const years = [2021, 2022, 2023, 2024, 2025, 2026, 2027].map(y => `<i style="inset-inline-start:${pos(y)}%">${num(y, lang)}</i>`).join('');
  const jobs = experience.map(e => bar(e.from, e.to ?? now, orgs[e.org][lang], e[lang].period, 'job-' + e.id, 'w')).join('');
  return `<div class="tl" role="group" aria-label="${esc(t.timeline)}"><div class="tr">${jobs}</div><div class="tr">${bar(2026.5, now, lang === 'ar' ? 'NTU · ماجستير علوم البيانات' : 'NTU · MSc Data Science', education[lang].period, 'education', 's')}</div><div class="ax">${years}</div></div>`;
}

export function experienceSec(lang) {
  const t = ui[lang];
  return timeline(lang) + experience.map(e => {
    const c = e[lang];
    return `<article class="job" id="job-${e.id}"><details open><summary><span class="jt"><h3 class="disp jn">${esc(orgs[e.org][lang])}</h3><span>${esc(c.role)}</span></span><span class="jm">${esc(c.period)}<br>${esc(c.loc)}</span></summary>
<h4>${esc(t.responsibilities)}</h4><ul class="pts">${c.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
<h4>${esc(t.projectsAt)}</h4><div class="chips">${e.projects.map(id => { const p = projects.find(q => q.id === id); return `<a class="chip" href="#project-${id}" data-project="${id}">${esc(p[lang].title)}</a>`; }).join('')}</div></details></article>`;
  }).join('');
}

export function projectCard(p, lang) {
  const c = p[lang];
  return `<li class="pc" data-tags="${p.tags.join(' ')}"><a href="#project-${p.id}" data-project="${p.id}"><span class="pn2">${num(p.n, lang)}${p.featured ? `<span class="fbadge">${esc(ui[lang].featured)}</span>` : ''}</span><span class="pcat">${esc(domainOf(p, lang))}</span><b class="disp">${esc(c.title)}</b><span class="po">${esc(orgOf(p, lang))}</span><span class="pov">${esc(c.overview)}</span><span class="more">${esc(ui[lang].viewProject)} ${arrow}</span></a></li>`;
}

export function projectsSec(lang, active = 'all') {
  const t = ui[lang];
  const btn = (id, label) => `<button type="button" class="fb" data-filter="${id}" aria-pressed="${active === id}">${esc(label)}</button>`;
  const list = projects.filter(p => active === 'all' || p.tags.includes(active));
  return `<div class="filters" role="group" aria-label="${esc(t.filterLabel)}">${btn('featured', t.featuredF)}${btn('all', t.all)}${filters.map(f => btn(f.id, f[lang])).join('')}</div>
<p class="count" aria-live="polite">${esc(t.showing(list.length))}</p>
<ul class="pgrid">${projects.map(p => projectCard(p, lang).replace('<li class="pc"', `<li class="pc"${list.includes(p) ? '' : ' hidden'}`)).join('')}</ul>`;
}

function illus(n) {
  const R = 70, cx = 110, cy = 92;
  const pts = Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });
  return `<svg class="ill" viewBox="0 0 220 184" aria-hidden="true"><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="rgba(197,165,225,.14)"/>${pts.map(([x, y]) => `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(197,165,225,.35)"/>`).join('')}${pts.map(([x, y], i) => `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${pts[(i + 1) % n][0].toFixed(1)}" y2="${pts[(i + 1) % n][1].toFixed(1)}" stroke="rgba(197,165,225,.12)"/>`).join('')}<circle cx="${cx}" cy="${cy}" r="16" fill="url(#chr)"/>${pts.map(([x, y], i) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="11" fill="#0d0a14" stroke="#c5a5e1"/><text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="middle">${i + 1}</text>`).join('')}</svg>`;
}

export const related = p => p.related.map(id => projects.find(q => q.id === id));

export function projectDetail(id, lang, tag = 'h2') {
  const p = projects.find(q => q.id === id), c = p[lang], t = ui[lang];
  const i = projects.indexOf(p), prev = projects[(i + projects.length - 1) % projects.length], next = projects[(i + 1) % projects.length];
  const job = p.org && experience.find(e => e.org === p.org);
  return `<p class="st">${esc(t.projectN(p.n))} ${esc(t.of)} ${num(projects.length, lang)} · ${esc(domainOf(p, lang))}</p>
<${tag} class="disp pt">${esc(c.title)}</${tag}>
<dl class="meta"><div><dt>${esc(t.organization)}</dt><dd>${job ? `<a href="#job-${job.id}" data-goto="job-${job.id}">${esc(orgs[p.org][lang])}</a>` : esc(t.proWork)}</dd></div><div><dt>${esc(t.category)}</dt><dd>${esc(domainOf(p, lang))}</dd></div></dl>
<h4>${esc(t.overview)}</h4><p>${esc(c.overview)}</p>
<div class="pdg"><figure>${illus(Math.min(c.scope.length, 8))}<figcaption>${esc(t.illus)}</figcaption></figure>
<div><h4>${esc(t.contributions)}</h4><ol class="nums">${c.scope.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div></div>
<h4>${esc(t.impact)}</h4><p class="imp">${esc(c.impact)}</p>
<h4>${esc(t.techSkills)}</h4><div class="chips">${c.skills.map(d => `<span class="chip">${esc(d)}</span>`).join('')}</div>
<h4>${esc(t.related)}</h4><div class="chips">${related(p).map(q => `<a class="chip" href="#project-${q.id}" data-project="${q.id}">${esc(q[lang].title)}</a>`).join('')}</div>
<nav class="pnav"><a class="btn" href="#project-${prev.id}" data-project="${prev.id}" rel="prev"><span class="flip">${arrow}</span> ${esc(t.prev)}</a><a class="btn" href="#project-${next.id}" data-project="${next.id}" rel="next">${esc(t.next)} ${arrow}</a></nav>`;
}

export function expertiseSec(lang) {
  const t = ui[lang];
  const grp = s => `<li class="sg ${s.kind}"><h3>${esc(s[lang].t)}</h3><ul>${s[lang].i.map(x => `<li>${esc(x)}</li>`).join('')}</ul></li>`;
  return `<p class="kl">${esc(t.practice)}</p><ul class="sgrid">${skills.filter(s => s.kind === 'practice').map(grp).join('')}</ul>
<p class="kl s">${esc(t.study)}</p><p class="note">${esc(t.studyNote)}</p><ul class="sgrid st1">${skills.filter(s => s.kind === 'study').map(grp).join('')}</ul>`;
}

export function educationSec(lang) {
  const e = education[lang];
  return `<article class="edu"><p class="st">${esc(e.period)} · ${esc(e.status)}</p><h3 class="disp">${esc(e.degree)}</h3><p class="school">${esc(e.school)}</p><p class="loc">${esc(e.loc)}</p>
<h4>${esc(e.dirTitle)}</h4><p>${esc(e.dir)}</p></article>`;
}

export function leadershipSec(lang) {
  const l = leadership[lang];
  return `<h3 class="disp sub2">${esc(l.title)}</h3><p class="lead">${esc(l.text)}</p><h4>${esc(l.coreTitle)}</h4>
<ol class="flow">${l.stages.map(s => `<li><b>${esc(s.t)}</b><ul>${s.i.map(x => `<li>${esc(x)}</li>`).join('')}</ul></li>`).join('')}</ol>`;
}

export function contactSec(lang) {
  const c = contact[lang], t = ui[lang];
  const row = (k, v, href, extra = '') => `<li><span class="k">${esc(k)}</span>${href ? `<a href="${esc(href)}"${href.startsWith('http') ? ' target="_blank" rel="noopener me"' : ''}>${esc(v)}</a>` : `<span>${esc(v)}</span>`}${extra}</li>`;
  return `<h3 class="disp sub2">${esc(c.title)}</h3><p class="lead">${esc(c.text)}</p><ul class="clist">
${row(t.email, site.email, 'mailto:' + site.email, `<button type="button" class="mini" data-copyemail>${esc(t.copyEmail)}</button>`)}
${row('LinkedIn', 'linkedin.com/in/afnan-altamimi-75961a2a2', site.linkedin)}
${row('GitHub', 'github.com/afnan-altamimi', site.github)}
${row(t.website, 'afnanaltamimi.com', site.url)}
${row(t.location, c.loc)}</ul>
<a class="btn pri" href="resume.html${lang === 'ar' ? '#ar' : ''}" data-resume>${esc(t.resume)}</a>`;
}

export const bodies = { about, experience: experienceSec, projects: projectsSec, expertise: expertiseSec, education: educationSec, leadership: leadershipSec, contact: contactSec };
export const order = ['about', 'experience', 'projects', 'expertise', 'education', 'leadership', 'contact'];

export function section(id, lang, tag = 'h2') {
  return head(id, lang, tag) + `<div class="sb">${bodies[id](lang)}</div>`;
}

/* Portfolio body under the hero (also the no-WebGL / no-JS view) */
export function portfolio(lang) {
  const t = ui[lang];
  const nav = `<nav class="pnavs" aria-label="${esc(t.sections)}">${order.map(id => `<a href="#${id}">${esc(secTitle(id, lang))}</a>`).join('')}</nav>`;
  const details = `<div class="pdl">${projects.map(p => `<article class="pd" id="project-${p.id}">${(p.aliases || []).map(a => `<span id="project-${a}" class="alias"></span>`).join('')}${projectDetail(p.id, lang, 'h3')}</article>`).join('')}</div>`;
  return nav + order.map(id => `<section id="${id}" class="sec" aria-labelledby="${id}-h">${section(id, lang)}${id === 'projects' ? details : ''}</section>`).join('') +
    `<footer class="ft"><p>${esc(t.footer)}</p><p>${esc(t.brand)} · ${esc(site.version)}</p></footer>`;
}

/* Printable resume: concise (about two A4 pages); the website holds the full detail. */
export function resume(lang) {
  const p = profile[lang], t = ui[lang], c = contact[lang], e = education[lang], r = resumeData[lang];
  return `<header class="rh"><h1>${esc(p.name)}</h1><p class="rt">${esc(p.title)}</p><p class="rs">${esc(p.sub)}</p>
<ul class="rc"><li><a href="mailto:${esc(site.email)}">${esc(site.email)}</a></li><li><a href="${esc(site.linkedin)}">linkedin.com/in/afnan-altamimi-75961a2a2</a></li><li><a href="${esc(site.github)}">github.com/afnan-altamimi</a></li><li><a href="${esc(site.url)}/">afnanaltamimi.com</a></li><li>${esc(c.loc)}</li></ul></header>
<section><h2>${esc(t.summary)}</h2><p>${esc(p.summary)}</p></section>
<section><h2>${esc(sections[0][lang])}</h2>${experience.map(x => `<article><div class="rr"><h3>${esc(x[lang].role)}</h3><span>${esc(x[lang].period)}</span></div><p class="ro">${esc(orgs[x.org][lang])} · ${esc(x[lang].loc)}</p><ul>${x[lang].points.map(q => `<li>${esc(q)}</li>`).join('')}</ul></article>`).join('')}</section>
<section><h2>${esc(t.selected)}</h2><ul class="rp">${r.projects.map(([id, txt]) => `<li><b>${esc(projects.find(q => q.id === id)[lang].title)}</b> — ${esc(txt)}</li>`).join('')}</ul>
<p class="rl">${esc(t.fullPortfolio)}: <a href="${esc(site.url)}/#projects">afnanaltamimi.com/#projects</a></p></section>
<section><h2>${esc(t.skillsT)}</h2><dl class="rk">${r.skills.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></section>
<section><h2>${esc(sections[3][lang])}</h2><div class="rr"><h3>${esc(e.degree)}</h3><span>${esc(e.period)} · ${esc(e.status)}</span></div><p class="ro">${esc(e.school)} · ${esc(e.loc)}</p></section>`;
}
