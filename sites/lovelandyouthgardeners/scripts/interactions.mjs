// Interaction tests for the two scripted parts of the site, "Pick a farm job"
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
  checked: [...document.querySelectorAll('[data-job]')].filter((c) => c.getAttribute('aria-checked') === 'true').map((c) => c.dataset.job),
  tabbable: [...document.querySelectorAll('[data-job]')].filter((c) => c.tabIndex === 0).map((c) => c.dataset.job),
  focused: document.activeElement?.dataset?.job,
  visible: [...document.querySelectorAll('[data-panel]')].filter((p) => getComputedStyle(p).display !== 'none').map((p) => p.dataset.panel),
  word: document.querySelector('[data-job-word]').textContent.trim(),
}));

// Picker with a keyboard.
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const pg = await ctx.newPage();
  await pg.goto(base + '/');
  const roles = await pg.evaluate(() => ({ group: document.querySelector('[data-chips]').getAttribute('role'), radios: document.querySelectorAll('[data-job][role="radio"]').length, live: document.querySelector('[data-job-word]').getAttribute('aria-live'), label: document.querySelector('[data-chips]').getAttribute('aria-labelledby') }));
  check('picker is a labelled radiogroup of 6 radios', roles.group === 'radiogroup' && roles.radios === 6 && !!roles.label, JSON.stringify(roles));
  check('name tag word is an aria-live region', roles.live === 'polite');
  let s = await state(pg);
  check('Grow is selected on load, one tab stop', s.checked.join() === 'grow' && s.tabbable.join() === 'grow' && s.visible.join() === 'grow', JSON.stringify(s));
  await pg.focus('[data-job="grow"]');
  await pg.keyboard.press('ArrowRight'); s = await state(pg);
  check('ArrowRight selects and focuses Build', s.checked.join() === 'build' && s.focused === 'build' && s.visible.join() === 'build' && s.word === 'Build', JSON.stringify(s));
  await pg.keyboard.press('ArrowDown'); s = await state(pg);
  check('ArrowDown selects Cook', s.checked.join() === 'cook' && s.focused === 'cook');
  await pg.keyboard.press('End'); s = await state(pg);
  check('End selects Chickens', s.checked.join() === 'chickens' && s.focused === 'chickens' && s.word === 'Chickens');
  await pg.keyboard.press('ArrowRight'); s = await state(pg);
  check('ArrowRight wraps to Grow', s.checked.join() === 'grow' && s.focused === 'grow');
  await pg.keyboard.press('ArrowLeft'); s = await state(pg);
  check('ArrowLeft wraps to Chickens', s.checked.join() === 'chickens');
  await pg.keyboard.press('Home'); s = await state(pg);
  check('Home selects Grow', s.checked.join() === 'grow' && s.focused === 'grow');
  const ring = await pg.evaluate(() => { const st = getComputedStyle(document.activeElement); return st.outlineStyle !== 'none' && parseFloat(st.outlineWidth) >= 2; });
  check('focused chip shows a visible outline', ring);
  await pg.keyboard.press('Tab');
  const after = await pg.evaluate(() => document.activeElement?.dataset?.job || document.activeElement?.tagName);
  check('Tab leaves the group in one step', after !== 'build', String(after));
  await pg.click('[data-job="bees"]'); s = await state(pg);
  check('clicking Bees selects it and shows its panel', s.checked.join() === 'bees' && s.visible.join() === 'bees' && s.word === 'Bees');
  check('URL hash is not changed by a click', !(await pg.evaluate(() => location.hash)));
  const anim = await pg.evaluate(() => document.querySelector('[data-job-word]').classList.contains('writing'));
  check('name tag writes the new word with motion allowed', anim);
  const sizes = await pg.evaluate(() => [...document.querySelectorAll('[data-job]')].map((c) => Math.round(c.getBoundingClientRect().height)));
  check('every chip is at least 44px tall at 1440', sizes.every((h) => h >= 44), sizes.join(','));
  await pg.click('[data-tile="sell"]'); await pg.waitForTimeout(300); s = await state(pg);
  check('a job tile picks its job and goes to its panel', s.checked.join() === 'sell' && s.visible.join() === 'sell');
  await ctx.close();
}
// Picker sizes on a small phone, reduced motion, and a deep link.
{
  const ctx = await b.newContext({ viewport: { width: 320, height: 700 }, reducedMotion: 'reduce' });
  const pg = await ctx.newPage();
  await pg.goto(base + '/#job-sell');
  let s = await state(pg);
  check('/#job-sell opens with Sell selected', s.checked.join() === 'sell' && s.visible.join() === 'sell');
  const sizes = await pg.evaluate(() => [...document.querySelectorAll('[data-job]')].map((c) => { const r = c.getBoundingClientRect(); return [Math.round(r.height), Math.round(r.width)]; }));
  check('every chip is at least 44 by 44 at 320', sizes.every(([h, w]) => h >= 44 && w >= 44), JSON.stringify(sizes));
  await pg.focus('[data-job="sell"]');
  await pg.keyboard.press('ArrowRight'); s = await state(pg);
  const anim = await pg.evaluate(() => ({ writing: document.querySelector('[data-job-word]').classList.contains('writing'), anim: getComputedStyle(document.querySelector('[data-job-word]')).animationName }));
  check('reduced motion: the word swaps in one step', s.word === 'Bees' && !anim.writing, JSON.stringify(anim));
  await ctx.close();
}
// Without JavaScript every job is a plain link to its own panel.
{
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
  const pg = await ctx.newPage();
  await pg.goto(base + '/');
  const r = await pg.evaluate(() => ({ hrefs: [...document.querySelectorAll('[data-job]')].map((c) => c.getAttribute('href')), roles: document.querySelectorAll('[role="radio"]').length, visible: [...document.querySelectorAll('[data-panel]')].filter((p) => !p.hidden).length }));
  check('no JS: chips are links to #job-* and all six panels show', r.hrefs.every((h) => /^#job-/.test(h)) && r.roles === 0 && r.visible === 6, JSON.stringify(r));
  await pg.click('[data-job="chickens"]');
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
