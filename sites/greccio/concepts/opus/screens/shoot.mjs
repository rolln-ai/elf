// Screenshots for the "opus" Greccio concept.
// Run from the repo root: node sites/greccio/concepts/opus/screens/shoot.mjs
// Serves the concept folder from a sub-path on its own port, then shoots
// desktop-first, desktop-full, mobile-first, and mobile-full, and checks
// for horizontal overflow at each width.
import { createRequire } from 'module';
import http from 'http';
import fs from 'fs';
import path from 'path';

const require = createRequire(process.cwd() + '/package.json');
const { chromium } = require('playwright');

const root = path.resolve('sites/greccio/concepts/opus');
const out = path.join(root, 'screens');
const base = '/preview/greccio/opus/';
const port = 47219;
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.json': 'application/json' };

const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  if (!url.startsWith(base)) { res.writeHead(404); return res.end(); }
  let file = path.join(root, url.slice(base.length) || 'index.html');
  if (!file.startsWith(root)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!fs.existsSync(file)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(port, r));
const url = `http://localhost:${port}${base}`;

const browser = await chromium.launch();

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = Math.round(innerHeight * 0.7);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 300));
  });
}

async function shoot(name, { width, height, dpr = 1, full = false }) {
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: dpr,
    reducedMotion: full ? 'reduce' : 'no-preference',
  });
  const page = await ctx.newPage();
  const failed = [];
  page.on('requestfailed', (r) => failed.push(r.url()));
  page.on('response', (r) => { if (r.status() >= 400) failed.push(`${r.status()} ${r.url()}`); });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await scrollThrough(page);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  await page.screenshot({ path: path.join(out, `${name}.png`), fullPage: full });
  console.log(`${name}: ${width}x${height}${full ? ' full' : ''}, overflow ${overflow}px${failed.length ? `, failed: ${failed.join(', ')}` : ''}`);
  await ctx.close();
}

await shoot('desktop-first', { width: 1440, height: 900 });
await shoot('desktop-full', { width: 1440, height: 900, full: true });
await shoot('mobile-first', { width: 390, height: 844, dpr: 2 });
await shoot('mobile-full', { width: 390, height: 844, dpr: 2, full: true });

await browser.close();
server.close();
