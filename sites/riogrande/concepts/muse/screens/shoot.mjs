// Screenshots for the muse concept. Serves the concept folder on a
// local port, shoots in Chromium, and writes PNGs next to this file.
// Run from the repo root: timeout 180 node sites/riogrande/concepts/muse/screens/shoot.mjs
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const PORT = 4319;

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
};

const server = createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p === '/') p = '/index.html';
    const file = path.join(root, p);
    if (!file.startsWith(root)) throw new Error('outside root');
    const data = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end('not found');
  }
});
await new Promise((r) => server.listen(PORT, r));
const base = `http://127.0.0.1:${PORT}/`;

const browser = await chromium.launch({ channel: 'chrome' });

async function shoot({ name, width, height, dsf = 1, full = false, reduced = false, scrollTo = null }) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: dsf,
    reducedMotion: reduced ? 'reduce' : 'no-preference',
  });
  const page = await context.newPage();
  await page.goto(base, { waitUntil: 'load' });
  await page.waitForTimeout(600);
  if (full) {
    // Walk the page so lazy photos load before the full-page shot.
    await page.evaluate(async () => {
      for (let y = 0; y <= document.body.scrollHeight; y += 500) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(800);
  }
  if (scrollTo) {
    await page.evaluate((y) => window.scrollTo(0, y), scrollTo);
    await page.waitForTimeout(450);
  }
  await page.screenshot({ path: path.join(here, name), fullPage: full });
  console.log('shot', name);
  await context.close();
}

// Find scroll positions that put the first roster row's photo at three
// points through its entry, for the motion frames.
async function motionOffsets() {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  await page.goto(base, { waitUntil: 'load' });
  await page.waitForTimeout(500);
  const offsets = await page.evaluate(() => {
    const photo = document.querySelector('.row-photo');
    const top = photo.getBoundingClientRect().top + window.scrollY;
    const vh = window.innerHeight;
    const h = photo.offsetHeight;
    // entry progress 15%, 50%, 90% of the way into the viewport
    return [0.15, 0.5, 0.9].map((p) => Math.max(0, Math.round(top - vh + (vh + h) * p * 0.55)));
  });
  await context.close();
  return offsets;
}

await shoot({ name: 'desktop-first.png', width: 1440, height: 900 });
await shoot({ name: 'desktop-full.png', width: 1440, height: 900, full: true, reduced: true });
await shoot({ name: 'mobile-first.png', width: 390, height: 844, dsf: 2 });
await shoot({ name: 'mobile-full.png', width: 390, height: 844, full: true, reduced: true });
await shoot({ name: 'tablet-first.png', width: 750, height: 900 });

const offsets = await motionOffsets();
console.log('motion offsets', offsets);
for (let i = 0; i < 3; i++) {
  await shoot({ name: `motion-${i + 1}.png`, width: 1440, height: 900, scrollTo: offsets[i] });
}

await browser.close();
server.close();
console.log('done');
