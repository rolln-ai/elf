import { getCollection, type CollectionEntry } from 'astro:content';

export const YEAR = 2026;
export const MONTH_INDEX = 11; // December
export const DAYS_IN_MONTH = 31;
export const TIME_ZONE = 'America/Denver';

export type DayEntry = CollectionEntry<'days'>['data'];

export interface CalendarDoor {
  day: number;
  /** ISO date, e.g. 2026-12-01 */
  date: string;
  weekday: string;
  /** "Tuesday, December 1" */
  longDate: string;
  status: 'upcoming' | 'building' | 'published';
  entry?: DayEntry;
  href?: string;
}

const longFmt = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
});
const weekdayFmt = new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'UTC' });

export function dayHref(entry: Pick<DayEntry, 'slug'>) {
  return `/days/${entry.slug}/`;
}

export async function getDays(): Promise<DayEntry[]> {
  const all = await getCollection('days');
  const seen = new Map<number, string>();
  for (const { data } of all) {
    const prior = seen.get(data.day);
    if (prior) throw new Error(`Two entries claim December ${data.day}: ${prior} and ${data.slug}`);
    seen.set(data.day, data.slug);
  }
  return all.map((e) => e.data).sort((a, b) => a.day - b.day);
}

/** Days that get their own page (building or published). */
export async function getOpenDays() {
  return (await getDays()).filter((d) => d.status !== 'upcoming');
}

export async function getCalendar(): Promise<CalendarDoor[]> {
  const byDay = new Map((await getDays()).map((d) => [d.day, d]));
  return Array.from({ length: DAYS_IN_MONTH }, (_, i) => {
    const day = i + 1;
    const d = new Date(Date.UTC(YEAR, MONTH_INDEX, day));
    const entry = byDay.get(day);
    const status = entry?.status ?? 'upcoming';
    return {
      day,
      date: d.toISOString().slice(0, 10),
      weekday: weekdayFmt.format(d),
      longDate: longFmt.format(d),
      status,
      entry,
      href: entry && status !== 'upcoming' ? dayHref(entry) : undefined,
    };
  });
}

export function longDateFor(day: number) {
  return longFmt.format(new Date(Date.UTC(YEAR, MONTH_INDEX, day)));
}

export interface Totals {
  opened: number;
  published: number;
  tokens: number;
  usd: number;
}

export async function getTotals(): Promise<Totals> {
  const days = await getDays();
  const published = days.filter((d) => d.status === 'published');
  return {
    opened: days.filter((d) => d.status !== 'upcoming').length,
    published: published.length,
    tokens: published.reduce((n, d) => n + (d.usage?.totalTokens ?? 0), 0),
    usd: published.reduce((n, d) => n + (d.usage?.usdEquivalent ?? 0), 0),
  };
}

export const fmtInt = (n: number) => new Intl.NumberFormat('en-US').format(Math.round(n));
export const fmtUsd = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);
/** 12.3M, 840K */
export const fmtCompact = (n: number) =>
  new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(n);

/**
 * Deterministic per-day wrapping so the wall looks handmade but never
 * shuffles between builds. Returns small integers used as data attributes.
 */
export function wrapFor(day: number) {
  const h = (day * 2654435761) >>> 0;
  return {
    paper: h % 6, // six wrapping papers
    shape: (h >>> 3) % 4, // four parcel silhouettes
    tilt: ((h >>> 6) % 5) - 2, // -2..2
    bow: (h >>> 9) % 3,
  };
}
