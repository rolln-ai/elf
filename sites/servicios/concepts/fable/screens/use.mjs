// Visitor tests for the "Five doors" concept, in Chromium and WebKit at 1440, 750, and 390.
// Run from the repo root: timeout 300 node sites/servicios/concepts/fable/screens/use.mjs
import { chromium, webkit } from 'playwright';
import { serve } from './serve.mjs';

const site = await serve(4872);
const fails = [];
const notes = [];
const check = (ok, label) => { if (!ok) fails.push(label); };

const SIZES = [[1440, 900], [750, 900], [390, 844]];
const EXTRA_WIDTHS = [[1280, 720], [1024, 768], [768, 1024], [320, 640]];
const DONATE = 'https://www.coloradogives.org/organization/serviciosdelaraza';
const VOLUNTEER = 'https://forms.gle/yDJASqVmic8hmTnm8';

async function newPage(browser, width, height, reduce = false) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: reduce ? 'reduce' : 'no-preference' });
  const page = await context.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('requestfailed', (r) => errors.push('failed ' + r.url()));
  page.on('response', (r) => { if (r.status() >= 400) errors.push(r.status() + ' ' + r.url()); });
  await page.goto(site.url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  return { context, page, errors };
}

const overflow = (page) => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

async function run(name, type, launch) {
  const browser = await type.launch(launch);
  for (const [width, height] of SIZES) {
    const tag = `${name} ${width}`;
    const { context, page, errors } = await newPage(browser, width, height);

    // Structure and first screen
    const first = await page.evaluate(() => {
      const inView = (el) => { const r = el.getBoundingClientRect(); return r.top >= 0 && r.bottom <= window.innerHeight + 1 && r.width > 0; };
      const acts = [...document.querySelectorAll('.acts a')];
      return {
        h1: document.querySelectorAll('h1').length,
        h1In: inView(document.querySelector('h1')),
        esIn: inView(document.querySelector('.title__es')),
        ledeIn: inView(document.querySelector('.title__lede')),
        actsIn: acts.every(inView),
        acts: acts.map((a) => a.getAttribute('href')),
        ledeSize: parseFloat(getComputedStyle(document.querySelector('.title__lede')).fontSize),
        headerTel: inView(document.querySelector('.top__tel')),
        headerGive: inView(document.querySelector('.top__give')),
        seal: document.querySelector('.top .seal').getBoundingClientRect().width,
        lang: document.documentElement.lang,
        esLang: [...document.querySelectorAll('.es, .title__es')].every((e) => e.lang === 'es'),
        noAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).length,
        headings: [...document.querySelectorAll('h1,h2,h3,h4')].map((h) => +h.tagName[1]),
      };
    });
    check(first.h1 === 1, `${tag}: one h1`);
    check(first.h1In && first.esIn && first.ledeIn && first.actsIn, `${tag}: headline, Spanish line, plain line, and three actions on the first screen (${JSON.stringify([first.h1In, first.esIn, first.ledeIn, first.actsIn])})`);
    check(first.acts.includes('tel:3034585851') && first.acts.includes('#help') && first.acts.includes(DONATE) && first.acts.includes(VOLUNTEER), `${tag}: first-screen actions`);
    check(first.ledeSize >= 18, `${tag}: plain line at 18 px or more`);
    check(first.headerTel && first.headerGive, `${tag}: phone and Donate visible in the header`);
    check(first.seal <= 240, `${tag}: seal size`);
    check(first.lang === 'en' && first.esLang, `${tag}: lang attributes`);
    check(first.noAlt === 0, `${tag}: alt text`);
    check(first.headings.every((l, i, a) => i === 0 || l - a[i - 1] <= 1), `${tag}: heading order`);
    check((await overflow(page)) <= 0, `${tag}: no sideways scroll`);

    // Header links reach each section, and Back returns
    for (const [label, hash] of [['Get help', '#help'], ['Places', '#places'], ['Volunteer', '#volunteer'], ['Donate', '#donate']]) {
      await page.evaluate(() => window.scrollTo(0, 0));
      const link = page.locator('.top a', { hasText: new RegExp('^' + label + '$') });
      await link.click();
      await page.waitForTimeout(150);
      const at = await page.evaluate((h) => {
        const el = document.querySelector(h);
        const head = document.querySelector('.top').getBoundingClientRect().bottom;
        const heading = el.querySelector('h2');
        const r = heading.getBoundingClientRect();
        return { hash: location.hash, top: r.top, head, ok: r.top >= head - 1 && r.top < window.innerHeight * 0.6 };
      }, hash);
      check(at.hash === hash && at.ok, `${tag}: header "${label}" lands on ${hash} with its heading clear of the header (${JSON.stringify(at)})`);
      await page.goBack();
      await page.waitForTimeout(150);
      const back = await page.evaluate(() => ({ hash: location.hash, y: window.scrollY }));
      check(back.hash === '' && back.y < 50, `${tag}: Back from ${hash} returns to the top (${JSON.stringify(back)})`);
    }

    // The things a visitor looks for
    const found = await page.evaluate(() => {
      const text = document.querySelector('main').innerText;
      const href = (sel) => [...document.querySelectorAll(sel)].map((a) => a.getAttribute('href'));
      const safe = document.querySelector('#victim-support');
      const exit = safe.querySelector('.safe__exit a');
      const line = safe.querySelector('a[href="tel:3039535930"]');
      return {
        mainPhone: href('a[href="tel:3034585851"]').length,
        victim: !!line && Math.abs(line.getBoundingClientRect().bottom - exit.getBoundingClientRect().top) < 120,
        exit: exit && exit.getAttribute('href'),
        crisis: /9-1-1/.test(text) && /1-844-493-8255/.test(text) && /TALK to 38255/.test(text),
        clothing: /Monday, 10:00 to 11:30 AM\. Tuesday and Wednesday, 2:00 to 3:30 PM/.test(document.querySelector('#clothing').innerText),
        testing: /Wednesdays, 1 to 5 PM/.test(document.querySelector('#testing').innerText) && /Mondays, 1 to 5 PM/.test(document.querySelector('#pueblo').innerText),
        youth: /Every Wednesday, 4:30 to 6:00 PM/.test(document.querySelector('#youth').innerText),
        places: ['3131 W. 14th Ave', '200 S. Sheridan Blvd', '140 Sheridan Blvd', '7190 Colorado Blvd', '805 W 4th St'].every((a) => text.includes(a)),
        maps: href('.place__addr a[href^="https://www.google.com/maps"]').length,
        placeTels: href('.place__addr a[href^="tel:"]').length,
        dash: /\u2014|\s\u2013\s/.test(document.body.innerText),
        espanol: href('.top a[hreflang="es"]')[0],
        footer: /A volunteer-built concept for Servicios de La Raza, not their official site\./.test(document.querySelector('.foot').innerText) && /Photos: Servicios de La Raza\./.test(document.querySelector('.foot').innerText),
        words: text.split(/\s+/).filter((w) => /[A-Za-zÁÉÍÓÚáéíóúñ]{2,}/.test(w)).length,
        prose: [...document.querySelectorAll('main h1, main p:not(.place__addr):not(.num):not(.facade__num):not(.place__act):not(.ask__act):not(.since__more)')]
          .map((p) => p.innerText.replace(/\b(Monday|Tuesday|Wednesday|Thursday|Mondays|Wednesdays|First|Second|Last|Every|of|every|each|month|and|to|AM|PM)\b|[0-9:.,]+/g, (m) => (/^[A-Z]?[a-z]+s?$/.test(m) && !/\d/.test(p.innerText) ? m : ' ')))
          .join(' ').split(/\s+/).filter((w) => /[A-Za-zÁÉÍÓÚáéíóúñ]{2,}/.test(w)).length,
      };
    });
    check(found.mainPhone >= 3, `${tag}: main phone`);
    check(found.victim && found.exit === 'https://www.google.com/', `${tag}: victim support line with Quick exit beside it`);
    check(found.crisis, `${tag}: crisis lines`);
    check(found.clothing, `${tag}: clothing bank hours`);
    check(found.testing, `${tag}: testing hours`);
    check(found.youth, `${tag}: Youth Thrive`);
    check(found.places && found.maps === 5 && found.placeTels === 5, `${tag}: five places with map and phone links`);
    check(!found.dash, `${tag}: no em dashes or spaced en dashes`);
    check(found.espanol === 'https://serviciosdelaraza.org/es/', `${tag}: Español link`);
    check(found.footer, `${tag}: footer line`);
    check((await page.locator(`#donate a[href="${DONATE}"]`).count()) === 1, `${tag}: donate link`);
    check((await page.locator(`#volunteer a[href="${VOLUNTEER}"]`).count()) === 1, `${tag}: volunteer link`);
    if (width === 1440) notes.push(`${name}: ${found.words} words in main in all; about ${found.prose} words of prose once addresses, hours, phone numbers, and labels are left out`);

    // In-page directory links land on their rows
    for (const hash of ['#food', '#clothing', '#counseling', '#testing', '#victim-support', '#reentry', '#jobs', '#youth', '#groups', '#coverage']) {
      await page.evaluate(() => window.scrollTo(0, document.querySelector('.dir').getBoundingClientRect().top + window.scrollY - 200));
      await page.locator(`.dir a[href="${hash}"]`).click();
      await page.waitForTimeout(100);
      const ok = await page.evaluate((h) => {
        const r = document.querySelector(h).getBoundingClientRect();
        const head = document.querySelector('.top').getBoundingClientRect().bottom;
        return location.hash === h && r.top >= head - 1 && r.top < window.innerHeight;
      }, hash);
      check(ok, `${tag}: directory link ${hash}`);
    }

    // Targets: big enough, and not covered when scrolled into view
    const targets = await page.evaluate(async () => {
      const out = [];
      const head = () => document.querySelector('.top').getBoundingClientRect().bottom;
      for (const a of document.querySelectorAll('a, button')) {
        if (a.classList.contains('skip')) continue;
        a.scrollIntoView({ block: 'center' });
        const rects = [...a.getClientRects()];
        const r = a.getBoundingClientRect();
        const label = (a.innerText || a.getAttribute('aria-label') || '').trim().slice(0, 40);
        const tall = Math.max(...rects.map((x) => x.height));
        if (tall < 44 || r.width < 44) out.push(`small ${Math.round(r.width)}x${Math.round(tall)} "${label}"`);
        const box = rects[0];
        const hit = document.elementFromPoint(box.left + Math.min(box.width / 2, 20), box.top + box.height / 2);
        const inSticky = a.closest('.top');
        if (!(hit && (hit === a || a.contains(hit) || hit.contains(a)))) out.push(`covered "${label}"`);
        if (!inSticky && box.top + box.height / 2 < head()) out.push(`under header "${label}"`);
      }
      return out;
    });
    check(targets.length === 0, `${tag}: targets (${targets.join('; ')})`);

    // Type and layout discipline
    const type = await page.evaluate(() => {
      const sizes = new Set();
      const families = new Set();
      const clipped = [];
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (!node.textContent.trim()) continue;
        const el = node.parentElement;
        const cs = getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden' || el.closest('.skip')) continue;
        sizes.add(Math.round(parseFloat(cs.fontSize) * 10) / 10);
        families.add(cs.fontFamily.split(',')[0].replace(/"/g, '').trim());
      }
      for (const el of document.querySelectorAll('h1, h2, h3, h4, .num, .facade__num, .btn, .dir a, .top a')) {
        if (el.scrollWidth > el.clientWidth + 1) clipped.push(el.textContent.trim().slice(0, 30));
        const r = el.getBoundingClientRect();
        if (r.width && (r.left < -1 || r.right > window.innerWidth + 1)) clipped.push('off-screen ' + el.textContent.trim().slice(0, 30));
      }
      return { sizes: [...sizes].sort((a, b) => a - b), families: [...families], clipped };
    });
    check(type.sizes.length <= 5, `${tag}: at most four sizes plus one display size (${type.sizes.join(', ')})`);
    check(type.sizes[0] >= 16, `${tag}: smallest text is 16 px`);
    check(type.families.length === 1 && type.families[0] === 'Piazzolla', `${tag}: one typeface (${type.families.join(', ')})`);
    check(type.clipped.length === 0, `${tag}: clipped or off-screen text (${type.clipped.join('; ')})`);
    if (width === 1440) notes.push(`${name} ${width}: sizes ${type.sizes.join(', ')} px`);

    // The signature motion: closed below the screen, open at the middle, and no layout shift
    const motion = await page.evaluate(async () => {
      const door = document.querySelector('#sheridan .door');
      const leaf = door.querySelector('.door__leaf');
      const scale = () => new DOMMatrix(getComputedStyle(leaf).transform).a;
      const y = door.getBoundingClientRect().top + window.scrollY;
      const sizeBefore = door.getBoundingClientRect().height;
      window.scrollTo(0, y - window.innerHeight * 0.92);
      await new Promise((r) => setTimeout(r, 200));
      const closed = scale();
      window.scrollTo(0, y - window.innerHeight / 2 + door.offsetHeight / 2);
      await new Promise((r) => setTimeout(r, 1300));
      const open = scale();
      window.scrollTo(0, y - window.innerHeight * 0.92);
      await new Promise((r) => setTimeout(r, 300));
      const again = scale();
      const native = CSS.supports('animation-timeline: view()');
      return { closed, open, again, native, same: Math.abs(door.getBoundingClientRect().height - sizeBefore) < 1, fallback: document.documentElement.classList.contains('doors-js') };
    });
    check(motion.closed > 0.6 && motion.open < 0.06 && motion.same, `${tag}: door closed below the screen and open at the middle (${JSON.stringify(motion)})`);
    check(motion.native ? motion.again > 0.6 : motion.again < 0.06, `${tag}: door follows the scroll, or stays open in the fallback (${JSON.stringify(motion)})`);
    if (width === 1440) notes.push(`${name}: scroll timelines ${motion.native ? 'native' : 'missing, in-view fallback used'}`);

    check(errors.length === 0, `${tag}: console and network errors (${errors.join('; ')})`);
    await context.close();

    // Reduced motion: every door open from the start
    {
      const { context: c2, page: p2 } = await newPage(browser, width, height, true);
      const scales = await p2.evaluate(() => [...document.querySelectorAll('.door__leaf')].map((l) => new DOMMatrix(getComputedStyle(l).transform).a));
      check(scales.length === 5 && scales.every((s) => s < 0.06), `${tag}: reduced motion shows every door open (${scales.join(', ')})`);
      await c2.close();
    }

    // Without JavaScript: nothing hidden, every door either open or driven by CSS alone
    {
      const c3 = await browser.newContext({ viewport: { width, height }, javaScriptEnabled: false, reducedMotion: 'reduce' });
      const p3 = await c3.newPage();
      await p3.goto(site.url);
      check((await p3.locator('#places .door img').count()) === 5 && (await p3.locator('h1').isVisible()), `${tag}: works without JavaScript`);
      await c3.close();
    }
  }

  // The same path by keyboard
  {
    const { context, page } = await newPage(browser, 1440, 900);
    // Safari only tabs to links with Option held, unless the user has turned on full keyboard access.
    const TAB = name === 'WebKit' ? 'Alt+Tab' : 'Tab';
    await page.keyboard.press(TAB);
    const skip = await page.evaluate(() => document.activeElement.className);
    check(skip === 'skip', `${name} keyboard: skip link comes first`);
    const seen = [];
    let ring = true;
    for (let i = 0; i < 90; i++) {
      await page.keyboard.press(TAB);
      const f = await page.evaluate(() => {
        const a = document.activeElement;
        if (!a || a === document.body) return null;
        const cs = getComputedStyle(a);
        const r = a.getBoundingClientRect();
        return { href: a.getAttribute('href'), ring: cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) >= 2, visible: r.bottom > 0 && r.top < window.innerHeight };
      });
      if (!f) break;
      seen.push(f.href);
      if (!f.ring || !f.visible) ring = false;
    }
    check(ring, `${name} keyboard: every focused link shows a ring and is on screen`);
    for (const href of ['#help', '#places', '#volunteer', '#donate', 'tel:3034585851', 'tel:3039535930', 'https://www.google.com/', DONATE, VOLUNTEER, '#clothing', '#testing']) {
      check(seen.includes(href), `${name} keyboard: reaches ${href}`);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.locator('.top a[href="#help"]').focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(150);
    check((await page.evaluate(() => location.hash)) === '#help', `${name} keyboard: Enter on Get help`);
    await page.goBack();
    check((await page.evaluate(() => location.hash)) === '', `${name} keyboard: Back`);
    await context.close();
  }

  // Sideways scroll and first screen at the other widths
  for (const [width, height] of EXTRA_WIDTHS) {
    const { context, page, errors } = await newPage(browser, width, height);
    check((await overflow(page)) <= 0, `${name} ${width}: no sideways scroll`);
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(100);
    check((await overflow(page)) <= 0, `${name} ${width}: no sideways scroll at the bottom`);
    if (width === 1280) {
      await page.evaluate(() => window.scrollTo(0, 0));
      const ok = await page.evaluate(() => [...document.querySelectorAll('h1, .title__es, .title__lede, .acts a')].every((el) => { const r = el.getBoundingClientRect(); return r.top >= 0 && r.bottom <= window.innerHeight + 1; }));
      check(ok, `${name} 1280x720: whole title page on the first screen`);
    }
    const broken = await page.evaluate(() => [...document.querySelectorAll('h1, h2, h3, h4, .num, .facade__num, .btn')].filter((el) => el.scrollWidth > el.clientWidth + 1 || el.getBoundingClientRect().right > window.innerWidth + 1).map((el) => el.textContent.trim().slice(0, 30)));
    check(broken.length === 0, `${name} ${width}: clipped text (${broken.join('; ')})`);
    check(errors.length === 0, `${name} ${width}: errors (${errors.join('; ')})`);
    await context.close();
  }
  await browser.close();
}

await run('Chromium', chromium, { channel: 'chrome' });
await run('WebKit', webkit, {});
await site.close();

for (const n of notes) console.log('note:', n);
if (fails.length) {
  console.log(`\n${fails.length} failed:`);
  for (const f of fails) console.log(' -', f);
  process.exit(1);
}
console.log('\nAll checks passed in Chromium and WebKit at 1440, 750, and 390.');
