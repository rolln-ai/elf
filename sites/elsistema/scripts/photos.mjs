// Copy the chosen photos from docs/photos/_raw into docs/photos with descriptive names,
// auto-rotated, at most 2400 px on the long edge, JPEG q82. Run from the repo root.
import sharp from 'sharp';
import fs from 'node:fs';
const RAW = 'sites/elsistema/docs/photos/_raw/', OUT = 'sites/elsistema/docs/photos/';
const man = JSON.parse(fs.readFileSync(RAW + '_manifest.json', 'utf8'));
const pick = {
  'csalatinbeats25_000001.jpg': 'orchestra-rehearsal-overhead',
  'DSC_0018.JPG': 'afterschool-violins-and-cellos',
  'DSC_0295.JPG': 'spring-concert-violins',
  'DSC_0053.JPG': 'recital-girl-with-bow',
  'DSC_0273.JPG': 'conductor-teaching-artist',
  'DSC_0381.JPG': 'summer-festival-group-photo',
  'ECE16OCT25-31.JPG': 'preschool-drums-excited',
  'Copy-of-DSC_0421.JPG': 'orchestra-rehearsal-hall',
  'esgala25_000025.jpg': 'gala-string-quartet',
  'quickelsistemagala25_000009.jpeg': 'gala-audience',
  'DSC_9096.jpeg': 'summer-rehearsal-room',
  'DSC_0007.JPG': 'team-in-front-of-mural',
  'DSC_0028.JPG': 'teaching-artists-smiling',
  'DSC_0049.png': 'family-conference',
  'PXL_20250208_165004566.jpg': 'ece-family-class-rug',
  'IMG_9843.jpeg': 'volunteers-outside-music-center',
  'IMG_5805.jpg': 'preschool-partner-class',
  'ECE-Circle.jpg': 'ece-circle-game',
  'ECE-Class.jpg': 'ece-class-keyboard',
  'ECE-header.png': 'ece-preschoolers-paper-violins',
  'Copy-of-Copy-of-IMG_7945.jpeg': 'girl-paper-violin-delighted',
  'cello-lessons.jpg': 'cello-lesson-group',
  'afterschool-header.jpg': 'afterschool-outdoor-rehearsal',
  'Performance.jpg': 'concert-hall-wide',
  'IMG_0239.jpg': 'two-girls-esc-shirts',
  'IMG_7946.jpg': 'boy-paper-violin',
  'IMG_9396.jpg': 'girl-paper-violin-smiling',
  'IMG_9767.jpg': 'girl-white-paper-violin',
  'IMG_9768.jpg': 'boy-white-paper-violin',
  'IMG_9535.jpg': 'first-day-violins',
  'IMG_8895.jpg': 'ece-spring-concert',
  'IMG_6087.jpg': 'winter-orchestra-concert',
  'IMG_1552.jpg': 'cellos-resting-on-floor',
  'IMG_7468.jpg': 'violinist-black-and-white',
  'Luna.jpg': 'testimonial-luna',
  '_MG_8375.jpg': 'testimonial-violinist-boy',
  '705293707_1461271759373133_5574280059592191173_n.jpg': 'students-esc-shirts-group',
  'DSC_0041.png': 'recital-cellist-boy',
  'DSC_0100.png': 'recital-cellist-girl',
  'DSC_0167.png': 'recital-violinist-girl',
  'tempImage5zM3MX.jpg': 'group-class-recital-lineup',
  'tempImageLflR6j.jpg': 'cello-class-room',
  'teaching-class.jpg': 'teaching-artist-class',
  'DSC_0111.png': 'accelerando-recital',
  'DSC_0093.png': 'accelerando-recital-2',
  'DSC_0023.png': 'accelerando-recital-3',
  'DSC_0044.png': 'fall-show-and-tell',
  'Image_20261006_135506_843.jpg': 'faculty-cellist',
  '2023CUBoulderConcert-48.jpg': 'cu-boulder-concert-violinist',
  '2023CUBoulderConcert-62.jpg': 'cu-boulder-concert-violas',
  '2023CUBoulderConcert-65.jpg': 'cu-boulder-concert-full',
  'Johnny-5-2.jpg': 'staff-johnny-szumski',
  'Katie.jpg': 'staff-katie-burns',
  'Beatriz.jpg': 'staff-beatriz-martinez',
  'DSC_0092-1---Katie-Burns.jpg': 'faculty-katie-burns-teaching',
  'violin-girl.png': 'cutout-violin-girl',
  '3-boys.png': 'cutout-three-boys',
  'violin-bg-2.png': 'brand-red-violin-drawing',
};
const out = {};
for (const [raw, name] of Object.entries(pick)) {
  if (!fs.existsSync(RAW + raw)) { console.log('missing', raw); continue; }
  const png = /cutout|brand-/.test(name);
  const file = name + (png ? '.png' : '.jpg');
  let s = sharp(RAW + raw).rotate().resize(2400, 2400, { fit: 'inside', withoutEnlargement: true });
  s = png ? s.png({ compressionLevel: 9, palette: false }) : s.jpeg({ quality: 82, mozjpeg: true });
  const info = await s.toFile(OUT + file);
  out[file] = { width: info.width, height: info.height, kb: Math.round(info.size / 1024), source: man[raw]?.src, page: man[raw]?.page, siteAlt: man[raw]?.alt || '' };
}
fs.writeFileSync(OUT + '_photos.json', JSON.stringify(out, null, 1));
console.log(Object.keys(out).length, 'photos');
