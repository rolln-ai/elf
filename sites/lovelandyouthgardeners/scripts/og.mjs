// Renders public/og.jpg (1200x630): the crew poster type beside a group photo.
// Run after a build, with the local server up:
//   node scripts/serve.mjs & node scripts/og.mjs
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import sharp from 'sharp';
const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://localhost:4326';
const photo = await sharp('src/assets/lyg/2023-05-08-11-53-54-1683568455.jpg').resize(560, 630, { fit: 'cover', position: 'attention' }).jpeg({ quality: 88 }).toBuffer();
const crest = (await sharp('src/assets/brand/lyg-crest.png').resize(84).png().toBuffer()).toString('base64');
const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:U;font-weight:900;src:url(${base}/fonts/unbounded-latin-900-normal.woff2)}
@font-face{font-family:F;font-weight:800;src:url(${base}/fonts/figtree-latin-800-normal.woff2)}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#1DA8C9;color:#0C2B33;position:relative;overflow:hidden;font-family:F}
.copy{position:absolute;left:56px;top:56px;width:600px}
.crest{width:84px;height:84px;display:block;margin-bottom:28px}
h1{font:900 60px/1.08 U;text-transform:uppercase;letter-spacing:-.01em}
h1 span{background:#FFFBF4;padding:0 8px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
p{position:absolute;left:56px;bottom:52px;font:800 24px F}
img.ph{position:absolute;right:0;top:0;width:560px;height:630px;object-fit:cover;border-left:6px solid #0C2B33}
</style><div class="copy"><img class="crest" src="data:image/png;base64,${crest}"><h1>Loveland youth <span>run</span> this farm.</h1></div>
<p>Loveland Youth Gardeners · Good Enough Farm</p>
<img class="ph" src="data:image/jpeg;base64,${photo.toString('base64')}">`;
const b = await chromium.launch();
const pg = await b.newPage({ viewport: { width: 1200, height: 630 } });
await pg.goto(base + '/robots.txt');
await pg.setContent(html, { waitUntil: 'networkidle' });
await pg.evaluate(() => document.fonts.ready);
const png = await pg.screenshot({ type: 'png' });
await b.close();
await sharp(png).jpeg({ quality: 84, mozjpeg: true }).toFile(process.argv[3] || 'public/og.jpg');
console.log('og.jpg written');
