// Screens for the opus-alt concept. Run from the repo root:
//   node sites/farmtotable/concepts/opus-alt/screens/shoot.mjs
// Serves the concept folder at a sub-path on a local port, then shoots
// desktop-first, desktop-full, mobile-first, and mobile-full.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const PORT = 47391;
const BASE = '/concepts/opus-alt/';
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };

const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  if (!url.startsWith(BASE)) { res.writeHead(404); return res.end(); }
  let file = path.join(root, url.slice(BASE.length) || 'index.html');
  if (!file.startsWith(root)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!fs.existsSync(file)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(PORT, '127.0.0.1', r));
const URL_ = `http://127.0.0.1:${PORT}${BASE}`;

const browser = await chromium.launch();
async function shoot({ name, width, height, scale, full }) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: scale, reducedMotion: full ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage();
  await page.goto(URL_, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (full) {
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
      window.scrollTo(0, 0);
    });
    await page.waitForLoadState('networkidle');
    await page.evaluate(() => Promise.all([...document.images].map((i) => i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; }))));
    await page.waitForTimeout(300);
  }
  await page.screenshot({ path: path.join(here, `${name}.png`), fullPage: full });
  console.log(name, `overflow=${overflow}`);
  await ctx.close();
}
try {
  await shoot({ name: 'desktop-first', width: 1440, height: 900, scale: 1, full: false });
  await shoot({ name: 'desktop-full', width: 1440, height: 900, scale: 1, full: true });
  await shoot({ name: 'mobile-first', width: 390, height: 844, scale: 2, full: false });
  await shoot({ name: 'mobile-full', width: 390, height: 844, scale: 2, full: true });
} finally {
  await browser.close();
  server.close();
}
