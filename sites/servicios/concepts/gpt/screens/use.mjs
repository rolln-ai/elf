import assert from 'node:assert/strict';
import { chromium, webkit } from 'playwright';
import { local, settle } from './local.mjs';

const targets = {
  'nav > .call': 'tel:3034585851',
  'nav > a[lang]': 'https://serviciosdelaraza.org/es/',
  '#victim a:first-of-type': 'tel:3039535930',
  '#victim a:last-of-type': 'https://www.google.com/',
  'nav > .button': 'https://www.coloradogives.org/organization/serviciosdelaraza',
  'nav > a[href*="forms.gle"]': 'https://forms.gle/yDJASqVmic8hmTnm8',
};
const sizes = [[1440, 900], [1280, 720], [1024, 800], [768, 900], [750, 900], [390, 844], [320, 720]];

async function geometry(page, first = false) {
  const errors = await page.evaluate(first => {
    const errors = [];
    if (document.documentElement.scrollWidth > innerWidth) errors.push('overflow');
    if (document.querySelectorAll('h1').length !== 1) errors.push('headline');
    if (first) {
      for (const selector of ['h1', '.headline p', '.lead p', '.start a', 'nav > a', 'summary']) {
        for (const element of document.querySelectorAll(selector)) {
          const r = element.getBoundingClientRect();
          if (r.bottom > innerHeight || r.top < 0 || r.width === 0) errors.push(selector + ' below fold');
        }
      }
    }
    for (const el of document.querySelectorAll('a, summary, h1, h2, h3, p, .row > div')) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || el.matches('.skip, details:not([open]) .links a')) continue;
      if (el.matches('a,summary') && (r.height < 44 || r.width < 44)) errors.push('tiny ' + el.outerHTML.slice(0,90));
      if (r.x < -1 || r.right > innerWidth + 1 || el.scrollWidth > el.clientWidth + 1) errors.push('spill ' + el.innerText);
      for (const text of el.childNodes) {
        if (text.nodeType !== Node.TEXT_NODE) continue;
        for (const word of text.data.matchAll(/[\p{L}\d]+/gu)) {
          const range = new Range();
          range.setStart(text, word.index);
          range.setEnd(text, word.index + word[0].length);
          if (range.getBoundingClientRect().height > 1.75 * parseFloat(getComputedStyle(el).fontSize)) errors.push('split ' + word[0]);
        }
      }
    }
    return errors;
  }, first);
  assert.deepEqual(errors, [], JSON.stringify([page.viewportSize(), errors]));
}

async function checkTarget(locator) {
  const covered = await locator.evaluate(el => {
    const r = el.getBoundingClientRect();
    const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
    return el.contains(hit) ? '' : el.outerHTML.slice(0, 130) + ' covered by ' + hit?.outerHTML.slice(0, 90);
  });
  assert.equal(covered, '');
}

async function follow(page, hash, keyboard = false) {
  const start = page.url();
  const menu = page.locator('summary');
  const link = page.locator('.links a[href="' + hash + '"]');
  if (keyboard) {
    await menu.focus();
    await page.keyboard.press('Enter');
    await tabTo(page, link);
    await page.keyboard.press('Enter');
  } else {
    await menu.click();
    await geometry(page);
    await link.click();
  }
  await page.waitForURL('**/' + hash);
  await settle(page);
  assert.equal(await page.locator('details').getAttribute('open'), null);
  const rect = await page.locator(hash).boundingBox();
  assert.ok(rect.y >= (await page.locator('header').boundingBox()).height - 1 && rect.y < page.viewportSize().height - 5, hash + ' covered ' + JSON.stringify(rect));
  await page.goBack();
  await page.waitForURL(start);
  await settle(page);
}

async function tabTo(page, target) {
  for (let n = 0; n < 80; n++) {
    if (await target.evaluate(el => el === document.activeElement)) {
      await checkTarget(target);
      return;
    }
    // WebKit on macOS uses Option+Tab to include links.
    await page.keyboard.press(page.context().browser().browserType() === webkit ? 'Alt+Tab' : 'Tab');
  }
  throw new Error('Unable to Tab to ' + await target.innerText());
}

async function exercise(page, engine) {
  assert.match(await page.locator('#clothing').innerText(), /Monday, 10:00 AM to 11:30 AM\s+Tuesday and Wednesday, 2:00 PM to 3:30 PM/);
  assert.match(await page.locator('#testing').innerText(), /Denver, Wednesdays, 1 to 5 PM\s+Pueblo, Mondays, 1 to 5 PM/);
  assert.match(await page.locator('#victim').innerText(), /24\/7 Crisis Line\s+303\.953\.5930\s+Quick exit/);
  assert.equal(await page.locator('#places a[href*="maps"]').count(), 5);
  assert.equal(await page.locator('#volunteer a').getAttribute('href'), targets['nav > a[href*="forms.gle"]']);
  assert.equal(await page.locator('#donate a').getAttribute('href'), targets['nav > .button']);
  for (const [selector, href] of Object.entries(targets)) assert.equal(await page.locator(selector).getAttribute('href'), href);
  const anchors = await page.locator('.links a[href^="#"]').evaluateAll(items => items.map(a => a.hash));
  for (const anchor of anchors) await follow(page, anchor);
  await page.locator('.skip').focus();
  await page.keyboard.press('Enter');
  await page.waitForURL('**/#help');
  await page.locator('.brand').click();
  await page.waitForURL('**/#top');
  await page.locator('.start a[href="#help"]').click();
  await page.waitForURL('**/#help');
  await page.locator('footer a[href="#top"]').click();
  await page.waitForURL('**/#top');
  await page.locator('nav > a[href="#help"]').click();
  await page.waitForURL('**/#help');
  await page.locator('.print a').click();
  await page.waitForURL('**/#places');
  await page.goBack();
  await page.goBack();
  await page.locator('summary').click();
  await page.keyboard.press('Escape');
  assert.ok(await page.locator('summary').evaluate(el => document.activeElement === el));
  // Record activation without sending requests, opening forms, or placing calls.
  await page.evaluate(() => {
    window.actions = [];
    document.addEventListener('click', e => {
      const a = e.target.closest('a');
      if (!a || a.getAttribute('href').startsWith('#')) return;
      e.preventDefault();
      window.actions.push(a.getAttribute('href'));
    }, true);
  });
  for (const el of await page.locator('a:not([href^="#"])').all()) {
    if (!(await el.isVisible())) await page.locator('summary').click();
    const href = await el.getAttribute('href');
    await el.click();
    assert.equal(await page.evaluate(() => window.actions.at(-1)), href);
  }
  for (const el of await page.locator('a[href^="#"]:not(.links a, .skip), summary').all()) {
    await el.evaluate(el => el.scrollIntoView({block: 'center'}));
    await checkTarget(el);
  }
  if (page.viewportSize().width === 390) {
    await page.evaluate(() => scrollTo(0,0));
    for (const anchor of anchors) await follow(page, anchor, true);
    await page.locator('.brand').focus();
    for (const selector of ['nav > .call','nav > a[lang]','nav > a[href*="forms.gle"]','nav > .button','#victim a:first-of-type','#victim a:last-of-type']) {
      await tabTo(page, page.locator(selector));
      await page.keyboard.press('Enter');
      assert.equal(await page.evaluate(() => window.actions.at(-1)), targets[selector]);
    }
  }
  await page.evaluate(() => scrollTo(0,0));
  if (engine === chromium) {
    const states = new Set();
    for (const y of [0.84, 0.70, 0.35]) {
      await page.locator('.print').evaluate((el,y) => scrollBy(0, el.getBoundingClientRect().top - innerHeight * y), y);
      await settle(page);
      states.add(await page.locator('.print').evaluate(el => getComputedStyle(el, '::before').clipPath));
    }
    assert.equal(states.size, 3);
  }
  await page.emulateMedia({reducedMotion: 'reduce'});
  await settle(page);
  assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
  await geometry(page);
}

await local(async url => {
  console.log('Local review', url);
  for (const engine of [chromium, webkit]) {
    const browser = await engine.launch(engine === chromium ? {channel:'chrome'} : {});
    const errors = [];
    try {
      for (const [width, height] of sizes) {
        const page = await browser.newPage({ viewport: {width: 900, height} });
        page.setDefaultTimeout(4000);
        page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
        page.on('pageerror', err => errors.push(err.message));
        await page.goto(url);
        await settle(page);
        await page.setViewportSize({width, height});
        await settle(page);
        await geometry(page, [1440,1280,750,390].includes(width));
        for (const y of [36, 'middle', 0]) {
          await page.evaluate(y => scrollTo(0, y === 'middle' ? document.body.scrollHeight / 2 : y), y);
          await settle(page);
          await geometry(page);
        }
        const interactive = [1440,750,390].includes(width);
        if (interactive) await exercise(page, engine);
        for (const scale of [150, 200]) {
          await page.evaluate(n => document.documentElement.style.fontSize = n + "%", scale);
          await settle(page);
          assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, "Text zoom " + scale + "% at " + width);
        }
        await page.close();
        assert.deepEqual(errors, []);
        console.log(engine.name(), width, interactive ? 'layout, paths, targets, and motion OK' : 'layout OK');
      }
      const plain = await browser.newPage({javaScriptEnabled:false, viewport:{width:390,height:844}});
      await plain.goto(url);
      assert.equal(await plain.locator('.print').evaluate(el => getComputedStyle(el, '::before').clipPath), 'none');
      await plain.locator('nav > a[href="#help"]').click();
      await plain.waitForURL('**/#help');
      console.log(engine.name(), 'no JS OK');
    } finally { await browser.close(); }
  }
});
