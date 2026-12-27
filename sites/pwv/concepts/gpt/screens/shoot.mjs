import { chromium } from 'playwright';
import sharp from 'sharp';
import { join } from 'node:path';
import { strict as assert } from 'node:assert';

const here = import.meta.dirname;
const home = new URL('../index.html', import.meta.url).href;
const inspect = process.argv.includes('--inspect');
const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM ? {} : { channel: 'chrome' });
const shots = [[1440,900,'desktop'], [390,844,'mobile'], [1280,720], [750,900],
  [1440,1110], [1366,768], [1024,768], [768,900], [320,720], [375,812], [820,900], [981,720], [701,900]];
const settle = page => page.evaluate(() => new Promise(resolve =>
  requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));

try {
  for (const [width,height,name] of shots) {
    const mobile = width < 600;
    const page = await browser.newPage({
      viewport: {width,height}, deviceScaleFactor: mobile ? 2 : 1,
      isMobile: mobile, hasTouch: mobile, reducedMotion: 'no-preference'
    });
    await page.route(/^https?:/, route => route.abort());
    await page.goto(home);
    await page.evaluate(() => document.fonts.ready);
    await settle(page);
    const metrics = await page.evaluate(() => {
      const photo = document.querySelector('.patrol').getBoundingClientRect();
      const bottom = document.querySelector('.choice:last-of-type').getBoundingClientRect().bottom;
      const small = [...document.links].filter(a => {
        const box = a.getBoundingClientRect();
        const hit = parseFloat(getComputedStyle(a, '::after').height) || 0;
        return box.width < 48 || Math.max(hit, box.height) < 48;
      }).map(a => a.textContent);
      return {
        small,
        overflow: document.documentElement.scrollWidth - innerWidth,
        choicesEnd: Math.ceil(bottom),
        labelLines: [...document.querySelectorAll('.choice h2')].map(h => Math.round(h.clientHeight/parseFloat(getComputedStyle(h).lineHeight))),
        photoVisible: Math.round(Math.min(photo.height, innerHeight - photo.top)),
        words: document.querySelector('main').innerText.trim().split(/\s+/).length,
        faces: [...document.fonts].map(font => font.status)
      };
    });
    console.log(width, height, JSON.stringify(metrics));
    if (inspect && !name) await page.screenshot({path: join(here, 'check-' + width + '.jpg'), quality: 90});
    assert.equal(metrics.overflow, 0);
    assert.deepEqual(metrics.small, []);
    assert.ok(metrics.photoVisible > 0);
    assert.ok(metrics.choicesEnd <= height);
    assert.ok(metrics.faces.every(status => status === 'loaded'));
    assert.ok(metrics.words <= 450);

    if (name) {
      await page.screenshot({path:join(here, name + '-first.png')});
      const positions = [];
      for (const fraction of [.75, .5, .25]) {
        await page.locator('.stroke').evaluate((saw, fraction) => {
          window.scrollBy(0, saw.getBoundingClientRect().top + saw.clientHeight / 2 - innerHeight * fraction);
        }, fraction);
        await settle(page);
        positions.push(await page.locator('.stroke').evaluate(el => getComputedStyle(el).transform));
        if (inspect && fraction === .75) await page.screenshot({path: join(here, 'check-motion-' + name + '.jpg')});
      }
      assert.equal(new Set(positions).size, 3);
    }
    if (name || (inspect && width === 750)) {
      await page.emulateMedia({reducedMotion:'reduce'});
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += innerHeight * .75) {
          scrollTo(0,y);
          await new Promise(resolve => requestAnimationFrame(resolve));
        }
        await Promise.all([...document.images].map(img => img.decode()));
        scrollTo(0,0);
      });
      await settle(page);
      assert.equal(await page.locator('.stroke').evaluate(el => getComputedStyle(el).transform), 'none');
      if (name) {
        const full = await page.screenshot({fullPage:true, scale:'css'});
        await sharp(full).png({compressionLevel:9, palette: !mobile, effort: 8, dither: .6})
          .toFile(join(here, name + '-full.png'));
      } else {
        await page.screenshot({path: join(here, 'check-tablet.jpg'), fullPage: true, quality: 90});
      }
    }
    if (width === 1440 && name) {
      for (let i = 0; i < await page.locator('a').count(); i++) {
        await page.keyboard.press('Tab');
        assert.ok(await page.evaluate(i => document.activeElement === document.links[i] &&
          getComputedStyle(document.activeElement).outlineStyle === 'solid', i));
      }
    }
    await page.close();
  }
} finally {
  await browser.close();
}
