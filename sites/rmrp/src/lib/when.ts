// How a date reads on the page. Event times are written as Fort Collins time
// (2027-03-13T17:00), so they are formatted as they stand, with no time zone math.
const at = (stamp: string) => new Date(`${stamp.length === 10 ? `${stamp}T12:00` : stamp}:00Z`);
const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-US', { ...o, timeZone: 'UTC' });
export const longDate = (stamp: string) => f({ year: 'numeric', month: 'long', day: 'numeric' }).format(at(stamp));
export const weekday = (stamp: string) => f({ weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }).format(at(stamp));
const clock = (stamp: string) => f({ hour: 'numeric', minute: '2-digit' }).format(at(stamp)).replace(':00', '').replace(/\s?([AP])M/, (_, x) => `${x.toLowerCase()}m`);
export const hours = (start: string, end: string) => {
  const [a, b] = [clock(start), clock(end)];
  return `${a} to ${b}`;
};
