import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = fileURLToPath(new URL('../', import.meta.url));
const mount = '/concepts/roicehurst/gpt-alt/';
const mime = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.png', 'image/png'],
  ['.webp', 'image/webp'],
  ['.woff2', 'font/woff2'],
]);
const server = createServer(async (request, response) => {
  try {
    const pathname = new URL(request.url, 'http://localhost').pathname;
    if (!pathname.startsWith(mount)) throw new Error('Outside preview mount');
    const relative = decodeURIComponent(pathname.slice(mount.length)) || 'index.html';
    const file = resolve(root, relative);
    if (!file.startsWith(resolve(root) + sep) || !mime.has(extname(file))) throw new Error('Not a preview asset');
    const contents = await readFile(file);
    response.writeHead(200, { 'Content-Type': mime.get(extname(file)) });
    response.end(contents);
  } catch {
    response.writeHead(404).end();
  }
});

const assetsReady = async (page) => page.evaluate(async () => {
  await document.fonts.ready;
  await Promise.all(Array.from(document.images, (img) => img.decode()));
});

async function scrollToEndAndBack(page) {
  await page.evaluate(async () => {
    const settle = () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    const last = document.documentElement.scrollHeight - innerHeight;
    for (let next = 0; next < last; next += Math.floor(innerHeight * .7)) {
      window.scrollTo(0, next);
      await settle();
    }
    window.scrollTo(0, last);
    await settle();
    window.scrollTo(0, 0);
    await settle();
  });
}

await new Promise((done) => server.listen(0, '127.0.0.1', done));
const origin = `http://127.0.0.1:${server.address().port}`;
const url = origin + mount;
let browser;

try {
  browser = await chromium.launch(process.env.CHROME_CHANNEL ? { channel: process.env.CHROME_CHANNEL } : {});
  for (const [name, width, height, deviceScaleFactor] of [
    ['desktop', 1440, 900, 1],
    ['mobile', 390, 844, 2],
  ]) {
    const mobile = name === 'mobile';
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor, isMobile: mobile, hasTouch: mobile });
    const failures = [];
    page.on('pageerror', (err) => failures.push(err.message));
    page.on('response', (res) => { if (!res.ok()) failures.push(`${res.status()} ${res.url()}`); });
    await page.route('**/*', (route) => {
      if (new URL(route.request().url()).origin === origin) return route.continue();
      failures.push(`Unexpected external request: ${route.request().url()}`);
      return route.abort();
    });
    await page.goto(url, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);

    const checks = await page.evaluate(() => {
      const topActions = Array.from(document.querySelectorAll('.masthead-nav a'));
      return {
        width: document.documentElement.scrollWidth,
        height: document.documentElement.scrollHeight,
        viewport: innerWidth,
        h1: document.querySelectorAll('h1').length,
        hasAlt: [...document.images].every((image) => image.getAttribute('alt')?.trim()),
        noindex: document.querySelector('meta[name=robots]')?.content === 'noindex, nofollow',
        topLabels: topActions.map((link) => link.textContent.trim()),
        topOnscreen: topActions.every((link) => {
          const box = link.getBoundingClientRect();
          return box.width > 0 && box.height >= 44 && box.top >= 0 && box.bottom <= innerHeight;
        }),
        font: document.fonts.check('740 40px Montserrat'),
        words: document.body.innerText.trim().split(/\s+/).length,
      };
    });
    assert.equal(checks.viewport, width);
    assert.ok(checks.width <= width, `Overflow on ${name}: ${checks.width}`);
    assert.ok(checks.topOnscreen, `Missing top action on ${name}`);
    assert.deepEqual(checks.topLabels, ['Adopt', 'Volunteer', 'Donate']);
    assert.equal(checks.h1, 1);
    assert.ok(checks.hasAlt && checks.noindex && checks.font);
    assert.ok(checks.words <= 450);

    await page.screenshot({ path: fileURLToPath(new URL(`./${name}-first.png`, import.meta.url)) });
    await scrollToEndAndBack(page);
    await assetsReady(page);
    await page.screenshot({
      path: fileURLToPath(new URL(`./${name}-full.png`, import.meta.url)),
      fullPage: true,
      // Show the open map and put the mobile dock at the bottom of the full sheet.
      style: '.map-fold { animation: none; }' +
        (mobile ? 'body { position: relative; } .masthead-nav { position: absolute; }' : ''),
    });

    const fold = page.locator('.fold-west');
    if (await page.evaluate(() => CSS.supports('animation-timeline: view()'))) {
      assert.equal(await fold.evaluate((el) => getComputedStyle(el).animationName), 'unfold-valley');
      const folded = await fold.evaluate((el) => getComputedStyle(el).transform);
      await fold.evaluate(async (el) => {
        window.scrollTo(0, el.getBoundingClientRect().top + scrollY - 200);
        await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
      });
      const unfolded = await fold.evaluate((el) => getComputedStyle(el).transform);
      assert.notEqual(folded, unfolded, 'The map should unfold with scrolling');
      await page.emulateMedia({ reducedMotion: 'reduce' });
      assert.equal(await fold.evaluate((el) => getComputedStyle(el).animationName), 'none');
      assert.equal(await fold.evaluate((el) => getComputedStyle(el).transform), 'none');
    }

    await page.evaluate(() => window.scrollTo(0, 0));
    await page.keyboard.press('Tab');
    assert.ok(await page.locator('.skip').evaluate((el) => el.matches(':focus-visible')));
    await page.keyboard.press('Enter');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'main');
    await page.locator('.hero .text-link').focus();
    await page.keyboard.press('Enter');
    assert.equal(new URL(page.url()).hash, '#pet-help');
    if (process.env.AXE_SCRIPT) {
      await page.addScriptTag({ path: process.env.AXE_SCRIPT });
      const violations = await page.evaluate(async () =>
        (await window.axe.run({ runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] } }))
          .violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) })));
      assert.deepEqual(violations, []);
      console.log(`${name}: axe found no WCAG A/AA violations`);
    }
    assert.deepEqual(failures, []);
    console.log(`${name}: ${checks.width}×${checks.height} CSS px, ${checks.words} words, links and focus checked`);
    await page.close();
  }
} finally {
  await browser?.close();
  await new Promise((done) => server.close(done));
}
