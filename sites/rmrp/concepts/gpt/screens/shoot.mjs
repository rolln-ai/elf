// From the repository root: node sites/rmrp/concepts/gpt/screens/shoot.mjs
import { chromium } from 'playwright'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'
import sharp from 'sharp'

const home = new URL('../index.html', import.meta.url)
const browser = await chromium.launch()
const settle = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))

async function capture(page, name, fullPage) {
  const path = fileURLToPath(new URL(name + '.png', import.meta.url))
  const image = await page.screenshot({ fullPage })
  // Reserve true color for the first screens, and use indexed PNG for the long captures.
  await sharp(image).png(fullPage
    ? { palette: true, quality: 100, effort: 8, dither: .8 }
    : { compressionLevel: 9 }).toFile(path)
}

try {
  for (const [width, height, scale, name] of [
    [1440, 900, 1, 'desktop'], [390, 844, 2, 'mobile'],
    [1024, 768, 1], [768, 1024, 1], [320, 640, 1],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height }, deviceScaleFactor: scale, reducedMotion: 'no-preference',
    })
    await page.goto(home.href)
    await page.evaluate(() => document.fonts.ready)
    await page.evaluate(settle)
    const metrics = await page.evaluate(() => {
      const bounds = selector => {
        const { left, right, top, bottom } = document.querySelector(selector).getBoundingClientRect()
        return [left, right, top, bottom].map(Math.round)
      }
      return {
        width: document.documentElement.scrollWidth,
        words: document.body.innerText.trim().split(/\s+/).length,
        edges: Object.fromEntries(['.brand', '.actions', 'h1', '.guidance a', '.care .copy', '.exam',
          '.album', '.education .copy', '.gift .copy', '.preview'].map(s => [s, bounds(s)])),
        shortTargets: [...document.querySelectorAll('a,button,label')]
          .filter(el => el.offsetHeight && el.offsetHeight < 48 && !el.matches('.skip')).map(el => el.innerText),
      }
    })
    console.log(width, metrics)
    assert(metrics.width <= width)
    assert.equal(metrics.shortTargets.length, 0)
    assert.equal(await page.locator('h1').count(), 1)
    assert(metrics.words <= 450)
    assert(metrics.edges['.guidance a'][3] <= height)
    assert.equal(metrics.edges['.brand'][0], metrics.edges['.care .copy'][0])
    assert.equal(metrics.edges['.album'][0], metrics.edges['.preview'][0])
    assert.equal(metrics.edges['.exam'][1], metrics.edges['.preview'][1])
    assert.equal(metrics.edges['h1'][0], metrics.edges['.education .copy'][0])
    assert.equal(await page.locator('.phone').getAttribute('href'), 'tel:+19702220322')
    assert.equal(await page.locator('.donate').getAttribute('href'), 'https://www.rmrp.org/donate/')
    assert.equal(await page.locator('.volunteer').getAttribute('href'), 'https://www.rmrp.org/volunteer/')
    if (name) {
      await capture(page, name + '-first', false)
    }

    const growth = async () => page.locator('.twigs').evaluate(el => getComputedStyle(el).getPropertyValue('--growth'))
    assert.equal(Number(await growth()), 0)
    await page.locator('.gift').evaluate(el => el.scrollIntoView())
    await page.evaluate(settle)
    assert.equal(Number(await growth()), 1)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * .75) {
        window.scrollTo(0, y)
        await new Promise(requestAnimationFrame)
      }
      await Promise.all([...document.images].map(img => img.decode()))
      window.scrollTo(0, 0)
    })
    await page.evaluate(settle)
    if (name) await capture(page, name + '-full', true)
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0)
    if (await page.locator('#menu').isVisible()) {
      await page.focus('#menu')
      await page.keyboard.press('Enter')
      assert(await page.locator('#nav').isVisible())
      await page.keyboard.press('Escape')
      assert(await page.locator('#nav').isHidden())
    }
    await page.focus('#adult')
    await page.keyboard.press('ArrowLeft')
    assert(await page.locator('.young').isVisible())
    await page.keyboard.press('ArrowRight')
    assert(await page.locator('.adult').isVisible())
    await page.evaluate(() => scrollTo(0, document.body.scrollHeight))
    for (const link of ['.phone', '.donate']) {
      const rect = await page.locator(link).boundingBox()
      assert(rect.y >= 0 && rect.y + rect.height <= height)
    }
    await page.close()
  }
} finally {
  await browser.close()
}
