// Screenshots for the "Lifted" concept. Run from the repo root:
//   node sites/farmtotable/concepts/opus/screens/shoot.mjs
// Serves the concept folder on a local port, then shoots first screens with
// motion on and full pages with reduced motion (scrolled first so lazy images load).
import { chromium } from 'playwright';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml' };

const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\/concept\//, '/');
  if (p.endsWith('/')) p += 'index.html';
  const file = path.join(root, p);
  if (!file.startsWith(root) || !fs.existsSync(file)) { res.writeHead(404); res.end('not found'); return; }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(47391, '127.0.0.1', r));
const url = 'http://127.0.0.1:47391/concept/';

const browser = await chromium.launch();
async function shoot(name, viewport, opts = {}) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: opts.dpr || 1, reducedMotion: opts.full ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  if (opts.full) {
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < h; y += Math.floor(viewport.height * 0.8)) {
      await page.evaluate((yy) => window.scrollTo(0, yy), y);
      await page.waitForTimeout(120);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(300);
  }
  const sw = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
  console.log(name, 'scrollWidth', sw[0], 'innerWidth', sw[1], sw[0] <= sw[1] ? 'ok' : 'OVERFLOW');
  await page.screenshot({ path: path.join(here, name + '.png'), fullPage: !!opts.full });
  await ctx.close();
}

try {
  await shoot('desktop-first', { width: 1440, height: 900 });
  await shoot('desktop-full', { width: 1440, height: 900 }, { full: true });
  await shoot('mobile-first', { width: 390, height: 844 }, { dpr: 2 });
  await shoot('mobile-full', { width: 390, height: 844 }, { full: true });
} finally {
  await browser.close();
  server.close();
}
