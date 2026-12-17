// Run from the repo root: node sites/elsistema/concepts/fable/screens/shoot.mjs
import { chromium } from 'playwright';
import sharp from 'sharp';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const out = path.dirname(fileURLToPath(import.meta.url)), root = path.dirname(out);
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => {
  const p = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname.replace(/^\/a\/b\//, '/')).replace(/\/$/, '/index.html'));
  if (!p.startsWith(root) || !fs.existsSync(p)) { r.writeHead(404).end(); return; }
  r.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r);
}).listen(0);
const url = `http://localhost:${server.address().port}/a/b/`; // a sub-path, to prove the URLs are relative
const b = await chromium.launch();
const shot = async (name, width, height, dpr, full) => {
  const c = await b.newContext({ viewport: { width, height }, deviceScaleFactor: dpr, isMobile: width < 500, hasTouch: width < 500, reducedMotion: full ? 'reduce' : 'no-preference' });
  const p = await c.newPage(); await p.goto(url, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  if (full) {
    const h = await p.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < h; y += 500) { await p.evaluate((v) => scrollTo(0, v), y); await p.waitForTimeout(60); }
    await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(250);
  }
  await sharp(await p.screenshot({ fullPage: !!full })).png({ palette: true, quality: 92, effort: 8 }).toFile(path.join(out, name));
  console.log(name, await p.evaluate(() => `${document.documentElement.scrollWidth} <= ${innerWidth}`)); await c.close();
};
await shot('desktop-first.png', 1440, 900, 1); await shot('desktop-full.png', 1440, 900, 1, true);
await shot('mobile-first.png', 390, 844, 2); await shot('mobile-full.png', 390, 844, 1, true);
await b.close(); server.close();
