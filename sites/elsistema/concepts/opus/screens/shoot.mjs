// Screenshots for the opus concept. Run from the repo root:
//   node sites/elsistema/concepts/opus/screens/shoot.mjs
// Serves the repo root on a private port so the page loads from a sub-path,
// then shoots first screens (with motion) and full pages (reduced motion).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import sharp from 'sharp';

const ROOT = process.cwd();
const SUB = '/sites/elsistema/concepts/opus/';
const OUT = path.join(ROOT, 'sites/elsistema/concepts/opus/screens');
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg' };

const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  const file = path.join(ROOT, p);
  if (!file.startsWith(ROOT) || !fs.existsSync(file)) { res.writeHead(404); return res.end('not found'); }
  res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(47817, '127.0.0.1', r));
const URL_ = `http://127.0.0.1:47817${SUB}`;

const browser = await chromium.launch();

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = Math.round(innerHeight * 0.6);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    scrollTo(0, 0);
  });
  await page.waitForTimeout(400);
}

const shots = [
  { name: 'desktop', viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  { name: 'mobile', viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
];
const report = {};
for (const s of shots) {
  const { name, ...opts } = s;
  // First screen, motion on.
  let ctx = await browser.newContext(opts);
  let page = await ctx.newPage();
  await page.goto(URL_, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${OUT}/${name}-first.png` });
  report[name] = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, innerWidth }));
  await ctx.close();
  // Full page, reduced motion.
  ctx = await browser.newContext({ ...opts, reducedMotion: 'reduce' });
  page = await ctx.newPage();
  await page.goto(URL_, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await scrollThrough(page);
  await page.screenshot({ path: `${OUT}/${name}-full.png`, fullPage: true });
  await ctx.close();
}
// Quantize the PNGs so the concept folder stays small.
for (const f of ['desktop-first', 'desktop-full', 'mobile-first', 'mobile-full']) {
  const file = `${OUT}/${f}.png`;
  const buf = await sharp(file).png({ palette: true, quality: 90, effort: 8, compressionLevel: 9 }).toBuffer();
  fs.writeFileSync(file, buf);
}
console.log(JSON.stringify(report));
await browser.close();
server.close();
