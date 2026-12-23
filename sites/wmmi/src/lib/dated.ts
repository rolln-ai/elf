// Dated rows (holiday hours, closures, camps, Homeschool Days, lectures, Super
// Saturdays, the pumpkin patch) in date order. The build leaves out what has
// already ended; the browser (public/js/site.js) hides the rest as each ends,
// Denver time, with no rebuild. A row ends at 11:59 pm on its last day.
import { getCollection, type CollectionEntry } from 'astro:content';
export type Event = CollectionEntry<'events'>['data'] & { id: string; until: string };
/** Now in Denver, as a stamp like 2026-12-22T09:30. */
export function nowStamp(): string {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Denver', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}
export const current = (until: string) => until >= nowStamp();
export async function events(kinds?: Event['kind'][]): Promise<Event[]> {
  return (await getCollection('events'))
    .map((e) => ({ ...e.data, id: e.id, until: `${e.data.end || e.data.date}T23:59` }))
    .filter((r) => (!kinds || kinds.includes(r.kind)) && current(r.until))
    .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time) || a.title.localeCompare(b.title));
}
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const parts = (s: string) => { const [y, m, d] = s.split('-').map(Number); return { y, m, d, wd: new Date(Date.UTC(y, m - 1, d)).getUTCDay() }; };
/** "Tuesday, February 9, 2027", as the calendar writes a day; a range as "June 21 to 25, 2027". */
export function when(date: string, end = ''): string {
  const a = parts(date);
  if (!end) return `${DAYS[a.wd]}, ${MONTHS[a.m - 1]} ${a.d}, ${a.y}`;
  const b = parts(end);
  return a.m === b.m ? `${MONTHS[a.m - 1]} ${a.d} to ${b.d}, ${a.y}` : `${MONTHS[a.m - 1]} ${a.d} to ${MONTHS[b.m - 1]} ${b.d}, ${b.y}`;
}
export const monthOf = (date: string) => { const a = parts(date); return `${MONTHS[a.m - 1]} ${a.y}`; };
