// Checks, in a browser, that dated rows leave the page once they are over, with
// no rebuild, and that the phone menu works from the keyboard and with no
// JavaScript. The clock is moved two ways: with ?date=, which public/js/site.js
// honors on preview hosts only, and with the browser's own clock. The browser is
// set to Tokyo time on purpose: Denver time decides.
// What is dated (src/content/events): holiday hours on Plan Your Visit and Hours,
// Tours & Location (with the Holiday Hours link beside the hours line in every
// header bar and footer), the calendar, the upcoming list on News & Events (the
// next 10 only), STEAM camps, Homeschool Days, lectures, and the Pumpkin Patch.
// For every page with a dated list, the clock is moved to the day after each of
// its last days, and on each one the rows, months, lists, and stand-in lines
// that show must be exactly the ones that should.
//   node scripts/check-dates.mjs [base-url]
import fs from 'node:fs';
import { input, launch } from './lib/browser.mjs';
const { base, paths } = input([390]);
let bad = 0, n = 0;
const check = (ok, what) => { n++; if (ok) console.log('ok   ' + what); else { bad++; console.log('FAIL ' + what); } };
const browser = await launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, timezoneId: 'Asia/Tokyo' });
const page = await ctx.newPage();
const at = (path, stamp) => page.goto(`${base}${path}${stamp ? `?date=${stamp}` : ''}`, { waitUntil: 'load' });
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Denver' }).format(new Date());
const nextDay = (stamp) => { const d = new Date(`${stamp.slice(0, 10)}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + 1); return d.toISOString().slice(0, 10); };

// What the page shows now, and what it should show at this stamp, worked out from
// the rows' own data-until and the list's data-limit.
const SEE = (stamp) => {
  const shows = (el) => !el.closest('[hidden]') && el.getClientRects().length > 0;
  const lists = [...document.querySelectorAll('[data-dated]')].filter((l) => !l.parentElement.closest('[data-dated]'));
  const out = [];
  for (const [i, list] of lists.entries()) {
    const rows = [...list.querySelectorAll('[data-until]')];
    const limit = +[...list.querySelectorAll('[data-limit]'), list].map((x) => x.getAttribute('data-limit')).find(Boolean) || 0;
    const live = rows.filter((r) => r.getAttribute('data-until') >= stamp);
    const want = new Set(limit ? live.slice(0, limit) : live);
    const wrong = rows.filter((r) => shows(r) !== want.has(r)).map((r) => `${r.querySelector('.event-when')?.textContent.trim()} ${want.has(r) ? 'is hidden' : 'still shows'}`);
    for (const m of list.querySelectorAll('[data-month]')) {
      const has = [...m.querySelectorAll('[data-until]')].some((r) => want.has(r));
      if (shows(m) !== has) wrong.push(`month ${m.querySelector('h3, h4').textContent} ${has ? 'is hidden' : 'still shows, empty'}`);
    }
    if (shows(list) !== want.size > 0) wrong.push(`the list ${want.size ? 'is hidden' : 'still shows, empty'}`);
    const none = [list, ...list.querySelectorAll('[data-none]')].map((x) => x.getAttribute('data-none')).find(Boolean);
    const stand = none ? document.querySelector(none) : null;
    if (stand && shows(stand) !== !want.size) wrong.push(`the stand-in line ${want.size ? 'shows beside rows' : 'is missing'}`);
    out.push({ i, id: list.id || list.parentElement.id || list.closest('section')?.id, rows: rows.length, shown: want.size, wrong });
  }
  // The Holiday Hours link beside the hours line.
  for (const d of document.querySelectorAll('.dated[data-until]')) {
    if (shows(d) !== (d.getAttribute('data-until') >= stamp)) out.push({ id: 'holiday link', rows: 1, shown: 0, wrong: [`the Holiday Hours link ${d.getAttribute('data-until') >= stamp ? 'is hidden' : 'still shows'}`] });
  }
  return out;
};

const datedPages = paths.filter((p) => {
  const f = `.vercel/output/static${p.endsWith('/') ? `${p}index.html` : p}`;
  return fs.existsSync(f) && /data-dated/.test(fs.readFileSync(f, 'utf8'));
});
check(datedPages.length >= 8, `${datedPages.length} pages have dated lists (${datedPages.join(', ')})`);
for (const p of datedPages) {
  await at(p);
  const ends = [...new Set(await page.evaluate(() => [...document.querySelectorAll('[data-dated] [data-until]')].map((r) => r.getAttribute('data-until'))))].sort();
  // Today, the last minute of each last day for the first few, the day after each, and the day after the last one.
  const stamps = [`${today}T12:00`];
  for (const e of [...ends.slice(0, 4), ...ends.slice(-1)]) stamps.push(e, `${nextDay(e)}T00:01`);
  for (const stamp of [...new Set(stamps)]) {
    await at(p, stamp);
    const seen = await page.evaluate(SEE, stamp);
    const wrong = seen.flatMap((s) => s.wrong.map((w) => `${s.id}: ${w}`));
    check(!wrong.length, `${p} on ${stamp}: ${seen.map((s) => `${s.id} ${s.shown}/${s.rows}`).join(', ')}${wrong.length ? ` (${wrong.slice(0, 4).join('; ')})` : ''}`);
  }
}
// The Holiday Hours heading leaves with its last row, and so does the link beside the hours line.
{
  const last = await (async () => { await at('/plan-your-visit/'); return page.evaluate(() => [...document.querySelectorAll('#holiday-hours [data-until]')].map((r) => r.getAttribute('data-until')).sort().at(-1)); })();
  if (last) {
    for (const [stamp, want] of [[last, true], [`${nextDay(last)}T00:01`, false]]) {
      for (const p of ['/plan-your-visit/', '/plan-your-visit/admission-hours-tours-location.html', '/']) {
        await at(p, stamp);
        const head = await page.locator('#holiday-hours > h3').isVisible().catch(() => false);
        const link = await page.locator('.dated a').first().isVisible();
        check((p === '/' || head === want) && link === want, `${p} on ${stamp}: the Holiday Hours ${p === '/' ? '' : 'heading and the '}link ${want ? 'show' : 'are gone'}`);
      }
    }
  }
}
// News & Events shows the next 10 only, and the next ones move up as the first end.
{
  await at('/news-events/');
  const ends = await page.evaluate(() => [...document.querySelectorAll('[data-limit] [data-until]')].map((r) => r.getAttribute('data-until')));
  for (const stamp of [`${today}T12:00`, `${nextDay(ends[0])}T00:01`, `${nextDay(ends[4] ?? ends[0])}T00:01`]) {
    await at('/news-events/', stamp);
    const shown = await page.locator('[data-limit] [data-until]:visible').count();
    const want = Math.min(10, ends.filter((e) => e >= stamp).length);
    check(shown === want, `/news-events/ on ${stamp}: ${shown} upcoming rows show (want ${want}, the next 10 at most)`);
  }
}
// The browser's own clock, with no ?date=: Denver time decides, not the visitor's (Tokyo here).
{
  await at('/plan-your-visit/calendar-of-events.html');
  const first = await page.evaluate(() => [...document.querySelectorAll('[data-dated] [data-until]')].map((r) => r.getAttribute('data-until')).sort()[0]);
  const day = first.slice(0, 10), next = nextDay(first);
  for (const [utc, want, what] of [[`${next}T05:00:00Z`, true, `10 pm on ${day} in Denver (already ${next} in Tokyo)`], [`${next}T07:30:00Z`, false, `12:30 am on ${next} in Denver`]]) {
    const c = await browser.newContext({ viewport: { width: 1280, height: 900 }, timezoneId: 'Asia/Tokyo' });
    const p = await c.newPage();
    await p.clock.install({ time: new Date(utc) });
    await p.goto(`${base}/plan-your-visit/calendar-of-events.html`, { waitUntil: 'load' });
    const row = await p.locator(`[data-until="${first}"]`).first().isVisible();
    check(row === want, `calendar at ${what}: the row that ends ${first} ${want ? 'shows' : 'is gone'}`);
    await c.close();
  }
}
// ?date= must never work on wmmi.org.
const m = fs.readFileSync('public/js/site.js', 'utf8').match(/var PREVIEW = (\/.*\/i?)\.test\(location\.hostname\)/);
const re = m && new Function(`return ${m[1]}`)();
check(!!re && ['wmmi.elf.rolln.ai', 'elf-wmmi.vercel.app', 'localhost'].every((h) => re.test(h)) && ['wmmi.org', 'www.wmmi.org', 'wmmi.org.evil.example', 'elf.rolln.ai.evil.example', 'vercel.app.evil.example'].every((h) => !re.test(h)), '?date= works on the preview hosts only, never on wmmi.org');
await ctx.close();

// Menu at every width (design review D9), from the keyboard.
for (const width of [320, 390, 768, 1099, 1440]) {
  const phone = await browser.newContext({ viewport: { width, height: 844 } });
  const p = await phone.newPage();
  await p.goto(`${base}/plan-your-visit/`, { waitUntil: 'load' });
  const open = () => p.evaluate(() => document.querySelector('details.menu').open);
  const links = () => p.evaluate(() => [...document.querySelectorAll('.menu-panel a')].filter((a) => { if (!a.checkVisibility()) return false; const b = a.getBoundingClientRect(); return b.height >= 24 && b.width > 0 && b.left >= 0 && b.right <= innerWidth; }).map((a) => a.textContent.trim()));
  check(!(await open()) && (await links()).length === 0, `@${width}: the menu starts closed`);
  check(await p.evaluate(() => [['.site-head .brand', 40], ['.actions a[href="/get-involved/donations.html"]', 44], ['.actions .btn-solid', 44], ['details.menu summary', 44]].every(([s, min]) => { const el = document.querySelector(s); const b = el?.getBoundingClientRect(); return b && b.height >= min && b.width >= min && b.left >= 0 && b.right <= innerWidth && b.top >= 0 && b.bottom <= 140; })), `@${width}: the header holds the logo, Donate, Museum Tickets, and Menu, each big enough to press (the logo 40px or more, the rest 44px)`);
  await p.locator('details.menu summary').focus();
  await p.keyboard.press('Enter');
  const shown = await links();
  check(await open() && shown.length >= 30, `@${width}: Enter opens the menu, and its ${shown.length} links show`);
  await p.keyboard.press('Tab');
  check(await p.evaluate(() => !!document.activeElement.closest('.menu-panel')), `@${width}: Tab moves into the open menu`);
  await p.keyboard.press('Escape');
  check(!(await open()) && await p.evaluate(() => document.activeElement.matches('details.menu summary')), `@${width}: Escape closes the menu and puts focus back on Menu`);
  await p.locator('details.menu summary').click();
  const below = await p.evaluate(() => document.querySelector('.menu-panel').getBoundingClientRect().bottom);
  if (below < 800) {
    await p.mouse.click(5, Math.round(below) + 20);
    check(!(await open()), `@${width}: a click outside closes the menu`);
  }
  await phone.close();
}
// Wide screens: the four main links show in the header, then Menu right after them.
{
  const wide = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await wide.newPage();
  await p.goto(`${base}/`, { waitUntil: 'load' });
  const row = await p.evaluate(() => { const links = [...document.querySelectorAll('.site-head .nav a')].filter((a) => a.checkVisibility()); const m = document.querySelector('details.menu summary').getBoundingClientRect(); const last = links.at(-1)?.getBoundingClientRect(); return { n: links.length, beside: !!last && m.left >= last.right && m.left - last.right < 40 && Math.abs(m.top - last.top) < 8 }; });
  check(row.n === 4 && row.beside, '@1440: the four main links show, with Menu right beside them');
  await wide.close();
}
// Without JavaScript the menu opens and closes (it is a <details>), and dated rows still show as built.
{
  const plain = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
  const p = await plain.newPage();
  await p.goto(`${base}/`, { waitUntil: 'load' });
  await p.locator('details.menu summary').click();
  check(await p.locator('.menu-panel a:visible').count() >= 30, 'with no JavaScript, Menu opens and its links show');
  await p.locator('details.menu summary').click();
  check(!(await p.locator('.menu-panel').isVisible()), 'with no JavaScript, Menu closes again');
  await p.goto(`${base}/plan-your-visit/calendar-of-events.html`, { waitUntil: 'load' });
  check(await p.locator('[data-dated] [data-until]:visible').count() > 0, 'with no JavaScript the calendar shows its rows, as built');
  await plain.close();
}
await browser.close();
console.log(bad ? `check-dates: ${bad} problem(s) in ${n} checks` : `check-dates: ${n} checks pass. Holiday hours, the calendar, the next 10 on News & Events, camps, Homeschool Days, lectures, and the Pumpkin Patch leave the page by Denver time with no rebuild, months and lists go with their last row and the museum's own line takes their place, ?date= works on the preview hosts only, and the menu opens, closes on Escape and on a click outside, returns focus, and works with no JavaScript.`);
process.exit(bad ? 1 : 0);
