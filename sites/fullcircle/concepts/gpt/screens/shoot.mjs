import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const url = new URL('../index.html', import.meta.url).href;
const output = (name) => new URL(name, import.meta.url).pathname;
const browser = await chromium.launch({ channel: 'chrome' });

try {
  for (const [device, width, height] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
    const mobile = device === 'mobile';
    for (const frame of ['first', 'full']) {
      const page = await browser.newPage({
        viewport: { width, height },
        deviceScaleFactor: frame === 'first' ? 2 : 1,
        isMobile: mobile,
        hasTouch: mobile,
      });
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('requestfailed', (request) => errors.push(request.url()));
      await page.goto(url);
      await page.evaluate(async () => {
        await document.fonts.ready;
        if (![...document.fonts].every((face) => face.status === 'loaded')) {
          throw new Error('A self-hosted font did not load');
        }
        await Promise.all(document.getAnimations().map((animation) => animation.finished));
      });

      const layout = await page.evaluate(() => ({
        viewport: innerWidth,
        width: document.documentElement.scrollWidth,
        links: [...document.querySelectorAll('.quick-links a, .language-link')].map((link) => {
          const rect = link.getBoundingClientRect();
          return { label: link.textContent, visible: rect.width > 0 && rect.height > 0 && rect.left >= 0 && rect.right <= innerWidth && rect.top >= 0 && rect.bottom <= innerHeight };
        }),
      }));
      assert.equal(layout.viewport, width);
      assert.ok(layout.width <= width, `${device} overflows horizontally (${layout.width}px)`);
      assert.equal(layout.links.length, 4);
      assert.ok(layout.links.every((link) => link.visible), `${device} has hidden links`);
      if (frame === 'full') {
        await page.evaluate(async () => {
          for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * .8) {
            window.scrollTo(0, y);
            await new Promise(requestAnimationFrame);
          }
          await Promise.all([...document.images].map((image) => image.decode()));
          window.scrollTo(0, 0);
          await new Promise(requestAnimationFrame);
        });
      }
      assert.deepEqual(errors, []);
      await page.screenshot({ path: output(`${device}-${frame}.png`), fullPage: frame === 'full', animations: 'disabled' });
      await page.close();
    }
  }

  const check = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  await check.goto(url);
  await check.evaluate(() => document.fonts.ready);
  await check.keyboard.press('Tab');
  assert.equal(await check.locator(':focus').innerText(), 'Skip to content');
  await check.keyboard.press('Enter');
  assert.equal(await check.locator(':focus').getAttribute('id'), 'main');
  await check.getByRole('link', { name: 'Get help', exact: true }).click();
  assert.equal(await check.locator(':focus').getAttribute('id'), 'get-help');
  await check.getByRole('link', { name: 'Español', exact: true }).click();
  assert.equal(await check.locator(':focus').getAttribute('id'), 'espanol');
  assert.equal(await check.locator('.mural').getAttribute('data-painted'), null);

  for (const width of [320, 365, 390, 412, 480, 540, 640, 699, 700, 701, 720, 768, 820, 880, 881, 900, 1024, 1100, 1200, 1280, 1366, 1440]) {
    await check.setViewportSize({ width, height: 900 });
    assert.ok(await check.evaluate((w) => document.documentElement.scrollWidth <= w, width), `Overflow at ${width}px`);
  }
  console.log('Saved four captures. All quick links visible, fragment focus and reduced motion OK, and no overflow at 22 widths.');
} finally {
  await browser.close();
}
