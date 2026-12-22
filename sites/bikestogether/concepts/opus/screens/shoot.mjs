// Screenshots for the opus concept. Run from the repo root:
//   timeout 180 node sites/bikestogether/concepts/opus/screens/shoot.mjs
// Serves the concept folder under a sub-path on a local port, then shoots
// desktop-first, desktop-full, mobile-first, and mobile-full, and prints
// overflow checks at each width. PNGs are palette-compressed with sharp.
import { createRequire } from 'node:module';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const require = createRequire(path.resolve('package.json'));
const { chromium } = require('playwright');
const sharp = require('sharp');

const root = path.resolve('sites/bikestogether/concepts/opus');
const out = path.join(root, 'screens');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
const PREFIX = '/preview/opus/';

const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  if (!url.startsWith(PREFIX)) { res.writeHead(404); return res.end(); }
  let file = path.join(root, url.slice(PREFIX.length) || 'index.html');
  if (!file.startsWith(root)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!fs.existsSync(file)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(47391, '127.0.0.1', r));
const base = `http://127.0.0.1:47391${PREFIX}`;

const browser = await chromium.launch();

async function settle(page) {
  await page.evaluate(() => document.fonts.ready);
  await page.waitForLoadState('networkidle');
}

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = Math.round(innerHeight * 0.8);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    scrollTo(0, 0);
  });
  await page.waitForTimeout(300);
}

async function overflow(page, label) {
  const r = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth }));
  console.log(`${label}: scrollWidth ${r.sw} <= innerWidth ${r.iw}: ${r.sw <= r.iw ? 'ok' : 'OVERFLOW'}`);
}

const shots = [
  { name: 'desktop-first', viewport: { width: 1440, height: 900 }, dpr: 1, full: false },
  { name: 'desktop-full', viewport: { width: 1440, height: 900 }, dpr: 1, full: true },
  { name: 'mobile-first', viewport: { width: 390, height: 844 }, dpr: 2, full: false },
  { name: 'mobile-full', viewport: { width: 390, height: 844 }, dpr: 1, full: true },
];

for (const s of shots) {
  const ctx = await browser.newContext({
    viewport: s.viewport,
    deviceScaleFactor: s.dpr,
    reducedMotion: s.full ? 'reduce' : 'no-preference',
  });
  const page = await ctx.newPage();
  await page.goto(base, { waitUntil: 'load' });
  await settle(page);
  if (s.full) await scrollThrough(page);
  await overflow(page, s.name);
  // Palette PNG keeps the folder near the 8 MB budget.
  const buf = await page.screenshot({ fullPage: s.full });
  await sharp(buf).png({ palette: true, quality: 92, effort: 8 }).toFile(path.join(out, `${s.name}.png`));
  await ctx.close();
}

for (const w of [1024, 768]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(base, { waitUntil: 'load' });
  await settle(page);
  await overflow(page, `width ${w}`);
  await ctx.close();
}

await browser.close();
server.close();
