import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const conceptDir = path.resolve(__dirname, '..');
const outDir = __dirname;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
  '.woff2': 'font/woff2',
};

function startServer(rootDir) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const cleanUrl = (req.url || '/').split('?')[0];
      let rel = cleanUrl === '/' ? 'index.html' : cleanUrl.replace(/^\/+/, '');
      const fullPath = path.resolve(rootDir, rel);
      if (!fullPath.startsWith(rootDir) || !fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(fullPath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(fullPath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, url: `http://127.0.0.1:${port}/` });
    });
  });
}

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = 400;
    for (let y = 0; y <= document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 150));
  });
  await page.evaluate(async () => {
    const imgs = Array.from(document.images);
    await Promise.all(
      imgs.map((img) =>
        img.complete
          ? Promise.resolve()
          : new Promise((resolve) => {
              img.addEventListener('load', resolve, { once: true });
              img.addEventListener('error', resolve, { once: true });
            })
      )
    );
    await document.fonts.ready;
  });
}

async function main() {
  const { server, url } = await startServer(conceptDir);
  const browser = await chromium.launch();

  try {
    // 1. Desktop first screen (1440x900, normal motion)
    {
      const ctx = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        deviceScaleFactor: 1,
      });
      const page = await ctx.newPage();
      await page.goto(url, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(250);
      await page.screenshot({ path: path.join(outDir, 'desktop-first.png') });
      await ctx.close();
    }

    // 2. Desktop full page (1440 wide, reducedMotion: reduce)
    {
      const ctx = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        deviceScaleFactor: 1,
        reducedMotion: 'reduce',
      });
      const page = await ctx.newPage();
      await page.goto(url, { waitUntil: 'networkidle' });
      await scrollThrough(page);
      await page.screenshot({ path: path.join(outDir, 'desktop-full.png'), fullPage: true });
      await ctx.close();
    }

    // 3. Mobile first screen (390x844, deviceScaleFactor 2)
    {
      const ctx = await browser.newContext({
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 2,
        isMobile: true,
        hasTouch: true,
      });
      const page = await ctx.newPage();
      await page.goto(url, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(250);
      await page.screenshot({ path: path.join(outDir, 'mobile-first.png') });
      await ctx.close();
    }

    // 4. Mobile full page (390 wide, full page at 1x, reducedMotion: reduce)
    {
      const ctx = await browser.newContext({
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 1,
        isMobile: true,
        hasTouch: true,
        reducedMotion: 'reduce',
      });
      const page = await ctx.newPage();
      await page.goto(url, { waitUntil: 'networkidle' });
      await scrollThrough(page);
      await page.screenshot({ path: path.join(outDir, 'mobile-full.png'), fullPage: true });
      await ctx.close();
    }

    // 5. Automated layout, overflow, alignment, image, and word-count audit at 4 widths
    for (const width of [1440, 1024, 768, 390]) {
      const ctx = await browser.newContext({
        viewport: { width, height: 900 },
        reducedMotion: 'reduce',
      });
      const page = await ctx.newPage();
      await page.goto(url, { waitUntil: 'networkidle' });
      await scrollThrough(page);
      const report = await page.evaluate(() => {
        const overflow = document.documentElement.scrollWidth > window.innerWidth;
        const shells = Array.from(document.querySelectorAll('.shell')).map((el) => {
          const r = el.getBoundingClientRect();
          return { left: Math.round(r.left), right: Math.round(r.right), width: Math.round(r.width) };
        });
        const brokenImgs = Array.from(document.images)
          .filter((img) => !img.complete || img.naturalWidth === 0)
          .map((img) => img.src);
        const words = (document.body.innerText || '').trim().split(/\s+/).filter(Boolean).length;
        const h1Count = document.querySelectorAll('h1').length;
        const emDashes = (document.body.innerText || '').includes('\u2014');
        const spacedEnDashes = (document.body.innerText || '').includes(' \u2013 ');
        return {
          innerWidth: window.innerWidth,
          scrollWidth: document.documentElement.scrollWidth,
          overflow,
          uniqueLefts: [...new Set(shells.map((s) => s.left))],
          uniqueRights: [...new Set(shells.map((s) => s.right))],
          brokenImgs,
          words,
          h1Count,
          emDashes,
          spacedEnDashes,
        };
      });
      console.log(`Audit @${width}px:`, JSON.stringify(report));
      await ctx.close();
    }

    // 6. Verify CSS scroll-driven view() timelines progress when scrolling (no-preference motion)
    {
      const ctx = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        reducedMotion: 'no-preference',
      });
      const page = await ctx.newPage();
      await page.goto(url, { waitUntil: 'networkidle' });
      const sample = async (y) => {
        await page.evaluate((top) => window.scrollTo(0, top), y);
        await page.waitForTimeout(120);
        return page.evaluate(() => {
          const el = document.querySelector('.panoramic-wrap');
          const anim = el ? el.getAnimations()[0] : null;
          const style = el ? getComputedStyle(el) : null;
          return {
            hasViewTimeline: Boolean(anim && anim.timeline && anim.timeline.constructor.name === 'ViewTimeline'),
            currentTime: anim && anim.currentTime ? String(anim.currentTime) : null,
            clipPath: style ? style.clipPath : null,
          };
        });
      };
      const topState = await sample(0);
      const midState = await sample(700);
      const doneState = await sample(1150);
      console.log('Scroll motion check:', JSON.stringify({ topState, midState, doneState }));
      await ctx.close();
    }
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
