// Screenshots for the opus-2030 concept. Run from the repo root:
//   node sites/fullcircle/concepts/opus-2030/screens/shoot.mjs
// First screens run with motion (after the entrance settles). Full pages run with reduced motion,
// so every rim is drawn complete in one still image. Night shots use the saved night choice.
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import http from 'node:http';

const here = path.dirname(fileURLToPath(import.meta.url));
// serve over http: fonts are fetched in CORS mode and fail from file://
const root = path.resolve(here, '..');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.woff2': 'font/woff2', '.png': 'image/png' };
const server = http.createServer((req, res) => {
  const rel = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/\/$/, '/index.html');
  const file = path.join(root, rel);
  if (!file.startsWith(root) || !fs.existsSync(file)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}).listen(0);
const page_url = `http://127.0.0.1:${server.address().port}/`;
const out = (name) => path.join(here, name);

const browser = await chromium.launch({ channel: 'chrome' });
const errors = [];

async function shoot({ width, height, scale, file, full, night }) {
  const ctx = await browser.newContext({
    viewport: { width, height }, deviceScaleFactor: scale,
    reducedMotion: full ? 'reduce' : 'no-preference',
    colorScheme: night ? 'dark' : 'light',
  });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${file}: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`${file}: ${m.text()}`); });
  await page.goto(page_url, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  if (full) {
    await page.evaluate(async () => {
      const step = Math.round(window.innerHeight * 0.6);
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(800);
  } else {
    await page.waitForTimeout(3600);
  }
  const sw = await page.evaluate(() => document.documentElement.scrollWidth);
  console.log(file, 'scrollWidth', sw, sw <= width ? 'OK' : 'HORIZONTAL SCROLL');
  const buf = await page.screenshot({ fullPage: !!full });
  fs.writeFileSync(out(file), await sharp(buf).png({ palette: true, quality: 85, effort: 8, compressionLevel: 9 }).toBuffer());
  await ctx.close();
}

await shoot({ width: 1440, height: 900, scale: 2, file: 'desktop-first.png' });
await shoot({ width: 1440, height: 900, scale: 1, file: 'desktop-full.png', full: true });
await shoot({ width: 390, height: 844, scale: 2, file: 'mobile-first.png' });
await shoot({ width: 390, height: 844, scale: 1, file: 'mobile-full.png', full: true });
await shoot({ width: 1440, height: 900, scale: 2, file: 'desktop-night-first.png', night: true });
await shoot({ width: 390, height: 844, scale: 2, file: 'mobile-night-first.png', night: true });
await shoot({ width: 1440, height: 900, scale: 1, file: 'desktop-night-full.png', full: true, night: true });

const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await ctx.newPage();
await page.goto(page_url);
const bad = [];
for (let w = 320; w <= 1600; w += 10) {
  await page.setViewportSize({ width: w, height: 900 });
  const sw = await page.evaluate(() => document.documentElement.scrollWidth);
  if (sw > w) bad.push(`${w}:${sw}`);
}
console.log('widths with horizontal scroll:', bad.length ? bad.join(' ') : 'none');
console.log('console and page errors:', errors.length ? errors.join('\n') : 'none');
await browser.close();
server.close();
