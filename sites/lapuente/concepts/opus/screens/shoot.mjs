// Screenshots for the opus concept. Run from the repo root:
//   node sites/lapuente/concepts/opus/screens/shoot.mjs
import { chromium } from 'playwright';
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };

const server = http.createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\/concept\//, '/');
  if (p.endsWith('/')) p += 'index.html';
  try {
    const body = await readFile(join(root, p));
    res.writeHead(200, { 'content-type': types[extname(p)] || 'application/octet-stream' });
    res.end(body);
  } catch { res.writeHead(404); res.end('not found'); }
});
await new Promise((r) => server.listen(47815, r));
const url = 'http://127.0.0.1:47815/concept/';

const browser = await chromium.launch();
async function shot(name, opts, full) {
  const ctx = await browser.newContext({ ...opts, reducedMotion: full ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const check = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth }));
  if (check.sw > check.iw) console.warn(`${name}: horizontal scroll ${check.sw} > ${check.iw}`);
  if (full) {
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
      scrollTo(0, 0);
    });
    await page.waitForTimeout(300);
  }
  await page.screenshot({ path: join(here, `${name}.png`), fullPage: full });
  console.log(name, check);
  await ctx.close();
}
await shot('desktop-first', { viewport: { width: 1440, height: 900 } }, false);
await shot('desktop-full', { viewport: { width: 1440, height: 900 } }, true);
await shot('mobile-first', { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, false);
await shot('mobile-full', { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, true);
await browser.close();
server.close();

// Palette-compress the PNGs so the folder stays small.
for (const n of ['desktop-first', 'desktop-full', 'mobile-first', 'mobile-full']) {
  const f = join(here, `${n}.png`);
  await writeFile(f, await sharp(f).png({ palette: true, quality: 90, effort: 8 }).toBuffer());
}
