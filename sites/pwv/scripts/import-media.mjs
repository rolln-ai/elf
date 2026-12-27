#!/usr/bin/env node
// Convert PWV's own pictures (saved outside the repo) to WebP: news pictures, trail maps, elevation profiles,
// video posters, sponsor logos. Writes public/{news,maps,posters,sponsors}/ and src/content/media.json (sizes).
// Usage: node scripts/import-media.mjs <downloaded-media-dir> <map-image-dir>
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const [MEDIA, MAPS] = process.argv.slice(2);
const out = { news: {}, maps: {}, posters: {}, sponsors: {} };
for (const k of Object.keys(out)) fs.mkdirSync(`public/${k}`, { recursive: true });
const slug = (f) => path.basename(f).replace(/\.[a-z]+$/i, '').normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

async function put(kind, name, src, max, quality) {
  const img = sharp(src).rotate();
  const buf = await img.resize({ width: max, withoutEnlargement: true }).webp({ quality, effort: 6 }).toBuffer({ resolveWithObject: true });
  fs.writeFileSync(`public/${kind}/${name}.webp`, buf.data);
  return { w: buf.info.width, h: buf.info.height };
}

// Adult first names on badges and hard hats are blurred: [left, top, width, height] in the converted picture (docs/photos.md).
const BLUR = JSON.parse(fs.readFileSync('scripts/news-blur.json', 'utf8'));
async function blur(kind, name) {
  if (!BLUR[name]) return;
  const f = `public/${kind}/${name}.webp`;
  const base = fs.readFileSync(f);
  const parts = await Promise.all(BLUR[name].map(async ([left, top, width, height]) => {
    // Feathered oval, so the hat keeps its edge.
    const mask = Buffer.from(`<svg width="${width}" height="${height}"><defs><radialGradient id="g"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`);
    const soft = await sharp(base).extract({ left, top, width, height }).blur(4.5).ensureAlpha().composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
    return { input: soft, left, top };
  }));
  fs.writeFileSync(f, await sharp(base).composite(parts).webp({ quality: 78 }).toBuffer());
}

// Never import: children's name tags can be read (security review S1).
const NEVER = ['/images/news-info/articles/Mike_Corbin_KIN.jpg'];
const used = new Set();
for (const f of fs.readdirSync('src/content/news')) {
  const t = fs.readFileSync(`src/content/news/${f}`, 'utf8');
  for (const m of t.matchAll(/pwv-media:([^)" ]+)/g)) used.add(decodeURI(m[1]));
  const lead = t.match(/^lead: "(.+)"$/m)?.[1];
  if (lead) used.add(lead);
}
for (const u of NEVER) used.delete(u);
const missing = [];
for (const u of used) {
  const f = path.join(MEDIA, u.replace(/^\//, '').replace(/[/ ]/g, '__'));
  if (!fs.existsSync(f)) { missing.push(u); continue; }
  if (/media\/jce\/icons|register-online/.test(u)) continue;
  let name = slug(u);
  if (Object.values(out.news).some((v) => v.name === name)) name = `${slug(path.dirname(u))}-${name}`;
  out.news[u] = { name, ...(await put('news', name, f, 1200, 74)) };
  await blur('news', name);
}
for (const f of fs.readdirSync(MAPS).filter((f) => f.endsWith('.png'))) {
  const name = f.replace('.png', '');
  out.maps[name] = await put('maps', name, path.join(MAPS, f), 1500, 62);
}
for (const f of fs.readdirSync(MEDIA)) {
  const src = path.join(MEDIA, f);
  if (/videos\.pwv\.org__|introductionTo|kidsInNature|nft_build_2024|wfaVideo|workDayVideo/.test(f) && /^(s3|pwv\.org)/.test(f)) {
    const name = slug(f.replace(/^.*(videos\.pwv\.org|Pages)__/, ''));
    out.posters[name] = await put('posters', name, src, 960, 72);
  }
  if (/LogosOfSponsors|images__2024__04__02__/.test(f)) {
    const name = slug(f.replace(/^.*__/, ''));
    out.sponsors[name] = await put('sponsors', name, src, 600, 88);
  }
}
for (const [name, f] of [['usfs-fort-collins', 'images__Pages__usfs-fort-collins.jpg'], ['arrowhead-lodge', 'images__Pages__smaller_arrowhead-lodge1.jpg'], ['seven-principles-poster', 'images__Pages__seven-principles-poster.jpg'], ['board-2027', 'images__about-us__organization__Board2027.webp']]) {
  out.news[name] = { name, ...(await put('news', name, path.join(MEDIA, f), 1200, 78)) };
}
fs.writeFileSync('src/content/media.json', JSON.stringify(out, null, 1) + '\n');
console.log(Object.entries(out).map(([k, v]) => `${k} ${Object.keys(v).length}`).join(', '), 'missing:', missing.join(' ') || 'none');
