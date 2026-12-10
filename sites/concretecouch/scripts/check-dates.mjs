// Past events must leave the page even when the site has not been rebuilt.
// Loads pages with the browser clock moved forward and reports which event
// rows are on screen. Run the site first (node scripts/serve.mjs).
//   node scripts/check-dates.mjs [base] [dates] [paths]
//   node scripts/check-dates.mjs http://localhost:41100 2026-12-14,2027-01-03 /,/concrete-coyote
// Exit 1 if a row whose day has passed is still visible, or a list that is out
// of dates shows no line saying so.
import { createRequire } from 'node:module';
const require = createRequire(new URL('../../../package.json', import.meta.url));
const { chromium } = require('playwright');
const base = (process.argv[2] || 'http://localhost:41100').replace(/\/$/, '');
const dates = (process.argv[3] || '2026-12-14,2027-01-03').split(',');
const paths = (process.argv[4] || '/,/concrete-coyote,/volunteer,/programs/voluntopia,/programs/music-jam,/calendar').split(',');
const browser = await chromium.launch({ channel: 'chrome' });
let bad = 0;
for (const day of dates) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, timezoneId: 'America/Denver' });
  const page = await ctx.newPage();
  await page.clock.setFixedTime(new Date(`${day}T09:00:00-07:00`));
  for (const p of paths) {
    await page.goto(base + p, { waitUntil: 'load' });
    const r = await page.evaluate((today) => {
      const seen = (el) => { const b = el.getBoundingClientRect(); return b.width > 0 && b.height > 0; };
      const rows = [...document.querySelectorAll('[data-until]')];
      const visible = rows.filter(seen);
      const lists = [...document.querySelectorAll('.rows')].map((ul) => ({ id: ul.id || '', shown: [...ul.children].filter(seen).length, cap: ul.getAttribute('data-show') || '' }));
      return {
        total: rows.length,
        visible: visible.length,
        past: visible.filter((li) => li.getAttribute('data-until') < today).map((li) => li.getAttribute('data-until')),
        first: visible[0]?.getAttribute('data-until') || '',
        lists,
        none: [...document.querySelectorAll('[data-none]')].map((n) => ({ list: n.getAttribute('data-none'), shown: seen(n) })),
      };
    }, day);
    const empties = r.none.filter((n) => { const l = r.lists.find((x) => x.id === n.list); return l && l.shown === 0 && !n.shown; });
    const over = r.lists.filter((l) => l.cap && l.shown > Number(l.cap));
    const ok = r.past.length === 0 && empties.length === 0 && over.length === 0;
    if (!ok) bad++;
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${day} ${p}: ${r.visible} of ${r.total} rows on screen, first ${r.first || 'none'}, past on screen ${r.past.length}` +
      (r.lists.length ? `, lists ${r.lists.map((l) => `${l.id || 'rows'} ${l.shown}${l.cap ? '/' + l.cap : ''}`).join(' ')}` : '') +
      (r.none.length ? `, out-of-dates line ${r.none.map((n) => (n.shown ? 'shown' : 'hidden')).join(' ')}` : ''));
  }
  await ctx.close();
}
await browser.close();
process.exit(bad ? 1 : 0);
