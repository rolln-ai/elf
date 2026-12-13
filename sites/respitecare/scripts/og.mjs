// Renders the share images (1200x630), one per card in src/lib/share.json:
// public/og.jpg for the home page and every page without its own, and one
// each for families, care, activities, volunteering, giving, and the new home.
// Each is the site's first screen in miniature: one of Respite Care's own
// photos with real faces, full width, and under it the crimson band with its
// painted edge reaching up into the photo below the faces, and the words in
// light and bold caps. No words sit on a face, and nobody is named.
// The crop comes from the faces in src/lib/faces.json: every face in the photo
// is whole in the crop (nobody loses a head) and ends at least 30px above the
// painted edge's reach. A photo that can't do that stops the script (Haydn's
// rule: paint never covers a face).
// Run after a build, with the local server up:
//   node scripts/serve.mjs & node scripts/og.mjs http://localhost:41130
import { createRequire } from 'node:module';
import sharp from 'sharp';
import fs from 'node:fs';
const require = createRequire(new URL('../../../package.json', import.meta.url));
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://localhost:41130';
const cards = JSON.parse(fs.readFileSync('src/lib/share.json', 'utf8')).cards;
const faces = JSON.parse(fs.readFileSync('src/lib/faces.json', 'utf8')).photos;
// The site's copy of a photo: a retouched one replaces the original.
const file = (name) => (fs.existsSync(`src/assets/retouched/${name}.jpg`) ? `src/assets/retouched/${name}.jpg` : `docs/photos/${name}.jpg`);
const edge = JSON.parse(fs.readFileSync('src/lib/edges.json', 'utf8')).edges['home-hero'].d;
const logo = 'data:image/png;base64,' + fs.readFileSync('public/img/logo-white.png').toString('base64');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const PH = 400; // photo height; the band takes the rest
const EDGE = 72; // how far the painted edge reaches up into the photo
const CLEAR = 30; // room between the lowest face and the edge
// The crop's top, in source pixels, that leaves the most room around the faces.
const cropTop = (name, W, H, h) => {
  const s = 1200 / W, limit = PH - EDGE - CLEAR;
  let best = null;
  for (let top = 0; top <= H - h; top += 2) {
    let room = Infinity, whole = 0, ok = true;
    for (const [, y0, , y1] of faces[name]) {
      const t = (y0 * H - top) * s, b = (y1 * H - top) * s;
      if (t < 0 || b > limit) { ok = false; break; }
      room = Math.min(room, t, limit - b);
      whole++;
    }
    if (ok && whole && (!best || room > best.room)) best = { top, room };
  }
  if (!best) throw new Error(`${name}: no crop keeps its faces whole and ${CLEAR}px above the painted edge. Choose another photo in src/lib/share.json.`);
  return best;
};
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto(base + '/robots.txt');
for (const card of Object.values(cards)) {
  if (!faces[card.photo]?.length) throw new Error(`${card.file}: ${card.photo} has no faces in src/lib/faces.json, and every share image shows real people.`);
  const { width: W, height: H } = await sharp(file(card.photo)).metadata();
  const h = Math.round(W * PH / 1200);
  const { top, room } = cropTop(card.photo, W, H, h);
  const photo = 'data:image/jpeg;base64,' + (await sharp(file(card.photo)).extract({ left: 0, top, width: W, height: h }).resize(1200, PH).jpeg({ quality: 88 }).toBuffer()).toString('base64');
  const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:M;src:url(${base}/fonts/montserrat-latin.woff2);font-weight:300 800}
@font-face{font-family:N;src:url(${base}/fonts/noto-serif-latin-400.woff2)}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#AA384C;color:#fff;position:relative;overflow:hidden;font-family:M}
.photo{position:absolute;left:0;top:0;width:1200px;height:${PH}px;display:block}
svg{position:absolute;left:0;top:${PH - 72}px;width:1200px;height:74px;fill:#AA384C}
.words{position:absolute;left:56px;top:${PH + 14}px;width:860px}
.lt{font:300 34px/1.1 M;display:block}
.bd{font:800 74px/0.96 M;text-transform:uppercase;letter-spacing:-.015em;display:block;margin:4px 0 8px}
.tail{font:400 26px/1.3 N}
.logo{position:absolute;right:56px;bottom:40px;width:130px}
</style><img class="photo" src="${photo}"><svg viewBox="0 0 1440 120" preserveAspectRatio="none"><path fill-rule="evenodd" d="${edge}"/></svg>
<div class="words"><span class="lt">${esc(card.lead)}</span><span class="bd">${esc(card.bold)}</span><p class="tail">${esc(card.tail)}</p></div><img class="logo" src="${logo}">`;
  await p.setContent(html, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const png = await p.screenshot({ type: 'png' });
  await sharp(png).jpeg({ quality: 84, mozjpeg: true }).toFile(`public/${card.file}`);
  console.log(`${card.file} written, faces ${Math.round(room) + CLEAR}px clear of the edge`);
}
await b.close();
