// Renders the public résumé PDFs from the built /resume/ pages into files/.
// Needs Playwright and a local server on the repo root, e.g. `python3 -m http.server 8080`.
// Usage: node scripts/pdf.cjs [http://localhost:8080]
const { chromium } = require('playwright');
const path = require('path');
const base = process.argv[2] || 'http://localhost:8080';
(async () => {
  const b = await chromium.launch();
  for (const [p, file] of [['/resume/', 'Afnan-Altamimi-Resume-EN.pdf'], ['/ar/resume/', 'Afnan-Altamimi-Resume-AR.pdf']]) {
    const pg = await b.newPage();
    await pg.goto(base + p, { waitUntil: 'networkidle' });
    await pg.evaluate(() => document.fonts.ready);
    await pg.emulateMedia({ media: 'print' });
    await pg.pdf({ path: path.join(__dirname, '..', 'files', file), format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true, outline: true });
    console.log('wrote', file);
    await pg.close();
  }
  await b.close();
})();
