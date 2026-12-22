// Dated rows (class start dates, GEM Nights, repair clinics, Quick Repairs days,
// and drop-off days) in order. The build leaves out what has already ended;
// the browser (public/js/site.js) hides the rest as each ends, Denver time,
// with no rebuild.
import { getCollection, type CollectionEntry } from 'astro:content';
export type Row = CollectionEntry<'dates'>['data'] & { id: string };
/** Now in Denver, as a stamp like 2026-12-22T09:30. */
export function nowStamp(): string {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Denver', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}
export const current = (until: string) => until >= nowStamp();
export async function rows(kind: Row['kind']): Promise<Row[]> {
  return (await getCollection('dates')).map((e) => ({ ...e.data, id: e.id })).filter((r) => r.kind === kind && current(r.until)).sort((a, b) => a.order - b.order || a.until.localeCompare(b.until));
}
