// What an editor can upload (security review S5). The CMS writes photos to two
// folders, and the build resizes both:
//   src/assets/photos   page photos and staff portraits (/photos/name.webp)
//   src/assets/bikes    refurbished-bike photos on /shop (/bikes/name.webp)
// Every file in either folder is opened, not just named: it must decode as the
// image its extension says (JPEG, PNG, WebP, or AVIF), be at most 12 MB and
// between 200 and 6,000 px a side, and carry no EXIF, IPTC, or XMP metadata
// (camera details, places, and names stay off the site; strip them before
// uploading). Anything else, a .js or .html file above all, would be served
// from this site's own address, which its security policy trusts. No PDF lives
// anywhere under public/: Bikes Together's documents stay on its own site,
// linked (scripts/check-pdfs.mjs). The build stops on any of these.
//   node scripts/check-uploads.mjs               check both folders
//   node scripts/check-uploads.mjs --self-test   prove it: put a bad, unreferenced file in each folder, and remove it after
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

export const FOLDERS = ['src/assets/photos', 'src/assets/bikes'];
const FORMAT = { jpg: 'jpeg', jpeg: 'jpeg', png: 'png', webp: 'webp', avif: 'heif' };
const MAX_BYTES = 12 * 1024 * 1024, MIN_SIDE = 200, MAX_SIDE = 6000;

/** Every problem with the files in one folder. */
export async function examine(dir) {
  const bad = [];
  let n = 0;
  for (const f of fs.readdirSync(dir, { recursive: true })) {
    const file = path.join(dir, f);
    if (!fs.statSync(file).isFile() || f === '.gitkeep') continue;
    n++;
    const ext = path.extname(f).slice(1).toLowerCase();
    if (!Object.hasOwn(FORMAT, ext)) { bad.push(`${file}: only photos (.jpg, .png, .webp, .avif) belong here`); continue; }
    if (!/^[A-Za-z0-9._-]+$/.test(f)) { bad.push(`${file}: name it with letters, digits, dots, and hyphens only`); continue; }
    const size = fs.statSync(file).size;
    if (size > MAX_BYTES) bad.push(`${file}: ${(size / 1048576).toFixed(1)} MB is over 12 MB`);
    let meta;
    try { meta = await sharp(file, { failOn: 'error' }).metadata(); await sharp(file, { failOn: 'error' }).stats(); }
    catch (e) { bad.push(`${file}: does not open as an image (${e.message.split('\n')[0]})`); continue; }
    if (meta.format !== FORMAT[ext]) bad.push(`${file}: is ${meta.format}, not the ${ext} its name says`);
    if (!(meta.width >= MIN_SIDE && meta.height >= MIN_SIDE && meta.width <= MAX_SIDE && meta.height <= MAX_SIDE)) bad.push(`${file}: ${meta.width} by ${meta.height} px; each side must be ${MIN_SIDE} to ${MAX_SIDE} px`);
    const extra = ['exif', 'iptc', 'xmp'].filter((k) => meta[k]);
    if (extra.length) bad.push(`${file}: carries ${extra.join(', ').toUpperCase()} metadata; save it again without metadata`);
  }
  return { bad, n };
}

if (process.argv.includes('--self-test')) {
  const tests = [];
  const plainPng = await sharp({ create: { width: 400, height: 300, channels: 3, background: '#00B2E4' } }).png().toBuffer();
  const withExif = await sharp({ create: { width: 400, height: 300, channels: 3, background: '#FFF05C' } }).jpeg().withMetadata({ exif: { IFD0: { Artist: 'self-test' } } }).toBuffer();
  const tiny = await sharp({ create: { width: 40, height: 40, channels: 3, background: '#000' } }).webp().toBuffer();
  const good = await sharp({ create: { width: 400, height: 300, channels: 3, background: '#FAFAF8' } }).webp().toBuffer();
  const cases = [
    ['zz-self-test-wrong-type.webp', plainPng, /is png, not the webp/],
    ['zz-self-test-exif.jpg', withExif, /EXIF metadata/],
    ['zz-self-test-tiny.webp', tiny, /each side must be/],
    ['zz-self-test-broken.jpg', Buffer.from('not an image <script>alert(1)</script>'), /does not open as an image/],
    ['zz-self-test-page.html', Buffer.from('<script>alert(1)</script>'), /only photos/],
    ['zz-self-test-good.webp', good, null],
  ];
  let fail = 0, count = 0;
  for (const dir of FOLDERS) {
    const made = [];
    try {
      for (const [name, bytes] of cases) { const f = path.join(dir, name); if (fs.existsSync(f)) throw new Error(`${f} is already there`); fs.writeFileSync(f, bytes); made.push(f); }
      const { bad } = await examine(dir);
      for (const [name, , want] of cases) {
        const said = bad.filter((b) => b.startsWith(path.join(dir, name) + ':'));
        const ok = want ? said.some((b) => want.test(b)) : said.length === 0;
        count++;
        if (!ok) { fail++; console.error(`check-uploads self-test: ${dir}/${name} ${want ? `was not refused for ${want}` : `was refused: ${said.join('; ')}`}`); }
      }
    } finally { for (const f of made) fs.rmSync(f, { force: true }); }
  }
  if (fail) process.exit(1);
  console.log(`check-uploads self-test: ${count} cases pass. In each of ${FOLDERS.join(' and ')}, an unreferenced file of the wrong type, with EXIF, too small, broken, or not an image is refused, and a clean photo passes; the test files are gone again`);
  process.exit(0);
}

const bad = [];
const counts = [];
for (const dir of FOLDERS) { const r = await examine(dir); bad.push(...r.bad); counts.push(`${r.n} in ${dir}`); }
for (const f of fs.readdirSync('public', { recursive: true })) if (/\.pdf$/i.test(f)) bad.push(`public/${f}: no PDF is re-hosted here; link it on bikestogether.org instead`);
if (bad.length) { console.error('check-uploads:\n  ' + bad.join('\n  ')); process.exit(1); }
console.log(`check-uploads: ${counts.join(' and ')}, each opened as the image its name says, within size, with no EXIF, IPTC, or XMP; no PDF under public/`);
