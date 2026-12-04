// Builds the share image, public/og.jpg (1200 by 630), in the site's own
// fonts and colours: navy ground, PCCC's headline, the hours as a line of
// text, and the hero photo with its two brackets and nothing on it.
//   node scripts/og.mjs
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';
import sharp from 'sharp';
const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const root = resolve(import.meta.dirname, '..');
const site = JSON.parse(readFileSync(resolve(root, 'src/content/settings/site.json'), 'utf8'));
const uri = (file, type) => `data:${type};base64,${readFileSync(resolve(root, file)).toString('base64')}`;
const html = `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: "Besley"; src: url(${uri('public/fonts/besley.woff2', 'font/woff2')}); font-weight: 400 900; }
@font-face { font-family: "Figtree"; src: url(${uri('public/fonts/figtree.woff2', 'font/woff2')}); font-weight: 300 900; }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; background: #155475; color: #fff; font: 500 25px/1.3 "Figtree"; display: grid; grid-template-columns: 1fr 380px; column-gap: 72px; padding: 56px 78px 56px 64px; align-items: center; }
.logo { display: inline-block; background: #fff; border-radius: 8px; padding: 10px 14px; } .logo img { display: block; height: 56px; }
h1 { margin-top: 34px; font: 600 58px/1.05 "Besley"; letter-spacing: -0.02em; }
.hours { margin-top: 30px; padding-top: 20px; border-top: 4px solid #02d3c9; color: #d5e6ec; }
.hours b { font-weight: 700; color: #fff; }
figure { position: relative; } figure img { display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover; object-position: 50% 0; border-radius: 8px; }
figure::before, figure::after { content: ""; position: absolute; width: 72px; height: 72px; border: 4px solid #02d3c9; }
figure::before { left: -14px; top: -14px; border-right: 0; border-bottom: 0; border-top-left-radius: 20px; }
figure::after { right: -14px; bottom: -14px; border-left: 0; border-top: 0; border-bottom-right-radius: 20px; }
</style>
<div><span class="logo"><img src="${uri('public/logo-2x.png', 'image/png')}"></span>
<h1>We do something every day that brings people closer to a better tomorrow.</h1>
<p class="hours">${site.hours.days}, <b>${site.hours.time}</b>. ${site.address}, Pueblo.</p></div>
<figure><img src="${uri('src/assets/photos/family-right.jpg', 'image/jpeg')}"></figure>`;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(html); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(200);
await sharp(await p.screenshot()).jpeg({ quality: 84, mozjpeg: true }).toFile(resolve(root, 'public/og.jpg'));
await b.close();
console.log('public/og.jpg written');
