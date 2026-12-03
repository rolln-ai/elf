// Contact sheet: 1440 shots on the top row, 390 shots below, labelled.
// Usage: NODE_PATH=$(npm root -g) node sheet.mjs <dir> <ext> <out> <label=name> [<label=name> …]
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { writeFileSync, rmSync } from 'node:fs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const [dir, ext, out, ...items] = process.argv.slice(2);
const cells = items.map((i) => {
  const [label, name] = i.split('=');
  return { label, name };
});
const src = (n, w) => pathToFileURL(path.resolve(dir, `${n}-${w}.${ext}`)).href;
const html = `<!doctype html><meta charset="utf-8"><style>
  body{margin:0;background:#1b1b1b;color:#eee;font:600 22px/1.2 Helvetica,Arial,sans-serif;padding:28px}
  .row{display:grid;grid-template-columns:repeat(${cells.length},1fr);gap:24px;align-items:start;margin-bottom:28px}
  figure{margin:0} figcaption{margin:0 0 10px} img{display:block;width:100%;border:1px solid #444}
  .m img{width:46%} small{font-weight:400;color:#aaa;font-size:15px;margin-left:8px}
</style>
<div class="row">${cells.map((c) => `<figure><figcaption>${c.label}<small>1440</small></figcaption><img src="${src(c.name, 1440)}"></figure>`).join('')}</div>
<div class="row m">${cells.map((c) => `<figure><figcaption>${c.label}<small>390</small></figcaption><img src="${src(c.name, 390)}"></figure>`).join('')}</div>`;
const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
const page = await browser.newPage({ viewport: { width: Math.min(560 * cells.length + 56, 3200), height: 900 } });
const tmp = path.resolve(dir, '.sheet.html');
writeFileSync(tmp, html);
await page.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
rmSync(tmp);
await page.screenshot({ path: out, fullPage: true, type: out.endsWith('.jpg') ? 'jpeg' : 'png', ...(out.endsWith('.jpg') ? { quality: 78 } : {}) });
await browser.close();
console.log('ok', out);
