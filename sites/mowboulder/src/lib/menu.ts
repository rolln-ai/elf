// The home-delivered menu, from the CMS (src/content/menus). Build time picks
// a week to print; public/js/site.js picks the current one in the browser.
import { getCollection } from 'astro:content';
import { denverNow, DAY_SHORT, weekdayOf } from './dates';

export type Day = { date: string; dish: string; dishEs?: string; note?: string; delivery: boolean };
export async function menuMonths() {
  return (await getCollection('menus')).map((e) => e.data).sort((a, b) => a.month.localeCompare(b.month));
}
export async function allDays(): Promise<Day[]> {
  return (await menuMonths()).flatMap((m) => m.days).sort((a, b) => a.date.localeCompare(b.date));
}
const addDays = (date: string, n: number) => {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
/** Monday of the week to show for a Denver date: this week, or next week on a weekend. */
export function mondayFor(date: string): string {
  const dow = weekdayOf(date);
  return addDays(date, dow === 0 ? 1 : dow === 6 ? 2 : 1 - dow);
}
export function weekOf(days: Day[], date = denverNow().slice(0, 10)) {
  const monday = mondayFor(date);
  const dates = Array.from({ length: 5 }, (_, i) => addDays(monday, i));
  const items = dates.map((d) => days.find((x) => x.date === d)).filter((x): x is Day => !!x);
  return { monday, items };
}
export const short = (date: string) => DAY_SHORT[weekdayOf(date)];
/** The month's weeks, Monday to Friday, with blanks where a weekday has no entry. */
export function weeksOf(month: string, days: Day[]) {
  const first = `${month}-01`;
  const [y, m] = month.split('-').map(Number);
  const last = new Date(Date.UTC(y, m, 0)).toISOString().slice(0, 10);
  const weeks: { monday: string; slots: (Day | { date: string; blank: true })[] }[] = [];
  for (let monday = mondayFor(first); monday <= last; monday = addDays(monday, 7)) {
    const slots = Array.from({ length: 5 }, (_, i) => {
      const date = addDays(monday, i);
      const day = date >= first && date <= last ? days.find((d) => d.date === date) : undefined;
      return day ?? { date, blank: true as const };
    });
    if (slots.some((s) => !('blank' in s))) weeks.push({ monday, slots });
  }
  return weeks;
}
