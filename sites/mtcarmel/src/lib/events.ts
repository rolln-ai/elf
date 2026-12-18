// Every dated event with its program, in date order. The build leaves out what
// has already ended; the browser (public/js/site.js) hides the rest as each ends.
import { getCollection, type CollectionEntry } from 'astro:content';
export type Event = CollectionEntry<'events'>['data'] & { id: string; href: string; programData?: CollectionEntry<'programs'>['data'] };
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
    .map((e) => ({ ...e.data, id: e.id, href: `/event-calendar/${e.id}`, programData: programs.get(e.data.program) }))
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
/** "Mon & Wed | 8:30 to 10:00 am" reads "Mon & Wed, 8:30 to 10:00 am". */
export const schedule = (s: string) => s.replace(/\s*\|\s*/g, ', ');
