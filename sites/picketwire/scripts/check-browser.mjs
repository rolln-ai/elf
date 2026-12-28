#!/usr/bin/env node
// Browser checks on the built site: node scripts/check-browser.mjs [chromium|webkit]
// Every kind of page at eight sizes: no sideways scroll, no cut-off text, one h1, the first action on the first screen,
// at most four text sizes and one typeface, axe-core with 0 violations, and no script or security-policy errors.
// Then what visitors do: walk the line, pick jobs, climb the stairs, use only the keyboard, and turn off scripts or motion.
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
const news = new Map(fs.readdirSync('src/content/news').map((f) => [`/${f.slice(0, -3)}/`, fs.statSync(`src/content/news/${f}`).size]));
const byLength = [...news.keys()].sort((a, b) => news.get(a) - news.get(b));
const shows = all.filter((r) => /^\/shows\/./.test(r));
const cast = ['/shows/footloose/', '/shows/a-christmas-story/', '/shows/les-miserables/', '/shows/the-wisdom-of-eve/', '/shows/lost-in-the-bermuda-triangle/', '/shows/the-sneaky-citizens-of-saddlesore-city/'];
const routes = [...all.filter((r) => !news.has(r) && !shows.includes(r)), ...cast, '/shows/coming-home/', '/shows/murder-mystery-at-the-murder-mystery/', '/shows/come-from-away/', byLength[0], byLength[70], ...byLength.slice(-3), '/404.html'];
const sizes = [[1920, 1080], [1440, 900], [1280, 720], [1024, 768], [820, 1180], [600, 900], [390, 844], [320, 640]];

const failures = [], browser = await pw[engine].launch();
const watch = (page) => {
  page.on('pageerror', (e) => failures.push(`${page.url()}: script error ${e.message}`));
  page.on('console', (m) => m.type() === 'error' && !/404 \(Not Found\)/.test(m.text()) && failures.push(`${page.url()}: ${m.text()}`));
};
const want = (ok, what) => { if (!ok) failures.push(what); };

async function look([w, h]) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
  watch(page);
  for (const r of routes) {
    await page.goto(base + r, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const s = await page.evaluate(() => {
      const seen = [...document.querySelectorAll('h1,h2,h3,p,a,li,dt,dd,b,span,label,summary,button')].filter((e) => !e.closest('.skip,.sr') && e.getClientRects().length);
      const texty = seen.filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim()));
      return {
        over: document.documentElement.scrollWidth - innerWidth,
        cut: seen.filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.right > innerWidth + 1 || b.left < -1 || e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline' && getComputedStyle(e).overflow !== 'visible'); }).map((e) => `${e.tagName} "${e.textContent.trim().slice(0, 30)}"`),
        fonts: [...new Set(texty.map((e) => getComputedStyle(e).fontSize))],
        faces: [...new Set(texty.map((e) => getComputedStyle(e).fontFamily))],
        small: texty.filter((e) => parseFloat(getComputedStyle(e).fontSize) < 17).length,
        act: Math.min(...[...document.querySelectorAll('main .btn')].slice(0, 1).map((e) => e.getBoundingClientRect().bottom)),
        targets: [...document.querySelectorAll('a.btn,a.link,button,.menu a,.foot li a,summary,.pick label')].filter((e) => e.getClientRects().length && e.getBoundingClientRect().height < 43.5).map((e) => e.textContent.trim().slice(0, 30)),
        h1: document.querySelectorAll('h1').length,
      };
    });
    const at = `${r} @ ${w}x${h}`;
    want(s.over <= 0, `${at}: scrolls sideways by ${s.over}px`);
    want(!s.cut.length, `${at}: cut off: ${s.cut.slice(0, 3)}`);
    want(s.h1 === 1, `${at}: ${s.h1} h1 elements`);
    want(s.fonts.length <= 4 && s.faces.length === 1 && !s.small, `${at}: sizes ${s.fonts}, typefaces ${s.faces.length}, ${s.small} under 17px`);
    want(!s.targets.length, `${at}: small targets: ${s.targets.slice(0, 3)}`);
    if (r !== '/' && r !== '/get-involved/' && h > 700) want(!Number.isFinite(s.act) || s.act <= h - (w <= 760 ? 68 : 0), `${at}: first button ends at ${Math.round(s.act)}`);
    if ([1440, 820, 390].includes(w)) {
      // Fixed and lazy parts settle after a scroll.
      await page.evaluate(axe);
      for (const v of await page.evaluate(async () => (await window.axe.run()).violations.map((x) => [x.id, x.nodes.slice(0, 2).map((n) => n.target.join(' '))]))) failures.push(`${at}: axe ${v[0]}: ${v[1]}`);
    }
  }
  await page.close();
}

async function visit() {
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    watch(page);
    const go = (p) => page.goto(base + p, { waitUntil: 'load' }), at = () => new URL(page.url()).pathname;
    // The line: every group opens its page.
    await go('/');
    const line = await page.$$eval('.line a', (a) => a.map((x) => x.getAttribute('href')));
    want(line.length === 5, `line: ${line.length} groups`);
    for (const href of line) {
      await go('/');
      await page.locator(`.line a[href="${href}"]`).scrollIntoViewIfNeeded();
      await page.click(`.line a[href="${href}"] .cast`);
      await page.waitForURL(`**${href}`);
      want(await page.locator('h1').isVisible(), `${href}: no heading after the walk`);
    }
    // "Another past show" goes somewhere new each time.
    await go('/shows/footloose/');
    const walked = new Set([at()]);
    for (let i = 0; i < 5; i++) { const u = page.url(); await page.click('.pager a'); await page.waitForURL((x) => x.href !== u); walked.add(at()); }
    want(walked.size === 6, `another past show: ${walked.size} of 6 pages`);
    // The menu stays in reach at the bottom of the page.
    await go('/');
    await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
    for (const [name, href] of [['See a show', '/shows/'], ['Get involved', '/get-involved/'], ['Become a Patron', '/patron/'], ['Visit', '/visit/']]) {
      await page.click(`.menu a:has-text("${name}")`); await page.waitForURL(`**${href}`);
      want(await page.getAttribute(`.menu a[href="${href}"]`, 'aria-current') === 'page', `${href}: not marked in the menu`);
      await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
    }
    // The curtain opens by itself, never blocks a click, and stays open when you come back.
    const curtain = () => page.evaluate(() => { const c = getComputedStyle(document.querySelector('.curtain')); return c.display !== 'none' && c.visibility !== 'hidden'; });
    await page.goto('about:blank'); await page.goto(base + '/', { waitUntil: 'commit' }); await page.waitForSelector('.curtain', { state: 'attached' });
    want(await curtain(), `curtain @ ${w}: not there on arrival`);
    want(await page.evaluate(() => !document.elementFromPoint(innerWidth / 4, innerHeight / 2)?.closest('.curtain')), `curtain @ ${w}: blocks clicks`);
    await page.waitForTimeout(2600);
    want(!await curtain(), `curtain @ ${w}: still closed after 2.6 seconds`);
    want(await page.evaluate(() => [...document.querySelectorAll('.line .cast > *')].every((e) => Math.abs(e.getBoundingClientRect().bottom - e.parentElement.getBoundingClientRect().bottom) < 2)), `curtain @ ${w}: someone didn't step up`);
    // Point at each group and move away: a spotlight comes up, and nobody ever drops out of sight.
    for (const g of ['bermuda', 'christmas', 'lesmis', 'you', 'eve']) {
      await page.hover(`.g-${g} .label`); await page.waitForTimeout(450);
      want(await page.evaluate((g) => !matchMedia('(hover: hover)').matches || Number(getComputedStyle(document.querySelector(`.g-${g}`), '::before').scale) > .9, g), `line @ ${w}: no spotlight on ${g}`);
      await page.mouse.move(2, 2);
      const least = await page.evaluate(() => new Promise((done) => {
        let least = 1; const from = performance.now();
        const look = () => { for (const e of document.querySelectorAll('.line .cast > *')) { const c = e.parentElement.getBoundingClientRect(), b = e.getBoundingClientRect(); least = Math.min(least, (c.bottom - b.top) / b.height); } performance.now() - from < 900 ? requestAnimationFrame(look) : done(least); };
        look();
      }));
      want(least > .9, `line @ ${w}: someone drops out of sight after pointing at ${g}`);
    }
    await page.click('.menu a[href="/visit/"]'); await page.waitForURL('**/visit/'); await page.click('.brand'); await page.waitForURL(base + '/');
    want(!await curtain(), `curtain @ ${w}: closes again on the way back`);
    // The spot is on the page you're on, and moves to the link you point at.
    await go('/visit/');
    want(await page.evaluate(() => [...document.querySelectorAll('.menu a')].filter((a) => getComputedStyle(a, '::before').scale !== '0').map((a) => a.textContent).join() === 'Visit'), `menu @ ${w}: the spot isn't on Visit alone`);
    // Jobs go up on the sign and into the email.
    for (const p of ['/', '/get-involved/']) {
      await go(p);
      await page.click('.pick label:has-text("Painters")'); await page.click('.pick label:has-text("Dancers")'); await page.click('.pick label:has-text("Tailors")');
      want(await page.locator('.pick label:has-text("Tailors") input').evaluate((e) => getComputedStyle(e).backgroundImage !== 'none'), `${p} @ ${w}: the job just picked shows no tick`);
      if (w < 761) { await page.waitForTimeout(80); const s = await page.evaluate(() => { const b = document.querySelector('[data-bar]'), m = document.querySelector('[data-mail]').getBoundingClientRect(); return { bar: getComputedStyle(b).visibility === 'visible' && b.textContent, sign: m.top < innerHeight - 128 }; }); want(s.sign ? !s.bar : s.bar === 'Email Picketwire about 3 jobs', `${p}: email bar on a phone says ${JSON.stringify(s)}`); }
      const sign = await page.textContent('[data-sign]'), mail = decodeURIComponent(await page.getAttribute('[data-mail]', 'href'));
      want(sign === 'Put me with the dancers, the tailors, and the painters.', `sign says "${sign}"`);
      want(/^mailto:info@picketwireplayers\.org\?/.test(mail) && mail.includes('join the dancers, the tailors, and the painters at Picketwire'), `email says "${mail}"`);
      for (const box of await page.$$('.pick input')) if (!await box.isChecked()) await box.check();
      const fit = await page.evaluate(() => { const s = document.querySelector('.sign'), t = document.querySelector('[data-sign]').getBoundingClientRect(), b = s.getBoundingClientRect(); return t.left >= b.left && t.right <= b.right && t.bottom <= b.bottom && document.documentElement.scrollWidth <= innerWidth; });
      // The hammers stay off the words.
      const hit = await page.evaluate(() => { const g = document.createRange(); g.selectNodeContents(document.querySelector('[data-sign]')); const words = [...g.getClientRects()], [l, r] = ['.hang .l', '.hang .r'].map((q) => document.querySelector(q).getBoundingClientRect()); return Math.max(0, ...words.flatMap((q) => [q.top < l.bottom && q.bottom > l.top ? l.right - q.left : 0, q.top < r.bottom && q.bottom > r.top ? q.right - r.left : 0])); });
      want(hit < (w < 761 ? 14 : 26), `${p} @ ${w}: a hammer is ${Math.round(hit)}px into the words`);
      want(fit, `${p}: all 21 jobs don't fit on the sign at ${w}`);
      await page.click('[data-clear]');
      want(await page.textContent('[data-sign]') === 'Put me to work.' && await page.locator('[data-clear]').isHidden(), 'Start over did not');
    }
    // She takes the step you pick, and the words follow.
    for (const p of ['/', '/patron/']) {
      await go(p);
      for (const [i, name] of ['Bronze', 'Silver', 'Gold', 'Diamond', 'Platinum'].entries()) {
        await page.click(`.step:has-text("${name}")`);
        await page.waitForTimeout(560);
        const s = await page.evaluate((n) => { const st = document.querySelectorAll('.step')[n].getBoundingClientRect(), c = document.querySelector('.climber').getBoundingClientRect(), top = document.querySelector('.stairs').closest('section').getBoundingClientRect().top; return { x: Math.abs(st.left + st.width / 2 - c.left - c.width / 2), y: Math.abs(st.top - c.bottom), clear: -Math.max(0, ...[...document.querySelectorAll('.give .acts > *, .give .stack h1, .give .stack h2, .give .stack p')].flatMap((e) => { const g = document.createRange(); g.selectNodeContents(e); return [...g.getClientRects()]; }).filter((q) => q.right > c.left && q.left < c.right).map((q) => q.bottom - c.top)), says: document.querySelector('[data-level]').textContent, top }; }, i);
        want(s.x < (w < 761 ? 16 : 3) && s.y < 3, `${p} @ ${w}: she misses the ${name} step by ${Math.round(s.x)}, ${Math.round(s.y)}`);
        want(s.clear > -2, `${p} @ ${w}: on ${name} she covers the words by ${Math.round(-s.clear)}px`);
        const whole = await page.evaluate(() => { const c = document.querySelector('.climber img').getBoundingClientRect(); return c.left >= -8 && c.right <= innerWidth + 8; });
        want(whole, `${p} @ ${w}: on ${name} her arm leaves the screen`);
        want(s.says.startsWith(name), `${name}: says "${s.says}"`);
      }
    }
    // Details open.
    await go('/committees/');
    await page.click('summary >> nth=0');
    want(await page.locator('details p').first().isVisible(), 'committee did not open');
    await page.close();
  }
  // Keyboard only.
  const tab = engine === 'webkit' ? 'Alt+Tab' : 'Tab'; // Safari's default skips links
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(base + '/', { waitUntil: 'load' });
  await page.keyboard.press(tab);
  want(await page.evaluate(() => document.activeElement.classList.contains('skip') && document.activeElement.getBoundingClientRect().top >= 0), 'keyboard: the skip link is not first, or not shown');
  await page.keyboard.press('Enter');
  want(await page.evaluate(() => document.activeElement.id === 'main'), 'keyboard: skip link did not go to the page');
  await page.keyboard.press(tab);
  want(await page.evaluate(() => document.activeElement.matches('.line a') && getComputedStyle(document.activeElement).outlineStyle !== 'none'), 'keyboard: the first cast is not next, or has no ring');
  await page.focus('.pick input'); await page.keyboard.press('Space');
  want((await page.textContent('[data-sign]')).includes('directors'), 'keyboard: Space did not pick a job');
  await page.focus('.step input:checked'); await page.keyboard.press('ArrowRight');
  want((await page.textContent('[data-level]')).startsWith('Silver'), 'keyboard: arrows did not climb');
  await page.close();
  // Scripts off: every link and word is still there.
  const plain = await (await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } })).newPage();
  for (const p of ['/', '/get-involved/', '/patron/', '/shows/']) {
    await plain.goto(base + p);
    want(await plain.locator('h1').isVisible() && await plain.locator('main a.btn').first().isVisible(), `${p}: broken without scripts`);
  }
  want((await plain.goto(base + '/get-involved/')) && (await plain.getAttribute('[data-mail]', 'href')).startsWith('mailto:info@'), 'no scripts: email button is dead');
  // Less motion: no curtain, and nothing moves.
  const still = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  await still.goto(base + '/', { waitUntil: 'load' });
  want(await still.evaluate(() => getComputedStyle(document.querySelector('.curtain')).display === 'none' && !document.getAnimations().length), 'reduced motion: something still moves');
  await still.close();
  // Text at twice the size.
  const big = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  for (const p of ['/', '/shows/', '/patron/', '/visit/']) {
    await big.goto(base + p, { waitUntil: 'load' });
    await big.addStyleTag({ content: 'html{font-size:200%}' });
    want(await big.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${p}: scrolls sideways with text at 200%`);
  }
}

function links() {
  for (const r of [...all, '/404.html']) {
    const html = fs.readFileSync(path.join(dir, r.endsWith('/') ? `${r}index.html` : r), 'utf8');
    for (const [, href] of html.matchAll(/<(?:a|link)\b[^>]*?\shref="([/#][^"]*)"/g)) {
      const u = new URL(href.replace(/&amp;/g, '&'), base + r), file = path.join(dir, decodeURIComponent(u.pathname), u.pathname.endsWith('/') ? 'index.html' : '');
      if (!fs.existsSync(file)) failures.push(`${r}: link to missing page ${href}`);
      else if (u.hash && !fs.readFileSync(file, 'utf8').includes(`id="${decodeURIComponent(u.hash.slice(1))}"`)) failures.push(`${r}: link to missing section ${href}`);
    }
    for (const [, set] of html.matchAll(/\s(?:src|srcset)="(\/[^"]+)"/g)) for (const src of set.split(', ')) if (!fs.existsSync(path.join(dir, src.split(' ')[0]))) failures.push(`${r}: missing file ${src}`);
  }
}

try { links(); await Promise.all([...sizes.map(look), visit()]); } catch (e) { failures.push(`stopped early: ${e.message}`); } finally { await browser.close(); server.close(); }
if (failures.length) { console.error(`check-browser (${engine}) FAILED:\n` + [...new Set(failures)].join('\n')); process.exit(1); }
console.log(`check-browser (${engine}): PASS. ${routes.length} pages at ${sizes.length} sizes, every visitor action, and every internal link on ${all.length} pages.`);
