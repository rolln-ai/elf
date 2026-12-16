// Run from the repo root: node sites/rmrp/concepts/fable/screens/shoot.mjs
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, dirname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(join(process.cwd(), 'package.json'));
const { chromium } = require('playwright');
const sharp = require('sharp');
const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.woff2': 'font/woff2' };

// Serve from a sub-path on purpose, to prove that every URL in the page is relative.
const base = '/some/sub/path/';
const server = createServer(async (req, res) => {
  const path = new URL(req.url, 'http://x').pathname;
  if (!path.startsWith(base)) { res.writeHead(404).end(); return; }
  const file = normalize(path.slice(base.length)) === '.' ? 'index.html' : path.slice(base.length) || 'index.html';
  try {
    const body = await readFile(join(root, file));
    res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' }).end(body);
  } catch { res.writeHead(404).end(); }
}).listen(0);
await new Promise((r) => server.once('listening', r));
const url = `http://127.0.0.1:${server.address().port}${base}`;

const out = process.env.OUT ?? here;
const extra = (process.env.WIDTHS ?? '').split(',').filter(Boolean).map(Number);
const browser = await chromium.launch();
const sizes = [['desktop', 1440, 900, 1], ['mobile', 390, 844, 2], ...extra.map((w) => [`w${w}`, w, 900, 1])];
let failed = false;
for (const [name, width, height, deviceScaleFactor] of sizes) {
  for (const kind of ['first', 'full']) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor, reducedMotion: kind === 'full' ? 'reduce' : 'no-preference' });
    page.on('response', (r) => { if (r.status() >= 400) { failed = true; console.log('missing', r.url()); } });
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    if (kind === 'full') {
      const tall = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < tall; y += 500) { await page.evaluate((v) => scrollTo(0, v), y); await page.waitForTimeout(60); }
      await page.evaluate(() => scrollTo(0, 0));
      await page.waitForTimeout(300);
      const [sw, iw] = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
      console.log(name, `scrollWidth ${sw}, innerWidth ${iw}`, sw <= iw ? 'ok' : 'OVERFLOW');
      if (sw > iw) failed = true;
    }
    const png = await page.screenshot({ fullPage: kind === 'full' });
    await sharp(png).png({ palette: true, quality: 92, effort: 8 }).toFile(join(out, `${name}-${kind}.png`));
    await page.close();
  }
}
await browser.close();
server.close();
process.exit(failed ? 1 : 0);
