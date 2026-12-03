// Interaction and motion checks for the v2 design review. Uses the repo
// root's Playwright. Writes screenshots to <outdir> and prints one line per
// check ("ok" or "FAIL").
//   node scripts/states.mjs <base-url> <outdir>
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { mkdirSync } from 'node:fs';

const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const [base, outdir] = process.argv.slice(2);
mkdirSync(resolve(outdir), { recursive: true });
const shot = (page, name) => page.screenshot({ path: `${outdir}/${name}.png` });
let fails = 0;
const check = (name, ok, detail = '') => { if (!ok) fails++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? '  ' + detail : ''}`); };

const browser = await chromium.launch();
const open = async (path, opts = {}) => {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...opts });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(base + path, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  return { ctx, page, errors };
};

// 1. Header condenses, nothing below it moves
{
  const { ctx, page, errors } = await open('/');
  const before = await page.evaluate(() => document.querySelector('main').getBoundingClientRect().top + window.scrollY);
  const start = await page.evaluate(() => ({ nums: [...document.querySelectorAll('[data-count]')].map((e) => e.textContent).join(' '), hero: getComputedStyle(document.querySelector('.hero__quote')).animationName + '/' + getComputedStyle(document.querySelector('.hero__quote')).opacity, reveals: document.querySelectorAll('[data-reveal]').length }));
  check('count-up starts from zero out of view (no flash of the final number)', start.nums === '0 0 0 0%', start.nums);
  check('hero renders at once, no entrance animation', start.hero === 'none/1', start.hero);
  check('reveals limited to proof numbers, service cards, video and story', start.reveals === 10, String(start.reveals));
  const bar0 = await page.evaluate(() => document.querySelector('.head__bar').getBoundingClientRect().height);
  await page.evaluate(() => window.scrollTo(0, 1100));
  await page.waitForTimeout(500);
  const s = await page.evaluate(() => ({
    stuck: document.documentElement.classList.contains('is-stuck'),
    bar: document.querySelector('.head__bar').getBoundingClientRect(),
    main: document.querySelector('main').getBoundingClientRect().top + window.scrollY,
  }));
  check('header sticks and condenses', s.stuck && Math.round(s.bar.top) === 0 && bar0 === 84 && s.bar.height === 60, `bar ${bar0}px -> ${Math.round(s.bar.height)}px at top ${Math.round(s.bar.top)}`);
  check('condensing moves nothing below', Math.abs(s.main - before) < 1, `main ${before} -> ${s.main}`);
  await shot(page, 'header-stuck-1440');
  check('no console errors on home', errors.length === 0, errors.join(' | '));

  // 2. Reveals and count-up finish with the final values
  await page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 150)); } });
  await page.waitForTimeout(1600);
  const r = await page.evaluate(() => ({
    hidden: [...document.querySelectorAll('[data-reveal]')].filter((e) => getComputedStyle(e).display !== 'contents' && getComputedStyle(e).opacity !== '1').length,
    nums: [...document.querySelectorAll('[data-count]')].map((e) => e.textContent).join(' '),
  }));
  check('every reveal ends visible', r.hidden === 0, `${r.hidden} still hidden`);
  check('count-up ends on the published figures', r.nums === '7,921 95 589 89%', r.nums);
  await ctx.close();
}

// 3. Hero card: selection feedback and the stated button
{
  const { ctx, page } = await open('/');
  await page.locator('.hero-card .chip').nth(2).click();
  const a = await page.locator('.hero-card [data-give]').textContent();
  const live = await page.locator('.hero-card [data-give-live]').textContent();
  await page.locator('.hero-card .freq label').nth(1).click();
  const b = await page.locator('.hero-card [data-give]').textContent();
  const chips = await page.locator('.hero-card [data-chip]').allTextContents();
  check('hero card label follows the amount', a === 'Give $100 monthly', a);
  check('hero card announces the choice', /Give \$100 monthly/.test(live), live);
  check('hero card swaps amounts for One time', b === 'Give $100 once' && chips.join(' ') === '$50 $100 $250', `${b} / ${chips.join(' ')}`);
  await shot(page, 'hero-card-once-1440');
  await Promise.all([page.waitForURL(/\/donate\/\?frequency=once&amount=100&open=1/), page.locator('.hero-card [data-give]').click()]);
  await page.waitForTimeout(2500);
  const d = await page.evaluate(() => {
    const box = document.querySelector('form[data-ledger] .bb-form');
    return { btn: document.querySelector('form[data-ledger] [data-give]').textContent, freq: document.querySelector('form[data-ledger] input[name="frequency"]:checked').value, open: !document.querySelector('[data-bb-slot]').hidden, amount: box.dataset.bbAmount, bbFreq: box.dataset.bbFrequency, state: box.dataset.bbState };
  });
  check('hero card opens the Blackbaud form in one step, amount kept', d.btn === 'Give $100 once' && d.freq === 'once' && d.open && d.amount === '100' && d.bbFreq === 'once', JSON.stringify(d));
  const bb = page.frames().find((f) => /blackbaud/.test(f.url()));
  check('Blackbaud frame present on /donate/ after the handoff', Boolean(bb), bb ? new URL(bb.url()).hostname : 'no frame (state ' + d.state + ')');
  await shot(page, 'donate-opened-from-hero-1440');
  await ctx.close();
}

// 4. Video facade: nothing from YouTube until play, then the nocookie player
{
  const { ctx, page } = await open('/');
  const hosts = new Set();
  page.on('request', (q) => { const h = new URL(q.url()).hostname; if (/youtube|ytimg|google/.test(h)) hosts.add(h); });
  await page.locator('[data-video] a').scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  check('no YouTube request before play', hosts.size === 0, [...hosts].join(','));
  await page.locator('[data-video] a').click();
  await page.waitForTimeout(3500);
  const src = await page.locator('[data-video] iframe').getAttribute('src').catch(() => '');
  const frame = page.frames().find((f) => /youtube-nocookie\.com\/embed\//.test(f.url()));
  const body = frame ? await frame.locator('body').innerText().catch(() => '') : '';
  check('play swaps in the youtube-nocookie player', /^https:\/\/www\.youtube-nocookie\.com\/embed\/5PvZd7_nGlE\?/.test(src || ''), src || 'no iframe');
  check('player loads without a configuration error', Boolean(frame) && !/error|unavailable|153/i.test(body), body.slice(0, 80).replace(/\s+/g, ' '));
  await shot(page, 'video-playing-1440');
  await ctx.close();
}

// 5. Reduced motion: nothing is held back, no count-up, no reveal class
{
  const { ctx, page } = await open('/', { reducedMotion: 'reduce' });
  const r = await page.evaluate(() => ({
    on: document.documentElement.classList.contains('reveal-on'),
    hidden: [...document.querySelectorAll('[data-reveal]')].filter((e) => getComputedStyle(e).opacity !== '1').length,
    nums: [...document.querySelectorAll('[data-count]')].map((e) => e.textContent).join(' '),
    anim: getComputedStyle(document.querySelector('.hero-card')).animationName,
  }));
  check('reduced motion: no reveals, final numbers, no entrance', !r.on && r.hidden === 0 && r.nums === '7,921 95 589 89%' && r.anim === 'none', JSON.stringify(r));
  await page.screenshot({ path: `${outdir}/reduced-motion-1440-full.png`, fullPage: true });
  await ctx.close();
}

// 6. No JavaScript: everything is visible and the card is a plain form
{
  const { ctx, page } = await open('/', { javaScriptEnabled: false });
  const hidden = await page.locator('[data-reveal]').evaluateAll((els) => els.filter((e) => getComputedStyle(e).opacity !== '1').length).catch(() => -1);
  const action = await page.locator('form[data-hero-give]').getAttribute('action');
  check('no JavaScript: content visible, card posts to /donate/', hidden <= 0 && action === '/donate/', `hidden ${hidden}, action ${action}`);
  await ctx.close();
}

// 7. Keyboard: focus is always visible
{
  const { ctx, page } = await open('/');
  const seen = [];
  for (let i = 0; i < 16; i++) {
    await page.keyboard.press('Tab');
    seen.push(await page.evaluate(() => {
      const e = document.activeElement;
      const host = e.matches('input.sr') ? e.closest('label') : e;
      const cs = getComputedStyle(host);
      return { what: (e.textContent || e.value || e.tagName).trim().slice(0, 24), ring: cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) >= 2 };
    }));
    if (i === 6) await shot(page, 'focus-header-1440');
    if (i === 13) await shot(page, 'focus-card-1440');
  }
  const bad = seen.filter((s) => !s.ring);
  check('keyboard focus ring on the first 16 stops', bad.length === 0, bad.map((b) => b.what).join(', ') || seen.map((s) => s.what).join(' > '));
  await ctx.close();
}

// 8. Phone menu
{
  const { ctx, page } = await open('/', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await page.locator('details.menu summary').click();
  await page.waitForTimeout(200);
  const m = await page.evaluate(() => { const b = document.querySelector('.menu__panel').getBoundingClientRect(); return { left: b.left, width: b.width, links: document.querySelectorAll('.menu__panel a').length }; });
  check('phone menu opens full width', m.left === 0 && m.width === 390 && m.links >= 8, JSON.stringify(m));
  await shot(page, 'menu-390');
  await page.keyboard.press('Escape');
  check('Escape closes the menu', !(await page.locator('details.menu').getAttribute('open')));
  await ctx.close();
}

// 9. 200% zoom (1440 wide window at 2x = 720 CSS px)
{
  const { ctx, page } = await open('/', { viewport: { width: 720, height: 450 }, deviceScaleFactor: 2 });
  const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  check('200% zoom: no horizontal scroll', over <= 0, `${over}px`);
  await shot(page, 'zoom200-first');
  await ctx.close();
}

// 10. Pathway cards (the three doors): a button each, the whole card opens it, the phone is its own link
{
  const { ctx, page } = await open('/');
  const doors = await page.evaluate(() => [...document.querySelectorAll('.door')].map((d) => {
    const b = d.querySelector('.door__btn');
    return { label: b.textContent.trim(), href: b.getAttribute('href'), fill: b.classList.contains('btn--fill'), h: Math.round(b.getBoundingClientRect().height) };
  }));
  check('each pathway card has its button', JSON.stringify(doors.map((d) => [d.label, d.href])) === JSON.stringify([['Get help', '/get-help/'], ['Give now', '/donate/'], ['See volunteer roles', '/volunteer/']]), JSON.stringify(doors.map((d) => [d.label, d.href])));
  check('Give now is the one filled pathway button; all are 44px or taller', doors.map((d) => d.fill).join() === 'false,true,false' && doors.every((d) => d.h >= 44), JSON.stringify(doors.map((d) => [d.fill, d.h])));
  for (const d of doors) {
    await page.goto(base + '/', { waitUntil: 'load' });
    await page.locator(`.door__btn[href="${d.href}"]`).click();
    await page.waitForLoadState('load');
    check(`"${d.label}" opens ${d.href}`, new URL(page.url()).pathname === d.href, new URL(page.url()).pathname);
  }
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  // Click the card's sentence, well away from the button: the stretched link takes it.
  const text = page.locator('.door').nth(2).locator('.door__text');
  await text.scrollIntoViewIfNeeded();
  const tb = await text.boundingBox();
  await page.mouse.click(tb.x + tb.width - 6, tb.y + 6);
  await page.waitForURL('**/volunteer/', { timeout: 8000 }).catch(() => {});
  check('clicking anywhere on a pathway card opens it', new URL(page.url()).pathname === '/volunteer/', new URL(page.url()).pathname);
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  const tel = await page.evaluate(() => {
    const a = document.querySelector('.door__text a');
    a.scrollIntoView({ block: 'center' });
    const r = a.getBoundingClientRect();
    return { href: a.getAttribute('href'), top: document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) === a, h: Math.round(r.height) };
  });
  check('the phone number in the help card is a tel: link, not covered by the card link', tel.href === 'tel:+13034423042' && tel.top && tel.h >= 24, JSON.stringify(tel));
  const card = page.locator('.door').first();
  const rest = await card.evaluate((d) => ({ bg: getComputedStyle(d).backgroundColor, arrow: getComputedStyle(d.querySelector('.arrow')).transform }));
  await card.hover();
  await page.waitForTimeout(300);
  const hov = await card.evaluate((d) => ({ bg: getComputedStyle(d).backgroundColor, arrow: getComputedStyle(d.querySelector('.arrow')).transform }));
  check('pathway card hover: the card tints and the arrow moves', rest.bg !== hov.bg && rest.arrow !== hov.arrow, `${rest.bg} -> ${hov.bg}`);
  await shot(page, 'pathways-hover-1440');
  await page.locator('.door__btn').first().focus();
  const ring = await card.evaluate((d) => { const cs = getComputedStyle(d); return cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) >= 2; });
  check('pathway card keyboard focus: ring around the whole card', ring);
  await ctx.close();

  const still = await open('/', { reducedMotion: 'reduce' });
  const a0 = await still.page.locator('.door .arrow').first().evaluate((a) => getComputedStyle(a).transform);
  await still.page.locator('.door').first().hover();
  await still.page.waitForTimeout(200);
  const a1 = await still.page.locator('.door .arrow').first().evaluate((a) => getComputedStyle(a).transform);
  check('reduced motion: the arrow does not move on hover', a0 === a1);
  await still.ctx.close();

  const phone = await open('/', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const pb = await phone.page.evaluate(() => [...document.querySelectorAll('.door')].map((d) => { const b = d.querySelector('.door__btn').getBoundingClientRect(); const c = d.getBoundingClientRect(); return [Math.round(b.width), Math.round(c.width), Math.round(b.height)]; }));
  check('390: pathway buttons are full width and 44px or taller', pb.every(([b, c, h]) => c - b <= 44 && h >= 44), JSON.stringify(pb));
  await phone.ctx.close();

  const es = await open('/es/');
  const esd = await es.page.evaluate(() => [...document.querySelectorAll('.door__btn')].map((b) => [b.textContent.trim(), b.getAttribute('href')]));
  check('/es/ pathway cards have buttons', JSON.stringify(esd) === JSON.stringify([['Pedir ayuda', '/es/recibir-ayuda/'], ['Donar ahora', '/es/donar/'], ['Ver oportunidades', '/es/ser-voluntario/']]), JSON.stringify(esd));
  await es.ctx.close();
}

// 11. Impact band: counts once, the gold rules draw in, nothing shifts
{
  const { ctx, page } = await open('/');
  const proof = page.locator('.proof');
  const h0 = await proof.evaluate((p) => Math.round(p.getBoundingClientRect().height));
  await page.evaluate(() => window.scrollTo(0, document.querySelector('.proof').getBoundingClientRect().top + scrollY - 200));
  await page.waitForTimeout(120);
  const mid = await page.evaluate(() => [...document.querySelectorAll('[data-count]')].map((e) => e.textContent).join(' '));
  await page.waitForTimeout(2600);
  const end = await page.evaluate(() => ({
    nums: [...document.querySelectorAll('[data-count]')].map((e) => e.textContent).join(' '),
    rules: [...document.querySelectorAll('.stat')].map((s) => getComputedStyle(s, '::before').transform).every((t) => t === 'none' || t === 'matrix(1, 0, 0, 1, 0, 0)'),
    tab: getComputedStyle(document.querySelector('.stat__num')).fontVariantNumeric,
    h: Math.round(document.querySelector('.proof').getBoundingClientRect().height),
  }));
  check('impact numbers count from below their final values to the published figures', mid !== '7,921 95 589 89%' && end.nums === '7,921 95 589 89%', `${mid} -> ${end.nums}`);
  check('impact: gold rules fully drawn, tabular figures, section height unchanged by the count', end.rules && /tabular-nums/.test(end.tab) && end.h === h0, `${end.tab}, ${h0}px -> ${end.h}px`);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  await page.evaluate(() => window.scrollTo(0, document.querySelector('.proof').getBoundingClientRect().top + scrollY - 200));
  await page.waitForTimeout(80);
  const again = await page.evaluate(() => [...document.querySelectorAll('[data-count]')].map((e) => e.textContent).join(' '));
  check('impact counts once: scrolling back shows the final figures at once', again === '7,921 95 589 89%', again);
  const trust = await page.evaluate(() => [...document.querySelectorAll('.trust > li')].map((li) => [li.querySelector('b').textContent.trim(), (li.querySelector('a') || {}).href || '']));
  check('trust badges: Charity Navigator, Since 1918, 501(c)(3)', trust.length === 3 && /charitynavigator\.org/.test(trust[0][1]) && trust[1][0] === 'Since 1918' && /501\(c\)\(3\)/.test(trust[2][0]), JSON.stringify(trust));
  await ctx.close();
}

// 12. Video and story share one grid; every service has media and a call to action
{
  const { ctx, page } = await open('/', { reducedMotion: 'reduce' });
  const g = await page.evaluate(() => {
    const r = (s) => document.querySelector(s).getBoundingClientRect();
    const v = r('.video'), sp = r('.story > :first-child'), st = r('.story > figcaption'), deck = r('.feature__head > :last-child'), head = r('.feature__head > :first-child'), q = r('.story__quote');
    return { left: [v.left, sp.left, head.left].map(Math.round), right: [v.right, st.right, deck.right].map(Math.round), text: [deck.left, st.left, q.left].map(Math.round), ratio: +(v.width / v.height).toFixed(3) };
  });
  const same = (a) => Math.max(...a) - Math.min(...a) <= 1;
  check('video, story photo and heading share a left edge; video, story text and deck share a right edge', same(g.left) && same(g.right), JSON.stringify(g));
  check('the deck, the story text and every line of the quote start on the same grid line; video is 16:9', same(g.text) && Math.abs(g.ratio - 16 / 9) < 0.01, JSON.stringify(g.text) + ' ' + g.ratio);
  const cards = await page.evaluate(() => [...document.querySelectorAll('section[aria-labelledby="programs-title"] .card')].map((c) => ({ img: Boolean(c.querySelector('.card__photo img')), cta: c.querySelector('.card__cta').textContent.trim(), href: c.querySelector('.card__title a').getAttribute('href') })));
  check('home services: four cards, each with a photograph, a call to action and a link', cards.length === 4 && cards.every((c) => c.img && c.cta.startsWith('Learn about') && c.href.startsWith('/get-help/')), JSON.stringify(cards.map((c) => c.cta)));
  await page.goto(base + '/get-help/', { waitUntil: 'networkidle' });
  const rows = await page.evaluate(() => [...document.querySelectorAll('.rows--media .row')].map((r) => {
    const m = r.querySelector('.row__media').getBoundingClientRect(), w = r.querySelector('.row__words').getBoundingClientRect();
    return { media: r.querySelector('.row__media img') ? (r.querySelector('.tile') ? 'tile' : 'photo') : 'none', mw: Math.round(m.width), mh: Math.round(m.height), ml: Math.round(m.left), wl: Math.round(w.left), cta: r.querySelector('.row__cta').textContent.trim(), href: r.querySelector('.row__title a').getAttribute('href') };
  }));
  const one = (k) => new Set(rows.map((r) => r[k])).size === 1;
  check('get help: six service rows, every one with media of the same size on the same grid', rows.length === 6 && rows.every((r) => r.media !== 'none') && one('mw') && one('mh') && one('ml') && one('wl'), JSON.stringify(rows.map((r) => [r.media, r.mw, r.mh, r.wl])));
  check('get help: every service row has a call to action', rows.every((r) => r.cta.length > 8 && r.href.startsWith('/get-help/')), JSON.stringify(rows.map((r) => r.cta)));
  // The title link is stretched over the row, so click by position, on the sentence.
  await page.locator('.rows--media .row').nth(2).evaluate((r) => r.scrollIntoView({ block: 'center' }));
  const rb = await page.locator('.rows--media .row').nth(2).locator('.row__words p').first().boundingBox();
  await page.mouse.click(rb.x + 40, rb.y + 8);
  await page.waitForURL('**/get-help/financial-assistance/', { timeout: 8000 }).catch(() => {});
  check('clicking a service row opens that service', new URL(page.url()).pathname === '/get-help/financial-assistance/', new URL(page.url()).pathname);
  await ctx.close();
}

await browser.close();
process.exit(fails ? 1 : 0);
