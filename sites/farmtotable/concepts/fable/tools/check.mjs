// Checks for the concept. Run from the repo root: node sites/farmtotable/concepts/fable/tools/check.mjs
// Width overflow at four widths, the scroll motion actually moving, tap targets, headings, alt text,
// word count, the house punctuation rules, and the declared contrast pairs.
import { chromium } from 'playwright';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIR = 'sites/farmtotable/concepts/fable';
const PORT = 48732;
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  const file = path.join(ROOT, p);
  if (!file.startsWith(ROOT) || !fs.existsSync(file)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}).listen(PORT);
const url = `http://localhost:${PORT}/${DIR}/`;
let failed = 0;
const say = (ok, msg) => { if (!ok) failed++; console.log(ok ? 'ok  ' : 'FAIL', msg); };

// Contrast pairs the CSS uses (README lists the same table).
const lum = (hex) => { const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const K = { field: '#006a3a', cream: '#f0e4d8', corn: '#e69805', dirt: '#923a22', white: '#ffffff', ink: '#0d2120', donate: '#ffb84d' };
const pairs = [
  ['body text: Ink on Cream', K.ink, K.cream, 4.5],
  ['headings and links: Green Field on Cream', K.field, K.cream, 4.5],
  ['hero headline: Cream on Green Field', K.cream, K.field, 4.5],
  ['hero and closing text: White Cloud on Green Field', K.white, K.field, 4.5],
  ['Donate button label: Ink on Donate orange', K.ink, K.donate, 4.5],
  ['Donate button on Green Field (UI)', K.donate, K.field, 3],
  ['Donate button outline on Cream: Ink (UI)', K.ink, K.cream, 3],
  ['tractor block text: Ink on Yellow Corn', K.ink, K.corn, 4.5],
  ['tractor block button: White Cloud on Ink', K.white, K.ink, 4.5],
  ['tractor block button on Yellow Corn (UI)', K.ink, K.corn, 3],
  ['other buttons: White Cloud on Green Field', K.white, K.field, 4.5],
  ['other buttons on Cream (UI)', K.field, K.cream, 3],
  ['T.J. block: White Cloud on Red Dirt', K.white, K.dirt, 4.5],
  ['footer: Cream on Ink', K.cream, K.ink, 4.5],
  ['focus ring: Ink on Cream and Yellow Corn (UI)', K.ink, K.corn, 3],
  ['focus ring: White Cloud on Green Field and Red Dirt (UI)', K.white, K.field, 3],
];
for (const [name, a, b, min] of pairs) say(ratio(a, b) >= min, `${ratio(a, b).toFixed(2)}:1  ${name}`);

const browser = await chromium.launch();
for (const width of [1440, 1280, 1024, 768, 390]) {
  const page = await (await browser.newContext({ viewport: { width, height: 844 }, reducedMotion: 'reduce' })).newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  const r = await page.evaluate(() => {
    const out = { sw: document.documentElement.scrollWidth, iw: innerWidth, small: [], tiny: [] };
    for (const a of document.querySelectorAll('a, button')) {
      const b = a.getBoundingClientRect();
      if (b.width && b.height < 47.5 && !a.closest('p:not(.acts), dd')) out.small.push(a.textContent.trim().slice(0, 30) + ' ' + Math.round(b.height));
    }
    for (const el of document.querySelectorAll('p, li, dd, dt, figcaption, a, address, blockquote footer')) {
      const fs = parseFloat(getComputedStyle(el).fontSize);
      const min = el.closest('.top, figcaption, .foot') ? 14 : 18;
      if (el.textContent.trim() && fs < min) out.tiny.push(el.textContent.trim().slice(0, 30) + ' ' + fs);
    }
    return out;
  });
  say(r.sw <= r.iw, `${width}: no horizontal scroll (${r.sw} <= ${r.iw})`);
  say(r.small.length === 0, `${width}: tap targets at least 48 px ${r.small.join(' | ')}`);
  say(r.tiny.length === 0, `${width}: body text at least 18 px ${r.tiny.join(' | ')}`);
  await page.context().close();
}

// Content checks
{
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })).newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  const r = await page.evaluate(() => {
    const clone = document.body.cloneNode(true);
    clone.querySelectorAll('.foot, script, .skip').forEach((n) => n.remove());
    const words = clone.innerText.split(/\s+/).filter(Boolean).length;
    return {
      words,
      h1: document.querySelectorAll('h1').length,
      heads: [...document.querySelectorAll('h1, h2, h3')].map((h) => h.tagName + ' ' + h.textContent.trim()),
      noAlt: [...document.querySelectorAll('img')].filter((i) => !i.hasAttribute('alt')).length,
      text: document.body.innerText + ' ' + [...document.querySelectorAll('img')].map((i) => i.alt).join(' '),
      robots: document.querySelector('meta[name=robots]')?.content,
      abs: [...document.querySelectorAll('[src], link[href]')].map((n) => n.getAttribute('src') || n.getAttribute('href')).filter((u) => /^(\/|https?:)/.test(u)),
    };
  });
  say(r.words <= 450, `visible words outside the footer: ${r.words} (limit about 450)`);
  say(r.h1 === 1, `one h1; headings: ${r.heads.join(' / ')}`);
  say(r.noAlt === 0, 'every image has an alt attribute');
  say(!/—/.test(r.text) && !/ – /.test(r.text), 'no em dashes and no spaced en dashes in page text or alt text');
  say(r.robots === 'noindex, nofollow', 'robots meta is noindex, nofollow');
  say(r.abs.length === 0, `assets use relative URLs ${r.abs.join(' ')}`);
  await page.context().close();
}

// Motion: the frame's clip-path should change while a figure crosses the screen, and settle.
{
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  const r = await page.evaluate(async () => {
    const out = {};
    for (const fig of document.querySelectorAll('.held--pull')) {
      const scene = fig.querySelector('.held__scene');
      const top = fig.getBoundingClientRect().top + scrollY;
      const seen = new Set();
      for (let y = top - innerHeight; y <= top + 400; y += 60) { scrollTo({ top: Math.max(0, y), behavior: 'instant' }); await new Promise((f) => requestAnimationFrame(() => requestAnimationFrame(f))); seen.add(getComputedStyle(scene).clipPath); }
      out[fig.className.match(/held--(\w+)/)[1]] = { states: seen.size, last: [...seen].pop() };
    }
    return out;
  });
  for (const [k, v] of Object.entries(r)) say(v.states > 4, `motion: ${k} frame moves through ${v.states} states, ends at ${v.last}`);
  await page.context().close();
}

await browser.close();
server.close();
console.log(failed ? `${failed} check(s) failed` : 'all checks passed');
process.exit(failed ? 1 : 0);
