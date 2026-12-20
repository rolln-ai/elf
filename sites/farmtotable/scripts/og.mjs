// Cuts the share images (1200 by 630) from CFTT's own photos: the cards listed
// in src/lib/share.json, and one for each blog post whose cover is 1,200 px or
// wider (public/og/post-<name>.jpg; design review D21). Each card is the photo
// over a band of corn with CFTT's seal, the poster's own colors, and no words
// over the photo, so nothing ever covers a face, and nobody is named. Nothing
// is fetched.
//   node scripts/og.mjs            (every card)
//   node scripts/og.mjs tractor    (only the cards named)
//   node scripts/og.mjs --check    (fail if a post's card is missing; run in the build)
import sharp from 'sharp';
import fs from 'node:fs';
const SHARE = 'src/lib/share.json', POSTS = 'src/content/posts';
const share = JSON.parse(fs.readFileSync(SHARE, 'utf8'));
const args = process.argv.slice(2);
const check = args.includes('--check');
const only = args.filter((a) => !a.startsWith('--'));
for (const k of only) if (!share.cards[k]) { console.error(`og: no card named "${k}" in ${SHARE}`); process.exit(2); }

const W = 1200, H = 630, BAND = 92, CORN = '#e69805';
// The post covers wide enough to make a card of their own.
export async function postCards() {
  const out = [];
  for (const f of fs.readdirSync(POSTS).filter((x) => x.endsWith('.md'))) {
    const cover = fs.readFileSync(`${POSTS}/${f}`, 'utf8').match(/^cover:\s*"\/photos\/([^"]+)\.webp"/m)?.[1];
    if (!cover) continue;
    const { width } = await sharp(`src/assets/photos/${cover}.webp`).metadata();
    if (width >= 1200) out.push({ file: `og/post-${f.replace(/\.md$/, '')}.jpg`, photo: cover });
  }
  return out;
}

const posts = await postCards();
if (check) {
  const missing = posts.filter((c) => !fs.existsSync(`public/${c.file}`));
  for (const c of missing) console.error(`og: public/${c.file} is missing. Run pnpm og.`);
  console.log(`og: ${posts.length - missing.length} of ${posts.length} post cards present`);
  process.exit(missing.length ? 1 : 0);
}
const seal = await sharp('src/assets/brand/logo-seal.png').resize({ height: BAND - 22 }).png().toBuffer();
const card = async (c) => {
  const photo = await sharp(`src/assets/photos/${c.photo}.webp`).resize(W, H - BAND, { fit: 'cover', position: 'centre' }).toBuffer();
  fs.mkdirSync(`public/${c.file}`.replace(/\/[^/]+$/, ''), { recursive: true });
  await sharp({ create: { width: W, height: H, channels: 3, background: CORN } })
    .composite([{ input: photo, top: 0, left: 0 }, { input: seal, top: H - BAND + 11, left: 44 }])
    .jpeg({ quality: 82, mozjpeg: true }).toFile(`public/${c.file}`);
  console.log(`${c.file} written`);
};
for (const c of (only.length ? only : Object.keys(share.cards)).map((k) => share.cards[k])) await card(c);
if (!only.length) {
  for (const c of posts) await card(c);
  // A post card left over from a cover that changed or a post that went.
  const keep = new Set(posts.map((c) => c.file.replace(/^og\//, '')));
  for (const f of fs.existsSync('public/og') ? fs.readdirSync('public/og') : []) if (!keep.has(f)) { fs.rmSync(`public/og/${f}`); console.log(`og/${f} removed`); }
}
