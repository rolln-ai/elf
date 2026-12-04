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
  const hero = await p.$$eval('.hero .cta-group .btn', (as) => as.map((a) => [a.textContent.trim(), a.getAttribute('href')]));
  check('hero has Get help and Give a gift', hero.length === 2 && hero[0][1] === '/get-help/' && hero[1][1] === '/give/', JSON.stringify(hero));
  const sign = await p.$eval('.sign', (s) => { const r = s.getBoundingClientRect(); return { top: r.top, bottom: r.bottom, opacity: getComputedStyle(s).opacity, text: s.innerText }; });
  check('sign is in the first screen', sign.bottom < 900 && sign.top > 0 && +sign.opacity === 1, `${Math.round(sign.top)}-${Math.round(sign.bottom)}px`);
  const tels = await p.$$eval('a[href^="tel:"]', (as) => [...new Set(as.map((a) => a.getAttribute('href')))]);
  check('phone links are tel:+17195437484', tels.length === 1 && tels[0] === 'tel:+17195437484', tels.join(' '));
  // Give chooser
  const btn = () => p.$eval('[data-give-btn]', (a) => [a.textContent.trim(), a.getAttribute('href')]);
  const sumText = async () => (await p.textContent('[data-sum]')).trim();
  const [label, href] = await btn();
  check('give button continues to Colorado Gives', label === 'Continue to Colorado Gives' && href === 'https://www.coloradogives.org/donate/Pueblo-Cooperative-Care-Center', label);
  check('give default is $50 monthly, Suggested tag on $50', (await sumText()).startsWith('You chose $50 monthly.') && (await p.textContent('.seg__tag')) === 'Suggested', await sumText());
  // The Gives Day line is set like a heading: at least 20px, in the display face.
  const day = await p.$eval('.give__day', (e) => [e.innerText, getComputedStyle(e).fontFamily, parseFloat(getComputedStyle(e).fontSize)]);
  check('Gives Day line at heading size in Besley', day[0].includes('Colorado Gives Day is Tuesday, December 8.') && day[2] >= 20 && day[1].includes('Besley'), `${day[2]}px ${day[1].split(',')[0]}`);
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
  check('home hero carries the Gives Day line', (await p.textContent('.hero__day')).includes('December 8'));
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
  const groups = await p.evaluate(() => [...document.querySelectorAll('.hd__cta, .cta-group')].map((g) => g.querySelectorAll('.btn:not(.btn--outline):not(.menu-btn)').length));
  check('no CTA group has more than one filled button', groups.every((n) => n <= 1), groups.join(','));
  const heroPrimary = await p.$eval('.hero .cta-group .btn:not(.btn--outline)', (a) => a.textContent.trim());
  const hdrPrimary = await p.$eval('.hd__cta .btn:not(.btn--outline)', (a) => a.textContent.trim());
  check('header primary is Give a gift, hero primary is Get help', hdrPrimary === 'Give a gift' && heroPrimary === 'Get help', `${hdrPrimary} / ${heroPrimary}`);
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
  const small = await p.$$eval('#menu a, .sign__where a', (as) => as.filter((a) => a.getBoundingClientRect().height < 44).map((a) => a.textContent.trim()));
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
  const sign = await p.$eval('.sign', (s) => s.getBoundingClientRect().bottom);
  check('phone sign is in the first screen', sign < 844, `${Math.round(sign)}px`);
  await ctx.close();
}
// The hero photo and the hours band. The asset is PCCC's photo from x=224, 502
// by 927; the lowest face is the boy's, whose chin is at y=395. At every width
// the frame must show the asset's full width from the top down past his chin,
// and the hours band must not touch the photo: it is its own band above the
// hero, never on, under or framed with the photograph.
for (const w of [320, 375, 390, 430, 768, 1024, 1280, 1440]) {
  const phone = w < 700;
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, isMobile: phone, hasTouch: phone, reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  const m = await p.evaluate(() => {
    const img = document.querySelector('.hero__frame img'); const r = img.getBoundingClientRect();
    const cs = getComputedStyle(img);
    const s = document.querySelector('.sign').getBoundingClientRect();
    const f = document.querySelector('.hero__fig').getBoundingClientRect();
    const scale = r.width / 502; // object-fit: cover on a box wider than the asset's shape, so the width fits
    const x = Math.min(s.right, f.right) - Math.max(s.left, f.left); const y = Math.min(s.bottom, f.bottom) - Math.max(s.top, f.top);
    return {
      src: img.currentSrc.includes('family-right'), widthFit: r.width / r.height >= 502 / 927, top: cs.objectFit === 'cover' && /^50% 0(px|%)?$/.test(cs.objectPosition),
      shown: Math.round(r.height / scale), overlap: x > 0.5 && y > 0.5 ? Math.round(x * y) : 0, gap: Math.round(f.top - s.bottom),
      inHero: !!document.querySelector('.hero .sign'), over: document.documentElement.scrollWidth > innerWidth,
    };
  });
  check(`hero at ${w}: every face whole, hours band clear of the photo`, m.src && m.widthFit && m.top && m.shown >= 440 && m.overlap === 0 && m.gap >= 16 && !m.inHero && !m.over, `photo shows the top ${m.shown} of 927px (chin at 395); band ends ${m.gap}px above the photo; overlap ${m.overlap}px²`);
  await ctx.close();
}
// Motion is progressive enhancement. The figures are in the HTML; with motion
// they count up and land on the same values; nothing is left hidden; with
// reduced motion, with JavaScript off, and on the calm help pages nothing is
// ever hidden or moved.
{
  const figures = ['53,975', '6,609', '13,838', '1,403', '25,382', '10,988', '6,339', '4,364', '6,902'];
  const html = await (await fetch(base + '/')).text();
  check('impact figures are in the HTML, final values', figures.every((f) => html.includes(`>${f}<`)), figures.filter((f) => !html.includes(`>${f}<`)).join(' '));
  check('headline text is intact in the HTML', html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').includes('We do something every day that brings people closer to a better tomorrow.'));
  const read = (p) => p.$$eval('.impact__total, .figure__n, .lrow__n', (els) => els.map((e) => e.textContent.trim()));
  const walk = (p) => p.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 300) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } });
  const hiddenNow = (p) => p.evaluate(() => [...document.querySelectorAll('main *:not(input), footer *')].filter((e) => e.getClientRects().length && getComputedStyle(e).opacity === '0').length);
  // motion on
  let ctx = await b.newContext({ viewport: { width: 1280, height: 800 } }); let p = await ctx.newPage();
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  const armed = await p.evaluate(() => document.querySelectorAll('.rv').length);
  const fold = await p.evaluate(() => [...document.querySelectorAll('.rv')].every((e) => e.getBoundingClientRect().top > innerHeight * 0.9));
  check('with motion: only blocks below the fold wait to be revealed', armed > 10 && fold, `${armed} blocks`);
  await p.evaluate(() => document.querySelector('#impact').scrollIntoView()); await p.waitForTimeout(350);
  const mid = await p.$eval('.impact__total', (e) => (e.querySelector('[aria-hidden]') || e).textContent.trim());
  await walk(p); await p.waitForTimeout(2800);
  const after = await read(p);
  check('with motion: figures count up and land on the HTML values', mid !== '53,975' && JSON.stringify(after) === JSON.stringify(figures), `mid-count ${mid}, then ${after[0]}`);
  check('with motion: nothing is left hidden after scrolling', (await p.evaluate(() => document.querySelectorAll('.rv').length)) === 0 && (await hiddenNow(p)) === 0);
  await ctx.close();
  // reduced motion
  ctx = await b.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' }); p = await ctx.newPage();
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  const r1 = { rv: await p.evaluate(() => document.querySelectorAll('.rv').length), hidden: await hiddenNow(p), figs: await read(p), anim: await p.evaluate(() => document.getAnimations().length) };
  await p.evaluate(() => document.querySelector('#impact').scrollIntoView()); await p.waitForTimeout(300);
  check('reduced motion: nothing hidden, nothing animating, figures at their final values', r1.rv === 0 && r1.hidden === 0 && r1.anim === 0 && JSON.stringify(r1.figs) === JSON.stringify(figures) && (await read(p))[0] === '53,975', JSON.stringify({ rv: r1.rv, hidden: r1.hidden, animations: r1.anim }));
  await ctx.close();
  // JavaScript off
  ctx = await b.newContext({ viewport: { width: 1280, height: 800 }, javaScriptEnabled: false }); p = await ctx.newPage();
  await p.goto(base + '/', { waitUntil: 'load' });
  const nojs = await p.evaluate(() => ({ hidden: [...document.querySelectorAll('main *:not(input), footer *')].filter((e) => e.getClientRects().length && getComputedStyle(e).opacity === '0').length, anim: document.getAnimations().length, h1: document.querySelector('h1').innerText.replace(/\s+/g, ' ').trim(), total: document.querySelector('.impact__total').textContent, sign: document.querySelector('.sign').innerText.includes('9am to 1pm') }));
  check('JavaScript off: everything visible, no animation, hours and figures present', nojs.hidden === 0 && nojs.anim === 0 && nojs.h1.startsWith('We do something every day') && nojs.total === '53,975' && nojs.sign, JSON.stringify(nojs));
  await ctx.close();
  // calm help pages
  ctx = await b.newContext({ viewport: { width: 1280, height: 800 } }); p = await ctx.newPage();
  for (const path of ['/get-help/', '/contact/']) {
    await p.goto(base + path, { waitUntil: 'networkidle' });
    check(`calm page ${path}: no scroll reveals`, (await p.evaluate(() => document.body.hasAttribute('data-calm') && document.querySelectorAll('.rv').length === 0)) && (await hiddenNow(p)) === 0);
  }
  await ctx.close();
}
// Play plate: labelled, large, clear of the client's head (x 10-36%, y 0-56% of the poster)
for (const [w, path] of [[1440, '/'], [430, '/'], [390, '/'], [375, '/'], [320, '/'], [1440, '/get-help/'], [390, '/get-help/'], [1440, '/give/'], [390, '/give/']]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, isMobile: w < 500, hasTouch: w < 500 });
  const p = await ctx.newPage();
  await p.goto(base + path, { waitUntil: 'networkidle' });
  const m = await p.$eval('.video', (v) => { const im = v.querySelector('img').getBoundingClientRect(); const r = im; const pl = v.querySelector('.video__plate').getBoundingClientRect(); return { text: v.querySelector('.video__text b').textContent, left: (pl.left - r.left) / r.width, top: (pl.top - r.top) / r.height, h: pl.height, w: pl.width }; });
  check(`play plate on ${path} at ${w}`, m.text.startsWith('Play the video') && (m.left > 0.36 || m.top > 0.56) && m.h >= 48, `${Math.round(m.w)}x${Math.round(m.h)}px at ${Math.round(m.left * 100)}% across, ${Math.round(m.top * 100)}% down`);
  await ctx.close();
}
await b.close();
writeFileSync('docs/interactions.json', JSON.stringify({ base, date: new Date().toISOString(), results }, null, 2));
const bad = results.filter((r) => !r.ok).length;
console.log(`${results.length - bad}/${results.length} passed`);
process.exit(bad ? 1 : 0);
