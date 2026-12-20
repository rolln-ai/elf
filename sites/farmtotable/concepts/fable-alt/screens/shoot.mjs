// Screenshots for the concept. Run from the repo root:
//   node sites/farmtotable/concepts/fable-alt/screens/shoot.mjs
// Serves the repo root on a local port so the page is tested at a sub-path, as it will be hosted.
import { chromium } from 'playwright';
import sharp from 'sharp';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIR = 'sites/farmtotable/concepts/fable-alt';
const OUT = path.join(ROOT, DIR, 'screens');
const PORT = 48741;
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.woff2': 'font/woff2', '.png': 'image/png', '.json': 'application/json' };

const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  const file = path.join(ROOT, p);
  if (!file.startsWith(ROOT) || !fs.existsSync(file)) { res.writeHead(404); res.end('not found'); return; }
  res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}).listen(PORT);

const url = `http://localhost:${PORT}/${DIR}/`;
const extra = process.argv.includes('--all');
const browser = await chromium.launch();

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = Math.round(innerHeight * 0.8);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) { scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 120)); }
    scrollTo({ top: 0, behavior: 'instant' });
    await new Promise((r) => setTimeout(r, 300));
  });
}

async function shoot(name, { width, height, scale = 1, full = false, reduced = false }) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: scale, reducedMotion: reduced ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage();
  const problems = [];
  page.on('console', (m) => { if (m.type() === 'error') problems.push(m.text()); });
  page.on('requestfailed', (r) => problems.push('failed: ' + r.url()));
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  if (full) await scrollThrough(page);
  const over = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, innerWidth }));
  const raw = await page.screenshot({ fullPage: full });
  // Indexed-palette PNG: the same pixels to the eye at about a third of the size.
  await sharp(raw).png({ palette: true, quality: 90, effort: 8 }).toFile(path.join(OUT, `${name}.png`));
  console.log(name, `${width}x${height}`, over.scrollWidth <= over.innerWidth ? 'no horizontal scroll' : `OVERFLOW ${over.scrollWidth} > ${over.innerWidth}`, problems.length ? problems : '');
  await ctx.close();
}

await shoot('desktop-first', { width: 1440, height: 900 });
await shoot('desktop-full', { width: 1440, height: 900, full: true, reduced: true });
await shoot('mobile-first', { width: 390, height: 844, scale: 2 });
await shoot('mobile-full', { width: 390, height: 844, scale: 2, full: true, reduced: true });
if (extra) {
  // Extra widths for checking the grid; not part of the deliverables.
  fs.mkdirSync(path.join(OUT, 'check'), { recursive: true });
  await shoot('check/1024-full', { width: 1024, height: 768, full: true, reduced: true });
  await shoot('check/768-full', { width: 768, height: 1024, full: true, reduced: true });
  await shoot('check/1280-first', { width: 1280, height: 720 });
}

await browser.close();
server.close();
