// From the repo root: node sites/respitecare/concepts/gpt/screens/shoot.mjs
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';

const home = new URL('../index.html', import.meta.url);
const browser = await chromium.launch();

async function capture(page, name, fullPage = false) {
  const file = fileURLToPath(new URL(name + '.png', import.meta.url));
  const image = await page.screenshot({ fullPage });
  await sharp(image).png({ compressionLevel: 9, adaptiveFiltering: true }).toFile(file);
}

async function checkMenu(page) {
  const button = page.locator('summary');
  await button.focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  assert.ok(await page.locator('.links :focus').isVisible());
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.keyboard.press('Escape');
  assert.ok(await page.locator('summary:focus').isVisible());
  assert.ok(await page.locator('.links').isHidden());
}

async function checkFold(page) {
  const progress = await page.evaluate(async () => {
    const fold = document.querySelector('.tunnel .fold span');
    const frame = () => new Promise(requestAnimationFrame);
    const values = [];
    const start = Math.min(1, fold.getBoundingClientRect().top / innerHeight);
    for (const fraction of [start, (start + .72) / 2, .6]) {
      scrollBy(0, fold.getBoundingClientRect().top - innerHeight * fraction);
      await frame();
      await frame();
      values.push(fold.getAnimations()[0]?.effect.getComputedTiming().progress);
    }
    return values;
  });
  console.log('Fold progress', progress);
  assert.ok(progress[0] < progress[1] && progress[1] < progress[2]);
}

try {
  for (const [width, height, scale, name] of [
    [1440, 900, 1, 'desktop'], [1024, 768, 1], [768, 1024, 1], [390, 844, 2, 'mobile'], [320, 600, 1],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height }, deviceScaleFactor: scale, reducedMotion: 'no-preference',
    });
    await page.route(/^https?:/, route => route.abort());
    await page.goto(home.href);
    await page.evaluate(() => document.fonts.ready);
    const size = await page.evaluate(() => ({
      width: document.documentElement.scrollWidth,
      height: document.documentElement.scrollHeight,
      words: document.body.innerText.trim().split(/\s+/).length,
      h1: document.querySelectorAll('h1').length,
      logoGap: Math.round(document.querySelector('.priority').getBoundingClientRect().left -
        document.querySelector('.logo').getBoundingClientRect().right),
    }));
    console.log(width, size);
    assert.equal(size.width, width);
    assert.equal(size.h1, 1);
    assert.ok(size.logoGap > 6);
    assert.ok(size.words < 450);
    const gridErrors = await page.evaluate(() => {
      const blocks = document.querySelectorAll('.intro,.portrait,.tunnel,.info,.album img,.craft,.home img');
      return [...blocks].filter(block => {
        const grid = block.closest('.grid').getBoundingClientRect();
        const { left, right } = block.getBoundingClientRect();
        return [left, right].some(edge => {
          const column = (edge - grid.left) / (grid.width / 14);
          return Math.abs(column - Math.round(column)) > .01;
        });
      }).map(block => block.outerHTML.slice(0, 65));
    });
    assert.deepEqual(gridErrors, []);
    if (name) await capture(page, name + '-first');
    await checkFold(page);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * .75) {
        scrollTo(0, y);
        await new Promise(requestAnimationFrame);
      }
      await Promise.all([...document.images].map(i => i.decode()));
      scrollTo(0, 0);
      await new Promise(requestAnimationFrame);
    });
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    if (name || process.env.REVIEW) await capture(page, (name ?? width) + '-full', true);
    await checkMenu(page);
    if (process.env.AXE_PATH) {
      await page.addScriptTag({ path: process.env.AXE_PATH });
      const violations = await page.evaluate(async () => (await window.axe.run()).violations.map(
        v => [v.id, v.nodes.map(n => n.target)]
      ));
      console.log('axe violations', violations);
      assert.deepEqual(violations, []);
    }
    await page.close();
  }
} finally {
  await browser.close();
}
