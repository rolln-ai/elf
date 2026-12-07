// Light edits to LYG's own words so the migrated pages follow the series writing
// rules (serial commas, no spaced hyphens as dashes) and fix plain typos. Each
// change is appended to docs/content-edits.md. Safe to rerun: a change applies
// only while its "before" text is still in the file.
//   node scripts/migrate/punctuation.mjs
import fs from 'node:fs';
const dir = 'src/content/pages';
const edits = [
  // [file slug, before, after, why]
  ['day-camps', 'ages 6 - 10', 'ages 6 to 10', 'range'],
  ['contact-us', 'AM - 5:00 PM', 'AM to 5:00 PM', 'range', true],
  ['contact-us', 'Saturday - Sunday', 'Saturday and Sunday', 'range'],
  ['lead', 'https://sandbox.square.online/app/website/editor-frame/lead', 'mailto:fpm@lovelandyouthgardeners.org', 'link went to a Square editor sandbox'],
  ['contact-us', 'mailto:director@lovlenadyouthgardeners.org', 'mailto:director@lovelandyouthgardeners.org', 'typo in the email link'],
  ['cultivating-community', 'Stay tuned - more details', 'Stay tuned: more details', 'dash'],
  ['harvest-fall-fest', 'fall games - face painting', 'fall games: face painting', 'dash'],
  ['harvest-fall-fest', 'Picosa Ink and more', 'Picosa Ink, and more', 'serial comma', true],
  ['my-little-and-me', '9:30 AM - 11:00 AM', '9:30 AM to 11:00 AM', 'range'],
  ['my-little-and-me', 'Splash, water and thirsty plants', 'Splash, water, and thirsty plants', 'serial comma'],
  ['lead', 'LEAD - Leadership', 'LEAD: Leadership', 'dash'],
  ['lead', 'Stage 1 - Radicle', 'Stage 1: Radicle', 'dash'],
  ['lead', 'Stage 2 - Shoot', 'Stage 2: Shoot', 'dash'],
  ['lead', 'Stage 3 - Taproot', 'Stage 3: Taproot', 'dash'],
  ['lead', '8 AM - 11:30 AM', '8 AM to 11:30 AM', 'range'],
  ['sponsorship-opportunities', 'and more - you can', 'and more: you can', 'dash'],
  ['repair-to-grow-programs', 'ages 18 - 21', 'ages 18 to 21', 'range'],
  ['s__stories__scraping-the-site-6', 'to City of Loveland - Public works division', 'to the City of Loveland Public Works Division', 'dash', true],
  ['participant-testimonies', '**–Student Gardener**', '**Student Gardener**', 'leading dash on a name'],
  ['participant-testimonies', '**–Karen Collins, Volunteer**', '**Karen Collins, Volunteer**', 'leading dash on a name'],
  ['participant-testimonies', '_–_**Allison Aue', '**Allison Aue', 'leading dash on a name'],
  ['the-farm', 'Loveland Youth Gardeners A the proud', 'Loveland Youth Gardeners are the proud', 'typo'],
  ['the-farm', 'a farm stand and more!', 'a farm stand, and more!', 'serial comma'],
  ['history', 'a farm stand and more!', 'a farm stand, and more!', 'serial comma'],
  ['community-programs', 'Jeanie Phillips or click', 'Jeanie Phillips, or click', 'serial comma'],
  ['community-programs', 'fresh produce, products and flowers', 'fresh produce, products, and flowers', 'serial comma'],
  ['csa-shares', 'seeds, plants and any other', 'seeds, plants, and any other', 'serial comma'],
  ['events', 'gardener, artist or volunteer', 'gardener, artist, or volunteer', 'serial comma'],
  ['internship', 'mentoring, counseling and clinical-type client work and advocacy', 'mentoring, counseling, clinical-type client work, and advocacy', 'serial comma'],
  ['laurens-community-garden', 'fruit, vegetables and flowers', 'fruit, vegetables, and flowers', 'serial comma'],
  ['repair-to-grow-programs', 'art therapy and group counseling', 'art therapy, and group counseling', 'serial comma'],
  ['repair-to-grow-programs', 'gardening and planting techniques and social-emotional', 'gardening and planting techniques, and social-emotional', 'serial comma'],
  ['repair-to-grow-programs', 'social-emotional learning and overall growth', 'social-emotional learning, and overall growth', 'serial comma'],
  ['repair-to-grow-programs', 'developing business ideas and engaging', 'developing business ideas, and engaging', 'serial comma'],
  ['s__stories__baseline-engineering', 'Site Development Application and navigating', 'Site Development Application, and navigating', 'serial comma'],
  ['s__stories__golden-poppy', 'books and more', 'books, and more', 'serial comma'],
  ['s__stories__golden-poppy', 'botany and herb walks', 'botany, and herb walks', 'serial comma'],
  ['s__stories__phytonutrients', 'fruits, vegetables and the herbs', 'fruits, vegetables, and the herbs', 'serial comma', true],
  ['s__stories__winter-sowing', 'large snack containers or any', 'large snack containers, or any', 'serial comma'],
  ['s__stories__horticultural-therapy', 'physical and / or psychological', 'physical, and/or psychological', 'serial comma'],
  ['s__stories__horticultural-therapy', 'special education and vocational', 'special education, and vocational', 'serial comma'],
  ['s__stories__phytonutrients', 'bones, skin and blood', 'bones, skin, and blood', 'serial comma'],
  ['s__stories__phytonutrients', 'folate and fiber', 'folate, and fiber', 'serial comma'],
  ['s__stories__phytonutrients', 'onions and garlic', 'onions, and garlic', 'serial comma'],
  ['s__stories__raised-beds', 'Mac, Polly and', 'Mac, Polly, and', 'serial comma', true],
  ['s__stories__saying-goodbye', 'patient and someone', 'patient, and someone', 'serial comma'],
  ['s__stories__the-history', 'tools, seeds and plants and the County', 'tools, seeds, and plants, and the County', 'serial comma'],
  ['s__stories__the-history', 'a bit of money, school credit and learned', 'a bit of money and school credit, and learned', 'serial comma'],
  ['the-farm-garden', 'reduce, reuse and recycle', 'reduce, reuse, and recycle', 'serial comma'],
  ['wish-list', 'Medium, Large and Extra Large', 'Medium, Large, and Extra Large', 'serial comma'],
];
// Dated list items: "**June 26 - The underground world**: Dig ..." becomes
// "**June 26: The underground world.** Dig ..."
const dated = /\*\*((?:January|February|March|April|May|June|July|August|September|October|November|December) \d+) -(?:\*\* +\*\*| )(.+?)\*\*: /g;
const rows = [];
for (const f of fs.readdirSync(dir)) {
  const slug = f.replace(/\.md$/, '');
  const file = `${dir}/${f}`;
  let s = fs.readFileSync(file, 'utf8');
  const before = s;
  s = s.replace(dated, (m, date, name) => { rows.push([slug, m.trim(), `**${date}: ${name}.**`, 'dash']); return `**${date}: ${name}.** `; });
  for (const [page, a, b, why, all] of edits) {
    if (page !== slug || !s.includes(a)) continue;
    s = s.split(a).join(b);
    rows.push([slug, a, b, why]);
  }
  if (s !== before) fs.writeFileSync(file, s);
}
if (rows.length) {
  const path = 'docs/content-edits.md';
  let md = fs.readFileSync(path, 'utf8');
  if (!md.includes('## Punctuation and typos')) md += '\n## Punctuation and typos\n\nSerial commas, ranges written with "to", dashes replaced with a colon, and plain typos.\n\n| Page | Before | After | Why |\n| --- | --- | --- | --- |\n';
  const esc = (t) => t.replace(/\|/g, '\\|');
  md += rows.map(([p, a, b, w]) => `| /${p.replace(/__/g, '/')} | ${esc(a)} | ${esc(b)} | ${w} |`).join('\n') + '\n';
  fs.writeFileSync(path, md);
}
console.log(`punctuation: ${rows.length} edit(s)`);
