// Moves the browser's clock and checks what the date-driven parts show.
//   node scripts/check-dates.mjs [base-url]
// 1. Tour dates that have ended hide themselves without a rebuild, and the
//    "no dates" line shows once none are left.
// 2. The Day Center hours follow Denver's day: an ordinary Friday, the third
//    Wednesday of the month (noon close), and a Sunday.
// Exits 1 if anything is wrong.
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const base = (process.argv[2] || 'http://localhost:41110').replace(/\/$/, '');
const browser = await chromium.launch({ channel: 'chrome' });
let bad = 0;
const check = (ok, text) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${text}`); if (!ok) bad++; };
const at = async (iso, path, fn) => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, timezoneId: 'America/Denver', reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.clock.install({ time: new Date(iso) });
  await page.goto(base + path, { waitUntil: 'load' });
  await page.waitForTimeout(150);
  const got = await fn(page);
  await ctx.close();
  return got;
};
const tours = (page) => page.evaluate(() => {
  const box = document.querySelector('[data-dates]');
  const shown = [...box.querySelectorAll('li[data-until]')].filter((li) => !li.hidden && getComputedStyle(li).display !== 'none');
  const none = box.querySelector('[data-dates-none]');
  return { built: box.querySelectorAll('li[data-until]').length, shown: shown.length, first: shown[0]?.querySelector('.when')?.textContent.trim() || '', none: !none.hidden && getComputedStyle(none).display !== 'none' };
});
const today = (page) => page.evaluate(() => ({
  label: document.querySelector('[data-today-label]')?.textContent.trim(),
  hours: document.querySelector('[data-today-hours]')?.textContent.trim(),
  flagged: [...document.querySelectorAll('.sign tr.is-today')].map((tr) => tr.querySelector('th')?.textContent.replace(/\s+/g, ' ').trim()),
}));

// 1. tours
let t = await at('2026-12-11T10:00:00-07:00', '/events/sfc-tour/', tours);
check(t.built > 0 && t.shown === t.built && !t.none, `today: all ${t.built} built tour dates show, first is ${t.first}`);
const built = t.built;
t = await at('2027-01-02T08:00:00-07:00', '/events/sfc-tour/', tours);
check(t.shown === built - 2 && /February 5, 2027/.test(t.first) && !t.none, `January 2, 2027: the two January 1 tours are hidden, ${t.shown} left, first is ${t.first}`);
t = await at('2027-01-01T09:10:00-07:00', '/events/sfc-tour/', tours);
check(t.shown === built && /January 1, 2027/.test(t.first), `January 1, 2027, 9:10 am: the 9 am tour still shows while it runs (${t.shown} shown)`);
t = await at('2027-07-01T08:00:00-06:00', '/events/sfc-tour/', tours);
check(t.shown === 0 && t.none, `July 1, 2027: no tour dates show (${t.shown}) and the "no dates" line is ${t.none ? 'shown' : 'hidden'}`);
t = await at('2027-07-01T08:00:00-06:00', '/events/', tours);
check(t.shown === 0 && t.none, `July 1, 2027, /events/: no dates show and the "no dates" line is ${t.none ? 'shown' : 'hidden'}`);

// 2. hours
let h = await at('2026-12-11T10:00:00-07:00', '/', today);
check(/Friday/.test(h.label) && h.hours === '7 am to 3 pm' && h.flagged.length === 1 && /Friday/.test(h.flagged[0]), `Friday, December 11, 2026: "${h.label}", ${h.hours}; marked row: ${h.flagged.join(' | ')}`);
h = await at('2026-12-16T10:00:00-07:00', '/', today);
check(/Wednesday/.test(h.label) && h.hours === '7 am to noon' && h.flagged.length === 1 && /Wednesday/.test(h.flagged[0]), `third Wednesday, December 16, 2026: "${h.label}", ${h.hours}; marked row: ${h.flagged.join(' | ')}`);
h = await at('2026-12-09T10:00:00-07:00', '/', today);
check(/Wednesday/.test(h.label) && h.hours === '7 am to 1 pm', `second Wednesday, December 9, 2026: "${h.label}", ${h.hours}`);
h = await at('2026-12-13T10:00:00-07:00', '/', today);
check(/Sunday/.test(h.label) && h.hours === '7 am to 2 pm' && /Sunday/.test(h.flagged[0] || ''), `Sunday, December 13, 2026: "${h.label}", ${h.hours}; marked row: ${h.flagged.join(' | ')}`);
// 11:30 pm Thursday in Denver is already Friday in UTC: the page must still say Thursday.
h = await at('2026-12-10T23:30:00-07:00', '/', today);
check(/Thursday/.test(h.label), `Thursday 11:30 pm in Denver (Friday in UTC): "${h.label}"`);

await browser.close();
console.log(bad ? `${bad} date check(s) failed` : 'date checks pass');
process.exit(bad ? 1 : 0);
