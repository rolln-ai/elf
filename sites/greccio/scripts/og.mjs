// Cuts the share images (1200 by 630) from Greccio's own photos. Each card is one
// photo at the right and the Greccio logo on white at the left, so nothing ever
// covers a face, and nobody is named. Nothing is fetched.
//   - The cards in src/lib/share.json ("cards"), picked by path ("pages").
//   - One card per property, from its own head photo (src/content/properties),
//     at public/og/<name>.jpg. A rendering carries the word "Rendering", as its
//     page does (design review D15). This writes those cards and their paths
//     into share.json, so every property page shares its own building.
//   node scripts/og.mjs            (every card)
//   node scripts/og.mjs pantry     (only the cards named)
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
const SHARE = 'src/lib/share.json';
const share = JSON.parse(fs.readFileSync(SHARE, 'utf8'));
// Property cards, rebuilt from the content each run.
for (const k of Object.keys(share.cards)) if (k.startsWith('property:')) delete share.cards[k];
for (const [p, k] of Object.entries(share.pages)) if (k.startsWith('property:')) delete share.pages[p];
const dir = 'src/content/properties';
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.md')).sort()) {
  const id = path.basename(f, '.md');
  const d = parse(fs.readFileSync(path.join(dir, f), 'utf8').split(/^---$/m)[1]);
  const what = d.photoAlt.trim().replace(/\.$/, '');
  share.cards[`property:${id}`] = { file: `og/${id}.jpg`, photo: path.basename(d.photo, '.webp'), position: 'centre', ...(d.rendering ? { label: 'Rendering' } : {}), alt: `${what}.${d.rendering ? ' It is labeled Rendering.' : ''} The Greccio Housing logo is beside it.` };
  share.pages[`/${id}`] = `property:${id}`;
}
fs.writeFileSync(SHARE, `${JSON.stringify(share, null, 2).replace(/\{\n\s+("file"[^}]*?)\n\s+\}/g, (m) => m.replace(/\n\s+/g, ' '))}\n`);
const every = share.cards;
const only = process.argv.slice(2);
for (const k of only) if (!every[k]) { console.error(`og: no card named "${k}" in ${SHARE}`); process.exit(2); }
const photos = 'src/assets/photos', SIDE = 760, W = 1200, H = 630, LOGO = 360;
const logo = await sharp('src/assets/brand/greccio-logo-fullcolor.png').resize({ width: LOGO }).png().toBuffer({ resolveWithObject: true });
// The page's own label, set as the page sets it: ink on a white tab at the photo's foot.
const tab = (label) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="230" height="64"><path d="M0 0H206Q230 0 230 24V64H0Z" fill="#fff"/><text x="22" y="46" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="32" fill="#003a50">${label}</text></svg>`);
fs.mkdirSync('public/og', { recursive: true });
for (const card of (only.length ? only : Object.keys(every)).map((k) => every[k])) {
  const photo = await sharp(`${photos}/${card.photo}.webp`).resize(SIDE, H, { fit: 'cover', position: card.position ?? 'centre' }).toBuffer();
  const layers = [{ input: photo, left: W - SIDE, top: 0 }, { input: logo.data, left: Math.round((W - SIDE - LOGO) / 2), top: Math.round((H - logo.info.height) / 2) }];
  if (card.label) layers.push({ input: tab(card.label), left: W - SIDE, top: H - 64 });
  await sharp({ create: { width: W, height: H, channels: 3, background: '#ffffff' } })
    .composite(layers)
    .jpeg({ quality: 84, mozjpeg: true }).toFile(`public/${card.file}`);
  console.log(`${card.file} written`);
}
