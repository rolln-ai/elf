// From the repository root: node sites/greccio/concepts/gpt-alt/screens/shoot.mjs
import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import sharp from 'sharp'

const index = new URL('../index.html', import.meta.url)
const browser = await chromium.launch()
const save = async (page, name, fullPage = false) => {
  const png = await page.screenshot({ fullPage, scale: fullPage ? 'css' : 'device' })
  const path = fileURLToPath(new URL(name + '.png', import.meta.url))
  const info = await sharp(png).png({ compressionLevel: 9, adaptiveFiltering: true }).toFile(path)
  console.log(name, info.width, info.height, info.size)
}

async function draw(page) {
  await page.evaluate(async () => {
    await document.fonts.ready
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  })
}

// Check the actual pixels behind fully covered letters and icons in the two
// scenes where automated contrast checks cannot see through the print texture.
async function checkPrint(page) {
  const pixels = async () => sharp(await page.screenshot({ fullPage: true, scale: 'css' }))
    .removeAlpha().raw().toBuffer()
  const normal = await pixels()
  const hide = await page.addStyleTag({
    content: '.lead, .lead *, .response, .response * { color: transparent !important }'
  })
  const background = await pixels()
  await hide.evaluate(node => node.remove())
  const linear = Array.from({ length: 256 }, (_, i) => {
    const n = i / 255
    return n <= .04045 ? n / 12.92 : ((n + .055) / 1.055) ** 2.4
  })
  const y = (r, g, b) => .2126 * linear[r] + .7152 * linear[g] + .0722 * linear[b] + .05
  let dark = Infinity
  let white = Infinity
  for (let i = 0; i < normal.length; i += 3) {
    const r = normal[i], g = normal[i + 1], b = normal[i + 2]
    if (r === background[i] && g === background[i + 1] && b === background[i + 2]) continue
    const under = y(background[i], background[i + 1], background[i + 2])
    if (r === 0 && g === 58 && b === 80) dark = Math.min(dark, under / y(r, g, b))
    if (r === 255 && g === 255 && b === 255) white = Math.min(white, y(r, g, b) / under)
  }
  console.log('Minimum text contrast over the artwork', dark.toFixed(2), white.toFixed(2))
  assert.ok(Number.isFinite(dark) && dark >= 4.5)
  assert.ok(Number.isFinite(white) && white >= 4.5)
}

try {
  for (const [width, height, id] of [
    [1440, 900, 'desktop'], [1280, 720], [1024, 768], [768, 1024],
    [390, 844, 'mobile'], [375, 812], [360, 800], [320, 640]
  ]) {
    const page = await browser.newPage({
      viewport: { width, height }, deviceScaleFactor: id === 'mobile' ? 2 : 1,
      isMobile: width < 600, hasTouch: width < 600, reducedMotion: 'no-preference'
    })
    await page.route(/^https?:/, route => route.abort())
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    await page.goto(index.href)
    await draw(page)
    const metrics = await page.evaluate(() => {
      const select = selector => document.querySelector(selector).getBoundingClientRect()
      const grids = [...document.querySelectorAll('.wrap')].map(el => {
        const { left, width } = el.getBoundingClientRect()
        return [left, width].join(' + ')
      })
      const targets = [...document.querySelectorAll('a, button')].filter(el =>
        el.offsetHeight && (el.offsetHeight < 48 || el.offsetWidth < 48)
      ).map(el => el.innerText)
      return {
        width: document.documentElement.scrollWidth, grids, targets,
        header: select('header').height, firstAction: select('.lead a').bottom,
        count: document.querySelectorAll('h1').length,
        realWords: document.body.innerText.split('Notice of Right')[0].trim().split(/\s+/).length
      }
    })
    console.log(width, metrics.grids[0], 'header', metrics.header, 'call', metrics.firstAction, 'words', metrics.realWords)
    assert.ok(metrics.width <= width, 'Horizontal scroll at ' + width)
    assert.equal(new Set(metrics.grids).size, 1)
    assert.equal(metrics.count, 1)
    assert.deepEqual(metrics.targets, [])
    assert.ok(metrics.header <= 105, 'Unexpected header wrapping at ' + width)
    if (id) {
      assert.ok(metrics.firstAction <= height)
      await save(page, id + '-first')
    }

    const panel = page.locator('.winter')
    if (await page.evaluate(() => CSS.supports('animation-timeline: view()'))) {
      const rain = () => page.locator('.blocks').evaluate(el => getComputedStyle(el, '::after').opacity)
      assert.equal(await rain(), '0')
      await page.evaluate(() => scrollTo(0, 120))
      await draw(page)
      assert.ok(Number(await rain()) > 0, 'No rain over the buildings')
      const samples = []
      for (const at of [.82, .18]) {
        await panel.evaluate((el, at) => scrollBy(0, el.getBoundingClientRect().top - innerHeight * at), at)
        await draw(page)
        samples.push(await panel.evaluate(el => getComputedStyle(el, '::after').backgroundPosition))
      }
      assert.notEqual(...samples, 'Winter scene is frozen')
    }
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += innerHeight * .65) {
        scrollTo(0, y)
        await new Promise(requestAnimationFrame)
      }
      await Promise.all([...document.images].map(image => image.decode()))
      scrollTo(0, 0)
    })
    await draw(page)
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0)
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    if ([1440, 1024, 768, 390].includes(width)) await checkPrint(page)
    if (id) await save(page, id + '-full', true)
    const menu = page.locator('button[aria-controls]')
    if (await menu.isVisible()) {
      await menu.focus()
      await page.keyboard.press('Enter')
      assert.ok(await page.locator('#navigation').isVisible())
      await page.keyboard.press('Tab')
      assert.ok(await page.locator('#navigation a:first-child').evaluate(el => el === document.activeElement))
      await page.keyboard.press('Escape')
      assert.ok(await page.locator('#navigation').isHidden())
      assert.ok(await menu.evaluate(el => el === document.activeElement))
    }
    assert.deepEqual(errors, [])
    await page.close()
  }
} finally {
  await browser.close()
}
