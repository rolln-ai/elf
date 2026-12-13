// Counts the words a visitor can see on a page (default: the home page), in
// a real browser at 1440 on the day it runs: header, main, and footer with the
// preview note. Text the page hides (past events, notices out of their
// dates, the closed menu), visually hidden text, alt text, and the skip link
// are not counted.
//   node scripts/words.mjs <base-url> [path]
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
const require = createRequire(resolve(import.meta.dirname, '../../../package.json'));
const { chromium } = require('playwright');
const [base = 'http://localhost:41130', p = '/'] = process.argv.slice(2);
const browser = await chromium.launch({ channel: 'chrome' });
const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 }, timezoneId: 'America/Denver' })).newPage();
await page.goto(base.replace(/\/$/, '') + p, { waitUntil: 'load' });
const r = await page.evaluate(() => {
  const count = (root) => {
    if (!root) return 0;
    let n = 0;
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (t) => {
        const el = t.parentElement;
        if (!el || el.closest('.skip, .visually-hidden, script, style, [hidden], details:not([open]) > :not(summary)')) return NodeFilter.FILTER_REJECT;
        if (!el.getClientRects().length || getComputedStyle(el).visibility === 'hidden') return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    while (walk.nextNode()) n += walk.currentNode.textContent.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
    return n;
  };
  return { header: count(document.querySelector('.site-header')), main: count(document.querySelector('main')), footer: count(document.querySelector('.site-footer')) };
});
await browser.close();
console.log(`words on ${p}: ${r.header + r.main + r.footer} visible (header ${r.header}, main ${r.main}, footer with the preview note ${r.footer})`);
