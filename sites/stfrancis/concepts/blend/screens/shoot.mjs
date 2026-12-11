#!/usr/bin/env node
// Serves this concept on a local port and saves the four screenshots, with reduced motion so the doors rest open.
// Run from the repo root: node sites/stfrancis/concepts/blend/screens/shoot.mjs
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { chromium } from 'playwright';

const root = resolve(import.meta.dirname, '..');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^\/+/, '') || 'index.html';
  if (path.startsWith('..')) return res.writeHead(404).end();
  try { res.writeHead(200, { 'Content-Type': types[extname(path)] || 'application/octet-stream' }).end(await readFile(join(root, path))); }
  catch { res.writeHead(404).end(); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}/`;
const browser = await chromium.launch();
for (const [name, viewport, mobile] of [['desktop', { width: 1440, height: 900 }, false], ['mobile', { width: 390, height: 844 }, true]]) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile, reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(async () => {
    await document.fonts.ready;
    for (const img of document.images) { img.loading = 'eager'; await img.decode().catch(() => {}); }
  });
  await page.screenshot({ path: join(root, 'screens', `${name}-first.png`) });
  await page.addStyleTag({ content: '.dock{position:static!important}body{padding-block-end:0!important}' });
  await page.screenshot({ path: join(root, 'screens', `${name}-full.png`), fullPage: true });
  await context.close();
}
await browser.close();
server.close();
console.log('saved screens/desktop-first, desktop-full, mobile-first, mobile-full');
