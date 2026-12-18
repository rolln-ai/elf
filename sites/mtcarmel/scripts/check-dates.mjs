// Checks, in a browser, that dated things leave the page once they are over,
// with no rebuild, and that the phone menu works from the keyboard. The clock
// is set with ?date=, which public/js/site.js honors on preview hosts only.
//   node scripts/check-dates.mjs [base-url]
// For every event still to come it loads the Event Calendar an hour before the
// event ends and the day after, and its own page both times: before, the call
// to register shows; after, "This event has ended." does instead. The home
// page shows at most five dates, one per program, none of them over. Wellness
// Programs drops a program after its last date. With every event over, the
// Calendar shows its own line. The browser is set to Tokyo time on purpose:
// Trinidad (Denver) time decides.
import fs from 'node:fs';
import yaml from 'yaml';
import { input, launch } from './lib/browser.mjs';
const { base } = input([390]);
let bad = 0, n = 0;
const check = (ok, what) => { n++; if (!ok) { bad++; console.log('FAIL ' + what); } };
const read = (dir) => fs.readdirSync(`src/content/${dir}`).filter((f) => f.endsWith('.md')).map((f) => ({ id: f.slice(0, -3), ...yaml.parse(fs.readFileSync(`src/content/${dir}/${f}`, 'utf8').split('---')[1]) }));
const programs = Object.fromEntries(read('programs').map((p) => [p.id, p]));
const all = read('events');
const soon = new Date(Date.now() + 864e5).toISOString().slice(0, 16);
const events = all.filter((e) => e.end > soon);
// The weekly classes are in the strip at the top, not in the Calendar's rows.
const dated = events.filter((e) => !programs[e.program]?.weekly);
const day = (stamp, add) => { const d = new Date(`${stamp.slice(0, 10)}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + add); return d.toISOString().slice(0, 10); };
const before = (e) => { const hour = +e.end.slice(11, 13); return hour ? `${e.end.slice(0, 11)}${String(hour - 1).padStart(2, '0')}:00` : `${day(e.end, -1)}T23:00`; };
const browser = await launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, timezoneId: 'Asia/Tokyo' });
const page = await ctx.newPage();
const seen = () => {
  const shows = (el) => !!el && el.getClientRects().length > 0;
  const rows = [...document.querySelectorAll('[data-events] [data-event]')].filter(shows);
  return {
    // A Calendar row may stand for a run of days (Happy Holidays!, Dec 21 to 26), so each row names every event it holds.
    ids: rows.flatMap((r) => r.dataset.ids ? r.dataset.ids.split(' ').map((id) => `/event-calendar/${id}`) : [(r.querySelector('a[href^="/event-calendar/"]') ?? r.querySelector('a'))?.getAttribute('href')]),
    programs: rows.map((r) => r.dataset.program),
    names: rows.map((r) => r.querySelector('h2, .name')?.textContent.trim()),
    none: [...document.querySelectorAll('.cal-none')].some(shows),
    call: [...document.querySelectorAll('.event [data-until]')].some(shows),
    ended: [...document.querySelectorAll('.event .ended')].some(shows),
  };
};
const look = async (path, date) => { await page.goto(`${base}${path}?date=${date}`, { waitUntil: 'load' }); return page.evaluate(seen); };
const CAL = '/event-calendar';
for (const e of events) {
  const href = `${CAL}/${e.id}`;
  if (dated.includes(e)) {
    const then = await look(CAL, before(e)), later = await look(CAL, day(e.end, 1));
    check(then.ids.includes(href), `${CAL}: an hour before it ends, ${e.id} should show`);
    // A run's row stays until the run's last day is over, then goes.
    const last = !dated.some((x) => x !== e && x.title === e.title && x.start.slice(11) === e.start.slice(11) && x.end > e.end && Date.parse(x.start.slice(0, 10)) - Date.parse(e.start.slice(0, 10)) <= 864e5);
    if (last) check(!later.ids.includes(href), `${CAL}: the day after, ${e.id} should be gone`);
    else check(later.ids.includes(href), `${CAL}: the day after, ${e.id} should still show with the rest of its run`);
    check(!then.none, `${CAL}: an hour before ${e.id} ends, the line for an empty calendar should not show`);
  }
  const own = await look(href, before(e)), past = await look(href, day(e.end, 1));
  if (e.call !== false) check(own.call && !own.ended, `${href}: before it ends, the call to register shows`);
  check(!own.ended, `${href}: before it ends, it does not say it has ended`);
  check(past.ended && !past.call, `${href}: the day after, it says it has ended and the call to register is gone`);
}
// The home page: at most five dates, one per program, none over, on a few days.
const homeDays = [...new Set(events.map((e) => e.start.slice(0, 10)))].filter((_, i) => i % 9 === 0);
for (const d of homeDays) {
  const home = await look('/', `${d}T12:00`);
  const stamp = `${d}T12:00`;
  const ends = Object.fromEntries(all.map((e) => [`${CAL}/${e.id}`, e.end]));
  check(home.ids.length <= 5 && new Set(home.programs).size === home.programs.length && home.ids.every((h) => ends[h] >= stamp), `/ on ${d}: ${home.ids.length} dates, one per program, none over`);
}
// Wellness Programs: a program leaves after its last date.
for (const [id, p] of Object.entries(programs)) {
  const dates = all.filter((e) => e.program === id).map((e) => e.end).sort();
  if (!dates.length || dates.at(-1) <= soon) continue;
  const last = dates.at(-1);
  const then = await look('/wellness-programs', before({ end: last })), later = await look('/wellness-programs', day(last, 1));
  check(then.names.includes(p.name), `/wellness-programs: before its last date ends, "${p.name}" shows`);
  check(!later.names.includes(p.name), `/wellness-programs: the day after its last date, "${p.name}" is gone`);
}
const after = day(all.filter((e) => !programs[e.program]?.weekly).map((e) => e.end).sort().at(-1), 2);
const none = await look(CAL, after);
check(!none.ids.length && none.none, 'with no event left, the Calendar shows its own line');

// ?date= must never work on Mt. Carmel's own domain.
const m = fs.readFileSync('public/js/site.js', 'utf8').match(/var PREVIEW = (\/.*\/i?)\.test\(location\.hostname\)/);
const re = m && new Function(`return ${m[1]}`)();
check(!!re && ['mtcarmel.elf.rolln.ai', 'elf-mtcarmel.vercel.app', 'localhost'].every((h) => re.test(h)) && ['mtcarmelcenter.org', 'www.mtcarmelcenter.org', 'mtcarmelcenter.org.evil.example', 'elf.rolln.ai.evil.example'].every((h) => !re.test(h)), '?date= works on preview hosts only');

// The phone menu, from the keyboard.
for (const width of [390, 880]) {
  const phone = await browser.newContext({ viewport: { width, height: 844 } });
  const p = await phone.newPage();
  await p.goto(`${base}/`, { waitUntil: 'load' });
  const open = () => p.evaluate(() => document.querySelector('.menu').open);
  check(!(await open()), `@${width}: the menu starts closed`);
  await p.locator('.menu summary').focus();
  await p.keyboard.press('Enter');
  check(await open(), `@${width}: Enter opens the menu`);
  check((await p.evaluate(() => [...document.querySelectorAll('.menu a')].filter((a) => { const b = a.getBoundingClientRect(); return b.height >= 48 && b.left >= 0 && b.right <= innerWidth && a.scrollWidth <= a.clientWidth + 1; }).length)) >= 9, `@${width}: the open menu shows its links, each big enough to press`);
  await p.keyboard.press('Tab');
  check(await p.evaluate(() => !!document.activeElement.closest('.menu') && !document.activeElement.matches('summary')), `@${width}: Tab moves into the open menu`);
  await p.keyboard.press('Escape');
  check(!(await open()) && await p.evaluate(() => document.activeElement.matches('.menu summary')), `@${width}: Escape closes the menu and puts focus back on its button`);
  await phone.close();
}
// Without JavaScript the menu still opens, and the Calendar still lists every date it was built with.
{
  const plain = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
  const p = await plain.newPage();
  await p.goto(`${base}/`, { waitUntil: 'load' });
  await p.locator('.menu summary').click();
  check((await p.locator('.menu a:visible').count()) >= 9, 'with no JavaScript the menu opens and its links show');
  await p.goto(`${base}${CAL}`, { waitUntil: 'load' });
  const listed = (await p.locator('.rows-wrap [data-event]:visible').evaluateAll((rows) => rows.map((r) => r.dataset.ids.split(' ')))).flat();
  check(dated.every((e) => listed.includes(e.id)), 'with no JavaScript the Calendar shows its dates');
  await plain.close();
}
await browser.close();
console.log(bad ? `check-dates: ${bad} problem(s) in ${n} checks` : `check-dates: ${n} checks pass. ${events.length} events leave the Calendar and turn to "ended" on their own pages by date, the home page keeps to five, programs leave after their last date, and the menu works from the keyboard and without JavaScript`);
process.exit(bad ? 1 : 0);
