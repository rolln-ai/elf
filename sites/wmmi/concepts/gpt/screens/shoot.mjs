import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';

const file = path => fileURLToPath(new URL(path, import.meta.url));
const inspect = process.argv.includes('--inspect');
const browser = await chromium.launch({ timeout: 15000 });
const base = 'https://prototype.invalid/museum/concepts/gpt/';
const errors = [];
async function view(width, height, name, mobile = false) {
  const page = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: mobile ? 2 : 1,
    isMobile: mobile, hasTouch: mobile, reducedMotion: 'no-preference',
  });
  page.setDefaultTimeout(6000);
  page.on('pageerror', error => errors.push(error.message));
  // A nested static origin with no listening port and no external requests.
  await page.route('**/*', async route => {
    const url = route.request().url();
    if (!url.startsWith(base)) {
      errors.push(url);
      return route.abort();
    }
    const path = url.slice(base.length) || 'index.html';
    return route.fulfill({ path: file('../' + path) });
  });
  await page.goto(base);
  await page.evaluate(() => document.fonts.ready);
  const settle = async () => page.evaluate(async () => {
    const visible = Array.from(document.images).filter(img => {
      const bounds = img.getBoundingClientRect();
      return !img.closest('details:not([open])') && bounds.width && bounds.top < innerHeight && bounds.bottom > 0;
    });
    await Promise.all(visible.map(img => img.decode()));
    await new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)));
  });
  await settle();
  const capture = async (tag, fullPage = false) => {
    await settle();
    const buffer = await page.screenshot({ fullPage, type: 'png' });
    const path = file(name + '-' + tag + '.png');
    if (tag === 'full') {
      await sharp(buffer).png({ palette: true, effort: 6, dither: .65 }).toFile(path);
    } else {
      await sharp(buffer).png({ compressionLevel: 8 }).toFile(path);
    }
  };
  const measure = async () => {
    const result = await page.evaluate(() => {
      const rect = el => {
        const {x,y,width,height} = el.getBoundingClientRect();
        return [x,y,width,height].map(Math.round);
      };
      return {
        width: innerWidth, scrollWidth: document.documentElement.scrollWidth,
        height: document.documentElement.scrollHeight,
        frames: [...document.querySelectorAll('.frame')].map(el => rect(el)[0]),
        heading: rect(document.querySelector('h1')),
        trips: rect(document.querySelector('.trips')),
        small: [...document.querySelectorAll('a,button,summary,input')].filter(el =>
          !el.closest("details:not([open]) .viewer") && el.offsetWidth && (el.offsetHeight < 48 || el.offsetWidth < 48)).map(el => el.outerHTML.slice(0,80))
      };
    });
    console.log(name, result);
    if (result.scrollWidth > result.width || result.small.length) errors.push(result);
    assert.equal(new Set(result.frames).size, 1);
    if (width >= 375) assert.ok(result.trips[1] + result.trips[3] <= height);
  };
  await measure();
  const primary = ['desktop','mobile'].includes(name);
  if (primary) await capture('first');
  else if (inspect) await capture('check');
  if (inspect) {
    const viewer = page.locator('details[open] .viewer');
    const box = await viewer.boundingBox();
    const positions = [];
    for (const fraction of [.22, .5, .78]) {
      await page.evaluate(y => scrollTo(0, y), box.y + box.height * fraction - height * (1 - fraction));
      await settle();
      positions.push(await viewer.locator('.optic').evaluate(el => getComputedStyle(el).getPropertyValue('--sight')));
      if (primary) await capture('lens' + fraction * 100);
    }
    console.log('Lens positions', positions);
    assert.ok(parseFloat(positions[0]) < 45 && parseFloat(positions[2]) > 55);
    await page.evaluate(() => scrollTo(0, 0));
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (let y = 0; y < await page.evaluate(() => document.documentElement.scrollHeight); y += Math.floor(height * .72)) {
    await page.evaluate(y => scrollTo(0, y), y);
    await settle();
  }
  await page.evaluate(() => scrollTo(0, 0));
  assert.equal(await page.locator('details[open] .optic').evaluate(el => getComputedStyle(el).animationName), 'none');
  if (primary) await capture('full', true);
  else if (inspect) await capture('layout', true);
  await page.locator('.enlarge').click();
  assert.ok(await page.locator('#photo').isVisible());
  await page.keyboard.press('Escape');
  const compact = await page.locator('.menu').isVisible();
  if (compact) await page.locator('.menu').click();
  await page.locator(compact ? '#navigation [data-visit]' : '.primary [data-visit]').click();
  assert.ok(await page.locator('#visit').isVisible());
  if (inspect && primary) await capture('visit');
  await page.keyboard.press('Escape');
  for (const summary of await page.locator('summary').all()) {
    await summary.focus();
    if (!await summary.evaluate(el => el.parentElement.open)) await page.keyboard.press('Enter');
    await settle();
    const current = page.locator('details[open]');
    assert.equal(await current.count(), 1);
    const slider = current.locator('input');
    if (inspect && primary) {
      await current.locator('.viewer').evaluate(el => el.scrollIntoView({ block: 'center' }));
      await capture('exhibit' + await current.evaluate(el => [...el.parentElement.children].indexOf(el)));
    }
    await slider.focus();
    await page.keyboard.press('ArrowRight');
    assert.equal(await slider.inputValue(), '41');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Space');
    assert.ok(await slider.isHidden());
    await page.keyboard.press('Space');
    assert.ok(await slider.isVisible());
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }
  if (primary) {
    const range = page.locator('details[open] input');
    const box = await range.boundingBox();
    if (mobile) await page.touchscreen.tap(box.x + box.width * .82, box.y + box.height / 2);
    else await page.mouse.click(box.x + box.width * .82, box.y + box.height / 2);
    assert.ok(Number(await range.inputValue()) > 60);
  }
  await page.close();
}
try {
  await view(1440, 900, 'desktop');
  await view(390, 844, 'mobile', true);
  await view(1440, 1110, 'tall');
  await view(1024, 768, 'tablet');
  await view(768, 1024, 'portrait');
  if (inspect) for (const w of [320,360,375,414,560,760,1000,1151,1280]) await view(w, 900, 'test' + w);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
