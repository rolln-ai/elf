// Run from the repository root with node sites/lapuente/concepts/gpt/screens/shoot.mjs
import assert from 'node:assert/strict'
import { writeFile } from 'node:fs/promises'
import { chromium } from 'playwright'
import sharp from 'sharp'

const home = new URL('../index.html', import.meta.url)
const browser = await chromium.launch()
const sizes = [
  ['desktop', 1440, 900],
  [null, 1024, 768],
  [null, 768, 1024],
  ['mobile', 390, 844],
  [null, 320, 640],
]

const settle = page => page.evaluate(() =>
  new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())))
)

async function capture(page, name, fullPage = false) {
  if (fullPage) {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0)
    const height = await page.evaluate(() => document.documentElement.scrollHeight)
    const step = Math.floor(page.viewportSize().height * 0.75)
    for (let y = 0; y <= height + step; y += step) {
      await page.evaluate(top => window.scrollTo(0, top), y)
      await settle(page)
    }
    await page.evaluate(() => Promise.all([...document.images].map(img => img.decode())))
    await page.evaluate(() => window.scrollTo(0, 0))
    await settle(page)
  }
  const png = await page.screenshot({ fullPage, type: 'png' })
  const file = name + (fullPage ? '-full.png' : '-first.png')
  await writeFile(new URL(file, import.meta.url), png)
  const { width, height } = await sharp(png).metadata()
  console.log(file, width, height, png.length)
}

async function check(page, width) {
  const { edges, overflow, small, count, phones } = await page.evaluate(() => {
    const elements = selector => [...document.querySelectorAll(selector)]
    const rect = el => el.getBoundingClientRect()
    return {
      edges: elements('.grid, .service, .section-head').map(el => [rect(el).left, rect(el).right]),
      overflow: document.documentElement.scrollWidth > innerWidth,
      small: elements('a, summary').filter(el => rect(el).width > 0 &&
        (rect(el).height < 48 || rect(el).width < 48)).map(el => el.outerHTML),
      count: document.querySelectorAll('h1').length,
      phones: elements('.call').map(el => [el.getAttribute('href'), rect(el).bottom]),
    }
  })
  assert(!overflow)
  assert.equal(count, 1)
  assert.deepEqual(small, [])
  // Chromium distributes fractional tracks in 1/64px increments.
  for (const edge of edges) assert(edge.every((x, i) => Math.abs(x - edges[0][i]) < 0.1))
  assert.deepEqual(phones.map(([url]) => url), [
    'tel:+17195895909', 'tel:+17195894567', 'tel:+17195873781', 'tel:+17195884566',
  ])
  if (width === 390) assert(phones[2][1] <= 844)
  console.log(width, 'grid', edges[0], 'no overflow, all targets at least 48px')
  await page.locator('.get').click()
  assert(page.url().endsWith('#help'))
  const rows = page.locator('details')
  for (const row of await rows.all()) {
    const summary = row.locator('summary')
    if (width <= 390) await summary.tap()
    else await summary.click()
    assert(await row.locator('.hours').isVisible())
    await summary.focus()
    await page.keyboard.press('Space')
    assert(await row.locator('.hours').isHidden())
    await page.keyboard.press('Enter')
    assert(await row.locator('.hours').isVisible())
  }
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
}

try {
  for (const [name, width, height] of sizes) {
    const mobile = width <= 390
    const page = await browser.newPage({
      viewport: { width, height },
      isMobile: mobile,
      hasTouch: mobile,
      deviceScaleFactor: mobile ? 2 : 1,
      reducedMotion: 'no-preference',
    })
    page.setDefaultTimeout(5000)
    await page.route(/^https?:/, route => route.abort())
    await page.goto(home.href)
    await page.evaluate(() => document.fonts.ready)
    await settle(page)
    if (name) {
      await capture(page, name)
      await capture(page, name, true)
    }
    await check(page, width)
    await page.close()
  }
} finally {
  await browser.close()
}
