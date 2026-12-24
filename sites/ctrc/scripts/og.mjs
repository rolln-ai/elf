#!/usr/bin/env node
// Generate custom 1200x630 Open Graph share image at public/og.jpg in High Five style.
import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
import sharp from 'sharp';

const require = createRequire(path.resolve('../../package.json'));
const { chromium } = require('playwright');

const display = (await fs.readFile('public/fonts/archivo-black.woff2')).toString('base64');
const textFont = (await fs.readFile('public/fonts/atkinson-next.woff2')).toString('base64');
const photo = (await fs.readFile('public/photos/dakota-riding-2.webp')).toString('base64');
const logo = (await fs.readFile('public/images/logo.png')).toString('base64');

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Display; src: url(data:font/woff2;base64,${display}) format('woff2'); }
@font-face { font-family: Body; font-weight: 400 700; src: url(data:font/woff2;base64,${textFont}) format('woff2'); }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; background: #105378; color: #fff; font-family: Body, sans-serif; display: grid; grid-template-columns: 1.05fr 0.95fr; overflow: hidden; }
.left { padding: 48px 42px 44px 56px; display: flex; flex-direction: column; justify-content: space-between; }
.logo { width: 200px; filter: grayscale(1) invert(1) brightness(1.42); mix-blend-mode: screen; }
h1 { font: 400 50px/1.03 Display, sans-serif; letter-spacing: -0.03em; margin-top: 22px; }
p { font: 500 22px/1.35 Body, sans-serif; color: #e3f2fa; margin-top: 16px; }
.loc { font: 700 18px/1.2 Body, sans-serif; color: #a0ce4e; }
.right { position: relative; padding: 36px 40px 36px 0; display: flex; align-items: center; }
.frame { width: 100%; height: 100%; border-radius: 0 84px 0 84px; overflow: hidden; position: relative; }
.frame img { width: 100%; height: 100%; object-fit: cover; object-position: 36% top; }
.fan { position: absolute; width: 175px; left: -12px; top: 18px; fill: #a0ce4e; }
</style></head><body>
<div class="left">
  <img class="logo" src="data:image/png;base64,${logo}">
  <div>
    <h1>Change the lives of people with disabilities</h1>
    <p>Therapeutic riding, equine-assisted therapy, and a retired horse sanctuary in Longmont, Colorado.</p>
  </div>
  <div class="loc">11968 Mineral Road, Longmont, CO · (303) 652-9131</div>
</div>
<div class="right">
  <div class="frame"><img src="data:image/webp;base64,${photo}"></div>
  <svg class="fan" viewBox="0 0 320 175">
    <path d="M83 146C64 145 26 138 11 130C-4 122 2 100 19 103C36 106 74 122 88 131Q99 147 83 146Z"/>
    <path d="M101 100C88 91 51 57 46 45C37 26 60 15 70 28C79 39 107 79 113 91Q115 107 101 100Z"/>
    <path d="M150 78C145 61 136 29 138 13C140 -5 168 -4 168 13C168 26 167 62 164 78Q157 91 150 78Z"/>
    <path d="M205 90C212 73 230 38 240 28C255 13 274 33 261 49C250 62 229 86 217 98Q201 105 205 90Z"/>
    <path d="M241 138C257 131 289 117 304 116C321 115 326 139 306 143C289 147 255 151 242 151Q229 146 241 138Z"/>
  </svg>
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
