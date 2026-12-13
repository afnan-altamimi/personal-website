// Regenerates assets/tex/*.webp from the procedural shaders (needs Playwright + Chromium).
// Usage: serve the repo root on http://localhost:8080, then: node tools/bake-textures.mjs
import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(process.env.PW_FROM || import.meta.url);
const { chromium } = require('playwright');
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const pg = await b.newPage();
pg.on('pageerror', e => console.error(e.message));
await pg.goto('http://localhost:8080/tools/bake.html');
await pg.waitForFunction(() => window.__out, null, { timeout: 300000 });
const out = await pg.evaluate(() => window.__out);
const dir = new URL('../assets/tex/', import.meta.url).pathname;
for (const [name, url] of Object.entries(out)) writeFileSync(dir + name, Buffer.from(url.split(',')[1], 'base64'));
console.log(Object.keys(out).length, 'textures written');
await b.close();
