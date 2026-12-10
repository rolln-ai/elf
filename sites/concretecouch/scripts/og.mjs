// Renders public/og.jpg (1200x630): the home page in one frame. Concrete
// Couch's headline set as letter tiles in their own face, on the charcoal
// ground, beside the lead photo with the pink patch set into its corner.
// Run after a build, with the local server up:
//   node scripts/serve.mjs & node scripts/og.mjs http://localhost:41100
import { createRequire } from 'node:module';
import sharp from 'sharp';
import fs from 'node:fs';
const require = createRequire(new URL('../../../package.json', import.meta.url));
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://localhost:41100';
// The frame runs from just above the young woman's hair to below the children's
// hands, at the photo's full width, so every face in it is whole.
const photo = 'data:image/jpeg;base64,' + (await sharp('docs/photos/kids-tile-mosaic-under-tent-coyote.jpg').extract({ left: 0, top: 184, width: 2200, height: 862 }).resize(1072, 420).jpeg({ quality: 88 }).toBuffer()).toString('base64');
const couch = 'data:image/svg+xml;base64,' + Buffer.from(fs.readFileSync('docs/photos/brand/flying-couch.svg', 'utf8').replace('<g>', '<g fill="#FFF9F2">')).toString('base64');
let seed = 1100;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const tiles = (words) => words.map(([w, c]) => `<span class="w" style="color:${c}">${[...w].map((ch) => `<i style="rotate:${(rnd() * 5 - 2.5).toFixed(2)}deg;translate:0 ${(rnd() * 0.07 - 0.035).toFixed(3)}em">${ch}</i>`).join('')}</span>`).join(' ');
const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:C;src:url(${base}/fonts/concrete-couch.woff2)}
@font-face{font-family:B;src:url(${base}/fonts/bricolage-grotesque-latin.woff2);font-weight:300 800}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#403E3D;color:#FFF9F2;position:relative;overflow:hidden;font-family:B}
.mark{position:absolute;right:64px;top:28px;width:62px;height:46px}
.name{position:absolute;right:140px;top:42px;font:400 26px/1 C;letter-spacing:.012em}
h1{position:absolute;left:64px;top:30px;font:400 72px/1 C;letter-spacing:.012em;white-space:nowrap}
h1 span.l2{display:block;font-size:52px;margin-top:.1em}
.w,.w i{display:inline-block;font-style:normal}
.photo{position:absolute;left:64px;top:180px;width:1072px;height:420px;display:block}
.patch{position:absolute;right:64px;top:156px;width:330px;background:#FF89C2;color:#111010;padding:20px 22px;font:500 21px/1.25 B;box-shadow:0 0 0 14px #403E3D}
.since{position:absolute;left:64px;bottom:30px;background:#BADA55;color:#111010;padding:12px 20px;font:700 19px/1.2 B;box-shadow:0 0 0 14px #403E3D}
</style><img class="mark" src="${couch}"><div class="name">concrete couch</div>
<h1>${tiles([['we', '#FFF9F2'], ['build', '#FFF9F2'], ['community', '#FF89C2']])}<span class="l2">${tiles([['through', '#FFF9F2'], ['creative', '#BADA55'], ['projects.', '#FFF1CC']])}</span></h1>
<img class="photo" src="${photo}">
<div class="patch">Public art, programs, and a community park in Colorado Springs.</div>
<div class="since">Serving the Pikes Peak Region since 2003</div>`;
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto(base + '/robots.txt');
await p.setContent(html, { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
const png = await p.screenshot({ type: 'png' });
await b.close();
await sharp(png).jpeg({ quality: 84, mozjpeg: true }).toFile(process.argv[3] || 'public/og.jpg');
console.log('og.jpg written');
