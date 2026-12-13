// Moves the browser's clock and checks what the date-driven parts show.
//   node scripts/check-dates.mjs [base-url]
// 1. Tour dates that have ended hide themselves without a rebuild, and the
//    "no dates" line shows once none are left.
// 2. The Day Center hours follow Denver's day: an ordinary Friday, the third
//    Wednesday of the month (noon close), and a Sunday.
// 3. A day in the closures list says "Closed today" with its reason on the
//    sign, in the visit panel, and in the phone bar, and no row is marked.
//    The list in hours.json is empty unless St. Francis Center fills it, so
//    the check writes a test date into the page it loads, not into the site.
// 4. The menu: its control says Close while it is open, and it closes when
//    the keyboard leaves it. On a short screen the phone bar is not fixed.
// Exits 1 if anything is wrong.
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const base = (process.argv[2] || 'http://localhost:41110').replace(/\/$/, '');
const browser = await chromium.launch({ channel: 'chrome' });
let bad = 0;
const check = (ok, text) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${text}`); if (!ok) bad++; };
const at = async (iso, path, fn, { closed, width = 1280, height = 900 } = {}) => {
  const ctx = await browser.newContext({ viewport: { width, height }, timezoneId: 'America/Denver', reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.clock.install({ time: new Date(iso) });
  // a test closure, written into the served page's hours data
  if (closed) await page.route(base + path, async (route) => {
    const res = await route.fetch();
    const html = (await res.text()).replace('&quot;closed&quot;:[]', `&quot;closed&quot;:${JSON.stringify(closed).replace(/"/g, '&quot;')}`);
    await route.fulfill({ response: res, body: html });
  });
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

// 3. closures
const shut = (page) => page.evaluate(() => {
  const seen = (el) => !!el && !el.hidden && getComputedStyle(el).display !== 'none';
  const banner = document.querySelector('[data-closed-today]'), note = document.querySelector('[data-today-note]');
  return {
    hours: document.querySelector('[data-today-hours]')?.textContent.trim(),
    note: seen(note) ? note.textContent.trim() : '',
    banner: seen(banner) ? banner.textContent.replace(/\s+/g, ' ').trim() : '',
    dock: document.querySelector('[data-today-short]')?.textContent.trim(),
    flagged: document.querySelectorAll('.sign tr.is-today').length,
  };
});
const test = [{ date: '2026-12-25', note: 'Test reason' }];
let c = await at('2026-12-25T10:00:00-07:00', '/', shut, { closed: test });
check(c.hours === 'Closed today' && c.note === 'Test reason' && c.banner === 'Closed today: Test reason' && c.dock === 'Closed today' && c.flagged === 0, `a listed closure, at 10 am: panel "${c.hours}" with "${c.note}", sign "${c.banner}", phone bar "${c.dock}", ${c.flagged} row marked`);
c = await at('2026-12-25T10:00:00-07:00', '/', shut, { closed: [{ date: '2026-12-25', note: '' }] });
check(c.hours === 'Closed today' && c.note === '' && c.banner === 'Closed today', `a listed closure with no reason: panel "${c.hours}", sign "${c.banner}"`);
c = await at('2026-12-24T16:00:00-07:00', '/', shut, { closed: test });
check(c.hours === '7 am to 3 pm' && c.banner === '' && c.dock === 'Closed tomorrow' && c.flagged === 1, `the afternoon before: panel "${c.hours}", phone bar "${c.dock}", no closed line on the sign`);
c = await at('2026-12-25T10:00:00-07:00', '/', shut);
check(c.hours === '7 am to 3 pm' && c.banner === '' && c.note === '', `the same day with no closure listed: "${c.hours}" (the list is empty unless St. Francis Center fills it)`);

// 4. the menu and the phone bar
const menu = await at('2026-12-11T10:00:00-07:00', '/', async (page) => {
  const word = () => page.evaluate(() => [...document.querySelectorAll('.menu summary span')].filter((s) => getComputedStyle(s).display !== 'none').map((s) => s.textContent).join('|'));
  const closedWord = await word();
  await page.locator('.menu summary').focus();
  await page.keyboard.press('Enter');
  const openWord = await word();
  const links = await page.locator('.menu-panel a').count();
  for (let i = 0; i < links; i++) await page.keyboard.press('Tab');
  const inside = await page.evaluate(() => ({ open: document.querySelector('.menu').open, in: !!document.activeElement.closest('.menu-panel') }));
  await page.keyboard.press('Tab');
  const after = await page.evaluate(() => ({ open: document.querySelector('.menu').open, in: !!document.activeElement.closest('.menu'), at: document.activeElement.textContent.trim().slice(0, 30) }));
  return { closedWord, openWord, inside, after };
}, { width: 390, height: 844 });
check(menu.closedWord === 'Menu' && menu.openWord === 'Close', `the menu control says "${menu.closedWord}" when closed and "${menu.openWord}" when open`);
check(menu.inside.open && menu.inside.in && !menu.after.open && !menu.after.in, `tabbing past the last menu link closes the menu (open: ${menu.after.open}); focus is on "${menu.after.at}"`);
const dock = await at('2026-12-11T10:00:00-07:00', '/', (page) => page.evaluate(() => { const d = document.querySelector('.dock'); return { pos: getComputedStyle(d).position, pad: getComputedStyle(document.body).paddingBottom }; }), { width: 320, height: 200 });
check(dock.pos === 'static' && dock.pad === '0px', `at 320 by 200 (1280 by 800 at 400% zoom) the phone bar is ${dock.pos}, at the end of the page`);
const dock2 = await at('2026-12-11T10:00:00-07:00', '/', (page) => page.evaluate(() => getComputedStyle(document.querySelector('.dock')).position), { width: 390, height: 844 });
check(dock2 === 'fixed', `at 390 by 844 the phone bar stays ${dock2}`);

await browser.close();
console.log(bad ? `${bad} date check(s) failed` : 'date checks pass');
process.exit(bad ? 1 : 0);
