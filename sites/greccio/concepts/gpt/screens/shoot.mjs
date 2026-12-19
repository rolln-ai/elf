// From the repository root, run node sites/greccio/concepts/gpt/screens/shoot.mjs
import { chromium } from 'playwright'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'
import sharp from 'sharp'

const home = new URL('../index.html', import.meta.url).href
// Check the actual photo under opaque white glyphs, including the properties arrow.
async function checkPhoto(page, width) {
  const pixels = async () => sharp(await page.screenshot({ scale: 'css' })).removeAlpha().raw().toBuffer()
  const normal = await pixels()
  const hide = await page.addStyleTag({ content: '.lead { visibility: hidden }' })
  const background = await pixels()
  await hide.evaluate(style => style.remove())
  const linear = Array.from({ length: 256 }, (_, i) => {
    const c = i / 255
    return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4
  })
  let lowest = Infinity
  for (let i = 0; i < normal.length; i += 3) {
    if (normal[i] !== 255 || normal[i + 1] !== 255 || normal[i + 2] !== 255) continue
    const [r, g, b] = background.subarray(i, i + 3)
    if (r === 255 && g === 255 && b === 255) continue
    const y = .2126 * linear[r] + .7152 * linear[g] + .0722 * linear[b]
    lowest = Math.min(lowest, 1.05 / (y + .05))
  }
  console.log('Lowest white text contrast over photo at', width, lowest.toFixed(2))
  assert.ok(Number.isFinite(lowest) && lowest >= 4.5)
}

const browser = await chromium.launch()
try {
  for (const [width, height, name, deviceScaleFactor] of [
    [1440, 900, 'desktop', 1], [1024, 768], [768, 1024], [390, 844, 'mobile', 2], [320, 640]
  ]) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor })
    await page.route(/^https?:/, route => route.abort())
    await page.goto(home)
    await page.evaluate(() => document.fonts.ready)
    const checkWidth = async () => assert.ok(await page.evaluate(() =>
      document.documentElement.scrollWidth <= innerWidth), 'Horizontal scroll at ' + width)
    await checkWidth()
    const edges = await page.locator('.wrap').evaluateAll(elements =>
      elements.map(e => [e.offsetLeft, e.offsetWidth].join(' + ')))
    assert.equal(new Set(edges).size, 1)
    console.log(width, 'container', edges[0], 'document height', await page.locator('body').evaluate(e => e.scrollHeight))

    async function save(shot, fullPage = false) {
      const capture = await page.screenshot({ fullPage })
      const dest = fileURLToPath(new URL(name + '-' + shot + '.png', import.meta.url))
      await sharp(capture).png({ compressionLevel: 9, adaptiveFiltering: true, palette: fullPage, effort: 9 }).toFile(dest)
    }
    if (width >= 768) await checkPhoto(page, width)
    assert.equal(await page.locator('h1').count(), 1)
    const small = await page.locator('a:visible, button:visible, summary:visible').evaluateAll(nodes =>
      nodes.filter(n => n.getBoundingClientRect().height < 48).map(n => n.innerText))
    assert.deepEqual(small, [])
    if (name) await save('first')
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += innerHeight * .75) {
        scrollTo(0, y)
        await new Promise(requestAnimationFrame)
      }
      await Promise.all([...document.images].map(i => i.decode()))
      scrollTo(0, 0)
      await new Promise(requestAnimationFrame)
    })
    await checkWidth()
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0)
    if (name) await save('full', true)
    if (await page.locator('.toggle').isVisible()) {
      await page.locator('.toggle').focus()
      await page.keyboard.press('Enter')
      assert.ok(await page.locator('#navigation').isVisible())
      await page.keyboard.press('Escape')
      assert.ok(await page.locator('#navigation').isHidden())
    }
    for (const summary of await page.locator('summary').all()) {
      await summary.focus()
      await page.keyboard.press('Enter')
      await checkWidth()
    }
    await page.close()
  }
} finally {
  await browser.close()
}
