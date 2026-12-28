import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
const url = process.env.URL || 'http://127.0.0.1:8734/';
const out = fileURLToPath(new URL('./',import.meta.url));
const browser = await chromium.launch();
await Promise.all([[1440,900],[390,844]].map(async ([width,height]) => {
  const mobile = width === 390;
  const file = name => out + name + '.png';
  const prefix = mobile ? 'mobile' : 'desktop';
  const page = await browser.newPage({viewport:{width,height},deviceScaleFactor:mobile?2:1});
  page.on('pageerror', e => console.log(e.message));
  page.on('console', m => {if(m.type()==='error') console.log(m.text())});
  await page.goto(url);
  const settle = () => page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].filter(i => i.src).map(i => i.decode()));
    await Promise.all(document.getAnimations().map(a => a.finished.catch(()=>{})));
  });
  await settle();
  await page.screenshot({path:file(prefix+'-first')});
  await page.screenshot({path:file(prefix+'-full'),fullPage:true});
  if(width === 1440) for (const room of ['lobby','pit','seats']) {
    await page.locator('.'+room).click();
    if (room==='seats') await page.getByLabel('Gold').check();
    if (room==='pit') {
      for (const job of ['Orchestra musicians','Rehearsal pianists']) await page.getByLabel(job).check();
    }
    await page.mouse.move(0,0);
    await settle();
    await page.screenshot({path:file('state-'+room)});
    await page.locator('.back').click();
  }
}));
await browser.close();
