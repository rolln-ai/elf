// Share cards (1200×630) in public/og/, and their alt text in
// src/lib/og-cards.json. Run after a title or photo change: pnpm og
//
// Home: the statement and the logo on stucco beside one portrait (22A), as
// art-direction.md §10 asks. Other pages: the page title and the logo, no
// portrait, so no neighbor is ever shown beside a specific service.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const font = (f) => fs.readFileSync(path.join(root, 'scripts/fonts', f));
const fonts = [
  { name: 'Newsreader', data: font('newsreader-500-opsz72.ttf'), weight: 500, style: 'normal' },
  { name: 'Public Sans', data: font('public-sans-600.ttf'), weight: 600, style: 'normal' },
  { name: 'Public Sans', data: font('public-sans-400.ttf'), weight: 400, style: 'normal' },
];
const dataUri = async (file, w) => 'data:image/png;base64,' + (await sharp(path.join(root, file)).resize({ width: w }).png().toBuffer()).toString('base64');
const logo = await dataUri('src/assets/brand/logo.png', 300);
const portrait = 'data:image/jpeg;base64,' + (await sharp(path.join(root, 'src/assets/photos/portraits/portrait-22a.jpg')).resize(420, 588, { fit: 'cover', position: 'bottom' }).jpeg({ quality: 86 }).toBuffer()).toString('base64');

const STUCCO = '#F6F1E6', INK = '#16241E', INK2 = '#3F4F47';
const h = (type, style, children) => ({ type, props: { style, children } });
const img = (src, style) => ({ type: 'img', props: { src, style } });

const cards = [
  { slug: 'home', title: 'We are glad you’re here.', sub: 'Providing care and compassion to our neighbors in need.', portrait: true },
  { slug: 'get-help', title: 'Get Help', sub: 'Whatever brought you to this page, we are glad you’re here.' },
  { slug: 'food', title: 'Food', sub: 'Groceries at six Colorado Springs pantries to anyone in need.' },
  { slug: 'clothing', title: 'Clothing, Hygiene, Mail & More', sub: 'Westside CARES offers several services from its main office that can help you.' },
  { slug: 'health', title: 'Health', sub: 'Consultations with an onsite nurse for uninsured and under-insured patients on the west side of El Paso County.' },
  { slug: 'rent', title: 'Rent & Utilities', sub: 'Westside CARES is pleased to assist with housing needs whenever possible.' },
  { slug: 'seasonal', title: 'Seasonal Programs', sub: 'Back to School Help, Thanksgiving Help & Adopt-a-Family Programs.' },
  { slug: 'referrals', title: 'Referrals', sub: 'The most frequently updated page on our site.' },
  { slug: 'hours', title: '2808 West Colorado Ave.', sub: 'Open Monday-Thursday, 9:30am-12:30pm. We prefer in-person inquiries.' },
  { slug: 'give-help', title: 'Give Help', sub: 'Whether you have time, talent, or treasure to offer our beloved community, we are glad you’re here.' },
  { slug: 'donate', title: 'Make a gift', sub: 'A gift to charity is an investment in hope.' },
  { slug: 'volunteer', title: 'Volunteer', sub: 'The most precious gift of all: your time and talent!' },
  { slug: 'about', title: 'All About Westside CARES', sub: 'A collaboration of 20+ interfaith communities in El Paso County.' },
  { slug: 'leadership', title: 'Membership & Leadership', sub: 'Our member faith communities, executive board, and staff.' },
  { slug: 'news-videos', title: 'Newsletters & Videos', sub: 'Quarterly newsletters and videos about our neighbors and volunteers.' },
  { slug: 'events', title: 'Events', sub: 'Westside CARES invites you to participate.' },
  { slug: 'news', title: 'News', sub: 'News from Westside CARES.' },
];

const out = path.join(root, 'public/og');
fs.mkdirSync(out, { recursive: true });
const manifest = [];
for (const c of cards) {
  const text = h('div', { display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1, padding: '56px 64px' }, [
    img(logo, { width: 150, height: 100 }),
    h('div', { display: 'flex', flexDirection: 'column' }, [
      h('div', { fontFamily: 'Newsreader', fontSize: c.title.length > 24 ? 64 : 84, lineHeight: 1.02, letterSpacing: '-0.018em', color: INK }, c.title),
      h('div', { fontFamily: 'Public Sans', fontWeight: 400, fontSize: 28, lineHeight: 1.35, color: INK2, marginTop: 22, maxWidth: 640 }, c.sub),
    ]),
    h('div', { fontFamily: 'Public Sans', fontWeight: 600, fontSize: 22, color: INK }, 'Westside CARES · Colorado Springs'),
  ]);
  const kids = c.portrait ? [text, h('div', { display: 'flex', padding: '21px 21px 21px 0' }, [img(portrait, { width: 420, height: 588, borderRadius: 18, objectFit: 'cover' })])] : [text];
  const svg = await satori(h('div', { display: 'flex', width: 1200, height: 630, background: STUCCO }, kids), { width: 1200, height: 630, fonts });
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
  const file = `${c.slug}.png`;
  fs.writeFileSync(path.join(out, file), await sharp(png).png({ compressionLevel: 9, palette: true, quality: 90 }).toBuffer());
  manifest.push({ slug: c.slug, file, alt: `${c.title} ${c.sub} Westside CARES logo${c.portrait ? ', with a portrait of a neighbor in a green cap and a black dog in front of a cedar fence' : ''}.` });
}
fs.writeFileSync(path.join(root, 'src/lib/og-cards.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log(`${manifest.length} share cards`);
