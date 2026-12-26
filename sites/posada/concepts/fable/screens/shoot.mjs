// Screenshots for the Day 26 "fable" concept (Posada, Pueblo).
// Run from the repo root: timeout 180 node sites/posada/concepts/fable/screens/shoot.mjs
// Serves the concept folder from a throwaway local server at a sub-path, so relative URLs are tested too.
// Extra arguments pick shots by name (for example: desktop-first mobile-first).
// If this checkout has no node_modules, set ELF_ROOT to a checkout that has (playwright and sharp are root packages).
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(path.join(process.env.ELF_ROOT || process.cwd(), 'package.json'));
const { chromium } = require('playwright');
const sharp = require('sharp');

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.json': 'application/json' };
const base = '/concepts/fable/';

export async function serve() {
  const server = createServer(async (req, res) => {
    try {
      let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      if (!p.startsWith(base)) { res.writeHead(404).end(); return; }
      p = p.slice(base.length) || 'index.html';
      const file = path.join(root, p);
      if (!file.startsWith(root)) { res.writeHead(403).end(); return; }
      const body = await readFile(file);
      res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' }).end(body);
    } catch { res.writeHead(404).end(); }
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  return { server, url: `http://127.0.0.1:${server.address().port}${base}` };
}

// Scroll top to bottom so lazy images load, then return to the top.
export async function loadAll(page) {
  await page.evaluate(async () => {
    const step = Math.round(innerHeight * 0.7);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    scrollTo(0, 0);
    await Promise.all([...document.images].map((i) => (i.complete ? null : new Promise((r) => { i.onload = i.onerror = r; }))));
    await new Promise((r) => setTimeout(r, 200));
  });
}

const shots = [
  { name: 'desktop-first', width: 1440, height: 900, dsf: 1, full: false },
  { name: 'desktop-full', width: 1440, height: 900, dsf: 1, full: true },
  { name: 'mobile-first', width: 390, height: 844, dsf: 2, full: false, mobile: true },
  { name: 'mobile-full', width: 390, height: 844, dsf: 1, full: true, mobile: true },
];

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const only = process.argv.slice(2);
  const { server, url } = await serve();
  const browser = await chromium.launch();
  try {
    for (const s of shots) {
      if (only.length && !only.includes(s.name)) continue;
      const ctx = await browser.newContext({
        viewport: { width: s.width, height: s.height },
        deviceScaleFactor: s.dsf,
        isMobile: !!s.mobile,
        hasTouch: !!s.mobile,
        // Full pages use reduced motion, so every lineup is shot closed.
        reducedMotion: s.full ? 'reduce' : 'no-preference',
      });
      const page = await ctx.newPage();
      await page.goto(url, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      if (s.full) await loadAll(page);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      const shot = await page.screenshot({ fullPage: s.full });
      // Full pages are long, and the phone first screen is shot at 2x: save those as 8-bit palette PNGs so the folder stays small.
      const png = s.full || s.mobile ? sharp(shot).png({ palette: true, quality: 92, effort: 8 }) : sharp(shot).png({ compressionLevel: 9 });
      await png.toFile(path.join(here, `${s.name}.png`));
      console.log(`${s.name}: ${s.width} wide, horizontal overflow ${overflow}px`);
      await ctx.close();
    }
  } finally {
    await browser.close();
    server.close();
  }
}
