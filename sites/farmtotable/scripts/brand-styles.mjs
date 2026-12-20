import { chromium } from 'playwright';
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('https://www.coloradofarmtotable.org/', { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
await p.waitForTimeout(2000);
const r = await p.evaluate(() => {
  const pick = (el) => { const c = getComputedStyle(el); return { text: el.innerText.trim().slice(0, 40), font: c.fontFamily, size: c.fontSize, weight: c.fontWeight, color: c.color, bg: c.backgroundColor }; };
  const out = [];
  for (const sel of ['h1', 'h2', 'h4', 'p', '#SITE_HEADER a', 'a[data-testid=linkElement]']) for (const el of [...document.querySelectorAll(sel)].slice(0, 4)) out.push([sel, pick(el)]);
  return out;
});
console.log(JSON.stringify(r, null, 1));
await b.close();
