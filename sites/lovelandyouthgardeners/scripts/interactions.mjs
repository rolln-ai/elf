// Interaction tests for the two scripted parts of the site, the home job cards
// and the menu, plus the header buttons and the dated Colorado Gives note.
//   node scripts/interactions.mjs <base-url>
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const base = (process.argv[2] || 'https://lyg.elf.rolln.ai').replace(/\/$/, '');
const b = await chromium.launch(process.env.HOST_RULES ? { args: [`--host-resolver-rules=${process.env.HOST_RULES}`] } : {});
const results = [];
const check = (name, ok, detail = '') => { results.push([name, ok]); console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`); };
const state = (pg) => pg.evaluate(() => ({
  current: [...document.querySelectorAll('[data-tile]')].filter((t) => t.getAttribute('aria-current') === 'true').map((t) => t.dataset.tile),
  on: [...document.querySelectorAll('.card.on [data-tile]')].map((t) => t.dataset.tile),
  visible: [...document.querySelectorAll('[data-panel]')].filter((p) => getComputedStyle(p).display !== 'none').map((p) => p.dataset.panel),
  focused: document.activeElement?.dataset?.panel,
}));

// The job cards pick the panel.
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const pg = await ctx.newPage();
  await pg.goto(base + '/');
  const r = await pg.evaluate(() => ({ tiles: document.querySelectorAll('[data-tile]').length, panels: document.querySelectorAll('[data-panel]').length, picker: !!document.querySelector('[data-picker], [data-chips]') }));
  check('six job cards, six panels, and no second picker', r.tiles === 6 && r.panels === 6 && !r.picker, JSON.stringify(r));
  let s = await state(pg);
  check('Grow is current on load and only its panel shows', s.current.join() === 'grow' && s.on.join() === 'grow' && s.visible.join() === 'grow', JSON.stringify(s));
  await pg.click('[data-tile="bees"]'); await pg.waitForTimeout(500); s = await state(pg);
  check('clicking Bees shows its panel and focuses it', s.current.join() === 'bees' && s.visible.join() === 'bees' && s.focused === 'bees', JSON.stringify(s));
  check('URL hash is not changed by a click', !(await pg.evaluate(() => location.hash)));
  const view = await pg.evaluate(() => { const c = document.querySelector('[data-tile="bees"]').closest('.card').getBoundingClientRect(); const p = document.getElementById('job-bees').getBoundingClientRect(); return { cardTop: Math.round(c.top), panelTop: Math.round(p.top) }; });
  check('the cards stay in view after a click', view.cardTop > -400 && view.panelTop < 900, JSON.stringify(view));
  await pg.focus('[data-tile="sell"]'); await pg.keyboard.press('Enter'); await pg.waitForTimeout(300); s = await state(pg);
  check('Enter on the Sell card opens Sell', s.current.join() === 'sell' && s.visible.join() === 'sell' && s.focused === 'sell', JSON.stringify(s));
  const ring = await pg.evaluate(() => { const st = getComputedStyle(document.activeElement); return st.outlineStyle !== 'none' && parseFloat(st.outlineWidth) >= 2; });
  check('the focused panel shows a visible outline', ring);
  const cols = await pg.evaluate(() => getComputedStyle(document.querySelector('#job-sell .paths')).gridTemplateColumns.split(' ').length);
  check('the open panel lays its three paths side by side at 1440', cols === 3, String(cols));
  await ctx.close();
}
// A deep link on a small phone.
{
  const ctx = await b.newContext({ viewport: { width: 320, height: 700 }, reducedMotion: 'reduce' });
  const pg = await ctx.newPage();
  await pg.goto(base + '/#job-sell');
  let s = await state(pg);
  check('/#job-sell opens with Sell current', s.current.join() === 'sell' && s.visible.join() === 'sell', JSON.stringify(s));
  const sizes = await pg.evaluate(() => [...document.querySelectorAll('#job-sell .btn')].map((a) => Math.round(a.getBoundingClientRect().height)));
  check('panel buttons are at least 44px tall at 320', sizes.every((h) => h >= 44), sizes.join(','));
  await ctx.close();
}
// Without JavaScript every job card is a plain link to its own panel.
{
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
  const pg = await ctx.newPage();
  await pg.goto(base + '/');
  const r = await pg.evaluate(() => ({ hrefs: [...document.querySelectorAll('[data-tile]')].map((c) => c.getAttribute('href')), visible: [...document.querySelectorAll('[data-panel]')].filter((p) => !p.hidden).length }));
  check('no JS: cards link to #job-* and all six panels show', r.hrefs.length === 6 && r.hrefs.every((h) => /^#job-/.test(h)) && r.visible === 6, JSON.stringify(r));
  await pg.click('[data-tile="chickens"]');
  check('no JS: tapping Chickens jumps to its panel', (await pg.evaluate(() => location.hash)) === '#job-chickens');
  const menu = await pg.evaluate(() => document.getElementById('menu-btn')?.getAttribute('href'));
  check('no JS: Menu is a link to the footer site map', menu === '#site-map', String(menu));
  await ctx.close();
}
// Menu.
{
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  const pg = await ctx.newPage();
  await pg.goto(base + '/the-farm');
  const btn = '#menu-btn';
  const a = await pg.evaluate((s) => { const e = document.querySelector(s); return { role: e.getAttribute('role'), exp: e.getAttribute('aria-expanded'), ctl: e.getAttribute('aria-controls') }; }, btn);
  check('menu is a button, collapsed on load', a.role === 'button' && a.exp === 'false', JSON.stringify(a));
  await pg.focus(btn); await pg.keyboard.press('Enter');
  let open = await pg.evaluate(() => ({ exp: document.getElementById('menu-btn').getAttribute('aria-expanded'), vis: getComputedStyle(document.getElementById('menu-panel')).display !== 'none' }));
  check('Enter opens the menu', open.exp === 'true' && open.vis);
  const lbl = await pg.evaluate(() => document.querySelector('#menu-btn .label').textContent);
  check('the open menu button says Close', lbl === 'Close', lbl);
  const links = await pg.evaluate(() => document.querySelectorAll('#menu-panel a').length);
  check('the open menu lists the site map', links >= 30, `${links} links`);
  await pg.keyboard.press('Escape');
  open = await pg.evaluate(() => ({ exp: document.getElementById('menu-btn').getAttribute('aria-expanded'), vis: getComputedStyle(document.getElementById('menu-panel')).display !== 'none', focus: document.activeElement.id }));
  check('Escape closes it and returns focus to the button', open.exp === 'false' && !open.vis && open.focus === 'menu-btn', JSON.stringify(open));
  await pg.click(btn); await pg.click(btn);
  open = await pg.evaluate(() => document.getElementById('menu-btn').getAttribute('aria-expanded'));
  check('a second click closes it', open === 'false');
  await ctx.close();
}
// Volunteer and Donate in the header at every width; the Gives note after Dec 8.
for (const w of [320, 390, 768, 1024, 1440, 1920]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 800 } });
  const pg = await ctx.newPage();
  await pg.goto(base + '/events');
  const r = await pg.evaluate(() => [...document.querySelectorAll('header.site-head a')].filter((a) => /^(Volunteer|Donate)$/.test(a.textContent.trim()) && a.offsetParent && a.getBoundingClientRect().top < 260 && a.getBoundingClientRect().height >= 44).map((a) => a.textContent.trim()));
  check(`Volunteer and Donate show in the header at ${w}`, r.includes('Volunteer') && r.includes('Donate'), r.join(','));
  await ctx.close();
}
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const pg = await ctx.newPage();
  await pg.clock.setFixedTime(new Date('2026-12-09T09:00:00-07:00'));
  await pg.goto(base + '/donate');
  const n = await pg.evaluate(() => document.querySelectorAll('[data-until]').length);
  check('Colorado Gives notes are gone on Dec 9', n === 0, `${n} left`);
  await ctx.close();
}
for (const path of ['/', '/donate', '/events']) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const pg = await ctx.newPage();
  await pg.clock.setFixedTime(new Date('2026-12-10T09:00:00-07:00'));
  await pg.goto(base + path);
  const r = await pg.evaluate(() => ({ gives: /Colorado Gives Day/i.test(document.body.innerText), fest: !!document.querySelector('[data-from]:not([hidden])') }));
  check(`Dec 10: no "Colorado Gives Day" text on ${path}`, !r.gives, JSON.stringify(r));
  if (path === '/') check('Dec 10: the festival card takes the Gives card\'s place on /', r.fest);
  await ctx.close();
}
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const pg = await ctx.newPage();
  await pg.clock.setFixedTime(new Date('2026-12-07T09:00:00-07:00'));
  await pg.goto(base + '/');
  const r = await pg.evaluate(() => ({ gives: !!document.querySelector('li[data-until]'), fest: !!document.querySelector('[data-from]:not([hidden])') }));
  check('Dec 7: the Gives card shows on / and the festival card waits', r.gives && !r.fest, JSON.stringify(r));
  await ctx.close();
}
for (const w of [320, 390]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 800 } });
  const pg = await ctx.newPage();
  await pg.clock.setFixedTime(new Date('2026-12-07T09:00:00-07:00'));
  await pg.goto(base + '/');
  const r = await pg.evaluate(() => ({
    links: [...document.querySelectorAll('.series-bar a, .strip a')].filter((a) => a.offsetParent).map((a) => Math.round(a.getBoundingClientRect().height)),
    series: document.querySelector('.series-bar .short')?.innerText.trim(),
    official: [...document.querySelectorAll('.series-bar a')].filter((a) => a.offsetParent).map((a) => a.href),
    arrowGap: /matched\u00a0/.test(document.querySelector('.strip a.short')?.textContent || ''),
    bars: [...document.querySelectorAll('.series-bar, .strip')].map((e) => Math.round(e.getBoundingClientRect().height)),
  }));
  check(`series bar reads "Volunteer preview. Official site →" and links the official site at ${w}`, r.series === 'Volunteer preview. Official site\u00a0→' && r.official.length === 1 && r.official[0] === 'https://www.lovelandyouthgardeners.org/', JSON.stringify(r));
  check(`Gives strip arrow has a space before it at ${w}`, r.arrowGap, JSON.stringify(r));
  check(`top bar links are at least 44px tall at ${w}`, r.links.length >= 2 && r.links.every((h) => h >= 44), JSON.stringify(r));
  check(`series bar and Gives strip are one line each at ${w}`, r.bars[0] <= 34 && r.bars[1] <= 46, JSON.stringify(r.bars));
  await ctx.close();
}
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const pg = await ctx.newPage();
  await pg.goto(base + '/buy-lyg-produce');
  const t = await pg.evaluate(() => document.querySelector('.market-status')?.textContent || '');
  check('farm stand board says the 2026 market is over', /The 2026 market ran June 2 to August 11\. 2027 dates are coming\./.test(t), t);
  await ctx.close();
}
await b.close();
const fails = results.filter((r) => !r[1]).length;
console.log(`interactions: ${results.length - fails} of ${results.length} passed`);
process.exit(fails ? 1 : 0);
