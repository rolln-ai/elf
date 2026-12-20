// Checks, in a browser, that events leave /events once they are over, with no
// rebuild, that the page says so honestly when none are left, and that the
// phone menu works from the keyboard. The clock is moved with ?date=, which
// public/js/site.js honors on preview hosts only. The browser is set to Tokyo
// time on purpose: Salida (Denver) time decides.
// Both of CFTT's events in the CMS are over, so the build hides them. To test
// the page's own clock going forward, this adds a test event to the page the
// way the build writes one (same markup), through a route in the browser, and
// moves the clock past it; it also moves the clock back to before each real
// event, to see the real ones show and leave.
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
  return { events: [...document.querySelectorAll('[data-events] [data-until]')].filter(shows).map((e) => e.querySelector('h2')?.textContent.trim()), none: shows(document.querySelector('#none')) };
});
// As built today: every event in the CMS is over, so the empty state shows.
await page.goto(`${base}/events`, { waitUntil: 'load' });
let s = await state();
check(s.events.length === 0 && s.none, '/events today: no event listed, and "No upcoming events" shows');
// The real events, with the clock moved back (Salida time).
for (const [date, want] of [
  ['2024-09-01', ['Gleaning', 'Earth to Table Fundraiser']],
  ['2024-09-21T13:59', ['Gleaning', 'Earth to Table Fundraiser']],
  ['2024-09-21T14:01', ['Earth to Table Fundraiser']],
  ['2025-06-05T20:59', ['Earth to Table Fundraiser']],
  ['2025-06-05T21:01', []],
]) {
  await page.goto(`${base}/events?date=${date}`, { waitUntil: 'load' });
  s = await state();
  check(want.every((t) => s.events.some((e) => e.startsWith(t))) && s.events.length === want.length && s.none === !want.length, `/events on ${date}: ${want.length ? want.join(' and ') : 'nothing'} shows${want.length ? '' : ', and the empty state does'} (saw: ${s.events.join(', ') || 'none'})`);
}
// A test event, written into the page the way the build writes one: Wed., March 3, 2027, 11:30 to 13:00 Salida time.
const LIST = (u) => new URL(u).pathname === '/events';
const EVENT = '<article data-until="2027-03-03T13:00"><p class="date"><time datetime="2027-03-03T11:30">Wednesday, March 3, 2027</time>, 11:30 am to 1:00 pm</p><h2>Test event</h2></article>';
await page.route(LIST, async (route) => {
  const res = await route.fetch();
  const html = (await res.text()).replace(/(<div class="events" data-events data-none="#none")[^>]*>/, `$1>${EVENT}`).replace(/(<section class="prose" aria-labelledby="none-h" id="none")>/, '$1 hidden>');
  await route.fulfill({ response: res, body: html });
});
for (const [date, shows] of [['2027-03-02', true], ['2027-03-03T12:59', true], ['2027-03-03T13:01', false], ['2027-03-04', false]]) {
  await page.goto(`${base}/events?date=${date}`, { waitUntil: 'load' });
  s = await state();
  check(shows ? s.events.includes('Test event') && !s.none : !s.events.length && s.none, `/events on ${date}: the test event ${shows ? 'shows' : 'is gone and the empty state shows'}`);
}
// Without moving the clock, the real time decides: the test event is still to come.
await page.goto(`${base}/events`, { waitUntil: 'load' });
s = await state();
check(s.events.includes('Test event') && !s.none, '/events now: the test event (March 2027) shows');
await page.unroute(LIST);
// ?date= must never work on CFTT's own domain.
const m = fs.readFileSync('public/js/site.js', 'utf8').match(/var PREVIEW = (\/.*\/i?)\.test\(location\.hostname\)/);
const re = m && new Function(`return ${m[1]}`)();
check(!!re && ['farmtotable.elf.rolln.ai', 'elf-farmtotable.vercel.app', 'localhost'].every((h) => re.test(h)) && ['coloradofarmtotable.org', 'www.coloradofarmtotable.org', 'coloradofarmtotable.org.evil.example', 'elf.rolln.ai.evil.example'].every((h) => !re.test(h)), '?date= works on the preview hosts only, never on coloradofarmtotable.org');
await ctx.close();

// The phone menu, from the keyboard.
for (const width of [320, 390, 900]) {
  const phone = await browser.newContext({ viewport: { width, height: 844 } });
  const p = await phone.newPage();
  await p.goto(`${base}/`, { waitUntil: 'load' });
  const open = () => p.evaluate(() => document.getElementById('toggle').getAttribute('aria-expanded') === 'true');
  const links = () => p.evaluate(() => [...document.querySelectorAll('#links a')].filter((a) => { const b = a.getBoundingClientRect(); return b.height >= 44 && b.width > 0 && b.left >= 0 && b.right <= innerWidth; }).map((a) => a.textContent.trim()));
  check(!(await open()) && (await links()).length === 0, `@${width}: the menu starts closed`);
  await p.locator('#toggle').focus();
  await p.keyboard.press('Enter');
  const shown = await links();
  check(await open() && shown.length === 4, `@${width}: Enter opens the menu, and its four links show, each big enough to press (${shown.join(', ')})`);
  check(await p.evaluate(() => ['Volunteer', 'Donate'].every((l) => [...document.querySelectorAll('header .actions a')].some((a) => a.textContent.trim().startsWith(l) && a.getBoundingClientRect().height >= 44))), `@${width}: Volunteer and Donate stay in the header beside the menu`);
  check(await p.evaluate(() => !!document.activeElement.closest('#links')), `@${width}: focus moves into the open menu`);
  await p.keyboard.press('Escape');
  check(!(await open()) && await p.evaluate(() => document.activeElement.id === 'toggle'), `@${width}: Escape closes the menu and puts focus back on its button`);
  await phone.close();
}
// Without JavaScript the menu links show in a row, and the event list still says what it was built with.
{
  const plain = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
  const p = await plain.newPage();
  await p.goto(`${base}/`, { waitUntil: 'load' });
  check((await p.locator('#links a:visible').count()) === 4, 'with no JavaScript the four main links show');
  await p.goto(`${base}/events`, { waitUntil: 'load' });
  check(await p.locator('#none').isVisible(), 'with no JavaScript /events shows its empty state, as built');
  await plain.close();
}
await browser.close();
console.log(bad ? `check-dates: ${bad} problem(s) in ${n} checks` : `check-dates: ${n} checks pass. Events leave /events by Salida time with no rebuild, the empty state is honest, ?date= works on the preview hosts only, and the phone menu opens, closes on Escape, and returns focus.`);
process.exit(bad ? 1 : 0);
