#!/usr/bin/env node
// The 1200x630 share images, in the site's look: sand ground, the page's h1 in ink, its photo in a blue frame, the logo below.
// public/og/home.jpg uses the mission and the hero photo. Then one per page, from the built pages (run pnpm build first).
// A page with no photo at all gets the logo lockup instead.
import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
import sharp from 'sharp';
const { chromium } = createRequire(path.resolve('../../package.json'))('playwright');
const b64 = async (f) => (await fs.readFile(f)).toString('base64');
const [font, waves, lockup] = await Promise.all(['fonts/schibsted-grotesk.woff2', 'images/logo-waves.webp', 'images/logo-lockup.webp'].map((f) => b64(`public/${f}`)));
const head = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:S;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:400 900}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;background:#efe7d8;color:#00315c;font:700 26px/1.25 S;display:grid;grid-template-columns:600px 1fr;gap:48px;padding:56px;border-top:16px solid #005496}
.text{display:grid;align-content:space-between}h1{font-weight:800;letter-spacing:-.015em;line-height:1.08}
.who{display:flex;gap:18px;align-items:center;border-top:4px solid #005496;padding-top:18px;color:#005496}.who img{width:96px}
.frame{border:8px solid #005496;background:#005496}.frame img{width:100%;height:100%;object-fit:cover;display:block}
.mark{display:grid;place-content:center}.mark img{width:420px}
</style>`;
const who = `<div class="who"><img src="data:image/webp;base64,${waves}" alt=""><p>Rio Grande Headwaters Restoration Project<br>Alamosa, Colorado</p></div>`;
const size = (t) => (t.length > 70 ? 44 : t.length > 40 ? 54 : 66);
const card = async (title, photo, pos) => `${head}<style>h1{font-size:${size(title)}px}</style><div class="text"><h1>${title}</h1>${who}</div>${photo
  ? `<div class="frame"><img src="data:image/webp;base64,${await b64(`public/photos/${photo}-1200.webp`)}" style="object-position:${pos || '50% 50%'}"></div>`
  : `<div class="mark"><img src="data:image/webp;base64,${lockup}" alt=""></div>`}`;
const strip = (h) => h.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, '’').replace(/\s+/g, ' ').trim();
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  const shoot = async (html, file, q) => {
    await page.setContent(html, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await sharp(await page.screenshot()).jpeg({ quality: q, mozjpeg: true }).toFile(file);
  };
  await fs.mkdir('public/og', { recursive: true });
  const out = '.vercel/output/static';
  for (const f of (await fs.readdir(out, { recursive: true })).filter((f) => f.endsWith('index.html') && !f.startsWith('gone'))) {
    const doc = await fs.readFile(path.join(out, f), 'utf8'), key = f === 'index.html' ? 'home' : path.dirname(f).replace(/\//g, '-');
    const title = strip(doc.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1]);
    // The page photo, or else the first photo in the page.
    const img = (doc.match(/<figure class="(?:shot page__photo|hero__photo)"[\s\S]*?(<img [^>]*>)/) || doc.match(/<figure class="shot[^"]*"[\s\S]*?(<img [^>]*>)/))?.[1] || '';
    const photo = img.match(/src="\/photos\/([\w-]+)-\d+\.webp"/)?.[1], pos = img.match(/object-position: ([^";]+)/)?.[1];
    await shoot(await card(title, photo, pos), `public/og/${key}.jpg`, key === 'home' ? 84 : 80);
  }
} finally { await browser.close(); }
console.log('og: done');
