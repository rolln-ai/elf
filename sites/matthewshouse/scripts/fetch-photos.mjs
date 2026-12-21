// Download every image the crawl found in the org's own Wix media library
// (prefix 5c9309_) at full size into docs/photos/_raw/ (not committed), with a
// manifest. Wix library stock (11062b_ and similar), icons, and PayPal images
// are skipped. Plain GETs of image files only, one at a time.
// Run from the repo root: node sites/farmtotable/scripts/fetch-photos.mjs
import fs from 'node:fs';
const RAW = 'sites/farmtotable/docs/photos/_raw/';
fs.mkdirSync(RAW, { recursive: true });
const imgs = JSON.parse(fs.readFileSync('sites/farmtotable/docs/crawl/_images.json', 'utf8'));
const out = [];
let n = 0;
for (const im of imgs) {
  const uri = decodeURIComponent(im.uri);
  if (!/^5c9309_[a-f0-9]+~mv2(_[a-z0-9_]+)?\.(jpe?g|png|webp)$/i.test(uri) && !/^5c9309_[a-f0-9]+f000\.jpg$/.test(uri)) continue;
  if (out.find((o) => o.uri === uri)) continue;
  n++;
  const id = String(n).padStart(3, '0');
  const ext = uri.split('.').pop().toLowerCase().replace('jpeg', 'jpg');
  const file = `${id}.${ext}`;
  const src = `https://static.wixstatic.com/media/${uri}`;
  const r = await fetch(src, { headers: { 'user-agent': 'Mozilla/5.0' } });
  if (!r.ok) { out.push({ id, uri, src, status: r.status, alt: im.alt, pages: im.pages }); continue; }
  fs.writeFileSync(RAW + file, Buffer.from(await r.arrayBuffer()));
  out.push({ id, file, uri, src, alt: im.alt, shownAt: im.shownAt, header: im.header, pages: im.pages });
  await new Promise((res) => setTimeout(res, 150));
}
fs.writeFileSync(RAW + '_manifest.json', JSON.stringify(out, null, 2));
console.log('fetched', out.filter((o) => o.file).length, 'of', out.length);
