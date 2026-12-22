// Checks, in a browser, that dated things leave the page once they are over,
// with no rebuild, and that the phone and tablet menu works from the keyboard
// and with no JavaScript. The clock is moved two ways: with ?date=, which
// public/js/site.js honors on preview hosts only, and with the browser's own
// clock. The browser is set to Tokyo time on purpose: Denver time decides.
// What is dated (src/content/dates, src/content/settings): the move line and
// the "reopens" lines (until the reopening, January 20, 2027), Quick Repairs at
// the temporary space and the drop-off weeks on /move and /donate-a-bike, and
// the New Hub Club notice on /donate and /move (until December 31, 2026). The
// build already leaves out rows that had ended when it ran. The reopening date
// is read from the one setting the site uses (site.json, move.reopens), and the
// day after it is checked on every page, with /contact, the footer, /move, and
// /donate-a-bike in detail.
//   node scripts/check-dates.mjs [base-url]
import fs from 'node:fs';
import { input, launch } from './lib/browser.mjs';
const { base, paths } = input([390]);
const site = JSON.parse(fs.readFileSync('src/content/settings/site.json', 'utf8'));
const REOPENS = site.move.reopens;
const after = new Date(`${REOPENS}T12:00:00Z`); after.setUTCDate(after.getUTCDate() + 1);
const NEXT = after.toISOString().slice(0, 10);
const hasHours = site.hours.rows.length > 0;
let bad = 0, n = 0;
const check = (ok, what) => { n++; if (ok) console.log('ok   ' + what); else { bad++; console.log('FAIL ' + what); } };
const browser = await launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, timezoneId: 'Asia/Tokyo' });
const page = await ctx.newPage();
const shows = (sel) => page.evaluate((s) => [...document.querySelectorAll(s)].filter((el) => el.getClientRects().length > 0).map((el) => el.textContent.replace(/\s+/g, ' ').trim()), sel);
const at = async (path, date) => page.goto(`${base}${path}${date ? `?date=${date}` : ''}`, { waitUntil: 'load' });
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Denver' }).format(new Date());
const before = (stamp) => today < stamp.slice(0, 10);

// The move line: on every page until the reopening, then gone (Denver time).
for (const [date, want] of [[`${REOPENS}T23:58`, true], [`${NEXT}T00:01`, false]]) {
  for (const p of ['/', '/about', '/services', '/contact']) {
    await at(p, date);
    const line = await shows('.move-line');
    const reopen = await shows('.reopen');
    check(want ? line.length === 1 && reopen.length >= (p === '/' ? 0 : 1) : !line.length && !reopen.length, `${p} on ${date}: the move line ${want ? 'and the reopening line show' : 'and the reopening line are gone'}`);
  }
}
// Quick Repairs at the temporary space, row by row, and the line that takes their place.

if (before('2027-01-14')) {
  for (const [date, want] of [
    ['2027-01-06', ['1/07', '1/14']],
    ['2027-01-07T15:59', ['1/07', '1/14']],
    ['2027-01-07T16:01', ['1/14']],
    ['2027-01-14T16:01', []],
  ]) {
    await at('/move', date);
    const rows = (await shows('[data-dated] li')).filter((r) => r.startsWith('Thursday'));
    const none = await shows('#repairs-none');
    check(rows.length === want.length && want.every((d) => rows.some((r) => r.includes(d))) && !none.length && (await shows('h4')).some((h) => /^Quick Repairs/.test(h)) === !!want.length, `/move on ${date}: Quick Repairs ${want.length ? want.join(' and ') : 'none, and their heading is gone with them'} (saw: ${rows.join(' | ') || 'none'})`);
  }
  // Once the last drop-off week is over too, the reopening line takes the place of both lists.
  await at('/move', '2027-01-15T16:01');
  check((await shows('#repairs-none')).length === 1 && !(await shows('.offer')).length, '/move on 2027-01-15T16:01: no limited offering is left, and "We plan to reopen Jan 20, 2027 at the Sun Valley shop." takes their place');
}
// The drop-off weeks, on /move and /donate-a-bike: a list goes when its last row does.
if (before('2027-01-15')) {
  for (const p of ['/move', '/donate-a-bike']) {
    for (const [date, want] of [['2027-01-08T15:59', 2], ['2027-01-08T16:01', 1], ['2027-01-15T16:01', 0]]) {
      await at(p, date);
      const rows = (await shows('[data-dated] li')).filter((r) => /^Jan /.test(r));
      const lists = await page.evaluate(() => [...document.querySelectorAll('.offer[data-dated], .drop[data-dated]')].filter((l) => l.getClientRects().length > 0 && /Jan \d/.test(l.textContent)).length);
      check(rows.length === want && (want ? lists >= 1 : lists === 0), `${p} on ${date}: ${want} drop-off week(s) show${want ? '' : ', and the list is gone'}`);
    }
  }
}
// The day after the reopening, on every page: no move line and no reopening line.
for (const p of paths) {
  await at(p, NEXT);
  const left = [...await shows('.move-line'), ...await shows('.reopen')];
  check(!left.length, `${p} on ${NEXT}: no move line and no reopening line${left.length ? ` (saw: ${left.join(' | ')})` : ''}`);
}
// /contact and the footer: "hours" only when the CMS lists hours.
for (const date of [`${REOPENS}T12:00`, NEXT]) {
  await at('/contact', date);
  const heads = await shows('main h2');
  const foot = (await shows('footer h2'))[0] ?? '';
  check(heads.some((h) => /^Hours$/i.test(h)) === hasHours && /hours/i.test(foot) === hasHours, `/contact on ${date}: ${hasHours ? 'the Hours heading and "hours" in the footer heading show with the hours' : 'no Hours heading, and the footer heading reads "Location and contact" (no hours in the CMS)'} (footer: ${foot})`);
}
// /move after the reopening: the closure's logistics and its stand-in line are gone; the campaign stays.
await at('/move', NEXT);
{
  const h2s = await shows('main h2');
  check(!(await shows('#repairs-none')).length && !h2s.some((h) => /Move Logistics/i.test(h)) && !(await shows('main h3')).some((h) => /Limited Offerings/i.test(h)) && (await shows('#campaign h2')).length >= 1 && !(await shows('main')).some((t) => /we've reopened/i.test(t)), `/move on ${NEXT}: Move Logistics, the limited offerings, and their stand-in line are gone; the campaign stays, and no "we've reopened" line is added`);
}
// /donate-a-bike always says where to bring a bike.
for (const date of [`${REOPENS}T12:00`, NEXT, '2027-06-01']) {
  await at('/donate-a-bike', date);
  const where = await shows('#drop-off .lede');
  check(where.some((t) => /2617 W Holden Pl/.test(t)) && where.some((t) => /Drop off any bike/.test(t)), `/donate-a-bike on ${date}: where to bring a bike shows (${where.join(' | ')})`);
}
// The New Hub Club: never featured after December 31, 2026.
for (const p of ['/donate', '/move']) {
  for (const [date, want] of [['2026-12-31T23:58', true], ['2027-01-01T00:01', false]]) {
    await at(p, date);
    const club = await shows('.notice[data-until="2026-12-31T23:59"]');
    check(want ? club.length === 1 && /New Hub Club/i.test(club[0]) : club.length === 0, `${p} on ${date}: the New Hub Club notice ${want ? 'shows' : 'is gone'}`);
  }
}
// The browser's own clock, with no ?date=: Denver time decides, not the visitor's (Tokyo here).
for (const [utc, want, what] of [[`${NEXT}T05:00:00Z`, true, 'the reopening day, 10 pm in Denver (the next day in Tokyo)'], [`${NEXT}T07:30:00Z`, false, 'the day after the reopening, 12:30 am in Denver']]) {
  const c = await browser.newContext({ viewport: { width: 1280, height: 900 }, timezoneId: 'Asia/Tokyo' });
  const p = await c.newPage();
  await p.clock.install({ time: new Date(utc) });
  await p.goto(`${base}/about`, { waitUntil: 'load' });
  const line = await p.locator('.move-line').isVisible();
  check(line === want, `/about at ${what}: the move line ${want ? 'shows' : 'is gone'}`);
  await c.close();
}
// ?date= must never work on bikestogether.org.
const m = fs.readFileSync('public/js/site.js', 'utf8').match(/var PREVIEW = (\/.*\/i?)\.test\(location\.hostname\)/);
const re = m && new Function(`return ${m[1]}`)();
check(!!re && ['bikestogether.elf.rolln.ai', 'elf-bikestogether.vercel.app', 'localhost'].every((h) => re.test(h)) && ['bikestogether.org', 'www.bikestogether.org', 'bikestogether.org.evil.example', 'elf.rolln.ai.evil.example', 'vercel.app.evil.example'].every((h) => !re.test(h)), '?date= works on the preview hosts only, never on bikestogether.org');
await ctx.close();

// The phone and tablet menu, from the keyboard.
for (const width of [320, 390, 768, 1023]) {
  const phone = await browser.newContext({ viewport: { width, height: 844 } });
  const p = await phone.newPage();
  await p.goto(`${base}/services`, { waitUntil: 'load' });
  const open = () => p.evaluate(() => document.querySelector('details.menu').open);
  const links = () => p.evaluate(() => [...document.querySelectorAll('.menu__panel a')].filter((a) => { const b = a.getBoundingClientRect(); return b.height >= 44 && b.width > 0 && b.left >= 0 && b.right <= innerWidth; }).map((a) => a.textContent.trim()));
  check(!(await open()) && (await links()).length === 0, `@${width}: the menu starts closed`);
  check(await p.evaluate(() => ['.top__logo', '.top__actions a[href="/#get-or-fix"]', '.top__actions .btn--donate', 'details.menu summary'].every((s) => { const el = document.querySelector(s); const b = el?.getBoundingClientRect(); return b && b.height >= 44 && b.width > 0 && b.left >= 0 && b.right <= innerWidth && b.top >= 0 && b.bottom <= 140; })), `@${width}: the header holds the logo, Get or fix a bike, Donate, and Menu, each big enough to press`);
  await p.locator('details.menu summary').focus();
  await p.keyboard.press('Enter');
  const shown = await links();
  check(await open() && shown.length >= 12, `@${width}: Enter opens the menu, and its ${shown.length} links show, each big enough to press`);
  await p.keyboard.press('Tab');
  check(await p.evaluate(() => !!document.activeElement.closest('.menu__panel')), `@${width}: Tab moves into the open menu`);
  await p.keyboard.press('Escape');
  check(!(await open()) && await p.evaluate(() => document.activeElement.matches('details.menu summary')), `@${width}: Escape closes the menu and puts focus back on Menu`);
  // On a phone the open panel fills the screen below the header, so there is no outside to click.
  await p.locator('details.menu summary').click();
  const below = await p.evaluate(() => document.querySelector('.menu__panel').getBoundingClientRect().bottom);
  if (below < 800) {
    await p.mouse.click(5, Math.round(below) + 20);
    check(!(await open()), `@${width}: a click outside closes the menu`);
  }
  await phone.close();
}
// Wide screens: the four links show in the header, and Menu does not.
{
  const wide = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const p = await wide.newPage();
  await p.goto(`${base}/`, { waitUntil: 'load' });
  check((await p.locator('.top__nav a:visible').count()) === 4 && !(await p.locator('details.menu').isVisible()), '@1280: the four main links show, and Menu does not');
  await wide.close();
}
// Without JavaScript the menu opens and closes (it is a <details>), and dated rows still show as built.
{
  const plain = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
  const p = await plain.newPage();
  await p.goto(`${base}/`, { waitUntil: 'load' });
  await p.locator('details.menu summary').click();
  check(await p.locator('.menu__panel a:visible').count() >= 12, 'with no JavaScript, Menu opens and its links show');
  await p.locator('details.menu summary').click();
  check(!(await p.locator('.menu__panel').isVisible()), 'with no JavaScript, Menu closes again');
  await p.goto(`${base}/move`, { waitUntil: 'load' });
  check(await p.locator('.move-line').isVisible(), 'with no JavaScript /move shows the move line, as built');
  await plain.close();
}
await browser.close();
console.log(bad ? `check-dates: ${bad} problem(s) in ${n} checks` : `check-dates: ${n} checks pass. The move line (on every page), the closure on /move, the hours wording on /contact and in the footer, Quick Repairs, the drop-off weeks, and the New Hub Club leave the page by Denver time with no rebuild, ?date= works on the preview hosts only, and the menu opens, closes on Escape and on a click outside, returns focus, and works with no JavaScript.`);
process.exit(bad ? 1 : 0);
