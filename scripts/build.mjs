// Builds every page of the site from src/content.mjs.
//   node scripts/build.mjs            -> site for afnanaltamimi.com
//   PREVIEW=1 node scripts/build.mjs  -> same pages with links to index.html (for static previews)
import { writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as C from '../src/content.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const { site, ui, profile, experience, capabilities, education, contact, domains, statuses, cases, archive, resume, caseExtra, impact, eduExtra } = C;
const X = slug => caseExtra[slug];
const UPDATED = '2026-12-29';
const PREVIEW = !!process.env.PREVIEW;
const out = [];

const e = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pad = n => String(n).padStart(2, '0');
const arD = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const other = l => (l === 'en' ? 'ar' : 'en');
const pre = l => (l === 'ar' ? '/ar' : '');
const P = {
  home: l => (l === 'ar' ? '/ar/' : '/'),
  case: (l, s) => `${pre(l)}/work/${s}/`,
  resume: l => `${pre(l)}/resume/`
};

// relative link from the page being written to a site path
let CUR = '/';
function u(to) {
  if (/^(https?:|mailto:)/.test(to)) return to;
  const [path, hash] = to.split('#');
  const fromDir = CUR.endsWith('/') ? CUR : posix.dirname(CUR) + '/';
  let r = posix.relative(fromDir, path || fromDir);
  if ((path || '').endsWith('/') || path === '') r = r ? r + '/' : './';
  if (PREVIEW && r.endsWith('/')) r += 'index.html';
  if (r === './' && hash !== undefined && CUR.endsWith('/')) r = PREVIEW ? 'index.html' : '';
  return r + (hash !== undefined ? '#' + hash : '');
}
const asset = p => u(p).replace(/\/index\.html$/, '/');

const I = {
  arrow: '<svg class="arr" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  down: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v9M4 7.5l4 4 4-4M2.5 14h11" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  back: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M14 8H3M7 4 3 8l4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  print: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6V2h8v4M4 12H2V6h12v6h-2M4 9h8v5H4z" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>'
};
const MARK = (c = 'mark') => `<svg class="${c}" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="mk-${c}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6F2FB"/><stop offset=".55" stop-color="#C5A5E1"/><stop offset="1" stop-color="#B37FC3"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="#100C18" stroke="rgba(197,165,225,.35)"/><path d="M8 46 18 17 28 46M12 35h12M36 46 46 17 56 46M40 35h12" fill="none" stroke="url(#mk-${c})" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/><path d="m27.5 48 9.5-31" stroke="#9D74E0" stroke-width="2.2" stroke-linecap="round"/></svg>`;

/* domain motifs: small drawings of what each system handles */
function motif(kind, cls = 'motif') {
  const box = b => `<svg class="${cls}" viewBox="0 0 120 72" fill="none" aria-hidden="true">${b}</svg>`;
  const R = (x, y, w, h, o, r = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="currentColor" fill-opacity="${o}"/>`;
  if (kind === 'grid') { let s = ''; const f = [1,1,1,0,1,1,0, 1,0,1,1,1,0,0, 1,1,1,1,0,1,0, 1,1,0,1,1,1,0]; f.forEach((v, i) => { s += R(4 + (i % 7) * 16, 6 + Math.floor(i / 7) * 16, 12, 12, v ? (i % 7 === 3 && i > 13 ? .95 : .55) : .12); }); return box(s); }
  if (kind === 'timetable') { let s = ''; [[4,30,.6],[38,22,.25],[64,52,.85]].forEach(([x,w,o]) => s += R(x, 6, w, 12, o)); [[4,46,.35],[54,26,.7],[84,32,.2]].forEach(([x,w,o]) => s += R(x, 22, w, 12, o)); [[4,20,.8],[28,40,.3],[72,44,.55]].forEach(([x,w,o]) => s += R(x, 38, w, 12, o)); [[4,58,.2],[66,24,.9],[94,22,.35]].forEach(([x,w,o]) => s += R(x, 54, w, 12, o)); return box(s); }
  if (kind === 'pipeline') return box(`<path d="M12 36H108" stroke="currentColor" stroke-opacity=".25" stroke-width="2"/><path d="M12 36H72" stroke="currentColor" stroke-width="2"/>${[12, 44, 76, 108].map((x, i) => `<circle cx="${x}" cy="36" r="${i < 3 ? 8 : 7}" fill="${i < 2 ? 'currentColor' : 'none'}" ${i < 2 ? '' : 'stroke="currentColor" stroke-width="2"'} ${i === 3 ? 'stroke-opacity=".35"' : ''}/>`).join('')}<path d="M40 16h8M72 16h8M8 56h8M104 56h8" stroke="currentColor" stroke-opacity=".4" stroke-width="2" stroke-linecap="round"/>`);
  if (kind === 'ledger') { let s = ''; [80, 52, 96, 38, 70].forEach((w, i) => { s += R(4, 6 + i * 13, w, 7, i === 2 ? .9 : .4, 3.5); s += `<path d="M${112} ${9.5 + i * 13}h4" stroke="currentColor" stroke-opacity=".6" stroke-width="2"/>`; }); return box(s); }
  if (kind === 'vote') { let s = ''; for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 - Math.PI / 2; s += `<circle cx="${60 + Math.cos(a) * 28}" cy="${36 + Math.sin(a) * 28}" r="5" fill="currentColor" fill-opacity="${i < 7 ? .85 : .2}"/>`; } return box(s + `<path d="m51 36 6 6 12-13" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`); }
  return box(`<rect x="30" y="4" width="60" height="64" rx="6" stroke="currentColor" stroke-opacity=".5" stroke-width="2"/>${[14, 24, 34, 44, 54].map((y, i) => `<path d="M40 ${y}h${[40, 30, 36, 22, 32][i]}" stroke="currentColor" stroke-opacity="${i === 2 ? 1 : .45}" stroke-width="3" stroke-linecap="round"/>`).join('')}<path d="M20 22c-6 0-6 4-6 7s0 7-5 7c5 0 5 4 5 7s0 7 6 7M100 22c6 0 6 4 6 7s0 7 5 7c-5 0-5 4-5 7s0 7-6 7" stroke="currentColor" stroke-width="2"/>`);
}

const person = l => ({
  '@type': 'Person', '@id': `${site.url}/#person`,
  name: profile.en.name, alternateName: profile.ar.name,
  jobTitle: experience[0][l].title, description: profile[l].value,
  url: site.url + P.home(l), email: `mailto:${site.email}`,
  image: `${site.url}/assets/img/og-${l}.jpg`,
  sameAs: [site.linkedin, site.github],
  worksFor: { '@type': 'Organization', name: experience[0].org },
  address: { '@type': 'PostalAddress', addressCountry: 'SA' },
  knowsAbout: ['Enterprise software engineering', 'ERP systems', 'Odoo', 'Python', 'PostgreSQL', 'Systems integration', 'Workflow automation', 'Technical project management', 'Data science']
});

function head(l, { title, desc, path, alt, type = 'website', ld, noindex, hue, fonts = [] }) {
  const url = site.url + path, altUrl = alt ? site.url + alt : null;
  const enUrl = l === 'en' ? url : altUrl, arUrl = l === 'ar' ? url : altUrl;
  const root = asset('/') || './';
  return `<!DOCTYPE html>
<html lang="${l}" dir="${l === 'ar' ? 'rtl' : 'ltr'}" data-root="${root}"${PREVIEW ? ' data-ix="1"' : ''}${hue ? ` style="--h:${hue}"` : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(title)}</title>
<meta name="description" content="${e(desc)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
${enUrl && arUrl ? `<link rel="alternate" hreflang="en" href="${enUrl}">\n<link rel="alternate" hreflang="ar" href="${arUrl}">\n<link rel="alternate" hreflang="x-default" href="${enUrl}">` : ''}
<meta name="author" content="${e(profile.en.name)}">
<meta name="theme-color" content="#07050C">
<meta name="color-scheme" content="dark">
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
<link rel="icon" href="${asset('/favicon.svg')}" type="image/svg+xml">
<link rel="icon" href="${asset('/favicon.ico')}" sizes="32x32">
<link rel="apple-touch-icon" href="${asset('/assets/img/apple-touch-icon.png')}">
${(l === 'ar' ? ['readex-pro-arabic-600-normal', 'ibm-plex-sans-arabic-arabic-400-normal'] : ['space-grotesk-latin-700-normal', 'inter-latin-400-normal']).concat(fonts).map(f => `<link rel="preload" href="${asset('/assets/fonts/' + f + '.woff2')}" as="font" type="font/woff2" crossorigin>`).join('\n')}
<link rel="stylesheet" href="${asset('/assets/css/site.css')}?v=${UPDATED}">
<script>document.documentElement.classList.add('js')</script>
${ld ? `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>` : ''}
</head>`;
}

function header(l, { alt, current }) {
  const t = ui[l], h = P.home(l);
  const nav = ['work', 'impact', 'experience', 'capabilities', 'education', 'contact'].map(k => `<a href="${u(h + '#' + k)}" data-sec="${k}">${e(t.nav[k])}</a>`).join('') + `<a class="m-only" href="${u(P.resume(l))}">${e(t.resume)}</a>`;
  return `<a class="skip" href="#main">${e(t.skip)}</a>
<div class="amb" aria-hidden="true"></div>
<header class="hdr">
 <div class="wrap">
  <a class="brand" href="${u(h)}"${current === 'home' ? ' aria-current="page"' : ''}>${MARK()}<span>${e(profile[l].name)}</span></a>
  <nav class="nav" id="nav" aria-label="${l === 'ar' ? 'التنقل الرئيسي' : 'Main'}">${nav}<span class="ind" aria-hidden="true"></span></nav>
  <div class="h-act">
   <a class="lang" href="${u(alt)}" lang="${other(l)}" hreflang="${other(l)}">${e(t.otherLang)}</a>
   <a class="btn sm" href="${u(P.resume(l))}"${current === 'resume' ? ' aria-current="page"' : ''}>${e(t.resume)}</a>
   <button class="menu-b" type="button" aria-controls="nav" aria-expanded="false"><span class="vh">${e(t.menu)}</span>${I.menu}</button>
  </div>
 </div>
 <span class="prog" aria-hidden="true"></span>
</header>`;
}

function footer(l, alt) {
  const t = ui[l], h = P.home(l);
  return `<footer class="ftr">
 <div class="wrap">
  <span>© 2026 ${e(profile[l].name)} · ${e(t.rights)}</span>
  <nav aria-label="${l === 'ar' ? 'روابط التذييل' : 'Footer'}"><a href="${u(h + '#work')}">${e(t.nav.work)}</a><a href="${u(P.resume(l))}">${e(t.resume)}</a><a href="mailto:${site.email}">${e(t.emailMe)}</a><a href="${site.linkedin}" rel="me noopener">LinkedIn</a><a href="${site.github}" rel="me noopener">GitHub</a><a href="${u(alt)}" lang="${other(l)}" hreflang="${other(l)}">${e(t.otherLang)}</a></nav>
 </div>
</footer>`;
}
const tail = (extra = '') => `${extra}<script src="${asset('/assets/js/site.js')}?v=${UPDATED}" defer></script>\n</body>\n</html>\n`;

const pill = (l, st) => `<span class="pill ${st}">${e(statuses[st][l])}</span>`;
const orgOf = (l, c) => c.org || ui[l].professionalWork;
const secHead = (l, lbl, id, title, intro) => `<div class="sec-h rv"><div><span class="lbl">${e(lbl)}</span><h2 id="${id}-t"><span class="g">${e(title)}</span></h2></div>${intro ? `<p>${e(intro)}</p>` : ''}</div>`;
// (legacy column flow kept for reference)
const flow = (l, c) => `<figure class="flow"><ol>${c.diagram.map(col => `<li class="col">${col.map(n => `<span class="node2">${e(n[l])}</span>`).join('')}</li>`).join('')}</ol><figcaption>${e(ui[l].diagramNote)}</figcaption></figure>`;

/* engineering diagram: layered columns; JS draws every link between neighbouring layers */
function archDia(l, c) {
  const x = X(c.slug);
  return `<figure class="flow arch2" data-arch>
 <ol>${c.diagram.map((col, k) => `<li class="col"><span class="a-l">${pad(k + 1)} · ${e(x.layers[k][l])}</span>${col.map(n => `<span class="node2">${e(n[l])}</span>`).join('')}</li>`).join('')}</ol>
 <svg class="a-w" aria-hidden="true"></svg>
 <figcaption><ul class="a-tags">${x.tags.map(t => `<li>${e(t)}</li>`).join('')}</ul><span>${e(ui[l].diagramNote)}</span></figcaption>
</figure>`;
}
const briefRows = (l, c, cls = 'brief') => { const b = X(c.slug).brief[l], t = ui[l]; return `<dl class="${cls}"><div><dt class="lbl">${e(t.briefC)}</dt><dd>${e(b.c)}</dd></div><div><dt class="lbl">${e(t.briefR)}</dt><dd>${e(b.r)}</dd></div><div><dt class="lbl">${e(t.briefO)}</dt><dd>${e(b.o)}</dd></div></dl>`; };

/* ---------------- hero system map ---------------- */
function sysmap(l) {
  const t = ui[l];
  const pos = [[13, 20], [13, 50], [13, 80], [87, 20], [87, 50], [87, 80]];
  const order = ['workforce-payroll', 'school-platform', 'financial-custody', 'legal-operations', 'governance-compliance', 'legal-document-automation'];
  const nodes = order.map(s => cases.find(c => c.slug === s));
  const wires = pos.map(([x, y], i) => {
    const left = x < 50, x1 = left ? x + 11 : x - 11, hx = left ? 33 : 67, hy = 50 + (y - 50) * .25;
    return `M${x1} ${y} C ${(x1 + hx) / 2} ${y}, ${(x1 + hx) / 2} ${hy}, ${hx} ${hy}`;
  });
  wires.push('M50 13 V33', 'M50 67 V87');
  return `<div class="sys rise" style="--d:.35s" aria-label="${e(t.mapLabel)}" role="group">
 <div class="sys-in">
  <div class="sys-bg"></div>
  <svg class="wires" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="wg" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#fff"/></linearGradient></defs>
   ${wires.map((d, i) => `<path class="base" data-w="${i}" d="${d}"/><path class="flow" data-f="${i}" d="${d}"/>`).join('')}
  </svg>
  ${nodes.map((c, i) => `<a class="node${pos[i][0] > 50 ? ' r' : ''}" data-n="${i}" href="${u(P.case(l, c.slug))}" style="left:${pos[i][0]}%;top:${pos[i][1]}%;--nh:${c.hue}" data-cap="${e(c[l].title)}"><i></i><b>${e(c.short[l])}</b><span>${e(statuses[c.status][l].split(' — ')[0])}</span></a>`).join('')}
  <div class="node aux" style="left:50%;top:8%;--nh:#C5A5E1"><b>${e(t.topNode)}</b></div>
  <div class="node aux" style="left:50%;top:92%;--nh:#C5A5E1"><b>${e(t.botNode)}</b></div>
  <div class="hub">${MARK('hm')}<b>${e(t.hubTitle)}</b><span>${e(t.hubSub)}</span></div>
 </div>
 <p class="sys-cap" aria-live="polite" data-def="${e(t.mapHint)}">${e(t.mapHint)}</p>
</div>`;
}

/* ---------------- home ---------------- */
function homePage(l) {
  const t = ui[l], p = profile[l], alt = P.home(other(l));
  CUR = P.home(l);
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'ProfilePage', '@id': site.url + P.home(l), url: site.url + P.home(l), name: `${p.name} — ${p.headline}`, inLanguage: l, dateModified: UPDATED, mainEntity: { '@id': `${site.url}/#person` } },
    person(l), { '@type': 'WebSite', '@id': `${site.url}/#site`, url: site.url + '/', name: profile.en.name, inLanguage: ['en', 'ar'] }] };
  const sections = { about: '#about', experience: '#experience', projects: '#work', portfolio: '#work', expertise: '#capabilities', skills: '#capabilities', education: '#education', leadership: '#experience', contact: '#contact', galaxy: '', home: '', en: '', ar: '' };
  const legacyScript = `<script>window.__legacy=${JSON.stringify({ p: C.legacy, s: sections })}</script>\n`;
  const nameHtml = l === 'en' ? p.name.split(' ').map(w => `<span>${e(w)}</span>`).join('') : `<span>${e(p.name)}</span>`;
  const statNum = k => { const m = k.match(/^([+]?)([\d٠-٩]+)([+]?)(.*)$/); if (!m) return e(k); const c = `<span class="cnt" data-to="${m[2]}">${e(m[2])}</span>`, uu = `<span class="u">${e(m[1] + m[3])}</span>`; return (l === 'ar' ? `<span dir="ltr">${uu}${c}</span>` : c + uu) + e(m[4]); };

  const hero = `<section class="hero" aria-labelledby="name">
 <div class="wrap">
  <div class="hero-g">
   <div>
    <p class="kick rise"><span class="live" aria-hidden="true"></span>${e(contact[l].place)}</p>
    <h1 id="name" class="name rise" style="--d:.08s">${nameHtml}</h1>
    <p class="role rise" style="--d:.16s">${e(p.headline)}<span class="sep" aria-hidden="true">/</span>${e(p.headline2)}</p>
    <p class="val rise" style="--d:.22s">${e(p.value)}</p>
    <div class="ctas rise" style="--d:.28s">
     <a class="btn mag" href="#work">${e(t.exploreAll)} ${I.arrow}</a>
     <a class="btn ghost mag" href="${u(site.pdf[l])}" download>${I.down} ${e(t.resume)} · PDF</a>
     <a class="btn ghost mag" href="mailto:${site.email}">${e(t.emailMe)}</a>
    </div>
    <p class="study rise" style="--d:.34s"><span class="chip">${e(t.study)}</span><span>${e(p.study)} · ${e(education[l].status)}</span></p>
   </div>
   ${sysmap(l)}
  </div>
  <dl class="stats rv">${p.facts.map(f => `<div><dt>${statNum(f.k)}</dt><dd>${e(f.v)}</dd></div>`).join('')}</dl>
 </div>
</section>`;

  const work = `<section class="sec" id="work" aria-labelledby="work-t">
 <span class="edge" aria-hidden="true"></span>
 <div class="wrap">
  ${secHead(l, t.workLbl, 'work', t.selectedWork, t.workIntro)}
  <div class="xp rv" data-tabs>
   <div class="xp-list" role="tablist" aria-orientation="vertical" aria-label="${e(t.selectedWork)}">${cases.map((c, i) => `<button class="tab" role="tab" id="tab-${c.slug}" aria-controls="p-${c.slug}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" style="--h:${c.hue}"><span class="bar"></span><span class="n">${pad(i + 1)}</span><span class="t"><b>${e(c.short[l])}</b><span>${e(orgOf(l, c))}</span></span><span class="d"></span></button>`).join('')}</div>
   <div class="xp-panels">${cases.map((c, i) => `<div class="xp-p spot" role="tabpanel" id="p-${c.slug}" aria-labelledby="tab-${c.slug}" style="--h:${c.hue}" data-pat="${X(c.slug).pattern}"${i ? '' : ' data-act'}>
    <div class="xp-top"><div><span class="lbl">${pad(i + 1)} · ${e(domains[c.domain][l])}</span></div>${motif(c.motif)}</div>
    <h3>${e(c[l].title)}</h3>
    <p class="xp-org">${e(orgOf(l, c))}${pill(l, c.status)}</p>
    ${briefRows(l, c)}
    <div class="xp-foot"><ul class="chips" aria-label="${e(t.stackShort)}">${c.stack.slice(0, 5).map(s => `<li>${e(s)}</li>`).join('')}</ul><a class="go" href="${u(P.case(l, c.slug))}">${e(t.readCase)} ${I.arrow}</a></div>
   </div>`).join('')}</div>
  </div>
  <div class="arch rv" id="archive">
   <div class="arch-h"><h3>${e(t.archive)}</h3><p>${e(t.archiveIntro)}</p></div>
   ${archive.map(a => { const rel = a.related && cases.find(c => c.slug === a.related); return `<details id="a-${a.id}"><summary><span class="t">${e(a[l].title)}</span><span class="d">${e(domains[a.domain][l])}</span>${pill(l, a.status)}<span class="x" aria-hidden="true"></span></summary><div class="body"><p>${e(a[l].text)}</p><div><ul class="chips">${a[l].tags.map(x => `<li>${e(x)}</li>`).join('')}</ul>${rel ? `<p class="rel">${e(t.related)}: <a href="${u(P.case(l, rel.slug))}">${e(rel[l].title)}</a></p>` : ''}</div></div></details>`; }).join('\n   ')}
  </div>
 </div>
</section>`;

  const imp = impactSec(l);

  const about = `<section class="sec" id="about" aria-labelledby="about-t">
 <span class="edge" aria-hidden="true"></span>
 <div class="wrap stmt">
  <div><span class="lbl">${e(p.aboutTitle)}</span><h2 id="about-t" class="vh">${e(p.aboutTitle)}</h2></div>
  <div><p class="lit" data-lit>${e(p.about[0])}</p><p class="cols1 rv">${e(p.about[1])}</p></div>
 </div>
</section>`;

  // trajectory: 2021 → 2027 scale
  const S = 2021, W = 6, pc = v => ((v - S) / W * 100).toFixed(2) + '%';
  const yrs = [2021, 2022, 2023, 2024, 2025, 2026, 2027];
  const lanes = `<div class="traj spot rv">
   <div class="traj-h"><h3>${e(t.trajTitle)}</h3><span class="lbl">2021 — ${e(t.now)}</span></div>
   <div class="tl-lanes">
    <div class="lane"><span class="lbl">${e(t.laneWork)}</span><div class="track"><span class="seg b" style="--s:0%;--w:${pc(2023.08)}">${e(experience[1][l].title)}</span><span class="seg a open" style="--s:${pc(2023.08)};--w:${pc(2026.99 + S - 2023.08 + 0.01)};--dl:.5s">${e(experience[0][l].title)}</span></div></div>
    <div class="lane"><span class="lbl">${e(t.laneStudy)} · MSc NTU</span><div class="track"><span class="seg c open" style="--s:${pc(2026.6)};--w:${pc(S + 0.4)};--dl:.9s"></span></div></div>
   </div>
   <div class="axis"><span></span><ol>${yrs.map(y => `<li${y === 2027 ? ' class="now"' : ''}>${y === 2027 ? e(t.now) : (l === 'ar' ? arD(y) : y)}</li>`).join('')}</ol></div>
   <ul class="leg">${[[experience[1], 'linear-gradient(90deg,#6E5A8F,#A894C9)'], [experience[0], 'linear-gradient(90deg,#8E62D9,#C5A5E1)']].map(([x, g]) => `<li><i style="background:${g}"></i>${e(x[l].title)} · ${e(x.org)} <span class="p">${e(x[l].period)}</span></li>`).join('')}<li><i style="border:1px dashed rgba(197,165,225,.6)"></i>${e(education[l].degree)} · NTU <span class="p">${e(education[l].status)}</span></li></ul>
  </div>`;
  const exp = `<section class="sec" id="experience" aria-labelledby="experience-t">
 <span class="edge" aria-hidden="true"></span>
 <div class="wrap">
  ${secHead(l, t.trajTitle, 'experience', t.nav.experience, t.expIntro)}
  ${lanes}
  <div class="roles">${experience.map((x, i) => { const r = x[l]; return `<article class="rolec spot rv" style="--d:${i * .12}s">
   <div class="top"><span class="yr">${l === 'ar' ? arD(x.from) : x.from}</span><span class="lbl">${e(r.period)}</span></div>
   <h3>${e(r.title)}</h3><p class="org">${e(x.org)} <span>· ${e(r.place)}</span></p><p class="rs">${e(r.scope)}</p>
   ${r.groups.map(g => `<h4>${e(g.t)}</h4><ul>${g.i.map(it => `<li>${e(it)}</li>`).join('')}</ul>`).join('')}
  </article>`; }).join('')}</div>
 </div>
</section>`;

  const allTech = [...new Set(capabilities.flatMap(c => c[l].i))];
  const caps = `<section class="sec" id="capabilities" aria-labelledby="capabilities-t">
 <span class="edge" aria-hidden="true"></span>
 <div class="wrap">
  ${secHead(l, t.techT, 'capabilities', t.nav.capabilities, t.capsIntro)}
  <div class="mx rv" data-mx>
   <div>${capabilities.map((c, i) => `<button class="cap" type="button" aria-pressed="${i === 0}" data-t="${e(JSON.stringify(c[l].i))}"><span class="ct"><span class="n">${pad(i + 1)}</span>${e(c[l].t)}</span><p>${e(c[l].d)}</p></button>`).join('')}</div>
   <div class="cloud spot"><span class="lbl">${e(t.techT)}</span><ul>${allTech.map(x => `<li class="tech${capabilities[0][l].i.includes(x) ? ' on' : ''}" data-k="${e(x)}">${e(x)}</li>`).join('')}</ul><p class="hint">${e(t.capsHint)}</p></div>
  </div>
 </div>
</section>`;

  const edu = eduSec(l);

  const ct = contact[l];
  const con = `<section class="contact" id="contact" aria-labelledby="contact-t">
 <span class="edge" aria-hidden="true"></span>
 <div class="wrap rv">
  <span class="lbl">${e(t.nav.contact)}</span>
  <h2 id="contact-t">${e(ct.title)}</h2>
  <p class="txt">${e(ct.text)}</p>
  <p class="mail"><a class="mag" href="mailto:${site.email}">${e(site.email)}</a><button class="copy" type="button" data-copy="${site.email}" data-done="${e(t.copied)}" hidden>${e(t.copy)}</button></p>
  <div class="links">
   <a href="${site.linkedin}" rel="me noopener"><span class="lbl">LinkedIn</span>${e(site.linkedinLabel)}</a>
   <a href="${site.github}" rel="me noopener"><span class="lbl">GitHub</span>${e(site.githubLabel)}</a>
   <a href="${u(P.resume(l))}"><span class="lbl">${e(t.resume)}</span>${e(t.viewResume)}</a>
  </div>
  <p class="place">${e(ct.place)}</p>
 </div>
</section>`;

  const title = `${p.name} — ${p.headline} | ${p.headline2}`;
  write(P.home(l) + 'index.html', head(l, { title, desc: `${p.value} ${p.study}.`, path: P.home(l), alt, ld })
    + `\n<body>\n${header(l, { alt, current: 'home' })}\n<main id="main">\n${hero}\n${work}\n${imp}\n${about}\n${exp}\n${caps}\n${edu}\n${con}\n</main>\n${footer(l, alt)}\n` + tail(legacyScript));
  out.push({ path: P.home(l), alt });
}

/* ---------------- engineering impact ---------------- */
function impactSec(l) {
  const t = ui[l], im = impact, num = v => (l === 'ar' ? arD(v) : v);
  // positions for the before (scattered) and after (connected) states of each mini diagram
  const B = [[8, 9], [29, 28], [50, 6], [70, 27], [92, 11]], A = [[8, 18], [29, 18], [50, 18], [71, 18], [92, 18]];
  const vis = k => `<svg class="sh-v" viewBox="0 0 100 36" aria-hidden="true"><path class="ln" d="M8 18H92" pathLength="1"/>${B.map((b, i) => { const r = (k + i) % 5; const bb = B[r]; return `<circle r="${i === 4 ? 4.2 : 3.2}" style="--bx:${bb[0]};--by:${bb[1]};--ax:${A[i][0]};--ay:${A[i][1]};--i:${i}"/>`; }).join('')}</svg>`;
  const metrics = im.metrics.length ? `<div class="mtr spot rv"><h3>${e(t.measured)}</h3>${im.metrics.map(m => { const mx = Math.max(m.before, m.after) || 1; return `<div class="mrow"><p>${e(m[l])}<span class="lbl">${e(m.period || '')}</span></p><div class="bars"><span class="b0" style="--v:${(m.before / mx).toFixed(3)}"><i>${e(t.before)}</i>${num(m.before)} ${e(m.unit || '')}</span><span class="b1" style="--v:${(m.after / mx).toFixed(3)}"><i>${e(t.after)}</i>${num(m.after)} ${e(m.unit || '')}</span></div></div>`; }).join('')}</div>` : '';
  return `<section class="sec" id="impact" aria-labelledby="impact-t">
 <span class="edge" aria-hidden="true"></span>
 <div class="wrap">
  ${secHead(l, t.impactLbl, 'impact', t.impactT, t.impactIntro)}
  <div class="imp rv" data-imp data-state="after">
   <div class="imp-bar"><div class="sw" role="group" aria-label="${e(t.compare)}"><button type="button" data-s="before" aria-pressed="false">${e(t.before)}</button><button type="button" data-s="after" aria-pressed="true">${e(t.after)}</button><span class="sw-i" aria-hidden="true"></span></div><span class="lbl">${e(t.shiftsN)}</span></div>
   <ol class="shifts">${im.shifts.map((x, k) => { const c = cases.find(z => z.slug === x.case); return `<li class="sh" style="--h:${c.hue};--d:${(k * .05).toFixed(2)}s">
    <div class="sh-h"><span class="n">${pad(k + 1)}</span><span class="ar">${e(x.area[l])}</span>${vis(k)}</div>
    <div class="sh-b"><span class="lbl">${e(t.before)}</span><p>${e(x[l].b)}</p></div>
    <div class="sh-a"><span class="lbl">${e(t.after)}</span><p>${e(x[l].a)}</p></div>
    <a class="sh-l" href="${u(P.case(l, c.slug))}">${e(c.short[l])} ${I.arrow}</a>
   </li>`; }).join('')}</ol>
  </div>
  <div class="dlv rv">
   <div class="dlv-h"><h3>${e(t.deliveryT)}</h3><p>${e(t.deliveryIntro)}</p></div>
   <dl class="dlv-g">${im.delivery[l].map((d, k) => `<div${k === 1 ? ' class="ver"' : ''}><dt>${e(num(d.k))}</dt><dd>${e(d.v)}</dd>${k === 1 ? `<ol class="vs" aria-hidden="true">${im.versions.map(v => `<li>${num(v)}</li>`).join('')}</ol>` : ''}</div>`).join('')}</dl>
  </div>
  ${metrics}
 </div>
</section>`;
}

/* ---------------- education ---------------- */
function eduSec(l) {
  const t = ui[l], ed = education[l], x = eduExtra[l];
  return `<section class="sec" id="education" aria-labelledby="education-t">
 <span class="edge" aria-hidden="true"></span>
 <div class="wrap">
  ${secHead(l, t.study, 'education', t.nav.education, t.eduIntro)}
  <div class="ntu spot rv">
   <div class="ntu-h">
    <div>
     <span class="lbl">NTU · ${e(ed.place)}</span>
     <p class="deg">${e(ed.degree)}</p>
     <p class="sch">${e(ed.school)}</p>
     <p class="mt"><span>${e(ed.period)}</span><span class="badge">${e(ed.status)}</span></p>
    </div>
    <p class="intro">${e(ed.intro)}</p>
   </div>
   <div class="bridge">
    <div class="br-h"><span class="lbl">${e(x.from)}</span><span></span><span class="lbl">${e(x.to)}</span></div>
    <ul>${x.pairs.map(([a, b], k) => `<li style="--d:${(k * .3).toFixed(1)}s"><span class="fr">${e(a)}</span><span class="wire" aria-hidden="true"><i></i></span><span class="to">${e(b)}</span></li>`).join('')}</ul>
    <p class="br-t">${e(x.bridge)}</p>
   </div>
   <div class="ntu-g">
    <div><h3>${e(ed.focusTitle)}</h3><ul class="focus">${ed.focus.map(f => `<li>${e(f)}</li>`).join('')}</ul></div>
    <div><h3>${e(ed.courseTitle)}</h3><ol class="courses">${ed.courses.map((c, i) => `<li><span class="num">${pad(i + 1)}</span><b>${e(c)}</b></li>`).join('')}</ol></div>
   </div>
   <div class="slots"><span class="lbl">${e(ed.nextTitle)}</span><ul>${x.slots.map(s => `<li><b>${e(s.t)}</b><span>${e(s.s)}</span></li>`).join('')}</ul></div>
  </div>
 </div>
</section>`;
}

/* ---------------- case study ---------------- */
function casePage(l, c, i) {
  const t = ui[l], s = t.sections, d = c[l], path = P.case(l, c.slug), alt = P.case(other(l), c.slug);
  CUR = path;
  const prev = cases[(i + cases.length - 1) % cases.length], next = cases[(i + 1) % cases.length];
  const secs = [
    ['overview', s.overview, `<p class="big">${e(d.overview)}</p>`],
    ['challenge', s.challenge, `<p>${e(d.challenge)}</p>`],
    ['role', s.role, `<ul class="ticks">${d.ownership.map(x => `<li>${e(x)}</li>`).join('')}</ul>`],
    ['architecture', s.architecture, `<p>${e(d.architecture)}</p>`],
    ['approach', s.approach, `<ol class="steps">${d.approach.map(x => `<li>${e(x)}</li>`).join('')}</ol>`],
    ['challenges', s.challenges, `<div class="pairs">${d.challenges.map(([a, b]) => `<div class="pair rv"><div><span class="lbl">${e(t.challengeL)}</span>${e(a)}</div><span class="ar" aria-hidden="true">${I.arrow}</span><div><span class="lbl">${e(t.solutionL)}</span>${e(b)}</div></div>`).join('')}</div>`],
    ['stack', s.stack, `<ul class="stack">${c.stack.map(x => `<li>${e(x)}</li>`).join('')}</ul><h3 class="lbl scope-h">${e(s.scope)}</h3><ul class="scope">${d.scope.map(x => `<li>${e(x)}</li>`).join('')}</ul>`],
    ['impact', s.impact, `<ul class="ticks">${d.impact.map(x => `<li>${e(x)}</li>`).join('')}</ul>`],
    ['status', s.status, `<div class="st-box spot">${pill(l, c.status)}<p>${e(d.statusNote)}</p></div>`]
  ];
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Article', '@id': site.url + path, headline: d.title, description: d.dek, inLanguage: l, url: site.url + path, image: `${site.url}/assets/img/og-${l}.jpg`, dateModified: UPDATED, author: { '@id': `${site.url}/#person` }, about: c.stack, isPartOf: { '@id': `${site.url}/#site` } },
    person(l),
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: profile[l].name, item: site.url + P.home(l) },
      { '@type': 'ListItem', position: 2, name: t.selectedWork, item: `${site.url}${P.home(l)}#work` },
      { '@type': 'ListItem', position: 3, name: d.title, item: site.url + path }] }] };
  const yrs = c.years ? `<br><span style="color:var(--mute)">${e(l === 'ar' ? arD(c.years) : c.years)}${c.years.endsWith('—') ? ' ' + e(t.present) : ''}</span>` : '';
  const body = `<span class="cprog" aria-hidden="true"></span>
<main id="main" style="position:relative">
<div class="c-amb" aria-hidden="true"></div>
<div class="c-pat" data-pat="${X(c.slug).pattern}" aria-hidden="true"></div>
<div class="wrap">
 <p class="crumb rise"><a href="${u(P.home(l) + '#work')}">${I.back} ${e(t.backToWork)}</a></p>
 <header class="c-hero">
  <div>
   <p class="k rise" style="--d:.05s"><span class="lbl">${e(t.caseStudy)} ${pad(i + 1)} / 06</span><span class="lbl">${e(domains[c.domain][l])}</span></p>
   <h1 class="rise" style="--d:.1s">${e(d.title)}</h1>
  </div>
  <div class="rise" style="--d:.2s">${motif(c.motif)}<p class="dek" style="margin-top:18px">${e(d.dek)}</p></div>
 </header>
 <dl class="c-meta rise" style="--d:.28s">
  <div><dt class="lbl">${e(t.organization)}</dt><dd>${e(orgOf(l, c))}${yrs}</dd></div>
  <div><dt class="lbl">${e(t.domain)}</dt><dd>${e(domains[c.domain][l])}</dd></div>
  <div><dt class="lbl">${e(t.status)}</dt><dd>${pill(l, c.status)}</dd></div>
 </dl>
 ${briefRows(l, c, 'brief c-brief rise')}
 <div class="c-dia spot rise" style="--d:.36s"><div class="c-dh"><span class="lbl">${e(t.sysDiagram)}</span></div>${archDia(l, c)}</div>
 <div class="c-body">
  <nav class="toc" aria-label="${e(t.toc)}"><span class="lbl">${e(t.toc)}</span>${secs.map(([id, title], k) => `<a href="#${id}"><span class="num">${pad(k + 1)}</span>${e(title)}</a>`).join('')}</nav>
  <div>${secs.map(([id, title, html], k) => `<section class="cs rv" id="${id}"><h2><span class="num">${pad(k + 1)}</span>${e(title)}</h2><div class="bd">${html}</div></section>`).join('\n')}</div>
 </div>
 <nav class="pn" aria-label="${e(t.moreCases)}">
  <a href="${u(P.case(l, prev.slug))}" rel="prev" style="--ph:${prev.hue}"><span class="lbl">${e(t.prevCase)}</span><span class="t">${e(prev[l].title)}</span></a>
  <a href="${u(P.case(l, next.slug))}" rel="next" style="--ph:${next.hue}"><span class="lbl">${e(t.nextCase)}</span><span class="t">${e(next[l].title)}</span></a>
 </nav>
</div>
<div style="height:clamp(48px,8vw,96px)"></div>
</main>`;
  write(path + 'index.html', head(l, { title: `${d.title} — ${t.caseStudy} | ${profile[l].name}`, desc: d.dek, path, alt, type: 'article', ld, hue: c.hue })
    + `\n<body>\n${header(l, { alt })}\n${body}\n${footer(l, alt)}\n` + tail());
  out.push({ path, alt });
}

/* ---------------- résumé ---------------- */
function resumeSheet(l) {
  const t = ui[l], p = profile[l], r = resume[l], ed = education[l];
  return `<article class="sheet" lang="${l}">
 <header>
  <h1>${e(p.name)}</h1>
  <p class="tl1">${e(p.headline)} | ${e(p.headline2)}</p>
  <p class="tl2">${e(p.study)} (${e(ed.status)})</p>
  <p class="ci"><span>${e(contact[l].place)}</span><a href="mailto:${site.email}">${e(site.email)}</a><a href="${site.linkedin}">${e(site.linkedinLabel)}</a><a href="${site.url}">afnanaltamimi.com</a><a href="${site.github}">${e(site.githubLabel)}</a></p>
 </header>
 <section><h2>${e(t.summary)}</h2><p>${e(r.summary)}</p></section>
 <section><h2>${e(t.experienceT)}</h2>${experience.map(x => { const y = x[l]; return `<div class="job"><div class="jh"><b>${e(y.title)}</b><span>${e(y.period)}</span></div><div class="jo">${e(x.org)} · ${e(y.place)}</div><ul>${y.groups.flatMap(g => g.i).map(i => `<li>${e(i)}</li>`).join('')}</ul></div>`; }).join('')}</section>
 <section class="pr"><h2>${e(t.selectedProjects)}</h2><ul>${r.projects.map(([slug, tx]) => { const c = cases.find(k => k.slug === slug); return `<li><b>${e(c[l].title)}</b> — ${e(tx)}</li>`; }).join('')}</ul><p style="margin-top:6px">${e(t.portfolioLink)}: <a href="${site.url}${pre(l)}/#work">afnanaltamimi.com${pre(l)}/#work</a></p></section>
 <section><h2>${e(t.skillsT)}</h2><dl class="sk">${r.skills.map(([k, v]) => `<dt>${e(k)}</dt><dd>${e(v)}</dd>`).join('')}</dl></section>
 <section><h2>${e(t.educationT)}</h2><div class="job"><div class="jh"><b>${e(ed.degree)}</b><span>${e(ed.period)}</span></div><div class="jo">${e(ed.school)} · ${e(ed.place)} · ${e(ed.status)}</div><p>${e(ed.focusTitle)}: ${ed.focus.map((f, i) => e(i && l === 'en' && !/^[A-Z]{2}/.test(f) ? f[0].toLowerCase() + f.slice(1) : f)).join(l === 'ar' ? '، ' : ', ')}.</p></div></section>
</article>`;
}
function resumePage(l) {
  const t = ui[l], path = P.resume(l), alt = P.resume(other(l));
  CUR = path;
  const ld = { '@context': 'https://schema.org', '@graph': [{ '@type': 'ProfilePage', url: site.url + path, name: `${profile[l].name} — ${t.resumeTitle}`, inLanguage: l, dateModified: UPDATED, mainEntity: { '@id': `${site.url}/#person` } }, person(l)] };
  write(path + 'index.html', head(l, { title: `${t.resumeTitle} — ${profile[l].name}`, desc: resume[l].summary, path, alt, type: 'profile', ld, fonts: l === 'ar' ? ['ibm-plex-sans-arabic-arabic-600-normal', 'inter-latin-400-normal'] : ['inter-latin-600-normal', 'inter-latin-500-normal'] })
    + `\n<body>\n${header(l, { alt, current: 'resume' })}\n<main id="main">\n<div class="wrap">\n <div class="r-bar"><h1>${e(t.resumeTitle)}</h1><div class="acts"><a class="btn" href="${u(site.pdf[l])}" download>${I.down} ${e(t.downloadPdf)}</a><button class="btn ghost noprint" type="button" data-print>${I.print} ${e(t.print)}</button><a class="btn ghost" href="${u(alt)}" lang="${other(l)}" hreflang="${other(l)}">${e(t.otherLang)}</a></div></div>\n</div>\n${resumeSheet(l)}\n</main>\n${footer(l, alt)}\n` + tail());
  out.push({ path, alt });
}

const redirect = (to, title, js) => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>${e(title)}</title><meta name="robots" content="noindex"><link rel="canonical" href="${site.url}${to}"><meta http-equiv="refresh" content="0; url=${to}">
<script>location.replace(${js || JSON.stringify(to)})</script></head>
<body><p><a href="${to}">${e(title)}</a></p></body></html>
`;
function notFound() {
  CUR = '/404.html';
  write('/404.html', head('en', { title: `Page not found — ${profile.en.name}`, desc: profile.en.value, path: '/404.html', noindex: true }).replace(/href="(?!https?:|#|mailto)([^"]*)"/g, (m, h) => m.includes('/assets') || m.includes('favicon') ? `href="/${h.replace(/^(\.\.\/|\.\/)+/, '')}"` : m)
    + `\n<body>\n${header('en', { alt: '/ar/' }).replace(/href="(?!https?:|#|mailto)([^"]*)"/g, (m, h) => `href="/${h.replace(/^(\.\/)+/, '').replace(/^index\.html/, '')}"`)}\n<main id="main"><div class="wrap nf"><p class="lbl">404</p><h1>${e(ui.en.notFound)}</h1><p><a href="/">${e(ui.en.notFoundLink)}</a></p><p lang="ar" dir="rtl" style="margin-top:40px">${e(ui.ar.notFound)} <a href="/ar/">${e(ui.ar.notFoundLink)}</a></p></div></main>\n${footer('en', '/ar/').replace(/href="(?!https?:|#|mailto)([^"]*)"/g, (m, h) => `href="/${h.replace(/^(\.\/)+/, '').replace(/^index\.html/, '')}"`)}\n<script src="/assets/js/site.js?v=${UPDATED}" defer></script>\n</body>\n</html>\n`);
}
function write(p, s) {
  const f = join(ROOT, p.replace(/^\//, ''));
  mkdirSync(dirname(f), { recursive: true });
  writeFileSync(f, s);
}

for (const d of ['ar', 'work', 'resume']) { const f = join(ROOT, d); if (existsSync(f)) rmSync(f, { recursive: true }); }
['en', 'ar'].forEach(l => { homePage(l); cases.forEach((c, i) => casePage(l, c, i)); resumePage(l); });
notFound();
write('/resume.html', redirect('/resume/', 'Résumé — Afnan Altamimi', `location.hash==='#ar'?'/ar/resume/':'/resume/'`));
write('/work/index.html', redirect('/#work', 'Selected work — Afnan Altamimi'));
write('/ar/work/index.html', redirect('/ar/#work', 'أعمال مختارة — أفنان التميمي'));
write('/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${out.map(o => { const en = o.path.startsWith('/ar') ? o.alt : o.path, ar = o.path.startsWith('/ar') ? o.path : o.alt; return ` <url><loc>${site.url}${o.path}</loc><lastmod>${UPDATED}</lastmod><xhtml:link rel="alternate" hreflang="en" href="${site.url}${en}"/><xhtml:link rel="alternate" hreflang="ar" href="${site.url}${ar}"/></url>`; }).join('\n')}
</urlset>
`);
write('/robots.txt', `User-agent: *\nAllow: /\nDisallow: /backups/\nDisallow: /scripts/\nDisallow: /src/\n\nSitemap: ${site.url}/sitemap.xml\n`);
console.log(`built ${out.length} pages${PREVIEW ? ' (preview links)' : ''}`);
