// Renders public/og.jpg (1200x630): the aspens bike photo in its red-orange trim,
// the seal, and Full Circle's vision. Run after a build, with the local server up:
//   node scripts/serve.mjs & node ../../scripts/... (Playwright resolves from the repo root)
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs';
const base = process.argv[2] || 'http://localhost:4326';
const photo = 'data:image/jpeg;base64,' + (await sharp('src/assets/photos/youth-bikes-aspens.jpg').resize(720, 560, { fit: 'cover' }).jpeg({ quality: 85 }).toBuffer()).toString('base64');
const seal = 'data:image/webp;base64,' + fs.readFileSync('public/logo-seal.webp').toString('base64');
const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Y;src:url(${base}/fonts/young-serif-latin.woff2)}
@font-face{font-family:A;src:url(${base}/fonts/atkinson-next-latin.woff2);font-weight:200 800}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#D6DCE4;color:#221B2B;position:relative;overflow:hidden}
.frame{position:absolute;right:48px;top:48px;width:560px;height:534px;border:12px solid #C8401C;border-radius:8px;background:#C8401C;overflow:hidden}
.frame img{width:100%;height:100%;object-fit:cover}
.seal{position:absolute;left:56px;top:52px;width:104px;height:auto;background:#FBF7EF;border-radius:50%;padding:6px}
.k{position:absolute;left:178px;top:80px;font:700 22px A;color:#5C2774;width:380px;line-height:1.25}
h1{position:absolute;left:56px;top:196px;width:540px;font:400 50px/1.1 Y}
p{position:absolute;left:56px;bottom:56px;font:700 22px A;color:#4A4453}
</style><img class="seal" src="${seal}"><div class="k">Full Circle of Lake County<br>Leadville, Colorado</div>
<h1>We envision an inclusive community where youth and families thrive.</h1><p>(719) 486-2400 · English y Español</p>
<div class="frame"><img src="${photo}"></div>`;
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto(base + '/robots.txt');
await p.setContent(html, { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
const png = await p.screenshot({ type: 'png' });
await b.close();
await sharp(png).jpeg({ quality: 84, mozjpeg: true }).toFile(process.argv[3] || 'public/og.jpg');
console.log('og.jpg written');
