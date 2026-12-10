// Fills docs/url-map.csv: every old address is `kept` (same path here), `301`
// to one specific page, or `410` with a reason. Nothing is sent to the home
// page as a catch-all. Run: node scripts/url-map.mjs, then node scripts/redirects.mjs
import fs from 'node:fs';
import { urlMap } from './lib/csv.mjs';

const kept = new Set(['/', '/programs', '/programs/voluntopia', '/programs/build-the-coyote', '/programs/citizen-science', '/programs/coyoetry',
  '/programs/environmental-restoration-program', '/programs/fab-lab', '/programs/music-jam', '/programs/trail-building', '/programs/yoga',
  '/creative-builders-academy', '/second-saturday-skill-share', '/projects', '/project-planning-sheet', '/sam-dunlap-wall-of-inspiration',
  '/focus-on-the-creek', '/ivywild-bear', '/calendar', '/couchella', '/donate', '/contact', '/waiver', '/lantern-parade', '/juneteenth', '/summercamps',
  '/_files/ugd/1d3d49_2220db62cf904d44a1c3fe3da90568fc.pdf', '/_files/ugd/1d3d49_497bb5a091f445598760c2b96b75f572.pdf', '/_files/ugd/1d3d49_a26ba91ecdbb48558304ee57b3f41f4e.pdf']);

// old page -> [new page, why]
const moved = {
  '/live-music': ['/concrete-coyote#stage', 'live music is the Rocky Top Main Stage section of the park page'],
  '/levitt': ['/concrete-coyote#stage', 'the 2025 Levitt vote is over; the stage it was for is on the park page'],
  '/general-7': ['/volunteer', '"Get Involved" page; its real content (volunteering, service hours, opportunities) is on Volunteer'],
  '/t-mobile': ['/volunteer', 'T-Mobile volunteer days listed Voluntopia; Volunteer has the current days'],
  '/copy-of-volunteer': ['/volunteer#internships', 'internships and artist residencies are on Volunteer (the template text is dropped)'],
  '/copy-of-projects': ['/projects#your-event', '"Bring Concrete Couch to your event" is a section of Projects'],
  '/sdwi-volunteer': ['/sam-dunlap-wall-of-inspiration', 'the wall is finished; its volunteer form goes to the project page'],
  '/couchella-volunteers': ['/couchella#volunteers', 'sign-up is a section of the Couchella page, which links to the form'],
  '/couchella-vendors': ['/couchella#vendors', 'sign-up is a section of the Couchella page, which links to the form'],
  '/couchella-artists': ['/couchella#artists', 'sign-up is a section of the Couchella page, which links to the form'],
  '/couchella-performers': ['/couchella#performers', 'sign-up is a section of the Couchella page, which links to the form'],
  '/couchella-sponsors': ['/couchella#sponsors', 'sponsor interest is a section of the Couchella page'],
  '/couchella-talent-show': ['/couchella#talent-show', 'the 2026 form is closed; the Couchella page says so'],
  '/copy-of-couchella': ['/couchella', 'older copy of the Couchella page'],
  '/copy-of-couchella-2026': ['/couchella', 'older copy of the Couchella page'],
  '/copy-of-couchella-2026-1': ['/couchella', 'older copy of the Couchella page'],
  '/event-sponsors': ['/couchella#sponsors', 'template sponsor page; sponsor interest is on the Couchella page'],
  '/events': ['/calendar', 'template events page; the real list is the calendar'],
};
const gone = {
  '/general-5': 'Wix template page ("This is a Paragraph"), never Concrete Couch content',
  '/editing-page': 'Wix template page, never Concrete Couch content',
  '/inquiry-services-page': 'Wix template page with generic copy that misspells the name',
  '/hidden': 'hidden test page',
  '/events/filmmaker-spotlight-series': 'Wix template event, never a Concrete Couch event',
  '/holiday': '2025 holiday potluck registration; the event is over',
  '/donation-thank-you-page': 'thank-you page for the Wix donation form, which stays on Wix',
  '/blog': 'the blog held only three generic posts that misspell the name and give the wrong founding year',
  '/cart-page': 'Wix store cart; the store held only placeholder products',
};
// event pages, by the start of their slug -> [new page, why]
const events = [
  [/^voluntopia/, '/programs/voluntopia', 'a Voluntopia date; the program page lists upcoming dates'],
  [/^(first|1st)-saturday-citizen-science/, '/programs/citizen-science', 'a Citizen Science date'],
  [/^dancelympics/, '/programs/dancelympics', 'a Dancelympics date'],
  [/^music-jam/, '/programs/music-jam', 'a Music Jam date'],
  [/^fab-lab/, '/programs/fab-lab', 'a FAB LAB date'],
  [/^build-the-coyote/, '/programs/build-the-coyote', 'a Build the Coyote date'],
  [/^environmental-restoration-program/, '/programs/environmental-restoration-program', 'an Environmental Restoration Program date'],
  [/^trail-building/, '/programs/trail-building', 'a Trail Building date'],
  [/^coyoetry/, '/programs/coyoetry', 'a Coyoetry date'],
  [/^(yoga-|ground-and-gather)/, '/programs/yoga', 'a Ground and Gather Yoga date'],
  [/^(sustainability-skill-share|second-saturday-|request-to-share-a-skill)/, '/second-saturday-skill-share', 'a Skill Share date or request'],
  [/^(creative-builders-|bus-roof-raise-|no-class-today-)/, '/creative-builders-academy', 'a Creative Builders Academy session'],
  [/^(community-create-sessions|mosaic-installation)/, '/volunteer', 'a volunteer session; Volunteer has the current days'],
  [/^(sam-dunlap-wall-of-inspiration|tile-making-interviewing)/, '/sam-dunlap-wall-of-inspiration', 'a Wall of Inspiration session; the wall is finished'],
  [/^focus-on-the-creek/, '/focus-on-the-creek', 'the Focus on the Creek celebration'],
  [/^(coyote-pups-camp|no-pups-camp|wait-list-for-camps|summer-camp|stem-earth-science-camp|mosaic-camp|film-camp|dino-science-camp|cooking-camp|construction-camp|claymation-camp|clay-camp|art-camp|after-camp)/, '/summercamps', 'a 2026 summer camp'],
  [/^(couchella|3-day-pass-concrete-couchella)/, '/couchella', 'a Couchella ticket or day'],
  [/^juneteenth/, '/juneteenth', 'the Juneteenth festival'],
  [/^lantern/, '/lantern-parade', 'the Lantern Parade or a lantern workshop'],
  [/^(the-nina-live|las-posadas|santacon|made-new)/, '/calendar', 'a one-off event; the calendar lists it while it is upcoming'],
];
const goneEvents = [
  [/^private-event/, 'a private event, long past'],
  [/^(uccs-dot-days|seasonal-garden-party|prism-mural|mosaic-art-workshop|local-bands-under-the-stars|helen-hunt-park-maintenance-day|gunk-live|concrete-coyote-fence-project)/, 'a one-off event that is over, with no page to carry it'],
];

const rows = urlMap();
const unknown = [];
for (const r of rows) {
  const p = r.old;
  const note = (why) => { r.notes = r.notes.replace(/;? ?status set during the build/, '').replace(/; build decides.*$/, ''); r.notes = `${why}${r.notes ? ` (${r.notes})` : ''}`; };
  if (kept.has(p)) { r.status = 'kept'; r.target = p; note('same address on the new site'); continue; }
  if (moved[p]) { r.status = '301'; r.target = moved[p][0]; note(moved[p][1]); continue; }
  if (gone[p]) { r.status = '410'; r.target = ''; note(gone[p]); continue; }
  if (/^\/(product-page|category)\//.test(p)) { r.status = '410'; r.target = ''; note('Wix store placeholder (stock products), never sold by Concrete Couch'); continue; }
  if (/^\/post\//.test(p)) { r.status = '410'; r.target = ''; note('generic blog post that misspells the name and gives the wrong founding year'); continue; }
  if (/^\/profile\//.test(p)) { r.status = '410'; r.target = ''; note('Wix member profile; member login is not carried over'); continue; }
  const m = p.match(/^\/event-details-registration\/(.+)$/);
  if (m) {
    const hit = events.find(([re]) => re.test(m[1]));
    if (hit) { r.status = '301'; r.target = hit[1]; note(hit[2]); continue; }
    const g = goneEvents.find(([re]) => re.test(m[1]));
    if (g) { r.status = '410'; r.target = ''; note(g[1]); continue; }
  }
  unknown.push(p);
}
if (unknown.length) { console.error('url-map: no rule for\n  ' + unknown.join('\n  ')); process.exit(1); }
const q = (v) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
fs.writeFileSync('docs/url-map.csv', 'old_path,status,new_path,source,notes\n' + rows.map((r) => [r.old, r.status, r.target, r.source, r.notes].map(q).join(',')).join('\n') + '\n');
const n = (s) => rows.filter((r) => r.status === s).length;
console.log(`url-map: ${rows.length} rows: ${n('kept')} kept, ${n('301')} redirected, ${n('410')} gone`);
