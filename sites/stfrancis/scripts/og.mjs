// Renders public/og.jpg (1200x630): the home page in one frame. The key in the
// door, St. Francis Center's own headline in the display face on the night
// ground, and the line of light under the door.
// Run after a build, with the local server up:
//   node scripts/serve.mjs & node scripts/og.mjs http://localhost:41110
import { createRequire } from 'node:module';
import sharp from 'sharp';
import fs from 'node:fs';
const require = createRequire(new URL('../../../package.json', import.meta.url));
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://localhost:41110';
const home = JSON.parse(fs.readFileSync('src/content/settings/home.json', 'utf8'));
// The hand, the key, and the green house-shaped fob, from the photo's right side.
const photo = 'data:image/jpeg;base64,' + (await sharp('docs/photos/key-in-door.jpg').extract({ left: 700, top: 120, width: 1060, height: 1113 }).resize(600, 630).jpeg({ quality: 88 }).toBuffer()).toString('base64');
const seal = 'data:image/webp;base64,' + fs.readFileSync('public/img/seal-white.webp').toString('base64');
const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:S;src:url(${base}/fonts/source-serif-4-latin.woff2);font-weight:400 700}
@font-face{font-family:A;src:url(${base}/fonts/atkinson-next-latin.woff2);font-weight:200 800}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#21171a;color:#fbefdf;position:relative;overflow:hidden;font-family:A}
.photo{position:absolute;right:0;top:0;width:600px;height:630px;display:block}
.name{position:absolute;left:64px;top:52px;display:flex;align-items:center;gap:16px;font:600 30px/1 S;letter-spacing:-.02em}
.name img{width:58px;height:58px}
h1{position:absolute;left:64px;top:170px;width:500px;font:550 52px/1.06 S;letter-spacing:-.035em}
.where{position:absolute;left:64px;bottom:56px;font:700 24px/1.3 A;padding-left:18px;border-left:5px solid #e37e4a}
.light{position:absolute;left:0;right:0;bottom:0;height:22px;background:#e37e4a;clip-path:polygon(0 100%,100% 0,100% 100%)}
</style><img class="photo" src="${photo}"><div class="name"><img src="${seal}">St. Francis Center</div>
<h1>${home.mission}</h1>
<div class="where">2323 Curtis Street, Denver<br>Open seven days a week</div><div class="light"></div>`;
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto(base + '/robots.txt');
await p.setContent(html, { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
const png = await p.screenshot({ type: 'png' });
await b.close();
await sharp(png).jpeg({ quality: 84, mozjpeg: true }).toFile(process.argv[3] || 'public/og.jpg');
console.log('og.jpg written');
