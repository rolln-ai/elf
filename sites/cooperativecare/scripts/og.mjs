// Builds the share image, public/og.jpg (1200 by 630), in the site's own
// fonts and colours: brick ground, PCCC's headline, the hours as a line of
// text, and the hero photo in its limewash frame with nothing on it.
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
@font-face { font-family: "Instrument Serif"; src: url(${uri('public/fonts/instrument-serif.woff2', 'font/woff2')}); }
@font-face { font-family: "Ysabeau Office"; src: url(${uri('public/fonts/ysabeau-office.woff2', 'font/woff2')}); font-weight: 100 900; }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; background: #872b1c; color: #fdf3e7; font: 450 26px/1.3 "Ysabeau Office"; display: grid; grid-template-columns: 1fr 392px; column-gap: 56px; padding: 56px 64px; align-items: center; }
.logo { display: inline-block; background: #fbf1e4; border-radius: 4px; padding: 10px 14px; } .logo img { display: block; height: 56px; }
h1 { margin-top: 36px; font: 400 76px/0.98 "Instrument Serif"; letter-spacing: -0.015em; }
.hours { margin-top: 32px; padding-top: 20px; border-top: 1px solid rgba(253, 243, 231, 0.3); }
.hours b { font-weight: 700; color: #f2b441; }
figure { border: 8px solid #fbf1e4; border-radius: 4px; overflow: hidden; } figure img { display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover; object-position: 50% 0; }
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
