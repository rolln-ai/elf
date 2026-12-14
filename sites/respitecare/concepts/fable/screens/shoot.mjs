// Screenshots for the "fable" Respite Care concept.
// Run from the repo root: node sites/respitecare/concepts/fable/screens/shoot.mjs
// Add CHECK=<folder> to also write 1024 and 768 wide captures and scroll-position
// frames of the two motions into that folder (used while designing, not committed).
import { chromium } from 'playwright';
import sharp from 'sharp';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.json': 'application/json' };

// Served from a sub-path on purpose, to prove every URL is relative.
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]).replace(/^\/preview\/fable/, '');
  if (p === '' || p.endsWith('/')) p += '/index.html';
  const file = path.join(root, p);
  if (!file.startsWith(root) || !fs.existsSync(file)) { res.writeHead(404); res.end('not found'); return; }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(4712, r));
const url = 'http://localhost:4712/preview/fable/';

const check = process.env.CHECK;
const shots = [
  { name: 'desktop-first', width: 1440, height: 900, dpr: 1, full: false },
  { name: 'desktop-full', width: 1440, height: 900, dpr: 1, full: true },
  { name: 'mobile-first', width: 390, height: 844, dpr: 2, full: false, mobile: true },
  { name: 'mobile-full', width: 390, height: 844, dpr: 1, full: true, mobile: true },
];
if (check) {
  fs.mkdirSync(check, { recursive: true });
  shots.push(
    { name: 'check-1024-full', width: 1024, height: 768, dpr: 1, full: true, dir: check },
    { name: 'check-768-full', width: 768, height: 1024, dpr: 1, full: true, dir: check },
    { name: 'check-1440-motion', width: 1440, height: 900, dpr: 1, full: false, frames: true, dir: check },
    { name: 'check-390-motion', width: 390, height: 844, dpr: 1, full: false, frames: true, mobile: true, dir: check },
  );
}

const browser = await chromium.launch();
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
  await page.waitForTimeout(300);
  const dir = s.dir || here;

  if (s.frames) {
    // Frames through the age groups and the new home, to look at the motion.
    const marks = await page.evaluate(() => {
      const top = (sel) => document.querySelector(sel).getBoundingClientRect().top + scrollY;
      return { ages: top('.ages'), agesH: document.querySelector('.ages').offsetHeight, home: top('.newhome'), vh: innerHeight };
    });
    const stops = [
      ['ages-0', marks.ages - marks.vh * 0.5], ['ages-1', marks.ages], ['ages-2', marks.ages + (marks.agesH - marks.vh) * 0.3],
      ['ages-3', marks.ages + (marks.agesH - marks.vh) * 0.6], ['ages-4', marks.ages + (marks.agesH - marks.vh)],
      ['home-0', marks.home - marks.vh * 0.8], ['home-1', marks.home - marks.vh * 0.45], ['home-2', marks.home - 80],
    ];
    for (const [label, y] of stops) {
      await page.evaluate((v) => window.scrollTo(0, v), Math.max(0, y));
      await page.waitForTimeout(350);
      await sharp(await page.screenshot()).jpeg({ quality: 70 }).toFile(path.join(dir, `${s.name}-${label}.jpg`));
    }
    await context.close();
    continue;
  }

  if (s.full) {
    // Scroll top to bottom so lazy images load, then return to the top.
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < height; y += 500) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(120); }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(400);
  }
  const report = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth - window.innerWidth,
    words: document.body.innerText.trim().split(/\s+/).length,
  }));
  console.log(`${s.name}: scrollWidth - innerWidth = ${report.overflow}, visible words = ${report.words}`);
  const shot = await page.screenshot({ fullPage: s.full });
  const file = path.join(dir, `${s.name}.png`);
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
