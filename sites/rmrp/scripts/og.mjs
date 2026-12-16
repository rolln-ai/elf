// Cuts the share images (1200 by 630) from RMRP's own photos. Each card
// in src/lib/share.json names a photo with a person or a bird in it and the corner that
// is clear of them (tl, tr, bl, or br). RMRP's own logo goes there on a cream plate.
// No other words are drawn and nobody is named (docs/photos.md). Nothing is fetched.
// A tall photo takes "layout": "side": the photo at right, whole, and the logo on
// the page's own haze at left, so no face is cropped and nothing covers one.
// Every Educational Ambassador gets a card from its own portrait and every person
// from their own photo, in public/og/, read from src/content. One with no photo
// uses the logo card. Run this after changing a portrait. Until
// then the page uses the logo card, never a card with the old picture.
//   node scripts/og.mjs            (every card, the birds, and the people)
//   node scripts/og.mjs events     (only the cards named)
import sharp from 'sharp';
import fs from 'node:fs';
import yaml from 'yaml';
const share = JSON.parse(fs.readFileSync('src/lib/share.json', 'utf8')), every = share.cards;
const only = process.argv.slice(2);
for (const k of only) if (!every[k]) { console.error(`og: no card named "${k}" in src/lib/share.json`); process.exit(2); }
const cards = only.length ? Object.fromEntries(only.map((k) => [k, every[k]])) : every;
const LOGO = 250, PAD = [22, 16], EDGE = 28;
const cream = /--cream: (#[0-9a-f]{6})/.exec(fs.readFileSync('src/styles/tokens.css', 'utf8'))[1];
const logo = await sharp('docs/photos/brand/logo-dark-text.png').resize({ width: LOGO }).png().toBuffer({ resolveWithObject: true });
const w = LOGO + PAD[0] * 2, h = logo.info.height + PAD[1] * 2;
const plate = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="14" fill="${cream}"/></svg>`))
  .composite([{ input: logo.data, left: PAD[0], top: PAD[1] }]).png().toBuffer();
const haze = /--lavender: (#[0-9a-f]{6})/.exec(fs.readFileSync('src/styles/tokens.css', 'utf8'))[1];
const big = await sharp('docs/photos/brand/logo-dark-text.png').resize({ width: 420 }).png().toBuffer({ resolveWithObject: true });
const SIDE = 660; // the photo's width on a side card
const ground = () => sharp({ create: { width: 1200, height: 630, channels: 3, background: haze } });
const save = (img, file) => img.jpeg({ quality: 84, mozjpeg: true }).toFile(`public/${file}`);
// position: where the face is. A bird cut out on white stands on the haze itself.
async function side(src, file, position = 'top', bird = false) {
  const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const white = (x) => [0, 1, 2].every((c) => data[(2 * info.width + x) * info.channels + c] > 240);
  const cut = bird && white(2) && white(info.width >> 1) && white(info.width - 3);
  const photo = cut
    ? await sharp(src).resize(SIDE, 630, { fit: 'contain', position: 'bottom', background: '#fff' }).flatten({ background: '#fff' }).linear(1.045, 0).png().toBuffer()
    : await sharp(src).resize(SIDE, 630, { fit: 'cover', position }).toBuffer();
  await save(ground().composite([{ input: photo, left: 1200 - SIDE, top: 0, blend: cut ? 'multiply' : 'over' }, { input: big.data, left: Math.round((1200 - SIDE - 420) / 2), top: Math.round((630 - big.info.height) / 2) }]), file);
  console.log(`${file} written`);
}
if (!only.length) {
  fs.mkdirSync('public/og', { recursive: true });
  const made = {};
  const each = async (kind, field) => {
    for (const f of fs.readdirSync(`src/content/${kind}`).filter((x) => x.endsWith('.md'))) {
      const d = yaml.parse(fs.readFileSync(`src/content/${kind}/${f}`, 'utf8').split(/^---$/m)[1]);
      const photo = d[field] ?? d.photos?.[0]?.photo;
      if (!d.path || !photo) continue;
      const id = f.replace(/\.md$/, ''), src = `src/assets${photo}`;
      await side(src, `og/${id}.jpg`, share.faces?.[id] ?? (kind === 'people' ? 'top' : 'centre'), kind === 'ambassadors');
      made[id] = { photo };
    }
  };
  await each('ambassadors', 'portrait');
  await each('people', 'photo');
  fs.writeFileSync('src/lib/share-portraits.json', JSON.stringify(made, null, 2) + '\n');
  for (const f of fs.readdirSync('public/og')) if (!made[f.replace(/\.jpg$/, '')]) fs.rmSync(`public/og/${f}`);
}
for (const [name, card] of Object.entries(cards)) {
  if (card.layout === 'logo') { await save(ground().composite([{ input: await sharp('docs/photos/brand/logo-dark-text.png').resize({ width: 640 }).png().toBuffer(), gravity: 'centre' }]), card.file); console.log(`${card.file} written`); continue; }
  if (card.layout === 'side') { await side(`docs/photos/${card.photo}.jpg`, card.file, card.position ?? 'top'); continue; }
  if (!['tl', 'tr', 'bl', 'br'].includes(card.corner)) { console.error(`og: ${name} needs a corner: tl, tr, bl, or br`); process.exit(2); }
  let img = sharp(`docs/photos/${card.photo}.jpg`);
  // crop: the part of the photo to keep, as [left, top, width, height] in its own pixels
  if (card.crop) { const [left, top, width, height] = card.crop; img = img.extract({ left, top, width, height }); }
  const photo = await img.resize(1200, 630, { fit: 'cover', position: card.position ?? 'attention' }).toBuffer();
  await sharp(photo).composite([{ input: plate, left: card.corner[1] === 'l' ? EDGE : 1200 - EDGE - w, top: card.corner[0] === 't' ? EDGE : 630 - EDGE - h }]).jpeg({ quality: 82, mozjpeg: true }).toFile(`public/${card.file}`);
  console.log(`${card.file} written`);
}
