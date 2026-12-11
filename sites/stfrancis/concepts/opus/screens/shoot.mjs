// Screenshots for the opus concept. Run from the repo root:
//   node sites/stfrancis/concepts/opus/screens/shoot.mjs
import { chromium } from 'playwright';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('sites/stfrancis/concepts/opus');
const out = path.join(root, 'screens');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg' };

// Serve the folder under a sub-path to prove relative URLs work.
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\/sub\/concept/, '');
  let f = path.join(root, u.endsWith('/') ? u + 'index.html' : u);
  if (!f.startsWith(root) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
}).listen(0);
const url = `http://127.0.0.1:${server.address().port}/sub/concept/`;

const browser = await chromium.launch();
async function shot(name, viewport, opts = {}) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: opts.dsf || 1, reducedMotion: opts.reduce ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  if (opts.full) {
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(400);
  }
  const sw = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
  console.log(name, 'scrollWidth', sw[0], 'innerWidth', sw[1], sw[0] <= sw[1] ? 'ok' : 'OVERFLOW');
  await page.screenshot({ path: path.join(out, name + '.png'), fullPage: !!opts.full });
  await ctx.close();
}
await shot('desktop-first', { width: 1440, height: 900 });
await shot('desktop-full', { width: 1440, height: 900 }, { full: true, reduce: true });
await shot('mobile-first', { width: 390, height: 844 }, { dsf: 2 });
await shot('mobile-full', { width: 390, height: 844 }, { full: true, reduce: true });
await browser.close();
server.close();
