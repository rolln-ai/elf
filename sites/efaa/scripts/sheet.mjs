// Tiles a set of screenshots into one image for review.
//   node scripts/sheet.mjs <out.png> <columns> <file...>
import { createRequire } from 'node:module';
import { resolve, basename } from 'node:path';
import { pathToFileURL } from 'node:url';
import { writeFileSync, rmSync } from 'node:fs';

const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const [out, cols, ...files] = process.argv.slice(2);
const html = `<body style="margin:0;padding:16px;background:#d9dde5;font:600 13px Arial"><div style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:16px;align-items:start">${files
  .map((f) => `<figure style="margin:0"><img src="${pathToFileURL(resolve(f)).href}" style="width:100%;display:block;box-shadow:0 1px 6px #0004"><figcaption style="padding-top:4px">${basename(f)}</figcaption></figure>`)
  .join('')}</div></body>`;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1800, height: 900 } });
const tmp = resolve(out + '.html');
writeFileSync(tmp, html);
await page.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
rmSync(tmp);
await page.screenshot({ path: out, fullPage: true });
await browser.close();
console.log(out);
