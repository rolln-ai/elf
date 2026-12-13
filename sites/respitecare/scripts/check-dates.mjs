// Moves the browser's clock and checks what the date-driven parts show.
//   node scripts/check-dates.mjs [base-url]
// 1. The home page's "On the menu" week follows Denver's day: a weekday shows
//    that week with today marked, a weekend shows the next week, and a week
//    with nothing on the menu shows a plain link to Menus instead.
// 2. Menus marks today in the month, and nothing on a day with no meal.
// 3. Events move from Coming up to Past once they end, without a rebuild, and
//    the "nothing coming up" line shows once none are left.
// 4. The page menu closes when the keyboard leaves it, and on Escape.
// Exits 1 if anything is wrong.
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import fs from 'node:fs';
const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const base = (process.argv[2] || 'http://localhost:41130').replace(/\/$/, '');
const events = fs.readdirSync('src/content/events').filter((f) => f.endsWith('.json')).map((f) => JSON.parse(fs.readFileSync(`src/content/events/${f}`, 'utf8')));
const browser = await chromium.launch({ channel: 'chrome' });
let bad = 0;
const check = (ok, text) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${text}`); if (!ok) bad++; };
const at = async (iso, path, fn, { width = 1280, height = 900 } = {}) => {
  const ctx = await browser.newContext({ viewport: { width, height }, timezoneId: 'America/Denver', reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.clock.install({ time: new Date(iso) });
  await page.goto(base + path, { waitUntil: 'load' });
  await page.waitForTimeout(150);
  const got = await fn(page);
  await ctx.close();
  return got;
};
const seen = (el) => !!el && !el.hidden && getComputedStyle(el).display !== 'none';

// 1. the home week
const week = (page) => page.evaluate((seenSrc) => {
  const seen = new Function('return ' + seenSrc)();
  const box = document.querySelector('[data-week]');
  const list = box.querySelector('[data-week-list]');
  return {
    label: seen(box.querySelector('[data-week-label]')) ? box.querySelector('[data-week-label]').textContent.trim() : '',
    days: seen(list) ? [...list.querySelectorAll('li')].map((li) => li.querySelector('.day').textContent.replace(/\s+/g, ' ').trim()) : [],
    today: [...box.querySelectorAll('li.is-today .day b')].map((b) => b.textContent),
    none: seen(box.querySelector('[data-week-none]')),
  };
}, seen.toString());
let w = await at('2026-12-15T09:00:00-07:00', '/', week);
check(w.label === 'Week of December 14' && w.days.length === 5 && w.today.join() === '15' && !w.none, `Tuesday, December 15, 2026: "${w.label}", ${w.days.length} days, today marked on the ${w.today.join()}th`);
w = await at('2026-12-12T09:00:00-07:00', '/', week);
check(w.label === 'Week of December 14' && w.days.length === 5 && w.today.length === 0, `Saturday, December 12, 2026: shows the next week, "${w.label}", nothing marked today`);
w = await at('2026-12-31T23:30:00-07:00', '/', week);
check(w.label === 'Week of December 28' && w.days.length === 4 && w.today.join() === '31', `Thursday, December 31, 11:30 p.m. in Denver (January 1 in UTC): "${w.label}", ${w.days.length} days, today the ${w.today.join()}st`);
w = await at('2027-01-06T09:00:00-07:00', '/', week);
check(w.none && !w.label && w.days.length === 0, `Wednesday, January 6, 2027, with no menu entered for that week: the plain link to Menus ${w.none ? 'shows' : 'is missing'}`);

// 2. today on Menus
const marked = (page) => page.evaluate(() => [...document.querySelectorAll('[data-day].is-today')].map((li) => li.getAttribute('data-day')));
let m = await at('2026-12-16T09:00:00-07:00', '/meals-menus/menus/', marked);
check(m.join() === '2026-12-16', `Menus on December 16, 2026: marked ${m.join() || 'nothing'}`);
m = await at('2026-12-19T09:00:00-07:00', '/meals-menus/menus/', marked);
check(m.length === 0, `Menus on Saturday, December 19, 2026: nothing marked (${m.join() || 'none'})`);
// A day with no delivery (Christmas) is never marked Today, on Menus or at home.
m = await at('2026-12-25T09:00:00-07:00', '/meals-menus/menus/', marked);
check(m.length === 0, `Menus on Friday, December 25, 2026 (no home delivery): nothing marked (${m.join() || 'none'})`);
w = await at('2026-12-25T09:00:00-07:00', '/', week);
check(w.label === 'Week of December 21' && w.today.length === 0, `Home on Friday, December 25, 2026 (no home delivery): "${w.label}", nothing marked today (${w.today.join() || 'none'})`);
// ?date= moves the clock only on preview hosts, never on the organization's domain.
{
  const src = fs.readFileSync('public/js/site.js', 'utf8');
  const lit = /var PREVIEW = (\/.+\/i)\.test\(location\.hostname\)/.exec(src);
  const re = lit && new Function(`return ${lit[1]}`)();
  const ok = re && ['mowboulder.elf.rolln.ai', 'elf-mowboulder.vercel.app', 'localhost'].every((h) => re.test(h)) && ['mowboulder.org', 'www.mowboulder.org', 'mowboulder.org.evil.example', 'elf.rolln.ai.example.com'].every((h) => !re.test(h));
  check(!!ok, `?date= works on preview hosts only: ${ok ? 'refused on mowboulder.org and www.mowboulder.org' : 'the PREVIEW test is missing or too wide'}`);
  const day = await at('2026-12-16T09:00:00-07:00', '/meals-menus/menus/?date=2026-12-25', marked);
  check(day.length === 0, `Menus on a preview host with ?date=2026-12-25: nothing marked (${day.join() || 'none'})`);
}

// 3. events
const lists = (page) => page.evaluate((seenSrc) => {
  const seen = new Function('return ' + seenSrc)();
  return [...document.querySelectorAll('[data-events]')].map((g) => ({
    title: g.querySelector('h2')?.textContent.trim(),
    shown: [...g.querySelectorAll('li[data-until]')].filter(seen).map((li) => li.querySelector('h3, h2')?.textContent.trim()),
    none: seen(g.querySelector('[data-events-none]')),
  }));
}, seen.toString());
const ends = (e) => (e.end || e.start).length === 10 ? `${e.end || e.start}T23:59` : e.end || e.start;
const count = (stamp) => events.filter((e) => ends(e) >= stamp).length;
for (const [iso, stamp, what] of [['2026-12-13T10:00:00-07:00', '2026-12-13T10:00', 'December 13, 2026'], ['2027-01-02T10:00:00-07:00', '2027-01-02T10:00', 'January 2, 2027, after the Annual Appeal ends'], ['2027-01-04T20:00:00-07:00', '2027-01-04T20:00', 'January 4, 2027, 8 p.m., while Share the Love runs'], ['2027-02-01T10:00:00-07:00', '2027-02-01T10:00', 'February 1, 2027, after every listed event']]) {
  const [up, past] = await at(iso, '/events/', lists);
  const want = count(stamp);
  check(up.shown.length === want && past.shown.length === events.length - want && up.none === (want === 0), `${what}: ${up.shown.length} coming up (expected ${want}), ${past.shown.length} past; the "nothing coming up" line is ${up.none ? 'shown' : 'hidden'}`);
}

// 4. the page menu
const nav = await at('2026-12-15T09:00:00-07:00', '/', async (page) => {
  await page.locator('[data-nav] summary').focus();
  await page.keyboard.press('Enter');
  const opened = await page.evaluate(() => document.querySelector('[data-nav]').open);
  const links = await page.locator('[data-nav] .menu-panel a').count();
  for (let i = 0; i < links; i++) await page.keyboard.press('Tab');
  const inside = await page.evaluate(() => ({ open: document.querySelector('[data-nav]').open, in: !!document.activeElement.closest('.menu-panel') }));
  await page.keyboard.press('Tab');
  const after = await page.evaluate(() => ({ open: document.querySelector('[data-nav]').open, at: document.activeElement.textContent.trim().slice(0, 30) }));
  await page.locator('[data-nav] summary').focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Escape');
  const esc = await page.evaluate(() => ({ open: document.querySelector('[data-nav]').open, focus: !!document.activeElement.closest('summary') }));
  return { opened, links, inside, after, esc };
}, { width: 390, height: 844 });
check(nav.opened && nav.links > 20, `at 390 the menu opens from the keyboard with ${nav.links} links`);
check(nav.inside.open && nav.inside.in && !nav.after.open, `tabbing past the last menu link closes the menu; focus moves to "${nav.after.at}"`);
check(!nav.esc.open && nav.esc.focus, 'Escape closes the menu and puts focus back on its control');

await browser.close();
console.log(bad ? `${bad} date check(s) failed` : 'date checks pass');
process.exit(bad ? 1 : 0);
