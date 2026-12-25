// Checks for the Day 25 "fable" concept: horizontal overflow, the first screen, tap targets, word count, and mid-scroll frames.
// Run from the repo root: timeout 240 node sites/manna/concepts/fable/tools/check.mjs [out-dir]
// Writes review screenshots to the out-dir (default: a temp folder), never into the concept folder.
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(path.join(process.env.ELF_ROOT || process.cwd(), 'package.json'));
const { chromium } = require('playwright');

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const out = path.resolve(process.argv[2] || path.join(os.tmpdir(), 'manna-fable-check'));
await mkdir(out, { recursive: true });
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2' };

const server = createServer(async (req, res) => {
  try {
    const p = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\/c\//, '') || 'index.html';
    const file = path.join(root, p === '/' ? 'index.html' : p);
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' }).end(body);
  } catch { res.writeHead(404).end(); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}/c/`;

const sizes = [[1440, 900], [1440, 1110], [1280, 720], [1366, 768], [1024, 768], [768, 1024], [390, 844], [320, 640]];
const browser = await chromium.launch();
let failed = false;
const fail = (m) => { failed = true; console.log(`FAIL ${m}`); };
try {
  for (const [w, h] of sizes) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: w < 500, hasTouch: w < 500 });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(out, `first-${w}x${h}.png`) });
    const m = await page.evaluate(() => {
      const box = (s) => { const r = document.querySelector(s).getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right) }; };
      const vis = (s) => { const r = document.querySelector(s).getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth; };
      // No heading breaks inside a word: every word of every display line sits on one line.
      const split = [];
      document.querySelectorAll('h1, h2, .row__price, .statement, .gift__amount').forEach((el) => {
        if (el.scrollWidth > el.clientWidth + 1) split.push(el.textContent.trim().slice(0, 30));
      });
      const small = [];
      document.querySelectorAll('a').forEach((a) => {
        const r = a.getBoundingClientRect();
        if (r.width && (r.height < 47.5)) small.push(`${a.textContent.trim().slice(0, 28)} (${Math.round(r.height)}px)`);
      });
      const fonts = [...new Set([...document.querySelectorAll('p, li, a, span')].map((e) => parseFloat(getComputedStyle(e).fontSize)))].sort((a, b) => a - b);
      return {
        overflow: document.documentElement.scrollWidth - innerWidth,
        h1: box('.hero__title'), h1Size: getComputedStyle(document.querySelector('.hero__title')).fontSize,
        photo: box('.hero__photo'),
        donate: vis('.site-header__actions a:last-child'), volunteer: vis('.site-header__actions a:first-child'),
        takeout: vis('.today__when'), phone: vis('.today__where a'),
        split, small, minFont: fonts[0], height: document.documentElement.scrollHeight,
      };
    });
    const shown = Math.max(0, Math.min(h, m.photo.bottom) - m.photo.top);
    console.log(`${w}x${h}: overflow ${m.overflow}px, h1 ${m.h1Size} (${m.h1.top} to ${m.h1.bottom}), photo top ${m.photo.top}, photo shown ${shown}px of ${m.photo.bottom - m.photo.top}px, page ${m.height}px, smallest text ${m.minFont}px`);
    if (m.overflow > 0) fail(`${w}: horizontal overflow`);
    if (!m.donate || !m.volunteer || !m.takeout || !m.phone) fail(`${w}x${h}: a top action is off the first screen ${JSON.stringify({ donate: m.donate, volunteer: m.volunteer, takeout: m.takeout, phone: m.phone })}`);
    if (m.split.length) fail(`${w}: clipped display text: ${m.split.join(' | ')}`);
    if (m.small.length) fail(`${w}: tap targets under 48px: ${m.small.join(' | ')}`);
    if (w >= 360 && shown < 180) fail(`${w}x${h}: only ${shown}px of the lead photo on the first screen`);

    // Mid-scroll frames: nothing should look broken while a leader is part-drawn.
    if ((w === 1440 && h === 900) || w === 390) {
      const total = m.height;
      let i = 0;
      for (let y = Math.round(h * 0.6); y < total - h; y += Math.round(h * 0.85)) {
        await page.evaluate((yy) => scrollTo(0, yy), y);
        await page.waitForTimeout(150);
        await page.screenshot({ path: path.join(out, `scroll-${w}-${String(i++).padStart(2, '0')}.png`) });
      }
    }
    await ctx.close();
  }

  // Word count of visible homepage text, not counting the footer.
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  const words = await page.evaluate(() => {
    const n = (s) => document.querySelector(s).innerText.trim().split(/\s+/).filter(Boolean).length;
    return { header: n('.site-header'), main: n('main') };
  });
  console.log(`words: header ${words.header} + main ${words.main} = ${words.header + words.main} (footer not counted)`);
  if (words.header + words.main > 450) fail('over 450 words');
  const dashes = await page.evaluate(() => (document.body.innerText.match(/[\u2014]| \u2013 /g) || []).length);
  if (dashes) fail(`${dashes} em dashes or spaced en dashes in page text`);
  await ctx.close();
} finally {
  await browser.close();
  server.close();
}
console.log(failed ? 'CHECKS FAILED' : `all checks passed; screenshots in ${out}`);
process.exit(failed ? 1 : 0);
