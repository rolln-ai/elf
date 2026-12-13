// Screenshots for the "opus" concept. Run from the repo root:
//   node sites/mowboulder/concepts/opus/screens/shoot.mjs
// Serves the concept folder at a sub-path (/preview/opus/) to prove relative URLs work,
// checks for horizontal scroll at 1440, 1024, 768, and 390, then writes four PNGs.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const PORT = 4817;
const BASE = `http://127.0.0.1:${PORT}/preview/opus/`;
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };

const server = http.createServer((req, res) => {
  const url = decodeURIComponent(new URL(req.url, BASE).pathname);
  if (!url.startsWith('/preview/opus/')) { res.writeHead(404); return res.end(); }
  let file = path.join(root, url.slice('/preview/opus/'.length) || 'index.html');
  if (!file.startsWith(root)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!fs.existsSync(file)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(PORT, '127.0.0.1', r));

const browser = await chromium.launch();
const failed = [];

async function open(opts) {
  const ctx = await browser.newContext(opts);
  const page = await ctx.newPage();
  page.on('response', (r) => { if (r.status() >= 400) failed.push(`${r.status()} ${r.url()}`); });
  await page.goto(BASE + (opts.query || ''), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  return { ctx, page };
}

async function loadAll(page) {
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 500) { await page.evaluate((yy) => window.scrollTo(0, yy), y); await page.waitForTimeout(60); }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
}

// Overflow check at four widths
for (const width of [1440, 1024, 768, 390]) {
  const { ctx, page } = await open({ viewport: { width, height: 900 } });
  await loadAll(page);
  const r = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth }));
  console.log(`${width}px: scrollWidth ${r.sw} <= innerWidth ${r.iw} ${r.sw <= r.iw ? 'OK' : 'OVERFLOW'}`);
  await ctx.close();
}

const out = (n) => path.join(here, n);

{ // desktop first screen, with motion
  const { ctx, page } = await open({ viewport: { width: 1440, height: 900 } });
  await page.screenshot({ path: out('desktop-first.png') });
  await ctx.close();
}
{ // desktop full page, reduced motion
  const { ctx, page } = await open({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  await loadAll(page);
  await page.screenshot({ path: out('desktop-full.png'), fullPage: true });
  await ctx.close();
}
{ // phone first screen
  const { ctx, page } = await open({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await page.screenshot({ path: out('mobile-first.png') });
  await ctx.close();
}
{ // phone full page, reduced motion
  const { ctx, page } = await open({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  await loadAll(page);
  await page.screenshot({ path: out('mobile-full.png'), fullPage: true });
  await ctx.close();
}

// Keep the folder small: palette-encode the two full-page captures.
for (const n of ['desktop-full.png', 'mobile-full.png']) {
  const buf = await sharp(out(n), { limitInputPixels: false }).png({ palette: true, quality: 90, effort: 8 }).toBuffer();
  fs.writeFileSync(out(n), buf);
}

if (failed.length) console.log('Failed requests:\n' + [...new Set(failed)].join('\n'));
await browser.close();
server.close();
