#!/usr/bin/env node
// The 1200x630 share images: public/og/home.jpg (the home headline beside the Comida es vida truck, in the stepped frame),
// then one per page, from the built pages (run pnpm build first): that page's h1 beside its poster photo.
// A page with no poster photo, such as Victim Support, gets the seal, and Victim Support also gets the crisis line.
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
  const out = '.vercel/output/static', site = JSON.parse(await fs.readFile('src/content/site.json', 'utf8'));
  const strip = (h) => h.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, '’').replace(/\s+/g, ' ').trim();
  for (const f of (await fs.readdir(out, { recursive: true })).filter((f) => f.endsWith('index.html') && f !== 'index.html' && !f.startsWith('gone'))) {
    const doc = await fs.readFile(path.join(out, f), 'utf8'), key = path.dirname(f).replace(/\//g, '-');
    const title = strip(doc.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1]);
    const photo = doc.match(/<div class="frame"><img src="\/photos\/([\w-]+)-\d+\.webp"/)?.[1];
    const pos = photo && doc.match(/<div class="frame"><img [^>]*style="object-position: ([^"]+)"/)?.[1];
    const crisis = key === 'victim-support';
    const side = photo
      ? `<div class="frame"><img src="data:image/webp;base64,${await b64(`public/photos/${photo}-1200.webp`)}" style="object-position:${pos || '50% 50%'}"></div>`
      : `<div class="mark"><img src="data:image/webp;base64,${seal}" alt="">${crisis ? `<p>24/7 Crisis Line<b>${site.crisisLine}</b></p>` : ''}</div>`;
    const card = html.replace(/<div class="text">[\s\S]*$/, '') + `<style>h1{font-size:${title.length > 60 ? 44 : title.length > 34 ? 52 : 64}px}.mark{display:grid;place-content:center;justify-items:center;gap:24px;text-align:center}.mark img{width:220px}.mark b{display:block;font:400 56px/1.1 Dela;color:#931a1d}</style><div class="text"><h1>${title}</h1><div class="who"><img src="data:image/webp;base64,${seal}" alt=""><p>Servicios de La Raza<br>Denver and Pueblo, Colorado</p></div></div>${side}`;
    await page.setContent(card, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await sharp(await page.screenshot()).jpeg({ quality: 80, mozjpeg: true }).toFile(`public/og/${key}.jpg`);
  }
} finally { await browser.close(); }
