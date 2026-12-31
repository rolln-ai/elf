#!/usr/bin/env node
// Screenshots of built pages for a quick look: node scripts/shoot.mjs /path/ [/other/] [--full] [--w=1440,390]
// Serves .vercel/output/static on a loopback port. Output: /tmp-style folder given by SHOTS (default ./.shots).
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import fs from 'node:fs';
import { extname, join } from 'node:path';

const ROOT = '.vercel/output/static', OUT = process.env.SHOTS || '.shots';
const args = process.argv.slice(2);
const full = args.includes('--full');
const widths = (args.find((a) => a.startsWith('--w=')) || '--w=1440,390').slice(4).split(',').map(Number);
const paths = args.filter((a) => a.startsWith('/'));
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.xml': 'application/xml' };
const server = createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  const f = join(ROOT, p);
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end(fs.readFileSync(join(ROOT, '404.html'))); }
  res.writeHead(200, { 'Content-Type': types[extname(f)] || 'application/octet-stream' });
  res.end(fs.readFileSync(f));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;
fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
for (const w of widths) {
  const page = await browser.newPage({ viewport: { width: w, height: w > 800 ? 900 : 844 }, deviceScaleFactor: 1 });
  for (const p of paths) {
    await page.goto(base + p, { waitUntil: 'networkidle' });
    if (full) { await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } window.scrollTo(0, 0); }); await page.waitForTimeout(300); }
    const name = `${OUT}/${(p.replace(/\//g, '_') || '_')}-${w}${full ? '-full' : ''}.png`;
    await page.screenshot({ path: name, fullPage: full });
    const info = await page.evaluate(() => ({ over: document.documentElement.scrollWidth > innerWidth, words: (document.querySelector('main')?.innerText || '').split(/\s+/).filter(Boolean).length }));
    console.log(name, info.over ? 'OVERFLOW' : '', `words:${info.words}`);
  }
  await page.close();
}
await browser.close(); server.close();
