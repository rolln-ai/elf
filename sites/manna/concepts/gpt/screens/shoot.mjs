import { chromium } from 'playwright'
import sharp from 'sharp'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'

const local = new URL('../index.html', import.meta.url).href
const browser = await chromium.launch()
const frames = [
  [1440, 900, 'desktop'], [390, 844, 'mobile'], [1280, 720], [1440, 1110],
  [1366, 768], [1121, 800], [1091, 800], [1024, 768], [921, 768],
  [768, 1024], [741, 920], [375, 812], [320, 640],
]
const paint = page => page.evaluate(() => new Promise(resolve =>
  requestAnimationFrame(() => requestAnimationFrame(() => resolve()))))

async function shoot(page, name, fullPage) {
  const frame = await page.screenshot({ fullPage })
  const file = fileURLToPath(new URL(name + '.png', import.meta.url))
  // Keep the requested pixel dimensions. Use indexed color on the long shots.
  await sharp(frame).png({ palette: fullPage, effort: 5, dither: .55, compressionLevel: 9 }).toFile(file)
}

try {
  for (const [width, height, name] of frames) {
    const mobile = width < 741
    const page = await browser.newPage({
      viewport: { width, height }, deviceScaleFactor: mobile ? 2 : 1,
      isMobile: mobile, hasTouch: mobile, reducedMotion: 'no-preference'
    })
    await page.route(/^https?:/, route => route.abort())
    await page.goto(local)
    await page.evaluate(async () => {
      await document.fonts.ready
      await document.querySelector('.kitchen').decode()
    })
    await paint(page)
    const result = await page.evaluate(() => {
      const box = sel => document.querySelector(sel).getBoundingClientRect()
      return {
        overflow: document.documentElement.scrollWidth - innerWidth,
        photo: Math.round(innerHeight - box('.kitchen').y),
        columns: innerWidth <= 920
          ? ['.market img', '.crew img', '.garden img'].every(sel => Math.abs(box(sel).width - box('.wrap').width) < 1)
          : box('.office').y === box('footer nav').y,
        small: [...document.querySelectorAll('a,summary')].filter(el => {
          const { width, height } = el.getBoundingClientRect()
          return width && (height < 48 || width < 48)
        }).map(el => el.innerText),
        top: ['.volunteer', '.mast .button', '.contact-line a', '.contact-line a:last-child']
          .every(sel => box(sel).bottom <= innerHeight && box(sel).width > 0)
      }
    })
    console.log(width, height, result)
    assert.equal(result.overflow, 0)
    assert.deepEqual(result.small, [])
    assert.ok(result.top && result.columns && result.photo > 0)
    if (name) await shoot(page, name + '-first', false)
    else if (process.env.EXTRA && (width === 1280 || width === 1440 || width === 1024 || width === 768)) {
      await shoot(page, 'check-' + width, false)
    }

    if (name && process.env.AXE_PATH) {
      await page.addScriptTag({ path: process.env.AXE_PATH })
      const violations = await page.evaluate(async () => (await window.axe.run(document, {
        runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']
      })).violations.map(rule => [rule.id, rule.nodes.map(node => node.target)]))
      assert.deepEqual(violations, [])
    }
    const menu = page.locator('summary')
    await menu.focus()
    await page.keyboard.press('Enter')
    await page.keyboard.press('Tab')
    assert.equal(await page.evaluate(() => document.activeElement === document.querySelector('.menu a')), true)
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
    await page.keyboard.press('Shift+Tab')
    assert.equal(await menu.evaluate(el => el === document.activeElement), true)
    await page.keyboard.press('Tab')
    await page.keyboard.press('Escape')
    assert.equal(await menu.evaluate(el => el === document.activeElement && !el.parentElement.open), true)
    await menu.blur()

    if (name) {
      const angles = []
      for (const ratio of [.91, .73, .42]) {
        await page.locator('.bed').evaluate((bed, ratio) => {
          scrollBy(0, bed.getBoundingClientRect().top - innerHeight * ratio)
        }, ratio)
        await paint(page)
        angles.push(await page.locator('.roots').evaluate(el => getComputedStyle(el, '::after').transform))
      }
      assert.equal(new Set(angles).size, 3)
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += innerHeight * .7) {
          scrollTo(0, y)
          await new Promise(resolve => requestAnimationFrame(() => resolve()))
        }
        await Promise.all([...document.images].map(img => img.decode()))
        scrollTo(0, 0)
      })
      await paint(page)
      assert.equal(await page.evaluate(() => document.getAnimations().length), 0)
      await shoot(page, name + '-full', true)
    }
    await page.close()
  }
} finally {
  await browser.close()
}
