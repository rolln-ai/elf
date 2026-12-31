// Visitor tests for "The repair record", in Chromium and WebKit at 1440, 750, and 390.
// Run from the repo root: timeout 300 node sites/riogrande/concepts/fable/screens/use.mjs
import { chromium, webkit } from 'playwright';
import { serve } from './serve.mjs';

const site = await serve(4932);
const fails = [];
const notes = [];
const check = (ok, label) => { if (!ok) fails.push(label); };

const SIZES = [[1440, 900], [750, 900], [390, 844]];
const EXTRA = [[1280, 720], [1024, 768], [768, 1024], [320, 640]];
const DONATE = 'https://www.coloradogives.org/organization/ColoradoRioGrandeRestorationFoundation';
const TEL = 'tel:7195892230';
const MAIL = 'mailto:Info@RioGrandeHeadwaters.org';
const MAP = 'https://maps.google.com/?q=623+4th+Street,+Alamosa,+CO+81101';
const SECTIONS = [['The work', '#work'], ['Flood recovery', '#donate'], ['Landowners', '#landowners'], ['Volunteer', '#volunteer'], ['River safety', '#safety'], ['Contact', '#contact']];

async function newPage(browser, width, height, opts = {}) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: opts.reduce ? 'reduce' : 'no-preference', javaScriptEnabled: opts.js !== false });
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

// The first screen: headline, plain line, and all three actions, with nothing cut off.
const firstScreen = (page) => page.evaluate(() => {
  const inView = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.top >= 0 && r.bottom <= window.innerHeight + 1 && r.left >= 0 && r.right <= window.innerWidth + 1; };
  const items = [...document.querySelectorAll('.order__item')];
  return {
    h1: inView(document.querySelector('h1')),
    lead: inView(document.querySelector('.hero__lead')),
    leadSize: parseFloat(getComputedStyle(document.querySelector('.hero__lead')).fontSize),
    items: items.length,
    itemsIn: items.every((li) => inView(li.querySelector('h3')) && inView(li.querySelector('p')) && [...li.querySelectorAll('a')].every(inView)),
    hrefs: items.map((li) => [...li.querySelectorAll('a')].map((a) => a.getAttribute('href'))),
    photo: (() => { const r = document.querySelector('.hero__photo img').getBoundingClientRect(); return Math.round(Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0)); })(),
  };
});

async function openMenuIfNeeded(page) {
  const button = page.locator('.top__menu');
  if (await button.isVisible()) {
    if ((await button.getAttribute('aria-expanded')) !== 'true') await button.click();
    return true;
  }
  return false;
}

async function run(name, type, launch) {
  const browser = await type.launch(launch);
  for (const [width, height] of SIZES) {
    const tag = `${name} ${width}`;
    const { context, page, errors } = await newPage(browser, width, height);

    const first = await firstScreen(page);
    check(first.h1 && first.lead && first.items === 3 && first.itemsIn, `${tag}: headline, plain line, and three actions on the first screen (${JSON.stringify(first)})`);
    check(first.leadSize >= 18, `${tag}: plain line at 18 px or more`);
    check(first.hrefs[0][0] === DONATE && first.hrefs[1].includes(TEL) && first.hrefs[1].includes(MAIL) && first.hrefs[2][0] === MAIL, `${tag}: first-screen actions go to the right places`);
    check(first.photo >= 100, `${tag}: lead photo on the first screen (${first.photo} px showing)`);

    const basics = await page.evaluate(() => ({
      h1: document.querySelectorAll('h1').length,
      lang: document.documentElement.lang,
      noAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).length,
      headings: [...document.querySelectorAll('h1,h2,h3,h4')].map((h) => +h.tagName[1]),
      robots: document.querySelector('meta[name="robots"]').content,
      inline: document.querySelectorAll('script:not([src]), [onclick], [onload], [style]').length,
      es: document.querySelectorAll('[lang="es"]').length,
    }));
    check(basics.h1 === 1, `${tag}: one h1`);
    check(basics.lang === 'en', `${tag}: lang`);
    check(basics.noAlt === 0, `${tag}: alt text`);
    check(basics.headings.every((l, i, a) => i === 0 || l - a[i - 1] <= 1), `${tag}: heading order (${basics.headings.join('')})`);
    check(basics.robots === 'noindex, nofollow', `${tag}: noindex`);
    check(basics.inline === 0, `${tag}: no inline scripts, handlers, or styles`);
    check((await overflow(page)) <= 0, `${tag}: no sideways scroll`);

    // Donate and the phone number without opening anything
    const top = await page.evaluate(() => {
      const shown = (sel) => [...document.querySelectorAll(sel)].some((el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && cs.visibility !== 'hidden' && r.top >= 0 && r.bottom <= window.innerHeight; });
      return { give: shown('a[href^="https://www.coloradogives.org"]'), tel: shown('a[href="tel:7195892230"]'), headerGive: shown('.top__give') };
    });
    check(top.give && top.tel, `${tag}: Donate and the phone number show without opening anything`);
    if (width >= 720) check(top.headerGive, `${tag}: Donate in the header`);

    // Header links reach each section, and Back returns
    for (const [label, hash] of SECTIONS) {
      await page.evaluate(() => window.scrollTo(0, 0));
      await openMenuIfNeeded(page);
      await page.locator('.top__nav a', { hasText: new RegExp('^' + label + '$') }).click();
      await page.waitForTimeout(150);
      const at = await page.evaluate((h) => {
        const el = document.querySelector(h);
        const head = document.querySelector('.top').getBoundingClientRect().bottom;
        const heading = el.matches('h2,h3') ? el : el.querySelector('h2, h3');
        const r = heading.getBoundingClientRect();
        const menu = document.querySelector('.top__menu');
        return { hash: location.hash, top: Math.round(r.top), head: Math.round(head), ok: r.top >= head - 1 && r.top < window.innerHeight * 0.7, closed: menu.getAttribute('aria-expanded') === 'false' };
      }, hash);
      check(at.hash === hash && at.ok, `${tag}: header "${label}" lands on ${hash} with its heading clear of the header (${JSON.stringify(at)})`);
      check(at.closed, `${tag}: the menu closes after "${label}"`);
      await page.goBack();
      await page.waitForTimeout(150);
      const back = await page.evaluate(() => ({ hash: location.hash, y: window.scrollY }));
      check(back.hash === '' && back.y < 50, `${tag}: Back from ${hash} returns to the top (${JSON.stringify(back)})`);
    }

    // Menu: opens, and Escape closes it
    if (await page.locator('.top__menu').isVisible()) {
      await page.locator('.top__menu').click();
      check(await page.locator('.top__nav a').first().isVisible(), `${tag}: Menu opens`);
      await page.keyboard.press('Escape');
      check(!(await page.locator('.top__nav a').first().isVisible()), `${tag}: Escape closes Menu`);
    }

    // The things a visitor looks for
    const found = await page.evaluate(({ DONATE, TEL, MAIL, MAP }) => {
      const count = (sel) => document.querySelectorAll(sel).length;
      const text = document.body.innerText;
      const safety = document.querySelector('#safety').innerText;
      const foot = document.querySelector('.foot').innerText;
      const prose = [...document.querySelectorAll('main h1, main h2, main h3, main p, main figcaption')]
        .filter((el) => !el.closest('.stamp'))
        .map((el) => el.innerText).join(' ');
      const words = (t) => t.split(/\s+/).filter((w) => /[A-Za-z]{2,}/.test(w)).length;
      const captions = [...document.querySelectorAll('main figcaption')].map((el) => el.innerText).join(' ');
      return {
        donateSection: count(`#donate a[href="${DONATE}"]`),
        check: /Checks can be made to the Colorado Rio Grande Restoration Foundation and mailed to 623 4th Street, Alamosa CO 81101\./.test(document.querySelector('#donate').innerText),
        flood: /The Restoration Project is working with valley partners to address the impacts of the fall 2026 flooding\. Your support during this crucial period will help us put flood recovery projects on the ground for our communities\./.test(document.querySelector('#donate').innerText),
        landTel: count(`#landowners a[href="${TEL}"]`),
        landMail: count(`#landowners a[href="${MAIL}"]`),
        volunteer: count(`#volunteer a[href="${MAIL}"]`),
        safety: /creates a roughly 10-foot change in the river's water surface elevation, forming a hydraulic jump that is very dangerous\. Currently, there is no formal portage around the Canal's LHD\./.test(safety),
        office: count(`#contact a[href="${MAP}"]`) === 1 && count(`#contact a[href="${TEL}"]`) === 1 && count(`#contact a[href="${MAIL}"]`) === 1,
        dash: /\u2014|\s\u2013\s/.test(text),
        footer: /A volunteer-built concept for the Rio Grande Headwaters Restoration Project, not their official site\./.test(foot) && /Photos: Rio Grande Headwaters Restoration Project\./.test(foot) && count('.foot a[href="https://elf.rolln.ai/"]') === 1,
        words: words(prose),
        captionWords: words(captions),
        external: [...document.querySelectorAll('a[href^="http"]')].map((a) => a.getAttribute('href')).filter((h) => !/^https:\/\/(riograndeheadwaters\.org\/|www\.coloradogives\.org\/organization\/ColoradoRioGrandeRestorationFoundation$|maps\.google\.com\/|rghrp\.maps\.arcgis\.com\/|www\.facebook\.com\/riograndeheadwaters$|elf\.rolln\.ai\/$)/.test(h)),
      };
    }, { DONATE, TEL, MAIL, MAP });
    check(found.donateSection === 1 && found.check && found.flood, `${tag}: flood appeal, donate link, and check address`);
    check(found.landTel === 1 && found.landMail === 1, `${tag}: landowner phone and email`);
    check(found.volunteer >= 1, `${tag}: volunteer email link`);
    check(found.safety, `${tag}: river safety warning as plain text`);
    check(found.office, `${tag}: office address, phone, and email`);
    check(!found.dash, `${tag}: no em dashes or spaced en dashes`);
    check(found.footer, `${tag}: footer line and photo credit`);
    check(found.external.length === 0, `${tag}: outside links (${found.external.join(', ')})`);
    if (width === 1440) notes.push(`${name}: ${found.words} words in headings, paragraphs, and captions (${found.captionWords} of them captions)`);

    // Targets: big enough, and not covered when scrolled into view
    const targets = await page.evaluate(async () => {
      const out = [];
      const head = () => document.querySelector('.top').getBoundingClientRect().bottom;
      for (const a of document.querySelectorAll('a, button')) {
        if (a.classList.contains('skip')) continue;
        a.scrollIntoView({ block: 'center' });
        await new Promise((r) => setTimeout(r, 30));
        const cs = getComputedStyle(a);
        const r = a.getBoundingClientRect();
        if (r.width === 0 || cs.visibility === 'hidden') continue;
        const label = (a.innerText || a.getAttribute('aria-label') || '').trim().slice(0, 40);
        if (r.height < 44 || r.width < 44) out.push(`small ${Math.round(r.width)}x${Math.round(r.height)} "${label}"`);
        const hit = document.elementFromPoint(r.left + Math.min(r.width / 2, 20), r.top + r.height / 2);
        if (!(hit && (hit === a || a.contains(hit)))) out.push(`covered "${label}"`);
        if (!a.closest('.top') && r.top + r.height / 2 < head()) out.push(`under header "${label}"`);
      }
      return out;
    });
    check(targets.length === 0, `${tag}: targets (${targets.join('; ')})`);

    // Type and layout discipline
    await page.evaluate(() => window.scrollTo(0, 0));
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
        if (cs.display === 'none' || el.closest('.skip') || el.closest('script, style')) continue;
        sizes.add(Math.round(parseFloat(cs.fontSize) * 10) / 10);
        families.add(cs.fontFamily.split(',')[0].replace(/"/g, '').trim());
      }
      for (const el of document.querySelectorAll('h1, h2, h3, .btn, .stamp, .top a, .row__label')) {
        const r = el.getBoundingClientRect();
        if (!r.width) continue;
        if (el.scrollWidth > el.clientWidth + 1) clipped.push(el.textContent.trim().slice(0, 30));
        if (r.left < -1 || r.right > window.innerWidth + 1) clipped.push('off-screen ' + el.textContent.trim().slice(0, 30));
      }
      const colors = new Set();
      for (const el of document.querySelectorAll('body *')) {
        const cs = getComputedStyle(el);
        for (const c of [cs.color, cs.backgroundColor, cs.borderTopColor]) if (c && !/rgba\(0, 0, 0, 0\)|transparent/.test(c)) colors.add(c);
      }
      return { sizes: [...sizes].sort((a, b) => a - b), families: [...families], clipped, colors: [...colors] };
    });
    check(type.sizes.length <= 5, `${tag}: at most four sizes plus one display size (${type.sizes.join(', ')})`);
    check(type.sizes[0] >= 16, `${tag}: smallest text is 16 px`);
    check(type.families.length === 1 && type.families[0] === 'Schibsted Grotesk', `${tag}: one typeface (${type.families.join(', ')})`);
    check(type.clipped.length === 0, `${tag}: clipped or off-screen text (${type.clipped.join('; ')})`);
    check(type.colors.length <= 4, `${tag}: four colors (${type.colors.join(' | ')})`);
    if (width === 1440) notes.push(`${name} ${width}: sizes ${type.sizes.join(', ')} px; colors ${type.colors.length}`);

    // The signature motion: the 2022 photo is hidden as the pair arrives, covers the Before photo
    // by the time the pair nears the top, follows the scroll both ways, and never moves the layout.
    const motion = await page.evaluate(async () => {
      const heal = document.querySelector('.heal');
      const after = heal.querySelector('.heal__after .heal__frame');
      const before = heal.querySelector('.heal__before .heal__frame');
      const native = CSS.supports('animation-timeline: view()');
      // How much of the 2022 photo shows, from 0 to 1.
      const shown = () => {
        const m = /inset\(([^)]*)\)/.exec(getComputedStyle(after).clipPath);
        if (!m) return 1;
        const parts = m[1].split(/\s+/);
        const left = parseFloat(parts[3] ?? parts[1] ?? parts[0]);
        return 1 - left / 100;
      };
      const rect = () => heal.getBoundingClientRect();
      const y = rect().top + window.scrollY;
      const h = rect().height;
      const trip = window.innerHeight + h;
      const go = async (p) => { window.scrollTo(0, y - window.innerHeight + trip * p); await new Promise((r) => setTimeout(r, 250)); };
      await go(0.1);
      const start = shown();
      const heightStart = rect().height;
      await go(0.36);
      const mid = shown();
      await go(0.6);
      const end = shown();
      const heightEnd = rect().height;
      await go(0.1);
      const again = shown();
      const a = after.getBoundingClientRect();
      const b = before.getBoundingClientRect();
      return { native, start, mid: Math.round(mid * 100) / 100, end, again, stacked: Math.abs(a.left - b.left) < 1 && Math.abs(a.top - b.top) < 1, same: Math.abs(heightStart - heightEnd) < 1 };
    });
    if (motion.native) {
      check(motion.stacked && motion.start === 0 && motion.mid > 0.2 && motion.mid < 0.8 && motion.end === 1 && motion.again === 0 && motion.same, `${tag}: the wipe follows the scroll (${JSON.stringify(motion)})`);
    } else {
      check(!motion.stacked && motion.start === 1 && motion.end === 1, `${tag}: without scroll timelines both photos show side by side (${JSON.stringify(motion)})`);
    }
    if (width === 1440) notes.push(`${name}: scroll timelines ${motion.native ? 'native, wipe runs' : 'missing, both photos shown side by side'}`);

    // Phone: the bottom bar is out of the way at the top, and holds Donate and Call once the work order is gone
    if (width < 720) {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(400);
      const hiddenAtTop = await page.evaluate(() => getComputedStyle(document.querySelector('.bar')).visibility === 'hidden');
      await page.evaluate(() => window.scrollTo(0, document.querySelector('#work').offsetTop + 600));
      await page.waitForTimeout(500);
      const bar = await page.evaluate(() => {
        const b = document.querySelector('.bar');
        const r = b.getBoundingClientRect();
        return { on: getComputedStyle(b).visibility === 'visible' && Math.abs(r.bottom - window.innerHeight) < 2, links: [...b.querySelectorAll('a')].map((a) => a.getAttribute('href')), text: b.innerText };
      });
      check(hiddenAtTop, `${tag}: bottom bar stays away while the work order is on screen`);
      check(bar.on && bar.links[0] === DONATE && bar.links[1] === TEL && /719\.589\.2230/.test(bar.text), `${tag}: bottom bar holds Donate and Call (${JSON.stringify(bar)})`);
    } else {
      check(!(await page.locator('.bar').isVisible()), `${tag}: no bottom bar above phone width`);
    }

    // Desktop: the work order stays beside the record and never covers it
    if (width >= 1200) {
      await page.evaluate(() => window.scrollTo(0, document.querySelector('#diversions').offsetTop));
      await page.waitForTimeout(200);
      const side = await page.evaluate(() => {
        const o = document.querySelector('.order').getBoundingClientRect();
        const e = document.querySelector('#diversions').getBoundingClientRect();
        const head = document.querySelector('.top').getBoundingClientRect().bottom;
        return { inView: o.top >= head && o.bottom <= window.innerHeight, beside: o.left >= e.right, fits: document.querySelector('.order').scrollHeight <= document.querySelector('.order').clientHeight + 1 };
      });
      check(side.inView && side.beside && side.fits, `${tag}: work order stays beside the record (${JSON.stringify(side)})`);
    }

    // Larger text: no sideways scroll and no overlap in the header
    await page.evaluate(() => { document.documentElement.style.fontSize = '150%'; window.scrollTo(0, 0); });
    await page.waitForTimeout(200);
    const big = await page.evaluate(() => {
      const kids = [...document.querySelector('.top__in').children].filter((el) => el.getBoundingClientRect().width > 0 && getComputedStyle(el).position !== 'absolute').map((el) => el.getBoundingClientRect());
      let overlap = false;
      for (let i = 0; i < kids.length; i++) for (let j = i + 1; j < kids.length; j++) {
        const a = kids[i], b = kids[j];
        if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1) overlap = true;
      }
      return { over: document.documentElement.scrollWidth - window.innerWidth, overlap };
    });
    check(big.over <= 0 && !big.overlap, `${tag}: text at 150% (${JSON.stringify(big)})`);

    check(errors.length === 0, `${tag}: console and network errors (${errors.join('; ')})`);
    await context.close();

    // Reduced motion: both photos side by side (stacked on a phone), each with its caption
    {
      const { context: c2, page: p2 } = await newPage(browser, width, height, { reduce: true });
      const still = await p2.evaluate(() => {
        const a = document.querySelector('.heal__after .heal__frame');
        const b = document.querySelector('.heal__before .heal__frame');
        const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
        const apart = ra.left >= rb.right - 1 || ra.top >= rb.bottom - 1;
        return { apart, clip: getComputedStyle(a).clipPath, line: getComputedStyle(document.querySelector('.heal__line')).display, caps: document.querySelectorAll('.heal figcaption').length };
      });
      check(still.apart && still.clip === 'none' && still.line === 'none' && still.caps === 2, `${tag}: reduced motion shows both photos (${JSON.stringify(still)})`);
      await c2.close();
    }

    // Without JavaScript: section links, actions, and photos are all there
    {
      const { context: c3, page: p3 } = await newPage(browser, width, height, { js: false, reduce: true });
      const plain = await p3.evaluate(() => ({
        nav: [...document.querySelectorAll('.top__nav a')].every((a) => a.getBoundingClientRect().width > 0),
        h1: !!document.querySelector('h1').getBoundingClientRect().width,
        over: document.documentElement.scrollWidth - window.innerWidth,
      }));
      check(plain.nav && plain.h1 && plain.over <= 0, `${tag}: works without JavaScript (${JSON.stringify(plain)})`);
      await c3.close();
    }
  }

  // The same path by keyboard
  {
    const { context, page } = await newPage(browser, 1440, 900);
    // Safari only tabs to links with Option held, unless the user has turned on full keyboard access.
    const TAB = name === 'WebKit' ? 'Alt+Tab' : 'Tab';
    await page.keyboard.press(TAB);
    check((await page.evaluate(() => document.activeElement.className)) === 'skip', `${name} keyboard: skip link comes first`);
    const seen = [];
    let ring = true;
    for (let i = 0; i < 60; i++) {
      await page.keyboard.press(TAB);
      const f = await page.evaluate(() => {
        const a = document.activeElement;
        if (!a || a === document.body) return null;
        const cs = getComputedStyle(a);
        const r = a.getBoundingClientRect();
        const head = document.querySelector('.top').getBoundingClientRect().bottom;
        return { href: a.getAttribute('href'), ring: cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) >= 2, visible: r.bottom > (a.closest('.top') ? 0 : head) && r.top < window.innerHeight };
      });
      if (!f) break;
      seen.push(f.href);
      if (!f.ring || !f.visible) ring = false;
    }
    check(ring, `${name} keyboard: every focused link shows a ring and is on screen`);
    for (const href of ['#work', '#donate', '#landowners', '#volunteer', '#safety', '#contact', DONATE, TEL, MAIL, MAP]) {
      check(seen.includes(href), `${name} keyboard: reaches ${href}`);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.locator('.top__nav a[href="#safety"]').focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(150);
    check((await page.evaluate(() => location.hash)) === '#safety', `${name} keyboard: Enter on River safety`);
    await page.goBack();
    check((await page.evaluate(() => location.hash)) === '', `${name} keyboard: Back`);
    await context.close();
  }
  {
    // Menu by keyboard at 750
    const { context, page } = await newPage(browser, 750, 900);
    await page.locator('.top__menu').focus();
    await page.keyboard.press('Enter');
    check(await page.locator('.top__nav a[href="#volunteer"]').isVisible(), `${name} keyboard: Enter opens Menu`);
    await page.locator('.top__nav a[href="#volunteer"]').focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(150);
    check((await page.evaluate(() => location.hash)) === '#volunteer', `${name} keyboard: Menu link by Enter`);
    await context.close();
  }

  // Sideways scroll and first screen at the other widths
  for (const [width, height] of EXTRA) {
    const { context, page, errors } = await newPage(browser, width, height);
    check((await overflow(page)) <= 0, `${name} ${width}: no sideways scroll`);
    if (width === 1280) {
      const first = await firstScreen(page);
      check(first.h1 && first.lead && first.itemsIn, `${name} 1280x720: headline, plain line, and three actions on the first screen (${JSON.stringify(first)})`);
    }
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(150);
    check((await overflow(page)) <= 0, `${name} ${width}: no sideways scroll at the bottom`);
    const broken = await page.evaluate(() => [...document.querySelectorAll('h1, h2, h3, .btn, .stamp, .row__label')].filter((el) => el.getBoundingClientRect().width && (el.scrollWidth > el.clientWidth + 1 || el.getBoundingClientRect().right > window.innerWidth + 1)).map((el) => el.textContent.trim().slice(0, 30)));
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
