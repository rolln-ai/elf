// From the repo root, run timeout 180 node sites/matthewshouse/concepts/gpt/screens/shoot.mjs
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve } from 'node:path';
import { chromium } from 'playwright';
import sharp from 'sharp';

const folder = import.meta.dirname;
const site = resolve(folder, '..');
const mount = '/concepts/gpt/';
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png',
};
const server = createServer(async (req, res) => {
  try {
    const path = new URL(req.url, 'http://localhost').pathname;
    const file = path.slice(mount.length) || 'index.html';
    if (!path.startsWith(mount) || !types[extname(file)]) throw Error('Unknown asset');
    const bytes = await readFile(resolve(site, file));
    res.writeHead(200, { 'Content-Type': types[extname(file)] });
    res.end(bytes);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise(done => server.listen(0, '127.0.0.1', done));
const origin = 'http://127.0.0.1:' + server.address().port;
const errors = [];
let browser;

async function settle(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
}

async function shoot(page, name, fullPage) {
  const bytes = await page.screenshot({ fullPage, timeout: 25000 });
  const filename = resolve(folder, name + '.png');
  const { size, width, height } = await sharp(bytes).png({ palette: true, colours: 256, dither: .55, effort: 8, compressionLevel: 9 }).toFile(filename);
  console.log(name, width, height, size);
}

async function check(page, width) {
  const layout = await page.evaluate(() => {
    const edges = selector => {
      const box = document.querySelector(selector).getBoundingClientRect();
      return [Math.round(box.x), Math.round(box.right)];
    };
    const phone = document.querySelector('.number').getBoundingClientRect();
    return {
      width: innerWidth, pageWidth: document.documentElement.scrollWidth,
      header: edges('header .grid'), heading: edges('h1'), room: edges('#shelter .scene'),
      programs: edges('.program-intro'), footer: edges('.office'),
      dock: getComputedStyle(document.querySelector('.call-row')).position === 'fixed'
        ? document.querySelector('.call-row').getBoundingClientRect().top : innerHeight,
      call: phone.bottom, schedule: document.querySelector('.helpline p').getBoundingClientRect().bottom,
      short: [...document.querySelectorAll('a, summary, button')].filter(el => el.checkVisibility()
        && el.getBoundingClientRect().height < 47.9).map(el => el.textContent.trim()),
      collisions: [...document.querySelectorAll('a, h1, h2, p, summary')].filter(el =>
        el.checkVisibility() && el.scrollWidth > el.clientWidth + 2).map(el => el.textContent.trim()),
    };
  });
  console.log(width, 'grid', layout.header, 'heading', layout.heading, 'room', layout.room, 'call', Math.round(layout.call), 'note', Math.round(layout.schedule));
  assert.equal(layout.width, width);
  assert(layout.pageWidth <= width);
  assert.equal(layout.header[0], layout.heading[0]);
  for (const item of ['room', 'programs', 'footer']) assert.equal(layout.header[0], layout[item][0]);
  assert(layout.call <= page.viewportSize().height);
  if (width <= 440 || width === 1440) assert(layout.schedule <= layout.dock, 'Shelter note outside first screen');
  const overlap = await page.evaluate(() => {
    const controls = [...document.querySelectorAll('.site-header a, .site-header button, .call-row a')]
      .filter(el => el.checkVisibility()).map(el => el.getBoundingClientRect());
    return controls.some((a, i) => controls.slice(i + 1).some(b =>
      a.top < b.bottom && b.top < a.bottom && a.left < b.right && b.left < a.right));
  });
  assert(!overlap, 'Top actions overlapped');
  assert.deepEqual(layout.short, []);
  assert.deepEqual(layout.collisions, []);
  assert.equal(await page.locator('h1').count(), 1);
  assert.equal(await page.locator('img:not([alt])').count(), 0);
}

async function motion(page) {
  // Sample the illustration, and confirm that its scroll timeline advances.
  for (const selector of ['.coil', '.wheel']) {
    const top = await page.locator(selector).evaluate(el => scrollY + el.getBoundingClientRect().top);
    const states = [];
    for (const point of [.7, .43, .22]) {
      await page.evaluate(({ top, point }) => scrollTo(0, top - innerHeight * point), { top, point });
      await settle(page);
      states.push(await page.locator(selector).evaluate(el => {
        const animation = el.getAnimations()[0];
        return [animation?.effect.getComputedTiming().progress, getComputedStyle(el).transform, getComputedStyle(el).d];
      }));
    }
    console.log(selector, states.map(([progress]) => progress));
    assert(states.every(([progress]) => Number.isFinite(progress)));
    assert(new Set(states.map(state => state.slice(1).join())).size > 1);
  }
  await page.evaluate(() => scrollTo(0, 0));
}

async function loadPage(page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * .7) {
      scrollTo(0, y);
      await new Promise(resolve => requestAnimationFrame(resolve));
      if (getComputedStyle(document.querySelector('.call-row')).position === 'fixed') {
        const number = document.querySelector('.number');
        const box = number.getBoundingClientRect();
        if (!number.contains(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2))) {
          throw Error('Call link covered at ' + scrollY);
        }
      }
    }
    await Promise.all([...document.images].filter(el => el.checkVisibility()).map(img => img.decode()));
    scrollTo(0, 0);
  });
  await settle(page);
}

try {
  browser = await chromium.launch();
  for (const [width, height, scale, label] of [
    [1440, 900, 1, 'desktop'], [390, 844, 2, 'mobile'], [1024, 900, 1], [768, 1024, 1],
    [320, 568, 1], [844, 390, 1], [1280, 800, 1], [375, 667, 1], [360, 640, 1],
    [430, 932, 1], [992, 850, 1], [1185, 900, 1], [1920, 1080, 1],
  ]) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale,
      isMobile: width <= 704, hasTouch: width <= 704, reducedMotion: 'no-preference' });
    page.setDefaultTimeout(8000);
    page.on('pageerror', e => errors.push(String(e)));
    await page.route('**/*', route => {
      if (route.request().url().startsWith(origin + mount)) return route.continue();
      errors.push('External request');
      return route.abort();
    });
    await page.goto(origin + mount);
    await settle(page);
    await check(page, width);
    if (label) await shoot(page, label + '-first', false);
    if (label) await motion(page);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await loadPage(page);
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
    if (label) await shoot(page, label + '-full', true);
    for (const summary of await page.locator('summary').all()) {
      await summary.focus();
      if (!await summary.evaluate(el => el.parentNode.open)) await page.keyboard.press('Enter');
      assert(await summary.evaluate(el => el.parentNode.open));
      await summary.locator('..').locator('a').first().scrollIntoViewIfNeeded();
      await summary.locator('..').locator('img').evaluate(img => img.decode());
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    await page.close();
  }
  assert.deepEqual(errors, []);
} finally {
  await browser?.close();
  server.close();
}
