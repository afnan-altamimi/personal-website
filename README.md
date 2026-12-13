# afnanaltamimi.com

Personal website of Afnan Altamimi — **V3.2 — Career & Portfolio Expansion** (galaxy identity and V3.1 performance work unchanged). Static site served by GitHub Pages from `main` (custom domain in `CNAME`).

## Structure
| Path | Role |
|---|---|
| `index.html` | Page shell, metadata, structured data, pre-rendered English content |
| `resume.html` | Printable resume (Print / Save as PDF) |
| `js/content.js` | **All professional content and EN/AR translations** — edit here |
| `js/render.js` | HTML templates shared by the browser and the build script |
| `js/app.js` | Interface: galaxy/portfolio views, routing, language, panels, project dialog, filters |
| `js/galaxy.js`, `js/shaders.js` | 3D galaxy engine (Three.js 0.160, vendored in `js/vendor/three`) |
| `assets/tex/` | Pre-baked galaxy textures (WebP); `assets/tex/m/` is the smaller set for phones and tablets |
| `tools/` | `bake-textures.mjs` + `bake.html` regenerate `assets/tex/` from the shaders; `mobile-textures.py` makes `assets/tex/m/` |
| `css/site.css`, `css/resume.css` | Styles |
| `fonts/` | Self-hosted Outfit, Inter, IBM Plex Sans Arabic (OFL) |
| `scripts/build.mjs` | Pre-renders content into the HTML, refreshes JSON-LD and `sitemap.xml` |
| `backups/` | Zips of previous releases (V1.2, V2.0, V3.0, V3.1) |

## Updating content
1. Edit `js/content.js` (both `en` and `ar`). Projects have a `domain` (one of `filters`), `featured`, optional `org` (only where the employer link is confirmed), `related` (real relationships only) and `aliases` (older `#project-…` links that should open it). Only add content the owner has approved.
2. Run `node scripts/build.mjs` (Node 20+).
3. Commit to a branch, open a pull request, merge to `main`.

## Galaxy textures
Only needed if a planet look in `js/shaders.js` (`PLANET_FS`, `ANDRO_FS`, `SKY_FS`, `NEB_FS`) changes. Serve the repo locally on port 8080, then:
`node tools/bake-textures.mjs` (needs Playwright) and `python3 tools/mobile-textures.py` (needs Pillow). Bump `TEXV` in `js/galaxy.js`.

## Performance
The engine picks a quality tier (ultra, high, balanced, low) from the device and then from the measured frame rate; only resolution, bloom resolution, anti-aliasing and particle count change. Add `?q=high` (or `ultra`, `balanced`, `low`) to pin a tier when testing; `window.__gxStats` shows the tier and measured fps. Rendering stops in portfolio view and in background tabs, and drops to about 30 fps while a panel or dialog is open.

## Shareable links
`#about`, `#experience`, `#projects`, `#expertise`, `#education`, `#leadership`, `#contact`, `#project-<id>` (for example `#project-school-management`; older V3.0 project links redirect to the project that now covers them), `#portfolio`, `#galaxy`.
