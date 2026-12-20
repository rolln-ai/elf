// Downloads the images the posts and newsletters need, and nothing else: each
// file is one that docs/crawl/_images.json lists for a /post/ page, fetched
// from static.wixstatic.com/media/ only, with plain GET requests, three at a
// time. They land in docs/photos/_raw/ (gitignored); scripts/images.mjs then
// resizes them into src/assets/. The images shared by every post (the three
// "Recent Posts" covers) are left out, since they belong to the posts they
// cover, which list them too.
//   node scripts/fetch-images.mjs            fetch what is missing
import fs from 'node:fs';
import path from 'node:path';
const RAW = 'docs/photos/_raw';
fs.mkdirSync(RAW, { recursive: true });
const images = JSON.parse(fs.readFileSync('docs/crawl/_images.json', 'utf8'));
// The Recent Posts covers are on every post page; a post's own cover is on its own page too.
// Partner logos are never fetched (docs/photos.md, "Left out on purpose"): Colorado
// Gives Day, Trimountain, Pikes Peak United Way, a Donate Now badge, and Greccio's
// own logo with its tagline, which the site already has from docs/photos/brand/.
const LOGOS = new Set(['f9df9e_63c552579abc4fd7a1c68c647d947a95~mv2.png', 'f9df9e_498ad51cb0624f149119fbca6d9c28cf~mv2.jpg', 'f9df9e_8902920b13ae4cf5b60129ad97af6248~mv2.png', 'f9df9e_cb8bfc69909742bc81a821e72ce260ef~mv2.png', 'f9df9e_3b84907b63864860a6ff4ea08c5d2b28~mv2.png']);
const want = images.filter((i) => i.pages.some((p) => p.includes('/post/')) && i.pages.length < 10 && !LOGOS.has(i.uri));
const BASE = 'https://static.wixstatic.com/media/';
const out = [];
const queue = [...want];
async function one(i) {
  const tall = i.height > 2400 || i.width > 2400;
  // Pictures of text (the newsletters) are fetched whole, so they stay readable.
  const text = i.width >= 1200 && i.height / i.width > 2.2;
  const name = i.uri.replace(/~/g, '_');
  const url = text || !tall ? `${BASE}${i.uri}` : `${BASE}${i.uri}/v1/fit/w_2400,h_2400,q_90/${name.replace(/\.(png|webp|jpe?g)$/i, '.jpg')}`;
  const file = path.join(RAW, name.replace(/\.(png|webp)$/i, (m) => m));
  if (fs.existsSync(file)) return out.push({ ...i, url, raw: file, cached: true });
  const r = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; elf-days-image-fetch)' } });
  if (!r.ok) { out.push({ ...i, url, status: r.status }); console.log(`fetch-images: ${r.status} ${i.uri}`); return; }
  fs.writeFileSync(file, Buffer.from(await r.arrayBuffer()));
  out.push({ ...i, url, raw: file });
  await new Promise((res) => setTimeout(res, 300));
}
await Promise.all([1, 2, 3].map(async () => { for (let i; (i = queue.shift());) await one(i); }));
fs.writeFileSync(path.join(RAW, '_manifest.json'), JSON.stringify(out, null, 1));
console.log(`fetch-images: ${out.filter((o) => o.raw).length} of ${want.length} on disk in ${RAW}`);
