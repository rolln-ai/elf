// Dates are written the way the calendar writes them: "Sat, Dec 12".
const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const ML = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const D = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const parts = (iso: string) => { const [y, m, d] = iso.slice(0, 10).split('-').map(Number); return { y, m, d }; };
const utc = (iso: string) => { const { y, m, d } = parts(iso); return new Date(Date.UTC(y, m - 1, d)); };
export const chipDate = (iso: string) => { const { m, d } = parts(iso); return `${D[utc(iso).getUTCDay()]}, ${M[m - 1]} ${d}`; };
export const longDate = (iso: string) => { const { y, m, d } = parts(iso); return `${ML[m - 1]} ${d}, ${y}`; };
// "2 PM", "5:30 PM"
export const clock = (iso: string) => {
  const t = iso.slice(11, 16);
  if (!t) return '';
  const [h, m] = t.split(':').map(Number);
  return `${((h + 11) % 12) + 1}${m ? `:${String(m).padStart(2, '0')}` : ''} ${h < 12 ? 'AM' : 'PM'}`;
};
export const timeRange = (start: string, end?: string) => {
  const a = clock(start);
  if (!a) return '';
  const b = end ? clock(end) : '';
  if (!b) return a;
  // "2 to 4 PM" when both halves share AM or PM
  return a.slice(-2) === b.slice(-2) ? `${a.slice(0, -3)} to ${b}` : `${a} to ${b}`;
};
// The Monday that starts an event's week, as "Week of December 14".
export const weekOf = (iso: string) => {
  const d = utc(iso);
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return { key: d.toISOString().slice(0, 10), label: `Week of ${ML[d.getUTCMonth()]} ${d.getUTCDate()}` };
};
// Today in Colorado, as YYYY-MM-DD (the build may run in another time zone).
export const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Denver' }).format(new Date());
