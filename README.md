# afnanaltamimi.com

Personal website of Afnan Altamimi, in English and Arabic. Static HTML generated from one content file, served by GitHub Pages.

## Structure

| Path | What it is |
|---|---|
| `src/content.mjs` | All text (EN + AR): profile, experience, case studies, archive, education, résumé |
| `scripts/build.mjs` | Generates every page, `sitemap.xml` and `robots.txt` from the content |
| `scripts/pdf.cjs` | Renders the résumé PDFs in `files/` from the built résumé pages |
| `assets/css/site.css` | The whole design system (tokens, layout, RTL, print) |
| `assets/js/site.js` | Small enhancements; every page works without JavaScript |
| `assets/fonts/` | Self-hosted fonts (OFL, see LICENSE.txt there) |
| `/`, `/ar/` | Home pages |
| `/work/<slug>/`, `/ar/work/<slug>/` | Case studies |
| `/resume/`, `/ar/resume/` | Printable résumé; PDFs in `files/` |
| `backups/` | Zipped copies of earlier site versions for rollback |

## Editing

1. Change text in `src/content.mjs`.
2. `node scripts/build.mjs`
3. If the résumé changed: start a local server (`python3 -m http.server 8080`) and run `node scripts/pdf.cjs` (needs Playwright).
4. Preview locally, then commit.

Older links (`/resume.html`, `#project-…`, old section anchors) are redirected to the new pages.

## Licence

Code: MIT (see LICENSE). Written content and personal information © Afnan Altamimi; fonts under the SIL OFL.
