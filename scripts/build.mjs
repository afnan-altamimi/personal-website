// Builds every page of the site from src/content.mjs.
//   node scripts/build.mjs            -> site for afnanaltamimi.com
//   PREVIEW=1 node scripts/build.mjs  -> same pages with links to index.html (for static previews)
import { writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as C from '../src/content.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const { site, ui, profile, experience, capabilities, education, contact, domains, cases, archive, resume } = C;
const UPDATED = '2026-12-31';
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
  jobTitle: experience[0][l].title, description: profile[l].intro,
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
<meta property="og:image:alt" content="${e(profile[l].name + ' — ' + profile[l].title)}">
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
  const nav = ['profile', 'work', 'experience', 'capabilities', 'education', 'contact'].map(k => `<a href="${u(h + '#' + k)}" data-sec="${k}">${e(t.nav[k])}</a>`).join('') + `<a class="m-only" href="${u(P.resume(l))}">${e(t.resume)}</a>`;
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

const orgOf = (l, c) => c.org || ui[l].professionalWork;
const periodOf = (l, c) => c.years ? (l === 'ar' ? arD(c.years) : c.years) + (c.years.endsWith('—') ? ' ' + ui[l].present : '') : '';
const secHead = (id, title, intro) => `<div class="sec-h rv"><h2 id="${id}-t"><span class="g">${e(title)}</span></h2>${intro ? `<p>${e(intro)}</p>` : ''}</div>`;

/* engineering diagram: layered columns; JS draws every link between neighbouring layers */
function archDia(l, c) {
  return `<figure class="flow arch2" data-arch>
 <ol>${c.diagram.map((col, k) => `<li class="col"><span class="a-l">${e(c.layers[k][l])}</span>${col.map(n => `<span class="node2">${e(n[l])}</span>`).join('')}</li>`).join('')}</ol>
 <svg class="a-w" aria-hidden="true"></svg>
 <figcaption><ul class="a-tags">${(l === 'ar' ? c.tagsAr : c.tags).map(t => `<li>${e(t)}</li>`).join('')}</ul><span>${e(ui[l].diagramNote)}</span></figcaption>
</figure>`;
}
const brief = (l, c) => { const b = c[l].brief, t = ui[l]; return `<dl class="brief">${[['briefP', 'p'], ['briefS', 's'], ['briefR', 'r'], ['briefV', 'v']].map(([k, f]) => `<div class="b-${f}"><dt>${e(t[k])}</dt><dd>${e(b[f])}</dd></div>`).join('')}</dl>`; };

/* ---------------- hero system map ---------------- */
function sysmap(l) {
  const t = ui[l];
  const pos = [[13, 20], [13, 50], [13, 80], [87, 20], [87, 50], [87, 80]];
  const order = ['workforce-payroll', 'school-platform', 'financial-custody', 'legal-operations', 'governance-compliance', 'legal-document-automation'];
  const nodes = order.map(s => cases.find(c => c.slug === s));
  const wires = pos.map(([x, y]) => {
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
  ${nodes.map((c, i) => `<a class="node${pos[i][0] > 50 ? ' r' : ''}" data-n="${i}" href="${u(P.case(l, c.slug))}" style="left:${pos[i][0]}%;top:${pos[i][1]}%;--nh:${c.hue}" data-cap="${e(c[l].title)}"><i></i><b>${e(c[l].short)}</b></a>`).join('')}
  <div class="node aux" style="left:50%;top:8%;--nh:#C5A5E1"><b>${e(t.topNode)}</b></div>
  <div class="node aux" style="left:50%;top:92%;--nh:#C5A5E1"><b>${e(t.botNode)}</b></div>
  <div class="hub">${MARK('hm')}<b>${e(t.hubTitle)}</b><span>${e(t.hubSub)}</span></div>
 </div>
 <p class="sys-cap" aria-live="polite" data-def=""></p>
</div>`;
}

const GLYPH = [
  '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="9" r="4.5"/><circle cx="9" cy="30" r="4.5"/><circle cx="31" cy="30" r="4.5"/><path d="M20 13.5v6M20 19.5 11 26M20 19.5 29 26"/></svg>',
  '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="5" y="6" width="12" height="10" rx="2.5"/><rect x="23" y="6" width="12" height="10" rx="2.5"/><rect x="14" y="25" width="12" height="10" rx="2.5"/><path d="M11 16v4h18v-4M20 20v5"/></svg>',
  '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M5 33V7M5 33h30"/><path d="M9 27l7-8 6 5 9-12"/><circle cx="31" cy="12" r="2.6"/></svg>'
];

/* ---------------- home ---------------- */
function homePage(l) {
  const t = ui[l], p = profile[l], alt = P.home(other(l));
  CUR = P.home(l);
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'ProfilePage', '@id': site.url + P.home(l), url: site.url + P.home(l), name: `${p.name} — ${p.title}`, inLanguage: l, dateModified: UPDATED, mainEntity: { '@id': `${site.url}/#person` } },
    person(l), { '@type': 'WebSite', '@id': `${site.url}/#site`, url: site.url + '/', name: profile.en.name, inLanguage: ['en', 'ar'] }] };
  const sections = { about: '#profile', approach: '#profile', impact: '#work', experience: '#experience', projects: '#work', portfolio: '#work', expertise: '#capabilities', skills: '#capabilities', education: '#education', leadership: '#experience', contact: '#contact', galaxy: '', home: '', en: '', ar: '' };
  const legacyScript = `<script>window.__legacy=${JSON.stringify({ p: C.legacy, s: sections })}</script>\n`;
  const nameHtml = l === 'en' ? p.name.split(' ').map(w => `<span>${e(w)}</span>`).join('') : `<span>${e(p.name)}</span>`;
  const statNum = k => { const m = k.match(/^([+]?)([\d٠-٩]+)([+]?)$/); if (!m) return e(k); const c = `<span class="cnt" data-to="${m[2]}">${e(m[2])}</span>`, uu = `<span class="u">${e(m[1] + m[3])}</span>`; return l === 'ar' ? `<span dir="ltr">${uu}${c}</span>` : c + uu; };

  const hero = `<section class="hero" aria-labelledby="name">
 <div class="wrap">
  <div class="hero-g">
   <div>
    <p class="kick rise"><span class="live" aria-hidden="true"></span>${e(t.based)}</p>
    <h1 id="name" class="name rise" style="--d:.08s">${nameHtml}</h1>
    <p class="role rise" style="--d:.14s">${e(p.title)}</p>
    <ul class="triad rise" style="--d:.2s">${p.pillars.map(x => `<li>${e(x)}</li>`).join('')}</ul>
    <p class="val rise" style="--d:.24s">${e(p.intro)}</p>
    <div class="ctas rise" style="--d:.28s">
     <a class="btn mag" href="#work">${e(t.exploreAll)} ${I.arrow}</a>
     <a class="btn ghost mag" href="${u(site.pdf[l])}" download>${I.down} ${e(t.resume)} · PDF</a>
    </div>
    <dl class="facts rise" style="--d:.32s">${p.facts.map(f => `<div><dt>${statNum(f.k)}</dt><dd>${e(f.v)}</dd></div>`).join('')}<div class="f-ntu"><dt>NTU</dt><dd>${e(p.study)}</dd></div></dl>
   </div>
   ${sysmap(l)}
  </div>
 </div>
</section>`;

  const prof = `<section class="sec prof" id="profile" aria-labelledby="profile-t">
 <div class="wrap">
  <h2 id="profile-t" class="vh">${e(t.profileT)}</h2>
  <p class="lit" data-lit>${e(p.statement)}</p>
  <ol class="pillars">${p.pillars.map((x, i) => `<li class="rv" style="--d:${(i * .08).toFixed(2)}s">${GLYPH[i]}<h3>${e(x)}</h3><p>${e(p.pillarText[i])}</p></li>`).join('')}</ol>
 </div>
</section>`;

  const work = `<section class="sec" id="work" aria-labelledby="work-t">
 <span class="edge" aria-hidden="true"></span>
 <div class="wrap">
  ${secHead('work', t.workT)}
  <div class="xp rv" data-tabs>
   <div class="xp-list" role="tablist" aria-orientation="vertical" aria-label="${e(t.workT)}">${cases.map((c, i) => `<button class="tab" role="tab" id="tab-${c.slug}" aria-controls="p-${c.slug}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" style="--h:${c.hue}"><span class="bar"></span><span class="t"><b>${e(c[l].short)}</b><span>${e(orgOf(l, c))}</span></span><span class="d"></span></button>`).join('')}</div>
   <div class="xp-panels">${cases.map((c, i) => `<div class="xp-p spot" role="tabpanel" id="p-${c.slug}" aria-labelledby="tab-${c.slug}" style="--h:${c.hue}" data-pat="${c.pattern}"${i ? '' : ' data-act'}>
    <div class="xp-top"><div><h3>${e(c[l].title)}</h3><p class="xp-org"><bdi>${e(orgOf(l, c))}</bdi>${c.years ? `<span class="sep"> · </span><bdi>${e(periodOf(l, c))}</bdi>` : ''}</p></div>${motif(c.motif)}</div>
    ${brief(l, c)}
    <a class="go" href="${u(P.case(l, c.slug))}">${e(t.readCase)} ${I.arrow}</a>
   </div>`).join('')}</div>
  </div>
  <div class="more rv" id="archive">
   <h3>${e(t.moreWork)}</h3>
   <ul>${archive.map(a => `<li id="a-${a.id}"><b>${e(a[l].title)}</b><p>${e(a[l].text)}</p></li>`).join('')}</ul>
  </div>
 </div>
</section>`;

  const exp = `<section class="sec" id="experience" aria-labelledby="experience-t">
 <span class="edge" aria-hidden="true"></span>
 <div class="wrap">
  ${secHead('experience', t.experienceT)}
  <ol class="tline">${experience.map((x, i) => { const r = x[l]; return `<li class="tl-i rv" style="--d:${i * .08}s">
   <div class="tl-y"><span class="yr">${l === 'ar' ? arD(x.from) : x.from}</span><span class="pd">${e(r.period)}</span></div>
   <div class="tl-b"><h3>${e(r.title)}</h3><p class="org">${e(x.org)}<span> · ${e(r.place)}</span></p><p class="rs">${e(r.scope)}</p><ul>${r.points.map(it => `<li>${e(it)}</li>`).join('')}</ul></div>
  </li>`; }).join('')}</ol>
 </div>
</section>`;

  const allTech = [...new Set(capabilities.flatMap(c => c[l].i))];
  const caps = `<section class="sec" id="capabilities" aria-labelledby="capabilities-t">
 <span class="edge" aria-hidden="true"></span>
 <div class="wrap">
  ${secHead('capabilities', t.capsT)}
  <div class="mx rv" data-mx>
   <div>${capabilities.map((c, i) => `<button class="cap" type="button" aria-pressed="${i === 0}" data-t="${e(JSON.stringify(c[l].i))}"><span class="ct">${e(c[l].t)}</span><p>${e(c[l].d)}</p></button>`).join('')}</div>
   <div class="cloud spot"><span class="lbl">${e(t.techT)}</span><ul>${allTech.map(x => `<li class="tech${capabilities[0][l].i.includes(x) ? ' on' : ''}" data-k="${e(x)}">${e(x)}</li>`).join('')}</ul><p class="hint">${e(t.capsHint)}</p></div>
  </div>
 </div>
</section>`;

  const ed = education[l];
  const edu = `<section class="sec" id="education" aria-labelledby="education-t">
 <span class="edge" aria-hidden="true"></span>
 <div class="wrap">
  ${secHead('education', t.educationT)}
  <div class="ntu spot rv">
   <div class="ntu-h">
    <div>
     <p class="deg">${e(ed.degree)}</p>
     <p class="sch">${e(ed.school)} · ${e(ed.place)}</p>
     <p class="mt"><span>${e(ed.period)}</span><span class="dot" aria-hidden="true"></span><span>${e(t.expected)}</span></p>
    </div>
    <p class="intro">${e(ed.text)}</p>
   </div>
   <div class="bridge">
    <div class="br-h"><span class="lbl">${e(t.bridgeFrom)}</span><span></span><span class="lbl">${e(t.bridgeTo)}</span></div>
    <ul>${ed.pairs.map(([a, b], k) => `<li style="--d:${(k * .3).toFixed(1)}s"><span class="fr">${e(a)}</span><span class="wire" aria-hidden="true"><i></i></span><span class="to">${e(b)}</span></li>`).join('')}</ul>
   </div>
   <div class="crs"><h3>${e(t.coursework)}</h3><ul class="courses">${ed.courses.map(c => `<li lang="en" dir="ltr"><b>${e(c)}</b></li>`).join('')}</ul></div>
  </div>
 </div>
</section>`;

  const con = `<section class="contact" id="contact" aria-labelledby="contact-t">
 <span class="edge" aria-hidden="true"></span>
 <div class="wrap rv">
  <h2 id="contact-t">${e(t.contactT)}</h2>
  <p class="txt">${e(contact[l].text)}</p>
  <p class="mail"><a class="mag" href="mailto:${site.email}">${e(site.email)}</a><button class="copy" type="button" data-copy="${site.email}" data-done="${e(t.copied)}" hidden>${e(t.copy)}</button></p>
  <div class="links">
   <a href="${site.linkedin}" rel="me noopener"><span class="lbl">LinkedIn</span>${e(site.linkedinLabel)}</a>
   <a href="${site.github}" rel="me noopener"><span class="lbl">GitHub</span>${e(site.githubLabel)}</a>
   <a href="${u(P.resume(l))}"><span class="lbl">${e(t.resume)}</span>${e(t.viewResume)}</a>
  </div>
 </div>
</section>`;

  const title = `${p.name} — ${p.title}`;
  write(P.home(l) + 'index.html', head(l, { title, desc: p.intro, path: P.home(l), alt, ld })
    + `\n<body>\n${header(l, { alt, current: 'home' })}\n<main id="main">\n${hero}\n${prof}\n${work}\n${exp}\n${caps}\n${edu}\n${con}\n</main>\n${footer(l, alt)}\n` + tail(legacyScript));
  out.push({ path: P.home(l), alt });
}

/* ---------------- case study ---------------- */
function casePage(l, c, i) {
  const t = ui[l], s = t.sections, d = c[l], path = P.case(l, c.slug), alt = P.case(other(l), c.slug);
  CUR = path;
  const prev = cases[(i + cases.length - 1) % cases.length], next = cases[(i + 1) % cases.length];
  const list = (a, cls = 'ticks') => `<ul class="${cls}">${a.map(x => `<li>${e(x)}</li>`).join('')}</ul>`;
  const secs = [
    ['problem', s.problem, `<p class="big">${e(d.problem)}</p>`],
    ['solution', s.solution, `<p>${e(d.solution)}</p><div class="c-dia spot"><div class="c-dh"><span class="lbl">${e(t.sysDiagram)}</span></div>${archDia(l, c)}</div>`],
    ['decisions', s.decisions, `<ol class="steps">${d.decisions.map(x => `<li>${e(x)}</li>`).join('')}</ol>`],
    ['role', s.role, list(d.role)],
    ['value', s.value, list(d.value, 'vals')],
    ['scope', s.scope, `<ul class="scope">${d.scope.map(x => `<li>${e(x)}</li>`).join('')}</ul><ul class="stack">${c.stack.map(x => `<li>${e(x)}</li>`).join('')}</ul>`]
  ];
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Article', '@id': site.url + path, headline: d.title, description: d.dek, inLanguage: l, url: site.url + path, image: `${site.url}/assets/img/og-${l}.jpg`, dateModified: UPDATED, author: { '@id': `${site.url}/#person` }, about: c.stack, isPartOf: { '@id': `${site.url}/#site` } },
    person(l),
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: profile[l].name, item: site.url + P.home(l) },
      { '@type': 'ListItem', position: 2, name: t.workT, item: `${site.url}${P.home(l)}#work` },
      { '@type': 'ListItem', position: 3, name: d.title, item: site.url + path }] }] };
  const body = `<span class="cprog" aria-hidden="true"></span>
<main id="main" style="position:relative">
<div class="c-amb" aria-hidden="true"></div>
<div class="c-pat" data-pat="${c.pattern}" aria-hidden="true"></div>
<div class="wrap">
 <p class="crumb rise"><a href="${u(P.home(l) + '#work')}">${I.back} ${e(t.backToWork)}</a></p>
 <header class="c-hero">
  <div>
   <p class="k rise" style="--d:.05s"><span class="lbl">${e(t.caseStudy)}</span></p>
   <h1 class="rise" style="--d:.1s">${e(d.title)}</h1>
  </div>
  <div class="rise" style="--d:.2s">${motif(c.motif)}<p class="dek" style="margin-top:18px">${e(d.dek)}</p></div>
 </header>
 <dl class="c-meta rise" style="--d:.28s">
  <div><dt class="lbl">${e(t.organization)}</dt><dd>${e(orgOf(l, c))}</dd></div>
  ${c.years ? `<div><dt class="lbl">${e(t.period)}</dt><dd>${e(periodOf(l, c))}</dd></div>` : ''}
  <div><dt class="lbl">${e(t.domain)}</dt><dd>${e(domains[c.domain][l])}</dd></div>
 </dl>
 <div class="c-body">
  <nav class="toc" aria-label="${e(t.toc)}"><span class="lbl">${e(t.toc)}</span>${secs.map(([id, title]) => `<a href="#${id}">${e(title)}</a>`).join('')}</nav>
  <div>${secs.map(([id, title, html]) => `<section class="cs rv" id="${id}"><h2>${e(title)}</h2><div class="bd">${html}</div></section>`).join('\n')}</div>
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
  <p class="tl1">${e(p.title)}</p>
  <p class="tl2">${e(p.pillars.join(' · '))}</p>
  <p class="ci"><span>${e(t.based)}</span><a href="mailto:${site.email}">${e(site.email)}</a><a href="${site.linkedin}">${e(site.linkedinLabel)}</a><a href="${site.url}">afnanaltamimi.com</a><a href="${site.github}">${e(site.githubLabel)}</a></p>
 </header>
 <section><h2>${e(t.summary)}</h2><p>${e(r.summary)}</p></section>
 <section><h2>${e(t.experienceR)}</h2>${experience.map(x => { const y = x[l]; return `<div class="job"><div class="jh"><b>${e(y.title)}</b><span>${e(y.period)}</span></div><div class="jo">${e(x.org)} · ${e(y.place)}</div><ul>${y.points.map(i => `<li>${e(i)}</li>`).join('')}</ul></div>`; }).join('')}</section>
 <section class="pr"><h2>${e(t.selectedProjects)}</h2><ul>${cases.map(c => `<li><b>${e(c[l].title)}</b> — ${e(c[l].brief.s)}</li>`).join('')}</ul><p style="margin-top:6px">${e(t.portfolioLink)}: <a href="${site.url}${pre(l)}/#work">afnanaltamimi.com${pre(l)}/#work</a></p></section>
 <section><h2>${e(t.skillsT)}</h2><dl class="sk">${r.skills.map(([k, v]) => `<dt>${e(k)}</dt><dd>${e(v)}</dd>`).join('')}</dl></section>
 <section><h2>${e(t.educationR)}</h2><div class="job"><div class="jh"><b>${e(ed.degree)}</b><span>${e(ed.period)}</span></div><div class="jo">${e(ed.school)} · ${e(ed.place)} · ${e(t.expected)}</div><p>${e(t.coursework)}: ${ed.courses.join(', ')}.</p></div></section>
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
write('/work/index.html', redirect('/#work', 'Case studies — Afnan Altamimi'));
write('/ar/work/index.html', redirect('/ar/#work', 'دراسات حالة — أفنان التميمي'));
write('/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${out.map(o => { const en = o.path.startsWith('/ar') ? o.alt : o.path, ar = o.path.startsWith('/ar') ? o.path : o.alt; return ` <url><loc>${site.url}${o.path}</loc><lastmod>${UPDATED}</lastmod><xhtml:link rel="alternate" hreflang="en" href="${site.url}${en}"/><xhtml:link rel="alternate" hreflang="ar" href="${site.url}${ar}"/></url>`; }).join('\n')}
</urlset>
`);
write('/robots.txt', `User-agent: *\nAllow: /\nDisallow: /backups/\nDisallow: /scripts/\nDisallow: /src/\n\nSitemap: ${site.url}/sitemap.xml\n`);
console.log(`built ${out.length} pages${PREVIEW ? ' (preview links)' : ''}`);
