// Writes src/lib/faces.json: where the faces are in each photo in docs/photos,
// so scripts/check-faces.mjs can prove that no painted edge and no crop ever
// covers a face, and scripts/og.mjs can crop the share images the same way.
//
// It runs Apple's Vision face detector (scripts/faces/detect.swift, macOS
// only), pads each box to take in the forehead, hair, and chin, and adds the
// faces the detector misses (MANUAL, found by looking at each photo). Boxes
// are fractions of the photo, [left, top, right, bottom], top-left origin.
// Look at the result before committing it: the JSON is the record, and the
// checks trust it.
//   node scripts/faces.mjs
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

// Faces the detector misses: helmets turned away, heads bowed, sunglasses in
// a swing, a sleeping baby, the back row of a group.
const MANUAL = {
  'wilderness-camp-rock-climbing': [[0.395, 0.29, 0.465, 0.41], [0.545, 0.2, 0.615, 0.32]],
  'football-volunteer-baby': [[0.5, 0.54, 0.88, 0.75]],
  'timnath-lawn-carrot': [[0.2, 0.425, 0.365, 0.59]],
  'swing-with-staff': [[0.37, 0.3, 0.455, 0.38]],
  'staff-group': [[0.6, 0.445, 0.65, 0.5]],
};
// How far a detected box grows: a share of its own width and height.
const PAD = { side: 0.14, top: 0.38, bottom: 0.1 };

// The site's copy of each photo: a retouched one in src/assets/retouched
// (a badge blurred, a crop) replaces the original in docs/photos.
const dir = 'docs/photos', alt = 'src/assets/retouched';
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.jpg')).sort();
const fileOf = (f) => (fs.existsSync(path.join(alt, f)) ? path.join(alt, f) : path.join(dir, f));
const bin = path.join(os.tmpdir(), 'respitecare-detect-faces');
execFileSync('swiftc', ['-O', 'scripts/faces/detect.swift', '-o', bin], { stdio: 'inherit' });
const raw = JSON.parse(execFileSync(bin, files.map(fileOf), { maxBuffer: 1 << 24 }).toString());
const r3 = (n) => Math.round(Math.min(1, Math.max(0, n)) * 1000) / 1000;
const photos = {};
for (const f of files) {
  const name = f.replace(/\.jpg$/, '');
  const found = (raw[name] || []).map(([x0, y0, x1, y1]) => {
    const w = x1 - x0, h = y1 - y0;
    return [r3(x0 - w * PAD.side), r3(y0 - h * PAD.top), r3(x1 + w * PAD.side), r3(y1 + h * PAD.bottom)];
  });
  photos[name] = [...found, ...(MANUAL[name] || [])].sort((a, b) => a[1] - b[1] || a[0] - b[0]);
}
const out = {
  _about: 'Faces in each photo in docs/photos, as [left, top, right, bottom] fractions of the photo with a margin for hair and chin. Written by scripts/faces.mjs (Apple Vision plus faces found by eye), checked by scripts/check-faces.mjs and used by scripts/og.mjs. A photo with an empty list has no faces.',
  photos,
};
fs.writeFileSync('src/lib/faces.json', JSON.stringify(out, null, 1).replace(/\[\n\s+([\d.]+),\n\s+([\d.]+),\n\s+([\d.]+),\n\s+([\d.]+)\n\s+\]/g, '[$1, $2, $3, $4]') + '\n');
console.log(`faces: ${Object.values(photos).flat().length} faces in ${files.length} photos written to src/lib/faces.json`);
