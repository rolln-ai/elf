import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
import { chromium } from 'playwright';
import fs from 'fs';
const chrome = await chromeLauncher.launch({ chromeFlags: ['--headless=new'] });
const rows = [];
for (const p of ['/', '/im-experiencing-abuse/', '/donate/', '/es/']) {
  const r = await lighthouse('https://safehousedenver.elf.rolln.ai' + p, { port: chrome.port, output: 'json', logLevel: 'error' });
  const l = r.lhr; const a = l.audits;
  rows.push({ p, perf: Math.round(l.categories.performance.score * 100), a11y: Math.round(l.categories.accessibility.score * 100), bp: Math.round(l.categories['best-practices'].score * 100), seo: Math.round(l.categories.seo.score * 100), LCP: a['largest-contentful-paint'].displayValue, CLS: a['cumulative-layout-shift'].displayValue, TBT: a['total-blocking-time'].displayValue, FCP: a['first-contentful-paint'].displayValue, bytes: a['total-byte-weight'].displayValue, failed: Object.values(a).filter((x) => x.score !== null && x.score < 0.9 && x.scoreDisplayMode === 'binary').map((x) => x.id), ver: l.lighthouseVersion });
}
await chrome.kill();
fs.writeFileSync('out/lighthouse.json', JSON.stringify(rows, null, 1)); console.log(JSON.stringify(rows));
