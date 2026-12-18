// Checks, in a browser, that an event leaves the page once it is over, with no
// rebuild, and that the phone menu works from the keyboard. The clock is set
// with ?date=, which public/js/site.js honors on preview hosts only.
//   node scripts/check-dates.mjs [base-url]      (default http://localhost:41162)
// For every event still to come it loads the Calendar and the home page an hour
// before the event ends and the day after. An event with a page of its own then
// joins the past events. With none left, the home page's list is gone and the
// Calendar shows its own line. The browser is set to Tokyo time on purpose:
// Denver time decides.
import fs from 'node:fs';
import yaml from 'yaml';
import { input, launch } from './lib/browser.mjs';
const { base } = input([390]);
let bad = 0, n = 0;
const check = (ok, what) => { n++; if (!ok) { bad++; console.log('FAIL ' + what); } };
const events = fs.readdirSync('src/content/events').filter((f) => f.endsWith('.md')).map((f) => yaml.parse(fs.readFileSync(`src/content/events/${f}`, 'utf8').split('---')[1])).filter((e) => e.end > new Date(Date.now() + 864e5).toISOString().slice(0, 16));
const day = (stamp, add) => { const d = new Date(`${stamp.slice(0, 10)}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + add); return d.toISOString().slice(0, 10); };
const browser = await launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, timezoneId: 'Asia/Tokyo' });
const page = await ctx.newPage();
const look = async (path, date) => {
  await page.goto(`${base}${path}?date=${date}`, { waitUntil: 'load' });
  return page.evaluate(() => {
    const seen = (el) => !!el && el.getClientRects().length > 0;
    const titles = (box) => [...box.querySelectorAll('[data-event]')].filter(seen).map((e) => e.querySelector('a').textContent.trim());
    const list = document.querySelector('.dates[data-events]'), past = document.querySelector('section[data-events]');
    return { titles: titles(list), list: seen(list), none: [...document.querySelectorAll('[data-none]')].filter(seen).map((e) => e.getAttribute('href') ?? 'line'), past: past ? titles(past) : [] };
  });
};
const CAL = '/concerts-events';
for (const e of events) for (const path of [CAL, ...(e.home ? ['/'] : [])]) {
  const hour = +e.end.slice(11, 13);
  const before = hour ? `${e.end.slice(0, 11)}${String(hour - 1).padStart(2, '0')}:00` : `${day(e.end, -1)}T23:00`;
  const then = await look(path, before), later = await look(path, day(e.end, 1));
  check(then.titles.includes(e.title), `${path}: an hour before it ends, "${e.title}" should show`);
  check(!later.titles.includes(e.title), `${path}: the day after, "${e.title}" should be gone`);
  if (path === CAL) check(!then.none.length, `${path}: an hour before "${e.title}" ends, the line for an empty calendar should not show`);
  if (path === CAL) check(!then.past.includes(e.title), `${path}: "${e.title}" should not be with the past events before it ends`);
}
const after = day(events.map((e) => e.end).sort().at(-1), 2);
const none = await look(CAL, after), home = await look('/', after);
check(!none.titles.length && !none.list && none.none.length === 2 && none.none.some((h) => /zeffy\.com\/.*newsletter-form/.test(h)), 'with no event left, the Calendar should show its own line and the newsletter link');
check(!home.titles.length && !home.list, "with no event left, the home page's list should be gone");

// ?date= must never work on ESC's own domain.
const m = fs.readFileSync('public/js/site.js', 'utf8').match(/var PREVIEW = (\/.*\/i?)\.test\(location\.hostname\)/);
const re = m && new Function(`return ${m[1]}`)();
check(!!re && ['elsistema.elf.rolln.ai', 'elf-elsistema.vercel.app', 'localhost'].every((h) => re.test(h)) && ['elsistemacolorado.org', 'www.elsistemacolorado.org', 'elsistemacolorado.org.evil.example', 'elf.rolln.ai.evil.example'].every((h) => !re.test(h)), '?date= must work on preview hosts only');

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
  check(await p.evaluate(() => !!document.activeElement.closest('.menu nav')), `@${width}: Tab moves into the open menu`);
  await p.keyboard.press('Escape');
  check(!(await open()) && await p.evaluate(() => document.activeElement.matches('.menu summary')), `@${width}: Escape closes the menu and puts focus back on its button`);
  await phone.close();
}
// Without JavaScript the menu still opens, and every event still shows with its date.
{
  const plain = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
  const p = await plain.newPage();
  await p.goto(`${base}/`, { waitUntil: 'load' });
  await p.locator('.menu summary').click();
  check((await p.locator('.menu a:visible').count()) >= 9, 'with no JavaScript the menu opens and its links show');
  check((await p.locator('.dates [data-event]:visible').count()) === events.filter((e) => e.home).length, 'with no JavaScript the home page shows its events');
  await plain.close();
}
await browser.close();
console.log(bad ? `check-dates: ${bad} problem(s) in ${n} checks` : `check-dates: ${n} checks pass. ${events.length} events leave the page by date, and the menu works from the keyboard and without JavaScript`);
process.exit(bad ? 1 : 0);
