// Renders the share images (1200x630), one per card in src/lib/share.json:
// public/og.jpg for the home page and every page without its own, and one
// each for families, care, activities, volunteering, giving, and the new home.
// Each is the site's first screen in miniature: one of Respite Care's own
// photos with real faces, full width, and under it the crimson band with its
// painted edge reaching up into the photo below the faces, and the words in
// light and bold caps. No words sit on a face, and nobody is named.
// Run after a build, with the local server up:
//   node scripts/serve.mjs & node scripts/og.mjs http://localhost:41130
import { createRequire } from 'node:module';
import sharp from 'sharp';
import fs from 'node:fs';
const require = createRequire(new URL('../../../package.json', import.meta.url));
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://localhost:41130';
const cards = JSON.parse(fs.readFileSync('src/lib/share.json', 'utf8')).cards;
const edge = JSON.parse(fs.readFileSync('src/lib/edges.json', 'utf8')).edges['home-hero'].d;
const logo = 'data:image/png;base64,' + fs.readFileSync('public/img/logo-white.png').toString('base64');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const PH = 400; // photo height; the band takes the rest
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto(base + '/robots.txt');
for (const card of Object.values(cards)) {
  const src = sharp(`docs/photos/${card.photo}.jpg`);
  const { width: W, height: H } = await src.metadata();
  const h = Math.round(W * PH / 1200);
  const top = Math.max(0, Math.min(H - h, Math.round(card.fy * H - h / 2)));
  const photo = 'data:image/jpeg;base64,' + (await sharp(`docs/photos/${card.photo}.jpg`).extract({ left: 0, top, width: W, height: h }).resize(1200, PH).jpeg({ quality: 88 }).toBuffer()).toString('base64');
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
  console.log(`${card.file} written`);
}
await b.close();
