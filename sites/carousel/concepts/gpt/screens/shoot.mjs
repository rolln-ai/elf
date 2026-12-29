import { chromium } from 'playwright'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const url = process.argv[2] ?? 'http://127.0.0.1:49291/'
const browser = await chromium.launch({ channel: 'chrome' })
try {
  for (const [name, width, height, deviceScaleFactor] of [
    ['desktop', 1440, 900, 1], ['laptop', 1280, 720, 1], ['small', 1024, 768, 1],
    ['tablet', 750, 900, 1], ['mobile', 390, 844, 2], ['narrow', 320, 740, 1]
  ]) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor })
    const capture = async (file, fullPage = false) => {
      const path = fileURLToPath(new URL(file + '.png', import.meta.url))
      const image = await page.screenshot({ fullPage, scale: fullPage ? 'css' : 'device' })
      await sharp(image).png({ compressionLevel: 9 }).toFile(path)
    }
    await page.goto(url)
    await page.evaluate(() => document.fonts.ready)
    if (name === 'desktop') {
      for (const [i, time] of [20, 690, 1280].entries()) {
        await page.evaluate(ms => {
          for (const a of document.getAnimations()) {
            a.pause()
            a.currentTime = ms
          }
        }, time)
        await capture('motion-' + (i + 1))
      }
    }
    await page.emulateMedia({ reducedMotion: 'reduce' })
    if (['desktop', 'tablet', 'mobile'].includes(name)) await capture(name + '-first')
    else await page.screenshot({ path: '/tmp/gpt-' + name + '.png' })
    if (['desktop', 'mobile'].includes(name)) {
      await page.evaluate(() => Promise.all([...document.images].filter(i => i.src).map(i => {
        i.loading = 'eager'
        return i.decode()
      })))
      await capture(name + '-full', true)
    }
    await page.close()
  }
} finally {
  await browser.close()
}
