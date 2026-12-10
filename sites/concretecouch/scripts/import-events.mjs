// Writes src/content/events/*.md from docs/crawl/_calendar-live.json, which is
// the event list read from concretecouch.org/calendar on Dec 10, 2026 (each
// row's date, title, place, and its RSVP page). Times are set only where the
// source gives one: the event page's address carries the start time for a
// series, and the crawled event pages give start and end for single events.
// After the handoff, events are edited in the CMS, not here.
//   node scripts/import-events.mjs
import fs from 'node:fs';
const rows = JSON.parse(fs.readFileSync('docs/crawl/_calendar-live.json', 'utf8'));
const out = 'src/content/events';
const PRE = 'https://www.concretecouch.org/event-details-registration/';
const MON = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
// Start and end from the crawled event pages (docs/crawl/event-details-registration__*.md).
const known = {
  'las-posadas-at-concrete-coyote': ['14:00', '16:00'],
  'coyoetry-at-concrete-coyote': ['18:00', '20:00'],
  'santacon-sleigh-ride': ['13:00', '17:00'],
  'creative-builders-academy-welding-metalwork-carpentry-bus-renovation-for-food-to-power-10': ['10:00', '14:30'],
  'music-jam-2': ['17:30', '19:00'],
  'made-new-thrifted-and-found-object-fashion-workshop-by-brittney-smith': ['12:00', '15:30'],
  'the-nina-live-open-platform-song-workshopping-7': ['19:00', '21:00'],
  'sustainability-skill-share-2027-01-09-09-00': ['09:00', '12:00'],
  'dancelympics-2027-01-07-17-00': ['17:00', '18:00'],
};
// Which program page a series belongs to, their name for it, and a line in their words.
const series = [
  [/^dancelympics/, 'dancelympics', 'Dancelympics', ''],
  [/^the-nina-live/, '', 'THE NINA LIVE: Open Platform Song Workshopping', ''],
  [/^second-saturday-sustainability-skill-share/, 'sustainability-skill-share', 'Second Saturday Sustainability Skill Share at the Flying Pig Farm', ''],
  [/^sustainability-skill-share/, 'sustainability-skill-share', 'Sustainability Skill Share', ''],
  [/^creative-builders-academy/, 'creative-builders-academy', 'Creative Builders Academy: Bus Renovation for Food to Power', 'Learn welding, metalwork, and carpentry while helping renovate an old school bus into a dedicated food recovery vehicle for Food to Power!'],
  [/^voluntopia/, 'voluntopia', 'Voluntopia', ''],
  [/^santacon/, '', 'Santacon Sleigh Ride', 'Bus picks up at Buffalo Lodge at 1PM and Drops at Armadillo Ranch at 6PM. Various stops in between. Fun. Fundraising. Santacon!'],
  [/^las-posadas/, '', 'Las Posadas at Concrete Coyote', 'Enjoy an afternoon of community, cultural traditions, a piñata, potluck, bonfire, and an impromptu play. Bring your friends, family, and a dish to share.'],
  [/^coyoetry/, 'coyoetry', 'Coyoetry', ''],
  [/^music-jam/, 'music-jam', 'Music Jam', ''],
  [/^environmental-restoration-program/, 'environmental-restoration-program', 'Environmental Restoration Program', ''],
  [/^fab-lab/, 'fab-lab', 'FAB LAB', ''],
  [/^(first|1st)-saturday-citizen-science/, 'citizen-science', 'First Saturday Citizen Science', ''],
  [/^made-new/, '', 'Made New: Thrifted and Found Object Fashion Workshop by Brittney Smith', 'Start with thrifted basics and augment with found objects to create your sustainable upcycled fashion collage masterpiece, led by Brittney Smith of Clay and Create.'],
];
const LAST = '2027-02-28';
fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(out)) if (f.endsWith('.md')) fs.unlinkSync(`${out}/${f}`);
const seen = new Set();
let n = 0;
for (const r of rows) {
  if (!r.href.startsWith(PRE)) continue;
  const slug = r.href.slice(PRE.length);
  if (seen.has(slug) || /^request-to-share-a-skill/.test(slug)) continue; // the request form is linked from the Skill Share page
  seen.add(slug);
  const m = r.text.match(/(?:Multiple Dates )?(?:Sun|Mon|Tue|Wed|Thu|Fri|Sat), (\w{3}) (\d{2}) (.*?)(?: \/ (.*?))? (RSVP|Buy Tickets)$/);
  if (!m) { console.warn('skipped (no date):', slug); continue; }
  const [, mon, day, , place = 'Concrete Coyote', action] = m;
  const month = MON[mon];
  const date = `${month === 12 ? 2026 : 2027}-${String(month).padStart(2, '0')}-${day}`;
  if (date > LAST) continue;
  // A second listing of the same day's Citizen Science ("first-saturday-citizen-science") repeats the dated one.
  if (slug === 'first-saturday-citizen-science') continue;
  const s = series.find(([re]) => re.test(slug));
  if (!s) { console.warn('skipped (no series):', slug); continue; }
  const [, program, title, summary] = s;
  const stamp = slug.match(/-(\d{4})-(\d{2})-(\d{2})-(\d{2})-(\d{2})$/);
  // The Skill Share's later addresses carry 19:00, which contradicts its own page (mornings), so no time is shown for those.
  const fromSlug = stamp && !/^sustainability-skill-share-2027-0[2-9]/.test(slug) ? `${stamp[4]}:${stamp[5]}` : '';
  const [start, end] = known[slug] ?? [fromSlug, ''];
  const where = place === 'Location is TBD' ? 'Location to be announced' : place === '2101 Manitoba Dr' ? '2101 Manitoba Dr, Colorado Springs' : place;
  const fm = [
    `title: ${JSON.stringify(title)}`,
    `start: "${date}${start ? `T${start}` : ''}"`,
    end ? `end: "${date}T${end}"` : null,
    `where: ${JSON.stringify(where)}`,
    program ? `program: ${program}` : null,
    action === 'Buy Tickets' ? 'tickets: true' : null,
    summary ? `summary: ${JSON.stringify(summary)}` : null,
    `rsvp: "${r.href}"`,
  ].filter(Boolean).join('\n');
  const name = `${date}-${(program || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')).slice(0, 40)}`;
  let file = `${out}/${name}.md`;
  if (fs.existsSync(file)) file = `${out}/${name}-2.md`;
  fs.writeFileSync(file, `---\n${fm}\n---\n`);
  n++;
}
console.log(`${n} events written to ${out}`);
