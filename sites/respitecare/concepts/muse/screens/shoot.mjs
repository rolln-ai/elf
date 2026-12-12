// Screenshot script. Run from the repo root:
//   node sites/respitecare/concepts/muse/screens/shoot.mjs
// Uses Playwright from the root node_modules and a tiny built-in static server.
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png' };
const server = createServer(async (req, res) => {
  const rel = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\/+/, '') || 'index.html';
  try {
    const body = await readFile(path.join(root, rel));
    res.writeHead(200, { 'Content-Type': types[path.extname(rel)] || 'application/octet-stream' });
    res.end(body);
  } catch { res.writeHead(404); res.end('not found'); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}/index.html`;

const browser = await chromium.launch();
async function shoot({ name, width, height, dsf, full }) {
  const ctx = await browser.newContext({
    viewport: { width, height }, deviceScaleFactor: dsf,
    reducedMotion: full ? 'reduce' : 'no-preference',
    isMobile: width < 500, hasTouch: width < 500,
  });
  const page = await ctx.newPage();
  await page.goto(base, { waitUntil: 'networkidle' });
  const ok = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
  console.log(name, 'no-horizontal-scroll:', ok);
  if (full) {
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0); await new Promise((r) => setTimeout(r, 300));
    });
  }
  await page.screenshot({ path: path.join(root, 'screens', name), fullPage: !!full });
  await ctx.close();
}
await shoot({ name: 'desktop-first.png', width: 1440, height: 900, dsf: 1 });
await shoot({ name: 'desktop-full.png', width: 1440, height: 900, dsf: 1, full: true });
await shoot({ name: 'mobile-first.png', width: 390, height: 844, dsf: 2 });
await shoot({ name: 'mobile-full.png', width: 390, height: 844, dsf: 1, full: true });

// Edge checks at 1024 and 768.
for (const w of [1024, 768]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(base, { waitUntil: 'networkidle' });
  console.log(w, 'no-horizontal-scroll:', await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
  await page.screenshot({ path: path.join(root, 'screens', `check-${w}.png`) });
  await ctx.close();
}
await browser.close();
server.close();
