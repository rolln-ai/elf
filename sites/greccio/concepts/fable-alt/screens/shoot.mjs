// Screenshots for the fable-alt concept. Run from the repo root:
//   node sites/greccio/concepts/fable-alt/screens/shoot.mjs
// It serves the concept folder from a throwaway local server, then writes four PNGs
// beside this file and prints the checks (overflow, word count, heading order).
import { chromium } from 'playwright';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('sites/greccio/concepts/fable-alt');
const out = path.join(root, 'screens');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]).replace(/^\/sub\/path/, '');
  if (p.endsWith('/')) p += 'index.html';
  const file = path.join(root, p);
  if (!file.startsWith(root) || !fs.existsSync(file)) { res.writeHead(404); res.end('not found'); return; }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}).listen(0);
const url = `http://localhost:${server.address().port}/sub/path/`;

const browser = await chromium.launch();

async function settle(page) {
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
}
async function scrollThrough(page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 80)); }
    window.scrollTo(0, 0);
    await new Promise(r => setTimeout(r, 250));
  });
}
async function shot(name, { width, height, scale = 1, full = false }) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: scale, reducedMotion: full ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage();
  await settle(page);
  if (full) {
    await scrollThrough(page);
    // A fixed dock lands mid-page in a full-page capture, so pin it to the end of the page for this frame only.
    await page.addStyleTag({ content: 'body{position:relative}.dock{position:absolute}' });
  }
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  await page.screenshot({ path: path.join(out, name), fullPage: full });
  console.log(name, 'overflow px:', overflow);
  await ctx.close();
}

await shot('desktop-first.png', { width: 1440, height: 900 });
await shot('desktop-full.png', { width: 1440, height: 900, full: true });
await shot('mobile-first.png', { width: 390, height: 844, scale: 2 });
await shot('mobile-full.png', { width: 390, height: 844, full: true });

// Checks: overflow at four widths, visible word count, headings, and the fit of the hero number.
for (const width of [1440, 1024, 768, 390]) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 } });
  const page = await ctx.newPage();
  await settle(page);
  const r = await page.evaluate(() => {
    const n = document.querySelector('.hero__number'), w = document.querySelector('.hero__numwrap');
    const range = document.createRange(); range.selectNodeContents(n);
    return {
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      numberTextWidth: Math.round(range.getBoundingClientRect().width), wrapWidth: Math.round(w.getBoundingClientRect().width),
      numberFont: getComputedStyle(n).fontSize,
    };
  });
  console.log(width, JSON.stringify(r));
  if (width === 1440) {
    const words = await page.evaluate(() => {
      const clone = document.body.cloneNode(true);
      clone.querySelectorAll('.footer__legal, .skip, .menu, .dock, .visually-hidden').forEach(el => el.remove());
      const count = el => (el.innerText || el.textContent).trim().split(/\s+/).filter(Boolean).length;
      const footer = clone.querySelector('footer'); const footerWords = count(footer); footer.remove();
      document.body.appendChild(clone); const main = count(clone); clone.remove();
      return { aboveFooter: main, footerWithoutLegal: footerWords };
    });
    const heads = await page.evaluate(() => [...document.querySelectorAll('h1,h2,h3')].map(h => h.tagName + ' ' + h.textContent.trim()));
    console.log('words', JSON.stringify(words));
    console.log(heads.join('\n'));
  }
  await ctx.close();
}

await browser.close();
server.close();
