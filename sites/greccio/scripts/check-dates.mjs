// Checks, in a browser, that events leave /event-list once they are over, with
// no rebuild, that the page says so honestly when none are left, and that the
// phone menu works from the keyboard. The clock is moved with ?date=, which
// public/js/site.js honors on preview hosts only. The browser is set to Tokyo
// time on purpose: Colorado Springs (Denver) time decides.
// Greccio's one event in the CMS is already over, so the build leaves it out.
// To test the page's own clock, this adds a test event to the page as the build
// writes one (same markup), through a route in the browser, and moves the
// clock past it.
//   node scripts/check-dates.mjs [base-url]
import fs from 'node:fs';
import { input, launch } from './lib/browser.mjs';
const { base } = input([390]);
let bad = 0, n = 0;
const check = (ok, what) => { n++; if (ok) console.log('ok   ' + what); else { bad++; console.log('FAIL ' + what); } };
const browser = await launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, timezoneId: 'Asia/Tokyo' });
const page = await ctx.newPage();
const state = () => page.evaluate(() => {
  const shows = (el) => !!el && el.getClientRects().length > 0;
  return { events: [...document.querySelectorAll('[data-events] [data-until]')].filter(shows).map((e) => e.querySelector('h3')?.textContent.trim()), none: shows(document.querySelector('#no-events')) };
});
// As built today: every event in the CMS is over, so the empty line shows, with and without the script.
await page.goto(`${base}/event-list`, { waitUntil: 'load' });
let s = await state();
check(s.events.length === 0 && s.none, `/event-list today: no event listed, and "There are no upcoming events right now." shows`);
// A test event, written into the page the way the build writes one: Wed., March 3, 2027, 11:30 to 13:00 Colorado Springs time.
const LIST = (u) => new URL(u).pathname === "/event-list";
const EVENT = '<article class="entry event" data-until="2027-03-03T13:00" data-end="2027-03-03T13:00-07:00"><h3>Test event</h3><div class="meta"><p><b>Wednesday, March 3, 2027, 11:30 am to 1:00 pm</b></p></div></article>';
await page.route(LIST, async (route) => {
  const res = await route.fetch();
  let html = await res.text();
  html = html.replace(/(<section class="group" aria-label="Upcoming events" data-events data-none="#no-events")\s+hidden(="")?>/, '$1>').replace(/(data-none="#no-events"[^>]*>)/, `$1${EVENT}`).replace(/id="no-events">/, 'id="no-events" hidden>');
  await route.fulfill({ response: res, body: html });
});
for (const [date, shows] of [['2027-03-02', true], ['2027-03-03T12:59', true], ['2027-03-03T13:01', false], ['2027-03-04', false]]) {
  await page.goto(`${base}/event-list?date=${date}`, { waitUntil: 'load' });
  s = await state();
  check(shows ? s.events.includes('Test event') && !s.none : !s.events.length && s.none, `/event-list on ${date}: the test event ${shows ? 'shows' : 'is gone and the empty line shows'}`);
}
// Without moving the clock, the real time decides: the test event is still to come.
await page.goto(`${base}/event-list`, { waitUntil: 'load' });
s = await state();
check(s.events.includes('Test event') && !s.none, '/event-list now: the test event (March 2027) shows');
await page.unroute(LIST);
// The event's old detail page is gone (410), and the map says so.
const gone = await page.goto(`${base}/event-details/teller-county-building-firm-foundations-luncheon`, { waitUntil: 'load' });
check([404, 410].includes(gone.status()), `/event-details/teller-county-building-firm-foundations-luncheon answers ${gone.status()} (410 on Vercel; the local server answers 404)`);
// ?date= must never work on Greccio's own domain.
const m = fs.readFileSync('public/js/site.js', 'utf8').match(/var PREVIEW = (\/.*\/i?)\.test\(location\.hostname\)/);
const re = m && new Function(`return ${m[1]}`)();
check(!!re && ['greccio.elf.rolln.ai', 'elf-greccio.vercel.app', 'localhost'].every((h) => re.test(h)) && ['greccio.org', 'www.greccio.org', 'greccio.org.evil.example', 'elf.rolln.ai.evil.example'].every((h) => !re.test(h)), '?date= works on preview hosts only');
await ctx.close();

// The phone menu, from the keyboard.
for (const width of [320, 390, 880]) {
  const phone = await browser.newContext({ viewport: { width, height: 844 } });
  const p = await phone.newPage();
  await p.goto(`${base}/`, { waitUntil: 'load' });
  const open = () => p.evaluate(() => document.querySelector('button[aria-controls="navigation"]').getAttribute('aria-expanded') === 'true');
  const links = () => p.evaluate(() => [...document.querySelectorAll('#navigation a')].filter((a) => { const b = a.getBoundingClientRect(); return b.height >= 44 && b.width > 0 && b.left >= 0 && b.right <= innerWidth; }).map((a) => a.textContent.trim()));
  check(!(await open()) && (await links()).length === 0, `@${width}: the menu starts closed`);
  await p.locator('button[aria-controls="navigation"]').focus();
  await p.keyboard.press('Enter');
  const shown = await links();
  check(await open() && shown.length >= 4, `@${width}: Enter opens the menu, and its links show, each big enough to press (${shown.join(', ')})`);
  check(['Pay rent', 'Maintenance'].every((l) => shown.some((s) => s.startsWith(l))) || await p.evaluate(() => ['Pay rent', 'Maintenance'].every((l) => [...document.querySelectorAll('header a')].some((a) => a.textContent.trim().startsWith(l) && a.getClientRects().length))), `@${width}: Pay rent and Maintenance are at most one tap away`);
  await p.keyboard.press('Tab');
  check(await p.evaluate(() => !!document.activeElement.closest('#navigation')), `@${width}: Tab moves into the open menu`);
  await p.keyboard.press('Escape');
  check(!(await open()) && await p.evaluate(() => document.activeElement.matches('button[aria-controls="navigation"]')), `@${width}: Escape closes the menu and puts focus back on its button`);
  await phone.close();
}
// Without JavaScript the menu links show in a row, and the event list still says what it was built with.
{
  const plain = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
  const p = await plain.newPage();
  await p.goto(`${base}/`, { waitUntil: 'load' });
  check((await p.locator('#navigation a:visible').count()) >= 4, 'with no JavaScript the main links show');
  await p.goto(`${base}/event-list`, { waitUntil: 'load' });
  check(await p.locator('#no-events').isVisible(), 'with no JavaScript the event list shows its empty line, as built');
  await plain.close();
}
await browser.close();
console.log(bad ? `check-dates: ${bad} problem(s) in ${n} checks` : `check-dates: ${n} checks pass. Events leave /event-list by Colorado Springs time with no rebuild, the empty line is honest, and the menu works from the keyboard and without JavaScript`);
process.exit(bad ? 1 : 0);
