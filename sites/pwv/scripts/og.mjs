#!/usr/bin/env node
// The 1200x630 share image at public/og.jpg: the headline, the saw, and the patrol photo from the home page.
import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
import sharp from 'sharp';

const require = createRequire(path.resolve('../../package.json'));
const { chromium } = require('playwright');
const b64 = async (f) => (await fs.readFile(f)).toString('base64');
const [display, text, photo] = await Promise.all(['public/fonts/big-shoulders-display-900.woff2', 'public/fonts/source-sans-3.woff2', 'public/photos/patrol-rock-wall-canyon-1600.webp'].map(b64));
const saw = (await fs.readFile('src/components/Saw.astro', 'utf8')).split('---')[2].replace('</defs>', '</defs>');

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Display; src: url(data:font/woff2;base64,${display}) format('woff2'); }
@font-face { font-family: Text; font-weight: 200 900; src: url(data:font/woff2;base64,${text}) format('woff2'); }
* { box-sizing: border-box; margin: 0; }
body { --ground: #D4BC4E; width: 1200px; height: 630px; overflow: hidden; background: var(--ground); color: #174314; padding: 0 50px; }
h1 { font: 900 118px/1 Display, sans-serif; text-transform: uppercase; letter-spacing: -.022em; text-align: center; white-space: nowrap; padding-top: 22px; }
.crosscut { display: block; width: 1100px; height: 60px; margin: 6px 0 14px; color: #174314; }
img { display: block; width: 1100px; height: 326px; object-fit: cover; object-position: 50% 50%; }
p { font: 750 30px/1.2 Text, sans-serif; letter-spacing: -.02em; margin-top: 16px; }
.definitions { position: absolute; }
</style></head><body>${saw}<h1>Hike and ride with a purpose</h1><svg class="crosscut"><use href="#saw"/></svg>
<img src="data:image/webp;base64,${photo}"><p>Poudre Wilderness Volunteers, Fort Collins, Colorado</p></body></html>`;

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await sharp(await page.screenshot({ type: 'png' })).jpeg({ quality: 86, mozjpeg: true }).toFile('public/og.jpg');
  console.log('og: wrote public/og.jpg (1200x630)');
} finally {
  await browser.close();
}
