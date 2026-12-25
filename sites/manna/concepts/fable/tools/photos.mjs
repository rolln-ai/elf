// Builds the concept's image assets from Manna's own photos in sites/manna/docs/photos/.
// Run from the repo root: node sites/manna/concepts/fable/tools/photos.mjs
// If this checkout has no node_modules, point ELF_ROOT at one that does (playwright and sharp live in the root package).
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(path.join(process.env.ELF_ROOT || process.cwd(), 'package.json'));
const sharp = require('sharp');

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(here, '../assets');
const src = path.resolve(here, '../../../docs/photos');

// name, widths: every photo keeps Manna's own framing (no crops here; CSS sets the frame).
const photos = [
  ['market-shopper-shelves', [900, 1600]],
  ['takeout-window-handoff', [900, 1600]],
  ['resource-desk-help', [900, 1600]],
  ['garden-volunteers-raised-bed', [900, 1600]],
];

for (const [name, widths] of photos) {
  for (const w of widths) {
    const file = path.join(out, `${name}-${w}.webp`);
    const info = await sharp(path.join(src, `${name}.jpg`))
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: w > 1000 ? 74 : 72, effort: 6 })
      .toFile(file);
    console.log(`${path.basename(file)}: ${info.width}x${info.height}, ${Math.round(info.size / 1024)} KB`);
  }
}

// The horizontal logo ships on a white ground. Turn white into transparency ("color to alpha")
// so the mark sits on the cream header with nothing redrawn.
{
  const { data, info } = await sharp(path.join(src, 'brand/manna-logo-horizontal.png'))
    .resize({ width: 720 })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const rgba = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0, o = 0; i < data.length; i += 3, o += 4) {
    const r = data[i] / 255, g = data[i + 1] / 255, b = data[i + 2] / 255;
    const a = Math.max(1 - r, 1 - g, 1 - b);
    const un = (c) => (a > 0 ? Math.round(Math.min(1, Math.max(0, (c - (1 - a)) / a)) * 255) : 255);
    rgba[o] = un(r); rgba[o + 1] = un(g); rgba[o + 2] = un(b); rgba[o + 3] = Math.round(a * 255);
  }
  const file = path.join(out, 'manna-logo.png');
  const res = await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } })
    .png({ compressionLevel: 9, palette: true, quality: 95 })
    .toFile(file);
  console.log(`manna-logo.png: ${res.width}x${res.height}, ${Math.round(res.size / 1024)} KB`);
}
