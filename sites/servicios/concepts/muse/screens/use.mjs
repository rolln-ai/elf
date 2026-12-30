// Visitor test for the muse concept. Run from the repo root:
//   timeout 300 node sites/servicios/concepts/muse/screens/use.mjs
import { chromium, webkit } from 'playwright';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png' };
const server = createServer(async (req, res) => {
  try {
    const path = req.url === '/' ? '/index.html' : req.url.split('?')[0];
    const body = await readFile(join(root, path));
    res.writeHead(200, { 'Content-Type': types[extname(path)] || 'application/octet-stream' });
    res.end(body);
  } catch { res.writeHead(404); res.end('not found'); }
});
await new Promise((r) => server.listen(0, r));
const base = `http://127.0.0.1:${server.address().port}/`;

let failures = 0;
function check(label, ok, detail = '') {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}${detail ? '  (' + detail + ')' : ''}`);
  if (!ok) failures++;
}

async function launch(engine) {
  if (engine === 'webkit') return webkit.launch();
  try { return await chromium.launch({ channel: 'chrome' }); }
  catch { return chromium.launch(); }
}

const viewports = [
  { name: '1440x900', width: 1440, height: 900 },
  { name: '1280x720', width: 1280, height: 720 },
  { name: '750x900', width: 750, height: 900 },
  { name: '390x844', width: 390, height: 844 },
];

for (const engine of ['chromium', 'webkit']) {
  const browser = await launch(engine);
  for (const vp of viewports) {
    const context = await browser.newContext({ viewport: vp });
    const page = await context.newPage();
    const errors = [];
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto(base, { waitUntil: 'networkidle' });
    const tag = `${engine} ${vp.name}`;

    const overflow = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth);
    check(`${tag} no horizontal scroll`, overflow <= 0, `overflow=${overflow}`);

    const first = await page.evaluate(() => {
      const bottom = (sel) => {
        const el = document.querySelector(sel);
        return el ? Math.round(el.getBoundingClientRect().bottom) : -1;
      };
      return {
        vh: window.innerHeight,
        h1: bottom('h1'),
        plain: bottom('.plain'),
        volunteer: bottom('.first-actions li:last-child'),
        donateHref: document.querySelector('.first-actions .btn')?.href || '',
      };
    });
    check(`${tag} first screen holds headline, plain line, and all three actions`,
      first.h1 > 0 && first.h1 <= first.vh && first.plain <= first.vh && first.volunteer <= first.vh,
      `h1=${first.h1} plain=${first.plain} volunteer=${first.volunteer} vh=${first.vh}`);
    check(`${tag} hero Donate goes to Colorado Gives`,
      first.donateHref === 'https://www.coloradogives.org/organization/serviciosdelaraza', first.donateHref);

    const found = await page.evaluate(() => {
      const text = document.body.innerText;
      const hrefs = [...document.querySelectorAll('a')].map((a) => a.getAttribute('href') || '');
      return {
        mainPhone: hrefs.includes('tel:+13034585851'),
        victim: hrefs.includes('tel:+13039535930') && text.includes('303.953.5930'),
        quickExit: hrefs.includes('https://www.google.com/'),
        clothing: text.includes('10:00 to 11:30 AM') && text.includes('2:00 to 3:30 PM'),
        testing: text.includes('Wednesdays, 1:00 to 5:00 PM') && text.includes('Mondays, 1:00 to 5:00 PM'),
        volunteer: hrefs.includes('https://forms.gle/yDJASqVmic8hmTnm8'),
        crisis: text.includes('1-844-493-8255') && text.includes('38255'),
        espanol: hrefs.includes('https://serviciosdelaraza.org/es/'),
        places: ['3131 W. 14th Ave.', '200 S. Sheridan Blvd.', '140 Sheridan Blvd.', '7190 Colorado Blvd.', '805 W. 4th St.']
          .every((a) => text.includes(a)),
        h1Count: document.querySelectorAll('h1').length,
        imgsAlt: [...document.querySelectorAll('img')].every((i) => i.hasAttribute('alt')),
      };
    });
    for (const [k, v] of Object.entries(found)) {
      if (k === 'h1Count') check(`${tag} exactly one h1`, v === 1, `count=${v}`);
      else check(`${tag} finds ${k}`, v === true);
    }

    // Header to a section, then Back.
    await page.click('.head-nav a[href="#places"]');
    await page.waitForTimeout(400);
    check(`${tag} header reaches #places`, page.url().endsWith('#places'), page.url());
    await page.goBack();
    await page.waitForTimeout(300);
    check(`${tag} Back returns from #places`, !page.url().endsWith('#places'), page.url());

    // Main action targets are at least 44 px tall.
    const small = await page.evaluate(() =>
      [...document.querySelectorAll('.btn, .head-nav a, .head-phone')]
        .filter((el) => el.offsetParent !== null && el.getBoundingClientRect().height < 44)
        .map((el) => `${el.textContent.trim()}=${Math.round(el.getBoundingClientRect().height)}`));
    check(`${tag} main targets at least 44px`, small.length === 0, small.join(', '));

    check(`${tag} no console errors`, errors.length === 0, errors.join(' | '));
    await context.close();
  }

  // Keyboard path and reduced motion, once per engine at desktop width.
  {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    await page.goto(base, { waitUntil: 'networkidle' });
    let focused = '';
    const key = engine === 'webkit' ? 'Alt+Tab' : 'Tab';
    for (let i = 0; i < 14; i++) {
      await page.keyboard.press(key);
      focused = await page.evaluate(() => document.activeElement?.textContent?.trim() || '');
      if (focused === 'Donate') break;
    }
    check(`${engine} keyboard reaches Donate`, focused === 'Donate', `focused="${focused}"`);
    await context.close();
  }
  {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto(base, { waitUntil: 'networkidle' });
    const style = await page.evaluate(() => {
      const img = document.querySelector('.chapter .face img');
      const cs = getComputedStyle(img);
      return { filter: cs.filter, animation: cs.animationName };
    });
    check(`${engine} reduced motion leaves portraits sharp and still`,
      style.filter === 'none' && (style.animation === 'none' || style.animation === ''),
      JSON.stringify(style));
    await context.close();
  }
  await browser.close();
}

// Extra widths for sideways scroll only.
{
  const browser = await launch('chromium');
  for (const w of [1024, 768, 320]) {
    const context = await browser.newContext({ viewport: { width: w, height: 900 } });
    const page = await context.newPage();
    await page.goto(base, { waitUntil: 'networkidle' });
    const overflow = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth);
    check(`chromium ${w}px no horizontal scroll`, overflow <= 0, `overflow=${overflow}`);
    await context.close();
  }
  await browser.close();
}

server.close();
console.log(failures === 0 ? 'ALL PASS' : `${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
