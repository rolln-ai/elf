// From the repository root, run node sites/respitecare/concepts/gpt-alt/screens/shoot.mjs
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';

const base = new URL('../', import.meta.url);
const local = 'http://localhost/elf/day-12/gpt-alt/';
const browser = await chromium.launch();

async function capture(page, name, fullPage = false) {
  const path = fileURLToPath(new URL(name + '.png', import.meta.url));
  const raw = await page.screenshot({ fullPage, scale: fullPage ? 'css' : 'device' });
  const settings = name === 'desktop-full'
    ? { palette: true, colours: 256, dither: .9, effort: 8 }
    : { adaptiveFiltering: true };
  const info = await sharp(raw).png({ ...settings, compressionLevel: 9 }).toFile(path);
  console.log(name, info.width, info.height, info.size);
}

async function checkPage(page) {
  const report = await page.evaluate(() => {
    const all = selector => [...document.querySelectorAll(selector)];
    const bounds = element => element.getBoundingClientRect();
    const reference = bounds(document.querySelector('.intro'));
    const aligned = all('.grid, .day, .landscape').every(element => {
      const rect = bounds(element);
      return Math.abs(rect.left - reference.left) < 1 && Math.abs(rect.right - reference.right) < 1;
    });
    const flush = all('.photo').every(photo => {
      const rect = bounds(photo);
      return rect.left === 0 && rect.right === innerWidth &&
        Math.abs(rect.bottom - bounds(photo.nextElementSibling).top) < 1;
    });
    return {
      width: innerWidth, height: document.documentElement.scrollHeight,
      words: document.body.innerText.trim().split(/\s+/).length,
      fits: document.documentElement.scrollWidth <= innerWidth,
      aligned, flush, h1: all('h1').length, alt: all('img').every(image => image.alt),
      jumps: all('.day a').every(link => document.querySelector(link.hash)),
      links: all('a').map(a => a.getAttribute('href')),
    };
  });
  const { links, ...layout } = report;
  console.log(layout);
  assert.ok(layout.aligned && layout.flush && layout.fits && layout.alt && layout.jumps);
  assert.ok(layout.h1 === 1 && layout.words < 450);
  const paths = ['donatenow', 'new-families', 'volunteer', 'specialized-care', 'activities',
    'programs', 'our-home', 'f-a-q', 'family-portal', 'apply', 'scheduling'];
  for (const link of [...paths.map(path => 'https://respitecareinc.org/' + path),
    'tel:+19702079435', 'https://calendly.com/respitecareinc/tours', 'https://elf.rolln.ai/']) {
    assert.ok(links.includes(link), link);
  }
}

async function checkControls(page) {
  const menu = page.locator('summary');
  if (await menu.isVisible()) {
    await menu.focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Tab');
    assert.ok(await page.locator('.menu nav a:focus-visible').isVisible());
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.keyboard.press('Escape');
    assert.ok(await page.locator('summary:focus-visible').isVisible());
    assert.ok(await page.locator('.menu nav').isHidden());
  }
  for (const link of await page.locator('.day a').all()) {
    await link.focus();
    await page.keyboard.press('Enter');
    assert.equal(new URL(page.url()).hash, await link.getAttribute('href'));
  }
  await page.locator('.back').focus();
  await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(() => scrollY), 0);
}

async function checkMotion(page) {
  const samples = await page.evaluate(async () => {
    const frame = () => new Promise(requestAnimationFrame);
    const readings = [];
    for (const panel of document.querySelectorAll('#morning .caption, #afternoon .caption, #evening .caption')) {
      const colors = [];
      for (const position of [.95, .5, .1]) {
        scrollBy(0, panel.getBoundingClientRect().top - innerHeight * position);
        await frame();
        await frame();
        colors.push(getComputedStyle(panel).backgroundColor);
      }
      readings.push(colors);
    }
    return readings;
  });
  console.log('Daylight', samples);
  for (const colors of samples) assert.equal(new Set(colors).size, 3);
}

async function loadFullPage(page) {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.evaluate(async () => {
    const frame = () => new Promise(requestAnimationFrame);
    scrollTo(0, 0);
    while (scrollY + innerHeight < document.documentElement.scrollHeight - 1) {
      scrollBy(0, innerHeight * .75);
      await frame();
    }
    await Promise.all([...document.images].map(image => image.decode()));
    scrollTo(0, 0);
    await frame();
  });
  assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
}

try {
  for (const [width, height, deviceScaleFactor, name] of [
    [1440, 900, 1, 'desktop'], [1280, 800, 1], [1024, 768, 1], [768, 1024, 1],
    [390, 844, 2, 'mobile'], [320, 640, 1],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height }, deviceScaleFactor, isMobile: width < 768,
      hasTouch: width < 768, reducedMotion: 'no-preference',
    });
    // Fulfill local files at a nested path without starting a server or contacting any site.
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.route('**/*', route => {
      const url = route.request().url();
      if (!url.startsWith(local)) {
        errors.push(url);
        return route.abort();
      }
      const path = fileURLToPath(new URL(url.slice(local.length) || 'index.html', base));
      return route.fulfill({ path });
    });
    await page.goto(local);
    await page.evaluate(() => document.fonts.ready);
    await checkPage(page);
    if (name) await capture(page, name + '-first');
    await checkControls(page);
    await checkMotion(page);
    await loadFullPage(page);
    if (name) await capture(page, name + '-full', true);
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await browser.close();
}
