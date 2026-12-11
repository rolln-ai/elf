// Screenshots and checks for the St. Francis Center "opus-alt" concept (Hands and keys).
// Run from the repo root:
//   node sites/stfrancis/concepts/opus-alt/screens/shoot.mjs [framesDir]
// It serves the concept folder at a sub-path (to prove every URL is relative), captures the
// first screens with motion on, and the full pages in their static state (reduced motion)
// after scrolling top to bottom so lazy images load. It also checks horizontal scroll and
// column edges at 1440, 1024, 768, and 390. Pass a folder to also save mid-scroll frames.
import { chromium } from 'playwright';
import sharp from 'sharp';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('sites/stfrancis/concepts/opus-alt');
const out = path.join(root, 'screens');
const frames = process.argv[2] ? path.resolve(process.argv[2]) : null;
const base = '/previews/stfrancis/opus-alt/';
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

async function open(opts, reducedMotion) {
  const ctx = await browser.newContext({ ...opts, reducedMotion });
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
  for (let y = 0; y < h; y += 300) { await page.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), y); await page.waitForTimeout(60); }
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(300);
}
async function savePng(buffer, file) {
  await sharp(buffer).png({ palette: true, quality: 90, effort: 9 }).toFile(file);
}

for (const kind of ['desktop', 'mobile']) {
  let { ctx, page, failed } = await open(sizes[kind], 'no-preference');
  await sweep(page);
  await savePng(await page.screenshot(), path.join(out, `${kind}-first.png`));
  report[kind] = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth,
    noHorizontalScroll: document.documentElement.scrollWidth <= innerWidth,
    h1: document.querySelectorAll('h1').length,
    imagesWithoutAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).length,
    brokenImages: [...document.images].filter((i) => i.complete && !i.naturalWidth).map((i) => i.src),
    scrollTimelines: CSS.supports('animation-timeline: view()'),
    words: document.querySelector('main').innerText.trim().split(/\s+/).length,
    wordsWithChrome: document.body.innerText.trim().split(/\s+/).length,
  }));
  report[kind].failedRequests = failed;
  if (frames) {
    fs.mkdirSync(frames, { recursive: true });
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    const step = kind === 'desktop' ? 560 : 560;
    for (let y = 0, i = 0; y < h; y += step, i++) {
      await page.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), y);
      await page.waitForTimeout(120);
      await sharp(await page.screenshot()).jpeg({ quality: 70 }).toFile(path.join(frames, `${kind}-${String(i).padStart(2, '0')}.jpg`));
    }
  }
  await ctx.close();

  ({ ctx, page, failed } = await open({ ...sizes[kind], deviceScaleFactor: 1 }, 'reduce'));
  await sweep(page);
  // The fixed phone dock would print once, mid-page, in a full-page capture; the first screen shows it.
  await page.addStyleTag({ content: '.dock { display: none !important; }' });
  await savePng(await page.screenshot({ fullPage: true }), path.join(out, `${kind}-full.png`));
  await ctx.close();
}

// Horizontal scroll and column edges at the four grid widths.
report.edges = {};
for (const width of [1440, 1024, 768, 390]) {
  const { ctx, page } = await open({ viewport: { width, height: 900 } }, 'reduce');
  report.edges[width] = await page.evaluate(() => {
    const sel = ['.header-row', '.hero h1', '.today .grid', '.today-when', '.today-welcome', '.hands-h', '.obj-mail', '.obj-storage',
      '.obj-outreach', '.vol-text', '.vol-photo', '.housing-h', '.housing-text', '.house-frame', '.give-quote', '.give-ask', '.foot-brand'];
    const edges = {};
    for (const s of sel) {
      const el = document.querySelector(s);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      edges[s] = [Math.round(r.left), Math.round(r.right)];
    }
    return { scrollWidth: document.documentElement.scrollWidth, innerWidth, edges };
  });
  await ctx.close();
}

await browser.close();
server.close();
console.log(JSON.stringify(report, null, 2));
