#!/usr/bin/env node
// Generate the custom 1200x630 share image at public/og.jpg: the take-out window photo, then Manna's welcome
// on solid orange with one menu line, in Baskervville and Nunito (the site's own type and colors).
import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
import sharp from 'sharp';

const require = createRequire(path.resolve('../../package.json'));
const { chromium } = require('playwright');

const display = (await fs.readFile('public/fonts/baskervville.woff2')).toString('base64');
const textFont = (await fs.readFile('public/fonts/nunito.woff2')).toString('base64');
const photo = (await fs.readFile('public/photos/takeout-window-handoff-1600.webp')).toString('base64');
const logo = (await fs.readFile('public/images/logo.png')).toString('base64');

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Display; font-weight: 400 700; src: url(data:font/woff2;base64,${display}) format('woff2'); }
@font-face { font-family: Body; font-weight: 400 800; src: url(data:font/woff2;base64,${textFont}) format('woff2'); }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; overflow: hidden; display: grid; grid-template-columns: 660px 540px; background: #FA9D1C; }
.photo { height: 630px; background: url(data:image/webp;base64,${photo}) 48% 45% / cover; }
.band { padding: 40px 44px 36px 44px; display: flex; flex-direction: column; justify-content: space-between; color: #5E0A27; }
.logo { width: 190px; background: #FBF6EC; padding: 10px 14px; border-radius: 6px; }
h1 { font: 700 66px/0.98 Display, serif; letter-spacing: -0.02em; }
.row { display: flex; align-items: baseline; gap: 10px; margin-top: 26px; font: 700 32px/1.1 Display, serif; }
.dots { flex: 1; height: 5px; background: radial-gradient(circle closest-side, #970F3F 90%, transparent 100%) 0 0 / 15px 100% round no-repeat; }
.row span { white-space: nowrap; }
.when { margin-top: 8px; font: 800 22px/1.3 Body, sans-serif; color: #1F1A17; }
.where { font: 800 18px/1.3 Body, sans-serif; color: #1F1A17; }
</style></head><body>
<div class="photo"></div>
<div class="band">
  <img class="logo" src="data:image/png;base64,${logo}">
  <div>
    <h1>Anyone who needs food is welcome.</h1>
    <p class="row"><span>Take-out window</span><span class="dots"></span><span>no cost</span></p>
    <p class="when">Monday to Friday, 9am to 1pm</p>
  </div>
  <p class="where">1100 Avenida Del Sol, Durango, CO<br>(970) 385-5095</p>
</div>
</body></html>`;

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const png = await page.screenshot({ type: 'png' });
  await sharp(png).jpeg({ quality: 86, mozjpeg: true }).toFile('public/og.jpg');
  console.log('og: wrote public/og.jpg (1200x630)');
} finally {
  await browser.close();
}
