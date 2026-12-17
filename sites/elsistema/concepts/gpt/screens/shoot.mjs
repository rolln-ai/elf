// From the repo root: node sites/elsistema/concepts/gpt/screens/shoot.mjs
import { chromium } from 'playwright';
import sharp from 'sharp';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const base = new URL('../', import.meta.url);
const prefix = '/day-17/concepts/gpt/';
const types = {
  html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml',
  webp: 'image/webp', png: 'image/png', woff2: 'font/woff2',
};
const server = createServer(async (req, res) => {
  try {
    const route = new URL(req.url, 'http://localhost').pathname;
    const path = route.slice(prefix.length) || 'index.html';
    if (!route.startsWith(prefix) || !/^(index\.html|style\.css|home\.js|assets\/[\w.-]+)$/.test(path)) {
      return res.writeHead(404).end();
    }
    const file = await readFile(new URL(path, base));
    res.writeHead(200, { 'Content-Type': types[path.split('.').at(-1)] }).end(file);
  } catch { res.writeHead(404).end(); }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const origin = 'http://127.0.0.1:' + server.address().port;
const browser = await chromium.launch();
const frames = [
  ['desktop', 1440, 900, 1], ['mobile', 390, 844, 2], [null, 1024, 850, 1], [null, 768, 1024, 1],
  [null, 375, 667, 1], [null, 320, 568, 1],
];
try {
  for (const [name, width, height, deviceScaleFactor] of frames) {
    const page = await browser.newPage({
      viewport: { width, height }, deviceScaleFactor, isMobile: width <= 390,
      hasTouch: width <= 390, reducedMotion: 'no-preference',
    });
    const failures = [];
    page.on('pageerror', error => failures.push(error.message));
    page.on('response', response => { if (!response.ok()) failures.push(response.url()); });
    await page.route('**/*', route => {
      if (new URL(route.request().url()).origin === origin) return route.continue();
      failures.push(route.request().url());
      return route.abort();
    });
    await page.goto(origin + prefix);
    await page.evaluate(() => document.fonts.ready);
    const sizes = await page.evaluate(() => ({
      width: innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      height: document.documentElement.scrollHeight,
      formsBottom: document.querySelector('#enroll').getBoundingClientRect().bottom,
      words: document.body.innerText.split(/\s+/).length,
    }));
    console.log(sizes);
    assert.equal(sizes.width, width);
    assert.ok(sizes.scrollWidth <= width);
    assert.ok(sizes.formsBottom <= height);
    assert.ok(sizes.words < 450);
    assert.equal(await page.locator('h1').count(), 1);
    assert.equal(await page.locator('img:not([alt])').count(), 0);
    assert.equal(await page.locator('a[lang=es]').count(), 1);
    const smallTargets = await page.evaluate(() => [...document.querySelectorAll('a, button, summary')].filter(el => {
      const rect = el.getBoundingClientRect();
      return el.checkVisibility() && (rect.width < 48 || rect.height < 48);
    }).map(el => el.textContent));
    assert.deepEqual(smallTargets, []);
    async function capture(kind) {
      const buffer = await page.screenshot({ fullPage: kind === 'full' });
      const path = fileURLToPath(new URL(name + '-' + kind + '.png', import.meta.url));
      // Keep the opening frame lossless and index the long captures to save space.
      const options = kind === 'full' ? { palette: true, effort: 5, dither: 0.65 } : { compressionLevel: 9 };
      await sharp(buffer).png(options).toFile(path);
    }
    if (name) await capture('first');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * .7) {
        scrollTo(0, y);
        await new Promise(resolve => requestAnimationFrame(resolve));
      }
      scrollTo(0, document.documentElement.scrollHeight);
      await Promise.all([...document.images].map(img => img.decode()));
      scrollTo(0, 0);
      await new Promise(resolve => requestAnimationFrame(resolve));
    });
    if (name) await capture('full');
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
    const edges = await page.evaluate(() => [...document.querySelectorAll('.wrap, .copy, .photo, .group, .appeal, .volunteering img, .intro')].map(el => {
      const rect = el.getBoundingClientRect();
      return [el.className || el.tagName, Math.round(rect.left), Math.round(rect.right)];
    }));
    console.log(edges);
    const wraps = edges.filter(([label]) => label.startsWith('wrap'));
    for (const [, left, right] of wraps) {
      assert.equal(left, wraps[0][1]);
      assert.equal(right, wraps[0][2]);
    }
    for (const summary of await page.locator('main summary').all()) {
      await summary.focus();
      await page.keyboard.press('Enter');
      assert.ok(await summary.evaluate(el => el.parentElement.open));
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await page.keyboard.press('Space');
    }
    assert.deepEqual(failures, []);
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}
