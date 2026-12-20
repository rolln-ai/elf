// From the repo root: timeout 90 node sites/farmtotable/concepts/gpt/screens/shoot.mjs
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';

const file = name => fileURLToPath(new URL(name, import.meta.url));
const entry = new URL('../index.html', import.meta.url).href;
const browser = await chromium.launch({ timeout: 12000 });
const profiles = [
  ['desktop', 1440, 900, 1],
  ['mobile', 390, 844, 2],
  [null, 1024, 768, 1],
  [null, 768, 1024, 1],
  [null, 320, 640, 1],
];

async function settle(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
}

async function capture(page, name, fullPage) {
  const pixels = await page.screenshot({ fullPage, timeout: 12000 });
  // Preserve full color in the opening frames. Index the long reference images.
  await sharp(pixels).png({
    compressionLevel: 9, palette: fullPage, effort: 8, dither: .45,
  }).toFile(file(name + '.png'));
}

try {
  for (const [device, width, height, deviceScaleFactor] of profiles) {
    const page = await browser.newPage({
      viewport: { width, height }, deviceScaleFactor, isMobile: width <= 390,
      hasTouch: width <= 390, reducedMotion: 'no-preference', offline: true,
    });
    const errors = [];
    page.setDefaultTimeout(6000);
    page.on('pageerror', error => errors.push(error.message));
    page.on('requestfailed', req => errors.push(req.url()));
    await page.goto(entry, { waitUntil: 'load' });
    await settle(page);
    if (device) await capture(page, device + '-first', false);
    const layout = await page.evaluate(() => {
      const all = selector => [...document.querySelectorAll(selector)];
      const edges = selector => all(selector).map(node => {
        const box = node.getBoundingClientRect();
        return [Math.round(box.left), Math.round(box.right)];
      });
      return {
        viewport: innerWidth, width: document.documentElement.scrollWidth,
        columns: [...new Set(edges('.grid').map(bounds => bounds.join('..')))],
        headings: all('h1').length,
        words: document.querySelector('main').innerText.trim().split(/\s+/).length,
        targets: all('a,summary').filter(a => a.offsetHeight && (a.offsetHeight < 48 || a.offsetWidth < 48))
          .map(a => a.innerText),
        fonts: [...document.fonts].map(f => f.status),
        actions: edges('.actions .button, .volunteer-link'),
        brandEnd: edges('.identity')[0][1],
        animated: document.getAnimations().map(a => a.animationName),
      };
    });
    console.log(width, layout);
    assert(layout.brandEnd < layout.actions[0][0]);
    assert.equal(width, layout.viewport);
    assert.equal(width, layout.width);
    assert.equal(layout.columns.length, 1);
    assert.equal(layout.headings, 1);
    assert(layout.words < 450);
    assert.deepEqual(layout.targets, []);
    assert(layout.fonts.every(status => status === 'loaded'));
    assert(layout.actions.every(([x, right]) => x >= 0 && right <= width && right - x >= 48));

    if (device) {
      const samples = [];
      for (const selector of ['.tractor', '.reach']) {
        const positions = await page.locator(selector).evaluate(el => {
          const box = el.getBoundingClientRect();
          const top = box.top + scrollY;
          return [Math.max(0, top - innerHeight), top + box.height / 2 - innerHeight / 2];
        });
        for (const top of positions) {
          await page.evaluate(top => scrollTo({ top, behavior: 'instant' }), top);
          await settle(page);
          samples.push(await page.evaluate(() => document.getAnimations().map(a =>
            [a.animationName, Math.round(a.effect.getComputedTiming().progress * 100)])));
        }
      }
      const [start, driven, waiting, passed] = samples.map(values => Object.fromEntries(values));
      if (layout.animated.length) {
        for (const name of ['roll', 'big-wheel', 'small-wheel']) {
          assert(start[name] < driven[name], name);
        }
        assert(waiting.pass < passed.pass);
      }
      console.log('Scroll samples', JSON.stringify(samples));
    }
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await settle(page);
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
    await page.evaluate(async () => {
      const tick = () => new Promise(resolve => requestAnimationFrame(resolve));
      for (let top = 0; top < document.documentElement.scrollHeight; top += innerHeight * .7) {
        scrollTo(0, top);
        await tick();
      }
      await Promise.all([...document.images].map(img => img.decode()));
      scrollTo(0, 0);
    });
    await settle(page);
    if (device) await capture(page, device + '-full', true);

    if (width < 971) {
      const menu = page.locator('.menu');
      await menu.locator('summary').focus();
      await page.keyboard.press('Enter');
      assert.equal(await menu.locator('nav').isVisible(), true);
      await page.keyboard.press('Escape');
      assert.equal(await menu.locator('nav').isVisible(), false);
    }
    for (const [link, hash] of [['.volunteer-link', '#volunteer'], ['.intro .button', '#tractor']]) {
      await page.locator(link).focus();
      await page.keyboard.press('Enter');
      assert.equal(new URL(page.url()).hash, hash);
      assert(await page.locator(hash + ' .button').evaluate(el => {
        const { top, bottom } = el.getBoundingClientRect();
        return top >= 0 && bottom <= innerHeight;
      }), hash + ' primary action must be in view');
    }
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await browser.close();
}
