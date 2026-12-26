import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import sharp from 'sharp'

const home = new URL('../index.html', import.meta.url).href
const browser = await chromium.launch()
const save = async (page, name, fullPage = false) => {
  const png = await page.screenshot({ fullPage, timeout: 15000 })
  const path = fileURLToPath(new URL(name + '.png', import.meta.url))
  const options = fullPage ? { palette: true, colours: 256, effort: 6, dither: .5 } : { compressionLevel: 9 }
  await sharp(png).png(options).toFile(path)
}
const settle = page => page.evaluate(() => new Promise(resolve =>
  requestAnimationFrame(() => requestAnimationFrame(() => resolve()))))

try {
  for (const [width, height, name] of [
    [1440, 900, 'desktop'], [390, 844, 'mobile'], [1280, 720],
    [1440, 1110], [1024, 768], [768, 1024], [320, 640],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height }, deviceScaleFactor: name === 'mobile' ? 2 : 1,
      isMobile: width <= 430, hasTouch: width <= 430, reducedMotion: 'no-preference',
    })
    await page.goto(home)
    await page.evaluate(() => document.fonts.ready)
    assert.ok(await page.evaluate(() =>
      getComputedStyle(document.querySelector('h1')).fontFamily.includes('Playfair Display') &&
      [...document.fonts].every(face => face.status === 'loaded')
    ))
    await settle(page)
    const data = await page.evaluate(() => {
      const rect = selector => document.querySelector(selector).getBoundingClientRect()
      const active = [...document.querySelectorAll('header a')].filter(a => a.offsetWidth)
      return {
        width: document.documentElement.scrollWidth,
        photo: Math.round(rect('.memorial').top),
        actions: active.filter(a => a.getBoundingClientRect().bottom <= innerHeight).map(a => a.getAttribute('href')),
        shortTargets: [...document.querySelectorAll('a, summary')].filter(a => a.offsetWidth && a.offsetHeight < 48).map(a => a.innerText),
      }
    })
    console.log(width, height, data)
    assert.equal(await page.locator('h1').count(), 1)
    assert.equal(await page.locator('img:not([alt])').count(), 0)
    assert.equal(await page.locator('h1').evaluate(h1 => h1.textContent.trim().replace(/\s+/g, ' ')),
      'Posada supports young adults and families experiencing homelessness or housing instability in Pueblo.')
    assert.equal(data.width, width)
    assert.deepEqual(data.shortTargets, [])
    for (const href of ['tel:7195458776', 'https://www.coloradogives.org/organization/Posada', 'https://www.posadapueblo.org/get-involved']) {
      assert.ok(data.actions.includes(href))
    }
    if (name) await save(page, name + '-first')
    else if (process.env.INSPECT) await save(page, 'check-' + width + '-' + height)

    const caption = page.locator('.property figcaption').first()
    const top = (await caption.boundingBox()).y
    const stages = []
    for (const fraction of [.99, .8, .6]) {
      await page.evaluate(y => scrollTo(0, y), top - fraction * height)
      await settle(page)
      stages.push(await caption.evaluate(el => getComputedStyle(el, '::before').transform))
      if (process.env.INSPECT && fraction === .8 && name) await save(page, 'check-' + name + '-motion')
    }
    console.log('Caption motion', stages)
    assert.ok(new Set(stages).size > 1)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * .8) {
        scrollTo(0, y)
        await new Promise(resolve => requestAnimationFrame(resolve))
      }
      await Promise.all([...document.images].map(image => image.decode()))
      scrollTo(0, 0)
    })
    await settle(page)
    assert.equal(await caption.evaluate(el => getComputedStyle(el, '::before').transform), 'none')
    if (name) await save(page, name + '-full', true)
    for (const summary of await page.locator('summary').all()) {
      await summary.focus()
      await page.keyboard.press('Enter')
    }
    assert.equal(await page.locator('details[open]').count(), 3)
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
    await page.close()
  }
} finally {
  await browser.close()
}
