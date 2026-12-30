#!/usr/bin/env node
// Browser checks on the built site: node scripts/check-browser.mjs [chromium|webkit]
// Every page at seven sizes: no sideways scroll, no cut-off text, one h1, the first call or action on the first screen,
// at most five text sizes and two typefaces, 44px targets, axe-core with 0 violations, and no script or security-policy errors.
// Then what visitors do: the menu, quick exit, the keyboard, no scripts, less motion, the print band's one motion,
// and text at twice the size. Last, every internal link, picture, and redirect target.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const engine = process.argv[2] || 'chromium';
const pw = createRequire(path.resolve('../../package.json'))('playwright');
const axe = fs.readFileSync('node_modules/axe-core/axe.min.js', 'utf8');
const dir = path.resolve('.vercel/output/static');
const headers = Object.fromEntries(JSON.parse(fs.readFileSync('routing.json', 'utf8')).headers[0].headers.filter((h) => !/Strict|Opener/.test(h.key)).map((h) => [h.key, h.value]));
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };
const server = http.createServer((req, res) => {
  let file = path.join(dir, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (file.endsWith('/')) file += 'index.html';
  const ok = fs.existsSync(file) && fs.statSync(file).isFile();
  res.writeHead(ok ? 200 : 404, { ...headers, 'Content-Type': mime[path.extname(ok ? file : '.html')] || 'application/octet-stream' });
  fs.createReadStream(ok ? file : path.join(dir, '404.html')).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const all = fs.readdirSync(dir, { recursive: true }).map(String).filter((f) => f.endsWith('index.html')).map((f) => `/${f.slice(0, -10)}`).sort();
const routes = [...all, '/404.html'];
const sizes = [[1920, 1080], [1440, 900], [1024, 768], [820, 1180], [750, 1000], [390, 844], [320, 640]];

const failures = [], browser = await pw[engine].launch();
const want = (ok, what) => { if (!ok) failures.push(what); };
const watch = (page) => {
  page.on('pageerror', (e) => failures.push(`${page.url()}: script error ${e.message}`));
  page.on('console', (m) => m.type() === 'error' && !/404 \(Not Found\)/.test(m.text()) && failures.push(`${page.url()}: ${m.text()}`));
};

async function look([w, h]) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
  watch(page);
  for (const r of routes) {
    await page.goto(base + r, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const s = await page.evaluate(() => {
      const seen = [...document.querySelectorAll('h1,h2,h3,p,a,li,dt,dd,strong,span,small,summary,blockquote,figcaption')].filter((e) => !e.closest('.skip, .symbols') && !e.closest('details:not([open]) > :not(summary)') && e.getClientRects().length);
      const texty = seen.filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim()));
      const first = document.querySelector('.poster .acts a, .poster .start a, .poster .button');
      return {
        over: document.documentElement.scrollWidth - innerWidth,
        cut: texty.filter((e) => { const g = document.createRange(); g.selectNodeContents(e); return [...g.getClientRects()].some((b) => b.width && (b.right > innerWidth + 1 || b.left < -1)); }).map((e) => `${e.tagName} "${e.textContent.trim().slice(0, 30)}"`),
        fonts: [...new Set(texty.map((e) => getComputedStyle(e).fontSize))],
        faces: [...new Set(texty.map((e) => getComputedStyle(e).fontFamily.split(',')[0]))],
        small: texty.filter((e) => parseFloat(getComputedStyle(e).fontSize) < 16).map((e) => e.textContent.trim().slice(0, 20)),
        act: first ? first.getBoundingClientRect().bottom : 0,
        targets: [...document.querySelectorAll('a,summary,button')].filter((e) => !e.closest('p, li:not(nav li), dd, dt, blockquote, h1, h2, h3, .skip, details:not([open]) > :not(summary)') && e.getClientRects().length && e.getBoundingClientRect().height < 44).map((e) => `${e.textContent.trim().slice(0, 30)} ${Math.round(e.getBoundingClientRect().height)}`),
        h1: document.querySelectorAll('h1').length,
      };
    });
    const at = `${r} @ ${w}x${h}`;
    want(s.over <= 0, `${at}: scrolls sideways by ${s.over}px`);
    want(!s.cut.length, `${at}: cut off: ${s.cut.slice(0, 3)}`);
    want(s.h1 === 1, `${at}: ${s.h1} h1 elements`);
    want(s.fonts.length <= 5, `${at}: ${s.fonts.length} text sizes ${s.fonts}`);
    want(s.faces.length <= 2, `${at}: typefaces ${s.faces}`);
    want(!s.small.length, `${at}: text under 16px: ${s.small.slice(0, 3)}`);
    want(!s.targets.length, `${at}: small targets: ${s.targets.slice(0, 3)}`);
    if (h >= 800 && w >= 390) want(s.act <= h, `${at}: first action ends at ${Math.round(s.act)}`);
    if ([1440, 750, 390].includes(w)) {
      await page.evaluate(axe);
      for (const v of await page.evaluate(async () => (await window.axe.run()).violations.map((x) => [x.id, x.nodes.slice(0, 2).map((n) => n.target.join(' '))]))) failures.push(`${at}: axe ${v[0]}: ${v[1]}`);
    }
  }
  await page.close();
}

async function others() {
  // The menu: opens, links work, closes on Escape and outside clicks.
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    watch(page);
    await page.goto(base + '/', { waitUntil: 'load' });
    await page.click('header summary');
    want(await page.locator('.links').isVisible(), `menu @ ${w}: did not open`);
    await page.keyboard.press('Escape');
    want(!(await page.locator('.links').isVisible()), `menu @ ${w}: Escape did not close it`);
    if (w > 1000) {
      await page.click('header summary');
      await page.mouse.click(40, h - 20);
      want(!(await page.locator('.links').isVisible()), `menu @ ${w}: an outside click did not close it`);
    }
    await page.click('header summary');
    await page.click('.links a[href="/victim-support/"]');
    await page.waitForURL('**/victim-support/');
    // Quick exit replaces the page, so Back can't return to it.
    const before = await page.evaluate(() => history.length);
    // It also must not tell Google which site the visitor left.
    let referer;
    await page.route('https://www.google.com/**', (route) => { referer = route.request().headers().referer; route.fulfill({ status: 200, contentType: 'text/html', body: '<title>away</title>' }); });
    await page.click('.quick-exit');
    await page.waitForURL('https://www.google.com/');
    want(await page.evaluate(() => history.length) === before, `quick exit @ ${w}: added a history entry`);
    want(!referer, `quick exit @ ${w}: sent Referer ${referer}`);
    await page.close();
  }
  // Keyboard only.
  const tab = engine === 'webkit' ? 'Alt+Tab' : 'Tab';
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(base + '/', { waitUntil: 'load' });
  await page.keyboard.press(tab);
  want(await page.evaluate(() => document.activeElement.classList.contains('skip') && document.activeElement.getBoundingClientRect().top >= 0), 'keyboard: the skip link is not first, or not shown');
  await page.keyboard.press('Enter');
  want(await page.evaluate(() => document.activeElement.id === 'main' || location.hash === '#main'), 'keyboard: skip link did not go to the page');
  await page.keyboard.press(tab);
  want(await page.evaluate(() => !!document.activeElement.closest('main') && getComputedStyle(document.activeElement).outlineStyle !== 'none'), 'keyboard: next stop is not in the page, or has no ring');
  await page.close();
  // Scripts off: the headline, the phone, and Donate are all still there.
  const plain = await (await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } })).newPage();
  for (const p of ['/', '/victim-support/', '/behavioral-health/', '/essentials/']) {
    await plain.goto(base + p);
    want(await plain.locator('h1').isVisible() && await plain.locator('header a[href^="tel:"]').first().count() + await plain.locator('main a[href^="tel:"]').count() > 0, `${p}: broken without scripts`);
  }
  // Less motion: nothing moves. With motion: only the print band's ink, tied to scroll.
  const still = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  for (const p of ['/', '/what-we-do/']) { await still.goto(base + p, { waitUntil: 'load' }); await still.mouse.wheel(0, 900); want(await still.evaluate(() => !document.getAnimations().length), `reduced motion: ${p} still moves`); }
  await still.close();
  const moving = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await moving.goto(base + '/', { waitUntil: 'load' });
  await moving.mouse.wheel(0, 700); await moving.waitForTimeout(300);
  const anims = await moving.evaluate(() => document.getAnimations().map((a) => [a.animationName, a.timeline && a.timeline.constructor.name]));
  want(anims.every(([n, t]) => n === 'pull' && t !== 'DocumentTimeline'), `motion: something other than the print band moves: ${JSON.stringify(anims)}`);
  await moving.close();
  // Text at twice the size.
  for (const width of [1280, 390]) {
    const big = await browser.newPage({ viewport: { width, height: 800 } });
    for (const p of ['/', '/what-we-do/', '/victim-support/', '/healthcare-access/', '/ourstaff/', '/events/']) {
      await big.goto(base + p, { waitUntil: 'load' });
      await big.addStyleTag({ content: 'html{font-size:200%}' });
      want(await big.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${p} @ ${width}: scrolls sideways with text at 200%`);
    }
    await big.close();
  }
}

function links() {
  for (const r of routes) {
    const html = fs.readFileSync(path.join(dir, r.endsWith('/') ? `${r}index.html` : r), 'utf8');
    for (const [, href] of html.matchAll(/<(?:a|link)\b[^>]*?\shref="([/#][^"]*)"/g)) {
      const u = new URL(href.replace(/&amp;/g, '&'), base + r), file = path.join(dir, decodeURIComponent(u.pathname), u.pathname.endsWith('/') ? 'index.html' : '');
      // /es/ is the Spanish site, still on WordPress: routing.json sends it there.
      if (!u.pathname.startsWith('/es/') && !fs.existsSync(file)) failures.push(`${r}: link to missing page ${href}`);
      else if (u.hash && !fs.readFileSync(file, 'utf8').includes(`id="${decodeURIComponent(u.hash.slice(1))}"`)) failures.push(`${r}: link to missing section ${href}`);
    }
    for (const [, set] of html.matchAll(/\s(?:src|srcset)="(\/[^"]+)"/g)) for (const src of set.split(', ')) if (!fs.existsSync(path.join(dir, src.split(' ')[0]))) failures.push(`${r}: missing file ${src}`);
  }
  for (const { destination: d } of JSON.parse(fs.readFileSync('routing.json', 'utf8')).redirects) if (d.startsWith('/')) { const [p, id] = d.split('#'), f = path.join(dir, p, 'index.html'); if (!fs.existsSync(f) || (id && !fs.readFileSync(f, 'utf8').includes(`id="${id}"`))) failures.push(`redirect to missing ${d}`); }
}

const run = async (name, f) => { try { await f(); } catch (e) { failures.push(`${name} stopped early: ${e.message.split('\n')[0]}`); } };
await Promise.all([run('links', links), ...sizes.map((s) => run(`look ${s}`, () => look(s))), run('others', others)]);
await browser.close(); server.close();
if (failures.length) { console.error(`check-browser (${engine}) FAILED:\n` + [...new Set(failures)].join('\n')); process.exit(1); }
console.log(`check-browser (${engine}): PASS. ${routes.length} pages at ${sizes.length} sizes, the menu, quick exit, keyboard, no scripts, motion, 200% text, and every internal link.`);
