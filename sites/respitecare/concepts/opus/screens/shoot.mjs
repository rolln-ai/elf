// Screenshots for the opus concept. Run from the repo root:
//   node sites/respitecare/concepts/opus/screens/shoot.mjs
// Serves the concept folder at a sub-path on its own port, then captures
// desktop and mobile first screens (with motion) and full pages (reduced motion).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const root = path.resolve('sites/respitecare/concepts/opus');
const out = path.join(root, 'screens');
const PORT = 47912;
const BASE = `/preview/respitecare/opus/`;
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };

const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (!p.startsWith(BASE)) { res.writeHead(404); return res.end(); }
  p = p.slice(BASE.length) || 'index.html';
  const file = path.join(root, p);
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise(r => server.listen(PORT, r));
const url = `http://localhost:${PORT}${BASE}`;

const browser = await chromium.launch();
async function shot({ name, width, height, dpr = 1, full = false }) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: dpr, reducedMotion: full ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  if (full) {
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); }
      window.scrollTo(0, 0);
    });
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(300);
  }
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  await page.screenshot({ path: path.join(out, `${name}.png`), fullPage: full });
  console.log(name, `horizontal overflow: ${overflow}px`);
  await ctx.close();
}
await shot({ name: 'desktop-first', width: 1440, height: 900 });
await shot({ name: 'desktop-full', width: 1440, height: 900, full: true });
await shot({ name: 'mobile-first', width: 390, height: 844, dpr: 2 });
await shot({ name: 'mobile-full', width: 390, height: 844, dpr: 2, full: true });
await browser.close();
server.close();
