// From the repository root, run timeout 180 node sites/bikestogether/concepts/gpt/screens/shoot.mjs
import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { join } from 'node:path'

const out = import.meta.dirname
const pageURL = new URL('../index.html', import.meta.url).href
const browser = await chromium.launch()
const devices = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844, mobile: true },
  { width: 1024, height: 768 },
  { width: 768, height: 1024 },
  { width: 375, height: 667 },
  { width: 320, height: 640 },
]

async function layout(page) {
  return page.evaluate(async () => {
    await document.fonts.ready
    const bounds = selector => {
      const { left, right, top, bottom } = document.querySelector(selector).getBoundingClientRect()
      return [left, right, top, bottom].map(Math.round)
    }
    return {
      overflow: document.documentElement.scrollWidth - innerWidth,
      headline: bounds('h1'),
      lesson: bounds('.hero-photo'),
      links: bounds('.paths'),
      phone: bounds('.phone'),
      photo: bounds('.shop img'),
      shop: bounds('.shop .copy'),
      classes: bounds('.learn .copy'),
      classPhoto: bounds('.demonstration'),
      campaign: bounds('.campaign .copy'),
      small: [...document.querySelectorAll('a,button,summary')].filter(el => {
        const box = el.getBoundingClientRect()
        return box.width && (box.width < 48 || box.height < 48)
      }).map(el => el.outerHTML.slice(0, 70)),
    }
  })
}

try {
  for (const { name, width, height, mobile = false } of devices) {
    const page = await browser.newPage({
      viewport: { width, height },
      deviceScaleFactor: mobile ? 2 : 1,
      hasTouch: mobile,
      isMobile: mobile,
      reducedMotion: 'no-preference',
    })
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('request', request => {
      if (!request.url().startsWith('file:')) errors.push(request.url())
    })
    await page.goto(pageURL)
    const rects = await layout(page)
    console.log(width, rects)
    assert.ok(rects.overflow <= 0)
    assert.equal(rects.photo[0], rects.headline[0])
    assert.equal(rects.shop[1], rects.lesson[1])
    assert.equal(rects.classes[0], rects.photo[0])
    assert.equal(rects.classPhoto[1], rects.campaign[1])
    if (width >= 1024) {
      assert.equal(rects.classes[1], rects.headline[1])
      assert.equal(rects.classPhoto[0], rects.lesson[0])
      assert.equal(rects.campaign[0], rects.shop[0])
    }
    assert.deepEqual(rects.small, [])
    assert.equal(await page.locator('h1').count(), 1)
    if (name) {
      console.log('Visible words before footer', await page.evaluate(() =>
        ['header', 'main'].map(selector => document.querySelector(selector).innerText.trim().split(/\s+/).length).reduce((a, b) => a + b)
      ))
      await page.screenshot({ path: join(out, name + '-first.png') })
      assert.ok(rects.phone[3] <= height, 'Phone must be visible at first paint')
      if (process.env.AXE_PATH) {
        await page.addScriptTag({ path: process.env.AXE_PATH })
        const violations = await page.evaluate(async () => {
          const { violations } = await window.axe.run(document, {
            runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
          })
          return violations.map(({ id, nodes }) => [id, nodes.map(item => item.target)])
        })
        console.log('axe', violations)
        assert.deepEqual(violations, [])
      }
      const samples = await page.evaluate(async () => {
        const drawing = document.querySelector('.exploded')
        const piece = drawing.querySelector('.fastener')
        const { top, height } = drawing.getBoundingClientRect()
        const values = []
        for (const fraction of [0, .3, .6]) {
          scrollTo(0, top - innerHeight + fraction * (innerHeight + height))
          await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
          values.push(new DOMMatrix(getComputedStyle(piece).transform).m41)
        }
        return values
      })
      console.log('Locknut offsets', samples)
      assert.ok(samples[0] < samples[1] && samples[1] < samples[2] && samples[2] === 0)
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.evaluate(async () => {
        const frame = () => new Promise(resolve => requestAnimationFrame(resolve))
        for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * .7) {
          scrollTo(0, y)
          await frame()
        }
        scrollTo(0, document.documentElement.scrollHeight)
        await frame()
        await Promise.all([...document.images].filter(img => img.offsetWidth).map(img => img.decode()))
        scrollTo(0, 0)
        await frame()
      })
      assert.equal(await page.evaluate(() => document.getAnimations().length), 0)
      await page.screenshot({ path: join(out, name + '-full.png'), fullPage: true, scale: 'css' })
    }
    assert.ok(rects.links[3] <= height)
    if (rects.phone[3] > height) assert.ok(await page.locator('.quick-call').isVisible())
    if (process.env.TABLET_CHECK && !name) {
      await page.screenshot({ path: join(out, width + '.png'), fullPage: true })
    }
    if (await page.locator('#menu').isVisible()) {
      await page.locator('#menu').press('Enter')
      assert.ok(await page.locator('#navigation').isVisible())
      await page.keyboard.press('Escape')
      assert.ok(await page.locator('#navigation').isHidden())
    }
    for (const id of ['gem', 'clinics']) {
      await page.locator('#' + id + ' summary').press('Space')
      const picture = page.locator('.demonstration img:visible')
      await picture.evaluate(img => img.decode())
      assert.ok((await picture.getAttribute('src')).includes(id === 'gem' ? 'gem-' : 'clinic'))
      assert.ok((await layout(page)).overflow <= 0)
    }
    assert.deepEqual(errors, [])
    await page.close()
  }
} finally {
  await browser.close()
}
