// Screenshots for the "fable" concept. Run from the repo root:
//   node sites/concretecouch/concepts/fable/screens/shoot.mjs
// Serves the concept folder at a sub-path (to prove every URL is relative),
// then captures first screens with motion on, full pages in their settled state,
// and a few mid-scroll frames that show the scroll-driven motion.
import { chromium } from 'playwright';
import sharp from 'sharp';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('sites/concretecouch/concepts/fable');
const out = path.join(root, 'screens');
const base = '/previews/concretecouch/fable/';
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.json': 'application/json' };

const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  if (!url.startsWith(base)) { res.writeHead(404).end('not found'); return; }
  let file = path.join(root, url.slice(base.length) || 'index.html');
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

async function open(kind, reducedMotion) {
  const ctx = await browser.newContext({ ...sizes[kind], reducedMotion });
  const page = await ctx.newPage();
  const failed = [];
  page.on('requestfailed', (r) => failed.push(r.url()));
  page.on('response', (r) => { if (r.status() >= 400) failed.push(r.status() + ' ' + r.url()); });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  return { ctx, page, failed };
}
async function sweep(page) {
  // scroll top to bottom so lazy images load and scroll states settle, then return to the top
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 300) { await page.evaluate((v) => scrollTo(0, v), y); await page.waitForTimeout(60); }
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(300);
}

for (const kind of ['desktop', 'mobile']) {
  // first screen, motion on
  let { ctx, page, failed } = await open(kind, 'no-preference');
  await sweep(page);
  await page.screenshot({ path: path.join(out, `${kind}-first.png`) });
  report[kind] = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth, innerWidth,
    noHorizontalScroll: document.documentElement.scrollWidth <= innerWidth,
    pageHeight: document.documentElement.scrollHeight,
    h1: document.querySelectorAll('h1').length,
    imagesWithoutAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).length,
    words: document.body.innerText.trim().split(/\s+/).length,
  }));
  report[kind].failedRequests = failed;

  // mid-scroll frames: the motion as a visitor meets it
  const stops = {
    'motion-1-pile': ['.junk__track', 0.18], 'motion-2-couch': ['.junk__track', 0.85],
    'motion-3-ways': ['.ways__list', 0.3], 'motion-4-ways-later': ['.ways__list', 0.72],
    'motion-5-park': ['.park', 0.1], 'motion-6-whats-on': ['.whatson', -0.45], 'motion-7-close': ['.close', -0.5],
  };
  for (const [name, [sel, t]] of Object.entries(stops)) {
    if (kind === 'mobile' && !/pile|3-ways|park/.test(name)) continue; // three phone frames are enough
    await page.evaluate(([s, f]) => {
      const el = document.querySelector(s), r = el.getBoundingClientRect();
      scrollTo(0, scrollY + r.top + (f >= 0 ? (r.height - innerHeight) * f : innerHeight * f));
    }, [sel, t]);
    await page.waitForTimeout(350);
    await page.screenshot({ path: path.join(out, `${kind}-${name}.jpg`), type: 'jpeg', quality: 72 });
  }
  await ctx.close();

  // full page, settled: reduced motion shows every tile set and the couch whole
  ({ ctx, page } = await open(kind, 'reduce'));
  await sweep(page);
  report[kind].reducedMotion = await page.evaluate(() => ({
    noHorizontalScroll: document.documentElement.scrollWidth <= innerWidth,
    pageHeight: document.documentElement.scrollHeight,
  }));
  // a fixed dock would be stamped across the middle of a full-page capture, so let it sit at the end of the page
  await page.addStyleTag({ content: '.dock{position:static!important} body{padding-bottom:0!important}' });
  await page.screenshot({ path: path.join(out, `${kind}-full.png`), fullPage: true });
  await ctx.close();
}
await browser.close();
server.close();

// keep the folder light: 256-color PNGs are plenty for review
for (const name of ['desktop-first', 'desktop-full', 'mobile-first', 'mobile-full']) {
  const file = path.join(out, name + '.png');
  const buf = await sharp(fs.readFileSync(file)).png({ palette: true, quality: 90, effort: 9 }).toBuffer();
  fs.writeFileSync(file, buf);
}
console.log(JSON.stringify(report, null, 2));
