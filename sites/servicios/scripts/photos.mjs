// Pick, rename, and resize the shared photo set from docs/photo-pool (gitignored) into docs/photos/.
import sharp from 'sharp'; import fs from 'fs'; import path from 'path';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', 'docs');
const pool = path.join(root, 'photo-pool'), out = path.join(root, 'photos');
fs.mkdirSync(out, { recursive: true });
const pick = {
  'elder-cowboy-hat-portrait': 2501, 'bag-handoff-elder': 2474, 'bag-handoff-elder-2': 2499, 'handshake-outside': 2473,
  'mother-and-kids-sitting': 5448, 'mother-two-daughters': 5453, 'family-women-holidays': 5455, 'guadalupe-hoodie-peace': 5454,
  'staff-hands-box-smiling': 5451, 'staff-yellow-shirts-building': 5498, 'staff-yellow-shirts-tent': 5496,
  'mural-truck-comida-es-vida': 6427, 'mural-truck-side': 6429, 'mural-truck-open': 6443, 'yellow-tent-booth': 6439,
  'food-bank-box-held': 5491, 'food-bank-box-close': 5492, 'girl-portrait-holidays': 6445,
  'holidays-2026-bags': 8977, 'holidays-2026-handoff': 8975, 'dia-couple-night': 5526, 'dia-woman-altar': 5520,
  'dia-ofrenda-table': 5519, 'dia-dancer-gazebo': 5527, 'dia-danzantes-skulls': 5508, 'dia-danzante-close': 5512,
  'raza-park-gazebo-ofrendas': 5504, 'building-holiday-crowd': 5530, 'building-santa-seal': 5532,
  'march-since-1972': 5576, 'march-on-your-feet': 5333, 'youth-conference-speaker': 5574, 'youth-conference-danza': 6350,
  'youth-flower-crowns': 5558, 'youth-white-shirts': 5586, 'youth-pair-hoodies': 5837, 'healing-fest-booth': 5469,
  'support-group-friends': 6111, 'healing-night-limpia': 6112, 'healing-fest-limpia-tent': 5465, 'vaccine-outdoor': 5311,
  'help-tent-testing': 6991, 'community-meeting-mural': 5564, 'distribution-line-hall': 6426, 'distribution-bags-row': 5877,
  'distribution-elder-bag': 5883, 'groceries-yellow-table': 6451, 'groceries-plate-yellow': 6419,
  'staff-portrait-mural': 2135, 'mother-daughter-park': 5475, 'kids-pumpkins': 5870,
};
const idx = JSON.parse(fs.readFileSync(path.join(pool, '_index.json')));
const rows = [];
for (const [name, id] of Object.entries(pick)) {
  const rec = idx.find(r => r.id === id); if (!rec) { console.log('missing', name, id); continue; }
  const src = path.join(pool, rec.file);
  const img = sharp(src).rotate();
  const meta = await img.metadata();
  await sharp(src).rotate().resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true }).webp({ quality: 80 }).toFile(path.join(out, `${name}.webp`));
  rows.push({ name, id, source: rec.url, w: meta.width, h: meta.height });
}
fs.writeFileSync(path.join(out, '_sources.json'), JSON.stringify(rows, null, 1));
console.log(rows.length);
