// Pre-renders the English content into index.html and resume.html (for search engines,
// link previews and visitors without JavaScript), and refreshes structured data and the sitemap.
// Run after editing js/content.js:   node scripts/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { site, ui, profile, sections, experience, orgs, skills } from '../js/content.js';
import * as R from '../js/render.js';

const root = new URL('..', import.meta.url).pathname;
const fill = (html, key, content) => {
  const re = new RegExp(`<!--${key}-->[\\s\\S]*?<!--/${key}-->|<!--${key}-->`);
  if (!re.test(html)) throw new Error('marker missing: ' + key);
  return html.replace(re, () => `<!--${key}-->${content}<!--/${key}-->`);
};
const lang = 'en';
const nav = `<nav id="nav" aria-label="${ui.en.sections}">${['about', ...sections.map(s => s.id)].map(id => `<a href="#${id}" data-sec="${id}">${id === 'about' ? ui.en.aboutA : sections.find(s => s.id === id).en}</a>`).join('')}</nav>`;
const person = {
  '@context': 'https://schema.org', '@type': 'Person',
  name: profile.en.name, alternateName: profile.ar.name, url: site.url + '/', email: 'mailto:' + site.email,
  jobTitle: profile.en.title, description: profile.en.statement, image: site.url + '/assets/og.jpg',
  worksFor: { '@type': 'Organization', name: orgs[experience[0].org].en },
  address: { '@type': 'PostalAddress', addressCountry: 'SA' },
  knowsAbout: skills.filter(s => s.kind === 'practice').flatMap(s => s.en.i),
  sameAs: [site.linkedin, site.github]
};
const jsonld = `<script type="application/ld+json">${JSON.stringify(person)}</script>`;

let idx = readFileSync(root + 'index.html', 'utf8');
idx = fill(idx, 'JSONLD', jsonld);
idx = idx.replace(/<!--NAV-->[\s\S]*?<!--\/NAV-->|<!--NAV-->/, `<!--NAV-->${nav}<!--/NAV-->`);
idx = fill(idx, 'HERO', R.hero(lang));
idx = fill(idx, 'PORTFOLIO', R.portfolio(lang));
writeFileSync(root + 'index.html', idx);

let res = readFileSync(root + 'resume.html', 'utf8');
res = fill(res, 'RESUME', R.resume(lang));
writeFileSync(root + 'resume.html', res);

const today = new Date(); const d = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
writeFileSync(root + 'sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${site.url}/</loc><lastmod>${d}</lastmod><priority>1.0</priority></url>
  <url><loc>${site.url}/resume.html</loc><lastmod>${d}</lastmod><priority>0.6</priority></url>
</urlset>
`);
console.log('built', idx.length, res.length);
