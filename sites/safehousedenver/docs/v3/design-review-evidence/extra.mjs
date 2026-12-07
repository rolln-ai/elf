import { chromium } from 'playwright';
const base = 'https://safehousedenver.elf.rolln.ai';
const out = process.argv[2];
const b = await chromium.launch();
for (const [n, w, h, dsf] of [['zoom200-phone-195', 195, 422, 2], ['zoom150-phone-260', 260, 563, 1.5], ['landscape-844x390', 844, 390, 1]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: dsf });
  for (const u of ['/', '/help/in-danger/']) {
    await p.goto(base + u, { waitUntil: 'load' });
    const r = await p.evaluate(() => { const v = (a) => { const r = a.getBoundingClientRect(); return r.width > 0 && r.height > 0; }; const tels = [...document.querySelectorAll('a[href^="tel:"]')].filter(v).map((a) => a.getAttribute('href').slice(4) + '@' + Math.round(a.getBoundingClientRect().top)); const c = document.querySelector('.choices a, .house a'); return { firstTels: tels.slice(0, 4), firstChoiceY: c && Math.round(c.getBoundingClientRect().top), callbar: getComputedStyle(document.querySelector('.callbar')).position + '/' + getComputedStyle(document.querySelector('.callbar')).display, fixedCall: getComputedStyle(document.querySelector('.fixed-call')).display, headerBottom: Math.round(document.querySelector('.site-header').getBoundingClientRect().bottom), vh: innerHeight }; });
    console.log(n, u, JSON.stringify(r));
    if (n !== 'zoom200-phone-195') await p.screenshot({ path: `${out}/${n}-${u === '/' ? 'home' : 'help-in-danger'}.png` });
  }
  await p.close();
}
// focus ring of the fixed crisis chip on a day page, and the radio on donate
{
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(base + '/donate/', { waitUntil: 'load' });
  for (let i = 0; i < 3; i++) await p.keyboard.press('Tab');
  await p.screenshot({ path: `${out}/focus-1440-donate-crisis-chip.png`, clip: { x: 840, y: 0, width: 600, height: 64 } });
  for (let i = 0; i < 13; i++) await p.keyboard.press('Tab');
  await p.screenshot({ path: `${out}/focus-1440-donate-frequency.png`, clip: { x: 840, y: 200, width: 500, height: 440 } });
  // contrast of amber outline button on day ground
  console.log(await p.evaluate(() => { const a = document.querySelector('main .btn--call-outline, aside .btn--call-outline'); return a ? getComputedStyle(a).borderColor + ' on ' + getComputedStyle(a.closest('[class]')).backgroundColor : 'none on donate'; }));
  await p.goto(base + '/services/', { waitUntil: 'load' });
  console.log(await p.evaluate(() => [...document.querySelectorAll('main a.btn')].map((a) => a.className + ' border ' + getComputedStyle(a).borderColor + ' bg ' + getComputedStyle(a).backgroundColor + ' color ' + getComputedStyle(a).color).join(' | ')));
  await p.goto(base + '/help/safe-place/', { waitUntil: 'load' });
  console.log(await p.evaluate(() => document.querySelector('.path__side').innerText.replace(/\n+/g, ' / ')));
  await p.close();
}
await b.close();
