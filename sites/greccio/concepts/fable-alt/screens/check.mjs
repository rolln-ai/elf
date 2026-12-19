// Checks for the fable-alt concept: the two scroll-driven motions, contrast pairs, and tap targets.
// Run from the repo root: node sites/greccio/concepts/fable-alt/screens/check.mjs [extra-shots-dir]
import { chromium } from 'playwright';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('sites/greccio/concepts/fable-alt');
const extra = process.argv[2];
const types = { '.html': 'text/html', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  const file = path.join(root, p);
  if (!file.startsWith(root) || !fs.existsSync(file)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}).listen(0);
const url = `http://localhost:${server.address().port}/`;
const browser = await chromium.launch();

// 1. Contrast of every declared text and UI pair.
const lum = hex => { const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const T = { sky: '#58A8D8', pale: '#AFD3E9', paper: '#FFFFFF', ink: '#0D1637', navy: '#1A2B6D', give: '#E28636' };
const pairs = [
  ['ink text on sky', T.ink, T.sky, 4.5], ['ink text on pale sky', T.ink, T.pale, 4.5], ['ink text on paper', T.ink, T.paper, 4.5],
  ['paper text on navy button', T.paper, T.navy, 4.5], ['ink text on give button', T.ink, T.give, 4.5], ['paper text on ink (button hover, skip link)', T.paper, T.ink, 4.5],
  ['navy button edge on sky (UI)', T.navy, T.sky, 3], ['navy button edge on pale sky (UI)', T.navy, T.pale, 3], ['navy button edge on paper (UI)', T.navy, T.paper, 3],
  ['ink rule and focus ring on sky (UI)', T.ink, T.sky, 3], ['ink border of give button on paper (UI)', T.ink, T.paper, 3],
];
let fail = 0;
for (const [name, a, b, min] of pairs) { const r = ratio(a, b); if (r < min) fail++; console.log(`${r >= min ? 'ok  ' : 'FAIL'} ${r.toFixed(2)}:1  ${name}`); }

// 2. Motion one: Valley View Place turns from summer to snow while it crosses the screen (desktop and phone).
for (const vp of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
  const page = await (await browser.newContext({ viewport: vp })).newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  const top = await page.evaluate(() => document.querySelector('.weather__stack').getBoundingClientRect().top + scrollY);
  const h = await page.evaluate(() => document.querySelector('.weather__stack').offsetHeight);
  const samples = [];
  for (const f of [0.02, 0.36, 0.48, 0.6, 0.98]) { // fraction of the "cover" range
    await page.evaluate(y => scrollTo(0, y), top - vp.height + f * (vp.height + h));
    await page.waitForTimeout(120);
    samples.push(f + ': ' + await page.evaluate(() => getComputedStyle(document.querySelector('.weather__snow')).clipPath));
  }
  console.log(vp.width, 'winter photo clip across cover |', samples.join(' | '));
  if (extra && vp.width === 1440) { await page.evaluate(y => scrollTo(0, y), top - vp.height + 0.48 * (vp.height + h)); await page.waitForTimeout(150); await page.screenshot({ path: path.join(extra, 'weather-mid.png') }); }
  if (vp.width === 390) {
    // 3. Motion two: the dock is out of the way while the hero number is on screen, and in place once it has left.
    const dock = async () => page.evaluate(() => { const d = document.querySelector('.dock'), r = d.getBoundingClientRect(); return { top: Math.round(r.top), visibility: getComputedStyle(d).visibility }; });
    await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(120);
    console.log('dock at top of page', JSON.stringify(await dock()), 'viewport', vp.height);
    await page.evaluate(() => scrollTo(0, document.querySelector('.hero__number').getBoundingClientRect().bottom + scrollY + 40)); await page.waitForTimeout(120);
    console.log('dock after the hero number leaves', JSON.stringify(await dock()));
    if (extra) await page.screenshot({ path: path.join(extra, 'dock-in.png') });
    // 4. Tap targets under 48 px on a phone.
    const small = await page.evaluate(() => [...document.querySelectorAll('a, summary')].filter(a => a.offsetParent && !a.closest('.footer__legal') && !a.closest('.menu ul') && !a.closest('.footer__col--c li:last-child')).map(a => [a.textContent.trim().slice(0, 30), Math.round(a.getBoundingClientRect().height)]).filter(([, hh]) => hh < 48));
    console.log('tap targets under 48 px:', JSON.stringify(small));
  }
  await page.context().close();
}

// 5. With reduced motion the winter photo is simply shown and the dock is simply present.
{
  const page = await (await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' })).newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  console.log('reduced motion:', JSON.stringify(await page.evaluate(() => ({ winterClip: getComputedStyle(document.querySelector('.weather__snow')).clipPath, dockTop: Math.round(document.querySelector('.dock').getBoundingClientRect().top), dockVisibility: getComputedStyle(document.querySelector('.dock')).visibility }))));
  await page.context().close();
}

// 6. Optional extra frames at the in-between widths, to check the shared grid.
if (extra) for (const width of [1024, 768]) {
  const page = await (await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' })).newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 400) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } scrollTo(0, 0); });
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(extra, `w${width}.png`), fullPage: true });
  await page.context().close();
}

await browser.close(); server.close();
if (fail) { console.error(fail + ' contrast pair(s) failed'); process.exit(1); }
