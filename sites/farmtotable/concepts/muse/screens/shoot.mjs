// Screenshots for the muse concept. Run from the repo root:
//   node sites/farmtotable/concepts/muse/screens/shoot.mjs
// Serves the concept folder under a sub-path to prove relative URLs work.
import { createServer } from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = fileURLToPath(new URL('..', import.meta.url));
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\/concepts\/muse\/?/, '');
  const file = join(root, normalize(path || 'index.html'));
  if (!file.startsWith(root) || !existsSync(file)) { res.writeHead(404); res.end('not found'); return; }
  res.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' });
  res.end(readFileSync(file));
});
await new Promise((r) => server.listen(8417, r));
const url = 'http://127.0.0.1:8417/concepts/muse/';

const browser = await chromium.launch();
try {
  const shots = [
    { name: 'desktop-first.png', viewport: { width: 1440, height: 900 }, full: false },
    { name: 'desktop-full.png', viewport: { width: 1440, height: 900 }, full: true },
    { name: 'mobile-first.png', viewport: { width: 390, height: 844 }, dsf: 2, full: false },
    { name: 'mobile-full.png', viewport: { width: 390, height: 844 }, dsf: 2, full: true },
  ];
  for (const s of shots) {
    const ctx = await browser.newContext({
      viewport: s.viewport,
      deviceScaleFactor: s.dsf || 1,
      reducedMotion: s.full ? 'reduce' : 'no-preference',
    });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
    if (s.full) {
      await page.evaluate(async () => {
        const step = Math.round(innerHeight * 0.8);
        for (let y = 0; y < document.body.scrollHeight; y += step) {
          scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 180));
        }
        scrollTo(0, 0);
        await new Promise((r) => setTimeout(r, 250));
      });
    }
    await page.screenshot({ path: join(root, 'screens', s.name), fullPage: s.full });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    console.log(s.name, 'horizontal overflow px:', overflow);
    await ctx.close();
  }
} finally {
  await browser.close();
  server.close();
}
console.log('done');
