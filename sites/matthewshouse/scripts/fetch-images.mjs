// Downloads the extra photos the posts and newsletter articles need, and
// nothing else: each is a file docs/crawl/_images.json lists, fetched from
// static.wixstatic.com/media/ only, with plain GET requests, two at a time, at
// most 2400 px on the long side. They land in docs/photos/_raw/ (gitignored).
// scripts/images.mjs then keeps the ones the site uses, resized, in
// src/assets/photos/. The list is by hand: no stock (the 11062b_ library, the
// foraging flowers, the sauerkraut jar), no pictures of text (flyers, promos,
// logos, newsletter headers), no partner logos, and no equipment photos with
// words printed over them (docs/photos.md, "Left out on purpose").
//   node scripts/fetch-images.mjs
import fs from 'node:fs';
import path from 'node:path';
const RAW = 'docs/photos/_raw';
fs.mkdirSync(RAW, { recursive: true });
const images = JSON.parse(fs.readFileSync('docs/crawl/_images.json', 'utf8'));
export const WANT = [
  '5c9309_d937166820284c09ab60042bd744598f~mv2.jpg', // planting a home garden at 7000 feet
  '5c9309_87d955be962147ab9b5e0891ba6939b5~mv2.png', // tips for garden harvesting
  '5c9309_33c84a807a0445ac952cdabf8b00dd49~mv2.jpg', // donates huge produce harvest
  '5c9309_8c2c570ac50a4b99b764d5e50a6935f2~mv2.jpg', // celebrating our partnership
  '5c9309_3108423a8e0b487cafa736a07c342c77~mv2.jpg', // celebrating our partnership
  '5c9309_d3330db548e24427bb82b35fba1f7f05~mv2.jpg', // rotary club grant
  '5c9309_0c9d45dcf62447cc9f8cb6ea02808680~mv2.jpg', // colorado garden foundation grant
  '5c9309_52c3a6fd29a54dc2954541e5ad21f4eb~mv2.jpg', // volunteers needed today
  '5c9309_78acd4d04c42439385396682f1e1e3ec~mv2.jpg', // food security
  '5c9309_bc09766cbf9c43cb96c8190b6e223123~mv2.jpg', // earth to table recap
  '5c9309_c4197c6c7b634ad6bb4f4209cc73382d~mv2.jpg',
  '5c9309_c6d970a3200b4ba3b7fe0f5ce8b062a6~mv2.jpg',
  '5c9309_1888df3932024b0fa8f2f44fb58d7d2c~mv2.jpg',
  '5c9309_3aa93820da064979862985494003a6cc~mv2.jpg', // volunteer donor event
  '5c9309_9dd514535e8340859c078e679b59e0fd~mv2.jpg',
  '5c9309_5b8ffdb97f224c5481bfa0d964c5c482~mv2.jpg',
  '5c9309_16e251128ae248bdb95ef00587b146b1~mv2.jpg', // tribute
  '5c9309_0bde97b992a346e3a489c916d7428761~mv2.jpg', // meet the logo developer
  '5c9309_31f982b796504c6bad2d8fa479ebafbe~mv2.jpg', // july volunteer spotlight
  '5c9309_acb5804faf8140cf97b7d9b3408171be~mv2.jpg', // nonprofit of the quarter
  '5c9309_9a46c34a699446aab4774b3e887d1d65~mv2.jpg', // for the love of worms
  '5c9309_ff8bc51359534dad9a595fd7fa8fae9d~mv2.jpg', // creative corner, fall on the farm
  '5c9309_c82af095733c455ea8f515f53bc51abe~mv2.jpg', // laurie kari retirement
  '5c9309_7dec8387740d4063afa3b01f922ee73d~mv2.jpg', // colorado gives update, kickoff
  'a3c153_436b7f820cdd4c469a848015d2167cab~mv2.jpg', // general-7
  '5c9309_380ebf247dbd43ab9b7817685b52884c~mv2.jpg', // committee volunteer
];
if (import.meta.url === `file://${process.argv[1]}`) {
  const listed = new Set(images.map((i) => i.uri));
  const queue = WANT.filter((u) => { if (!listed.has(u)) { console.log(`fetch-images: ${u} is not in _images.json; skipped`); return false; } return true; });
  const BASE = 'https://static.wixstatic.com/media/';
  let got = 0;
  async function one(uri) {
    const file = path.join(RAW, uri.replace(/~/g, '_').replace(/\.(png|jpe?g)$/i, '.jpg'));
    if (fs.existsSync(file)) { got++; return; }
    const url = `${BASE}${uri}/v1/fit/w_2400,h_2400,q_90/${path.basename(file)}`;
    const r = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; elf-days-image-fetch)' } });
    if (!r.ok) { console.log(`fetch-images: ${r.status} ${uri}`); return; }
    fs.writeFileSync(file, Buffer.from(await r.arrayBuffer()));
    got++;
    await new Promise((res) => setTimeout(res, 400));
  }
  await Promise.all([1, 2].map(async () => { for (let u; (u = queue.shift());) await one(u); }));
  console.log(`fetch-images: ${got} of ${WANT.length} on disk in ${RAW}`);
}
