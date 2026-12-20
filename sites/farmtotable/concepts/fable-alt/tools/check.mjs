// Checks for the concept. Run from the repo root: node sites/farmtotable/concepts/fable-alt/tools/check.mjs
// Declared contrast pairs, overflow and grid edges at five widths, tap targets, text sizes,
// headings, alt text, word count, house punctuation, and the one scroll motion.
import { chromium } from 'playwright';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIR = 'sites/farmtotable/concepts/fable-alt';
const PORT = 48742;
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.webp': 'image/webp', '.woff2': 'font/woff2' };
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

const lum = (hex) => { const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const K = { dirt: '#923a22', corn: '#e69805', cream: '#f0e4d8', white: '#ffffff', field: '#006a3a', ink: '#0d2120', donate: '#ffb84d' };
const pairs = [
  ['all type on the page: Cream on Red Dirt', K.cream, K.dirt, 4.5],
  ['T.J.\'s line, display size only: Yellow Corn on Red Dirt (large text)', K.corn, K.dirt, 3],
  ['Donate and sign-up label: Ink on Donate orange', K.ink, K.donate, 4.5],
  ['Donate and sign-up button on Red Dirt (UI)', K.donate, K.dirt, 3],
  ['other button label: Red Dirt on Cream', K.dirt, K.cream, 4.5],
  ['other button on Red Dirt (UI)', K.cream, K.dirt, 3],
  ['tractor band type: Ink on Yellow Corn', K.ink, K.corn, 4.5],
  ['tractor band button label: White Cloud on Red Dirt', K.white, K.dirt, 4.5],
  ['tractor band button on Yellow Corn (UI)', K.dirt, K.corn, 3],
  ['footer type: Ink on Cream', K.ink, K.cream, 4.5],
  ['footer links: Green Field on Cream', K.field, K.cream, 4.5],
  ['focus ring on the page: Cream on Red Dirt (UI)', K.cream, K.dirt, 3],
  ['focus ring on the tractor band and footer: Ink on Yellow Corn (UI)', K.ink, K.corn, 3],
];
for (const [name, a, b, min] of pairs) say(ratio(a, b) >= min, `${ratio(a, b).toFixed(2)}:1  ${name}`);

const browser = await chromium.launch();
for (const width of [1440, 1280, 1024, 768, 390]) {
  const page = await (await browser.newContext({ viewport: { width, height: 844 }, reducedMotion: 'reduce' })).newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const r = await page.evaluate(() => {
    const out = { sw: document.documentElement.scrollWidth, iw: innerWidth, small: [], tiny: [], lefts: new Set(), wide: [] };
    for (const a of document.querySelectorAll('a, button')) {
      const b = a.getBoundingClientRect();
      if (b.width && b.height < 47.5 && !a.closest('dd')) out.small.push(a.textContent.trim().slice(0, 30) + ' ' + Math.round(b.height));
    }
    for (const el of document.querySelectorAll('p, li, dd, dt, a, address, blockquote footer')) {
      const fs = parseFloat(getComputedStyle(el).fontSize);
      if (fs < (innerWidth < 960 ? 17.9 : 16.9)) out.tiny.push(el.textContent.trim().slice(0, 30) + ' ' + fs);
    }
    for (const el of document.querySelectorAll('main h1, main h2, main .copy, .foot-who')) out.lefts.add(Math.round(el.getBoundingClientRect().left));
    for (const el of document.querySelectorAll('h1, h2, .said p')) if (el.scrollWidth > el.clientWidth + 1) out.wide.push(el.textContent.trim().slice(0, 30));
    out.lefts = [...out.lefts];
    return out;
  });
  say(r.sw <= r.iw, `${width}: no horizontal scroll (${r.sw} <= ${r.iw})`);
  say(r.small.length === 0, `${width}: tap targets at least 48 px ${r.small.join(' | ')}`);
  say(r.tiny.length === 0, `${width}: no small text ${r.tiny.join(' | ')}`);
  say(r.lefts.length === 1, `${width}: headings and copy share one left edge (${r.lefts.join(', ')})`);
  say(r.wide.length === 0, `${width}: no display line wider than its box ${r.wide.join(' | ')}`);
  await page.close();
}

const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
await page.goto(url, { waitUntil: 'networkidle' });
const info = await page.evaluate(() => {
  const main = document.querySelector('main').innerText + ' ' + document.querySelector('.top').innerText;
  return {
    h1: document.querySelectorAll('h1').length,
    noAlt: [...document.querySelectorAll('img')].filter((i) => !i.hasAttribute('alt')).length,
    emptyAlt: [...document.querySelectorAll('main img')].filter((i) => !i.alt.trim()).length,
    words: main.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length,
    lang: document.documentElement.lang,
    absolute: [...document.querySelectorAll('[src], link[href]')].map((e) => e.getAttribute('src') || e.getAttribute('href')).filter((u) => /^(\/|https?:)/.test(u)),
  };
});
say(info.h1 === 1, 'one h1');
say(info.noAlt === 0 && info.emptyAlt === 0, 'every image has alt text, and every photo in main has a description');
say(info.words <= 450, `visible words outside the footer: ${info.words}`);
say(info.lang === 'en', 'lang="en"');
say(info.absolute.length === 0, 'assets use relative URLs ' + info.absolute.join(' '));

// The wheelie: the tractor photo's rotation should change as its wall scrolls in, then rest at level.
const angle = () => page.evaluate(() => {
  const m = new DOMMatrixReadOnly(getComputedStyle(document.querySelector('.wall--tractor img')).transform);
  return Math.round(Math.atan2(m.b, m.a) * 1800 / Math.PI) / 10;
});
const top = await page.evaluate(() => document.querySelector('.wall--tractor').getBoundingClientRect().top + scrollY);
const seen = [];
for (const y of [top - 880, top - 500, top - 200, top + 100]) { await page.evaluate((v) => scrollTo(0, v), y); await page.waitForTimeout(150); seen.push(await angle()); }
say(seen[0] < -2 && seen[seen.length - 1] === 0 && new Set(seen).size >= 3, `the tractor photo tips and settles: ${seen.join(', ')} degrees`);

for (const f of ['index.html', 'styles.css', 'README.md', 'concept.json']) {
  const t = fs.readFileSync(path.join(ROOT, DIR, f), 'utf8');
  say(!/—/.test(t) && !/\s–\s/.test(t), `${f}: no em dashes or spaced en dashes`);
}
await browser.close();
server.close();
console.log(failed ? `${failed} failed` : 'all checks passed');
process.exit(failed ? 1 : 0);
