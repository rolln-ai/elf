// How a date reads on the page. Times are written as Colorado Springs time
// (2027-02-06T09:00), and formatted as they stand. For the browser, which
// hides an event once it ends, each also gets its offset from UTC, worked out
// for that day (Mountain Standard or Daylight Time).
const at = (stamp: string) => new Date(stamp.length === 10 ? `${stamp}T00:00:00Z` : `${stamp}:00Z`);
const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-US', { ...o, timeZone: 'UTC' });
export const weekdayName = (s: string) => f({ weekday: 'long' }).format(at(s));
export const monthDay = (s: string) => f({ month: 'short', day: 'numeric' }).format(at(s));
export const longDate = (s: string) => f({ month: 'long', day: 'numeric', year: 'numeric' }).format(at(s));
export const fullDate = (s: string) => `${weekdayName(s)}, ${longDate(s)}`;
export const monthYear = (s: string) => f({ month: 'long', year: 'numeric' }).format(at(s));
const clock = (s: string) => {
  const [h, m] = s.slice(11, 16).split(':').map(Number);
  if (h === 12 && m === 0) return 'noon';
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')}`;
};
const half = (s: string) => (Number(s.slice(11, 13)) < 12 ? 'am' : 'pm');
/** "5:30 to 8:00 pm", "10:00 am to noon", or "10:00 am to 1:00 pm". */
export function hours(start: string, end: string): string {
  const a = clock(start), b = clock(end);
  if (b === 'noon') return `${a} am to noon`;
  if (a === 'noon') return `noon to ${b} pm`;
  return half(start) === half(end) ? `${a} to ${b} ${half(end)}` : `${a} ${half(start)} to ${b} ${half(end)}`;
}
const denver = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Denver', timeZoneName: 'longOffset' });
/** 2027-01-13T20:00 to "2027-01-13T20:00:00-07:00", the moment the browser compares with now. */
export function moment(stamp: string): string {
  const guess = new Date(`${stamp}:00-07:00`);
  const name = denver.formatToParts(guess).find((p) => p.type === 'timeZoneName')?.value ?? 'GMT-07:00';
  return `${stamp}:00${name.replace('GMT', '') || '+00:00'}`;
}
