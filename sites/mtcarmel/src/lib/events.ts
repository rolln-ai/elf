// Every dated event with its program, in date order. The build leaves out what
// has already ended; the browser (public/js/site.js) hides the rest as each ends.
import { getCollection, type CollectionEntry } from 'astro:content';
export type Event = CollectionEntry<'events'>['data'] & { id: string; href: string; programData?: CollectionEntry<'programs'>['data']; /** Its page says more than its title. */ page: boolean };
export type Program = CollectionEntry<'programs'>['data'] & { id: string; dates: Event[] };

/** Now in Trinidad, as a stamp like 2026-12-18T09:30. */
export function nowStamp(): string {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Denver', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}
// Every event has a page at its own address, ended or not (the browser marks it ended).
export async function allEvents(): Promise<Event[]> {
  const programs = new Map((await getCollection('programs')).map((p) => [p.id, p.data]));
  return (await getCollection('events'))
    .map((e) => ({ ...e.data, id: e.id, href: `/event-calendar/${e.id}`, programData: programs.get(e.data.program), page: !!e.body?.trim() || e.data.call || !!e.data.full }))
    .sort((a, b) => a.start.localeCompare(b.start) || a.title.localeCompare(b.title));
}
export async function upcoming(): Promise<Event[]> {
  const now = nowStamp();
  return (await allEvents()).filter((e) => e.end >= now);
}
export async function programs(): Promise<Program[]> {
  const events = await upcoming();
  return (await getCollection('programs'))
    .map((p) => ({ ...p.data, id: p.id, dates: events.filter((e) => e.program === p.id) }))
    .filter((p) => p.dates.length)
    .sort((a, b) => a.order - b.order);
}
/** The same choice the browser makes: the first `max` left, one per program. */
export function firstOfEach(events: Event[], max: number): Set<Event> {
  const seen = new Set<string>(), out = new Set<Event>();
  for (const e of events) { if (out.size >= max) break; if (seen.has(e.program)) continue; seen.add(e.program); out.add(e); }
  return out;
}
/** One row of the calendar: an event, or a run of entries with the same title at
 * the same hours on following days (Happy Holidays! six days running), or the
 * same date listed twice. The row shows the run's dates and leaves after its last. */
export interface Run { first: Event; last: Event; events: Event[] }
const day = (s: string) => Date.parse(`${s.slice(0, 10)}T00:00Z`) / 864e5;
export function runs(events: Event[]): Run[] {
  const out: Run[] = [];
  for (const e of events) {
    const r = out.at(-1);
    const same = r && r.last.title === e.title && r.last.start.slice(11) === e.start.slice(11) && r.last.end.slice(11) === e.end.slice(11) && day(e.start) - day(r.last.start) <= 1;
    if (same) { r.last = e; r.events.push(e); } else out.push({ first: e, last: e, events: [e] });
  }
  return out;
}
/** "Dec 21", "Dec 21 to 26", or "Dec 30 to Jan 2". */
export function span(r: Run, monthDay: (s: string) => string): string {
  const a = monthDay(r.first.start), b = monthDay(r.last.start);
  if (a === b) return a;
  return a.split(' ')[0] === b.split(' ')[0] ? `${a} to ${b.split(' ')[1]}` : `${a} to ${b}`;
}

/** "Mon & Wed | 8:30 to 10:00 am" reads "Mon & Wed, 8:30 to 10:00 am". */
export const schedule = (s: string) => s.replace(/\s*\|\s*/g, ', ');
