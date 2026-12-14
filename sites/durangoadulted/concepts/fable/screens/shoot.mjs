// Screenshots for the "fable" concept. Run from the repo root:
//   node sites/durangoadulted/concepts/fable/screens/shoot.mjs
// Uses Playwright from the root node_modules and a throwaway static server on its own port.
// Pass extra widths to also write check shots, for example: shoot.mjs 1024 768
import { chromium } from 'playwright';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2', '.png': 'image/png', '.json': 'application/json' };

// Serve the concept folder under a sub-path to prove that every URL is relative.
const base = '/preview/fable/';
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (!p.startsWith(base)) { res.writeHead(404).end(); return; }
  p = p.slice(base.length) || 'index.html';
  const file = path.join(root, p);
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(47614, '127.0.0.1', r));
const url = `http://127.0.0.1:47614${base}`;

const browser = await chromium.launch();

async function settle(page) {
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
}
async function walk(page) {
  // scroll top to bottom so lazy images load, then return to the top
  await page.evaluate(async () => {
    const step = Math.round(innerHeight * 0.6);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) { scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 120)); }
    scrollTo({ top: 0, behavior: 'instant' });
    await Promise.all([...document.images].map((i) => (i.complete ? null : new Promise((r) => { i.onload = i.onerror = r; }))));
    await new Promise((r) => setTimeout(r, 200));
  });
}
async function shoot(name, { width, height, scale = 1, full = false }) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: scale, reducedMotion: full ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage();
  await settle(page);
  if (full) {
    await walk(page);
    // A fixed dock would sit across the middle of a full-page capture. mobile-first.png shows it; leave it out here.
    await page.addStyleTag({ content: '.dock { display: none !important; } body { padding-bottom: 0 !important; }' });
  }
  const fits = await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
  await page.screenshot({ path: path.join(here, `${name}.png`), fullPage: full });
  console.log(`${name}.png  ${width} wide  no horizontal scroll: ${fits}`);
  await ctx.close();
}

await shoot('desktop-first', { width: 1440, height: 900 });
await shoot('desktop-full', { width: 1440, height: 900, full: true });
await shoot('mobile-first', { width: 390, height: 844, scale: 2 });
await shoot('mobile-full', { width: 390, height: 844, full: true });

// optional check shots at other widths (not committed deliverables)
for (const w of process.argv.slice(2).map(Number).filter(Boolean)) {
  await shoot(`check-${w}`, { width: w, height: w > 800 ? 800 : 1024, full: true });
}

await browser.close();
server.close();
