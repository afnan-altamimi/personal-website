# afnanaltamimi.com

Personal website of Afnan Altamimi — **V3.0 Professional Portfolio**. Static site served by GitHub Pages from `main` (custom domain in `CNAME`).

## Structure
| Path | Role |
|---|---|
| `index.html` | Page shell, metadata, structured data, pre-rendered English content |
| `resume.html` | Printable resume (Print / Save as PDF) |
| `js/content.js` | **All professional content and EN/AR translations** — edit here |
| `js/render.js` | HTML templates shared by the browser and the build script |
| `js/app.js` | Interface: galaxy/portfolio views, routing, language, panels, project dialog, filters |
| `js/galaxy.js`, `js/shaders.js` | 3D galaxy engine (Three.js 0.160, vendored in `js/vendor/three`) |
| `css/site.css`, `css/resume.css` | Styles |
| `fonts/` | Self-hosted Outfit, Inter, IBM Plex Sans Arabic (OFL) |
| `scripts/build.mjs` | Pre-renders content into the HTML, refreshes JSON-LD and `sitemap.xml` |
| `backups/` | Zips of previous releases (V1.2, V2.0) |

## Updating content
1. Edit `js/content.js` (both `en` and `ar`). To add a project, add an entry to `projects` and its id to the matching role's `projects` list in `experience`.
2. Run `node scripts/build.mjs` (Node 20+).
3. Commit to a branch, open a pull request, merge to `main`.

## Shareable links
`#about`, `#experience`, `#projects`, `#expertise`, `#education`, `#leadership`, `#contact`, `#project-<id>` (for example `#project-erp`), `#portfolio`, `#galaxy`.
