#!/usr/bin/env node
// The 1200x630 share image, public/og/home.jpg: the home headline on gold over the Comida es vida truck, in the stepped frame.
import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
import sharp from 'sharp';
const { chromium } = createRequire(path.resolve('../../package.json'))('playwright');
const b64 = async (f) => (await fs.readFile(f)).toString('base64');
const [dela, rubik, truck, seal] = await Promise.all(['fonts/dela-gothic-one.woff2', 'fonts/rubik.woff2', 'photos/mural-truck-comida-es-vida-1200.webp', 'images/seal-160.webp'].map((f) => b64(`public/${f}`)));
const steps = 'polygon(0 24px,8px 24px,8px 16px,16px 16px,16px 8px,24px 8px,24px 0,calc(100% - 24px) 0,calc(100% - 24px) 8px,calc(100% - 16px) 8px,calc(100% - 16px) 16px,calc(100% - 8px) 16px,calc(100% - 8px) 24px,100% 24px,100% calc(100% - 24px),calc(100% - 8px) calc(100% - 24px),calc(100% - 8px) calc(100% - 16px),calc(100% - 16px) calc(100% - 16px),calc(100% - 16px) calc(100% - 8px),calc(100% - 24px) calc(100% - 8px),calc(100% - 24px) 100%,24px 100%,24px calc(100% - 8px),16px calc(100% - 8px),16px calc(100% - 16px),8px calc(100% - 16px),8px calc(100% - 24px),0 calc(100% - 24px))';
const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Dela;src:url(data:font/woff2;base64,${dela}) format('woff2')}
@font-face{font-family:Rubik;src:url(data:font/woff2;base64,${rubik}) format('woff2');font-weight:400 700}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;background:#ffc62c;color:#034548;font:500 28px/1.3 Rubik;display:grid;grid-template-columns:560px 1fr;gap:48px;padding:56px}
h1{font:400 58px/1.1 Dela;letter-spacing:-.01em}h1 span{color:#931a1d;display:block}
.text{display:grid;align-content:space-between}.who{display:flex;gap:18px;align-items:center;border-top:4px solid;padding-top:18px}.who img{width:84px}
.frame{background:#034548;padding:8px;clip-path:${steps};align-self:stretch}.frame img{width:100%;height:100%;object-fit:cover;object-position:8% 50%;clip-path:${steps}}
</style><div class="text"><h1>Food, clothing, and basic necessities <span>should never be out of reach.</span></h1><div class="who"><img src="data:image/webp;base64,${seal}" alt=""><p>Servicios de La Raza<br>Denver and Pueblo, Colorado</p></div></div><div class="frame"><img src="data:image/webp;base64,${truck}"></div>`;
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await fs.mkdir('public/og', { recursive: true });
  await sharp(await page.screenshot()).jpeg({ quality: 84, mozjpeg: true }).toFile('public/og/home.jpg');
} finally { await browser.close(); }
