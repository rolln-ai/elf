// Run with a static server in the concept folder. No external link gets followed.
import { chromium, webkit } from 'playwright';
import assert from 'node:assert/strict';

const root = process.env.URL || 'http://127.0.0.1:8734/';
const paths = ['shows', 'join', 'give', 'visit'];
const rooms = {stage:'join', pit:'join', seats:'give', lobby:'shows', front:'visit', booth:'join', costumes:'join', barn:'join'};
const official = 'https://www.picketwireplayers.org/';
const started = Date.now();
const failures = [];

async function audit(page, label) {
  const issues = await page.evaluate(() => {
    const issues = [];
    const start = scrollY;
    const shown = element => element.getClientRects().length > 0 && element.getBoundingClientRect().width;
    if (document.documentElement.scrollWidth > innerWidth) issues.push('horizontal overflow');
    if ([...document.querySelectorAll('h1')].filter(shown).length !== 1) issues.push('h1 count');
    for (const target of document.querySelectorAll('a,button,label')) {
      if (!shown(target)) continue;
      target.scrollIntoView({block:'center'});
      const box = target.getBoundingClientRect();
      const name = target.textContent.trim();
      if (box.width < 44 || box.height < 44) issues.push('small ' + name + ' ' + box.width + 'x' + box.height);
      if (box.left < -.5 || box.right > innerWidth + .5) issues.push('offscreen ' + name);
      const hits = [target, ...target.querySelectorAll('.room span,input')];
      for (const hit of hits) {
        const r = hit.getBoundingClientRect();
        if (r.top > innerHeight || r.bottom < 0) hit.scrollIntoView({block:'center'});
        const point = hit.getBoundingClientRect();
        const over = document.elementFromPoint(point.x+point.width/2, point.y+point.height/2);
        if (!target.contains(over)) issues.push('covered ' + name + ' by ' + over?.tagName);
      }
      if (document.querySelector('header').getBoundingClientRect().top !== 0) issues.push('menu scrolled away');
    }
    scrollTo(0,start);
    return issues;
  });
  assert.deepEqual(issues, [], label + ' ' + issues.join(', '));
}

async function test(browser, width, mode) {
  const engine = browser.browserType().name();
  const id = engine + ' ' + width + ' ' + mode;
  const errors = [];
  const page = await browser.newPage({
    viewport: {width, height:width === 390 ? 844 : 900},
    reducedMotion:mode === 'keyboard' ? 'reduce' : 'no-preference',
    javaScriptEnabled:mode !== 'static',
    hasTouch:mode === 'pointer' && width < 800,
  });
  const find = selector => page.locator(selector);
  const key = press => page.keyboard.press(press);
  const tab = engine === 'webkit' ? 'Alt+Tab' : 'Tab';
  page.setDefaultTimeout(5500);
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) });
  page.on('response', response => { if (!response.ok() && response.status() !== 304) errors.push(response.url()) });
  async function focus(selector) {
    for (let i=0;i<55;i++) {
      if (await page.evaluate(s => document.activeElement.matches(s),selector)) return;
      await key(tab);
    }
    throw Error('Could not tab to ' + selector);
  }
  async function press(selector) {
    if (mode === 'keyboard') {
      await focus(selector);
      await key(selector.includes('input') ? 'Space':'Enter');
    } else if (width < 800) await find(selector).tap();
    else await find(selector).click();
  }
  async function link(selector,href) {
    assert.equal(await find(selector).getAttribute('href'),href);
    if (mode === 'keyboard') await focus(selector);
  }
  async function check(section) {
    await find('#'+section).waitFor({state:'visible'});
    assert.equal(new URL(page.url()).hash, '#'+section);
    await find('.scene img').evaluate(img => img.decode());
    if (mode !== 'keyboard') {
      assert.equal(await page.evaluate(() => scrollY), 0, 'Section opened partway down');
      await audit(page,section);
    }
  }
  async function task(section) {
    if (section === 'shows') {
      assert.match(await find('#shows').innerText(),/Nothing is on sale/);
      await link('#shows a:first-of-type[href^=https]:not(.action)',official+'tickets/');
      await link('#shows a[href^=tel]','tel:7193848320');
      await link('#shows .action',official+'gift-certificates/');
    } else if (section === 'join') {
      assert.equal(await find('.jobs input').count(),21);
      if (mode !== 'keyboard') await audit(page,'jobs');
      for (const job of ['orchestra musicians','rehearsal pianists']) await press('input[value="'+job+'"]');
      const draft = new URL(await find('#email').getAttribute('href'));
      assert.equal(draft.pathname,'info@picketwireplayers.org');
      assert.match(draft.searchParams.get('body'),/orchestra musicians and rehearsal pianists/);
      await link('#email',draft.href);
      await link('#join a[href^=tel]','tel:7193848320');
      await link('#join a[href^=https]',official+'get-involved/');
    } else if (section === 'give') {
      if (mode === 'keyboard') {
        await focus('input[value=Bronze]');
        await key('Space');
        await key('ArrowDown');
        await key('ArrowDown');
      } else await press('input[value=Gold]');
      assert.ok(await find('input[value=Gold]').isChecked());
      assert.match(await find('.amount').innerText(),/Gold.*\$100 to \$249/);
      await link('#give .action',official+'donate/');
    } else {
      const map = new URL(await find('#visit .action').getAttribute('href'));
      assert.equal(map.searchParams.get('destination'),'802 San Juan Ave, La Junta, CO 81050');
      await link('#visit .action',map.href);
      await link('#visit a[href^=tel]','tel:7193848320');
      assert.match(await find('#visit').innerText(),/four wheelchair seats/);
    }
  }
  try {
    await page.goto(root);
    await page.evaluate(()=>document.fonts.ready);
    if (mode !== 'keyboard') await audit(page,'home');
    if (mode === 'static') {
      for (const section of paths) {
        await find('header nav a[href="#'+section+'"]').click();
        assert.equal(new URL(page.url()).hash, '#'+section);
        assert.ok(await find('#'+section+' a').first().isVisible());
      }
      await audit(page,'no JS jobs');
    } else if (mode !== 'layout') {
      for (const section of paths) {
        await press('header nav a[href="#'+section+'"]');
        await check(section);
        await task(section);
        if (mode === 'keyboard') await key('Escape');
        else await page.goBack();
        await find('#home').waitFor({state:'visible'});
      }
      for (const [room,section] of Object.entries(rooms)) {
        await press('.room.'+room);
        await check(section);
        assert.equal(await page.getAttribute('body','data-lit'),room);
        await press('.back');
        await find('#home').waitFor({state:'visible'});
      }
      // Walk from room to room without going home, then come all the way back.
      await press('.room.stage');
      for (const room of ['pit','costumes','seats']) {
        await press('.hops [data-room='+room+']');
        await check(rooms[room]);
        assert.equal(await page.getAttribute('body','data-lit'),room);
      }
      for (const room of ['costumes','pit','stage']) {
        await page.goBack();
        await find('.hops [data-room='+room+'][aria-current]').waitFor();
      }
      await page.goBack();
      await find('#home').waitFor({state:'visible'});
      if (mode === 'pointer') {
        for (const section of paths) {
          await page.goto(root+'#'+section);
          await check(section);
          await press('header nav a[href="#home"]');
        }
      }
    }
    assert.deepEqual(errors,[]);
    console.log('PASS',id);
  } catch (error) {
    failures.push(id);
    console.error(id,page.url(),error.message,errors);
  } finally {
    await page.close();
  }
}
await Promise.all([chromium,webkit].map(async engine => {
  const browser = await engine.launch();
  try {
    await Promise.all([
      ...[1440,750,390].map(width=>test(browser,width,'pointer')),
      test(browser,750,'keyboard'),
      ...[1280,1024,768,320].map(width=>test(browser,width,'layout')),
      test(browser,320,'static'),
    ]);
  } finally {await browser.close()}
}));
console.log(((Date.now()-started)/1000).toFixed(1)+'s elapsed');
assert.deepEqual(failures,[]);
