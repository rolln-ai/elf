// Downloads every image the crawl references from LAC's Squarespace CDN and stores it as
// WebP in public/media/ at two widths (1000 and 440), with a manifest of sizes.
// usage (from sites/lakewoodarts): node scripts/migrate/media.mjs <crawl-json-dir>
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';
const dir = process.argv[2];
const out = 'public/media';
const manifestPath = 'src/lib/media.json';
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : {};
const urls = new Set();
for (const f of fs.readdirSync(dir)) {
  const t = fs.readFileSync(path.join(dir, f), 'utf8');
  if (t[0] !== '{') continue;
  for (const m of t.matchAll(/https:\/\/images\.squarespace-cdn\.com\/content\/v1\/[^"\\ ?]+/g)) urls.add(m[0]);
}
const todo = [...urls].filter((u) => !manifest[u]);
console.log(urls.size, 'images,', todo.length, 'to fetch');
const name = (u) => {
  const base = decodeURIComponent(u.split('/').pop()).replace(/\+/g, ' ').replace(/\.[a-z0-9]+$/i, '');
  const slug = base.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48) || 'image';
  return crypto.createHash('sha1').update(u).digest('hex').slice(0, 8) + '-' + slug;
};
let i = 0, fail = 0;
async function worker() {
  while (i < todo.length) {
    const u = todo[i++];
    try {
      const r = await fetch(u + '?format=1500w', { headers: { 'user-agent': 'Mozilla/5.0 (Macintosh) AppleWebKit/537.36 Chrome/131 Safari/537.36' } });
      if (!r.ok) throw new Error('http ' + r.status);
      const buf = Buffer.from(await r.arrayBuffer());
      const img = sharp(buf, { animated: false }).rotate();
      const meta = await img.metadata();
      const n = name(u);
      const big = await img.clone().resize({ width: 1000, height: 1400, fit: 'inside', withoutEnlargement: true }).webp({ quality: 78 }).toBuffer({ resolveWithObject: true });
      fs.writeFileSync(`${out}/${n}.webp`, big.data);
      const sm = await img.clone().resize({ width: 440, withoutEnlargement: true }).webp({ quality: 74 }).toBuffer({ resolveWithObject: true });
      fs.writeFileSync(`${out}/${n}-440.webp`, sm.data);
      manifest[u] = { file: n, w: big.info.width, h: big.info.height, sw: sm.info.width, sh: sm.info.height, ow: meta.width, oh: meta.height };
    } catch (e) { fail++; console.log('fail', u, e.message); }
    if (i % 50 === 0) fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 0));
  }
}
await Promise.all(Array.from({ length: 6 }, worker));
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 0));
console.log('done', Object.keys(manifest).length, 'in manifest,', fail, 'failed');
