// Screenshots for the "fable" concept. Run from the repo root:
//   node sites/roicehurst/concepts/fable/screens/shoot.mjs
// Serves the concept folder from a sub-path on its own port, then captures:
//   desktop-first.png   1440x900 viewport, live (scroll-driven motion at its starting state)
//   desktop-full.png    1440 wide, full page
//   mobile-first.png    390x844 at 2x, live
//   mobile-full.png     390 wide, full page
//   desktop-joining.png 1440x900, part way through the hero join (extra, shows the motion)
// CSS scroll timelines only advance for what is on screen, so a full-page capture taken from the top
// would show every photo below the fold in its "apart" state. The full-page shots therefore use
// prefers-reduced-motion: reduce, which is the complete static page.
import { chromium } from 'playwright';
import sharp from 'sharp';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const PORT = 47391;
const BASE = '/concepts/fable/';
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.json': 'application/json' };

const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  if (!url.startsWith(BASE)) { res.writeHead(404).end('not found'); return; }
  let file = path.join(root, url.slice(BASE.length) || 'index.html');
  if (!file.startsWith(root)) { res.writeHead(403).end(); return; }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!fs.existsSync(file)) { res.writeHead(404).end('not found'); return; }
  res.writeHead(200, { 'content-type': types[path.extname(file)] ?? 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(PORT, '127.0.0.1', r));
const url = `http://127.0.0.1:${PORT}${BASE}`;

const browser = await chromium.launch();

async function settle(page) {
  // Scroll top to bottom so lazy images load and scroll-driven states run, then return to the top.
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y <= height; y += 300) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(60); }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
}

async function open({ width, height, scale, reduced }) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: scale, reducedMotion: reduced ? 'reduce' : 'no-preference' });
  const page = await context.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await settle(page);
  return { context, page };
}

// PNGs are saved with a palette so the four captures stay small enough to keep in the repo.
async function save(page, file, fullPage = false) {
  const shot = await page.screenshot({ fullPage });
  await sharp(shot).png({ palette: true, quality: 88, effort: 8 }).toFile(path.join(here, file));
}

const report = {};
for (const [name, vp] of [['desktop', { width: 1440, height: 900, scale: 1 }], ['mobile', { width: 390, height: 844, scale: 2 }]]) {
  const live = await open({ ...vp, reduced: false });
  await save(live.page, `${name}-first.png`);
  report[name] = await live.page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    noHorizontalScroll: document.documentElement.scrollWidth <= window.innerWidth,
    words: document.body.innerText.trim().split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length,
  }));
  if (name === 'desktop') {
    await live.page.evaluate(() => window.scrollTo(0, 190));
    await live.page.waitForTimeout(300);
    await save(live.page, 'desktop-joining.png');
  }
  await live.context.close();

  const still = await open({ ...vp, reduced: true });
  // A fixed dock would be stamped across the middle of a full-page capture, so it sits at the end here.
  await still.page.addStyleTag({ content: '.dock { position: static !important; } body { padding-bottom: 0 !important; }' });
  await save(still.page, `${name}-full.png`, true);
  await still.context.close();
}
console.log(JSON.stringify(report, null, 2));

await browser.close();
server.close();
