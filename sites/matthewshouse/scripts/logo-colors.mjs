// Count the logo seal's main colors (quantized) to name its palette.
import sharp from 'sharp';
const { data, info } = await sharp('sites/farmtotable/docs/photos/_raw/004.png').resize(300).raw().toBuffer({ resolveWithObject: true });
const counts = {};
for (let i = 0; i < data.length; i += info.channels) {
  const q = [0, 1, 2].map((k) => Math.round(data[i + k] / 12) * 12);
  const key = q.map((v) => Math.min(255, v).toString(16).padStart(2, '0')).join('');
  counts[key] = (counts[key] || 0) + 1;
}
console.log(Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 20).map(([k, v]) => `#${k} ${v}`).join('\n'));
