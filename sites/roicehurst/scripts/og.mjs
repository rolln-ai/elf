// Renders public/og.jpg (1200x630): the home page idea in one frame. Killian
// Odom and Cypher, split at the red seam and joined by the "&" clasp, beside
// the mission line. Run after a build, with the local server up:
//   node scripts/serve.mjs & node scripts/og.mjs http://localhost:47391
import { createRequire } from 'node:module';
import sharp from 'sharp';
import fs from 'node:fs';
const require = createRequire(new URL('../../../package.json', import.meta.url));
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://localhost:47391';
const src = sharp('src/assets/pairs/killian-and-cypher.jpg');
const { width, height } = await src.metadata();
const half = async (left) => 'data:image/jpeg;base64,' + (await sharp('src/assets/pairs/killian-and-cypher.jpg').extract({ left: left ? 0 : Math.floor(width / 2), top: 0, width: Math.floor(width / 2), height }).resize(258, 470, { fit: 'cover', position: left ? 'right' : 'left' }).jpeg({ quality: 88 }).toBuffer()).toString('base64');
const mark = 'data:image/webp;base64,' + fs.readFileSync('public/logo-face.webp').toString('base64');
const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:M;src:url(${base}/fonts/montserrat-latin-var.woff2);font-weight:100 900}
@font-face{font-family:P;src:url(${base}/fonts/playfair-display-black-italic-amp.woff2);font-weight:900;font-style:italic}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#0f3580;color:#fff;position:relative;overflow:hidden;font-family:M}
.mark{position:absolute;left:64px;top:56px;width:76px;height:76px;background:#fff;border-radius:18px;padding:8px}
.k{position:absolute;left:158px;top:66px;font:800 24px/1.2 M}
.k span{display:block;font-weight:600;font-size:19px;color:#cfe6e9;margin-top:4px}
h1{position:absolute;left:64px;top:208px;width:520px;font:900 53px/1.06 M;letter-spacing:-.03em}
h1 i{font:italic 900 56px P;color:#82c0c7;letter-spacing:0}
.pair{position:absolute;right:64px;top:80px;width:532px;height:470px;display:flex;gap:16px}
.pair img{width:258px;height:470px;object-fit:cover;display:block}
.pair img:first-child{border-radius:28px 0 0 28px;transform:translateY(-12px)}
.pair img:last-child{border-radius:0 28px 28px 0;transform:translateY(12px)}
.seam{position:absolute;right:322px;top:60px;width:16px;height:510px;background:#a02f36}
.amp{position:absolute;right:284px;top:269px;width:92px;height:92px;border-radius:50%;background:#a02f36;border:5px solid #fff;display:grid;place-items:center;font:italic 900 60px/1 P;color:#fff}
.amp b{font-weight:900;transform:translateY(-3px)}
</style><img class="mark" src="${mark}"><div class="k">Roice-Hurst Humane Society<span>Grand Junction, Colorado</span></div>
<h1>Promoting bonds between pets <i>and</i> their people.</h1>
<div class="seam"></div><div class="pair"><img src="${await half(true)}"><img src="${await half(false)}"></div><div class="amp"><b>&amp;</b></div>`;
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto(base + '/robots.txt');
await p.setContent(html, { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
const png = await p.screenshot({ type: 'png' });
await b.close();
await sharp(png).jpeg({ quality: 84, mozjpeg: true }).toFile(process.argv[3] || 'public/og.jpg');
console.log('og.jpg written');
