// Renders the share images (1200x630): public/og.jpg for the home page and
// every page without its own, and one each for Meal delivery, Give,
// Volunteer, the Eat Well Café, The Niche Market, and the blog (which every
// post and the Stories page share). Each is one of Meals on Wheels of Boulder's own photos with a
// person in it, beside the logo and the page's name in the display face on
// white, over the amber noon band with the phone number. No words sit on a
// face, and nobody is named (docs/photos.md). The cards and their descriptions
// are in src/lib/share.json, which the page head reads too.
// Run after a build, with the local server up:
//   node scripts/serve.mjs & node scripts/og.mjs http://localhost:41130
import { createRequire } from 'node:module';
import sharp from 'sharp';
import fs from 'node:fs';
const require = createRequire(new URL('../../../package.json', import.meta.url));
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://localhost:41130';
const home = JSON.parse(fs.readFileSync('src/content/settings/home.json', 'utf8'));
const cards = JSON.parse(fs.readFileSync('src/lib/share.json', 'utf8')).cards;
const site = JSON.parse(fs.readFileSync('src/content/settings/site.json', 'utf8'));
const say = (n) => n.replace(/^(\d{3})-(\d{3})-(\d{4})$/, '($1) $2-$3');
const logo = 'data:image/webp;base64,' + fs.readFileSync('public/img/logo-mowboulder.webp').toString('base64');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto(base + '/robots.txt');
for (const card of Object.values(cards)) {
  // crop: the part of the photo that holds the person, as [left, top, width, height] in source pixels
  const [left, top, width, height] = card.crop;
  const photo = 'data:image/jpeg;base64,' + (await sharp(`docs/photos/${card.photo}.jpg`).extract({ left, top, width, height }).resize(600, 630).jpeg({ quality: 88 }).toBuffer()).toString('base64');
  const title = card.title ?? home.headline;
  const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:B;src:url(${base}/fonts/baloo2-latin.woff2);font-weight:400 800}
@font-face{font-family:A;src:url(${base}/fonts/atkinson-next-latin.woff2);font-weight:200 800}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#fff;color:#262222;position:relative;overflow:hidden;font-family:A}
.photo{position:absolute;right:0;top:0;width:600px;height:630px;display:block}
.logo{position:absolute;left:60px;top:44px;width:230px;height:auto}
.words{position:absolute;left:60px;top:${card.title ? 200 : 180}px;width:490px}
h1{font:800 ${card.title ? 92 : 50}px/1.04 B;letter-spacing:-.01em}
.sub{margin-top:18px;font:400 29px/1.3 A}
.call{position:absolute;left:0;bottom:0;width:600px;height:92px;background:#E1941E;display:flex;align-items:center;padding-left:60px;font:800 38px/1 B}
</style><img class="photo" src="${photo}"><img class="logo" src="${logo}">
<div class="words"><h1>${esc(title)}</h1>${card.sub ? `<p class="sub">${esc(card.sub)}</p>` : ''}</div>
<div class="call">Call ${esc(say(site.phone))}</div>`;
  await p.setContent(html, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const png = await p.screenshot({ type: 'png' });
  await sharp(png).jpeg({ quality: 84, mozjpeg: true }).toFile(`public/${card.file}`);
  console.log(`${card.file} written`);
}
await b.close();
