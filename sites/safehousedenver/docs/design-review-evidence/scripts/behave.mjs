import { chromium } from 'playwright';
import fs from 'fs';
const BASE = process.env.BASE || 'https://elf-safehousedenver.vercel.app';
const out = {};
const browser = await chromium.launch();
const stub = async (ctx) => ctx.route(/weather\.gov/, (r) => r.fulfill({ status: 200, contentType: 'text/html', body: '<title>NWS stub</title>stub' }));

// A/B: exit behaviours
async function exitTest(name, w, act, pre) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 800 } }); await stub(ctx);
  const page = await ctx.newPage();
  await page.goto(BASE + '/'); await page.goto(BASE + '/im-experiencing-abuse/');
  if (pre) await pre(page);
  const r = {};
  try {
    r.sync = await act(page);
    await page.waitForURL(/weather\.gov/, { timeout: 5000 }).catch(() => {});
    r.url = page.url();
    await page.goBack({ timeout: 5000 }).catch((e) => (r.backErr = String(e).slice(0, 80)));
    await page.waitForTimeout(600);
    r.afterBack = page.url();
    r.afterBackTitle = await page.title().catch(() => '');
    await page.goForward().catch(() => {}); await page.waitForTimeout(300); r.afterForward = page.url();
  } catch (e) { r.err = String(e).slice(0, 200); }
  out[name] = r; await ctx.close();
}
const syncClick = (page) => page.evaluate(() => { const t0 = performance.now(); document.querySelector('#quick-exit').click(); const ov = document.querySelector('.exit-overlay'); const cs = getComputedStyle(ov); return { exiting: document.documentElement.classList.contains('exiting'), overlayDisplay: cs.display, overlayBg: cs.backgroundColor, transition: cs.transitionDuration, animation: cs.animationName, z: cs.zIndex, title: document.title, ms: performance.now() - t0 }; });
await exitTest('exit_click_390', 390, syncClick);
await exitTest('exit_click_1440', 1440, syncClick);
await exitTest('exit_esc2', 1440, async (p) => { await p.keyboard.press('Escape'); await p.keyboard.press('Escape'); return 'esc esc'; });
await exitTest('exit_shift3', 1440, async (p) => { for (let i = 0; i < 3; i++) await p.keyboard.press('Shift'); return 'shift x3'; });
await exitTest('exit_esc2_menu_open_390', 390, async (p) => { await p.keyboard.press('Escape'); await p.keyboard.press('Escape'); return 'esc esc'; }, async (p) => { await p.click('.site-menu summary'); await p.screenshot({ path: 'shots/menu-open-390.png' }); });
await exitTest('exit_shift3_menu_open_390', 390, async (p) => { for (let i = 0; i < 3; i++) await p.keyboard.press('Shift'); return 'shift x3'; }, async (p) => { await p.click('.site-menu summary'); });
await exitTest('exit_esc_slow(1.2s apart)', 1440, async (p) => { await p.keyboard.press('Escape'); await p.waitForTimeout(1200); await p.keyboard.press('Escape'); await p.waitForTimeout(500); return 'should stay'; });
await exitTest('exit_shift_tab_x3 (keyboard user tabbing back)', 1440, async (p) => { for (let i = 0; i < 6; i++) await p.keyboard.press('Tab'); for (let i = 0; i < 3; i++) await p.keyboard.press('Shift+Tab'); await p.waitForTimeout(500); return 'shift+tab x3'; });
await exitTest('exit_typing_capitals_in_search', 1440, async (p) => { await p.goto(BASE + '/search/'); const i = p.locator('main input').first(); await i.focus(); for (let k = 0; k < 3; k++) await p.keyboard.press('Shift'); await p.waitForTimeout(400); return 'in input: ' + p.url(); });

// menu drawer cover check
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }); const page = await ctx.newPage();
  await page.goto(BASE + '/'); await page.click('.site-menu summary');
  out.menu390 = await page.evaluate(() => { const hit = (sel) => { const e = document.querySelector(sel); const b = e.getBoundingClientRect(); const t = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return { box: [Math.round(b.left), Math.round(b.top), Math.round(b.width), Math.round(b.height)], hitSelf: !!t && (t === e || e.contains(t)), hit: t && t.tagName + '.' + t.className }; }; return { exit: hit('#quick-exit'), callbar: hit('.callbar a'), close: hit('[data-menu-close]'), first: [...document.querySelectorAll('.site-menu__panel a')].slice(0, 6).map((a) => a.textContent.trim()), bodyScrollLocked: getComputedStyle(document.body).overflow, focusIn: document.activeElement.tagName + '.' + document.activeElement.className }; });
  // overlap of close button and quick exit, and of panel text w/ fixed tools
  await ctx.close();
}
// C: JS off
{
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } }); await stub(ctx);
  const page = await ctx.newPage(); await page.goto(BASE + '/im-experiencing-abuse/');
  const a = page.locator('#quick-exit');
  out.nojs = { href: await a.getAttribute('href'), rel: await a.getAttribute('rel'), target: await a.getAttribute('target') };
  out.nojs.menuWorks = await page.locator('.site-menu summary').click().then(async () => await page.locator('.site-menu__panel').isVisible());
  await page.screenshot({ path: 'shots/nojs-menu-390.png' });
  out.nojs.menuCloseVisible = await page.locator('[data-menu-close]').isVisible();
  await page.goto(BASE + '/donate/'); await page.screenshot({ path: 'shots/nojs-donate-390.png', fullPage: false });
  out.nojs.donateHref = await page.locator('[data-go]').getAttribute('href');
  await page.goto(BASE + '/im-experiencing-abuse/'); await a.click(); await page.waitForTimeout(500); out.nojs.url = page.url();
  await page.goBack().catch(() => {}); out.nojs.afterBack = page.url();
  await ctx.close();
}
// D: keyboard
for (const [w, h, p] of [[1440, 900, '/'], [390, 844, '/'], [1440, 900, '/donate/'], [1440, 900, '/im-experiencing-abuse/']]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } }); const page = await ctx.newPage(); await page.goto(BASE + p);
  const stops = [];
  for (let i = 0; i < 70; i++) {
    await page.keyboard.press('Tab');
    const s = await page.evaluate(() => { const e = document.activeElement; if (!e || e === document.body) return null; const b = e.getBoundingClientRect(); const cs = getComputedStyle(e); const cx = Math.min(innerWidth - 1, Math.max(0, b.left + b.width / 2)), cy = b.top + b.height / 2; const t = document.elementFromPoint(cx, cy); const lab = e.closest('label'); const lcs = lab ? getComputedStyle(lab) : null; return { el: e.tagName + (e.className ? '.' + String(e.className).split(' ')[0] : ''), txt: (e.textContent || e.value || e.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 40), outline: cs.outlineStyle + ' ' + cs.outlineWidth + ' ' + cs.outlineColor + (lcs ? ' | label ' + lcs.outlineStyle + ' ' + lcs.outlineWidth : ''), inViewport: b.bottom > 0 && b.top < innerHeight, obscured: !(t && (t === e || e.contains(t) || t.contains(e))) ? (t ? t.tagName + '.' + t.className : 'none') : null }; });
    if (!s) break; stops.push(s);
    if (i === 0) await page.screenshot({ path: `shots/focus-first-${w}${p.replace(/\//g, '_')}.png` });
    if (i === 2) await page.screenshot({ path: `shots/focus-third-${w}${p.replace(/\//g, '_')}.png` });
    if (s.el.startsWith('A') && s.txt.startsWith('About this') ) break;
  }
  out[`keyboard_${w}_${p}`] = stops;
  await ctx.close();
}
// E: zoom
for (const [name, w, h] of [['zoom200_of_1440', 720, 450], ['zoom200_of_1280', 640, 400], ['zoom400_of_1280', 320, 256]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2 }); const page = await ctx.newPage();
  out[name] = {};
  for (const p of ['/', '/im-experiencing-abuse/', '/donate/']) {
    await page.goto(BASE + p);
    await page.screenshot({ path: `shots/${name}${p.replace(/\//g, '_')}.png` });
    out[name][p] = await page.evaluate(() => { const vh = innerHeight; const fx = [...document.querySelectorAll('.fixed-tools,.callbar')].map((e) => e.getBoundingClientRect()).filter((b) => b.height); const cb = document.querySelector('.callbar').getBoundingClientRect(); return { overflow: document.documentElement.scrollWidth - innerWidth, callbarH: Math.round(cb.height), fixedShare: Math.round((fx.reduce((a, b) => a + b.height, 0) / vh) * 100) + '%', h1Top: Math.round(document.querySelector('h1').getBoundingClientRect().top), vh }; });
  }
  await ctx.close();
}
// text-only 200% (font-size) at 390
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } }); const page = await ctx.newPage(); await page.goto(BASE + '/');
  await page.addStyleTag({ content: 'html{font-size:200% !important}' }); await page.waitForTimeout(200);
  await page.screenshot({ path: 'shots/text200-390-home.png' });
  out.text200 = await page.evaluate(() => { const qe = document.querySelector('.fixed-tools').getBoundingClientRect(); const strip = document.querySelector('.safety-strip p').getBoundingClientRect(); const demo = document.querySelector('.demo-note')?.getBoundingClientRect(); return { overflow: document.documentElement.scrollWidth - innerWidth, qe: [qe.left, qe.top, qe.width, qe.height].map(Math.round), stripRight: Math.round(strip.right), qeLeft: Math.round(qe.left), callbarH: Math.round(document.querySelector('.callbar').getBoundingClientRect().height) }; });
  await ctx.close();
}
// F: reduced motion
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }); const page = await ctx.newPage(); await page.goto(BASE + '/donate/');
  out.reduced = await page.evaluate(() => { const d = new Set(); for (const e of document.querySelectorAll('*')) { const cs = getComputedStyle(e); if (cs.transitionDuration.split(',').some((x) => parseFloat(x) > 0)) d.add(e.tagName + '.' + String(e.className).split(' ')[0] + ' ' + cs.transitionProperty + ' ' + cs.transitionDuration); if (cs.animationName !== 'none') d.add('ANIM ' + cs.animationName); const b = getComputedStyle(e, '::before'); if (b.transitionDuration.split(',').some((x) => parseFloat(x) > 0)) d.add('::before ' + e.className); } return { nonZero: [...d].slice(0, 20), scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior }; });
  await ctx.close();
  const ctx2 = await browser.newContext({ viewport: { width: 1440, height: 900 } }); const p2 = await ctx2.newPage(); await p2.goto(BASE + '/donate/');
  out.motionNormal = await p2.evaluate(() => { const d = new Set(); for (const e of document.querySelectorAll('*')) { const cs = getComputedStyle(e); if (cs.transitionDuration.split(',').some((x) => parseFloat(x) > 0)) d.add(cs.transitionProperty + ' ' + cs.transitionDuration); if (cs.animationName !== 'none') d.add('ANIM ' + cs.animationName); } return [...d]; });
  await ctx2.close();
}
// H: donate
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }); const page = await ctx.newPage(); await page.goto(BASE + '/donate/');
  const st = () => page.evaluate(() => ({ label: document.querySelector('[data-go-label]').textContent, href: document.querySelector('[data-go]').href, target: document.querySelector('[data-go]').target, tax: document.querySelector('[data-tax]').textContent, note: document.querySelector('[data-freq-note]').hidden ? null : document.querySelector('[data-freq-note]').textContent, pressed: [...document.querySelectorAll('[data-amount][aria-pressed=true]')].map((b) => b.dataset.amount) }));
  const d = {}; d.initial = await st();
  d.order = await page.evaluate(() => { const top = (s) => { const e = document.querySelector(s); return e ? Math.round(e.getBoundingClientRect().top + scrollY) : null; }; return { h1: top('h1'), panel: top('.panel'), go: top('[data-go]'), freq: top('.freq'), firstAmount: top('.amount'), tax: top('.tax-note'), wallet: !!document.querySelector('[class*=wallet],[data-wallet]'), panelText: document.querySelector('.panel').innerText.slice(0, 260) }; });
  await page.click('[data-amount="250"]'); d.a250 = await st();
  await page.click('.freq label:nth-child(2)'); d.monthly = await st(); await page.locator('.panel').screenshot({ path: 'shots/donate-panel-monthly-390.png' });
  await page.fill('#other-amount', '75'); d.other75 = await st();
  await page.fill('#other-amount', '1234.567'); d.otherDec = await st();
  await page.fill('#other-amount', 'abc'); d.otherAbc = await st();
  await page.fill('#other-amount', ''); d.otherCleared = await st();
  out.donate = d; await ctx.close();
}
await browser.close();
fs.writeFileSync('out/behave.json', JSON.stringify(out, null, 1)); console.log('ok');
