// Interaction checks on the deployed demo: header and hero calls to action,
// mobile menu, give chooser, phone links, video click-to-load.
//   node scripts/interactions.mjs https://cooperativecare.elf.rolln.ai
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { writeFileSync } from 'node:fs';
const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const base = (process.argv[2] || 'https://cooperativecare.elf.rolln.ai').replace(/\/$/, '');
const b = await chromium.launch();
const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok, detail }); console.log(ok ? 'ok  ' : 'FAIL', name, detail); };

// Desktop
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  const hdr = await p.$$eval('.hd__cta a', (as) => as.map((a) => [a.textContent.trim(), a.getAttribute('href'), getComputedStyle(a).display]));
  check('header has Get help and Give a gift', JSON.stringify(hdr.map((h) => h[0])) === '["Get help","Give a gift"]' && hdr.every((h) => h[2] !== 'none'), JSON.stringify(hdr));
  const nav = await p.$$eval('.hd__nav a', (as) => as.map((a) => a.textContent.trim()));
  check('nav does not repeat the header buttons', !nav.includes('Get help') && !nav.includes('Give'), nav.join(', '));
  const hero = await p.$$eval('.hero .acts a', (as) => as.map((a) => [a.textContent.trim(), a.getAttribute('href')]));
  check('hero has Get help and Give a gift', hero.length === 2 && hero[0][1] === '/get-help/' && hero[1][1] === '/give/', JSON.stringify(hero));
  const sign = await p.$eval('.sign', (s) => { const r = s.getBoundingClientRect(); return { top: r.top, bottom: r.bottom, opacity: getComputedStyle(s).opacity, text: s.innerText }; });
  check('sign is in the first screen', sign.bottom < 900 && sign.top > 0 && +sign.opacity === 1, `${Math.round(sign.top)}-${Math.round(sign.bottom)}px`);
  const tels = await p.$$eval('a[href^="tel:"]', (as) => [...new Set(as.map((a) => a.getAttribute('href')))]);
  check('phone links are tel:+17195437484', tels.length === 1 && tels[0] === 'tel:+17195437484', tels.join(' '));
  // Give chooser
  const btn = () => p.$eval('[data-give-btn]', (a) => [a.textContent.trim(), a.getAttribute('href')]);
  let [label, href] = await btn();
  check('give default is $50 monthly', label === 'Give $50 monthly' && href === 'https://www.coloradogives.org/donate/Pueblo-Cooperative-Care-Center', label);
  await p.click('.seg--2 label:nth-child(2)');
  [label] = await btn();
  check('one time changes the button', label === 'Give $50', label);
  await p.click('.seg--4 label:nth-child(3)');
  [label] = await btn();
  check('$100 changes the button', label === 'Give $100', label);
  await p.click('.seg--4 label:nth-child(4)');
  const otherVisible = await p.isVisible('[data-other]');
  await p.fill('[data-other] input', '75');
  [label] = await btn();
  const sum = await p.textContent('[data-sum]');
  check('Other opens a field and updates', otherVisible && label === 'Give $75', `${label} / ${sum.trim()}`);
  await p.click('.seg--2 label:nth-child(1)');
  check('monthly sum is arithmetic', (await p.textContent('[data-sum]')).includes('$75 a month is $900 over a year'), (await p.textContent('[data-sum]')).trim());
  // Video
  const before = await p.$$('iframe');
  await p.click('.video__play');
  await p.waitForSelector('.video iframe');
  const src = await p.$eval('.video iframe', (f) => f.src);
  check('video loads only on click, from youtube-nocookie', before.length === 0 && src.startsWith('https://www.youtube-nocookie.com/embed/zlm5OfIrEBk'), src);
  // Door buttons and hover
  const doors = await p.$$eval('.door .btn', (as) => as.map((a) => [a.textContent.trim(), a.getAttribute('href')]));
  check('every door has a button', doors.length === 3, JSON.stringify(doors));
  const bg0 = await p.$eval('.door .btn--help', (a) => getComputedStyle(a).backgroundColor);
  await p.hover('.door .btn--help'); await p.waitForTimeout(300);
  const bg1 = await p.$eval('.door .btn--help', (a) => getComputedStyle(a).backgroundColor);
  check('door button hover changes fill', bg0 !== bg1, `${bg0} -> ${bg1}`);
  // every story row has a button
  await p.goto(base + '/stories/', { waitUntil: 'networkidle' });
  const rows = await p.$$eval('.row', (rs) => rs.map((r) => !!r.querySelector('.btn') && !!r.querySelector('.row__media > *')));
  check('every story row has media and a button', rows.length > 0 && rows.every(Boolean), `${rows.length} rows`);
  await ctx.close();
}
// Phone
{
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const p = await ctx.newPage();
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  const hdr = await p.$$eval('.hd__cta a', (as) => as.filter((a) => a.getBoundingClientRect().width > 0).map((a) => a.textContent.trim()));
  check('phone header has Get help and Give a gift', hdr.join('|') === 'Get help|Give a gift', hdr.join(', '));
  check('menu starts closed', await p.isHidden('#menu'));
  await p.click('.menu-btn');
  const items = await p.$$eval('#menu a', (as) => as.map((a) => a.textContent.trim()));
  check('menu opens with Get help first', (await p.isVisible('#menu')) && items[0] === 'Get help', items.join(', '));
  await p.keyboard.press('Escape');
  check('Escape closes the menu', await p.isHidden('#menu'));
  const over = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  check('no horizontal scroll at 390', !over);
  const sign = await p.$eval('.sign', (s) => s.getBoundingClientRect().bottom);
  check('phone sign is in the first screen', sign < 844, `${Math.round(sign)}px`);
  await ctx.close();
}
await b.close();
writeFileSync('docs/interactions.json', JSON.stringify({ base, date: new Date().toISOString(), results }, null, 2));
const bad = results.filter((r) => !r.ok).length;
console.log(`${results.length - bad}/${results.length} passed`);
process.exit(bad ? 1 : 0);
