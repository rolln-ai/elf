// Cuts the share images (1200 by 630) from WMMI's own photos: the cards listed in
// src/lib/share.json. Each card is the photo over a cream band holding the
// museum's own stacked logo and, beside it, the name of the part of the site the
// card's pages belong to (design review D20), set in Marcellus SC by Chrome from
// the site's own font file. No words go over the photo, so nothing ever covers a
// face, and nobody is named. Nothing is fetched.
//   node scripts/og.mjs            (every card)
//   node scripts/og.mjs campus     (only the cards named)
//   node scripts/og.mjs --check    (fail if a card is missing; run in the build)
import sharp from 'sharp';
import fs from 'node:fs';
const SHARE = 'src/lib/share.json';
const share = JSON.parse(fs.readFileSync(SHARE, 'utf8'));
const args = process.argv.slice(2);
const only = args.filter((a) => !a.startsWith('--'));
for (const k of only) if (!share.cards[k]) { console.error(`og: no card named "${k}" in ${SHARE}`); process.exit(2); }
const cards = Object.values(share.cards);
if (args.includes('--check')) {
  const missing = cards.filter((c) => !fs.existsSync(`public/${c.file}`));
  for (const c of missing) console.error(`og: public/${c.file} is missing. Run pnpm og.`);
  const unused = Object.keys(share.cards).filter((k) => k !== 'default' && !Object.values(share.pages).includes(k));
  for (const k of unused) console.error(`og: the card ${k} is on no page in ${SHARE}`);
  console.log(`og: ${cards.length - missing.length} of ${cards.length} share cards present, each on a page`);
  process.exit(missing.length || unused.length ? 1 : 0);
}
const W = 1200, H = 630, BAND = 120, CREAM = '#E9E3B8';
const logo = await sharp('src/assets/brand/logo-stacked.png').trim().resize({ height: BAND - 30 }).png().toBuffer();
// The band's name, drawn by Chrome with the site's Marcellus SC (sharp has no way
// to load a web font), as a transparent PNG laid on the cream band.
const { launch } = await import('./lib/browser.mjs');
const browser = await launch();
const page = await browser.newPage({ viewport: { width: W - 260, height: BAND } });
const font = fs.readFileSync('public/fonts/marcellus-sc-latin.woff2').toString('base64');
const nameImage = async (name) => {
  const esc = name.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  await page.setContent(`<style>@font-face{font-family:M;src:url(data:font/woff2;base64,${font}) format('woff2')}html,body{margin:0;background:transparent}div{height:${BAND}px;display:flex;align-items:center;justify-content:flex-end;padding-right:48px;font:52px/1 M;color:#231F20;white-space:nowrap}</style><div>${esc}</div>`);
  await page.evaluate(() => document.fonts.ready);
  return page.screenshot({ omitBackground: true, type: 'png' });
};
for (const c of (only.length ? only.map((k) => share.cards[k]) : cards)) {
  const file = `src/assets/photos/${c.photo}.webp`;
  if (!fs.existsSync(file)) { console.error(`og: no photo ${c.photo} in src/assets/photos`); process.exit(1); }
  const m = await sharp(file).metadata();
  // Cover the photo's box, with its focal point (pos, "x% y%") kept in view.
  const scale = Math.max(W / m.width, (H - BAND) / m.height);
  const rw = Math.round(m.width * scale), rh = Math.round(m.height * scale);
  const [px, py] = (c.pos ?? '50% 50%').split(' ').map((v) => parseFloat(v) / 100);
  const left = Math.round((rw - W) * px), top = Math.round((rh - (H - BAND)) * py);
  const photo = await sharp(file).resize(rw, rh).extract({ left, top, width: W, height: H - BAND }).toBuffer();
  await sharp({ create: { width: W, height: H, channels: 3, background: CREAM } })
    .composite([{ input: photo, top: 0, left: 0 }, { input: logo, top: H - BAND + 15, left: 48 }, ...(c.name ? [{ input: await nameImage(c.name), top: H - BAND, left: 260 }] : [])])
    .jpeg({ quality: 82, mozjpeg: true }).toFile(`public/${c.file}`);
  console.log(`${c.file} written`);
}
await browser.close();
