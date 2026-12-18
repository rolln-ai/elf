// Run from the repo root: node sites/mtcarmel/concepts/fable/screens/shoot.mjs
// Serves the concept folder from a sub-path (to prove every URL is relative) and saves the four screenshots.
// Optional: pass extra widths to save check frames, for example `node .../shoot.mjs 1024 768`.
import { chromium } from 'playwright';
import sharp from 'sharp';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const out = path.dirname(fileURLToPath(import.meta.url));
const root = path.dirname(out);
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const rel = decodeURIComponent(new URL(req.url, 'http://x').pathname.replace(/^\/preview\/mtcarmel\//, '/')).replace(/\/$/, '/index.html');
  const file = path.join(root, rel);
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}).listen(0);
const url = `http://localhost:${server.address().port}/preview/mtcarmel/`;

const browser = await chromium.launch();
const shot = async (name, width, height, dpr, full) => {
  const context = await browser.newContext({
    viewport: { width, height }, deviceScaleFactor: dpr, isMobile: width < 500, hasTouch: width < 500,
    reducedMotion: full ? 'reduce' : 'no-preference',
  });
  const page = await context.newPage();
  const failed = [];
  page.on('requestfailed', (r) => failed.push(r.url()));
  page.on('response', (r) => { if (r.status() >= 400) failed.push(`${r.status()} ${r.url()}`); });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  if (full) {
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < h; y += 500) { await page.evaluate((v) => scrollTo(0, v), y); await page.waitForTimeout(80); }
    await page.evaluate(() => scrollTo(0, 0));
  }
  await page.waitForTimeout(2600); // the first screen's lamps finish coming on
  const png = await page.screenshot({ fullPage: !!full });
  await sharp(png).png({ compressionLevel: 9, palette: true, quality: 92, effort: 8 }).toFile(path.join(out, name));
  const fit = await page.evaluate(() => `${document.documentElement.scrollWidth} <= ${innerWidth}: ${document.documentElement.scrollWidth <= innerWidth}`);
  console.log(name, 'scrollWidth', fit, failed.length ? `FAILED: ${failed.join(', ')}` : '');
  await context.close();
};

await shot('desktop-first.png', 1440, 900, 1);
await shot('desktop-full.png', 1440, 900, 1, true);
await shot('mobile-first.png', 390, 844, 2);
await shot('mobile-full.png', 390, 844, 1, true);
for (const w of process.argv.slice(2).map(Number).filter(Boolean)) {
  await shot(`check-${w}-full.png`, w, w >= 1000 ? 768 : 1024, 1, true);
}
await browser.close();
server.close();
