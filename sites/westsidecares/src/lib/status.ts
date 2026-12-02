// "Is Westside CARES open?" One function, used by the header chip, the Get
// Help door, the home hours band and every service page (art-direction.md §8).
// It runs in the browser on the visitor's clock, in Denver time. The HTML
// ships the static hours ("Open Monday-Thursday, 9:30am-12:30pm"), which stay
// true if this never runs. Inputs come from the CMS (settings/hours.json).
// No imports, so the browser bundle stays tiny.

export type Day = { day: string; opens: string; closes: string };
export type Closure = { date: string; label: string };
export type HoursData = { days: Day[]; closures: Closure[] };

export type Status = {
  state: 'open' | 'before' | 'after' | 'closed' | 'closure';
  /** Full sentence: "Open today until 12:30 pm". */
  sentence: string;
  /** Header chip: "Open until 12:30 pm". */
  chip: string;
  /** Header chip under 700 px: "Open now" or "Closed now". */
  chipShort: string;
  /** 0–1 through today's open hours, while open. */
  progress?: number;
  opens?: string;
  closes?: string;
};

const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** Denver calendar date and minutes past midnight for an instant. */
export function denverParts(now: Date) {
  const f = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Denver', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', weekday: 'long' });
  const p = Object.fromEntries(f.formatToParts(now).map((x) => [x.type, x.value]));
  return { ymd: `${p.year}-${p.month}-${p.day}`, minutes: Number(p.hour) * 60 + Number(p.minute), weekday: p.weekday as string };
}

const toMin = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3, 5));
/** "09:30" → "9:30 am", "12:00" → "noon" is avoided; their copy says 12:30 pm. */
export const clock = (hhmm: string) => {
  const m = toMin(hhmm);
  const h = Math.floor(m / 60);
  const mm = String(m % 60).padStart(2, '0');
  return `${((h + 11) % 12) + 1}:${mm} ${h < 12 ? 'am' : 'pm'}`;
};
const addDays = (ymd: string, n: number) => {
  const d = new Date(ymd + 'T12:00:00Z');
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
const weekdayOf = (ymd: string) => WEEK[new Date(ymd + 'T12:00:00Z').getUTCDay()];
const longDay = (ymd: string) => {
  const d = new Date(ymd + 'T12:00:00Z');
  return `${WEEK[d.getUTCDay()]}, ${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}`;
};

/** The next day (after `ymd`) that is a service day and not a closure. */
export function nextOpening(h: HoursData, ymd: string) {
  const closed = new Set(h.closures.map((c) => c.date));
  for (let i = 1; i <= 21; i++) {
    const d = addDays(ymd, i);
    const day = h.days.find((x) => x.day === weekdayOf(d));
    if (day && !closed.has(d)) return { ymd: d, day, inDays: i };
  }
  return undefined;
}

function nextPhrase(h: HoursData, ymd: string) {
  const n = nextOpening(h, ymd);
  if (!n) return '';
  const when = n.inDays === 1 ? 'tomorrow' : n.inDays < 7 ? n.day.day : longDay(n.ymd);
  return `Open ${when} at ${clock(n.day.opens)}`;
}

export function statusAt(h: HoursData, now: Date): Status {
  const { ymd, minutes, weekday } = denverParts(now);
  const closure = h.closures.find((c) => c.date === ymd);
  const today = h.days.find((d) => d.day === weekday);
  if (closure && today) {
    const next = nextPhrase(h, ymd);
    return { state: 'closure', sentence: `Closed ${longDay(ymd)}: ${closure.label}.${next ? ' ' + next : ''}`, chip: 'Closed today', chipShort: 'Closed now' };
  }
  if (!today) {
    const next = nextPhrase(h, ymd);
    return { state: 'closed', sentence: `Closed today. ${next}`.trim(), chip: 'Closed today', chipShort: 'Closed now' };
  }
  const o = toMin(today.opens);
  const c = toMin(today.closes);
  if (minutes < o) {
    return { state: 'before', sentence: `Opens today at ${clock(today.opens)}`, chip: `Opens at ${clock(today.opens)}`, chipShort: 'Closed now', opens: today.opens, closes: today.closes };
  }
  if (minutes < c) {
    return { state: 'open', sentence: `Open today until ${clock(today.closes)}`, chip: `Open until ${clock(today.closes)}`, chipShort: 'Open now', progress: (minutes - o) / (c - o), opens: today.opens, closes: today.closes };
  }
  return { state: 'after', sentence: `Closed today. ${nextPhrase(h, ymd)}`.trim(), chip: 'Closed today', chipShort: 'Closed now', opens: today.opens, closes: today.closes };
}

/** Monday–Friday of the week containing `now`, with each day's hours or "closed". */
export function weekAt(h: HoursData, now: Date) {
  const { ymd, weekday } = denverParts(now);
  const idx = WEEK.indexOf(weekday);
  const monday = addDays(ymd, idx === 0 ? 1 : 1 - idx);
  const closed = new Map(h.closures.map((c) => [c.date, c.label]));
  return [0, 1, 2, 3, 4].map((i) => {
    const d = addDays(monday, i);
    const day = h.days.find((x) => x.day === weekdayOf(d));
    return { ymd: d, name: weekdayOf(d), today: d === ymd, day, closure: closed.get(d) };
  });
}
