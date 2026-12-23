// Second pass: Firespring keeps lightbox, accordion, and tab text hidden (display: none),
// so the main crawl skips it. This pass un-hides every element and saves each page's
// full text, hidden parts included, to docs/crawl/full-text/.
// Run from the repo root after crawl.mjs: node sites/wmmi/scripts/crawl-hidden.mjs
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { redactAll } from './lib/private-links.mjs';
const OUT = 'sites/wmmi/docs/crawl/full-text';
fs.mkdirSync(OUT, { recursive: true });
const index = JSON.parse(fs.readFileSync('sites/wmmi/docs/crawl/_index.json', 'utf8'));
const b = await chromium.launch();
const page = await b.newPage({ viewport: { width: 1440, height: 900 } });
for (const p of index) {
  // Withheld pages (status 'withheld', see PRIVATE in crawl.mjs) are never fetched.
  if (p.status !== 200 || /^\/education\/education-volunteer\.html(\/|$)/i.test(new URL(p.url).pathname)) {
    if (p.status === 'withheld') fs.writeFileSync(path.join(OUT, p.file.replace(/\.md$/, '.txt')), `Source: ${p.url}\n\n${p.note}\n`);
    continue;
  }
  await page.goto(p.url, { waitUntil: 'domcontentloaded', timeout: 40000 });
  await page.waitForTimeout(800);
  const text = await page.evaluate(() => {
    for (const s of document.querySelectorAll('header, footer, nav, script, style, noscript, iframe')) s.remove();
    for (const e of document.querySelectorAll('body *')) { if (getComputedStyle(e).display === 'none') e.style.setProperty('display', 'block', 'important'); if (getComputedStyle(e).visibility === 'hidden') e.style.setProperty('visibility', 'visible', 'important'); }
    for (const h of document.querySelectorAll('h1,h2,h3,h4,h5,h6')) h.prepend('#'.repeat(+h.tagName[1]) + ' ');
    return (document.querySelector('main') || document.body).innerText;
  });
  const clean = text.split('\n').map((l) => l.replace(/[ \t]+/g, ' ').trim()).filter(Boolean).filter((l, i, a) => l !== a[i - 1]).join('\n');
  fs.writeFileSync(path.join(OUT, p.file.replace(/\.md$/, '.txt')), `Source: ${p.url}\n\n${redactAll(clean)}\n`);
}
await b.close();
console.log('done');
