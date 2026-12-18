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
  '.js': 'application/javascript; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.json': 'application/json; charset=utf-8',
};

function startServer(rootDir) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const cleanUrl = (req.url || '/').split('?')[0];
      // Support serving from a sub-path to verify relative URLs work anywhere
      const relPath = cleanUrl.replace(/^\/preview\/gemini/, '') || '/';
      const filePath = path.join(rootDir, relPath === '/' ? 'index.html' : relPath);
      if (!filePath.startsWith(rootDir) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, url: `http://127.0.0.1:${port}/preview/gemini/` });
    });
  });
}

async function scrollToLoadAll(page) {
  await page.evaluate(async () => {
    const step = Math.max(300, Math.floor(window.innerHeight * 0.7));
    for (let y = 0; y <= document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 90));
    }
    window.scrollTo(0, document.body.scrollHeight);
    await new Promise((r) => setTimeout(r, 150));
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 150));
  });
  // Ensure every image finished decoding
  await page.evaluate(async () => {
    await Promise.all(
      Array.from(document.images).map((img) =>
        img.complete ? Promise.resolve() : new Promise((res) => { img.onload = res; img.onerror = res; })
      )
    );
  });
}

const { server, url } = await startServer(conceptDir);
const browser = await chromium.launch();

try {
  // 1. Desktop first screen (1440x900)
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(outDir, 'desktop-first.png') });
    await ctx.close();
  }

  // 2. Desktop full page (1440 wide, reducedMotion: 'reduce')
  {
    const ctx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
      reducedMotion: 'reduce',
    });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await scrollToLoadAll(page);
    await page.screenshot({ path: path.join(outDir, 'desktop-full.png'), fullPage: true });
    await ctx.close();
  }

  // 3. Mobile first screen (390x844, deviceScaleFactor 2)
  {
    const ctx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      hasTouch: true,
      isMobile: true,
    });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(outDir, 'mobile-first.png') });
    await ctx.close();
  }

  // 4. Mobile full page (390 wide, reducedMotion: 'reduce')
  {
    const ctx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 1,
      hasTouch: true,
      isMobile: true,
      reducedMotion: 'reduce',
    });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await scrollToLoadAll(page);
    await page.screenshot({ path: path.join(outDir, 'mobile-full.png'), fullPage: true });
    await ctx.close();
  }

  // Verification audit across 1440, 1024, 768, 390
  for (const width of [1440, 1024, 768, 390]) {
    const height = width === 390 ? 844 : 900;
    const ctx = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await scrollToLoadAll(page);

    const metrics = await page.evaluate(() => {
      const overflow = document.documentElement.scrollWidth > window.innerWidth;
      const shells = Array.from(document.querySelectorAll('.grid-shell'));
      const leftEdges = [...new Set(shells.map((el) => Math.round(el.getBoundingClientRect().left)))];
      const rightEdges = [...new Set(shells.map((el) => Math.round(el.getBoundingClientRect().right)))];
      const brokenImages = Array.from(document.images)
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.src);
      const words = document.body.innerText.trim().split(/\s+/).filter(Boolean).length;
      const mainWords = document.querySelector('main').innerText.trim().split(/\s+/).filter(Boolean).length;
      const smallTargets = Array.from(document.querySelectorAll('a, button'))
        .filter((el) => !el.classList.contains('skip-link'))
        .filter((el) => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.height > 0 && r.height < 44;
        })
        .map((el) => ({ text: el.innerText.trim(), h: Math.round(el.getBoundingClientRect().height) }));
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        overflow,
        leftEdges,
        rightEdges,
        brokenImages,
        words,
        mainWords,
        smallTargets,
      };
    });
    console.log(`[${width}px]`, JSON.stringify(metrics));
    await ctx.close();
  }
} finally {
  await browser.close();
  server.close();
}
