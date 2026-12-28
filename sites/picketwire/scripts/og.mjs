#!/usr/bin/env node
// The 1200x630 share image, public/og.jpg: the home page's headline over the line of people.
import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
import sharp from 'sharp';
const { chromium } = createRequire(path.resolve('../../package.json'))('playwright');
const b64 = async (f) => (await fs.readFile(f)).toString('base64');
const font = await b64('public/fonts/anek-latin.woff2');
// name, height
const line = await Promise.all([['dancers', 158], ['lamp', 225], ['coat', 265], ['gown', 265], ['book', 252], ['pirates', 205]].map(async ([n, h]) => `<img style="height:${h}px" src="data:image/webp;base64,${await b64(`public/cast/${n}.webp`)}">`));
const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Anek;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:500 800;font-stretch:100% 108%}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;background:linear-gradient(#ffc61a 584px,#fffaf0 584px);color:#1a1014;font-family:Anek;text-align:center}
h1{font-weight:800;font-stretch:108%;font-size:92px;line-height:1.02;letter-spacing:-.022em;padding-top:52px}p{font-weight:500;font-size:32px;margin-top:18px}
div{position:absolute;left:0;right:0;bottom:46px;display:flex;justify-content:center;align-items:flex-end;gap:14px}img:nth-child(3){margin-right:-34px;z-index:1}
</style><h1>New faces are<br>always welcome</h1><p>Picketwire Players, La Junta, Colorado</p><div>${line.join('')}</div>`;
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await sharp(await page.screenshot()).jpeg({ quality: 86, mozjpeg: true }).toFile('public/og.jpg');
} finally { await browser.close(); }
