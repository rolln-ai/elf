#!/usr/bin/env node
// The 1200x630 share image at public/og.jpg: the headline with its pen underline, over the family photo standing on green.
import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
import sharp from 'sharp';

const require = createRequire(path.resolve('../../package.json'));
const { chromium } = require('playwright');
const b64 = async (f) => (await fs.readFile(f)).toString('base64');
const [display, italic, text, photo, logo] = await Promise.all(['public/fonts/dm-serif-display-400.woff2', 'public/fonts/dm-serif-display-400-italic.woff2', 'public/fonts/red-hat-text-var.woff2', 'public/photos/family-winter-coats-2000.webp', 'public/images/logo.png'].map(b64));

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Display; src: url(data:font/woff2;base64,${display}) format('woff2'); }
@font-face { font-family: Display; font-style: italic; src: url(data:font/woff2;base64,${italic}) format('woff2'); }
@font-face { font-family: Text; font-weight: 400 700; src: url(data:font/woff2;base64,${text}) format('woff2'); }
* { box-sizing: border-box; margin: 0; }
body { position: relative; width: 1200px; height: 630px; overflow: hidden; background: #FAF3E9; color: #00563F; text-align: center; }
.ground { position: absolute; inset: 500px 0 0; background: #00563F; }
h1 { position: absolute; inset: 26px 0 auto; font: 400 92px/0.95 Display, serif; letter-spacing: -0.012em; }
h1 span { display: block; margin-top: 12px; font-size: 40px; letter-spacing: 0; line-height: 1.14; }
em { position: relative; display: inline-block; }
svg { position: absolute; left: -1.5%; top: 0.91em; width: 103%; fill: #E8AB26; }
img.photo { position: absolute; left: 220px; top: 206px; width: 760px; height: 356px; object-fit: cover; object-position: 50% 34%; }
.foot { position: absolute; inset: auto 48px 16px; display: flex; justify-content: space-between; align-items: center; color: #FAF3E9; font: 700 23px/1.3 Text, sans-serif; }
.logo { position: absolute; left: 40px; top: 40px; width: 150px; }
</style></head><body><div class="ground"></div>
<h1>We walk alongside<span><em>individuals and families<svg viewBox="0 0 440 28"><path d="M3 14C22 8 100 5 161 7C217 9 246 16 298 16C361 16 397 3 427 3C436 3 441 7 435 12L431 13C435 9 432 8 425 8C396 9 355 21 298 21C242 21 208 12 159 12C95 12 27 20 7 20C2 20-1 16 3 14Z"/></svg></em> across Pueblo County</span></h1>
<img class="photo" src="data:image/webp;base64,${photo}">
<p class="foot"><span>Posada, 501 Belmont Ave, Pueblo, Colorado</span><span>719-545-8776</span></p>
</body></html>`;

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
