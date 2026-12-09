// One-time import: staff and board from the crawl (docs/crawl) into
// src/content/settings/*.json. Bios are Roice-Hurst's own words.
import fs from 'node:fs';
import { tidy } from './lib/text.mjs';
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
function people(file, board) {
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  const out = []; let cur = null;
  for (const l of lines) {
    let m;
    if ((m = l.match(/^# (.+)$/)) && !/Roice-Hurst Humane Society$|Meet The Team|Board of Directors$|^Board (Director|Treasurer|Secretary)/.test(m[1])) {
      let name = m[1].trim(), role = '';
      const r = name.match(/^(.*?) (Board (?:Vice Chair|Director|Chair))$/);
      if (r) { name = r[1]; role = r[2]; }
      const [person, pet] = name.split(' & ');
      cur = { id: slug(person.replace(/, RVT|^Dr\. /g, '')), name: person, pet: pet || '', role, bio: [] };
      out.push(cur);
    } else if (cur && (m = l.match(/^#{1,3} (.+)$/)) && !cur.role) cur.role = m[1].trim();
    else if (cur && (m = l.match(/^#### (.+)$/))) cur.bio.push(tidy(m[1]));
  }
  return out.filter((p) => board || p.role);
}
const staff = people('docs/crawl/about__staff.md', false);
const photos = { 'zebulon-miracle': 'zebulon-and-juniper', 'leigh-ashman': 'leigh-and-rune', 'amber-dawson': 'amber-and-big-rufus', 'caitlyn-murphy': 'caitlyn-and-spoinkey', 'aubrey-romero': 'aubrey-and-andy', 'killian-odom': 'killian-and-cypher' };
// The pet stands on the left in these photos, so the name tag leads with the pet.
const petFirst = new Set(['amber-dawson', 'aubrey-romero']);
for (const p of staff) { if (photos[p.id]) p.photo = photos[p.id]; if (petFirst.has(p.id)) p.petFirst = true; }
fs.writeFileSync('src/content/settings/staff.json', JSON.stringify({ people: staff }, null, 2) + '\n');
const board = people('docs/crawl/about__board.md', true).filter((p) => p.name !== 'Now accepting applications for new directors!');
fs.writeFileSync('src/content/settings/board.json', JSON.stringify({ people: board.map(({ pet, ...p }) => p) }, null, 2) + '\n');
console.log(staff.map((p) => `${p.id}: ${p.name} & ${p.pet} | ${p.role} | ${p.bio.length}`).join('\n'));
console.log(board.map((p) => `${p.id}: ${p.name} | ${p.role} | ${p.bio.length}`).join('\n'));
