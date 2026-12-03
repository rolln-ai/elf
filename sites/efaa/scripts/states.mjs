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
  check('reveals limited to proof numbers, service cards, video and story', start.reveals === 11, String(start.reveals));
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

await browser.close();
process.exit(fails ? 1 : 0);
