// Screenshots for the opus-alt concept.
// Run from the repo root: node sites/respitecare/concepts/opus-alt/screens/shoot.mjs
// Serves the concept folder at a sub-path on its own port, then captures four PNGs
// and prints the horizontal-overflow check at 1440 and 390.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(dir, 'screens');
const PORT = 47613;
const BASE = `/respitecare/opus-alt/`;
const types = { '.html': 'text/html', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.js': 'text/javascript' };

const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  if (!url.startsWith(BASE)) { res.writeHead(404); return res.end(); }
  let file = path.join(dir, url.slice(BASE.length) || 'index.html');
  if (!file.startsWith(dir)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!fs.existsSync(file)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(PORT, '127.0.0.1', r));
const url = `http://127.0.0.1:${PORT}${BASE}`;

const browser = await chromium.launch();

async function shot(name, { width, height, dsf = 1, full = false }) {
  const ctx = await browser.newContext({
    viewport: { width, height }, deviceScaleFactor: dsf,
    reducedMotion: full ? 'reduce' : 'no-preference',
  });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  if (full) {
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
      window.scrollTo(0, 0);
    });
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(300);
  }
  const overflow = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth }));
  console.log(name, `scrollWidth ${overflow.sw} <= innerWidth ${overflow.iw}:`, overflow.sw <= overflow.iw);
  await page.screenshot({ path: path.join(out, `${name}.png`), fullPage: full });
  await ctx.close();
}

await shot('desktop-first', { width: 1440, height: 900 });
await shot('desktop-full', { width: 1440, height: 900, full: true });
await shot('mobile-first', { width: 390, height: 844, dsf: 2 });
await shot('mobile-full', { width: 390, height: 844, full: true });

await browser.close();
server.close();
