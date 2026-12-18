// Run from the repo root: node sites/mtcarmel/concepts/fable/tools/check.mjs
// Checks the prototype in a real browser: overflow at six widths, word count, headings, alt text,
// tap targets, text contrast (computed, against the nearest solid ground), the scroll-driven lamps,
// the dated notes with the clock moved forward, and no outside requests.
import { chromium } from 'playwright';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  const file = path.join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname.replace(/^\/sub\/path\//, '/')).replace(/\/$/, '/index.html'));
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}).listen(0);
const url = `http://localhost:${server.address().port}/sub/path/`;
const browser = await chromium.launch();
let bad = 0;
const say = (ok, msg) => { if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${msg}`); };

// 1. Overflow, clipped words, and outside requests at six widths
for (const width of [1440, 1280, 1024, 768, 390, 320]) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  const outside = [];
  page.on('request', (r) => { if (!r.url().startsWith(url)) outside.push(r.url()); });
  const failed = [];
  page.on('response', (r) => { if (r.status() >= 400) failed.push(r.url()); });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const r = await page.evaluate(() => {
    const over = [...document.querySelectorAll('body *')].filter((el) => {
      const b = el.getBoundingClientRect();
      return b.width > 0 && (b.right > innerWidth + 1 || b.left < -1) && !el.closest('.photo, .hero-photo, .string-lights');
    }).map((el) => el.tagName + '.' + el.className).slice(0, 5);
    const small = [...document.querySelectorAll('p, li, a, h3, address, figcaption')].filter((el) => el.offsetParent && parseFloat(getComputedStyle(el).fontSize) < 17).map((el) => el.textContent.trim().slice(0, 30));
    return { sw: document.documentElement.scrollWidth, iw: innerWidth, over, small };
  });
  say(r.sw <= r.iw && !r.over.length, `${width}: scrollWidth ${r.sw} <= ${r.iw}${r.over.length ? ' overflowing: ' + r.over.join(', ') : ''}`);
  say(!r.small.length, `${width}: no text under 17 px${r.small.length ? ': ' + r.small.join(' | ') : ''}`);
  say(!outside.length && !failed.length, `${width}: no outside or failed requests ${[...outside, ...failed].join(', ')}`);
  await ctx.close();
}

// 2. Words, headings, alt text, tap targets, contrast (phone and desktop)
for (const [width, height] of [[390, 844], [1440, 900]]) {
  const ctx = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce', isMobile: width < 500, hasTouch: width < 500 });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const r = await page.evaluate(() => {
    const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
    const parse = (s) => { const m = s.match(/[\d.]+/g).map(Number); return { rgb: m.slice(0, 3), a: m.length > 3 ? m[3] : 1 }; };
    const ground = (el) => { for (let n = el; n; n = n.parentElement) { const c = parse(getComputedStyle(n).backgroundColor); if (c.a === 1) return c.rgb; } return [255, 255, 255]; };
    const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
    const words = document.body.innerText.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
    const heads = [...document.querySelectorAll('h1, h2, h3')].map((h) => h.tagName + ' ' + (h.getAttribute('aria-label') || h.textContent.trim()));
    const noAlt = [...document.images].filter((i) => !i.alt.trim()).length;
    const taps = [...document.querySelectorAll('a, button')].filter((a) => a.offsetParent).map((a) => { const b = a.getBoundingClientRect(); return { t: a.textContent.trim().slice(0, 28), w: Math.round(b.width), h: Math.round(b.height) }; }).filter((t) => t.h < 48 || t.w < 40);
    const lows = [];
    const seen = new Set();
    for (const el of document.querySelectorAll('h1, h2, h3, p, a, li, address, figcaption, span, strong')) {
      if (!el.offsetParent || ![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
      const cs = getComputedStyle(el); const fg = parse(cs.color).rgb; const bg = el.closest('.photo') ? null : ground(el);
      if (!bg) continue;
      const c = ratio(fg, bg); const key = `${fg}|${bg}`;
      const big = parseFloat(cs.fontSize) >= 24 || (parseFloat(cs.fontSize) >= 18.66 && +cs.fontWeight >= 700);
      if (!seen.has(key)) { seen.add(key); lows.push({ fg: fg.join(','), bg: bg.join(','), c: +c.toFixed(2), ok: c >= (big ? 3 : 4.5), eg: el.textContent.trim().slice(0, 24) }); }
    }
    return { words, heads, noAlt, taps, lows, h1: document.querySelectorAll('h1').length };
  });
  console.log(`--- ${width} px`);
  say(r.words <= 460, `visible words: ${r.words}`);
  say(r.h1 === 1, `one h1; headings: ${r.heads.join(' / ')}`);
  say(r.noAlt === 0, `images without alt: ${r.noAlt}`);
  say(!r.taps.length, `tap targets under 48 px tall: ${JSON.stringify(r.taps)}`);
  for (const l of r.lows) say(l.ok, `contrast ${l.c}:1  rgb(${l.fg}) on rgb(${l.bg})  "${l.eg}"`);
  if (width === 390) {
    const first = await page.evaluate(() => ['.hero-title', '.hero .btn-big', '.site-head .btn', '.head-actions .link'].map((s) => { const b = document.querySelector(s).getBoundingClientRect(); return `${s} ${Math.round(b.top)}-${Math.round(b.bottom)}`; }));
    console.log('     first screen (844 tall):', first.join('; '));
  }
  await ctx.close();
}

// 3. Scroll-driven lamps: each one goes from unlit to lit as its heading rises through the view
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  const sample = async (sel) => {
    const top = await page.evaluate((s) => document.querySelector(s).getBoundingClientRect().top + scrollY, sel);
    const alphas = [];
    for (const off of [-920, -780, -640, -500, -300]) { // heading just below the fold, then rising
      await page.evaluate((y) => scrollTo(0, y), Math.max(0, top + off));
      await page.waitForTimeout(120);
      alphas.push(await page.evaluate((s) => { const m = getComputedStyle(document.querySelector(s)).backgroundColor.match(/[\d.]+/g).map(Number); return m.length > 3 ? +m[3].toFixed(2) : 1; }, sel));
    }
    return alphas;
  };
  for (const sel of ['#wellness-programs h2 .lamp i', '#ways-to-support h2 .lamp:last-of-type i', '.string-lights i:nth-of-type(14)']) {
    const a = await sample(sel);
    say(a[0] < 0.5 && a[a.length - 1] === 1 && a.every((v, i) => !i || v >= a[i - 1]), `lamp alpha while scrolling ${sel}: ${a.join(' -> ')}`);
  }
  await ctx.close();
}

// 4. Dated notes hide after their day
for (const [when, expect] of [['2026-12-18T10:00:00', 2], ['2027-01-04T10:00:00', 2], ['2027-01-05T10:00:00', 1], ['2027-01-14T10:00:00', 0]]) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.clock.install({ time: new Date(when) });
  await page.goto(url, { waitUntil: 'networkidle' });
  const n = await page.evaluate(() => [...document.querySelectorAll('[data-until]')].filter((e) => e.offsetParent).length);
  say(n === expect, `${when}: ${n} dated notes showing (expected ${expect})`);
  await ctx.close();
}

await browser.close(); server.close();
console.log(bad ? `\n${bad} check(s) failed` : '\nAll checks passed');
process.exit(bad ? 1 : 0);
