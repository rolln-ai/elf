// Resizes the photos this concept uses from sites/concretecouch/docs/photos into assets/.
// Run from the repo root: node sites/concretecouch/concepts/fable/tools/photos.mjs
import sharp from 'sharp';
const src = 'sites/concretecouch/docs/photos/';
const out = 'sites/concretecouch/concepts/fable/assets/';
const jobs = [
  // [source, output, width, height or null, fit position, quality]
  ['kids-tile-mosaic-under-tent-coyote.jpg', 'hero-kids-mosaic-2000.webp', 2000, null, null, 72],
  ['kids-tile-mosaic-under-tent-coyote.jpg', 'hero-kids-mosaic-900.webp', 900, null, null, 70],
  ['mosaic-couch-sculpture.jpg', 'mosaic-couch.webp', 1511, null, null, 74],
  ['teacher-and-kids-at-mosaic-wall.jpg', 'ways-teach.webp', 1200, 900, 'centre', 72],
  ['rocky-top-stage-band-daytime.jpg', 'ways-stage.webp', 1200, 900, 'centre', 72],
  ['field-trip-kids-backpacks-coyote.jpg', 'ways-nature.webp', 1200, 900, 'north', 72],
  ['skill-share-table.jpg', 'ways-skills.webp', 1200, 900, 'centre', 72],
  ['two-builders-jigsaw-outdoors.jpg', 'ways-build.webp', 1200, 900, 'centre', 72],
  ['kid-wheelbarrow-coyote-lot.jpg', 'park-wheelbarrow-2000.webp', 2000, null, null, 72],
  ['kid-wheelbarrow-coyote-lot.jpg', 'park-wheelbarrow-900.webp', 900, null, null, 70],
  ['concrete-coyote-mosaic-sign-hoops.jpg', 'park-sign.webp', 1200, null, null, 72],
  ['volunteers-and-dog-at-mosaic-wall.jpg', 'wall-volunteers.webp', 1232, null, null, 76],
];
for (const [s, o, w, h, pos, q] of jobs) {
  let img = sharp(src + s).rotate();
  img = h ? img.resize(w, h, { fit: 'cover', position: pos || 'centre' }) : img.resize({ width: w, withoutEnlargement: true });
  const info = await img.webp({ quality: q }).toFile(out + o);
  console.log(o, info.width + 'x' + info.height, Math.round(info.size / 1024) + ' KB');
}
