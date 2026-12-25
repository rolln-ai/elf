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
  // Contrast of every text node against the solid field behind it, plus basic structure checks.
  const audit = await page.evaluate(() => {
    const lum = ({ r, g, b }) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
    const parse = (s) => { const m = s.match(/[\d.]+/g).map(Number); return { r: m[0], g: m[1], b: m[2], a: m[3] === undefined ? 1 : m[3] }; };
    const hex = ({ r, g, b }) => '#' + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();
    const bgOf = (el) => { for (let e = el; e; e = e.parentElement) { const c = parse(getComputedStyle(e).backgroundColor); if (c.a > 0.99) return c; } return { r: 255, g: 255, b: 255 }; };
    const pairs = new Map();
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (!n.textContent.trim()) continue;
      const el = n.parentElement;
      if (!el.getClientRects().length || el.closest('script, style')) continue;
      const cs = getComputedStyle(el);
      const fg = parse(cs.color), bg = bgOf(el);
      const size = parseFloat(cs.fontSize), weight = parseInt(cs.fontWeight, 10);
      const large = size >= 24 || (size >= 18.66 && weight >= 700);
      const l1 = lum(fg), l2 = lum(bg);
      const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
      const key = `${hex(fg)} on ${hex(bg)}`;
      const prev = pairs.get(key);
      if (!prev || size < prev.size) pairs.set(key, { key, ratio: Math.round(ratio * 100) / 100, size, large, need: large ? 3 : 4.5, sample: n.textContent.trim().slice(0, 32) });
    }
    const levels = [...document.querySelectorAll('h1, h2, h3, h4')].map((h) => Number(h.tagName[1]));
    const skips = levels.filter((l, i) => i && l - levels[i - 1] > 1).length;
    return {
      pairs: [...pairs.values()],
      h1: document.querySelectorAll('h1').length,
      skips,
      noAlt: [...document.images].filter((i) => !i.getAttribute('alt')).length,
      lang: document.documentElement.lang,
      unnamed: [...document.querySelectorAll('a, button')].filter((a) => !(a.textContent.trim() || a.getAttribute('aria-label'))).length,
      absolute: [...document.querySelectorAll('[src], link[href]')].map((e) => e.getAttribute('src') || e.getAttribute('href')).filter((v) => /^(\/|https?:)/.test(v)),
    };
  });
  for (const p of audit.pairs) {
    console.log(`contrast ${p.key}: ${p.ratio}:1 (smallest ${p.size}px, needs ${p.need}:1) "${p.sample}"`);
    if (p.ratio < p.need) fail(`contrast ${p.key} is ${p.ratio}:1`);
  }
  if (audit.h1 !== 1) fail(`${audit.h1} h1 elements`);
  if (audit.skips) fail('heading levels skip');
  if (audit.noAlt) fail(`${audit.noAlt} images without alt text`);
  if (audit.lang !== 'en') fail('lang is not en');
  if (audit.unnamed) fail(`${audit.unnamed} links without a name`);
  if (audit.absolute.length) fail(`asset URLs that are not relative: ${audit.absolute.join(', ')}`);
  const dashes = await page.evaluate(() => (document.body.innerText.match(/[\u2014]| \u2013 /g) || []).length);
  if (dashes) fail(`${dashes} em dashes or spaced en dashes in page text`);
  await ctx.close();
} finally {
  await browser.close();
  server.close();
}
console.log(failed ? 'CHECKS FAILED' : `all checks passed; screenshots in ${out}`);
process.exit(failed ? 1 : 0);
