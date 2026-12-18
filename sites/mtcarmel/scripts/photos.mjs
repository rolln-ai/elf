// Copy the chosen photos from docs/photos/_raw (see fetch-photos.mjs) into
// docs/photos with descriptive names, auto-rotated, at most 2400 px on the long
// edge, JPEG q82 (logos stay PNG in photos/brand/). Writes photos/_photos.json
// with each file's source URL, pages, and the site's own alt or file name.
// Run from the repo root: node sites/mtcarmel/scripts/photos.mjs
import sharp from 'sharp';
import fs from 'node:fs';
const RAW = 'sites/mtcarmel/docs/photos/_raw/', OUT = 'sites/mtcarmel/docs/photos/';
const man = JSON.parse(fs.readFileSync(RAW + '_manifest.json', 'utf8'));
const pick = {
  '037': 'campus-aerial', '029': 'church-front-from-street', '038': 'entrance-awning', '008': 'bell-tower-scaffolding-collage',
  '026': 'church-historic-black-and-white', '027': 'primero-historic-panorama', '028': 'state-register-plaque',
  '030': 'roof-collapse-rooftop', '031': 'roof-collapse-rubble', '033': 'roof-collapse-cross-and-mountains', '035': 'roof-collapse-fishers-peak', '036': 'roof-collapse-ceiling',
  '005': 'sister-blandina-gardens-statue', '155': 'sister-blandina-gardens-gazebo', '151': 'sister-blandina-gardens-rendering', '156': 'sister-blandina-portrait',
  '013': 'folklorico-dancers', '014': 'kids-cooking-class', '095': 'young-saxophonist-outdoor-stage', '093': 'young-singer-outdoor-stage', '094': 'band-blue-light', '086': 'outdoor-stage-dusk-concert',
  '006': 'el-pomar-award-team', '055': 'catering-staff-red-aprons', '057': 'catering-buffet-setup', '059': 'hostess-at-bar', '079': 'woman-red-dress-fireplace', '105': 'shorts-in-trinidad-check',
  '012': 'chapel-pews', '047': 'chapel-altar', '049': 'chapel-from-balcony', '051': 'chapel-madonna-niche', '052': 'stained-glass-corridor', '053': 'chapel-doors', '054': 'stained-glass-window',
  '041': 'ziccardi-hall-banquet', '042': 'ziccardi-hall-tables', '083': 'ziccardi-hall-round-tables', '081': 'mezzanine-theater-seats',
  '061': 'legacy-hall-entry', '065': 'legacy-hall-lounge', '067': 'garden-room-fireplace', '068': 'stained-glass-garden-doors', '069': 'garden-room-floor', '071': 'garden-room-set',
  '073': 'emilys-garden-dusk-lamps', '074': 'emilys-garden-patio', '075': 'sangre-de-cristo-mural', '076': 'emilys-garden-bistro', '077': 'emilys-garden-overhead', '078': 'emilys-garden-path', '087': 'emilys-garden-dusk-portrait',
  '101': 'legacy-brick-path', '039': 'garden-walk',
  '107': 'staff-ashley-dipaola', '108': 'staff-noreen-perri', '109': 'staff-carla-segotta', '110': 'staff-priscilla-trujillo', '111': 'staff-sam-mcdonald', '119': 'founder-jay-cimino',
  '168': 'holy-trinity-convent-school-tower', '169': 'holy-trinity-convent-school', '160': 'golf-tournament-team-1', '163': 'golf-tournament-team-2', '164': 'golf-tournament-cart',
};
const brand = { '001': 'mt-carmel-logo', '147': 'salud-at-mt-carmel-logo' };
fs.mkdirSync(OUT + 'brand', { recursive: true });
const out = [];
for (const m of man) {
  if (!m.file) continue;
  const id = m.file.slice(0, 3);
  if (brand[id]) {
    const f = `brand/${brand[id]}.png`;
    await sharp(RAW + m.file).png().toFile(OUT + f);
    out.push({ file: f, src: m.src, pages: m.pages, alt: m.alt || m.title || '' });
  } else if (pick[id]) {
    const f = `${pick[id]}.jpg`;
    const info = await sharp(RAW + m.file).rotate().resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true }).flatten({ background: '#ffffff' }).jpeg({ quality: 82, mozjpeg: true }).toFile(OUT + f);
    out.push({ file: f, width: info.width, height: info.height, src: m.src, pages: m.pages, alt: m.alt || m.title || '' });
  }
}
fs.writeFileSync(OUT + '_photos.json', JSON.stringify(out, null, 2));
console.log('photos', out.length);
