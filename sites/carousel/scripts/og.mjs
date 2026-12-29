#!/usr/bin/env node
// The 1200x630 share image, public/og.jpg: the home page's painted headline over the bear.
import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
import sharp from 'sharp';
const { chromium } = createRequire(path.resolve('../../package.json'))('playwright');
const b64 = async (f) => (await fs.readFile(f)).toString('base64');
const [font, paint, grain, bear] = await Promise.all(['fonts/bitter.woff2', 'images/paint.webp', 'images/grain.webp', 'images/bear.webp'].map((f) => b64(`public/${f}`)));
const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Bitter;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:100 900}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;background:#f0c18f url(data:image/webp;base64,${grain});color:#251912;font:600 30px/1.3 Bitter;position:relative}
h1{display:flex;flex-wrap:wrap;justify-content:space-between;padding:34px 60px 0;font-size:122px;line-height:.99;font-weight:850;text-align:center}
span{background:#251912 url(data:image/webp;base64,${paint}) center 48%/cover;-webkit-background-clip:text;color:transparent;padding-bottom:12px;margin-bottom:-12px}span:first-child{width:100%}
img{position:absolute;width:560px;left:320px;bottom:0}p{position:absolute;bottom:52px;width:250px}p:last-child{right:60px;text-align:right}p:nth-of-type(1){left:60px}
</style><h1><span>Scott had never</span><span>carved</span><span>before.</span></h1><img src="data:image/webp;base64,${bear}"><p>Carousel of Happiness</p><p>Nederland, Colorado</p>`;
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await sharp(await page.screenshot()).jpeg({ quality: 86, mozjpeg: true }).toFile('public/og.jpg');
} finally { await browser.close(); }
