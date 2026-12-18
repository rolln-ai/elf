// Screenshots and quick checks for the opus concept.
// Run from the repo root: node sites/mtcarmel/concepts/opus/screens/shoot.mjs
// Optional: EXTRA_DIR=/some/dir also saves 1024 and 768 full pages there for grid checks.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import sharp from 'sharp';

const ROOT = process.cwd();
const PAGE = '/sites/mtcarmel/concepts/opus/index.html';
const OUT = path.join(ROOT, 'sites/mtcarmel/concepts/opus/screens');
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };

const server = http.createServer((req, res) => {
  const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const file = path.join(ROOT, url);
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}${PAGE}`;

const browser = await chromium.launch();

async function open(width, height, opts = {}) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: opts.dpr || 1, reducedMotion: opts.reduce ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage();
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  return { ctx, page };
}

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = innerHeight * 0.6;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); }
    scrollTo(0, 0);
  });
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(300);
}

async function checks(page, label) {
  const r = await page.evaluate(() => {
    const text = document.body.innerText.replace(/\s+/g, ' ').trim();
    return {
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: innerWidth,
      words: text.split(' ').filter((w) => /[A-Za-z0-9]/.test(w)).length,
      h1: document.querySelectorAll('h1').length,
      imgsNoAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).length,
      emDash: /—| – /.test(text),
    };
  });
  console.log(label, JSON.stringify(r), r.scrollWidth <= r.innerWidth ? 'OK no horizontal scroll' : 'FAIL horizontal scroll');
}

// Desktop first screen (motion on).
{
  const { ctx, page } = await open(1440, 900);
  await checks(page, 'desktop 1440');
  await page.screenshot({ path: path.join(OUT, 'desktop-first.png') });
  await ctx.close();
}
// Desktop full page (reduced motion, after scrolling so lazy images load).
{
  const { ctx, page } = await open(1440, 900, { reduce: true });
  await scrollThrough(page);
  await page.screenshot({ path: path.join(OUT, 'desktop-full.png'), fullPage: true });
  await ctx.close();
}
// Phone first screen.
{
  const { ctx, page } = await open(390, 844, { dpr: 2 });
  await checks(page, 'mobile 390');
  await page.screenshot({ path: path.join(OUT, 'mobile-first.png') });
  await ctx.close();
}
// Phone full page.
{
  const { ctx, page } = await open(390, 844, { dpr: 2, reduce: true });
  await scrollThrough(page);
  await page.screenshot({ path: path.join(OUT, 'mobile-full.png'), fullPage: true });
  await ctx.close();
}
// Grid checks at the in-between widths.
if (process.env.EXTRA_DIR) {
  for (const w of [1024, 768]) {
    const { ctx, page } = await open(w, 900, { reduce: true });
    await checks(page, `width ${w}`);
    await scrollThrough(page);
    await page.screenshot({ path: path.join(process.env.EXTRA_DIR, `full-${w}.png`), fullPage: true });
    await ctx.close();
  }
}

await browser.close();
server.close();

// Shrink the PNGs (palette quantization) so the concept folder stays small.
for (const name of ['desktop-first', 'desktop-full', 'mobile-first', 'mobile-full']) {
  const file = path.join(OUT, `${name}.png`);
  const buf = await sharp(file).png({ palette: true, quality: 88, compressionLevel: 9, effort: 8 }).toBuffer();
  fs.writeFileSync(file, buf);
  console.log(name, Math.round(buf.length / 1024) + ' KB');
}
