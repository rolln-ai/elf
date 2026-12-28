// Uses the page as a visitor would, in Chromium and WebKit at 1440, 750, and 390 px, plus one
// keyboard-only run in each browser and a width sweep. Everything runs side by side.
//   node screens/use.mjs
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, webkit } from 'playwright';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const server = createServer(async (req, res) => {
  // Fonts arrive late, as they do on a real network.
  if (req.url.endsWith('.woff2')) await new Promise(ok => setTimeout(ok, 250));
  const path = new URL(req.url, 'http://x').pathname;
  try {
    const body = await readFile(join(root, path === '/' ? 'index.html' : path));
    res.writeHead(200, {
      'content-type': types[extname(path)] || 'text/html; charset=utf-8',
      // The same kind of policy the live site sends: no inline scripts, nothing from elsewhere.
      'content-security-policy': "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self'; font-src 'self'"
    });
    res.end(body);
  } catch { res.writeHead(404); res.end(); }
});
await new Promise(ok => server.listen(0, '127.0.0.1', ok));
const url = process.env.URL || `http://127.0.0.1:${server.address().port}/`;
const started = Date.now();
const results = [];

async function run(name, browser, viewport, steps, options = {}) {
  const page = await browser.newPage({ viewport, ...options });
  page.setDefaultTimeout(8000);
  const problems = [];
  let passed = 0;
  const check = (what, ok, detail = '') => { if (ok) passed++; else problems.push(`${what}${detail ? `: ${detail}` : ''}`); };
  page.on('console', m => { if (m.type() === 'error') problems.push(`console: ${m.text()}`); });
  page.on('pageerror', e => problems.push(`script: ${e.message}`));
  page.on('requestfailed', r => problems.push(`request: ${r.url()}`));
  try {
    await page.goto(url, { waitUntil: 'load' });
    await steps(page, check);
  } catch (e) { problems.push(`stopped: ${e.message.split('\n')[0]}`); }
  results.push({ name, passed, problems });
  await page.close();
}

const overflow = page => page.evaluate(() => {
  const before = scrollX; scrollTo(500, scrollY); const moved = scrollX; scrollTo(before, scrollY);
  return Math.max(moved, document.documentElement.scrollWidth - document.documentElement.clientWidth);
});
const h1s = page => page.locator('h1').evaluateAll(all => all.filter(h => h.checkVisibility({ visibilityProperty: true })).length);
const at = (page, id) => page.waitForFunction(id => {
  const top = document.getElementById(id).getBoundingClientRect().top;
  return top > -40 && top < 140;
}, id);

// Every visible link, button, and input: big enough, and nothing on top of it.
const targets = page => page.evaluate(async () => {
  const bad = [];
  let n = 0;
  for (const el of document.querySelectorAll('a, button, input')) {
    if (!el.checkVisibility({ visibilityProperty: true }) || el.closest('dialog:not([open])')) continue;
    n++;
    const name = (el.getAttribute('aria-label') || el.value || el.textContent).trim().replace(/\s+/g, ' ').slice(0, 40);
    if (!el.closest('.menu')) { el.scrollIntoView({ block: 'center' }); await new Promise(requestAnimationFrame); }
    const face = el.matches('.spot') ? el.querySelector('.tag') : el;
    const r = face.getBoundingClientRect();
    const after = getComputedStyle(face, '::after');
    const grow = after.content !== 'none' && after.position === 'absolute' ? -2 * parseFloat(after.top) : 0;
    if (el.matches('.spot') ? el.offsetHeight < 44 : r.width < 44 || r.height + grow < 44) bad.push(`small: ${name} ${Math.round(r.width)}x${Math.round(r.height + grow)}`);
    const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
    if (!hit || !(el === hit || el.contains(hit) || hit.contains(el) && hit.matches('label'))) bad.push(`covered: ${name} by ${hit && (hit.className || hit.tagName)}`);
    if (r.left < -1 || r.right > innerWidth + 1) bad.push(`off the edge: ${name}`);
  }
  return { bad, n };
});

// The group that stepped forward is on screen, and nobody covers the caption or the menu.
const inView = page => page.evaluate(() => {
  const figs = [...document.querySelectorAll('.group.on .fig')].filter(f => f.offsetWidth).map(f => f.getBoundingClientRect());
  const menu = document.querySelector('.menu').getBoundingClientRect();
  const low = menu.top > 100 ? menu.top : innerHeight;
  const top = document.querySelector('.caption .acts').getBoundingClientRect().bottom;
  const crowd = [...document.querySelectorAll('.group:not(.on) .fig')].filter(f => f.offsetWidth).map(f => f.getBoundingClientRect());
  return crowd.every(r => r.top > top - 6) && figs.length > 0 && figs.every(r => r.top > top - 6 && r.bottom < low + 12 && r.left > -20 && r.right < innerWidth + 20 && r.height > 60);
});

const SHOWS = ['saddlesore', 'footloose', 'lesmis', 'eve', 'bermuda', 'christmas'];

async function visitor(page, check) {
  await page.waitForFunction(() => document.documentElement.classList.contains('ready'));
  await page.waitForTimeout(900);
  check('says what this is on the first screen', await page.locator('.who').evaluate(p => p.getBoundingClientRect().bottom < innerHeight && /all-volunteer community theatre/.test(p.textContent) && parseFloat(getComputedStyle(p).fontSize) >= 18));
  check('one h1', await h1s(page) === 1);
  check('no sideways scroll at the start', await overflow(page) <= 0);
  let t = await targets(page);
  check(`${t.n} targets in the line-up state`, !t.bad.length, t.bad.join('; '));
  await page.evaluate(() => scrollTo(0, 0));

  // The menu, all four sections, and back again with the browser’s Back button.
  for (const id of ['shows', 'join', 'give', 'visit']) {
    await page.click(`.menu a[href="#${id}"]`);
    await at(page, id);
    check(`menu reaches ${id}`, page.url().endsWith(`#${id}`));
    await page.waitForFunction(id => document.querySelector(`.menu a[href="#${id}"]`).hasAttribute('aria-current'), id);
    check(`menu stays on screen in ${id}`, await page.locator('.menu').evaluate(m => { const r = m.getBoundingClientRect(); return r.top >= -1 && r.bottom <= innerHeight + 1; }));
  }
  for (const id of ['give', 'join', 'shows']) { await page.goBack(); await at(page, id); check(`Back returns to ${id}`, page.url().endsWith(`#${id}`)); }
  await page.goBack();
  await page.waitForFunction(() => scrollY < 40);
  check('Back returns to the start', !page.url().includes('#'));

  // Everyone bows, every photo opens and closes.
  for (const show of SHOWS) {
    await page.click(`.t-${show}`);
    await page.waitForFunction(s => document.querySelector('.home').dataset.bow === s, show);
    await page.waitForTimeout(550);
    check(`${show}: bows where you can see it`, await inView(page));
    check(`${show}: caption and one h1`, await page.locator('.caption').isVisible() && await h1s(page) === 1);
    await page.click('[data-photo]');
    check(`${show}: photo opens`, await page.locator('dialog').isVisible());
    check(`${show}: photo loads`, await page.locator('.prints img').first().evaluate(i => i.decode().then(() => i.naturalWidth > 400)));
    if (show === 'eve') await page.goBack(); else if (show === 'bermuda') await page.keyboard.press('Escape'); else await page.click('[data-close]');
    await page.waitForFunction(() => !document.querySelector('dialog').open);
    await page.click('[data-back]');
    check(`${show}: back to the line`, await page.locator('.hello').isVisible() && await page.locator('.caption').isHidden());
  }
  // Pressing a person works, not only their label.
  await page.waitForTimeout(600);
  const face = await page.locator('.f-pirates').boundingBox();
  await page.mouse.click(face.x + face.width * .43, face.y + face.height * .62);
  check('pressing a person works', await page.locator('.home').getAttribute('data-bow') === 'bermuda');
  for (let i = 0; i < 6; i++) await page.click('[data-next]');
  check('Next goes all the way around', await page.locator('.home').getAttribute('data-bow') === 'bermuda');
  await page.waitForTimeout(600);
  check('no sideways scroll while bowing', await overflow(page) <= 0);
  await page.click('[data-back]');
  await page.waitForTimeout(600);
  await page.click('.spot .tag');
  await at(page, 'join');
  check('“Your spot” leads to Get involved', page.url().endsWith('#join'));

  // Get involved: two picks, then the email.
  await page.check('input[value="carpenters"]');
  await page.check('input[value="dancers"]');
  const draft = await page.locator('[data-mail]').getAttribute('href');
  const mail = new URL(draft);
  check('email draft goes to Picketwire', mail.pathname === 'info@picketwireplayers.org');
  check('email draft names both picks', /the dancers and the carpenters/.test(mail.searchParams.get('body')), draft);
  check('the sign names both picks', (await page.textContent('[data-sign]')) === 'Put me with the dancers and the carpenters.');
  await page.click('[data-clear]');
  check('Start over clears the picks', await page.locator('.job input:checked').count() === 0 && (await page.textContent('[data-sign]')) === 'Put me to work.');
  for (const box of await page.locator('.job input').all()) await box.check();
  await page.waitForTimeout(500);
  check('all 21 picks fit on the sign', await page.locator('.board').evaluate(b => b.scrollHeight <= b.clientHeight + 1 && b.getBoundingClientRect().bottom <= document.querySelector('.more').getBoundingClientRect().bottom - 40));
  await page.click('[data-clear]');

  // Patron levels.
  for (const [level, amount] of [['Bronze', '$20 to $49'], ['Silver', '$50 to $99'], ['Gold', '$100 to $249'], ['Diamond', '$250 to $499'], ['Platinum', '$500 and up']]) {
    await page.check(`input[value="${level}"]`);
    check(`${level} answers`, (await page.textContent('[data-level]')) === `${level} is ${amount} a year.` && (await page.textContent('[data-give]')) === `Give at the ${level} level`);
    await page.waitForTimeout(500);
    const clash = await page.evaluate(() => {
      const hits = [];
      for (const c of document.querySelectorAll('.climber')) {
        const a = c.getBoundingClientRect();
        for (const p of document.querySelectorAll('.give .words h2, .give .words p, .give .words a')) {
          const range = document.createRange(); range.selectNodeContents(p);
          for (const b of range.getClientRects()) if (a.left + 8 < b.right && a.right - 8 > b.left && a.top + 4 < b.bottom && a.bottom > b.top) hits.push(p.textContent.slice(0, 24));
        }
      }
      return hits;
    });
    check(`${level}: nobody stands on the words`, !clash.length, clash.join(', '));
  }
  check('giving link', await page.locator('[data-give]').getAttribute('href') === 'https://www.picketwireplayers.org/donate/');
  check('ticket link', await page.locator('#shows a[href="https://www.picketwireplayers.org/tickets/"]').isVisible());
  check('gift certificate link', await page.locator('#shows a[href="https://www.picketwireplayers.org/gift-certificates/"]').isVisible());
  check('phone number', await page.locator('#shows a[href="tel:7193848320"]').isVisible() && await page.locator('footer a[href="tel:7193848320"]').isVisible());
  check('directions', /destination=802/.test(await page.locator('#visit .btn').getAttribute('href')));
  check('nothing on sale is said plainly', await page.getByText('Nothing is on sale right now.').isVisible());

  t = await targets(page);
  check(`${t.n} targets, whole page`, !t.bad.length, t.bad.join('; '));
  check('no sideways scroll at the end', await overflow(page) <= 0);
  check('every image loaded', await page.evaluate(() => [...document.images].every(i => i.complete && i.naturalWidth)));
}

// The same path with nothing but Tab, Enter, Space, the arrow keys, and Escape.
const keyboard = tab => async (page, check) => {
  const on = () => page.evaluate(() => { const e = document.activeElement; return e.value || e.getAttribute('aria-label') || e.textContent.trim().replace(/\s+/g, ' '); });
  const tabTo = async (match, limit = 60) => {
    for (let i = 0; i < limit; i++) { await page.keyboard.press(tab); if (match.test(await on())) return true; }
    throw new Error(`Tab never reached ${match}`);
  };
  await page.waitForFunction(() => document.documentElement.classList.contains('ready'));
  await tabTo(/^See a show$/);
  check('focus is visible', await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle === 'solid'));
  await page.keyboard.press('Enter'); await at(page, 'shows');
  await page.keyboard.press(tab);
  check('focus moves into the section', /gift certificate/i.test(await on()), await on());
  await page.goBack(); await page.waitForFunction(() => scrollY < 40);
  await page.reload();
  await page.waitForFunction(() => document.documentElement.classList.contains('ready'));
  await tabTo(/^Footloose/); await page.keyboard.press('Enter');
  check('Enter makes a group bow', await page.locator('.home').getAttribute('data-bow') === 'footloose');
  await tabTo(/full photo/, 3); await page.keyboard.press('Enter');
  check('photo opens', await page.locator('dialog').isVisible());
  await page.keyboard.press('Escape'); await page.waitForFunction(() => !document.querySelector('dialog').open);
  await tabTo(/^Next group$/, 3); await page.keyboard.press('Space');
  check('Space moves to the next group', await page.locator('.home').getAttribute('data-bow') === 'lesmis');
  await page.keyboard.press('Escape');
  check('Escape returns to the line, on the same label', /Les Mis/.test(await on()) && await page.locator('.hello').isVisible(), await on());
  await tabTo(/^Your spot/); await page.keyboard.press('Enter'); await at(page, 'join');
  await tabTo(/^singers$/); await page.keyboard.press('Space');
  await tabTo(/^painters$/); await page.keyboard.press('Space');
  check('picks by keyboard', (await page.textContent('[data-sign]')) === 'Put me with the singers and the painters.');
  await tabTo(/^Email this/);
  check('email is next', /mailto:info@/.test(await page.evaluate(() => document.activeElement.href)));
  await tabTo(/^Bronze$/); await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowRight');
  check('arrow keys pick a level', (await page.textContent('[data-level]')) === 'Gold is $100 to $249 a year.', await page.textContent('[data-level]'));
  await tabTo(/^Get directions$/);
  check('directions by keyboard', true);
};

const [c, w] = await Promise.all([chromium.launch(), webkit.launch()]);
const jobs = [];
for (const [name, browser] of [['chromium', c], ['webkit', w]]) {
  for (const [width, height] of [[1440, 900], [750, 950], [390, 844]]) jobs.push(run(`${name} ${width}`, browser, { width, height }, visitor));
  // Safari on a Mac tabs to links with Option+Tab unless a setting is changed.
  jobs.push(run(`${name} keyboard`, browser, { width: 1280, height: 800 }, keyboard(name === 'webkit' ? 'Alt+Tab' : 'Tab')));
}
jobs.push(run('chromium widths', c, { width: 1920, height: 1080 }, async (page, check) => {
  for (const width of [1920, 1440, 1280, 1024, 1001, 1000, 768, 750, 641, 640, 390, 360, 320]) {
    await page.setViewportSize({ width, height: 800 });
    await page.waitForTimeout(150);
    check(`${width}: no sideways scroll`, await overflow(page) <= 0);
    const t = await targets(page);
    check(`${width}: targets`, !t.bad.length, t.bad.join('; '));
    const cut = await page.evaluate(() => [...document.querySelectorAll('h1,h2,h3,p,legend,.job span,.step b,.step span span')].filter(e => {
      if (!e.checkVisibility({ visibilityProperty: true })) return false;
      const range = document.createRange(); range.selectNodeContents(e);
      return [...range.getClientRects()].some(b => b.right > innerWidth + 1 || b.left < -1);
    }).map(e => e.textContent.slice(0, 30)));
    check(`${width}: no words cut off`, !cut.length, cut.join(', '));
  }
}));
for (const sizes of [[[1440, 700], [1280, 720]], [[1000, 700], [768, 1024]], [[768, 1024], [390, 664]], [[390, 664], [320, 568]]]) jobs.push(run(`chromium short screens ${sizes.join(' then ')}`, c, { width: 1000, height: 700 }, async (page, check) => {
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => scrollTo(0, 0));
    await page.click('.t-saddlesore');
    for (const show of SHOWS) {
      await page.waitForTimeout(150);
      // Wait for the bow to finish, however busy the machine or the network is.
      await page.waitForFunction(() => !document.querySelector('.stage').getAnimations({ subtree: true }).some(a => a.playState === 'running'));
      check(`${width}x${height}: ${show} bows where you can see it`, await inView(page));
      await page.click('[data-next]');
    }
    await page.click('[data-back]');
    await page.waitForTimeout(560);
    // Someone who has already scrolled a little still sees the whole bow.
    for (const y of [25, 60, 120]) {
      await page.evaluate(y => scrollTo({ top: y, behavior: 'instant' }), y);
      await page.locator('.t-bermuda').dispatchEvent('click');
      await page.waitForTimeout(700);
      check(`${width}x${height}: bows in view after scrolling ${y}`, await inView(page));
      await page.click('[data-back]');
      await page.waitForTimeout(450);
    }
  }
}));
jobs.push(run('chromium reduced motion', c, { width: 750, height: 950 }, async (page, check) => {
  await page.click('.t-lesmis');
  check('nothing animates', await page.evaluate(() => document.getAnimations().length) === 0);
  check('the group still steps forward', await page.locator('.caption').isVisible());
}, { reducedMotion: 'reduce' }));
jobs.push(run('chromium without JavaScript', c, { width: 750, height: 950 }, async (page, check) => {
  check('the line is there', await page.locator('.f-pirates').isVisible() && await page.locator('.who').isVisible());
  check('nothing dead is offered', await page.locator('.t-lesmis').isHidden() && await page.locator('.hint').isHidden());
  await page.click('.menu a[href="#give"]');
  check('the menu works', page.url().endsWith('#give'));
  check('main links work', await page.locator('[data-mail]').getAttribute('href').then(h => h.startsWith('mailto:info@')) && await page.locator('[data-give]').isVisible());
}, { javaScriptEnabled: false }));

await Promise.all(jobs);
await Promise.all([c.close(), w.close()]);
server.close();
let failed = 0;
for (const { name, passed, problems } of results.sort((a, b) => a.name.localeCompare(b.name))) {
  console.log(`${problems.length ? 'FAIL' : 'ok  '} ${name}: ${passed} checks passed`);
  problems.forEach(p => { failed++; console.log(`       ${p}`); });
}
console.log(`\n${failed ? `${failed} problems` : 'Everything passed'} in ${((Date.now() - started) / 1000).toFixed(0)} s`);
process.exit(failed ? 1 : 0);
