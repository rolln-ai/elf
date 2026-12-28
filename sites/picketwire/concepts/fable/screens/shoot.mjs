// Screenshots for the Day 28 "fable" concept (Picketwire Players, "Room in the Row").
// Run from the repo root, in the foreground:
//   timeout 240 node sites/picketwire/concepts/fable/screens/shoot.mjs
// It serves this concept folder from a throwaway local server at a sub-path, so the
// relative URLs are tested too, then writes the four PNGs beside this script.
// Add "--review <dir>" to also write check shots (1440x1110, 1280x720, 1366x768, 1024x768,
// 768x1024, 750x900, full pages at 1024 and 750, and the lineup mid-scroll) to <dir>.
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(path.join(process.cwd(), 'package.json'));
const { chromium } = require('playwright');

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const base = '/concepts/fable/';
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.webp': 'image/webp', '.png': 'image/png', '.json': 'application/json',
};

const server = createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (!p.startsWith(base)) { res.writeHead(404).end(); return; }
    p = p.slice(base.length) || 'index.html';
    const file = path.join(root, p);
    if (!file.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' }).end(body);
  } catch { res.writeHead(404).end(); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}${base}`;

const reviewAt = process.argv.indexOf('--review');
const reviewDir = reviewAt > -1 ? path.resolve(process.argv[reviewAt + 1]) : null;

const shots = [
  { name: 'desktop-first', width: 1440, height: 900, dsf: 1 },
  { name: 'desktop-full', width: 1440, height: 900, dsf: 1, full: true },
  { name: 'mobile-first', width: 390, height: 844, dsf: 2, mobile: true },
  { name: 'mobile-full', width: 390, height: 844, dsf: 1, mobile: true, full: true },
];
const review = [
  { name: 'first-1440x1110', width: 1440, height: 1110 },
  { name: 'first-1280x720', width: 1280, height: 720 },
  { name: 'first-1366x768', width: 1366, height: 768 },
  { name: 'first-1024x768', width: 1024, height: 768 },
  { name: 'first-768x1024', width: 768, height: 1024 },
  { name: 'first-750x900', width: 750, height: 900 },
  { name: 'full-1024', width: 1024, height: 768, full: true },
  { name: 'full-750', width: 750, height: 900, full: true },
  // The lineup part-way through its scoot, with motion on.
  { name: 'lineup-mid-1440', width: 1440, height: 900, lineup: 0.5 },
  { name: 'lineup-early-1440', width: 1440, height: 900, lineup: 0.15 },
  { name: 'lineup-done-1440', width: 1440, height: 900, lineup: 1 },
  { name: 'lineup-mid-750', width: 750, height: 900, lineup: 0.5 },
];

const browser = await chromium.launch({ channel: 'chrome' });
let failed = false;
try {
  for (const s of [...shots, ...(reviewDir ? review : [])]) {
    const dir = shots.includes(s) ? here : reviewDir;
    await mkdir(dir, { recursive: true });
    const ctx = await browser.newContext({
      viewport: { width: s.width, height: s.height },
      deviceScaleFactor: s.dsf || 1,
      isMobile: !!s.mobile,
      hasTouch: !!s.mobile,
      reducedMotion: s.full ? 'reduce' : 'no-preference',
    });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    if (s.full) {
      // Scroll top to bottom so lazy images load, then return to the top.
      await page.evaluate(async () => {
        const step = Math.round(innerHeight * 0.7);
        for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
          scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 120));
        }
        scrollTo(0, 0);
        // Portraits hidden at this width never load, so wait only for images that take up room.
        const shown = [...document.images].filter((i) => i.getClientRects().length && !i.complete);
        await Promise.race([
          Promise.all(shown.map((i) => new Promise((r) => { i.onload = i.onerror = r; }))),
          new Promise((r) => setTimeout(r, 4000)),
        ]);
        await new Promise((r) => setTimeout(r, 250));
      });
    }
    if (s.lineup !== undefined) {
      // Place the lineup where its scroll timeline is the given fraction of the way
      // through the animation range (entry 45% to contain 40%).
      await page.evaluate(async (f) => {
        const el = document.querySelector('.lineup');
        const r = el.getBoundingClientRect();
        const top = r.top + scrollY;
        const startTop = innerHeight - 0.45 * r.height;          // entry 45%
        const containStart = innerHeight - r.height;             // contain 0%
        const endTop = containStart - 0.4 * containStart;        // contain 40%
        scrollTo(0, top - (startTop + (endTop - startTop) * f));
        await new Promise((res) => setTimeout(res, 900));
      }, s.lineup);
    }
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (overflow > 0) { failed = true; console.error(`${s.name}: horizontal overflow of ${overflow}px`); }
    await page.screenshot({ path: path.join(dir, `${s.name}.png`), fullPage: !!s.full });
    console.log(`${s.name}: ${s.width}x${s.height}${s.full ? ' full page' : ''}, overflow ${overflow}`);
    await ctx.close();
  }
} finally {
  await browser.close();
  server.close();
}
if (failed) process.exit(1);
