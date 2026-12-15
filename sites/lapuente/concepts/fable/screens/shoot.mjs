// Screenshots for the "State Ave." concept (fable).
// Run from the repo root: node sites/lapuente/concepts/fable/screens/shoot.mjs
import { chromium } from 'playwright';
import sharp from 'sharp';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.json': 'application/json' };

// Serve the concept folder from a sub-path, to prove relative URLs work.
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]).replace(/^\/preview\/fable/, '');
  if (p === '' || p.endsWith('/')) p += 'index.html';
  const file = path.join(root, p);
  if (!file.startsWith(root) || !fs.existsSync(file)) { res.writeHead(404); res.end('not found'); return; }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}/preview/fable/`;

const browser = await chromium.launch();

async function shoot(name, { width, height, scale = 1, full = false }) {
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: scale,
    reducedMotion: full ? 'reduce' : 'no-preference',
  });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  if (full) {
    // Scroll top to bottom so lazy images load, then return to the top.
    await page.evaluate(async () => {
      const step = Math.round(innerHeight * 0.8);
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
        scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      scrollTo(0, 0);
    });
    await page.waitForLoadState('networkidle');
    // The phone dock is fixed to the window. In a full-page shot it would land
    // mid-page, so park it at the end of the page for these two frames.
    await page.addStyleTag({ content: '.dock{position:static!important} body{padding-bottom:0!important}' });
    await page.waitForTimeout(300);
  }
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (overflow > 0) console.warn(`${name}: horizontal overflow of ${overflow}px`);
  const file = path.join(here, `${name}.png`);
  if (full) {
    // Full pages are long: save them as 256-color PNGs to keep the folder small.
    const shot = await page.screenshot({ fullPage: true });
    await sharp(shot).png({ palette: true, colours: 256, quality: 100, effort: 10 }).toFile(file);
  } else {
    await page.screenshot({ path: file });
  }
  console.log(name, 'done');
  await ctx.close();
}

await shoot('desktop-first', { width: 1440, height: 900 });
await shoot('desktop-full', { width: 1440, height: 900, full: true });
await shoot('mobile-first', { width: 390, height: 844, scale: 2 });
await shoot('mobile-full', { width: 390, height: 844, scale: 1, full: true });

await browser.close();
server.close();
