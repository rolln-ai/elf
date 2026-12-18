// Screenshots for the "muse" concept. Run from the repo root:
//   node sites/mtcarmel/concepts/muse/screens/shoot.mjs
// Uses Playwright from the root node_modules. Serves the concept folder
// itself on a local port, checks for horizontal scroll at four widths,
// counts visible words, then saves four PNGs next to this script.
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = createServer(async (req, res) => {
  const path = req.url === '/' ? '/index.html' : req.url.split('?')[0];
  try {
    const body = await readFile(join(root, path));
    res.writeHead(200, { 'content-type': types[extname(path)] || 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404); res.end('not found');
  }
});
await new Promise((r) => server.listen(4818, r));
const url = 'http://127.0.0.1:4818/';
const browser = await chromium.launch();

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const h = document.documentElement.scrollHeight;
    for (let y = 0; y < h; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(400);
}

// Checks at four widths.
for (const w of [1440, 1024, 768, 390]) {
  const page = await browser.newPage({ viewport: { width: w, height: 900 } });
  await page.goto(url, { waitUntil: 'networkidle' });
  const sw = await page.evaluate(() => document.documentElement.scrollWidth);
  const iw = await page.evaluate(() => window.innerWidth);
  console.log(`width ${w}: scrollWidth=${sw} innerWidth=${iw} ${sw <= iw ? 'OK' : 'HORIZONTAL SCROLL'}`);
  await page.close();
}

// Visible word count.
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(url, { waitUntil: 'networkidle' });
  const words = await page.evaluate(() => document.body.innerText.trim().split(/\s+/).length);
  console.log(`visible words (desktop): ${words}`);
  await page.close();
  const mp = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await mp.goto(url, { waitUntil: 'networkidle' });
  const mwords = await mp.evaluate(() => document.body.innerText.trim().split(/\s+/).length);
  console.log(`visible words (mobile): ${mwords}`);
  await mp.close();
}

// First screens keep motion; full pages use reduced motion.
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.screenshot({ path: join(root, 'screens/desktop-first.png') });
  await ctx.close();
}
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.screenshot({ path: join(root, 'screens/mobile-first.png') });
  await ctx.close();
}
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await scrollThrough(page);
  await page.screenshot({ path: join(root, 'screens/desktop-full.png'), fullPage: true });
  await ctx.close();
}
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await scrollThrough(page);
  await page.screenshot({ path: join(root, 'screens/mobile-full.png'), fullPage: true });
  await ctx.close();
}

await browser.close();
server.close();
console.log('done');
