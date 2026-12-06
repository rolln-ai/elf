// Renders public/og.jpg (1200x630) from the built site's fonts and the first
// press print. Run after a build, with the local server up:
//   node scripts/serve.mjs & node scripts/og.mjs
// Playwright comes from the repo root, so run it from there if this folder has none.
import { chromium } from 'playwright';
import sharp from 'sharp';
const base = process.argv[2] || 'http://localhost:4326';
const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:D;src:url(${base}/fonts/dela-gothic-one-normal-400.woff2)}
@font-face{font-family:M;src:url(${base}/fonts/space-mono-normal-400.woff2)}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#F3EDE0;color:#12303A;position:relative;overflow:hidden;font-family:D}
.slug{position:absolute;left:0;right:0;top:0;height:40px;border-bottom:2px solid #12303A;display:flex;align-items:center;justify-content:space-between;padding:0 48px;font:14px M;letter-spacing:.08em;text-transform:uppercase}
.sw{display:inline-block;width:28px;height:14px;margin-left:6px}
h1{position:absolute;left:48px;top:118px;width:650px;font-size:58px;line-height:1.07;font-weight:400;text-shadow:4px 3px 0 #2FB4EE}
p{position:absolute;left:48px;bottom:54px;font:20px M;letter-spacing:.06em;text-transform:uppercase}
.disc{position:absolute;right:-70px;top:60px;width:330px;height:330px;border-radius:50%;background:#E8541E}
.bar{position:absolute;right:420px;bottom:60px;width:120px;height:150px;background:#F6C445}
.ghost{position:absolute;right:62px;top:92px;width:390px;height:479px;background:#2FB4EE}
img{position:absolute;right:72px;top:82px;width:390px;height:479px;object-fit:cover;border:2px solid #12303A}
</style><div class="slug"><span>Lakewood Arts Council · Est. 1988</span><span>4 inks<i class="sw" style="background:#2FB4EE"></i><i class="sw" style="background:#E8541E"></i><i class="sw" style="background:#F6C445"></i><i class="sw" style="background:#12303A"></i></span></div>
<div class="disc"></div><div class="bar"></div><div class="ghost"></div><img src="${base}/print/easel-full-912.webp">
<h1>A home for Lakewood’s artists, and anyone who wants to make something.</h1><p>6501 West Colfax Avenue, Lakewood, Colorado</p>`;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto(base + '/robots.txt'); // same origin, so the fonts load
await p.setContent(html, { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
const png = await p.screenshot({ type: 'png' });
await b.close();
await sharp(png).jpeg({ quality: 84, mozjpeg: true }).toFile(process.argv[3] || 'public/og.jpg');
console.log('og.jpg written');
