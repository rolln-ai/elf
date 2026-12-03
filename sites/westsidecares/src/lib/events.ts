// Events: upcoming until they end, then listed under "Past events". The
// split happens at build time and again in the browser (src/scripts/site.ts
// hides an upcoming event once its end time passes), so a past event never
// lingers between deploys.
import { getCollection, type CollectionEntry } from 'astro:content';
import { TZ } from './data';

export type Ev = CollectionEntry<'events'>;

/** When an event stops being upcoming: its end, or 12 hours after it starts. */
export const endOf = (e: Ev) => e.data.end ?? new Date(e.data.start.getTime() + 12 * 3600 * 1000);

export async function splitEvents(now = new Date()) {
  const all = await getCollection('events');
  const upcoming = all.filter((e) => endOf(e) >= now).sort((a, b) => +a.data.start - +b.data.start);
  const past = all.filter((e) => endOf(e) < now).sort((a, b) => +b.data.start - +a.data.start);
  return { upcoming, past };
}

const fmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-US', { timeZone: TZ, ...o });
export const eventDate = (e: Ev) =>
  e.data.approximateDate ? fmt({ year: 'numeric' }).format(e.data.start) : fmt({ weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(e.data.start);
export const eventTime = (e: Ev) => {
  if (e.data.approximateDate) return '';
  const t = fmt({ hour: 'numeric', minute: '2-digit' });
  return e.data.end ? `${t.format(e.data.start)} – ${t.format(e.data.end)}` : t.format(e.data.start);
};
