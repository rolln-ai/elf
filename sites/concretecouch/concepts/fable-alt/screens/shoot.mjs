// Screenshots and checks for the "fable-alt" concept (Dawn to Dusk).
// Run from the repo root:
//   node sites/concretecouch/concepts/fable-alt/screens/shoot.mjs
// It serves the concept folder at a sub-path (to prove every URL is relative), then captures
// the first screens with motion on and the full pages in their settled, static state
// (reduced motion), after scrolling top to bottom so lazy images load.
// Pass a folder as the first argument to also save mid-scroll frames of the motion there.
import { chromium } from 'playwright';
import sharp from 'sharp';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('sites/concretecouch/concepts/fable-alt');
const out = path.join(root, 'screens');
const frames = process.argv[2] ? path.resolve(process.argv[2]) : null;
const base = '/previews/concretecouch/fable-alt/';
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp',
  '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.json': 'application/json',
};

const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  if (!url.startsWith(base)) { res.writeHead(404).end('not found'); return; }
  const file = path.join(root, url.slice(base.length) || 'index.html');
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404).end('not found'); return; }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}${base}`;

const browser = await chromium.launch();
const sizes = {
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  mobile: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
};
const report = {};

async function open(kind, reducedMotion, scale) {
  const ctx = await browser.newContext({ ...sizes[kind], ...(scale ? { deviceScaleFactor: scale } : {}), reducedMotion });
  const page = await ctx.newPage();
  const failed = [];
  page.on('requestfailed', (r) => failed.push(r.url()));
  page.on('response', (r) => { if (r.status() >= 400) failed.push(`${r.status()} ${r.url()}`); });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  return { ctx, page, failed };
}
async function sweep(page) {
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 300) { await page.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), y); await page.waitForTimeout(70); }
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(300);
}
// PNGs of a photo-heavy page are large; an adaptive palette keeps the folder under its size budget.
async function savePng(buffer, file) {
  await sharp(buffer).png({ palette: true, quality: 90, effort: 9 }).toFile(file);
}

for (const kind of ['desktop', 'mobile']) {
  // first screen, motion on
  let { ctx, page, failed } = await open(kind, 'no-preference');
  await sweep(page);
  await savePng(await page.screenshot(), path.join(out, `${kind}-first.png`));
  report[kind] = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth,
    noHorizontalScroll: document.documentElement.scrollWidth <= innerWidth,
    pageHeight: document.documentElement.scrollHeight,
    h1: document.querySelectorAll('h1').length,
    imagesWithoutAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).length,
    brokenImages: [...document.images].filter((i) => i.complete && !i.naturalWidth).map((i) => i.src),
    scrollTimelines: CSS.supports('animation-timeline: view()'),
    words: document.body.innerText.trim().split(/\s+/).length,
  }));
  report[kind].failedRequests = failed;

  if (frames) {
    fs.mkdirSync(frames, { recursive: true });
    const h = report[kind].pageHeight;
    const step = kind === 'desktop' ? 620 : 600;
    for (let y = 0, i = 0; y < h; y += step, i++) {
      await page.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), y);
      await page.waitForTimeout(120);
      await sharp(await page.screenshot()).jpeg({ quality: 70 }).toFile(path.join(frames, `${kind}-${String(i).padStart(2, '0')}.jpg`));
    }
  }
  await ctx.close();

  // full page, static (reduced motion): the complete page without scroll-driven motion.
  // The phone full page is saved at 1x (390 px wide); the phone first screen is 2x.
  ({ ctx, page, failed } = await open(kind, 'reduce', kind === 'mobile' ? 1 : undefined));
  await sweep(page);
  await savePng(await page.screenshot({ fullPage: true }), path.join(out, `${kind}-full.png`));
  await ctx.close();
}

await browser.close();
server.close();
console.log(JSON.stringify(report, null, 2));
