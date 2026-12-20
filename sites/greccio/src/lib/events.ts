// Every dated event, in date order. The build leaves out what has already
// ended; the browser (public/js/site.js) hides the rest as each ends, with no rebuild.
import { getCollection, type CollectionEntry } from 'astro:content';
export type Event = CollectionEntry<'events'>['data'] & { id: string; body?: string };
/** Now in Colorado Springs, as a stamp like 2026-12-19T09:30. */
export function nowStamp(): string {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Denver', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}
export async function allEvents(): Promise<Event[]> {
  return (await getCollection('events')).map((e) => ({ ...e.data, id: e.id, body: e.body })).sort((a, b) => a.start.localeCompare(b.start) || a.title.localeCompare(b.title));
}
export const upcoming = async () => { const now = nowStamp(); return (await allEvents()).filter((e) => e.end >= now); };
