import assert from 'node:assert/strict'
import { chromium, webkit } from 'playwright'
import sharp from 'sharp'

const url = process.argv[2] ?? 'http://127.0.0.1:49291/'
const external = {
  visit: 'https://www.google.com/maps/dir/?api=1&destination=Carousel+of+Happiness+20+Lakeview+Dr+Nederland+CO+80466',
  volunteer: 'https://carouselofhappiness.org/volunteer/',
  donate: 'https://carouselofhappiness.org/once-donate/'
}
const timeout = setTimeout(() => {
  console.error('Visitor test exceeded 55 seconds')
  process.exit(1)
}, 55000)

async function visit(browser, width, height, keyboard) {
  const touch = !keyboard && width < 1000
  const page = await browser.newPage({ viewport: { width, height }, hasTouch: touch, timezoneId: 'Asia/Tokyo' })
  const label = [browser.browserType().name(), width, keyboard ? 'keys' : touch ? 'tap' : 'click'].join(' ')
  const errors = []
  page.setDefaultTimeout(3500)
  page.on('pageerror', e => errors.push(e.message))
  page.on('console', e => { if (e.type() === 'error') errors.push(e.text()) })
  const select = selector => page.locator(selector)
  async function tabTo(selector) {
    for (let n = 0; n < 38; n++) {
      if (await page.evaluate(s => document.activeElement.matches(s), selector)) return
      const back = await page.evaluate(s => {
        const current = document.activeElement
        return current !== document.body && Boolean(current.compareDocumentPosition(document.querySelector(s)) & Node.DOCUMENT_POSITION_PRECEDING)
      },selector)
      // On macOS, Option+Tab includes links in WebKit keyboard traversal.
      const tab = browser.browserType().name() === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab'
      await page.keyboard.press(back ? 'Shift+' + tab : tab)
    }
    assert.fail(label + ' cannot tab to ' + selector)
  }
  async function hit(selector) {
    const item = select(selector)
    if (keyboard) {
      await tabTo(selector)
      if (selector.startsWith('nav')) {
        await page.keyboard.press('Home')
        await page.waitForFunction(() => scrollY < 2)
      }
    }
    else await item.scrollIntoViewIfNeeded()
    const ok = await item.evaluate(el => {
      const { x, y, width, height } = el.getBoundingClientRect()
      return width >= 44 && height >= 44 && el.contains(document.elementFromPoint(x + width/2, y + height/2))
    })
    assert(ok, label + ' covered or small ' + selector)
    if (keyboard) await page.keyboard.press('Enter')
    else if (touch) await item.tap()
    else await item.click()
  }
  try {
    await page.clock.setFixedTime(new Date('2026-12-30T06:15:00Z'))
    await page.goto(url)
    await page.evaluate(() => document.fonts.ready)
    await select('h1').waitFor()
    const cover = await page.evaluate(() => {
      const bottom = s => document.querySelector(s).getBoundingClientRect().bottom
      return Math.max(bottom('.today'),bottom('.intro')) <= innerHeight
    })
    assert(cover, label + ' first screen')
    assert.equal(await select('.today p').textContent(), 'Open today 11am to 5pm')
    assert.equal(await select('h1').count(), 1)
    assert.equal(await page.getByRole('heading', { name: 'Scott had never carved before.', exact: true }).count(), 1)
    assert.equal(await select('.gallery a').count(), 12)
    for (const id of ['story', 'animals', 'visit', 'volunteer', 'donate']) {
      await hit('nav a[href="#' + id + '"]')
      await page.waitForURL(url + '#' + id)
      const bounds = await select('#' + id + ' h2').first().boundingBox()
      assert(bounds.y >= (await select('header').boundingBox()).height - 1 && bounds.y < height, label + ' heading ' + id)
      if (id === 'animals') {
        await hit('.gallery > :first-child a')
        const animal = select('#animal-name')
        assert.equal(await animal.textContent(), 'Rooster')
        assert.match(await select('dialog q').textContent(), /pearl necklace/)
        if (keyboard) await page.keyboard.press('ArrowRight')
        else await hit('.next')
        assert.equal(await animal.textContent(), 'Rabbit')
        if (keyboard) await page.keyboard.press('ArrowLeft')
        else await hit('.prev')
        assert.equal(await animal.textContent(), 'Rooster')
        if (keyboard) {
          const expected = await select('.gallery > div').evaluateAll(items => items.map(item => [
            item.querySelector('span').textContent, item.querySelector('q').textContent, item.querySelector('a').href
          ]))
          for (const entry of expected) {
            assert.deepEqual(await select('dialog').evaluate(async el => {
              const image = el.querySelector('img')
              await image.decode()
              return [el.querySelector('h3').textContent, el.querySelector('q').textContent, image.src]
            }), entry)
            await page.keyboard.press('ArrowRight')
          }
          assert.equal(await animal.textContent(), 'Rooster')
        }
        if (keyboard) await page.keyboard.press('Escape')
        else await hit('.close')
        assert(!(await select('dialog').isVisible()))
      }
      if (id === 'visit') {
        assert.equal(await select('#visit [data-today]').textContent(), 'Open today 11am to 5pm')
        assert.equal(await select('tbody tr').count(), 7)
      }
      if (id in external) {
        const link = '#' + id + ' a[href="' + external[id] + '"]'
        assert(await select(link).isVisible(), label + ' missing ' + id + ' link')
        if (keyboard) await tabTo(link)
      }
      await page.goBack()
      await page.waitForURL(url)
      await page.waitForFunction(() => scrollY < 2).catch(() => assert.fail(label + " Back after " + id))
    }
    const tiny = await page.evaluate(() => [...document.querySelectorAll('a')].filter(el => {
      const b = el.getBoundingClientRect()
      return b.width < 44 || b.height < 44
    }).map(el => el.outerHTML))
    assert.deepEqual(tiny, [])
    assert.deepEqual(errors, [])
    console.log('Pass', label)
  } finally {
    await page.close()
  }
}

async function edges(browser) {
  const page = await browser.newPage()
  await page.goto(url)
  await page.evaluate(() => document.fonts.ready)
  const positions = await page.evaluate(() => {
    const frames = []
    for (const time of [0, 690, 1390]) {
      const effects = document.getAnimations()
      if (!effects.length) throw Error('Missing cover animation')
      for (const a of effects) a.currentTime = time
      frames.push([...document.querySelectorAll('h1 span,.bear,.intro,.today')].map(el => el.getBoundingClientRect().toJSON()))
    }
    return frames
  })
  assert.deepEqual(positions[0],positions[1])
  assert.deepEqual(positions[0],positions[2])
  for (const width of [1440,1280,1024,951,768,750,701,700,390,320]) {
    await page.setViewportSize({ width, height: width === 1280 ? 720 : 900 })
    const issues = await page.evaluate(() => {
      const errors = []
      if (document.documentElement.scrollWidth > innerWidth) errors.push('overflow')
      for (const span of document.querySelectorAll('h1 span')) {
        if (span.clientHeight > parseFloat(getComputedStyle(span).lineHeight) + 1) errors.push('wrapped')
      }
      for (const link of document.querySelectorAll('nav a')) {
        const b = link.getBoundingClientRect()
        if (b.right > innerWidth || b.left < 0 || b.height < 44 || b.width < 44) errors.push(link.textContent)
      }
      return errors
    })
    assert.deepEqual(issues, [], browser.browserType().name() + ' ' + width + ' ' + issues)
  }
  await page.setViewportSize({ width: 750, height: 900 })
  await page.evaluate(() => scrollBy(0,55))
  await page.waitForTimeout(1450)
  assert.equal(await page.evaluate(() => document.getAnimations().filter(a => a.playState === 'running').length), 0)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const [day,label] of [
    ['2026-12-30','Open today 11am to 5pm'], ['2027-01-01','Open today 10am to 5pm'],
    ['2027-01-03','Open today 10am to 5pm'], ['2027-01-04','Open today 11am to 5pm'],
    ['2027-01-05','Closed today'], ['2027-01-06','Closed today']
  ]) {
    await page.clock.setFixedTime(new Date(day + 'T15:00:00Z'))
    await page.reload()
    assert.equal(await page.locator('.today p').textContent(), label)
    assert.equal(await page.locator('#winter').isVisible(), day <= '2027-01-03')
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0)
  }
  await page.close()
  const basic = await browser.newPage({ javaScriptEnabled: false })
  await basic.goto(url)
  assert(await basic.locator('#winter').isVisible())
  assert(await basic.locator('.gallery q').first().isVisible())
  assert.equal(await basic.locator('tbody tr').count(), 7)
  await basic.close()
  console.log('Pass', browser.browserType().name(), 'widths, dates, reduced motion, and no JS')
}

async function contrast() {
  const lum = (r, g, b) => [r,g,b].reduce((sum,v,i) => sum +
    (v < 11 ? v / 3294.6 : ((v/255 + .055) / 1.055) ** 2.4) * [.2126,.7152,.0722][i], 0)
  const asset = name => sharp(new URL('../assets/' + name + '.webp', import.meta.url).pathname)
  const grain = await asset('grain').flatten({background:'#f0c18f'}).raw().toBuffer()
  let darkest = 1
  for (let i = 0; i < grain.length; i += 3) darkest = Math.min(darkest, lum(grain[i], grain[i+1], grain[i+2]))
  const ratio = fg => (darkest + .05) / (fg + .05)
  const pairs = {ink: ratio(lum(37,25,18)), link: ratio(lum(148,32,25)), button: 1.05 / (lum(209,31,47) + .05)}
  assert(Math.min(...Object.values(pairs)) >= 4.5)
  for (const name of ['wood', 'paint']) {
    const data = await asset(name).removeAlpha().raw().toBuffer()
    let brightest = 0
    for (let i = 0; i < data.length; i += 3) brightest = Math.max(brightest, lum(data[i], data[i+1], data[i+2]))
    assert(ratio(brightest) >= 3)
    pairs[name] = ratio(brightest)
  }
  console.log('Contrast', pairs)
}

try {
  await contrast()
  await Promise.all([chromium, webkit].map(async type => {
    const browser = await type.launch(type === chromium ? { channel: 'chrome' } : {})
    try {
      for (const [w,h] of [[1440,900],[750,900],[390,844]]) {
        for (const keyboard of [false,true]) await visit(browser,w,h,keyboard)
      }
      await edges(browser)
    } finally {
      await browser.close()
    }
  }))
} finally {
  clearTimeout(timeout)
}
