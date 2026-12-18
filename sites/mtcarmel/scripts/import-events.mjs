// One-time import, kept as the record of how the events got into the CMS.
// Reads every upcoming event page in the crawl (docs/crawl/event-calendar__*.md
// whose row in docs/url-map.csv is "kept") and writes one file per event to
// src/content/events/, named by its old address, and one file per program to
// src/content/programs/. Each event keeps its own date, time, room, cost,
// instructor, and registration phone, read from its own page, and its own
// words, set as docs/copy-changes.md says (capitals to sentence case, dashes to
// "to" or a colon, and the line about a QR code in a flyer the site no longer
// shows cut).
// Running it again overwrites what editors have changed since, so don't, once
// Mt. Carmel edits the site.
//   node scripts/import-events.mjs
import fs from 'node:fs';
import { urlMap } from './lib/csv.mjs';

// The programs. Each field comes from the program's own event pages; the
// registration phone is the one its page names, and (719) 845-4838 where the
// page has none that dials.
const PROGRAMS = {
  zumba: { titles: ['Zumba with Penny Saeedi'], name: 'Zumba with Penny Saeedi', short: 'Zumba', weekly: true, order: 1, schedule: 'Mon & Wed | 8:30 to 10:00 am', days: 'Mon & Wed', time: '8:30 to 10:00 am', room: 'Ziccardi Hall', instructor: 'Penny Saeedi', cost: 'Free class', phone: '719-845-4873', note: '2027 Classes begin on Monday January 4th', noteUntil: '2027-01-04' },
  'qi-gong': { titles: ['Qi Gong with instructor Kay Evans'], name: 'Qi Gong with instructor Kay Evans', short: 'Qi Gong', weekly: true, order: 2, summary: 'Moving meditation and breathing with focus on flow through the seasons', schedule: 'Tuesday mornings | 10:00 to 11:00 am', days: 'Tuesday mornings', time: '10:00 to 11:00 am', room: 'Ziccardi Hall', instructor: 'Kay Evans', cost: 'Free class', phone: '719-845-4873', note: '2027 classes begin on January 5th', noteUntil: '2027-01-05' },
  yoga: { titles: ['Yoga - Santosha - Finding your practice'], name: 'Yoga, Santosha, Finding your practice', short: 'Yoga', weekly: true, order: 3, summary: 'A yoga practice for everyday life. Explore balance, strength, flexibility, and contentment', schedule: 'Thursdays | 9:00 to 10:00 am', days: 'Thursdays', time: '9:00 to 10:00 am', room: 'Ziccardi Hall', instructor: 'Dianna Morefield', cost: 'Free class', phone: '719-845-4838' },
  pilates: { titles: ['Mat Pilates Class'], name: 'Mat Pilates Class', order: 4, summary: 'Please bring your own mat.', schedule: 'Mondays: 5:15 to 6:15 pm\nFridays: 2:00 to 3:00 pm', room: 'Ziccardi Hall', instructor: 'Siobhan McCann', cost: '', phone: '719-845-4873', note: 'January 4th to February 12th' },
  strings: { titles: ['Ziccardi Strings Youth Orchestra 2027'], name: 'Ziccardi Strings Youth Orchestra 2027', order: 5, summary: 'For ages 9-18', schedule: 'Starting January 13, 2027 | 5:30-8:00 pm', room: 'Ziccardi Hall', instructor: 'Samantha Montoya', cost: 'Free program', phone: '719-845-4838' },
  diabetes: { titles: ['Diabetes Education'], name: 'Diabetes Education', order: 6, summary: 'Please plan to attend both days.', schedule: 'Friday March 12th & Saturday, March 13th | 10:00 am to 1:00 pm', room: 'Emily’s Café', instructor: 'Jennifer DeGroot', cost: 'Free program', phone: '719-845-4838' },
  rest: { titles: ['Rest Gathering for Caregivers'], name: 'Rest Gathering for Caregivers', order: 7, summary: 'Come exactly as you are. Leave feeling like yourself again.', schedule: 'Friday | February 12, 2027 | 10:00 am to 12:00 pm', room: 'Ziccardi Hall', instructor: 'Jenn Allen', cost: 'Free program', phone: '719-845-4873' },
  veterans: { titles: ["Veteran's Paint & Social"], name: "Veteran's Paint & Social", order: 8, summary: '(open to Veterans plus one guest)', schedule: 'Thursday | February 18th | 4:00 to 6:00 pm', room: 'Garden Room', instructor: '', cost: 'Free class', phone: '719-845-4838' },
  toddler: { titles: ['Toddler & Me Paint Class'], name: 'Toddler & Me Paint Class', order: 9, schedule: 'Saturday | February 6, 2027 | 1:00 to 2:00 pm', room: 'Garden Room', instructor: '', cost: 'Free class', phone: '719-845-4838' },
  'paint-sip': { titles: ['Paint & Sip in the Garden Room'], name: 'Paint & Sip in the Garden Room', order: 10, summary: 'Relax and sip on a glass of wine (or beer) while learning to paint.', schedule: 'Thursday | February 11, 2027 | 5:00 to 7:00 pm', room: 'Garden Room', instructor: '', cost: '$20 per person', phone: '719-845-4838' },
  'mah-jongg': { titles: ['Mah Jongg Class', 'Mah Jongg Class (2-day Class for beginners)'], name: 'Mah Jongg Class (2-day Class for beginners)', order: 11, summary: 'Please plan to attend both days | All ages welcome', schedule: 'Wednesday, January 20th & Friday, January 22nd | 1:00 to 3:00 pm', room: 'Emily’s Café', instructor: '', cost: 'Free class', phone: '719-845-4873' },
  doormat: { titles: ["Valentine's Doormat Painting"], name: "Valentine's Doormat Painting", order: 12, summary: 'Supplies provided | Registration is required', schedule: 'Thursday | January 28th | 5:15-6:45 pm', room: 'Garden Room', instructor: '', cost: 'Free class', phone: '719-845-4873' },
  poultry: { titles: ['Poultry Basics Class'], name: 'Poultry Basics Class', order: 13, schedule: 'Saturday | February 20, 2027 | 10:00 am to 12:00 pm', room: 'Garden Room', instructor: '', cost: '', phone: '719-845-4838' },
  escape: { titles: ['2026 Christmas Escape'], name: '2026 Christmas Escape', order: 14, summary: 'Buddy the Elf needs your help to save Christmas!', schedule: '', room: '', instructor: '', cost: 'Free program', phone: '719-845-4873' },
};
const programOf = (title) => Object.entries(PROGRAMS).find(([, p]) => p.titles.includes(title))?.[0];

// Words Squarespace set in capitals that keep a capital in sentence case.
const PROPER = ['Ziccardi Hall', 'Garden Room', 'Mt. Carmel', 'Penny Saeedi', 'Kay Evans', 'Siobhan McCann', 'Mon', 'Wed', 'Tuesday', 'Thursday', 'Friday', 'Saturday', 'Monday', 'Wednesday', 'Sunday', 'January', 'February', 'March', 'QR'];
const fix = (run) => PROPER.reduce((s, p) => s.replace(new RegExp(`\\b${p.replace(/[.&]/g, (c) => `\\${c}`)}\\b`, 'gi'), p), run.toLowerCase());
// A run of words all in capitals (two letters or more) becomes lower case, with
// a capital where the run starts a line, a sentence, or a part after "|", and on
// the names above. "CO" and the "AM" and "PM" of a time are left alone.
const CAPS = /(?<![A-Za-z])(?!(?:CO|AM|PM)\b)[A-Z][A-Z'’.&]+(?:[ ]+(?!(?:CO|AM|PM)\b)(?:[A-Z][A-Z'’.&]*|&|\d+[A-Z]*))*(?![a-z])/g;
function sentenceCase(line) {
  return line.replace(CAPS, (run, at) => {
    const out = fix(run);
    const before = line.slice(0, at);
    return /(^|[.!?|]\s*|^\()$/.test(before) ? out[0].toUpperCase() + out.slice(1) : out;
  }).replace(/\b(\d{1,2}:\d{2}) ?(AM|PM)\b/g, (m, t, ap) => `${t} ${ap.toLowerCase()}`);
}
// Their dashes, set as the house rules say. Each kind is listed in docs/copy-changes.md.
function dashes(line) {
  return line
    .replace(/(\d(?::\d\d)?(?: ?[ap]m)?) - (\d)/gi, '$1 to $2')
    .replace(/(\d(?:st|nd|rd|th)) - ([A-Z])/g, '$1 to $2')
    .replace(/^(Mondays|Fridays) - /, '$1: ')
    .replace(/(Wednesday|Friday) - (January)/g, '$1, $2')
    .replace(/ — /g, ', ');
}
const tidy = (l) => dashes(sentenceCase(l.trim().replace(/\s*Scan the QR [Cc]ode[^.]*\.\s*$/, '')))
  .replace(/^\+/, '- ');

function parse(file) {
  const t = fs.readFileSync(file, 'utf8');
  const title = /^# (.+)$/m.exec(t)[1].trim();
  const [, date] = /^- ((?:Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day, \w+ \d+, \d{4})$/m.exec(t);
  const [, a, b] = /^- (\d{1,2}:\d{2}\s?[AP]M)\s+(\d{1,2}:\d{2}\s?[AP]M)$/m.exec(t.replace(/ /g, ' '));
  const day = new Date(`${date.replace(/^\w+, /, '')} 12:00 UTC`).toISOString().slice(0, 10);
  const clock = (s) => { const [, h, m, ap] = /(\d+):(\d+)\s?([AP])M/.exec(s); return `${String((Number(h) % 12) + (ap === 'P' ? 12 : 0)).padStart(2, '0')}:${m}`; };
  let body = t.split('- Google Calendar  ICS')[1].split('0 Likes')[0];
  const blocks = body.split(/^### .+$/m).map((x) => x.trim()).filter(Boolean);
  body = blocks.at(-1); // Mah Jongg repeats its first lines under a second heading
  const lines = body.split('\n').map((l) => l.trim()).filter((l) => l && !/^!\[/.test(l)).map(tidy).filter(Boolean);
  return { title, start: `${day}T${clock(a)}`, end: `${day}T${clock(b)}`, lines };
}
const q = (s) => JSON.stringify(s);
fs.rmSync('src/content/events', { recursive: true, force: true });
fs.rmSync('src/content/programs', { recursive: true, force: true });
fs.mkdirSync('src/content/events', { recursive: true });
fs.mkdirSync('src/content/programs', { recursive: true });
let n = 0;
for (const row of urlMap()) {
  if (row.status !== 'kept' || !row.old.startsWith('/event-calendar/')) continue;
  const slug = row.old.split('/').pop();
  const e = parse(`docs/crawl/event-calendar__${slug}.md`);
  const id = programOf(e.title);
  if (!id) throw new Error(`no program for ${e.title}`);
  const p = PROGRAMS[id];
  const title = e.title === 'Yoga - Santosha - Finding your practice' ? p.name : e.title;
  const front = [`title: ${q(title)}`, `program: ${id}`, `start: ${e.start}`, `end: ${e.end}`, `room: ${q(p.room)}`, `instructor: ${q(p.instructor)}`, `cost: ${q(p.cost)}`, `phone: ${q(p.phone)}`];
  fs.writeFileSync(`src/content/events/${slug}.md`, `---\n${front.join('\n')}\n---\n${e.lines.join('\n\n')}\n`);
  n++;
}
for (const [id, p] of Object.entries(PROGRAMS)) {
  const front = { name: p.name, short: p.short ?? '', order: p.order, weekly: !!p.weekly, summary: p.summary ?? '', schedule: p.schedule, room: p.room, instructor: p.instructor, cost: p.cost, phone: p.phone, note: p.note ?? '', noteUntil: p.noteUntil ?? '' };
  fs.writeFileSync(`src/content/programs/${id}.md`, `---\n${Object.entries(front).map(([k, v]) => `${k}: ${typeof v === 'string' ? q(v) : v}`).join('\n')}\n---\n`);
}
console.log(`import-events: ${n} events, ${Object.keys(PROGRAMS).length} programs`);
