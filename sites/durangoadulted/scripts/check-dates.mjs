// Moves the browser's clock and checks what the date-driven parts show.
//   node scripts/check-dates.mjs [base-url]
// 1. Events and classes leave the page once they end (Denver time), without a
//    rebuild, and the "nothing scheduled" line shows once none are left.
// 2. An early price leaves after its last day, on Events and on the
//    Spellebration page.
// 3. Past Pearson VUE test dates leave the schedule.
// 4. ?date= moves the clock on preview hosts only.
// 5. The Classes menu closes when the keyboard leaves it, and on Escape.
// Exits 1 if anything is wrong.
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import fs from 'node:fs';
const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const base = (process.argv[2] || 'http://localhost:41141').replace(/\/$/, '');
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

const shown = (page) => page.evaluate((seenSrc) => {
  const seen = new Function('return ' + seenSrc)();
  return [...document.querySelectorAll('[data-events]')].map((g) => ({
    items: [...g.querySelectorAll('[data-event]')].filter(seen).map((li) => (li.querySelector('h2, h3, b')?.textContent || '').trim()),
    early: [...g.querySelectorAll('[data-event] p[data-until]')].filter((p) => seen(p) && seen(p.closest('[data-event]'))).length,
    none: seen(g.querySelector('[data-events-none]')),
  }));
}, seen.toString());
const ends = (e) => (e.end ? (/T/.test(e.end) ? e.end : `${e.end}T23:59`) : `${e.start.slice(0, 10)}T23:59`);
const left = (stamp, kind) => events.filter((e) => (!kind || e.kind === kind) && ends(e) >= stamp);
const early = (stamp, list) => list.filter((e) => e.early && e.earlyUntil && `${e.earlyUntil}T23:59` >= stamp).length;

// 1 and 2. events, classes, and early prices
for (const [iso, stamp, what] of [
  ['2026-03-01T10:00:00-07:00', '2026-03-01T10:00', 'March 1, 2026, before the AI class starts'],
  ['2026-12-14T10:00:00-07:00', '2026-12-14T10:00', 'December 14, 2026'],
  ['2026-12-17T23:30:00-07:00', '2026-12-17T23:30', 'December 17, 2026, 11:30 p.m. in Denver (December 18 in UTC)'],
  ['2026-12-18T00:30:00-07:00', '2026-12-18T00:30', 'December 18, 2026, after the Spellebration early price ends'],
  ['2027-01-29T20:00:00-07:00', '2027-01-29T20:00', 'January 29, 2027, the evening of Spellebration'],
  ['2027-01-30T08:00:00-07:00', '2027-01-30T08:00', 'January 30, 2027, after every listed event'],
]) {
  for (const [path, kind] of [['/events/', null], ['/community-education/', 'class']]) {
    const [g] = await at(iso, path, shown);
    const want = left(stamp, kind);
    check(g.items.length === want.length && g.early === early(stamp, want) && g.none === (want.length === 0), `${path} on ${what}: ${g.items.length} listed (expected ${want.length}), ${g.early} early price line(s) (expected ${early(stamp, want)}); the "nothing scheduled" line is ${g.none ? 'shown' : 'hidden'}`);
  }
}
const spell = (page) => page.evaluate((seenSrc) => { const seen = new Function('return ' + seenSrc)(); return [...document.querySelectorAll('main p[data-until]')].filter(seen).length; }, seen.toString());
check(await at('2026-12-17T12:00:00-07:00', '/spellebration-2027-entry-form/', spell) === 1, 'Spellebration page on December 17, 2026: the early price shows');
check(await at('2026-12-18T12:00:00-07:00', '/spellebration-2027-entry-form/', spell) === 0, 'Spellebration page on December 18, 2026: the early price is gone');

// 3. Pearson VUE test dates
const testing = JSON.parse(fs.readFileSync('src/content/settings/schedules.json', 'utf8')).testing.dates;
for (const [iso, day, what] of [['2026-12-14T10:00:00-07:00', '2026-12-14', 'December 14, 2026'], ['2027-01-08T15:00:00-07:00', '2027-01-08', 'January 8, 2027, a test day'], ['2027-07-01T10:00:00-06:00', '2027-07-01', 'July 1, 2027, after the last listed date']]) {
  const [g] = await at(iso, '/pearson-vue-testing-center/', shown);
  const want = testing.filter((d) => d >= day).length;
  check(g.items.length === want && g.none === (want === 0), `Test schedule on ${what}: ${g.items.length} dates listed (expected ${want}); the "call us" line is ${g.none ? 'shown' : 'hidden'}`);
}

// 4. ?date= moves the clock only on preview hosts, never on the organization's domain.
{
  const src = fs.readFileSync('public/js/site.js', 'utf8');
  const lit = /var PREVIEW = (\/.+\/i)\.test\(location\.hostname\)/.exec(src);
  const re = lit && new Function(`return ${lit[1]}`)();
  const ok = re && ['durangoadulted.elf.rolln.ai', 'elf-durangoadulted.vercel.app', 'localhost'].every((h) => re.test(h)) && ['durangoadulted.org', 'www.durangoadulted.org', 'durangoadulted.org.evil.example', 'elf.rolln.ai.example.com'].every((h) => !re.test(h));
  check(!!ok, `?date= works on preview hosts only: ${ok ? 'refused on durangoadulted.org and www.durangoadulted.org' : 'the PREVIEW test is missing or too wide'}`);
  const [g] = await at('2026-12-14T09:00:00-07:00', '/events/?date=2027-01-30', shown);
  check(g.items.length === 0 && g.none, `Events on a preview host with ?date=2027-01-30: ${g.items.length} listed, the "nothing scheduled" line is ${g.none ? 'shown' : 'hidden'}`);
}

// 5. the Classes menu
for (const [width, height] of [[390, 844], [1280, 900]]) {
  const nav = await at('2026-12-15T09:00:00-07:00', '/', async (page) => {
    await page.locator('.directory summary').focus();
    await page.keyboard.press('Enter');
    const opened = await page.evaluate(() => document.querySelector('.directory').open);
    const links = await page.evaluate(() => [...document.querySelectorAll('.directory .links a')].filter((a) => a.getClientRects().length).length);
    for (let i = 0; i < links; i++) await page.keyboard.press('Tab');
    const inside = await page.evaluate(() => ({ open: document.querySelector('.directory').open, in: !!document.activeElement.closest('.links') }));
    await page.keyboard.press('Tab');
    const after = await page.evaluate(() => ({ open: document.querySelector('.directory').open, at: document.activeElement.textContent.trim().slice(0, 30) }));
    await page.locator('.directory summary').focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Escape');
    const esc = await page.evaluate(() => ({ open: document.querySelector('.directory').open, focus: !!document.activeElement.closest('summary') }));
    return { opened, links, inside, after, esc };
  }, { width, height });
  check(nav.opened && nav.links >= 6, `at ${width} the menu opens from the keyboard with ${nav.links} links`);
  check(nav.inside.open && nav.inside.in && !nav.after.open, `at ${width} tabbing past the last menu link closes the menu; focus moves to "${nav.after.at}"`);
  check(!nav.esc.open && nav.esc.focus, `at ${width} Escape closes the menu and puts focus back on its control`);
}

await browser.close();
console.log(bad ? `${bad} date check(s) failed` : 'date checks pass');
process.exit(bad ? 1 : 0);
