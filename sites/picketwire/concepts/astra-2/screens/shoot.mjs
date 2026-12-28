import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import sharp from 'sharp'

const url = new URL('../index.html', import.meta.url).href
const path = name => fileURLToPath(new URL(name + '.png', import.meta.url))
const browser = await chromium.launch({ channel: 'chrome' })
const views = [
  [1440, 900, 'desktop'], [390, 844, 'mobile'], [1280, 800], [1024, 768],
  [768, 1024], [750, 870], [750, 750], [750, 600], [390, 665], [360, 640],
]
const stateNames = { 3: 'turn', 5: 'stage', 9: 'welcome' }
const destinations = { show: 'tickets', join: 'get-involved', give: 'donate' }

async function checkTasks(page) {
  for (const [id, route] of Object.entries({ ...destinations, contact: null })) {
    const button = page.locator('main [popovertarget="' + id + '"]')
    await button.focus()
    await page.keyboard.press('Enter')
    const section = page.locator('#' + id)
    assert(await section.isVisible())
    if (route) assert.equal(await section.locator('[href^="https:"]').getAttribute('href'),
      'https://www.picketwireplayers.org/' + route + '/')
    if (process.env.PROOF && id === 'show') {
      const { width, height } = page.viewportSize()
      await page.screenshot({ path: path('proof-' + width + '-' + height + '-show') })
    }
    await page.keyboard.press('Tab')
    assert(await section.locator('a:focus').count())
    await page.keyboard.press('Escape')
    assert(!(await section.isVisible()))
    assert(await button.evaluate(el => el === document.activeElement))
  }
}

async function capture(width, height, name) {
  const phone = width <= 390
  const page = await browser.newPage({
    viewport: { width, height }, deviceScaleFactor: name === 'mobile' ? 2 : 1,
    isMobile: phone, hasTouch: phone,
  })
  const errors = []
  page.on('pageerror', error => errors.push(error))
  await page.goto(url)
  await page.evaluate(() => document.fonts.ready)
  assert.equal(await page.locator('h1').count(), 1)
  const stack = []
  const snap = id => page.screenshot({ path: path(id) })
  async function scroll(frame) {
    await page.evaluate(i => scrollTo(0, Math.round((document.documentElement.scrollHeight - innerHeight) * i / 9)), frame)
    await page.waitForSelector('.marks i.on:nth-child(' + (frame + 1) + ')', { timeout: 3000 })
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
    assert.equal(await page.locator('.stage').isVisible(), frame === 5)
  }
  for (let frame = 0; frame <= 9; frame++) {
    await scroll(frame)
    if (name && frame === 0) await snap(name + '-first')
    if (name === 'desktop' && stateNames[frame]) await snap('state-' + stateNames[frame])
    if (process.env.PROOF && !name && [0, 5, 8, 9].includes(frame)) {
      await snap('proof-' + width + '-' + height + '-' + frame)
    }
    // A single fullPage exposure misses all but the first sticky frame. Capture
    // one viewport per screen of scroll height and join them at CSS resolution.
    if (name && [0, 2, 5, 7, 9].includes(frame)) {
      stack.push({ input: await page.screenshot({ scale: 'css' }), top: stack.length * height, left: 0 })
    }
  }
  if (name) {
    const fullHeight = await page.evaluate(() => document.documentElement.scrollHeight)
    assert.equal(fullHeight, stack.length * height)
    await sharp({ create: { width, height: fullHeight, channels: 3, background: 'white' } })
      .composite(stack).png().toFile(path(name + '-full'))
  }
  for (let frame = 8; frame >= 0; frame--) await scroll(frame)
  await checkTasks(page)
  await page.locator('.step').click()
  await page.waitForSelector('.marks i:nth-child(2).on')
  assert.deepEqual(errors, [])
  await page.close()
  console.log(width, height, 'OK')
}

try {
  for (const view of views) await capture(...view)
  for (const options of [{ javaScriptEnabled: false }, { reducedMotion: 'reduce' }]) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, ...options })
    await page.goto(url)
    assert.equal(await page.locator('.passages p:visible').count(), 6)
    assert(await page.locator('.stage').isVisible())
    if (process.env.PROOF) await page.screenshot({ path: path('proof-static'), fullPage: true })
    await checkTasks(page)
    await page.close()
    console.log(options, 'OK')
  }
} finally {
  await browser.close()
}
