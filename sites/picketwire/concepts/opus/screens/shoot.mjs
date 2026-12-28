// Run from the repo root: node sites/picketwire/concepts/opus/screens/shoot.mjs [--check]
// --check also writes extra widths and mid-scroll frames to /tmp/pw-opus.
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = createServer(async (req, res) => {
  try {
    const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
    const file = join(root, path === '/' ? 'index.html' : path);
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' }).end(body);
  } catch { res.writeHead(404).end(); }
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const url = `http://127.0.0.1:${server.address().port}/`;
const browser = await chromium.launch({ channel: 'chrome' });

async function open(width, height, { scale = 1, reduce = false } = {}) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale, reducedMotion: reduce ? 'reduce' : 'no-preference' });
  page.on('console', (m) => m.type() === 'error' && console.log('console:', m.text()));
  page.on('response', (r) => r.status() >= 400 && console.log(r.status(), r.url()));
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  return page;
}
async function walk(page) {
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 500) { await page.evaluate((v) => scrollTo(0, v), y); await page.waitForTimeout(60); }
  await page.evaluate(() => Promise.all([...document.images].map((i) => i.decode().catch(() => {}))));
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(150);
}
async function shot(name, w, h, o = {}) {
  const page = await open(w, h, o);
  if (o.full) await walk(page);
  await page.screenshot({ path: o.out ?? join(here, name), fullPage: !!o.full });
  await page.close();
}

const jobs = [
  () => shot('desktop-first.png', 1440, 900),
  () => shot('desktop-full.png', 1440, 900, { full: true, reduce: true }),
  () => shot('mobile-first.png', 390, 844, { scale: 2 }),
  () => shot('mobile-full.png', 390, 844, { full: true, reduce: true }),
];

if (process.argv.includes('--check')) {
  const tmp = '/tmp/pw-opus/';
  for (const [w, h] of [[1280, 720], [1366, 768], [1024, 768], [768, 1024], [750, 900], [1440, 1110], [1920, 1080]]) jobs.push(() => shot('', w, h, { out: `${tmp}first-${w}x${h}.png` }));
  for (const w of [1024, 750]) jobs.push(() => shot('', w, 900, { full: true, reduce: true, out: `${tmp}full-${w}.png` }));
  for (const w of [1920, 1440, 1280, 1100, 1024, 999, 900, 768, 750, 600, 599, 390, 360, 320]) jobs.push(async () => {
    const page = await open(w, 900);
    const r = await page.evaluate(() => {
      const small = [...document.querySelectorAll('a')].filter((a) => !a.matches('.skip, .act')).map((a) => [a.textContent.trim().slice(0, 30), Math.round(a.getBoundingClientRect().height)]).filter((x) => x[1] < 48);
      const split = [...document.querySelectorAll('h1 .line > span, .big, h2, h3, .jobs li, .levels dt, .levels dd')].filter((e) => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline').map((e) => e.textContent);
      const way = [...document.querySelectorAll('.ways li')].at(-1).getBoundingClientRect().bottom;
      return { over: document.documentElement.scrollWidth - innerWidth, small, split, choicesEnd: Math.round(way) };
    });
    console.log(w, JSON.stringify(r));
    await page.close();
  });
  for (const [w, h] of [[1440, 900], [750, 900], [390, 844]]) jobs.push(async () => {
    const page = await open(w, h);
    await walk(page);
    const [top, tall] = await page.evaluate(() => { const r = document.querySelector('.room').parentElement.getBoundingClientRect(); return [r.top + scrollY, r.height]; });
    for (let i = 0; i < 8; i++) {
      await page.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), top + (tall - h * 0.6) * (i / 7));
      await page.waitForTimeout(120);
      await page.screenshot({ path: `${tmp}mid-${w}-${i}.png` });
    }
    await page.close();
  });
  jobs.push(async () => {
    const page = await open(1440, 900);
    console.log('words', await page.evaluate(() => (document.querySelector('header').innerText + ' ' + document.querySelector('main').innerText).trim().split(/\s+/).length));
    await page.close();
  });
}
// Six pages at a time keeps the whole run short without crowding the machine.
await Promise.all(Array.from({ length: 6 }, async () => { while (jobs.length) await jobs.shift()(); }));
await browser.close();
server.close();
