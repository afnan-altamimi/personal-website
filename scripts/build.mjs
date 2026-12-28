// Builds every page of the site from src/content.mjs. Run: node scripts/build.mjs
import { writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as C from '../src/content.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const { site, ui, profile, experience, capabilities, education, contact, domains, statuses, cases, archive, resume } = C;
const UPDATED = '2026-12-28';
const LANGS = ['en', 'ar'];
const out = [];

const e = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pre = l => (l === 'ar' ? '/ar' : '');
const home = l => (l === 'ar' ? '/ar/' : '/');
const pad = n => String(n).padStart(2, '0');
const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const caseUrl = (l, slug) => `${pre(l)}/work/${slug}/`;
const resumeUrl = l => `${pre(l)}/resume/`;
const other = l => (l === 'en' ? 'ar' : 'en');

const I = {
  arrow: '<svg class="arr" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
  down: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v9M4 7.5l4 4 4-4M2.5 14h11" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
  menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  back: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M14 8H3M7 4 3 8l4 4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
  print: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6V2h8v4M4 12H2V6h12v6h-2M4 9h8v5H4z" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>'
};
const MARK = '<svg class="mark" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="7" fill="#121418"/><path d="M7.5 23 13 9l5.5 14M10 18h6" fill="none" stroke="#F6F4EF" stroke-width="1.7" stroke-linejoin="round"/><path d="M17.5 23 21 14l3.5 9" fill="none" stroke="#8FC7B4" stroke-width="1.7" stroke-linejoin="round"/></svg>';

const person = l => ({
  '@type': 'Person', '@id': `${site.url}/#person`,
  name: profile.en.name, alternateName: profile.ar.name,
  jobTitle: l === 'ar' ? experience[0].ar.title : experience[0].en.title,
  description: profile[l].value,
  url: site.url + home(l), email: `mailto:${site.email}`,
  image: `${site.url}/assets/img/og-${l}.jpg`,
  sameAs: [site.linkedin, site.github],
  worksFor: { '@type': 'Organization', name: experience[0].org },
  address: { '@type': 'PostalAddress', addressCountry: 'SA' },
  knowsAbout: ['Enterprise software engineering', 'ERP systems', 'Odoo', 'Python', 'PostgreSQL', 'Systems integration', 'Workflow automation', 'Technical project management', 'Data science']
});

function head(l, { title, desc, path, alt, type = 'website', ld, noindex }) {
  const url = site.url + path;
  const altUrl = alt ? site.url + alt : null;
  const enUrl = l === 'en' ? url : altUrl, arUrl = l === 'ar' ? url : altUrl;
  return `<!DOCTYPE html>
<html lang="${l}" dir="${l === 'ar' ? 'rtl' : 'ltr'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(title)}</title>
<meta name="description" content="${e(desc)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
${enUrl && arUrl ? `<link rel="alternate" hreflang="en" href="${enUrl}">\n<link rel="alternate" hreflang="ar" href="${arUrl}">\n<link rel="alternate" hreflang="x-default" href="${enUrl}">` : ''}
<meta name="author" content="${e(profile.en.name)}">
<meta name="theme-color" content="#F6F4EF">
<meta name="color-scheme" content="light">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="${e(profile[l].name)}">
<meta property="og:title" content="${e(title)}">
<meta property="og:description" content="${e(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site.url}/assets/img/og-${l}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${e(profile[l].name + ' — ' + profile[l].headline)}">
<meta property="og:locale" content="${l === 'ar' ? 'ar_SA' : 'en_US'}">
<meta property="og:locale:alternate" content="${l === 'ar' ? 'en_US' : 'ar_SA'}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
${l === 'ar'
    ? '<link rel="preload" href="/assets/fonts/noto-naskh-arabic-arabic-600-normal.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="preload" href="/assets/fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2" as="font" type="font/woff2" crossorigin>'
    : '<link rel="preload" href="/assets/fonts/source-serif-4-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="preload" href="/assets/fonts/inter-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>'}
<link rel="stylesheet" href="/assets/css/site.css?v=${UPDATED}">
<script>document.documentElement.classList.add('js')</script>
${ld ? `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>` : ''}
</head>`;
}

function header(l, { alt, current }) {
  const u = ui[l], h = home(l);
  const nav = ['work', 'experience', 'capabilities', 'education', 'contact']
    .map(k => `<a href="${h}#${k}">${e(u.nav[k])}</a>`).join('') + `<a class="m-only" href="${resumeUrl(l)}">${e(u.resume)}</a>`;
  return `<a class="skip" href="#main">${e(u.skip)}</a>
<header class="site-h">
 <div class="wrap">
  <a class="brand" href="${h}"${current === 'home' ? ' aria-current="page"' : ''}>${MARK}<span class="bn">${e(profile[l].name)}</span></a>
  <nav class="nav" id="nav" aria-label="${l === 'ar' ? 'التنقل الرئيسي' : 'Main'}">${nav}</nav>
  <div class="h-act">
   <a class="lang" href="${alt}" lang="${other(l)}" hreflang="${other(l)}">${e(u.otherLang)}</a>
   <a class="btn sm" href="${resumeUrl(l)}"${current === 'resume' ? ' aria-current="page"' : ''}>${e(u.resume)}</a>
   <button class="menu-b" type="button" aria-controls="nav" aria-expanded="false"><span class="vh">${e(u.menu)}</span>${I.menu}</button>
  </div>
 </div>
</header>`;
}

function footer(l, alt) {
  const u = ui[l], h = home(l);
  return `<footer class="site-f">
 <div class="wrap">
  <span>© 2026 ${e(profile[l].name)} · ${e(u.rights)}</span>
  <nav aria-label="${l === 'ar' ? 'روابط التذييل' : 'Footer'}">
   <a href="${h}#work">${e(u.nav.work)}</a><a href="${resumeUrl(l)}">${e(u.resume)}</a><a href="mailto:${site.email}">${e(u.emailMe)}</a><a href="${site.linkedin}" rel="me noopener">LinkedIn</a><a href="${site.github}" rel="me noopener">GitHub</a><a href="${alt}" lang="${other(l)}" hreflang="${other(l)}">${e(u.otherLang)}</a>
  </nav>
 </div>
</footer>`;
}

const tail = (extra = '') => `${extra}<script src="/assets/js/site.js?v=${UPDATED}" defer></script>
</body>
</html>
`;

const pill = (l, st) => `<span class="pill ${st}">${e(statuses[st][l])}</span>`;
const orgOf = (l, c) => c.org || ui[l].professionalWork;

function secHead(l, n, id, title, intro) {
  return `<div class="sec-h"><span class="idx mono">${pad(n)}</span><div><h2 id="${id}-t">${e(title)}</h2>${intro ? `<p>${e(intro)}</p>` : ''}</div></div>`;
}

/* ---------------- home ---------------- */
function homePage(l) {
  const u = ui[l], p = profile[l], alt = home(other(l));
  const featured = cases.slice(0, 3), more = cases.slice(3);
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'ProfilePage', '@id': site.url + home(l), url: site.url + home(l), name: `${p.name} — ${p.headline}`, inLanguage: l, dateModified: UPDATED, mainEntity: { '@id': `${site.url}/#person` } },
    person(l),
    { '@type': 'WebSite', '@id': `${site.url}/#site`, url: site.url + '/', name: profile.en.name, inLanguage: ['en', 'ar'] }
  ] };
  const sections = { about: '#about', experience: '#experience', projects: '#work', portfolio: '#work', expertise: '#capabilities', skills: '#capabilities', education: '#education', leadership: '#experience', contact: '#contact', galaxy: '', home: '', en: '', ar: '' };
  const legacyScript = `<script>window.__legacy=${JSON.stringify({ p: C.legacy, s: sections })}</script>\n`;

  const hero = `<section class="hero" aria-labelledby="name">
 <div class="wrap">
  <div class="hero-g">
   <div>
    <p class="eyebrow mono"><span class="dot" aria-hidden="true"></span>${e(contact[l].place)}</p>
    <h1 id="name">${e(p.name)}</h1>
    <p class="pos"><b>${e(p.headline)}</b> — ${e(p.headline2)}</p>
    <p class="val">${e(p.value)}</p>
    <div class="ctas">
     <a class="btn" href="#work">${e(u.selectedWork)} ${I.arrow}</a>
     <a class="btn ghost" href="${site.pdf[l]}" download>${I.down} ${e(u.resume)} (PDF)</a>
     <a class="btn ghost" href="mailto:${site.email}">${e(u.emailMe)}</a>
    </div>
   </div>
   <dl class="facts">${p.facts.map(f => `<div><dt>${e(f.k)}</dt><dd>${e(f.v)}</dd></div>`).join('')}</dl>
  </div>
  <p class="study"><span class="tag mono">${e(u.study)}</span><span>${e(p.study)} · ${e(education[l].status)}</span></p>
 </div>
</section>
<div class="wrap"><p class="domains"><span class="mono">${e(p.domainsLabel)}</span>${p.domains.map(d => `<span>${e(d)}</span>`).join('')}</p></div>`;

  const work = `<section class="sec" id="work" aria-labelledby="work-t">
 <div class="wrap">
  ${secHead(l, 1, 'work', u.selectedWork, u.workIntro)}
  <ol class="feat rv">${featured.map((c, i) => `<li><a class="fw" href="${caseUrl(l, c.slug)}">
   <span class="n mono">${pad(i + 1)}</span>
   <div><span class="mono" style="color:var(--mute)">${e(domains[c.domain][l])}</span><h3>${e(c[l].title)}</h3><p>${e(c[l].dek)}</p><span class="go">${e(u.readCase)} ${I.arrow}</span></div>
   <div class="meta"><div><span class="k mono">${e(u.organization)}</span><span>${e(orgOf(l, c))}</span></div><div class="r"><span class="k mono">${e(u.role)}</span><span>${e(c[l].role)}</span></div><div><span class="k mono">${e(u.status)}</span>${pill(l, c.status)}</div></div>
  </a></li>`).join('')}</ol>
  <div class="more-h"><h3>${e(u.moreCases)}</h3></div>
  <ol class="cl rv">${more.map((c, i) => `<li><a href="${caseUrl(l, c.slug)}"><span class="n mono">${pad(i + 4)} · ${e(domains[c.domain][l])}</span><h4>${e(c[l].title)}</h4><p>${e(c[l].dek)}</p>${pill(l, c.status)}</a></li>`).join('')}</ol>
  <div class="arch rv" id="archive">
   <div class="arch-h"><h3>${e(u.archive)}</h3><p>${e(u.archiveIntro)}</p></div>
   ${archive.map(a => { const rel = a.related && cases.find(c => c.slug === a.related); return `<details id="a-${a.id}"><summary><span class="t">${e(a[l].title)}</span><span class="d">${e(domains[a.domain][l])}</span>${pill(l, a.status)}<span class="x" aria-hidden="true"></span></summary><div class="body"><p>${e(a[l].text)}</p><div><ul class="tags">${a[l].tags.map(t => `<li>${e(t)}</li>`).join('')}</ul>${rel ? `<p class="rel" style="margin-top:14px">${e(u.related)}: <a href="${caseUrl(l, rel.slug)}">${e(rel[l].title)}</a></p>` : ''}</div></div></details>`; }).join('\n   ')}
  </div>
 </div>
</section>`;

  const about = `<section class="sec" id="about" aria-labelledby="about-t">
 <div class="wrap about-g rv">
  <div class="lab"><span class="mono">${pad(2)}</span><h2 id="about-t">${e(p.aboutTitle)}</h2></div>
  <div><p class="lead">${e(p.about[0])}</p><div class="cols"><p>${e(p.about[1])}</p><p>${e(p.about[2])}</p></div></div>
 </div>
</section>`;

  const exp = `<section class="sec" id="experience" aria-labelledby="experience-t">
 <div class="wrap">
  ${secHead(l, 3, 'experience', u.nav.experience, u.expIntro)}
  <ol class="tl">${experience.map(x => { const r = x[l]; return `<li class="role rv">
   <div class="when"><span class="y num">${l === 'ar' ? ar(x.from) : x.from}</span><span class="p">${e(r.period)}</span></div>
   <div class="what"><h3>${e(r.title)}</h3><p class="org">${e(x.org)} <span>· ${e(r.place)}</span></p><p class="rs">${e(r.scope)}</p>
    <div class="grp${r.groups.length === 1 ? ' one' : ''}">${r.groups.map(g => `<div><h4>${e(g.t)}</h4><ul>${g.i.map(i => `<li>${e(i)}</li>`).join('')}</ul></div>`).join('')}</div>
   </div></li>`; }).join('')}</ol>
 </div>
</section>`;

  const caps = `<section class="sec" id="capabilities" aria-labelledby="capabilities-t">
 <div class="wrap">
  ${secHead(l, 4, 'capabilities', u.nav.capabilities, u.capsIntro)}
  <ul class="caps rv">${capabilities.map((c, i) => `<li><span class="n mono">${pad(i + 1)}</span><h3>${e(c[l].t)}</h3><p>${e(c[l].d)}</p><span class="tech">${c[l].i.map(e).join(' · ')}</span></li>`).join('')}</ul>
 </div>
</section>`;

  const ed = education[l];
  const edu = `<section class="sec night" id="education" aria-labelledby="education-t">
 <div class="wrap">
  ${secHead(l, 5, 'education', u.nav.education, u.eduIntro)}
  <div class="edu rv">
   <div><p class="deg">${e(ed.degree)}</p><p class="sch">${e(ed.school)}</p><p class="mt"><span>${e(ed.place)} · ${e(ed.period)}</span><span class="badge">${e(ed.status)}</span></p><p class="intro">${e(ed.intro)}</p></div>
   <div><h3>${e(ed.focusTitle)}</h3><ul class="focus">${ed.focus.map(f => `<li>${e(f)}</li>`).join('')}</ul></div>
   <div><h3>${e(ed.courseTitle)}</h3><ul class="courses">${ed.courses.map((c, i) => `<li><span>${pad(i + 1)}</span>${e(c)}</li>`).join('')}</ul><p class="next">${e(ed.next)}</p></div>
  </div>
 </div>
</section>`;

  const ct = contact[l];
  const con = `<section class="contact" id="contact" aria-labelledby="contact-t">
 <div class="wrap rv">
  <span class="mono" style="color:var(--mute)">${pad(6)}</span>
  <h2 id="contact-t" style="margin-top:18px">${e(ct.title)}</h2>
  <p class="txt">${e(ct.text)}</p>
  <p class="mail"><a href="mailto:${site.email}">${e(site.email)}</a><button class="copy" type="button" data-copy="${site.email}" data-done="${e(u.copied)}" hidden>${e(u.copy)}</button></p>
  <div class="links">
   <a href="${site.linkedin}" rel="me noopener"><span class="k mono">LinkedIn</span><span class="v">${e(site.linkedinLabel)}</span></a>
   <a href="${site.github}" rel="me noopener"><span class="k mono">GitHub</span><span class="v">${e(site.githubLabel)}</span></a>
   <a href="${resumeUrl(l)}"><span class="k mono">${e(u.resume)}</span><span class="v">${e(u.viewResume)} · PDF</span></a>
   <div><span class="k mono">${l === 'ar' ? 'الموقع' : 'Location'}</span><span class="v">${e(ct.place)}</span></div>
  </div>
 </div>
</section>`;

  const title = `${p.name} — ${p.headline} | ${p.headline2}`;
  const html = head(l, { title, desc: `${p.value} ${p.study}.`, path: home(l), alt, ld })
    + `\n<body>\n${header(l, { alt, current: 'home' })}\n<main id="main">\n${hero}\n${work}\n${about}\n${exp}\n${caps}\n${edu}\n${con}\n</main>\n${footer(l, alt)}\n` + tail(legacyScript);
  write(home(l) + 'index.html', html);
  out.push({ path: home(l), alt });
}

/* ---------------- case study ---------------- */
function flow(l, c) {
  return `<figure class="flow"><ol>${c.diagram.map(col => `<li class="col">${col.map(n => `<span class="node">${e(n[l])}</span>`).join('')}</li>`).join('')}</ol><figcaption>${e(ui[l].diagramNote)}</figcaption></figure>`;
}
function casePage(l, c, i) {
  const u = ui[l], s = u.sections, d = c[l], path = caseUrl(l, c.slug), alt = caseUrl(other(l), c.slug);
  const prev = cases[(i + cases.length - 1) % cases.length], next = cases[(i + 1) % cases.length];
  let n = 0;
  const sec = (title, body) => `<section class="cs"><h2><span class="num">${pad(++n)}</span>${e(title)}</h2><div class="bd">${body}</div></section>`;
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Article', '@id': site.url + path, headline: d.title, description: d.dek, inLanguage: l, url: site.url + path, image: `${site.url}/assets/img/og-${l}.jpg`, dateModified: UPDATED, author: { '@id': `${site.url}/#person` }, about: c.stack, isPartOf: { '@id': `${site.url}/#site` } },
    person(l),
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: profile[l].name, item: site.url + home(l) },
      { '@type': 'ListItem', position: 2, name: u.selectedWork, item: `${site.url}${home(l)}#work` },
      { '@type': 'ListItem', position: 3, name: d.title, item: site.url + path } ] }
  ] };
  const body = `<main id="main">
<div class="wrap">
 <p class="crumb"><a href="${home(l)}#work">${I.back} ${e(u.backToWork)}</a></p>
 <header class="c-hero">
  <p class="kick mono"><span>${e(u.caseStudy)} ${pad(i + 1)}</span><span aria-hidden="true">·</span><span>${e(domains[c.domain][l])}</span></p>
  <h1>${e(d.title)}</h1>
  <p class="dek">${e(d.dek)}</p>
  <dl class="c-meta">
   <div><dt class="mono">${e(u.role)}</dt><dd>${e(d.role)}</dd></div>
   <div><dt class="mono">${e(u.organization)}</dt><dd>${e(orgOf(l, c))}${c.years ? `<br><span style="color:var(--mute)">${e(l === 'ar' ? ar(c.years) : c.years)}${c.years.endsWith('—') ? ' ' + e(u.present) : ''}</span>` : ''}</dd></div>
   <div><dt class="mono">${e(u.domain)}</dt><dd>${e(domains[c.domain][l])}</dd></div>
   <div><dt class="mono">${e(u.status)}</dt><dd>${pill(l, c.status)}</dd></div>
  </dl>
 </header>
 ${sec(s.overview, `<p class="big">${e(d.overview)}</p>`)}
 ${sec(s.challenge, `<p>${e(d.challenge)}</p>`)}
 ${sec(s.role, `<ul class="ticks">${d.ownership.map(x => `<li>${e(x)}</li>`).join('')}</ul>`)}
 ${sec(s.architecture, `<p>${e(d.architecture)}</p>${flow(l, c)}`)}
 ${sec(s.approach, `<ol class="steps">${d.approach.map(x => `<li>${e(x)}</li>`).join('')}</ol>`)}
 ${sec(s.challenges, `<table class="ct"><thead><tr><th scope="col">${e(u.challengeL)}</th><th scope="col">${e(u.solutionL)}</th></tr></thead><tbody>${d.challenges.map(([a, b]) => `<tr><td data-l="${e(u.challengeL)}">${e(a)}</td><td data-l="${e(u.solutionL)}">${e(b)}</td></tr>`).join('')}</tbody></table>`)}
 ${sec(s.stack, `<ul class="stack">${c.stack.map(t => `<li>${e(t)}</li>`).join('')}</ul><h3 class="mono" style="margin:32px 0 6px;color:var(--mute);font-weight:500">${e(s.scope)}</h3><ul class="scope">${d.scope.map(x => `<li>${e(x)}</li>`).join('')}</ul>`)}
 ${sec(s.impact, `<ul class="ticks">${d.impact.map(x => `<li>${e(x)}</li>`).join('')}</ul>`)}
 ${sec(s.status, `<div class="st-box">${pill(l, c.status)}<p>${e(d.statusNote)}</p></div>`)}
 <nav class="pn" aria-label="${e(u.moreCases)}">
  <a href="${caseUrl(l, prev.slug)}" rel="prev"><span class="k mono">${e(u.prevCase)}</span><span class="t">${e(prev[l].title)}</span></a>
  <a href="${caseUrl(l, next.slug)}" rel="next"><span class="k mono">${e(u.nextCase)}</span><span class="t">${e(next[l].title)}</span></a>
 </nav>
</div>
</main>`;
  const html = head(l, { title: `${d.title} — ${u.caseStudy} | ${profile[l].name}`, desc: d.dek, path, alt, type: 'article', ld })
    + `\n<body>\n${header(l, { alt })}\n${body}\n<div style="height:clamp(48px,8vw,96px)"></div>\n${footer(l, alt)}\n` + tail();
  write(path + 'index.html', html);
  out.push({ path, alt });
}

/* ---------------- résumé ---------------- */
function resumeSheet(l) {
  const u = ui[l], p = profile[l], r = resume[l], ed = education[l];
  return `<article class="sheet" lang="${l}">
 <header>
  <h1>${e(p.name)}</h1>
  <p class="tl1">${e(p.headline)} | ${e(p.headline2)}</p>
  <p class="tl2">${e(p.study)} (${e(ed.status)})</p>
  <p class="ci"><span>${e(contact[l].place)}</span><a href="mailto:${site.email}">${e(site.email)}</a><a href="${site.linkedin}">${e(site.linkedinLabel)}</a><a href="${site.url}">afnanaltamimi.com</a><a href="${site.github}">${e(site.githubLabel)}</a></p>
 </header>
 <section><h2>${e(u.summary)}</h2><p>${e(r.summary)}</p></section>
 <section><h2>${e(u.experienceT)}</h2>${experience.map(x => { const y = x[l]; return `<div class="job"><div class="jh"><b>${e(y.title)}</b><span>${e(y.period)}</span></div><div class="jo">${e(x.org)} · ${e(y.place)}</div><ul>${y.groups.flatMap(g => g.i).map(i => `<li>${e(i)}</li>`).join('')}</ul></div>`; }).join('')}</section>
 <section class="pr"><h2>${e(u.selectedProjects)}</h2><ul>${r.projects.map(([slug, t]) => { const c = cases.find(k => k.slug === slug); return `<li><b>${e(c[l].title)}</b> — ${e(t)}</li>`; }).join('')}</ul><p style="margin-top:6px">${e(u.portfolioLink)}: <a href="${site.url}${pre(l)}/#work">afnanaltamimi.com${pre(l)}/#work</a></p></section>
 <section><h2>${e(u.skillsT)}</h2><dl class="sk">${r.skills.map(([k, v]) => `<dt>${e(k)}</dt><dd>${e(v)}</dd>`).join('')}</dl></section>
 <section><h2>${e(u.educationT)}</h2><div class="job"><div class="jh"><b>${e(ed.degree)}</b><span>${e(ed.period)}</span></div><div class="jo">${e(ed.school)} · ${e(ed.place)} · ${e(ed.status)}</div><p>${e(ed.focusTitle)}: ${ed.focus.map((f, i) => e(i && l === 'en' && !/^[A-Z]{2}/.test(f) ? f[0].toLowerCase() + f.slice(1) : f)).join(l === 'ar' ? '، ' : ', ')}.</p></div></section>
</article>`;
}
function resumePage(l) {
  const u = ui[l], path = resumeUrl(l), alt = resumeUrl(other(l));
  const ld = { '@context': 'https://schema.org', '@graph': [{ '@type': 'ProfilePage', url: site.url + path, name: `${profile[l].name} — ${u.resumeTitle}`, inLanguage: l, dateModified: UPDATED, mainEntity: { '@id': `${site.url}/#person` } }, person(l)] };
  const html = head(l, { title: `${u.resumeTitle} — ${profile[l].name}`, desc: resume[l].summary, path, alt, type: 'profile', ld })
    + `\n<body>\n${header(l, { alt, current: 'resume' })}\n<main id="main">\n<div class="wrap">\n <div class="r-bar"><h1>${e(u.resumeTitle)}</h1><div class="acts"><a class="btn" href="${site.pdf[l]}" download>${I.down} ${e(u.downloadPdf)}</a><button class="btn ghost noprint" type="button" onclick="window.print()">${I.print} ${e(u.print)}</button><a class="btn ghost" href="${alt}" lang="${other(l)}" hreflang="${other(l)}">${e(u.otherLang)}</a></div></div>\n</div>\n${resumeSheet(l)}\n</main>\n${footer(l, alt)}\n` + tail();
  write(path + 'index.html', html);
  out.push({ path, alt });
}

/* ---------------- small pages ---------------- */
const redirect = (to, title, js) => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>${e(title)}</title><meta name="robots" content="noindex"><link rel="canonical" href="${site.url}${to}"><meta http-equiv="refresh" content="0; url=${to}">
<script>location.replace(${js || JSON.stringify(to)})</script></head>
<body><p><a href="${to}">${e(title)}</a></p></body></html>
`;

function notFound() {
  const html = head('en', { title: `Page not found — ${profile.en.name}`, desc: profile.en.value, path: '/404.html', noindex: true })
    + `\n<body>\n${header('en', { alt: '/ar/' })}\n<main id="main"><div class="wrap nf"><p class="mono" style="color:var(--mute)">404</p><h1>${e(ui.en.notFound)}</h1><p><a href="/">${e(ui.en.notFoundLink)}</a></p><p lang="ar" dir="rtl" style="margin-top:40px;font-family:'IBM Plex Sans Arabic',sans-serif">${e(ui.ar.notFound)} <a href="/ar/">${e(ui.ar.notFoundLink)}</a></p></div></main>\n${footer('en', '/ar/')}\n` + tail();
  write('/404.html', html);
}

function write(p, s) {
  const f = join(ROOT, p.replace(/^\//, ''));
  mkdirSync(dirname(f), { recursive: true });
  writeFileSync(f, s);
}

/* ---------------- run ---------------- */
for (const d of ['ar', 'work', 'resume']) { const f = join(ROOT, d); if (existsSync(f)) rmSync(f, { recursive: true }); }
LANGS.forEach(l => { homePage(l); cases.forEach((c, i) => casePage(l, c, i)); resumePage(l); });
notFound();
write('/resume.html', redirect('/resume/', 'Résumé — Afnan Altamimi', `location.hash==='#ar'?'/ar/resume/':'/resume/'`));
write('/work/index.html', redirect('/#work', 'Selected work — Afnan Altamimi'));
write('/ar/work/index.html', redirect('/ar/#work', 'أعمال مختارة — أفنان التميمي'));

const sm = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${out.map(o => { const en = o.path.startsWith('/ar') ? o.alt : o.path, ar = o.path.startsWith('/ar') ? o.path : o.alt; return ` <url><loc>${site.url}${o.path}</loc><lastmod>${UPDATED}</lastmod><xhtml:link rel="alternate" hreflang="en" href="${site.url}${en}"/><xhtml:link rel="alternate" hreflang="ar" href="${site.url}${ar}"/></url>`; }).join('\n')}
</urlset>
`;
write('/sitemap.xml', sm);
write('/robots.txt', `User-agent: *\nAllow: /\nDisallow: /backups/\nDisallow: /scripts/\nDisallow: /src/\n\nSitemap: ${site.url}/sitemap.xml\n`);
console.log(`built ${out.length} pages + 404, redirects, sitemap`);
