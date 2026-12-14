// Renders the share images (1200x630): public/og.jpg for the home page and
// every page without its own (stories included), and one each for GED,
// English, the Spanish page (in the center's own Spanish, with no English
// sentence), Volunteer, Donate, and the Stories list. Each is one of the center's
// own photos with a person in it, beside the logo's three figures and the
// page's name in the display face on paper, over the plum band with both
// phone numbers. No words sit on a face, and nobody is named (docs/photos.md).
// The cards and their descriptions are in src/lib/share.json, which the page
// head reads too. Nothing is fetched: fonts and photos are read from the repo.
//   node scripts/og.mjs            (every card)
//   node scripts/og.mjs es ged     (only the cards named)
import { createRequire } from 'node:module';
import sharp from 'sharp';
import fs from 'node:fs';
const require = createRequire(new URL('../../../package.json', import.meta.url));
const { chromium } = require('playwright');
const every = JSON.parse(fs.readFileSync('src/lib/share.json', 'utf8')).cards;
const only = process.argv.slice(2);
for (const k of only) if (!every[k]) { console.error(`og: no card named "${k}" in src/lib/share.json`); process.exit(2); }
const cards = only.length ? Object.fromEntries(only.map((k) => [k, every[k]])) : every;
const site = JSON.parse(fs.readFileSync('src/content/settings/site.json', 'utf8'));
const b64 = (f) => fs.readFileSync(f).toString('base64');
const mark = 'data:image/svg+xml;base64,' + b64('public/img/mark.svg');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
for (const card of Object.values(cards)) {
  // crop: the part of the photo that holds the people, as [left, top, width, height] in source pixels
  const [left, top, width, height] = card.crop;
  const photo = 'data:image/jpeg;base64,' + (await sharp(`docs/photos/${card.photo}.jpg`).extract({ left, top, width, height }).resize(600, 630).jpeg({ quality: 88 }).toBuffer()).toString('base64');
  const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:F;src:url(data:font/woff2;base64,${b64('public/fonts/fraunces-latin-full-normal.woff2')});font-weight:100 900}
@font-face{font-family:A;src:url(data:font/woff2;base64,${b64('public/fonts/atkinson.woff2')});font-weight:200 800}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#FFF9ED;color:#4A2048;position:relative;overflow:hidden;font-family:A}
.photo{position:absolute;right:0;top:0;width:600px;height:630px;display:block}
.mark{position:absolute;left:60px;top:52px;width:190px;height:auto}
.name{position:absolute;left:60px;top:118px;font:700 24px/1.2 A}
.words{position:absolute;left:60px;top:196px;width:490px}
h1{font:600 ${card.title.length > 14 ? 68 : 96}px/1.02 F;letter-spacing:-.015em;font-variation-settings:"opsz" 144}
.sub{margin-top:20px;font:400 29px/1.3 A;color:#1B0A1A}
.call{position:absolute;left:0;bottom:0;width:600px;height:104px;background:#4A2048;color:#fff;display:flex;align-items:center;gap:44px;padding-left:60px}
.call b{display:block;font:700 19px/1.2 A;color:#A0CE4E}
.call span{display:block;font:600 33px/1.15 F}
</style><img class="photo" src="${photo}"><img class="mark" src="${mark}"><p class="name">${esc(site.name)}</p>
<div class="words"><h1>${esc(card.title)}</h1>${card.sub ? `<p class="sub">${esc(card.sub)}</p>` : ''}</div>
<div class="call"><div><b>${esc(site.durango.name)}</b><span>${esc(site.durango.phone)}</span></div><div><b>${esc(site.cortez.name)}</b><span>${esc(site.cortez.phone)}</span></div></div>`;
  await p.setContent(html, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  const png = await p.screenshot({ type: 'png' });
  await sharp(png).jpeg({ quality: 84, mozjpeg: true }).toFile(`public/${card.file}`);
  console.log(`${card.file} written`);
}
await b.close();
