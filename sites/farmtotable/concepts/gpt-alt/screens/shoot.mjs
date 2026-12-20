// From the repository root, run with a foreground deadline.
// timeout 90s node sites/farmtotable/concepts/gpt-alt/screens/shoot.mjs
import { chromium } from 'playwright';
import sharp from 'sharp';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const dir = new URL('../', import.meta.url);
const prefix = '/day20/gpt-alt/';
const types = { html: 'text/html', css: 'text/css', js: 'text/javascript', woff2: 'font/woff2', webp: 'image/webp', png: 'image/png' };
const server = createServer(async (req, res) => {
  try {
    const path = new URL(req.url, 'http://localhost').pathname;
    if (!path.startsWith(prefix)) throw Error();
    const file = path.slice(prefix.length) || 'index.html';
    const type = types[file.split('.').pop()];
    if (!type || !/^(assets\/)?[\w.-]+$/.test(file)) throw Error();
    const bytes = await readFile(new URL(file, dir));
    res.writeHead(200, { 'Content-Type': type }).end(bytes);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const origin = 'http://127.0.0.1:' + server.address().port;

const settle = page => page.evaluate(async () => {
  await document.fonts.ready;
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
});

async function capture(page, name, fullPage = false) {
  const bytes = await page.screenshot({ fullPage, timeout: 12000 });
  const out = fileURLToPath(new URL(name + '.png', import.meta.url));
  await sharp(bytes).png({ compressionLevel: 9, palette: fullPage, effort: 8, dither: .45 }).toFile(out);
}

async function check(page, width) {
  const summary = await page.evaluate(() => {
    const all = selector => Array.from(document.querySelectorAll(selector));
    const bounds = node => {
      const box = node.getBoundingClientRect();
      return [box.left, box.right].map(Math.round);
    };
    const containers = all('.wrap');
    const [left, right] = bounds(containers[0]);
    const gap = parseFloat(getComputedStyle(containers[0]).columnGap);
    const step = (right - left + gap) / 12;
    const offGrid = all('.story, .shot, .intro, .panorama, .join, .shifts, .signoff, .address, footer nav').filter(node =>
      bounds(node).some((edge, i) => {
        const col = (edge - left + i * gap) / step;
        return Math.abs(col - Math.round(col)) * step > 1.5;
      })).map(node => node.className || node.tagName);
    return {
      width: document.documentElement.scrollWidth,
      edges: [...new Set(containers.map(node => bounds(node).join('..')))],
      offGrid,
      targets: all('a,button').filter(a => a.offsetWidth && (a.offsetHeight < 48 || a.offsetWidth < 48)).map(a => a.textContent),
      heading: all('h1').length,
      overflows: all('h1 span, main h2, .signoff').filter(el => el.scrollWidth > el.clientWidth + 1).map(el => el.innerText),
      words: document.querySelector('main').innerText.trim().split(/\s+/).length,
      bottom: Math.round(document.querySelector('.intro').getBoundingClientRect().bottom),
      menuWrap: document.querySelector('.actions').offsetHeight > 65,
      brandEnd: bounds(document.querySelector('.brand'))[1],
      actionsStart: bounds(document.querySelector('.actions'))[0],
      badImages: all('img:not([alt])').length,
      fonts: Array.from(document.fonts).map(font => font.status),
    };
  });
  console.log(width, summary);
  assert.equal(summary.width, width);
  assert.equal(summary.edges.length, 1);
  assert.deepEqual(summary.offGrid, []);
  assert.equal(summary.heading, 1);
  assert.equal(summary.badImages, 0);
  assert.equal(summary.menuWrap, false);
  assert(summary.words <= 450);
  assert(summary.brandEnd < summary.actionsStart);
  assert(summary.fonts.every(f => f === 'loaded'));
  assert.deepEqual(summary.targets, []);
  assert.deepEqual(summary.overflows, []);
  if (width === 390) assert(summary.bottom <= 844);
}

async function interactions(page) {
  await page.keyboard.press('Tab');
  assert(await page.locator('.skip').evaluate(a => a.matches(':focus-visible')));
  const menu = page.locator('#toggle');
  if (await menu.isVisible()) {
    await menu.focus();
    await page.keyboard.press('Enter');
    assert(await page.locator('#links').isVisible());
    await page.keyboard.press('Escape');
    assert(await page.locator('#links').isHidden());
    assert(await menu.evaluate(button => button === document.activeElement));
  }
  for (const link of ['.actions [href="#volunteer"]', '.cover-links [href="#tractor"]']) {
    const anchor = page.locator(link);
    await anchor.focus();
    await page.keyboard.press('Enter');
    const target = await anchor.getAttribute('href');
    assert.equal(new URL(page.url()).hash, target);
    const action = page.locator(target + ' .button');
    assert(await action.evaluate(a => {
      const rect = a.getBoundingClientRect();
      return rect.top >= 0 && rect.bottom <= innerHeight;
    }), 'The action should be in view after following ' + target);
  }
  for (const shot of await page.locator('.press').all()) {
    const top = await shot.evaluate(el => el.getBoundingClientRect().top + scrollY - innerHeight);
    const samples = [];
    for (const offset of [0, .35, .9]) {
      await page.evaluate(([top, amount]) => scrollTo(0, top + innerHeight * amount), [top, offset]);
      await settle(page);
      samples.push(await shot.evaluate(el => el.getAnimations({subtree:true})[0]?.effect.getComputedTiming().progress));
    }
    console.log('Print pass', samples);
    assert(samples[0] < samples[1] && samples[1] < samples[2]);
  }
}

let browser;
try {
  browser = await chromium.launch({ timeout: 15000 });
  for (const [width, height, deviceScaleFactor, name] of [
    [1440, 900, 1, 'desktop'], [390, 844, 2, 'mobile'],
    [1280, 800, 1], [1024, 768, 1], [768, 1024, 1], [320, 640, 1],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height }, deviceScaleFactor, isMobile: width < 600, hasTouch: width < 600,
      reducedMotion: 'no-preference',
    });
    page.setDefaultTimeout(6000);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('requestfailed', req => errors.push(req.url()));
    await page.route('**/*', route => route.request().url().startsWith(origin + '/') ? route.continue() : route.abort());
    await page.goto(origin + prefix);
    await settle(page);
    if (name) await capture(page, name + '-first');
    await check(page, width);
    await interactions(page);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * .7) {
        scrollTo(0, y);
        await new Promise(resolve => requestAnimationFrame(resolve));
      }
      await Promise.all(Array.from(document.images, img => img.decode()));
      scrollTo(0, 0);
    });
    await settle(page);
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
    assert.deepEqual(errors, []);
    if (name) await capture(page, name + '-full', true);
    await page.close();
  }
} finally {
  await browser?.close();
  server.close();
}
