// Screenshot a local HTML file. usage: node shot.mjs <abs-html> <out.png|jpg> [width] [height] [fullPage 0|1] [clipHeight]
import { chromium } from 'playwright';
const [,, file, out, w = '1440', h = '900', full = '0', clipH] = process.argv;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1, isMobile: +w < 500, hasTouch: +w < 500 });
await p.goto('file://' + file); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1500);
const jpg = out.endsWith('.jpg');
const opts = { path: out, type: jpg ? 'jpeg' : 'png', ...(jpg ? { quality: 72 } : {}) };
if (clipH) opts.clip = { x: 0, y: 0, width: +w, height: +clipH }, opts.fullPage = true; else opts.fullPage = full === '1';
await p.screenshot(opts); await b.close();
