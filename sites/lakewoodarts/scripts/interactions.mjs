// Interaction checks for the press, the menu, the photo toggle, and the
// headline breaks. Uses the repo root's Playwright.
//   node scripts/interactions.mjs [base-url]
// Writes docs/interactions.json and exits 1 on any failed check.
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { writeFileSync } from 'node:fs';
import sharp from 'sharp';

const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const base = (process.argv[2] || 'https://lakewoodarts.elf.rolln.ai').replace(/\/$/, '');
const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok: !!ok, detail }); console.log(`${ok ? 'pass' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`); };
const browser = await chromium.launch();

async function open(opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...opts });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.addInitScript(() => document.addEventListener('securitypolicyviolation', (e) => console.error('CSP ' + e.violatedDirective + ' ' + e.blockedURI)));
  await page.goto(base + (opts.path || '/'), { waitUntil: 'networkidle' });
  return { ctx, page, errors };
}
const edition = (page) => page.locator('[data-edition]').textContent();

// Headline line breaks: no single short word alone on a line.
for (const [w, h] of [[1440, 900], [960, 900], [390, 844]]) {
  const { ctx, page } = await open({ viewport: { width: w, height: h } });
  const lines = await page.evaluate(() => {
    const h1 = document.querySelector('h1');
    const walker = document.createTreeWalker(h1, NodeFilter.SHOW_TEXT);
    const words = [];
    while (walker.nextNode()) {
      const n = walker.currentNode;
      for (const m of n.data.matchAll(/\S+/g)) {
        const r = document.createRange();
        r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
        words.push({ w: m[0], top: Math.round(r.getBoundingClientRect().top) });
      }
    }
    const out = [];
    for (const x of words) { const last = out.at(-1); if (last && Math.abs(last.top - x.top) < 8) last.words.push(x.w); else out.push({ top: x.top, words: [x.w] }); }
    return out.map((l) => l.words.join(' '));
  });
  const orphan = lines.find((l) => !l.includes(' ') && l.length <= 3);
  check(`headline breaks at ${w}`, !orphan, lines.join(' / '));
  // People first: the hero photo is in the first screen, and Volunteer and Donate are in the header.
  const photo = await page.locator('.press__sheet').boundingBox();
  check(`hero photo starts in the first screen at ${w}`, photo && photo.y < h, `top ${Math.round(photo?.y ?? -1)}px`);
  for (const name of ['Volunteer', 'Donate']) {
    const v = await page.locator('.head__cta').getByRole('link', { name, exact: true }).isVisible();
    check(`header ${name} visible at ${w}`, v);
  }
  const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  check(`no sideways scroll at ${w}`, over <= 0, `${over}px`);
  await ctx.close();
}

// The photo stays visible through every pull, the first one included: film the
// sheet while it prints and count the bare-paper pixels in each frame. A blank
// frame is nearly all paper; a print in progress is not.
async function paperShare(page) {
  const box = await page.locator('.press__sheet').boundingBox();
  const shot = await page.screenshot({ clip: { x: box.x + 2, y: box.y + 2, width: box.width - 4, height: box.height - 4 } });
  const { data, info } = await sharp(shot).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  let bare = 0;
  for (let i = 0; i < data.length; i += 3) if (Math.abs(data[i] - 243) + Math.abs(data[i + 1] - 237) + Math.abs(data[i + 2] - 224) < 24) bare++;
  return bare / (info.width * info.height);
}
{
  const { ctx, page } = await open();
  for (const n of [1, 2]) {
    const before = await paperShare(page);
    await page.getByRole('button', { name: /pull a print/i }).click();
    const frames = [];
    const t0 = Date.now();
    while (Date.now() - t0 < 1900) frames.push(await paperShare(page));
    const worst = Math.max(...frames);
    check(`photo visible in every frame of pull ${n}`, worst < 0.2, `${frames.length} frames, most bare paper ${(worst * 100).toFixed(1)}% (still print ${(before * 100).toFixed(1)}%)`);
    await page.waitForTimeout(500);
  }
  await ctx.close();
}

// The press with a mouse: the button pulls, the edition counts up, the caption changes.
{
  const { ctx, page, errors } = await open();
  const btn = page.getByRole('button', { name: /pull a print/i });
  check('Pull a print is a real button', (await btn.count()) === 1 && (await btn.evaluate((b) => b.tagName)) === 'BUTTON');
  const cap0 = await page.locator('[data-cap]').textContent();
  await btn.click();
  // Mid-pull, the photo stays visible: the old print and the new one cover the sheet between them.
  await page.waitForTimeout(600);
  // Hit tests skip clipped areas, so read the clip insets instead: the old print
  // is cut away from the top, and every new plate must reach at least that far down.
  const mid = await page.evaluate(() => {
    const pct = (el, side) => { const m = /inset\(([^)]*)\)/.exec(el.style.clipPath || ''); if (!m) return 0; const v = m[1].split(/\s+/).map(parseFloat); return side === 'top' ? v[0] : v[2]; };
    const old = document.querySelector('.press__sheet > picture');
    const plates = [...document.querySelectorAll('.press__print img')];
    if (!old || !plates.length) return 'no pull in progress';
    const cut = pct(old, 'top');
    const reach = Math.min(...plates.map((p) => 100 - pct(p, 'bottom')));
    return reach + 0.01 >= cut ? 0 : `gap of ${(cut - reach).toFixed(1)}%`;
  });
  check('photo fully covered mid-pull', mid === 0, String(mid));
  await page.waitForTimeout(1600);
  check('pull bumps the edition', (await edition(page)) === '0002', await edition(page));
  const cap1 = await page.locator('[data-cap]').textContent();
  check('pull changes the caption', cap1 !== cap0, cap1);
  check('sheet has the new photo description', !!(await page.locator('.press__sheet').getAttribute('aria-label')));
  // Keyboard: Enter and Space both pull.
  // Reach the button from the keyboard so :focus-visible applies.
  await page.keyboard.press('Escape');
  for (let i = 0; i < 40 && !(await btn.evaluate((b) => b === document.activeElement)); i++) await page.keyboard.press('Tab');
  const ring = await btn.evaluate((b) => getComputedStyle(b).outlineStyle);
  check('focused button shows an outline', ring !== 'none', ring);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(2000);
  check('Enter pulls', (await edition(page)) === '0003', await edition(page));
  await page.keyboard.press('Space');
  await page.waitForTimeout(2000);
  check('Space pulls', (await edition(page)) === '0004', await edition(page));
  // Drag the squeegee down with a mouse.
  const sq = await page.locator('.press__squeegee').boundingBox();
  const sheet = await page.locator('.press__sheet').boundingBox();
  await page.mouse.move(sq.x + sq.width / 2, sq.y + sq.height / 2);
  await page.mouse.down();
  for (let i = 1; i <= 12; i++) { await page.mouse.move(sq.x + sq.width / 2, sheet.y + (sheet.height * i) / 12); await page.waitForTimeout(30); }
  await page.mouse.up();
  await page.waitForTimeout(1200);
  check('dragging the squeegee pulls', (await edition(page)) === '0005', await edition(page));
  // Photo toggle on a two-ink photo.
  const t = page.locator('.duo__toggle').first();
  await t.scrollIntoViewIfNeeded();
  await t.click();
  await page.waitForTimeout(400);
  check('Original button shows the color photo', (await t.getAttribute('aria-pressed')) === 'true' && (await page.locator('.duo.is-color .duo__color').evaluate((i) => i.complete && i.naturalWidth > 0)));
  check('no console errors or CSP violations on /', errors.length === 0, errors.join(' | '));
  await ctx.close();
}

// Reduced motion: the pull swaps the print in one step.
{
  const { ctx, page } = await open({ reducedMotion: 'reduce' });
  await page.getByRole('button', { name: /pull a print/i }).click();
  await page.waitForTimeout(150);
  check('reduced motion swaps in one step', (await edition(page)) === '0002', await edition(page));
  const plates = await page.locator('.press__print').count();
  check('reduced motion shows the registered print, not plates', plates === 0, `${plates} plate sets`);
  await ctx.close();
}

// Touch: a vertical swipe over the press scrolls the page.
{
  const { ctx, page } = await open({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
  const ta = await page.locator('.press__squeegee').evaluate((e) => getComputedStyle(e).touchAction);
  check('squeegee keeps touch scrolling (touch-action)', /pan-y|auto|manipulation/.test(ta), ta);
  const cdp = await ctx.newCDPSession(page);
  const sq = await page.locator('.press__squeegee').boundingBox();
  const y0 = await page.evaluate(() => scrollY);
  const x = sq.x + sq.width / 2, y = sq.y + sq.height / 2;
  await cdp.send('Input.synthesizeScrollGesture', { x: Math.round(x), y: Math.round(y), yDistance: -300, speed: 1200, gestureSourceType: 'touch' });
  await page.waitForTimeout(300);
  const y1 = await page.evaluate(() => scrollY);
  check('a swipe on the squeegee scrolls the page', y1 > y0 + 100, `${y0} to ${y1}`);
  await page.evaluate(() => scrollTo(0, 0));
  await page.locator('.press__squeegee').tap();
  await page.waitForTimeout(2000);
  check('a tap on the squeegee pulls', (await edition(page)) === '0002', await edition(page));
  // Menu.
  const menu = page.getByRole('button', { name: 'Menu' });
  await menu.click();
  check('menu opens', (await menu.getAttribute('aria-expanded')) === 'true' && (await page.locator('#nav').isVisible()));
  await page.keyboard.press('Escape');
  check('Escape closes the menu', (await menu.getAttribute('aria-expanded')) === 'false');
  await ctx.close();
}

// Inner pages: no console errors.
for (const path of ['/shows', '/classes', '/artists/sandy-guinn', '/about', '/contact', '/membership']) {
  const { ctx, errors } = await open({ path });
  check(`no console errors or CSP violations on ${path}`, errors.length === 0, errors.join(' | '));
  await ctx.close();
}

await browser.close();
writeFileSync(resolve(import.meta.dirname, '../docs/interactions.json'), JSON.stringify({ base, date: new Date().toISOString(), results }, null, 2) + '\n');
const failed = results.filter((r) => !r.ok).length;
console.log(`${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
