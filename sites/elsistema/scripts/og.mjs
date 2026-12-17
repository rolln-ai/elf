// Cuts the share images (1200 by 630) from ESC's own photos. Each card in
// src/lib/share.json is one photo at the right and ESC's white logo on black at
// the left, so nothing ever covers a face. The default card is the home page's
// first screen: the kids inside the still burst. No words are drawn and nobody
// is named. Nothing is fetched.
//   node scripts/og.mjs            (every card)
//   node scripts/og.mjs summer     (only the cards named)
import sharp from 'sharp';
import fs from 'node:fs';
const every = JSON.parse(fs.readFileSync('src/lib/share.json', 'utf8')).cards;
const only = process.argv.slice(2);
for (const k of only) if (!every[k]) { console.error(`og: no card named "${k}" in src/lib/share.json`); process.exit(2); }
const photos = 'src/assets/photos', SIDE = 790, W = 1200, H = 630;
const ground = () => sharp({ create: { width: W, height: H, channels: 3, background: '#000' } });
const logo = await sharp(`${photos}/logo-white.webp`).resize({ width: 320 }).png().toBuffer({ resolveWithObject: true });
for (const card of (only.length ? only : Object.keys(every)).map((k) => every[k])) {
  let layers;
  if (card.layout === 'kids') {
    const kid = 930, burst = Math.round(kid * 2.4);
    const art = await sharp('src/drawings/burst-hero.svg', { density: 72 * burst / 2400 * 1.35 }).resize({ width: burst }).png().toBuffer({ resolveWithObject: true });
    const kids = await sharp(`${photos}/kids.webp`).resize({ width: kid }).png().toBuffer({ resolveWithObject: true });
    const left = Math.round((burst - W) / 2), top = Math.max(0, art.info.height - H);
    const cut = await sharp(art.data).extract({ left, top, width: W, height: Math.min(H, art.info.height) }).png().toBuffer({ resolveWithObject: true });
    layers = [{ input: cut.data, left: 0, top: H - cut.info.height }, { input: kids.data, left: (W - kid) / 2, top: H - kids.info.height }];
  } else {
    const photo = await sharp(`${photos}/${card.photo}.webp`).resize(SIDE, H, { fit: 'cover', position: card.position }).toBuffer();
    layers = [{ input: photo, left: W - SIDE, top: 0 }, { input: logo.data, left: Math.round((W - SIDE - 320) / 2), top: Math.round((H - logo.info.height) / 2) }];
  }
  await ground().composite(layers).jpeg({ quality: 84, mozjpeg: true }).toFile(`public/${card.file}`);
  console.log(`${card.file} written`);
}
