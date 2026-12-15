// Checks, in a browser, that events mark themselves past by date with no
// rebuild, and that the phone menu works from the keyboard. The clock is set
// with ?date=, which public/js/site.js honors on preview hosts only.
//   node scripts/check-dates.mjs [base-url]      (default http://localhost:41151)
// For every event in src/content/events it loads the Events page, the home
// page, and the event's own page on the day before it ends and the day after:
//   - before: it is under Upcoming Events, not under Past Events, and its
//     page does not say it has passed;
//   - after: it is under Past Events only, and its page says it has passed;
//   - the home page strip shows the next event that has not ended, and is
//     gone when none is left;
//   - with no upcoming event the Events page says so.
// It also reads site.js and checks that ?date= is refused on lapuentehome.org.
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import fs from 'node:fs';
const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const base = (process.argv[2] || 'http://localhost:41151').replace(/\/$/, '');
let bad = 0, n = 0;
const check = (ok, what) => { n++; if (!ok) { bad++; console.log('FAIL ' + what); } };

const events = fs.readdirSync('src/content/events').filter((f) => f.endsWith('.json')).map((f) => ({ id: f.slice(0, -5), ...JSON.parse(fs.readFileSync(`src/content/events/${f}`, 'utf8')) }));
const until = (e) => (e.end ? (e.end.includes('T') ? e.end : `${e.end}T23:59`) : `${e.start.slice(0, 10)}T23:59`);
const day = (stamp, add) => { const d = new Date(`${stamp.slice(0, 10)}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + add); return d.toISOString().slice(0, 10); };

const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Denver' }).format(new Date()) + 'T00:00';
const browser = await chromium.launch({ channel: 'chrome' });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, timezoneId: 'Asia/Tokyo' }); // not Denver, on purpose
const page = await ctx.newPage();
const lists = async (date) => {
  await page.goto(`${base}/about-us/events?date=${date}`, { waitUntil: 'load' });
  return page.evaluate(() => {
    const seen = (el) => !!el && el.getClientRects().length > 0;
    const titles = (id) => [...document.querySelectorAll(`#${id} [data-event]`)].filter(seen).map((li) => li.querySelector('h3').textContent.trim());
    return { upcoming: titles('upcoming'), past: seen(document.querySelector('#past')) ? titles('past') : [], none: seen(document.querySelector('[data-events-none]')) };
  });
};
const passed = async (id, date) => {
  await page.goto(`${base}/event/${id}?date=${date}`, { waitUntil: 'load' });
  return page.evaluate(() => { const el = document.querySelector('.past-note'); return !!el && el.getClientRects().length > 0; });
};
const strip = async (date) => {
  await page.goto(`${base}/?date=${date}`, { waitUntil: 'load' });
  return page.evaluate(() => [...document.querySelectorAll('.event-strip [data-event]')].filter((el) => el.getClientRects().length > 0).map((el) => el.querySelector('h2').textContent.trim()));
};
for (const e of events) {
  const before = day(until(e), -1), after = day(until(e), 1);
  const b = await lists(before), a = await lists(after);
  check(b.upcoming.includes(e.title) && !b.past.includes(e.title), `${e.id}: on ${before} it should be upcoming, not past (upcoming: ${b.upcoming.join(' | ')}; past: ${b.past.join(' | ')})`);
  check(!a.upcoming.includes(e.title) && a.past.includes(e.title), `${e.id}: on ${after} it should be past, not upcoming`);
  check(!(await passed(e.id, before)), `${e.id}: its page says it has passed on ${before}`);
  check(await passed(e.id, after), `${e.id}: its page does not say it has passed on ${after}`);
  // The strip is built with the events that had not ended at build time.
  if (until(e) >= today) {
    const s = await strip(before);
    check(s.includes(e.title), `${e.id}: the home page strip on ${before} should list it (it shows: ${s.join(' | ') || 'nothing'})`);
    check(!(await strip(after)).includes(e.title), `${e.id}: the home page strip on ${after} should not list it`);
  }
}
const last = events.map(until).sort().pop();
const end = await lists(day(last, 2));
check(end.upcoming.length === 0 && end.none, `after the last event the Events page should say none is upcoming`);
check(end.past.length === events.length, `after the last event all ${events.length} events should be under Past Events (${end.past.length} are)`);
check((await strip(day(last, 2))).length === 0, 'after the last event the home page strip should be gone');
const stripGone = await page.evaluate(() => { const s = document.querySelector('.event-strip'); return !s || s.getClientRects().length === 0; });
check(stripGone, 'after the last event the strip should take no space');

// ?date= must never work on La Puente's own domain.
const js = fs.readFileSync('public/js/site.js', 'utf8');
const m = js.match(/var PREVIEW = (\/.*\/i?)\.test\(location\.hostname\)/);
const re = m && new Function(`return ${m[1]}`)();
const ok = re && ['lapuente.elf.rolln.ai', 'elf-lapuente.vercel.app', 'localhost'].every((h) => re.test(h)) && ['lapuentehome.org', 'www.lapuentehome.org', 'lapuentehome.org.evil.example', 'elf.rolln.ai.evil.example'].every((h) => !re.test(h));
check(!!ok, '?date= must work on preview hosts only');

// The phone menu, from the keyboard.
{
  const phone = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const p = await phone.newPage();
  await p.goto(`${base}/`, { waitUntil: 'load' });
  await p.locator('.menu summary').focus();
  await p.keyboard.press('Enter');
  check(await p.evaluate(() => document.querySelector('.menu').open), 'Enter opens the phone menu');
  check((await p.evaluate(() => [...document.querySelectorAll('.menu-links a')].filter((a) => a.getClientRects().length).length)) >= 8, 'the open menu shows its links');
  await p.keyboard.press('Tab');
  check(await p.evaluate(() => document.querySelector('.menu').open && !!document.activeElement.closest('.menu-links')), 'Tab moves into the open menu');
  await p.keyboard.press('Escape');
  check(await p.evaluate(() => !document.querySelector('.menu').open && document.activeElement.tagName === 'SUMMARY'), 'Escape closes the menu and puts focus back on its control');
  await phone.close();
}
await browser.close();
console.log(bad ? `check-dates: ${bad} problem(s) in ${n} checks` : `check-dates: ${n} checks pass. ${events.length} events move from upcoming to past by date, the strip follows, and the phone menu works from the keyboard`);
process.exit(bad ? 1 : 0);
