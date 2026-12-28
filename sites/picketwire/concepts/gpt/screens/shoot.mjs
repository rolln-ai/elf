import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const root = new URL('../index.html', import.meta.url);
const output = name => fileURLToPath(new URL(name + '.png', import.meta.url));
const browser = await chromium.launch({ channel: 'chrome' });
const timer = setTimeout(() => { console.error('Capture timed out'); process.exit(1); }, 90000);
const checks = [
  [1440, 900, 'desktop'], [390, 844, 'mobile'],
  [1280, 720], [1024, 768], [768, 1024], [750, 900], [1440, 1110],
  [1366, 768], [320, 720], [430, 932], [900, 900],
];
const issues = [];
try {
  for (const [width, height, name] of checks) {
    const id = name || width + 'x' + height;
    const page = await browser.newPage({
      viewport: { width, height }, deviceScaleFactor: width === 390 ? 2 : 1,
      isMobile: width < 600, hasTouch: width < 600, reducedMotion: 'no-preference',
    });
    page.on('pageerror', e => issues.push(id + ' ' + e.message));
    page.on('requestfailed', r => issues.push(r.url()));
    await page.goto(root.href);
    await page.evaluate(() => document.fonts.ready);
    const report = await page.evaluate(() => {
      const rect = el => el.getBoundingClientRect();
      const title = document.querySelector('h1');
      const last = document.querySelector('.choice:last-child');
      return {
        overflow: document.documentElement.scrollWidth - innerWidth,
        titleLines: Math.round(rect(title).height / parseFloat(getComputedStyle(title).lineHeight)),
        photo: Math.round(rect(document.querySelector('.title')).top - rect(document.querySelector('.ball')).top),
        choiceBottom: Math.ceil(rect(last).bottom),
        small: [...document.links].filter(a => rect(a).height < 48 || rect(a).width < 48).map(a => a.outerHTML.slice(0, 55)),
        fonts: [...document.fonts].map(f => f.status),
        animations: document.getAnimations().map(a => a.timeline?.constructor.name),
      };
    });
    console.log(id, JSON.stringify(report));
    if (report.overflow > 0 || report.small.length || report.fonts.some(f => f !== 'loaded') ||
        report.titleLines !== 2 || report.choiceBottom > height) issues.push(id);
    assert.deepEqual(report.animations, ['ViewTimeline', 'ViewTimeline']);
    assert.deepEqual(await page.locator('.choice').evaluateAll(links => links.map(a => a.href)), [
      'https://www.picketwireplayers.org/tickets/',
      'https://www.picketwireplayers.org/get-involved/',
      'https://www.picketwireplayers.org/donate/',
    ]);
    if (name || process.env.REVIEW) await page.screenshot({ path: output(id + '-first') });
    if (name || process.env.REVIEW && [750, 1280, 1440].includes(width)) {
      const house = page.locator('.house').first();
      const initial = await house.evaluate(el => getComputedStyle(el).borderTopRightRadius);
      const distance = await page.locator('#visit').evaluate(el => el.offsetTop);
      for (const fraction of [0.5, 0.85, 1.2]) {
        await page.evaluate(y => scrollTo(0, y), distance * fraction);
        await page.waitForTimeout(70);
        if (process.env.REVIEW && fraction === 0.85) await page.screenshot({ path: output(id + '-scroll') });
      }
      const final = await house.evaluate(el => getComputedStyle(el).borderTopRightRadius);
      assert.notEqual(initial, final, id + ' scroll did not change the photo curve');
    }
    if (name) {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += innerHeight * 0.75) {
          scrollTo(0, y);
          await new Promise(resolve => requestAnimationFrame(resolve));
        }
        await Promise.all([...document.images].map(i => i.decode()));
        scrollTo(0, 0);
      });
      assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
      await page.screenshot({ path: output(id + '-full'), fullPage: true });
      for (const link of await page.locator('a').all()) {
        await page.keyboard.press('Tab');
        assert.ok(await link.evaluate(el => el === document.activeElement && getComputedStyle(el).outlineStyle === 'solid'));
      }
      await page.reload();
      await page.keyboard.press('Tab');
      assert.equal(await page.evaluate(() => document.activeElement.getAttribute('href')), '#main');
      await page.keyboard.press('Enter');
      await page.keyboard.press('Tab');
      assert.equal(await page.evaluate(() => document.activeElement.getAttribute('href')), 'https://www.picketwireplayers.org/tickets/');
    }
    await page.close();
  }
  assert.deepEqual(issues, []);
} finally {
  clearTimeout(timer);
  await browser.close();
}
