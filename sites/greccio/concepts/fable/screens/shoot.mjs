// Screenshots for the Greccio "No more than 1/3" concept (key: fable).
// Run from the repo root: node sites/greccio/concepts/fable/screens/shoot.mjs
// It serves the concept folder on a local port, then writes four PNGs beside this file.
import { chromium } from 'playwright';
import sharp from 'sharp';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.json': 'application/json' };

const server = http.createServer((req, res) => {
  let rel = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\/preview\//, '/');
  if (rel.endsWith('/')) rel += 'index.html';
  const file = path.join(root, rel);
  if (!file.startsWith(root) || !fs.existsSync(file)) { res.writeHead(404); res.end('not found'); return; }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
// Served under a sub-path on purpose: every URL in the page is relative.
const url = `http://127.0.0.1:${server.address().port}/preview/`;

const browser = await chromium.launch();

async function settle(page) {
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
}

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = Math.round(innerHeight * 0.8);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    scrollTo(0, 0);
    await Promise.all([...document.images].map((img) => (img.complete ? null : new Promise((r) => { img.onload = img.onerror = r; }))));
  });
  await page.waitForTimeout(300);
}

const shots = [
  { name: 'desktop-first', viewport: { width: 1440, height: 900 }, scale: 1, full: false },
  { name: 'desktop-full', viewport: { width: 1440, height: 900 }, scale: 1, full: true },
  { name: 'mobile-first', viewport: { width: 390, height: 844 }, scale: 2, full: false },
  { name: 'mobile-full', viewport: { width: 390, height: 844 }, scale: 2, full: true },
];

for (const shot of shots) {
  const context = await browser.newContext({
    viewport: shot.viewport,
    deviceScaleFactor: shot.scale,
    isMobile: shot.viewport.width < 700,
    hasTouch: shot.viewport.width < 700,
    reducedMotion: shot.full ? 'reduce' : 'no-preference',
  });
  const page = await context.newPage();
  await settle(page);
  if (shot.full) {
    await scrollThrough(page);
    // A fixed dock lands mid-page in a single tall capture, so set it at the end of the page for the full frames.
    await page.addStyleTag({ content: '.dock{position:static}body{padding-bottom:0}' });
  }
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (overflow > 0) console.warn(`${shot.name}: horizontal overflow of ${overflow}px`);
  const raw = await page.screenshot({ fullPage: shot.full });
  // Indexed-palette PNG: the same pixels to the eye at about a third of the size.
  await sharp(raw).png({ palette: true, quality: 90, effort: 8 }).toFile(path.join(here, `${shot.name}.png`));
  console.log(`${shot.name}.png`);
  await context.close();
}

await browser.close();
server.close();
