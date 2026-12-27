#!/usr/bin/env node
// Join PWV's area tables, interest lists, and 62 trail descriptions into src/content/trail-index.json.
// Where the area table and the dated trail description disagree, the description wins (docs/suggested-edits.md lists every case).
import fs from 'node:fs';

const { areas, interest } = JSON.parse(fs.readFileSync('src/content/trails.json', 'utf8'));
const pageOf = (key) => JSON.parse(fs.readFileSync(`src/content/trail-pages/${key}.json`, 'utf8'));
const list = (name) => new Set(interest.find((i) => i.name === name).keys);
const winter = list('Cameron Pass Winter Activities');
const stock = list('Stock Trails');
const bikes = list('Bicycle Friendly Trails');
const dogs = list('Dogs Off-Leash Trails');
dogs.delete('TrapPark'); // its description requires a hand-held leash

const SHORT = {
  'big-thompson-estes-park': 'Big Thompson/Estes Park', 'lower-poudre-canyon': 'Lower Poudre Canyon', 'upper-poudre-canyon': 'Upper Poudre Canyon',
  'pawnee-buttes': 'Pawnee Buttes', 'pingree-park': 'Soule Park (Pingree Park) Area', 'rawah-wilderness-trails': 'Rawah Wilderness', 'redfeather-lakes': 'Red Feather Lakes Area',
};
// One-way length from each trail description's own "One-Way Length" line.
const MILES = {
  BlueLake: '5.0 to the lake', CampLake: '6.2', ColumbineComplex: '4.4 for all trails', ComancheLake: '1.1', 'CorralCreek-UpperBigSouth': '4.7', 'FrogPond-EastDowdyLake': '2.7',
  Greyrock: '3.1 to the summit', HewlettGulch: '8.1 round trip', Killpecker: '4.2', LadyMoon: '2.6', LittleBeaverCreek: '6.9', MedicineBowNorth: '5.0', 'MtMcConnel-KreutzerNature': '4.7 for all trails',
  SandbarLakes: '2.25 for all trails', ShipmanPark: '4.5', ZimmermanLake: '1.2', ZimmermanSouth: '2.5', PawneeButtes: '2.1', MtMargaret: '3.8',
};
const SAID = {
  ZimmermanLake: { bikes: 'Prohibited', hiker: 'Easy', stock: 'Easy' }, CameronConnection: { dogs: 'Under voice control' }, TrapPark: { dogs: 'On leash' },
  ElkhornCreek: { dogs: 'On leash', bikes: 'Allowed July 1 through October 31' }, LostLake: { hiker: 'Moderate' }, LadyMoon: { hiker: 'Easy', stock: 'Easy' },
  LionGulch: { stock: 'Challenging' }, LittleBeaverCreek: { stock: 'Challenging' }, CrosierRainbow: { stock: 'Difficult' }, NorthFork: { stock: 'Difficult' }, SandbarLakes: { stock: 'Easy' },
  Killpecker: { hiker: 'Moderate/Difficult', stock: 'Difficult', bikes: 'Bicycles and motorcycles allowed' }, Flowers: { stock: 'Easy to Challenging', dogs: 'On leash, with exceptions', bikes: 'Prohibited, with exceptions' }, BlueLake: { stock: 'Moderate, but prohibited May 15 through September 15' },
  EmmalineLake: { stock: 'Easy, prohibited in Wilderness' }, RawahSouth: { stock: 'Difficult, prohibited in Wilderness' }, MummyPass: { stock: 'Difficult, prohibited in Rocky Mountain National Park' },
  StormyPeaks: { stock: 'Difficult, not recommended past 1.8 miles' }, JoeWright: { dogs: 'On leash' },
};
const VIDEO = { Greyrock: 'trailnotes-greyrock', LowerDaddGulch: 'trailnotes-lower-dadds-gulch', YoungGulch: 'trailnotes-young-gulch', LilyMountain: 'lily_mountain_trail' };
const NAMES = { Greyrock: 'Greyrock & Greyrock Meadows', CampLake: 'Camp Lake & Upper Camp Lake' };
// PWV's own lists disagree on trail numbers 57 to 60, so those four show none until PWV confirms them.
const NO_NUMBER = ['CameronConnection', 'JoeWright', 'ShipmanPark', 'ElkhornCreek'];
// Warnings PWV posts beside a trail. Remove one here when PWV lifts it.
const NOTICE = { NorthFork: { date: 'August 25, 2026', text: 'Trail open but re-routed due to large animal carcass. Be cautious of predators.' } };
const MARK = { W: 'Wilderness', S: 'Special regulations', TZ: 'Travel Zone', NP: 'National Park' };
const slugify = (s) => s.normalize('NFKD').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const tidy = (v) => v.replace(/^Bicycles allowed July 1 thru Oct 31$/, 'Allowed July 1 through October 31').replace(/^Bicycles allowed$/, 'Allowed').replace(/^Allowed off leash$/, 'Under voice control').replace(/recommended/i, 'recommended').replace(/^on leash$/i, 'On leash');

const seen = new Set();
const trails = [];
for (const a of areas) for (const r of a.trails) {
  if (seen.has(r.key)) continue; // Greyrock Meadows shares Greyrock's description
  seen.add(r.key);
  const p = pageOf(r.key);
  const miles = MILES[r.key] ?? r.miles.match(/^[\d.]+$/)?.[0];
  if (!miles) { console.error('no length for', r.key, r.miles); process.exit(1); }
  const v = { hiker: r.hiker, stock: tidy(r.stock), dogs: tidy(r.dogs), bikes: tidy(r.bikes), ...SAID[r.key] };
  const name = NAMES[r.key] ?? p.title.replace(/\s+/g, ' ').trim();
  trails.push({
    key: r.key, slug: slugify(name), area: a.key, areaName: SHORT[a.key], number: NO_NUMBER.includes(r.key) ? '' : r.number.replace(/\s*&\s*/g, ' & '), name, miles, ...v,
    winterOnly: ['CameronConnection', 'JoeWright'].includes(r.key), marks: (r.designations.match(/\b(TZ|NP|W|S)\b/g) ?? []).map((m) => MARK[m]),
    tags: [winter.has(r.key) && 'winter', stock.has(r.key) && 'stock', bikes.has(r.key) && 'bikes', dogs.has(r.key) && 'dogs', /easy/i.test(v.hiker) && 'easy'].filter(Boolean),
    ...(NOTICE[r.key] ? { notice: NOTICE[r.key] } : {}),
    ...(VIDEO[r.key] ? { video: VIDEO[r.key] } : {}),
  });
}
const files = fs.readdirSync('src/content/trail-pages').length;
if (trails.length !== files || new Set(trails.map((t) => t.area + t.slug)).size !== files) { console.error(`build-trails: ${trails.length} trails, ${files} descriptions`); process.exit(1); }
fs.writeFileSync('src/content/trail-index.json', JSON.stringify({ areas: areas.map((a) => ({ key: a.key, title: a.title, name: SHORT[a.key], legend: a.legend, map: a.map })), trails }, null, 1) + '\n');
console.log(`build-trails: ${trails.length} trails`);
