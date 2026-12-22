import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.ttf': 'font/ttf',
  '.json': 'application/json',
};

const server = createServer(async (req, res) => {
  try {
    let rel = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (rel === '/') rel = '/index.html';
    const file = path.join(root, rel);
    if (!file.startsWith(root)) throw new Error('outside root');
    const data = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end('not found');
  }
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${server.address().port}/`;

async function shoot(browser, name, contextOptions, fullPage) {
  const context = await browser.newContext(contextOptions);
  const page = await context.newPage();
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  if (fullPage) {
    await page.evaluate(async () => {
      for (let y = 0; y <= document.documentElement.scrollHeight; y += 600) {
        scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 90));
      }
      scrollTo(0, 0);
    });
    await page.waitForTimeout(500);
  }
  await page.screenshot({ path: path.join(here, name), fullPage });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
  console.log(name, 'no horizontal scroll:', overflow);
  await context.close();
}

const browser = await chromium.launch();
try {
  await shoot(browser, 'desktop-first.png', { viewport: { width: 1440, height: 900 } }, false);
  await shoot(browser, 'desktop-full.png', { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }, true);
  await shoot(browser, 'mobile-first.png', { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, false);
  await shoot(browser, 'mobile-full.png', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' }, true);
} finally {
  await browser.close();
  server.close();
}
console.log('done');
