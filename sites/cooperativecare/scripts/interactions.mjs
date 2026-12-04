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
  check('header has Get help, Give a gift, and Volunteer', JSON.stringify(hdr.map((h) => h[0])) === '["Get help","Give a gift","Volunteer"]' && hdr.every((h) => h[2] !== 'none'), JSON.stringify(hdr));
  const nav = await p.$$eval('.hd__nav a', (as) => as.filter((a) => a.getBoundingClientRect().width > 0).map((a) => a.textContent.trim()));
  check('nav does not repeat the header buttons', !nav.includes('Get help') && !nav.includes('Give') && !nav.includes('Volunteer'), nav.join(', '));
  const hdrBox = await p.$eval('.hd__bar', (h) => Math.round(h.getBoundingClientRect().height));
  check('header stays one row with three buttons', hdrBox <= 90, `${hdrBox}px`);
  const hero = await p.$$eval('.hx .cta-group .btn', (as) => as.map((a) => [a.textContent.trim(), a.getAttribute('href')]));
  check('hero has Get help, Give a gift, and Volunteer', hero.length === 3 && hero[0][1] === '/get-help/' && hero[1][1] === '/give/' && hero[2][1] === '/volunteer/', JSON.stringify(hero));
  const hrs = await p.$eval('.hx__hours', (s) => s.getBoundingClientRect().bottom);
  check('hours are in the first screen', hrs < 900, `${Math.round(hrs)}px`);
  const tels = await p.$$eval('a[href^="tel:"]', (as) => [...new Set(as.map((a) => a.getAttribute('href')))]);
  check('phone links are tel:+17195437484', tels.length === 1 && tels[0] === 'tel:+17195437484', tels.join(' '));
  // Give chooser
  const btn = () => p.$eval('[data-give-btn]', (a) => [a.textContent.trim(), a.getAttribute('href')]);
  const sumText = async () => (await p.textContent('[data-sum]')).trim();
  const [label, href] = await btn();
  check('give button continues to Colorado Gives', label === 'Continue to Colorado Gives' && href === 'https://www.coloradogives.org/donate/Pueblo-Cooperative-Care-Center', label);
  check('give default is $50 monthly, Suggested tag on $50', (await sumText()).startsWith('You chose $50 monthly.') && (await p.textContent('.seg__tag')) === 'Suggested', await sumText());
  const day = await p.$eval('.give__day', (e) => [e.innerText, getComputedStyle(e).fontFamily]);
  check('Gives Day line at heading size in Besley', day[0].includes('Colorado Gives Day is Tuesday, December 8.') && day[1].includes('Besley'), day[0].replace(/\s+/g, ' '));
  await p.click('.seg--2 label:nth-child(2)');
  const matchHidden = await p.$eval('[data-match-monthly]', (e) => e.hidden);
  check('one time hides the monthly match line', matchHidden && (await sumText()).startsWith('You chose a one-time gift of $50.'), await sumText());
  await p.click('.seg--4 label:nth-child(3)');
  check('$100 updates the summary', (await sumText()).includes('$100'), await sumText());
  await p.click('.seg--4 label:nth-child(4)');
  const otherVisible = await p.isVisible('[data-other]');
  await p.fill('[data-other] input', '75');
  check('Other opens a field and updates', otherVisible && (await sumText()).includes('$75'), await sumText());
  await p.click('.seg--2 label:nth-child(1)');
  check('monthly sum is arithmetic', (await sumText()).includes('$75 a month is $900 over a year'), await sumText());
  check('home hero carries the Gives Day line', (await p.textContent('.hx__day')).includes('December 8'));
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
  // CTA hierarchy: at most one filled (primary) button per group, header and hero
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  // One filled button per group, except the audience pair (Get help navy + Give a gift aqua) in the header and hero.
  const groups = await p.evaluate(() => [...document.querySelectorAll('.hd__cta, .cta-group')].map((g) => [...g.querySelectorAll('.btn:not(.btn--outline):not(.menu-btn)')].map((b) => (b.classList.contains('btn--help') ? 'help' : b.classList.contains('btn--give') ? 'give' : 'act'))));
  check('one filled button per CTA group, except the help + give pair', groups.every((g) => g.length <= 1 || (g.length === 2 && g.includes('help') && g.includes('give'))), JSON.stringify(groups));
  const pairs = await p.evaluate(() => ['.hd__cta', '.hx .cta-group'].map((sel) => [...document.querySelectorAll(sel + ' .btn')].map((b) => { const cs = getComputedStyle(b); return [b.textContent.trim(), cs.backgroundColor, cs.color]; })));
  const same = JSON.stringify(pairs[0].map((x) => x.slice(1))) === JSON.stringify(pairs[1].map((x) => x.slice(1)));
  check('header and hero use the same emphasis: Get help navy fill, Give a gift aqua fill, Volunteer ink outline', same && pairs[0].length === 3 && pairs[0][0][0] === 'Get help' && pairs[0][0][1] === 'rgb(21, 84, 117)' && pairs[0][1][0] === 'Give a gift' && pairs[0][1][1] === 'rgb(79, 201, 193)' && pairs[0][2][0] === 'Volunteer' && pairs[0][2][1] === 'rgba(0, 0, 0, 0)' && pairs[0][2][2] === 'rgb(12, 51, 73)', JSON.stringify(pairs));
  for (const w of [1000, 1024]) {
    await p.setViewportSize({ width: w, height: 700 });
    const hb = await p.$eval('.hd__bar', (h) => Math.round(h.getBoundingClientRect().height));
    check(`header fits one row at ${w}`, hb <= 90, `${hb}px`);
  }
  await p.setViewportSize({ width: 1440, height: 900 });
  for (const [path, label] of [['/stories/', 'About'], ['/stories/madisons-mission/', 'About'], ['/get-help/', 'Get help'], ['/give/', 'Give a gift'], ['/give/goods/', 'Give a gift'], ['/volunteer/', 'Volunteer']]) {
    await p.goto(base + path, { waitUntil: 'networkidle' });
    const cur = await p.$$eval('.hd [aria-current="page"]', (as) => as.map((a) => a.textContent.trim()));
    check(`aria-current on ${path}`, cur.includes(label), cur.join(', '));
  }
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  // Sticky header
  await p.evaluate(() => scrollTo(0, 3000)); await p.waitForTimeout(200);
  const hdTop = await p.$eval('.hd', (h) => h.getBoundingClientRect().top);
  check('desktop header is sticky', Math.abs(hdTop) < 1, `top ${hdTop}`);
  // Whole-card click: the door photo goes where the button goes
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  { const el = await p.$('.door:nth-child(1) .door__media'); await el.scrollIntoViewIfNeeded(); const r = await el.boundingBox(); await Promise.all([p.waitForURL(/\/get-help\/$/, { timeout: 10000 }).catch(() => {}), p.mouse.click(r.x + r.width / 2, r.y + r.height / 2)]); }
  check('clicking a door photo opens its page', p.url().endsWith('/get-help/'), p.url());
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  { const el = await p.$('.scard h3'); await el.scrollIntoViewIfNeeded(); const r = await el.boundingBox(); await Promise.all([p.waitForURL(/\/stories\//, { timeout: 10000 }).catch(() => {}), p.mouse.click(r.x + 20, r.y + r.height / 2)]); }
  check('clicking a story card title opens the story', /\/stories\/[a-z0-9-]+\/$/.test(p.url()), p.url());
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  const svc = await p.$$eval('.services--teaser .service', (rs) => rs.map((r) => !!r.querySelector('a.btn') && !!r.querySelector('a.service__img')));
  check('every home service row has a button and a linked thumbnail', svc.length === 8 && svc.every(Boolean), `${svc.length} rows`);
  // every story row has a button
  await p.goto(base + '/stories/', { waitUntil: 'networkidle' });
  const st = await p.evaluate(() => ({ cards: [...document.querySelectorAll('.scard')].every((c) => c.querySelector('img') && c.querySelector('.btn')), nCards: document.querySelectorAll('.scard').length, rows: [...document.querySelectorAll('.slist__row')].every((r) => r.querySelector('.btn') && !r.querySelector('.tile')), nRows: document.querySelectorAll('.slist__row').length, cut: [...document.querySelectorAll('.scard p, .slist__row p')].filter((p) => !/[.!?”"…]$/.test(p.textContent.trim())).length }));
  check('stories: photo cards on top, text list below, no tiles, excerpts end cleanly', st.cards && st.rows && st.nCards === 6 && st.cut === 0, JSON.stringify(st));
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
  const bullets = await p.$eval('#menu ul', (u) => getComputedStyle(u).listStyleType);
  check('menu opens, no bullets, does not repeat the sticky Get help / Give a gift row', (await p.isVisible('#menu')) && bullets === 'none' && !items.includes('Get help') && !items.includes('Give a gift'), items.join(', '));
  const small = await p.$$eval('#menu a, .hx__where a', (as) => as.filter((a) => a.getBoundingClientRect().height < 44).map((a) => a.textContent.trim()));
  check('menu and sign links are at least 44px tall', small.length === 0, small.join(', '));
  await p.keyboard.press('Escape');
  check('Escape closes the menu', await p.isHidden('#menu'));
  await p.evaluate(() => scrollTo(0, 4000)); await p.waitForTimeout(200);
  const cta = await p.$eval('.hd__cta', (c) => c.getBoundingClientRect().top);
  const logo = await p.$eval('.hd__logo', (c) => c.getBoundingClientRect().bottom);
  check('phone: only the Get help / Give a gift row stays on screen', cta >= 0 && cta < 20 && logo <= 1, `cta top ${Math.round(cta)}, logo bottom ${Math.round(logo)}`);
  await p.evaluate(() => scrollTo(0, 0));
  const over = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  check('no horizontal scroll at 390', !over);
  const ph = await p.evaluate(() => ({ hours: document.querySelector('.hx__hours').getBoundingClientRect().bottom, day: document.querySelector('.hx__day').getBoundingClientRect().bottom, ctas: document.querySelector('.hx__ctas').getBoundingClientRect().bottom }));
  check('phone (390x844): hero CTAs, hours and Gives Day line on the first screen', ph.ctas < 844 && ph.hours < 844 && ph.day < 844, JSON.stringify(ph));
  await ctx.close();
}
// Hero CTAs on phones (v8): Get help and Give a gift side by side, Volunteer
// under them; every hero button at least 44px tall; the sticky header row
// stays at two buttons.
for (const w of [320, 390]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 844 }, isMobile: true, hasTouch: true });
  const p = await ctx.newPage();
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  const m = await p.evaluate(() => ({
    hero: [...document.querySelectorAll('.hx .cta-group .btn')].map((b) => { const r = b.getBoundingClientRect(); return [b.textContent.trim(), Math.round(r.height), Math.round(r.top)]; }),
    sticky: [...document.querySelectorAll('.hd__cta .btn')].filter((b) => b.getBoundingClientRect().width > 0).map((b) => b.textContent.trim()),
  }));
  const ok = m.hero.length === 3 && m.hero.every((x) => x[1] >= 44) && m.hero[0][2] === m.hero[1][2] && m.hero[2][2] > m.hero[0][2] && m.sticky.join('|') === 'Get help|Give a gift';
  check(`phone ${w}: hero buttons wrap cleanly with 44px+ targets; sticky row stays two`, ok, JSON.stringify(m));
  await ctx.close();
}
// Hero (v7), face-safe at every width: for each band photo, compute the part of
// the source that is visible (from the rendered size and object-position) and
// require every face to be inside it. Face spans are fractions of each source's
// height, from hair top to chin, measured on grids (docs/design-review-hero-b.md).
// Nothing in the hero may overlap a photo.
const FACES = { 'family-right': [0.065, 0.43], 'sack-volunteer-band': [0.15, 0.70], 'mother-baby': [0.10, 0.48] };
for (const w of [320, 375, 390, 430, 768, 900, 1024, 1100, 1280, 1366, 1440, 1920]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, isMobile: w < 700, hasTouch: w < 700, reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  const m = await p.evaluate((FACES) => {
    const R = (e) => e.getBoundingClientRect();
    const hit = (a, b) => !(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom);
    const tiles = [...document.querySelectorAll('.hx__tile img')].filter((i) => R(i).width > 0);
    const parts = [...document.querySelectorAll('.hx h1, .hx__lede, .hx__row, .hx__cell')];
    const res = tiles.map((img) => {
      const key = Object.keys(FACES).find((k) => img.currentSrc.includes(k));
      const r = R(img); const scale = Math.max(r.width / img.naturalWidth, r.height / img.naturalHeight);
      const visH = r.height / (img.naturalHeight * scale); const visW = r.width / (img.naturalWidth * scale);
      const [, py] = getComputedStyle(img).objectPosition.split(' ').map((v) => parseFloat(v) / (v.endsWith('%') ? 100 : 1e9));
      const top = (py || 0) * (1 - visH); const [f0, f1] = FACES[key];
      return { key, ok: visW > 0.999 && top <= f0 + 1e-6 && top + visH >= f1 - 1e-6, win: [+top.toFixed(3), +(top + visH).toFixed(3)], covered: parts.some((e) => hit(R(e), r)) };
    });
    return res;
  }, FACES);
  check(`hero at ${w}: every face in the band whole, nothing over a photo`, m.length > 0 && m.every((t) => t.ok && !t.covered), m.map((t) => `${t.key} ${t.win.join('-')}${t.covered ? ' COVERED' : ''}`).join('; '));
  await ctx.close();
}
// Video section on the page grid (v5): at 1000px and up the video and the text
// share the container (video starts at the container's left edge, text ends at
// its right edge); below that the video is the container's full width.
for (const w of [390, 768, 1024, 1280, 1440]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, isMobile: w < 700, hasTouch: w < 700 });
  const p = await ctx.newPage();
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  const m = await p.evaluate(() => {
    const sec = document.getElementById('now-title').closest('section'); const wrap = sec.querySelector('.wrap'); const cs = getComputedStyle(wrap);
    const c = wrap.getBoundingClientRect(); const left = c.left + parseFloat(cs.paddingLeft), right = c.right - parseFloat(cs.paddingRight);
    const v = sec.querySelector('.video').getBoundingClientRect(); const t = sec.querySelector('.vfeature__text').getBoundingClientRect();
    const services = document.getElementById('services-title').getBoundingClientRect();
    return { vl: v.left - left, vr: right - v.right, tr: right - t.right, align: Math.abs(v.left - services.left), wide: innerWidth >= 1000 };
  });
  const ok = m.align < 1 && Math.abs(m.vl) < 1 && (m.wide ? Math.abs(m.tr) < 2 : Math.abs(m.vr) < 1);
  check(`video section on the grid at ${w}`, ok, JSON.stringify(m));
  await ctx.close();
}
// Play plate: labelled, large, clear of the client's head (x 10-36%, y 0-56% of the poster)
for (const [w, path] of [[1440, '/'], [1280, '/'], [1024, '/'], [768, '/'], [430, '/'], [390, '/'], [375, '/'], [320, '/'], [1440, '/get-help/'], [1024, '/get-help/'], [390, '/get-help/'], [1440, '/give/'], [1024, '/give/'], [390, '/give/']]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, isMobile: w < 500, hasTouch: w < 500 });
  const p = await ctx.newPage();
  await p.goto(base + path, { waitUntil: 'networkidle' });
  const m = await p.$eval('.video', (v) => { const im = v.querySelector('img').getBoundingClientRect(); const r = im; const pl = v.querySelector('.video__plate').getBoundingClientRect(); return { text: v.querySelector('.video__text b').textContent, left: (pl.left - r.left) / r.width, top: (pl.top - r.top) / r.height, h: pl.height, w: pl.width }; });
  check(`play plate on ${path} at ${w}`, m.text.startsWith('Play the video') && (m.left > 0.36 || m.top > 0.56) && m.h >= 48, `${Math.round(m.w)}x${Math.round(m.h)}px at ${Math.round(m.left * 100)}% across, ${Math.round(m.top * 100)}% down`);
  await ctx.close();
}
// First screen (v7): the hero's CTAs, hours and Colorado Gives Day line are on
// the first screen at 1440x900 and 1024x700.
for (const [w, h] of [[1440, 900], [1024, 700]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  const m = await p.evaluate(() => Object.fromEntries(['.hx__h1', '.hx__ctas', '.hx__hours', '.hx__day'].map((s) => [s, Math.round(document.querySelector(s).getBoundingClientRect().bottom)])));
  check(`first screen ${w}x${h}: headline, CTAs, hours and Gives Day line visible`, Object.values(m).every((v) => v <= h), JSON.stringify(m));
  await ctx.close();
}
// Retired hero-option previews answer one 301 to /.
for (const path of ['/hero-a/', '/hero-b/', '/hero-c/', '/hero-a']) {
  const r = await fetch(base + path, { redirect: 'manual' });
  const loc = r.headers.get('location') || '';
  const ok = r.status === 301 && new URL(loc, base).pathname === '/';
  const next = ok ? (await fetch(new URL(loc, base), { redirect: 'manual' })).status : 0;
  check(`${path} answers one 301 to /`, ok && next === 200, `${r.status} -> ${loc} -> ${next}`);
}
await b.close();
writeFileSync('docs/interactions.json', JSON.stringify({ base, date: new Date().toISOString(), results }, null, 2));
const bad = results.filter((r) => !r.ok).length;
console.log(`${results.length - bad}/${results.length} passed`);
process.exit(bad ? 1 : 0);
