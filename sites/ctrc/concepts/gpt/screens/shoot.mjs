import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const sharp = require('sharp');
const pageURL = new URL('../index.html', import.meta.url).href;
const output = name => fileURLToPath(new URL(name + '.png', import.meta.url));
const browser = await chromium.launch();
const sizes = [
  [1440, 900, 'desktop'], [390, 844, 'mobile'], [1280, 720], [1440, 1110],
  [1366, 768], [1024, 768], [768, 1024], [820, 900], [320, 640], [375, 812],
];

async function save(page, name, fullPage = false) {
  const png = await page.screenshot({ fullPage, timeout: 20000 });
  // Use an indexed PNG for the long captures to keep the prototype portable.
  await writeFile(output(name), fullPage
    ? await sharp(png).png({ palette: true, effort: 5, dither: 0.5 }).toBuffer()
    : png);
}

async function checkContrast(page) {
  const failures = await page.evaluate(() => {
    const luminance = color => color.match(/[0-9.]+/g).slice(0, 3).reduce((sum, c, i) => {
      const s = Number(c) / 255;
      return sum + [.2126, .7152, .0722][i] * (s <= .04045 ? s / 12.92 : ((s + .055) / 1.055) ** 2.4);
    }, .05);
    const issues = [];
    for (const el of document.querySelectorAll('body *')) {
      if (!el.getClientRects().length || ![...el.childNodes].some(node => node.nodeType === 3 && node.textContent.trim())) continue;
      let surface = el;
      while (getComputedStyle(surface).backgroundColor === 'rgba(0, 0, 0, 0)') surface = surface.parentElement;
      const a = luminance(getComputedStyle(el).color);
      const b = luminance(getComputedStyle(surface).backgroundColor);
      if (Math.max(a, b) / Math.min(a, b) < 4.5) issues.push(el.textContent);
    }
    return issues;
  });
  assert.deepEqual(failures, []);
}

try {
  for (const [width, height, name] of sizes) {
    const page = await browser.newPage({
      viewport: { width, height }, deviceScaleFactor: name === 'mobile' ? 2 : 1,
      isMobile: width <= 440, hasTouch: width <= 440, reducedMotion: 'no-preference'
    });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('request', req => { if (!req.url().startsWith('file:')) errors.push(req.url()); });
    await page.goto(pageURL);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await document.querySelector('.moment img').decode();
    });
    const metrics = await page.evaluate(() => {
      const rect = node => node.getBoundingClientRect();
      const photo = rect(document.querySelector('.moment'));
      const links = [...document.querySelectorAll('a')].filter(a => a.getClientRects().length);
      return {
        overflow: document.documentElement.scrollWidth - innerWidth,
        headline: Math.round(rect(document.querySelector('h1')).height),
        photoTop: Math.round(photo.y),
        smile: Math.round(photo.y + photo.width * .26),
        words: document.querySelector('main').innerText.trim().split(/\s+/).length,
        small: links.filter(a => rect(a).height < 48 || rect(a).width < 48).map(a => a.outerHTML),
        nav: [...document.querySelectorAll('nav .actions a, .paths a:first-child')].every(a => rect(a).height && rect(a).bottom < innerHeight),
        broken: [...document.querySelectorAll('a[href^="#"]')].filter(a => !document.querySelector(a.hash)).length
      };
    });
    console.log(width, height, JSON.stringify(metrics));
    assert.equal(metrics.overflow, 0);
    assert.equal(metrics.nav, true);
    assert.equal(metrics.broken, 0);
    assert.deepEqual(metrics.small, []);
    await checkContrast(page);
    if (name) await save(page, name + '-first');
    else if (process.env.REVIEW && [1440, 1280, 768, 1024].includes(width)) await save(page, 'check-' + width);
    if (process.env.REVIEW && [768, 1024, 1440].includes(width) && height !== 1110) {
      await page.locator('.lesson').evaluate(img => img.decode());
      await page.locator('.ride').screenshot({path: output('check-programs-' + width)});
    }
    if (width === 1440 && height === 900) {
      for (const selector of ['.moment', '.faces', '.celebrate']) {
        await page.locator(selector).evaluate(el => el.scrollIntoView({block: 'center'}));
        await page.waitForTimeout(90);
        if (process.env.REVIEW) await save(page, 'check-' + selector.slice(1));
      }
    }
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.evaluate(async () => {
      for (let top = 0; top < document.documentElement.scrollHeight; top += innerHeight * .7) {
        scrollTo(0, top);
        await new Promise(r => requestAnimationFrame(r));
      }
      await Promise.all([...document.images].map(img => img.decode()));
      scrollTo(0, 0);
      await new Promise(r => requestAnimationFrame(r));
    });
    assert.deepEqual(errors, []);
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
    if (name) await save(page, name + '-full', true);
    if (name) {
      await page.keyboard.press('Tab');
      assert.equal(await page.evaluate(() => document.activeElement.className), 'skip');
      await page.keyboard.press('Enter');
      await page.keyboard.press('Tab');
      assert.equal(await page.evaluate(() => document.activeElement.textContent.trim()), 'Dakota’s story');
      for (const selector of ['nav .outline', 'nav .gift', '.primary .button']) {
        await page.locator(selector).hover();
        await checkContrast(page);
      }
    }
    await page.close();
  }
} finally {
  await browser.close();
}
