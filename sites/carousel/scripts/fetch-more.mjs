// Second photo pull, for the full site: the history exhibit, the carving shed notes, and the newer carvings.
// One request at a time with a pause. Originals land in docs/photo-pool/extra/ (gitignored), WebP copies in docs/photos/.
//   node scripts/fetch-more.mjs   (from sites/carousel)
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const sharp = createRequire(path.resolve('../../package.json'))('sharp');
const POOL = 'docs/photo-pool/extra/';
const UPLOADS = 'https://carouselofhappiness.org/wp-content/uploads/';
const WANT = {
  'ex-patent': '1905_Patent.png', 'ex-looff-first': 'Looffs_First.png', 'ex-saltair': 'Saltair_1893_1958.png', 'ex-arriving': 'Arriving_at_Saltair.png',
  'ex-mirrors': 'Looff_carousels.png', 'ex-fairyland': 'Fairyland_Utah.png', 'ex-1986': 'Carousel_1986.png', 'ex-disassemble': 'Disassemble_Looff.png',
  'ex-ned-builds': 'Ned_Builds.png', 'ex-assembled': 'Carousel_Assembled.png', 'ex-animals-await': 'Animals_Await.png',
  'opening-day': 'opening.png', 'building-wide': 'building.png',
  'shed-chimp-boards': '577428_3175559944001_669432775_n.jpg', 'shed-chimp-head': '391734_3845707097261_2048838492_n.jpg', 'shed-chimp-arms': '576842_3845756218489_1952266327_n.jpg',
  'shed-chimp-steps': '254482_3845889901831_1411145793_n.jpg', 'shed-chimp-placed': '65528_3845938423044_1819657182_n.jpg', 'shed-penguin-glued': '545841_3848849535820_1076550534_n.jpg',
  'shed-penguin-placed': '208088_3848884816702_846143726_n.jpg', 'shed-table': '314291_3848981339115_355906525_n.jpg', 'shed-oberon-hello': '398184_3924087176714_2084758123_n.jpg',
  'shed-oberon-done': 'IMG_0385.jpg', 'shed-giraffe-head': 'giraffe-dec-9-2012-012.jpg', 'shed-giraffe-figured-out': 'jan-3-2012-005.jpg', 'shed-giraffe-neck': 'jan-18-2013-005.jpg',
  'shed-giraffe-spots': 'giraffe-2-19-2013-003.jpg', 'shed-giraffe-placed': 'giraffe-final-2-25-2013-006.jpg', 'shed-giraffe-sketch': 'Giraffe001-2.jpg',
  'shed-pelican-wings': 'pelican-3-24-2013-006.jpg', 'shed-pelican-placed': 'pelican-4-15-2013-016.jpg', 'shed-bear-glue': '5-4-2013-polar-bear-027.jpg',
  'shed-bear-dust': 'polar-bear-dust.jpg', 'shed-bear-fur': 'polar-bear-november-13-2013-010.jpg', 'shed-bear-bottom': 'november-30-2013-002.jpg', 'shed-cub': 'January-1-2014-009-800x600.jpg',
  'shed-plaster': 'february-11-2014-011-scaled.jpg', 'shed-portal': 'february-19-2014-002-scaled.jpg',
  'coloring-dog': 'dog.jpg', 'coloring-dolphin': 'dolpin.jpg',
  tortoise: 'IMG_0884-rotated.jpg', ladybug: 'image0-5-630x473.jpeg', sloth: 'IMG_0706-1-rotated.jpg', beehive: 'IMG_0633-rotated.jpg', cherubs: 'cherub-close.jpg', 'wolf-owl': 'Mtn-Ear-half-page.png',
  'book-carousel-soul': 'Front-Cover-for-Web.jpg', motor: 'motor-thumb.jpg', 'moose-tools': 'IMG_9842-scaled.jpg', 'ring-work': 'IMG_9900-scaled.jpg', 'on-top': 'IMG_9918-scaled.jpg',
  'fire-morning': 'IMG_2645-scaled-e1761844166696.jpg', 'podcast-cover': 'OFFICIAL-COVER-2026-1-scaled.png', 'memorial-spin': 'Carousel-Spinning-Memorial-Day-2015-1.jpeg',
  'party-room': 'IMG_9229-630x473.jpg', 'party-table': '0092-630x470.jpg', 'story-booth': 'IMG_1825-300x225.jpg', 'somewhere-else-giraffe': 'DV9A4265-Edit-Edit1.jpg',
  macaw: 'macaw-1.jpg', 'first-rabbit': 'Rabbit-the-First-Returns-with-Roof-edited.jpg', 'frog-figures': 'transformation-frog-3.jpg', 'swan-figures': 'transformation-swan-in-presentation-pose-1.jpg',
  'board-boat': 'Boat-In-Creek.png', 'board-church': 'Church-In-the-Snow.png', 'board-milkmaid': 'Milkmaid.png', 'board-whales': 'Whale.png', 'board-rhinos': 'Rhino.png',
  'board-gorillas': 'Gorillas.png', 'board-volcano': 'Mountain-Volcano.png', 'board-train': 'Train-On-Bridge.png',
};
fs.mkdirSync(POOL, { recursive: true });
for (const [name, file] of Object.entries(WANT)) {
  const src = POOL + name + path.extname(file);
  if (!fs.existsSync(src)) {
    await new Promise((r) => setTimeout(r, 300));
    const res = await fetch(UPLOADS + encodeURIComponent(file), { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; site-review)' } });
    if (!res.ok) { console.log('FAIL', name, file, res.status); continue; }
    fs.writeFileSync(src, Buffer.from(await res.arrayBuffer()));
  }
  try {
    await sharp(src).rotate().resize(1600, 1600, { fit: 'inside', withoutEnlargement: true }).flatten({ background: '#fff' }).webp({ quality: 84 }).toFile('docs/photos/' + name + '.webp');
  } catch (e) { console.log('BAD', name, e.message); }
}
