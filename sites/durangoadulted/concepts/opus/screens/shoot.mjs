// Screenshots for the "opus" concept. Run from the repo root:
//   node sites/durangoadulted/concepts/opus/screens/shoot.mjs
// Serves the repo root on a local port and loads the concept at its sub-path,
// so relative URLs are tested the way a static host would serve them.
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright';
import sharp from 'sharp';

const ROOT = process.cwd();
const PATH = '/sites/durangoadulted/concepts/opus/';
const OUT = join(ROOT, 'sites/durangoadulted/concepts/opus/screens');
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };

const server = http.createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  const file = normalize(join(ROOT, p));
  if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  try {
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream' });
    res.end(body);
  } catch { res.writeHead(404); res.end('not found'); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}${PATH}`;

const browser = await chromium.launch();

async function shoot({ name, width, height, scale = 1, full = false }) {
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: scale,
    reducedMotion: full ? 'reduce' : 'no-preference',
  });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  if (full) {
    // A fixed dock would be painted mid-page in one tall capture: let it sit at the page end instead.
    await page.addStyleTag({ content: '.dock { position: static !important; } body { padding-bottom: 0 !important; }' });
    // Scroll top to bottom so lazy images load, then return to the top.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
      window.scrollTo(0, 0);
    });
    await page.waitForLoadState('networkidle');
  } else {
    await page.waitForTimeout(1600); // let the hero's arms finish opening
  }
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  // Palette PNG keeps the folder small (the full-page shots are otherwise 4 MB each).
  const png = await page.screenshot({ fullPage: full });
  await sharp(png).png({ palette: true, quality: 92, effort: 8 }).toFile(join(OUT, `${name}.png`));
  console.log(`${name}.png  ${width}x${height}@${scale}  horizontal overflow: ${overflow}px`);
  await ctx.close();
}

await shoot({ name: 'desktop-first', width: 1440, height: 900 });
await shoot({ name: 'desktop-full', width: 1440, height: 900, full: true });
await shoot({ name: 'mobile-first', width: 390, height: 844, scale: 2 });
await shoot({ name: 'mobile-full', width: 390, height: 844, scale: 2, full: true });

await browser.close();
server.close();
