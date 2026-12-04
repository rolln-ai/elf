// Prints the colours in PCCC's logo, counted pixel by pixel, and the file's
// SHA-256, so the brand tokens can be checked against the real asset.
//   node scripts/brand-colours.mjs
// public/logo.png is the file cooperativecare.org serves at
// /wp-content/uploads/2025/09/Pueblo-Coop-Care-2018-Logo.png (same SHA-256, Dec 4, 2026).
import sharp from 'sharp';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
const file = 'public/logo.png';
const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const counts = new Map(); let opaque = 0;
for (let i = 0; i < data.length; i += 4) {
  if (data[i + 3] < 250) continue;
  opaque++;
  const hex = '#' + [data[i], data[i + 1], data[i + 2]].map((v) => v.toString(16).padStart(2, '0')).join('');
  counts.set(hex, (counts.get(hex) || 0) + 1);
}
console.log(`${file}  ${info.width}x${info.height}  sha256 ${createHash('sha256').update(readFileSync(file)).digest('hex')}`);
console.log(`${opaque} opaque pixels, ${counts.size} distinct colours`);
for (const [hex, n] of [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6)) console.log(`  ${hex}  ${n} px  ${(100 * n / opaque).toFixed(1)}%`);
