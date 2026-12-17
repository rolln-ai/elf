// Run from the repo root: node sites/elsistema/concepts/muse/screens/shoot.mjs
// Uses Playwright from the root node_modules. Serves the concept folder on a local port.
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const outDir = join(root, 'screens');
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
};

const server = createServer(async (req, res) => {
  try {
    let path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (path === '/') path = '/index.html';
    const file = normalize(join(root, path));
    if (!file.startsWith(root)) { res.writeHead(403); res.end(); return; }
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404); res.end('Not found');
  }
});
await new Promise((r) => server.listen(4617, r));
const base = 'http://localhost:4617/';

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.8);
    for (let y = 0; y <= document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 250));
  });
}

const browser = await chromium.launch();
try {
  // Desktop first screen, motion on, as a visitor first sees it.
  let ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  let page = await ctx.newPage();
  await page.goto(base, { waitUntil: 'networkidle' });
  console.log('desktop overflow ok:', await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
  await page.screenshot({ path: join(outDir, 'desktop-first.png') });
  await ctx.close();

  // Desktop full page, reduced motion so scroll-driven sections render complete.
  ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  page = await ctx.newPage();
  await page.goto(base, { waitUntil: 'networkidle' });
  await scrollThrough(page);
  await page.screenshot({ path: join(outDir, 'desktop-full.png'), fullPage: true });
  await ctx.close();

  // Mobile first screen at 2x pixels.
  ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  page = await ctx.newPage();
  await page.goto(base, { waitUntil: 'networkidle' });
  console.log('mobile overflow ok:', await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
  await page.screenshot({ path: join(outDir, 'mobile-first.png') });
  await ctx.close();

  // Mobile full page, reduced motion.
  ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: 'reduce',
  });
  page = await ctx.newPage();
  await page.goto(base, { waitUntil: 'networkidle' });
  await scrollThrough(page);
  await page.screenshot({ path: join(outDir, 'mobile-full.png'), fullPage: true });
  await ctx.close();
} finally {
  await browser.close();
  server.close();
}
console.log('Screenshots written to', outDir);
