// Moves the browser's clock and checks what the date-driven parts show.
//   node scripts/check-dates.mjs [base-url]
// 1. Events on /donate move from Coming up to Past once they end, without a
//    rebuild, and the "nothing on the calendar" line shows once none are left.
// 2. The home page's Coming up slot (in the Donate band) shows only while an
//    event is still ahead, and hides itself when none is.
// 3. Colorado Gives Day: the "give on the day" words show until the day
//    ends, Denver time, and the thank-you words show after.
// 4. ?date= moves the clock on the preview hosts only, never on
//    respitecareinc.org.
// 5. The page menu closes when the keyboard leaves it, and on Escape.
// Exits 1 if anything is wrong.
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import fs from 'node:fs';
const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const base = (process.argv[2] || 'http://localhost:41130').replace(/\/$/, '');
const events = fs.readdirSync('src/content/events').filter((f) => f.endsWith('.json')).map((f) => JSON.parse(fs.readFileSync(`src/content/events/${f}`, 'utf8')));
const cgd = /const DAY = '(\d{4}-\d{2}-\d{2})'/.exec(fs.readFileSync('src/pages/colorado-gives-day.astro', 'utf8'))[1];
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
const seen = (el) => !!el && !el.closest('[hidden]') && getComputedStyle(el).display !== 'none';

// 1. events on /donate
const lists = (page) => page.evaluate((seenSrc) => {
  const seen = new Function('return ' + seenSrc)();
  return [...document.querySelectorAll('main [data-events]')].map((g) => ({
    title: g.querySelector('h3')?.textContent.trim(),
    shown: [...g.querySelectorAll('li[data-until]')].filter(seen).map((li) => li.querySelector('.event-title')?.textContent.trim()),
    none: seen(g.querySelector('[data-events-none]')),
  }));
}, seen.toString());
const ends = (e) => (e.end || e.start).length === 10 ? `${e.end || e.start}T23:59` : e.end || e.start;
const ahead = (stamp) => events.filter((e) => ends(e) >= stamp);
const moments = [
  ['2026-04-01T10:00:00-06:00', '2026-04-01T10:00', 'April 1, 2026, before every listed event'],
  ['2026-11-14T21:00:00-07:00', '2026-11-14T21:00', 'November 14, 2026, 9 p.m., the night of the Holiday Ball'],
  ['2026-11-15T09:00:00-07:00', '2026-11-15T09:00', 'November 15, 2026, the morning after the Ball'],
  ['2026-12-13T10:00:00-07:00', '2026-12-13T10:00', 'December 13, 2026, after every listed event'],
];
for (const [iso, stamp, what] of moments) {
  const [up, past] = await at(iso, '/donate', lists);
  const want = ahead(stamp).length;
  check(up.title === 'Coming up' && past.title === 'Past events' && up.shown.length === want && past.shown.length === events.length - want && up.none === (want === 0) && !past.none === (events.length - want > 0),
    `/donate on ${what}: ${up.shown.length} coming up (expected ${want}), ${past.shown.length} past; the "nothing on the calendar" line is ${up.none ? 'shown' : 'hidden'}`);
}

// 2. the home page's Coming up slot
const slot = (page) => page.evaluate((seenSrc) => {
  const seen = new Function('return ' + seenSrc)();
  const g = document.querySelector('.home-events [data-events]');
  return { shown: seen(g), items: g ? [...g.querySelectorAll('li[data-until]')].filter(seen).map((li) => li.querySelector('.event-title').textContent.trim()) : [] };
}, seen.toString());
for (const [iso, stamp, what] of [moments[2], moments[3]]) {
  const s = await at(iso, '/', slot);
  const want = ahead(stamp).map((e) => e.title);
  check(s.shown === want.length > 0 && s.items.join('|') === want.join('|'), `home on ${what}: the Coming up slot is ${s.shown ? `shown with ${s.items.join(', ')}` : 'hidden'}`);
}

// 3. Colorado Gives Day before and after the day
const gives = (page) => page.evaluate((seenSrc) => {
  const seen = new Function('return ' + seenSrc)();
  return { before: seen(document.querySelector('main [data-show-until]')), after: seen(document.querySelector('main [data-show-from]')) };
}, seen.toString());
let g = await at(`${cgd}T22:30:00-07:00`, '/colorado-gives-day', gives);
check(g.before && !g.after, `/colorado-gives-day at 10:30 p.m. on ${cgd}: the give-today words ${g.before ? 'show' : 'are missing'}, the thank-you words ${g.after ? 'show too' : 'wait'}`);
const next = new Date(`${cgd}T12:00:00Z`); next.setUTCDate(next.getUTCDate() + 1);
g = await at(`${next.toISOString().slice(0, 10)}T00:30:00-07:00`, '/colorado-gives-day', gives);
check(!g.before && g.after, `/colorado-gives-day at 12:30 a.m. the day after: the thank-you words ${g.after ? 'show' : 'are missing'}, the give-today words ${g.before ? 'still show' : 'are gone'}`);

// 4. ?date= on preview hosts only
{
  const src = fs.readFileSync('public/js/site.js', 'utf8');
  const lit = /var PREVIEW = (\/.+\/i)\.test\(location\.hostname\)/.exec(src);
  const re = lit && new Function(`return ${lit[1]}`)();
  const ok = re && ['respitecare.elf.rolln.ai', 'elf-respitecare.vercel.app', 'localhost'].every((h) => re.test(h)) && ['respitecareinc.org', 'www.respitecareinc.org', 'respitecareinc.org.evil.example', 'elf.rolln.ai.example.com'].every((h) => !re.test(h));
  check(!!ok, `?date= works on preview hosts only: ${ok ? 'refused on respitecareinc.org and www.respitecareinc.org' : 'the PREVIEW test is missing or too wide'}`);
  const [up] = await at('2026-12-13T10:00:00-07:00', '/donate?date=2026-04-01', lists);
  check(up.shown.length === events.length, `/donate on a preview host with ?date=2026-04-01: ${up.shown.length} of ${events.length} events coming up`);
}

// 5. the page menu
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
