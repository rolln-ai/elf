// Checks, in a browser, that an event leaves the page once it is over, with no
// rebuild, and that the phone menu works from the keyboard. The clock is set
// with ?date=, which public/js/site.js honors on preview hosts only.
//   node scripts/check-dates.mjs [base-url]      (default http://localhost:41162)
// For every event in src/content/events it loads the Events page and the home
// page on the day before it ends and the day after; with none left the home
// page's list is gone and the Events page shows its own line. The browser is
// set to Tokyo time on purpose: Fort Collins time decides.
import fs from 'node:fs';
import yaml from 'yaml';
import { input, launch } from './lib/browser.mjs';
const { base } = input([390]);
let bad = 0, n = 0;
const check = (ok, what) => { n++; if (!ok) { bad++; console.log('FAIL ' + what); } };
const events = fs.readdirSync('src/content/events').filter((f) => f.endsWith('.md')).map((f) => yaml.parse(fs.readFileSync(`src/content/events/${f}`, 'utf8').split('---')[1]));
const day = (stamp, add) => { const d = new Date(`${stamp.slice(0, 10)}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + add); return d.toISOString().slice(0, 10); };
const browser = await launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, timezoneId: 'Asia/Tokyo' });
const page = await ctx.newPage();
const look = async (path, date) => {
  await page.goto(`${base}${path}?date=${date}`, { waitUntil: 'load' });
  return page.evaluate(() => {
    const seen = (el) => !!el && el.getClientRects().length > 0;
    const list = document.querySelector('[data-events]');
    return { titles: [...document.querySelectorAll('[data-event]')].filter(seen).map((e) => e.querySelector('h2, h3').textContent.trim()), list: seen(list), none: seen(document.querySelector('[data-none]')) };
  });
};
for (const e of events) for (const path of ['/events/', ...(e.home ? ['/'] : [])]) {
  const before = `${e.end.slice(0, 11)}${String(Math.max(0, +e.end.slice(11, 13) - 1)).padStart(2, '0')}:00`;
  check((await look(path, before)).titles.includes(e.title), `${path}: an hour before it ends, "${e.title}" should show`);
  check(!(await look(path, day(e.end, 1))).titles.includes(e.title), `${path}: the day after, "${e.title}" should be gone`);
}
const after = day(events.map((e) => e.end).sort().at(-1), 2);
const none = await look('/events/', after), home = await look('/', after);
check(!none.titles.length && none.none, 'with no event left, the Events page should show its own line');
check(!home.titles.length && !home.list, "with no event left, the home page's list should be gone");

// ?date= must never work on RMRP's own domain.
const m = fs.readFileSync('public/js/site.js', 'utf8').match(/var PREVIEW = (\/.*\/i?)\.test\(location\.hostname\)/);
const re = m && new Function(`return ${m[1]}`)();
check(!!re && ['rmrp.elf.rolln.ai', 'elf-rmrp.vercel.app', 'localhost'].every((h) => re.test(h)) && ['rmrp.org', 'www.rmrp.org', 'rmrp.org.evil.example', 'elf.rolln.ai.evil.example'].every((h) => !re.test(h)), '?date= must work on preview hosts only');

// The phone menu, from the keyboard.
for (const width of [390, 900]) {
  const phone = await browser.newContext({ viewport: { width, height: 844 } });
  const p = await phone.newPage();
  await p.goto(`${base}/`, { waitUntil: 'load' });
  const open = () => p.evaluate(() => document.getElementById('menu').getAttribute('aria-expanded') === 'true' && document.getElementById('nav').getClientRects().length > 0);
  check(!(await open()), `@${width}: the menu starts closed`);
  await p.locator('#menu').focus();
  await p.keyboard.press('Enter');
  check(await open(), `@${width}: Enter opens the menu`);
  check((await p.evaluate(() => [...document.querySelectorAll('#nav a')].filter((a) => a.getClientRects().length).length)) >= 6, `@${width}: the open menu shows its links`);
  await p.keyboard.press('Tab');
  check(await p.evaluate(() => !!document.activeElement.closest('#nav')), `@${width}: Tab moves into the open menu`);
  await p.keyboard.press('Escape');
  check(!(await open()) && await p.evaluate(() => document.activeElement.id === 'menu'), `@${width}: Escape closes the menu and puts focus back on its button`);
  await phone.close();
}
// Without JavaScript the menu's links simply show.
{
  const plain = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
  const p = await plain.newPage();
  await p.goto(`${base}/`, { waitUntil: 'load' });
  check((await p.locator('#nav a:visible').count()) >= 6, 'with no JavaScript the menu links show');
  await plain.close();
}
await browser.close();
console.log(bad ? `check-dates: ${bad} problem(s) in ${n} checks` : `check-dates: ${n} checks pass. ${events.length} events leave the page by date, and the menu works from the keyboard and without JavaScript`);
process.exit(bad ? 1 : 0);
