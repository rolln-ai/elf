// Screenshots for the "fable" St. Francis Center concept.
// Run from the repo root: node sites/stfrancis/concepts/fable/screens/shoot.mjs
import { chromium } from 'playwright';
import sharp from 'sharp';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.json': 'application/json' };

// Served from a sub-path on purpose, to prove every URL is relative.
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]).replace(/^\/preview\/fable/, '');
  if (p === '' || p.endsWith('/')) p += '/index.html';
  const file = path.join(root, p);
  if (!file.startsWith(root) || !fs.existsSync(file)) { res.writeHead(404); res.end('not found'); return; }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(4611, r));
const url = 'http://localhost:4611/preview/fable/';

const browser = await chromium.launch();
const shots = [
  { name: 'desktop-first', width: 1440, height: 900, dpr: 1, full: false },
  { name: 'desktop-full', width: 1440, height: 900, dpr: 1, full: true },
  { name: 'mobile-first', width: 390, height: 844, dpr: 2, full: false, mobile: true },
  { name: 'mobile-full', width: 390, height: 844, dpr: 1, full: true, mobile: true },
];
for (const s of shots) {
  const context = await browser.newContext({
    viewport: { width: s.width, height: s.height },
    deviceScaleFactor: s.dpr,
    isMobile: !!s.mobile,
    hasTouch: !!s.mobile,
    reducedMotion: s.full ? 'reduce' : 'no-preference',
  });
  const page = await context.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(2400); // the hero door finishes opening
  if (s.full) {
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < height; y += 500) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(120); }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(400);
  }
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log(`${s.name}: scrollWidth - innerWidth = ${overflow}`);
  if (s.full) {
    // Grow the window to the whole page, so the phone dock (sticky at the end of the page) rests under the footer
    // and is not stamped across the middle of the capture.
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    await page.setViewportSize({ width: s.width, height });
    await page.waitForTimeout(400);
    const settled = await page.evaluate(() => document.documentElement.scrollHeight);
    if (settled !== height) { await page.setViewportSize({ width: s.width, height: settled }); await page.waitForTimeout(300); }
  }
  const shot = await page.screenshot({ fullPage: s.full });
  const file = path.join(here, `${s.name}.png`);
  if (s.full) {
    // Whole-page captures are overviews: reduce them to a 256-color PNG so the folder stays small.
    await sharp(shot).png({ palette: true, colours: 256, dither: 1, effort: 10 }).toFile(file);
  } else {
    fs.writeFileSync(file, shot); // first screens are kept exactly as captured
  }
  await context.close();
}
await browser.close();
server.close();
