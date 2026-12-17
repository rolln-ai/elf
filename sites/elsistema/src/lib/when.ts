// How a date reads on the page. Event times are written as Denver time
// (2027-02-06T09:00), so they are formatted as they stand, with no time zone math.
const at = (stamp: string) => new Date(`${stamp}:00Z`);
const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-US', { ...o, timeZone: 'UTC' });
const month = (s: string) => f({ month: 'long' }).format(at(s));
const day = (s: string) => Number(s.slice(8, 10));
const year = (s: string) => s.slice(0, 4);
export const weekday = (s: string) => f({ weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }).format(at(s));
const long = (s: string) => `${month(s)} ${day(s)}, ${year(s)}`;
/** "Saturday, February 6, 2027", "July 12-17, 2027", or "December 21, 2026 to January 4, 2027". */
export const days = (start: string, end: string): string =>
  start.slice(0, 10) === end.slice(0, 10) ? weekday(start)
    : start.slice(0, 7) === end.slice(0, 7) ? `${month(start)} ${day(start)}-${day(end)}, ${year(start)}`
      : `${long(start)} to ${long(end)}`;
const clock = (s: string) => f({ hour: 'numeric', minute: '2-digit' }).format(at(s)).replace(/\s/g, ' ');
/** "9:00 AM to 12:00 PM", for an event that starts and ends on one day. */
export const hours = (start: string, end: string): string => (start.slice(0, 10) === end.slice(0, 10) ? `${clock(start)} to ${clock(end)}` : '');
