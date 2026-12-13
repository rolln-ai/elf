// Screenshots for the "fable" concept. Run from the repo root:
//   node sites/mowboulder/concepts/fable/screens/shoot.mjs
// Serves the concept folder from a sub-path on a local port (to prove relative URLs),
// then captures the four required frames, a weekday frame with the clock set to a
// Monday lunchtime (so the "Today" marker shows), and checks for horizontal scroll.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const PORT = 47613;
const BASE = `http://127.0.0.1:${PORT}/preview/fable/`;
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.json': 'application/json' };

const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, BASE).pathname);
  if (!p.startsWith('/preview/fable/')) { res.writeHead(404).end(); return; }
  p = p.slice('/preview/fable/'.length) || 'index.html';
  const file = path.join(root, p);
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(PORT, '127.0.0.1', r));

const browser = await chromium.launch();

async function open({ width, height, dpr = 1, reduced = false, mobile = false, clock = null }) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: dpr,
    isMobile: mobile,
    hasTouch: mobile,
    reducedMotion: reduced ? 'reduce' : 'no-preference',
  });
  const page = await context.newPage();
  if (clock) await page.clock.setFixedTime(new Date(clock));
  const failed = [];
  page.on('requestfailed', (r) => failed.push(r.url()));
  page.on('response', (r) => { if (r.status() >= 400) failed.push(`${r.status()} ${r.url()}`); });
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  if (failed.length) console.log('FAILED REQUESTS', failed);
  return { context, page };
}

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.6);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
    await Promise.all(Array.from(document.images).map((img) => img.complete ? null : new Promise((r) => { img.onload = img.onerror = r; })));
  });
  await page.waitForTimeout(250);
}

const shots = [
  ['desktop-first.png', { width: 1440, height: 900 }, false],
  ['desktop-full.png', { width: 1440, height: 900, reduced: true }, true],
  ['mobile-first.png', { width: 390, height: 844, dpr: 2, mobile: true }, false],
  ['mobile-full.png', { width: 390, height: 844, reduced: true, mobile: true }, true],
  ['desktop-weekday.png', { width: 1440, height: 900, clock: '2026-12-14T11:15:00-07:00' }, false],
];
for (const [name, opts, full] of shots) {
  const { context, page } = await open(opts);
  if (full) await scrollThrough(page);
  const shot = await page.screenshot({ fullPage: full });
  // Quantize to a 256-color PNG so the folder stays small; the frames are otherwise untouched.
  await sharp(shot).png({ palette: true, quality: 90, compressionLevel: 9 }).toFile(path.join(here, name));
  await context.close();
  console.log('wrote', name);
}

// No horizontal scroll at the four widths the grid is checked at.
for (const width of [1440, 1024, 768, 390]) {
  const { context, page } = await open({ width, height: 900, reduced: true, mobile: width < 700 });
  const r = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth }));
  console.log(`${width}px: scrollWidth ${r.scrollWidth} <= innerWidth ${r.innerWidth}: ${r.scrollWidth <= r.innerWidth ? 'ok' : 'FAIL'}`);
  await context.close();
}

await browser.close();
server.close();
