// Event times are Denver wall-clock times, written 2027-01-01T09:00.
// Nothing here uses the build machine's time zone.
const ZONE = 'America/Denver';
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/** The time in Denver right now, as 2026-12-11T14:05. Compares as text with event times. */
export function denverNow(at: Date = new Date()): string {
  const p: Record<string, string> = {};
  for (const part of new Intl.DateTimeFormat('en-US', { timeZone: ZONE, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(at)) p[part.type] = part.value;
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}

const parts = (stamp: string) => {
  const [date, time = '00:00'] = stamp.split('T');
  const [y, m, d] = date.split('-').map(Number);
  const [h, min] = time.split(':').map(Number);
  return { y, m, d, h, min, weekday: new Date(Date.UTC(y, m - 1, d)).getUTCDay() };
};

/** "Friday, January 1, 2027" */
export function longDate(stamp: string): string {
  const { y, m, d, weekday } = parts(stamp);
  return `${DAYS[weekday]}, ${MONTHS[m - 1]} ${d}, ${y}`;
}
/** "January 1" */
export function shortDate(stamp: string): string {
  const { m, d } = parts(stamp);
  return `${MONTHS[m - 1]} ${d}`;
}
/** "9 a.m.", "2:30 p.m.", or "noon" */
export function timeOf(stamp: string): string {
  const { h, min } = parts(stamp);
  if (h === 12 && min === 0) return 'noon';
  return `${h % 12 === 0 ? 12 : h % 12}${min ? `:${String(min).padStart(2, '0')}` : ''} ${h < 12 ? 'a.m.' : 'p.m.'}`;
}
export const hasTime = (stamp: string) => /T\d{2}:\d{2}$/.test(stamp) && !/T23:59$/.test(stamp);
/** When an entry leaves the page: its end, or the end of its start day. */
export const until = (start: string | undefined, end?: string) => {
  if (end) return /T/.test(end) ? end : `${end}T23:59`;
  return `${(start ?? '').slice(0, 10)}T23:59`;
};
/** "January 1, 2027" */
export function fullDate(stamp: string): string {
  const { y, m, d } = parts(stamp);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}
/** How an event's date reads: one day with times, a run of days, or "Through ..." with no start. */
export function when(start: string | undefined, end: string | undefined): string {
  if (!start) return end ? `Through ${fullDate(end)}` : '';
  const sameDay = !end || end.slice(0, 10) === start.slice(0, 10);
  if (sameDay) {
    const day = longDate(start);
    if (!hasTime(start)) return day;
    return end && hasTime(end) ? `${day}, ${timeOf(start)} to ${timeOf(end)}` : `${day}, ${timeOf(start)}`;
  }
  const sy = start.slice(0, 4), ey = end!.slice(0, 4);
  return sy === ey ? `${shortDate(start)} to ${fullDate(end!)}` : `${fullDate(start)} to ${fullDate(end!)}`;
}
/** "December 2026" from "2026-12". */
export const monthName = (ym: string) => `${MONTHS[Number(ym.slice(5, 7)) - 1]} ${ym.slice(0, 4)}`;
export const DAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const weekdayOf = (date: string) => parts(date).weekday;
