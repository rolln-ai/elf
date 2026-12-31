import { strict as assert } from 'node:assert';
import { chromium, webkit } from 'playwright';
import { local, settle, widths } from './local.mjs';

const give = 'https://www.coloradogives.org/organization/ColoradoRioGrandeRestorationFoundation';
const email = 'mailto:Info@RioGrandeHeadwaters.org';
const phone = 'tel:7195892230';
const map = 'https://maps.google.com/?q=623+4th+Street,+Alamosa,+CO+81101';
const outside = [
  ['.tasks a', [give, phone, email]],
  ['#work a', ['wet-meadows-restoration', 'wildfire-action-plans', 'rg-boater-safety',
    'farmers-union-canal', 'phase-5', 'alamosa-riverfront', 'conejos-river-partnership']
    .map(path => 'https://riograndeheadwaters.org/' + path)],
  ['#donate a', [give]],
  ['#landowners a', [phone, email]],
  ['#volunteer a', [email, email]],
  ['footer a', [map, phone, email, 'https://elf.rolln.ai/']],
];

async function layout(page, width) {
  await settle(page);
  const errors = await page.evaluate(() => {
    const issues = [];
    if (document.documentElement.scrollWidth > innerWidth) issues.push('page overflow');
    for (const el of document.querySelectorAll('a:not(.skip),button,h1,h2,h3,h4,p')) {
      const {width, height, left, right} = el.getBoundingClientRect();
      if (!height) continue;
      if (el.matches('a,button') && (width < 44 || height < 44)) issues.push('small ' + el.innerText);
      if (left < -0.5 || right > innerWidth + 0.5 || el.scrollWidth > el.clientWidth + 1)
        issues.push('overflow ' + el.innerText);
    }
    for (const group of document.querySelectorAll('.mast, .tasks > div, .intro, .grid, .stretch, .bank, .notice, .credits')) {
      const boxes = [...group.children].map(el => el.getBoundingClientRect()).filter(box => box.width);
      boxes.forEach((box, index) => {
        for (const other of boxes.slice(index + 1)) {
          if (box.left < other.right && box.right > other.left && box.top < other.bottom && box.bottom > other.top)
            issues.push('overlapping children of ' + group.className);
        }
      });
    }
    return issues;
  });
  assert.deepEqual(errors, [], 'Layout at ' + width + 'px ' + errors);
}

// Safari on macOS uses Option+Tab to cycle through links.
function tabKey(page) {
  return process.platform === 'darwin' && page.context().browser().browserType() === webkit ? 'Alt+Tab' : 'Tab';
}

async function activate(page, target, keyboard) {
  if (keyboard) {
    for (let i = 0; i < 32; i++) {
      if (await target.evaluate(el => document.activeElement === el)) break;
      await page.keyboard.press(tabKey(page));
    }
    assert(await target.evaluate(el => document.activeElement === el && el.matches(':focus-visible')), 'keyboard focus');
    await page.keyboard.press('Enter');
  } else {
    await target.click();
  }
  await settle(page);
}

async function routes(page, url, keyboard) {
  const menu = page.locator('#menu');
  for (const name of ['work', 'safety', 'landowners', 'volunteer', 'contact', 'donate']) {
    if (keyboard) { await page.reload(); await settle(page); }
    if (name !== 'donate' && await menu.isVisible()) await activate(page, menu, keyboard);
    await activate(page, page.locator('header [href="#' + name + '"]'), keyboard);
    await page.waitForURL(url + '#' + name);
    await settle(page);
    const y = (await page.locator('#' + name).boundingBox()).y;
    assert(y >= (await page.locator('header').boundingBox()).height - 1 && y < page.viewportSize().height,
      name + ' hidden at ' + y);
    assert(!(await menu.isVisible()) || !(await page.locator('nav').isVisible()));
    await page.goBack();
    await page.waitForURL(url);
    await settle(page);
    assert.equal(await page.evaluate(() => scrollY), 0, 'Back '+name+' keyboard='+keyboard);
  }
}

// Exercise real hit targets without following off-site links or opening local apps.
async function actions(page, keyboard) {
  await page.evaluate(() => {
    window.visits = [];
    document.addEventListener('click', event => {
      const link = event.target.closest('a');
      if (link && !link.getAttribute('href').startsWith('#')) {
        event.preventDefault();
        window.visits.push(link.getAttribute('href'));
      }
    });
  });
  const expected = [];
  const hotline = page.locator('.hotline');
  if (await hotline.isVisible()) {
    await activate(page, hotline, keyboard);
    expected.push(phone);
  }
  for (const [selector, destinations] of outside) {
    const links = page.locator(selector);
    assert.equal(await links.count(), destinations.length);
    for (const [i, href] of destinations.entries()) {
      const link = links.nth(i);
      assert.equal(await link.getAttribute('href'), href);
      if (!keyboard) await link.evaluate(el => el.scrollIntoView({block:'center'}));
      await activate(page, link, keyboard);
      assert(await link.evaluate(el => {
        const r = el.getBoundingClientRect();
        return el.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2));
      }), 'covered ' + href);
      expected.push(href);
    }
  }
  assert.deepEqual(await page.evaluate(() => window.visits), expected);
}

async function motion(page, engine) {
  const channel = page.locator('.current');
  const style = () => channel.evaluate(el => getComputedStyle(el).clipPath);
  const supported = await page.evaluate(() => CSS.supports('animation-timeline: view()') &&
    CSS.supports('view-timeline-inset: 55% 44%'));
  if (engine === 'chrome') assert(supported);
  if (supported) {
    const first = page.locator('.stretch h3').first();
    await page.evaluate(() => window.scrollTo(0, 0));
    await settle(page);
    const start = await style();
    const dim = await first.evaluate(el => getComputedStyle(el).color);
    await page.locator('.course').evaluate(el => el.scrollIntoView({block:'center'}));
    await settle(page);
    assert.notEqual(start, await style(), 'river did not move');
    assert.notEqual(dim, await first.evaluate(el => getComputedStyle(el).color), 'label did not light');
  }
  await page.emulateMedia({reducedMotion:'reduce'});
  await settle(page);
  assert.equal(await style(), 'none');
  assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
}

await local(async url => {
  for (const [engine, type] of [['webkit',webkit], ['chrome',chromium]]) {
    const browser = await type.launch(engine === 'chrome' ? {channel:'chrome'} : {});
    const errors = [];
    try {
      for (const [width, height] of widths) {
        const page = await browser.newPage({viewport:{width, height}});
        page.setDefaultTimeout(4000);
        page.on('pageerror', error => errors.push(error.message));
        page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) });
        await page.goto(url);
        await layout(page, width);
        const bottom = (await page.locator('.tasks').boundingBox());
        if ([1440,1280,750,390].includes(width)) assert(bottom.y + bottom.height <= height, 'put-in ends at ' + (bottom.y + bottom.height));
        assert.match(await page.locator('#safety').innerText(), /no formal portage/);
        assert.equal(await page.locator('h1').count(), 1);
        if (width <= 750) {
          assert(await page.locator('header .button').isVisible());
          assert.equal(await page.locator('.hotline:visible').getAttribute('href'), phone);
        }
        if ([1440,750,390].includes(width)) {
          for (const keyboard of [false, true]) {
            await page.goto(url);
            await routes(page, url, keyboard);
            await actions(page, keyboard);
          }
          await page.goto(url);
          await activate(page, page.locator('.skip'), true);
          await page.waitForURL(url + '#main');
          const follow = page.locator('.intro a');
          if (await follow.isVisible()) {
            await activate(page, follow, false);
            await page.waitForURL(url + '#work');
          }
          await activate(page, page.locator('.brand'), false);
          await page.waitForURL(url + '#top');
          await motion(page, engine);
          if (width <= 750) {
            await page.locator('#menu').click();
            await page.keyboard.press(tabKey(page));
            await page.keyboard.press('Shift+' + tabKey(page));
            assert(await page.locator('#menu:focus').count(), 'Shift+Tab');
            await page.keyboard.press(tabKey(page));
            await page.keyboard.press('Escape');
            assert(await page.locator('#menu:focus').count(), 'return focus');
          }
        }
        await page.close();
        assert.deepEqual(errors, []);
        console.log(engine, width, 'OK, put-in bottom', Math.ceil(bottom.y + bottom.height));
      }
      const page = await browser.newPage();
      await page.goto(url);
      for (const [width, height] of widths) {
        await page.setViewportSize({width,height});
        for (const fontSize of ['150%', '200%', '100%']) {
          await page.evaluate(size => document.documentElement.style.fontSize = size, fontSize);
          await layout(page, width);
        }
        for (const scroll of [0, 64, .5]) {
          await page.evaluate(y => scrollTo(0, y === .5 ? document.body.scrollHeight / 2 : y), scroll);
          await layout(page, width);
        }
      }
      const plain = await browser.newPage({javaScriptEnabled:false,viewport:{width:390,height:844}});
      await plain.goto(url);
      assert(await plain.locator('nav').isVisible());
      assert.equal(await plain.locator('.current').evaluate(el => getComputedStyle(el).clipPath), 'none');
      console.log(engine, 'resize, enlarged text, scroll, and no JS OK');
    } finally {
      await browser.close();
    }
  }
});
