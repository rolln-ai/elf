// Acceptance checks from docs/art-direction.md §14 for the status sentence.
// Run: node scripts/tests/status.test.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { statusAt, weekAt } from '../../src/lib/status.ts';

const h = JSON.parse(fs.readFileSync(new URL('../../src/content/settings/hours.json', import.meta.url)));
const at = (iso) => statusAt(h, new Date(iso));
const cases = [
  ['2027-03-02T10:00:00-07:00', 'Open today until 12:30 pm', 'Open until 12:30 pm'], // Tuesday 10:00
  ['2027-03-02T13:00:00-07:00', 'Closed today. Open tomorrow at 9:30 am', 'Closed today'], // Tuesday 13:00
  ['2027-03-02T08:15:00-07:00', 'Opens today at 9:30 am', 'Opens at 9:30 am'],
  ['2027-03-05T10:00:00-07:00', 'Closed today. Open Monday at 9:30 am', 'Closed today'], // Friday 10:00
  ['2027-03-07T10:00:00-07:00', 'Closed today. Open tomorrow at 9:30 am', 'Closed today'], // Sunday
  ['2026-12-24T10:00:00-07:00', 'Closed Thursday, December 24: Christmas Day (observed). Open Monday at 9:30 am', 'Closed today'],
  ['2026-12-23T13:00:00-07:00', 'Closed today. Open Monday at 9:30 am', 'Closed today'], // skips the Dec 24 closure
  ['2026-12-02T12:29:00-07:00', 'Open today until 12:30 pm', 'Open until 12:30 pm'],
  ['2026-12-02T12:30:00-07:00', 'Closed today. Open tomorrow at 9:30 am', 'Closed today'],
];
for (const [iso, sentence, chip] of cases) {
  const s = at(iso);
  assert.equal(s.sentence, sentence, iso);
  assert.equal(s.chip, chip, iso);
}
const w = weekAt(h, new Date('2026-12-24T10:00:00-07:00'));
assert.deepEqual(w.map((d) => d.name), ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']);
assert.equal(w[3].closure, 'Christmas Day (observed)');
assert.equal(w[3].today, true);
console.log(`status: ${cases.length} cases ok`);
