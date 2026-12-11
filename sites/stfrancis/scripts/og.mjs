// Renders the share images (1200x630): public/og.jpg for the home page and
// every page without its own, and one each for Get help, Donate, and
// Volunteer. Each is one of St. Francis Center's own photos with a person in
// it, beside the page's name in the display face on the night ground, with the
// line of light under the door. No words sit on a face, and nobody is named
// (docs/photos.md). The cards and their descriptions are in src/lib/share.json,
// which the page head reads too.
// Run after a build, with the local server up:
//   node scripts/serve.mjs & node scripts/og.mjs http://localhost:41110
import { createRequire } from 'node:module';
import sharp from 'sharp';
import fs from 'node:fs';
const require = createRequire(new URL('../../../package.json', import.meta.url));
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://localhost:41110';
const home = JSON.parse(fs.readFileSync('src/content/settings/home.json', 'utf8'));
const cards = JSON.parse(fs.readFileSync('src/lib/share.json', 'utf8')).cards;
const seal = 'data:image/webp;base64,' + fs.readFileSync('public/img/seal-white.webp').toString('base64');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto(base + '/robots.txt');
for (const card of Object.values(cards)) {
  // crop: the part of the photo that holds the person, as [left, top, width, height] in source pixels
  const [left, top, width, height] = card.crop;
  const photo = 'data:image/jpeg;base64,' + (await sharp(`docs/photos/${card.photo}.jpg`).extract({ left, top, width, height }).resize(600, 630).jpeg({ quality: 88 }).toBuffer()).toString('base64');
  const title = card.title ?? home.mission;
  const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:S;src:url(${base}/fonts/source-serif-4-latin.woff2);font-weight:400 700}
@font-face{font-family:A;src:url(${base}/fonts/atkinson-next-latin.woff2);font-weight:200 800}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#21171a;color:#fbefdf;position:relative;overflow:hidden;font-family:A}
.photo{position:absolute;right:0;top:0;width:600px;height:630px;display:block}
.name{position:absolute;left:64px;top:52px;display:flex;align-items:center;gap:16px;font:600 30px/1 S;letter-spacing:-.02em}
.name img{width:58px;height:58px}
.words{position:absolute;left:64px;top:170px;width:480px}
h1{font:550 ${card.title ? 84 : 52}px/1.06 S;letter-spacing:-.035em}
.sub{margin-top:22px;font:400 28px/1.3 A}
.where{position:absolute;left:64px;bottom:56px;font:700 24px/1.3 A;padding-left:18px;border-left:5px solid #e37e4a}
.light{position:absolute;left:0;right:0;bottom:0;height:22px;background:#e37e4a;clip-path:polygon(0 100%,100% 0,100% 100%)}
</style><img class="photo" src="${photo}"><div class="name"><img src="${seal}">St. Francis Center</div>
<div class="words"><h1>${esc(title)}</h1>${card.sub ? `<p class="sub">${esc(card.sub)}</p>` : ''}</div>
<div class="where">2323 Curtis Street, Denver<br>Open seven days a week</div><div class="light"></div>`;
  await p.setContent(html, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const png = await p.screenshot({ type: 'png' });
  await sharp(png).jpeg({ quality: 84, mozjpeg: true }).toFile(`public/${card.file}`);
  console.log(`${card.file} written`);
}
await b.close();
