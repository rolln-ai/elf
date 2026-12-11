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
/** "9 am", "2:30 pm", or "noon" */
export function timeOf(stamp: string): string {
  const { h, min } = parts(stamp);
  if (h === 12 && min === 0) return 'noon';
  return `${h % 12 === 0 ? 12 : h % 12}${min ? `:${String(min).padStart(2, '0')}` : ''} ${h < 12 ? 'am' : 'pm'}`;
}
/** "9 am to 9:30 am", or "6 pm" when there is no end. */
export const timeSpan = (start: string, end?: string) => (end ? `${timeOf(start)} to ${timeOf(end)}` : timeOf(start));
/** When an entry leaves the page: its end, or the end of its day. */
export const until = (start: string, end?: string) => end ?? `${start.slice(0, 10)}T23:59`;
