#!/usr/bin/env node
// Browser checks on the built site: node scripts/check-browser.mjs [chromium|webkit]
// Every kind of page at eight sizes: no sideways scroll, no cut-off text, one h1, the first action on the first screen,
// at most five text sizes and one typeface, big enough targets, axe-core with 0 violations, and no script or security-policy errors.
// Then what visitors do: the menu, an animal and its neighbors, today's hours at different times, questions, the keyboard,
// no scripts, less motion, and text at twice the size. Last, every internal link and picture on every page.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const engine = process.argv[2] || 'chromium';
const pw = createRequire(path.resolve('../../package.json'))('playwright');
const axe = fs.readFileSync('node_modules/axe-core/axe.min.js', 'utf8');
const dir = path.resolve('.vercel/output/static');
const headers = Object.fromEntries(JSON.parse(fs.readFileSync('routing.json', 'utf8')).headers[0].headers.filter((h) => !/Strict|Opener/.test(h.key)).map((h) => [h.key, h.value]));
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };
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
// One post and seven animals stand in for the rest: the longest name, the longest and shortest words, and one of each stand.
const animal = /^\/about\/animals\/./, sample = ['alpaca', 'giraffe', 'lynx', 'dragon-boat', 'gorilla', 'swans', 'pig'].map((a) => `/about/animals/${a}/`);
const posts = fs.readdirSync('src/content/news').map((f) => `/${f.slice(0, -3)}/`), postSample = ['/the-three-toed-sloth-her-two-butterflies/', '/a-cozy-season-party/', '/we-got-the-gold-a-certified-green-business/', '/the-beehive/'];
const routes = [...all.filter((r) => !animal.test(r) && !posts.includes(r)), ...sample, ...postSample, '/404.html'];
const sizes = [[1920, 1080], [1440, 900], [1280, 720], [1024, 768], [820, 1180], [600, 900], [390, 844], [320, 640]];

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
      const seen = [...document.querySelectorAll('h1,h2,h3,p,a,li,dt,dd,b,span,td,th,caption,time,summary,button')].filter((e) => !e.closest('.skip') && e.getClientRects().length);
      const texty = seen.filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim()));
      return {
        over: document.documentElement.scrollWidth - innerWidth,
        cut: texty.filter((e) => { const g = document.createRange(); g.selectNodeContents(e); return [...g.getClientRects()].some((b) => b.width && (b.right > innerWidth + 1 || b.left < -1)); }).map((e) => `${e.tagName} "${e.textContent.trim().slice(0, 30)}"`),
        fonts: [...new Set(texty.map((e) => getComputedStyle(e).fontSize))],
        faces: [...new Set(texty.map((e) => getComputedStyle(e).fontFamily))],
        small: texty.filter((e) => parseFloat(getComputedStyle(e).fontSize) < 17).length,
        act: Math.min(...[...document.querySelectorAll('.cover .button, .cover .action')].slice(0, 1).map((e) => e.getBoundingClientRect().bottom)),
        targets: [...document.querySelectorAll('.button,.action,header a,footer li a,summary,.links a,.animals a')].filter((e) => e.getClientRects().length && e.getBoundingClientRect().height < 38).map((e) => `${e.textContent.trim().slice(0, 30)} ${Math.round(e.getBoundingClientRect().height)}`),
        h1: document.querySelectorAll('h1').length,
        // The headline can't sit on top of the animal's words or button.
        hit: (() => { const g = (q) => document.querySelector(q)?.getBoundingClientRect(), a = g('.cover:not(.home) .lede'), b = g('.stand, .cover .top'); return a && b && a.right > b.left + 1 && a.left < b.right - 1 && a.bottom > b.top + 1 && a.top < b.bottom - 1; })(),
      };
    });
    const at = `${r} @ ${w}x${h}`;
    want(s.over <= 0, `${at}: scrolls sideways by ${s.over}px`);
    want(!s.cut.length, `${at}: cut off: ${s.cut.slice(0, 3)}`);
    want(s.h1 === 1, `${at}: ${s.h1} h1 elements`);
    want(s.fonts.length <= 5 && s.faces.length === 1 && !s.small, `${at}: sizes ${s.fonts}, typefaces ${s.faces.length}, ${s.small} under 17px`);
    want(!s.targets.length, `${at}: small targets: ${s.targets.slice(0, 3)}`);
    want(!s.hit, `${at}: the words and the picture overlap`);
    if (h > 700 && !posts.includes(r)) want(!Number.isFinite(s.act) || s.act <= h, `${at}: first action ends at ${Math.round(s.act)}`);
    if ([1440, 820, 390].includes(w)) {
      await page.evaluate(axe);
      for (const v of await page.evaluate(async () => (await window.axe.run()).violations.map((x) => [x.id, x.nodes.slice(0, 2).map((n) => n.target.join(' '))]))) failures.push(`${at}: axe ${v[0]}: ${v[1]}`);
    }
  }
  await page.close();
}

// What the hours say at a given moment in Colorado.
async function hours() {
  const page = await browser.newPage();
  for (const [when, says, special, row] of [
    ['2026-12-29T18:30:00Z', 'Open today 11am to 5pm', true, ''], // a Tuesday, open for winter break
    ['2026-12-30T00:30:00Z', 'Closed now Opens tomorrow at 11am', true, ''],
    ['2027-01-02T17:00:00Z', 'Open today 10am to 5pm', true, ''],
    ['2027-01-04T15:00:00Z', 'Open today 11am to 5pm', false, 'Monday'],
    ['2027-01-05T19:00:00Z', 'Closed today Opens Thursday at 11am', false, 'Tuesday'],
    ['2027-07-05T05:30:00Z', 'Closed now Opens tomorrow at 11am', false, 'Sunday'], // 11:30pm Sunday, summer time
  ]) {
    await page.clock.setFixedTime(new Date(when));
    for (const p of ['/', '/visit-the-carousel/']) {
      await page.goto(base + p, { waitUntil: 'load' });
      const s = await page.evaluate(() => ({ all: [...document.querySelectorAll('[data-today]')].map((e) => e.textContent.replace(/\s+/g, ' ').trim()), special: !document.querySelector('[data-special]').hidden, row: document.querySelector('.week .now')?.dataset.day || '' }));
      want(s.all.length > 1 && s.all.every((t) => t === says), `${p} at ${when}: hours say ${JSON.stringify(s.all)}, not "${says}"`);
      want(s.special === special && s.row === row, `${p} at ${when}: winter line ${s.special}, marked day "${s.row}"`);
    }
  }
  await page.close();
}

async function visit([w, h]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  watch(page);
  const go = (p) => page.goto(base + p, { waitUntil: 'load' }), at = () => new URL(page.url()).pathname;
  // The menu stays in reach at the bottom of the page.
  await go('/');
  for (const [name, href] of [['Story', '/about/the-story-of-the-carousel/'], ['Visit', '/visit-the-carousel/'], ['Animals', '/about/animals/'], ['Volunteer', '/volunteer/'], ['Donate', '/getinvolved/']]) {
    await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
    await page.click(`header a:text-is("${name}")`); await page.waitForURL(`**${href}`);
    want(await page.getAttribute(`header a[href="${href}"]`, 'aria-current') === 'page', `${href}: not marked in the menu`);
  }
  // The wood peels off the headline, and leaves the words.
  await go('/');
  await page.waitForTimeout(1700);
  want(await page.evaluate(() => document.getAnimations().every((a) => a.playState === 'finished')), `home @ ${w}: still moving after 1.7 seconds`);
  // Every animal on the home page opens its own page.
  const animals = await page.$$eval('.animals a', (a) => a.map((x) => x.getAttribute('href')));
  want(animals.length === 12, `home: ${animals.length} animals`);
  await page.click(`.animals a[href="${animals[4]}"]`); await page.waitForURL(`**${animals[4]}`);
  // Walk from neighbor to neighbor.
  const met = new Set([at()]);
  for (let i = 0; i < 4; i++) { const u = page.url(); await page.locator('.next .animals a').last().click(); await page.waitForURL((x) => x.href !== u); met.add(at()); }
  want(met.size === 5, `neighbors: ${met.size} of 5 pages`);
  // The animal rides its pole twice, then rests, and never leaves the screen or covers the words.
  await go('/about/animals/zebra/');
  const spread = await page.evaluate(() => new Promise((done) => { const i = document.querySelector('.stand img'), ys = [], hits = [], t = performance.now(); (function f() { const b = i.getBoundingClientRect(), a = document.querySelector('.acts').getBoundingClientRect(); ys.push(b.top); if (a.right > b.left && a.bottom > b.top + 8 && a.top < b.bottom && a.left < b.right) hits.push(1); performance.now() - t < 3000 ? requestAnimationFrame(f) : done([Math.max(...ys) - Math.min(...ys), hits.length]); })(); }));
  want(spread[0] > 20 && !spread[1], `zebra @ ${w}: moves ${Math.round(spread[0])}px, covers the button in ${spread[1]} frames`);
  // Questions open and close.
  await go('/join/');
  await page.click('summary >> nth=1');
  want(await page.locator('details p').nth(1).isVisible(), `join @ ${w}: question did not open`);
  // Links down the page land below the menu.
  await go('/events/'); await page.click('.when a[href="#spookiness"]'); await page.waitForTimeout(300);
  want(await page.evaluate(() => { const y = document.querySelector('#spookiness h2').getBoundingClientRect().top; return y > document.querySelector('header').getBoundingClientRect().bottom && y < innerHeight; }), `events @ ${w}: the section is hidden after the jump`);
  await page.close();
}

async function others() {
  // Keyboard only.
  const tab = engine === 'webkit' ? 'Alt+Tab' : 'Tab'; // Safari's default skips links
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(base + '/', { waitUntil: 'load' });
  await page.keyboard.press(tab);
  want(await page.evaluate(() => document.activeElement.classList.contains('skip') && document.activeElement.getBoundingClientRect().top >= 0), 'keyboard: the skip link is not first, or not shown');
  await page.keyboard.press('Enter');
  want(await page.evaluate(() => document.activeElement.id === 'main'), 'keyboard: skip link did not go to the page');
  await page.keyboard.press(tab);
  want(await page.evaluate(() => document.activeElement.matches('.intro a') && getComputedStyle(document.activeElement).outlineStyle !== 'none'), 'keyboard: the story link is not next, or has no ring');
  await page.goto(base + '/join/', { waitUntil: 'load' });
  await page.focus('summary'); await page.keyboard.press('Enter');
  want(await page.locator('details p').first().isVisible(), 'keyboard: Enter did not open a question');
  await page.close();
  // Scripts off: every link and word is still there, and so are the week's hours.
  const plain = await (await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } })).newPage();
  for (const p of ['/', '/visit-the-carousel/', '/about/animals/pig/', '/getinvolved/']) {
    await plain.goto(base + p);
    want(await plain.locator('h1').isVisible() && await plain.locator('main .button').first().isVisible(), `${p}: broken without scripts`);
  }
  await plain.goto(base + '/visit-the-carousel/');
  want(await plain.locator('text=Winter break hours').isVisible() && await plain.locator('.week tr').count() === 7, 'no scripts: hours are missing');
  // Less motion: nothing moves.
  const still = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  for (const p of ['/', '/about/animals/zebra/']) { await still.goto(base + p, { waitUntil: 'load' }); want(await still.evaluate(() => !document.getAnimations().length), `reduced motion: ${p} still moves`); }
  await still.close();
  const quiet = await browser.newPage();
  await quiet.goto(base + '/memorial-services/', { waitUntil: 'load' }); await quiet.waitForTimeout(1600);
  want(await quiet.evaluate(() => !document.querySelector('.pole') && document.getAnimations().every((a) => a.playState === 'finished')), 'memorial page: the bird should be still');
  await quiet.close();
  // Text at twice the size.
  for (const width of [1280, 390]) {
    const big = await browser.newPage({ viewport: { width, height: 800 } });
    for (const p of ['/', '/visit-the-carousel/', '/join/', '/getinvolved/', '/about/animals/alpaca/']) {
      await big.goto(base + p, { waitUntil: 'load' });
      await big.addStyleTag({ content: 'html{font-size:200%}' });
      want(await big.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${p} @ ${width}: scrolls sideways with text at 200%`);
      want(await big.evaluate(() => { const box = (e) => e.getBoundingClientRect(), names = [...document.querySelectorAll('h1.paint, h1 .paint')].map(box); return document.querySelector('.skip').getBoundingClientRect().bottom <= 0 && ![...document.querySelectorAll('.cover p')].map(box).some((b) => names.some((a) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1)); }), `${p} @ ${width}: words over the headline with text at 200%`);
    }
    await big.close();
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
  for (const { destination: d } of JSON.parse(fs.readFileSync('routing.json', 'utf8')).redirects) if (d.startsWith('/')) { const [p, id] = d.split('#'), f = path.join(dir, p, 'index.html'); if (!fs.existsSync(f) || (id && !fs.readFileSync(f, 'utf8').includes(`id="${id}"`))) failures.push(`redirect to missing ${d}`); }
}

const run = async (name, f) => { try { await f(); } catch (e) { failures.push(`${name} stopped early: ${e.message}`); } };
await Promise.all([run('links', links), ...sizes.map((s) => run(`look ${s}`, () => look(s))), run('hours', hours), run('visit 1440', () => visit([1440, 900])), run('visit 390', () => visit([390, 844])), run('others', others)]);
await browser.close(); server.close();
if (failures.length) { console.error(`check-browser (${engine}) FAILED:\n` + [...new Set(failures)].join('\n')); process.exit(1); }
console.log(`check-browser (${engine}): PASS. ${routes.length} pages at ${sizes.length} sizes, every visitor action, and every internal link on ${all.length} pages.`);
