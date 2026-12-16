// Screenshots for the opus concept. Run from the repo root:
//   node sites/rmrp/concepts/opus/screens/shoot.mjs
import { createRequire } from 'module';
import http from 'http';
import fs from 'fs';
import path from 'path';
const require = createRequire(path.resolve('package.json'));
const { chromium } = require('playwright');
const sharp = require('sharp');

const root = path.resolve('sites/rmrp/concepts/opus');
const out = path.join(root, 'screens');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]).replace(/^\/concept/, '');
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(root, p);
  if (!f.startsWith(root) || !fs.existsSync(f)) { res.writeHead(404); return res.end('not found'); }
  res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}/concept/`; // served at a sub-path on purpose

const browser = await chromium.launch();
async function shot(name, viewport, opts = {}) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: opts.dpr || 1, reducedMotion: opts.full ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  if (opts.full) {
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < h; y += 600) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(60); }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
  }
  const check = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth }));
  console.log(name, check, check.sw <= check.iw ? 'no horizontal scroll' : 'HORIZONTAL SCROLL');
  const buf = await page.screenshot({ fullPage: !!opts.full });
  // palette PNG keeps the folder small
  await sharp(buf).png({ palette: true, quality: 90, compressionLevel: 9 }).toFile(path.join(out, name + '.png'));
  await ctx.close();
}
await shot('desktop-first', { width: 1440, height: 900 });
await shot('desktop-full', { width: 1440, height: 900 }, { full: true });
await shot('mobile-first', { width: 390, height: 844 }, { dpr: 2 });
await shot('mobile-full', { width: 390, height: 844 }, { full: true });
await browser.close();
server.close();
