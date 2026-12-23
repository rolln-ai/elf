// The first screen, and the size of the big heads.
//   1. On every page at the sizes people hold (tablets both ways, short laptops
//      at 1280 by 720 and 1366 by 768, the usual desktops, and a phone), the
//      page's title (h1) starts on the screen, and the hours line sits right
//      under the header.
//   2. On every inner page at 1440 by 900 and 1280 by 720 (design review D1): the
//      title's bottom edge sits at y=560 or higher. At 1440 by 900 the lede (the
//      first paragraph of the title's words) is whole inside the first screen, and
//      so is the page's first action: the first button in the title's words, or
//      where there is none, a link in the lede, the head photo, a later link, or
//      the first bay below. At 1280 by 720 a line of the lede, and the top of the
//      head's button where it has one, must be inside the first screen; a whole
//      lede and a whole button beside a photo do not fit there without shrinking
//      the museum's text or the title below the 7.5rem cap, and a head with no
//      button holds only the museum's words.
//   3. On Plan Your Visit at 1440 by 900, the hours and the admission table start
//      within about two screens (2.2 at most) and Purchase Tickets within about two
//      and a half.
//   4. The type scale at 1440 (D1, D3, D7), on every page: a big head that sets in
//      three or more lines, and every head over working content, is at the 7.5rem
//      cap or under (the home page's bay heads stay big; they are the blend); the
//      pages of one kind (the four inquiry forms, the Get Involved pages) open at
//      one cap; and no big head runs past twelve words.
//   5. The home page's first screen (D2): at 1440 by 900, 1366 by 768, and 1280 by
//      720 at least one child's face (src/lib/faces.json, "children") is whole
//      inside the first screen; at 1440 by 1110 the words beside the photo, with
//      both links, are whole; the photo takes columns 1 to 8 and the words 9 to
//      12, starting at the photo's top edge; the first screen's beam is in place.
//   6. The home headline and the braces (D4, D13): at 390, 720, 768, 880, 1100,
//      1240, and 1440 the headline starts below the knee braces with every line
//      on the column line, and on phones the photo starts below them too.
// It prints the headline's size, its lines, the share of the lead photo showing,
// and whether a child's face is in view at each laptop size, for HANDOFF.md.
//   node scripts/check-first-screen.mjs [base-url] [paths...]
import { readFileSync } from 'node:fs';
import { input, launch } from './lib/browser.mjs';
const SIZES = [[390, 844], [768, 1024], [1024, 768], [1280, 720], [1366, 768], [1440, 900], [1920, 1080]];
const { base, paths } = input([]);
const faces = JSON.parse(readFileSync('src/lib/faces.json', 'utf8'));
const KINDS = {
  'the four inquiry forms': ['/education/outreach.html', '/education/outreach-kit-inquiry-form.html', '/education/tour-inquiry-form.html', '/education/pumpkin-patch-field-trips-inquiry-form.html'],
  'the Get Involved pages': ['/get-involved/', '/get-involved/donations.html', '/get-involved/membership.html', '/get-involved/volunteer.html', '/get-involved/legacy-gifts.html', '/get-involved/mailing-list.html'],
};
const isHome = (p) => p === '/' || p === '/welcome.html';
const browser = await launch();
let bad = 0, n = 0;
const fail = (m) => { bad++; console.log('FAIL ' + m); };
const open = async (width, height) => {
  const ctx = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
  return { ctx, page: await ctx.newPage() };
};
const go = async (page, p) => { await page.goto(base + p, { waitUntil: 'load' }); await page.evaluate(() => document.fonts.ready); };

// 1. Every page: the title starts on screen; the hours line sits under the header.
for (const [width, height] of SIZES) {
  const { ctx, page } = await open(width, height);
  for (const p of paths) {
    await go(page, p);
    const r = await page.evaluate(() => {
      const h1 = document.querySelector('main h1')?.getBoundingClientRect();
      const head = document.querySelector('.head-row')?.getBoundingClientRect();
      const hours = document.querySelector('.hours-line')?.getBoundingClientRect();
      return { h1: h1 && Math.round(h1.top), head: head && Math.round(head.bottom), hours: hours && Math.round(hours.top), fold: innerHeight };
    });
    n++;
    if (r.h1 == null) fail(`${p} @${width}x${height}: no h1`);
    else if (r.h1 >= r.fold) fail(`${p} @${width}x${height}: the h1 starts at ${r.h1} px, below the fold at ${r.fold}`);
    if (r.hours == null || Math.abs(r.hours - r.head) > 2) fail(`${p} @${width}x${height}: the hours line is not right under the header`);
  }
  await ctx.close();
}

// 2. Inner pages: the title, its lede, and the first action share the first screen.
const kindSize = {};
for (const [width, height] of [[1440, 900], [1280, 720]]) {
  const { ctx, page } = await open(width, height);
  for (const p of paths.filter((x) => !isHome(x))) {
    await go(page, p);
    const r = await page.evaluate(() => {
      const box = (el) => { if (!el) return null; const b = el.getBoundingClientRect(); return { top: Math.round(b.top), bottom: Math.round(b.bottom) }; };
      const head = document.querySelector('main .page-head');
      const h1 = head?.querySelector('h1');
      const note = head?.querySelector('.head-note');
      const action = head?.querySelector('.head-note .btn') ? ['button', head.querySelector('.head-note .btn')]
        : note?.querySelector('p')?.querySelector('a') ? ['link', note.querySelector('p').querySelector('a')]
        : head?.querySelector('.head-photo') ? ['photo', head.querySelector('.head-photo')]
        : note?.querySelector('a') ? ['link', note.querySelector('a')]
        : ['next bay', head?.nextElementSibling?.querySelector('.grid > :not(.sr)')];
      return { h1: box(h1), size: h1 && parseFloat(getComputedStyle(h1).fontSize), cap: h1?.dataset.size, lede: box(note?.querySelector('p')), action: [action[0], box(action[1])], fold: innerHeight };
    });
    n++;
    if (!r.h1) { fail(`${p} @${width}x${height}: no page head`); continue; }
    if (r.h1.bottom > 560) fail(`${p} @${width}x${height}: the title's bottom edge is at y=${r.h1.bottom}, below 560`);
    const strict = width === 1440;
    if (r.lede && (strict ? r.lede.bottom > r.fold : r.lede.top + 30 > r.fold)) fail(`${p} @${width}x${height}: the lede runs y=${r.lede.top} to ${r.lede.bottom}, ${strict ? 'past' : 'not starting before'} the fold at ${r.fold}`);
    const [what, b] = r.action;
    if (!b) fail(`${p} @${width}x${height}: no first action`);
    else if (!strict && what !== 'button') { /* the lede is the first screen's content */ }
    else if (what === 'photo' || what === 'next bay' || !strict ? b.top > r.fold - 24 : b.bottom > r.fold) fail(`${p} @${width}x${height}: the first action (${what}) is at y=${b.top} to ${b.bottom}, not inside the first screen`);
    if (width === 1440) kindSize[p] = r.cap;
  }
  await ctx.close();
}
for (const [kind, list] of Object.entries(KINDS)) {
  const caps = new Set(list.filter((p) => paths.includes(p)).map((p) => kindSize[p]));
  n++;
  if (caps.size > 1) fail(`${kind} open at more than one cap (${[...caps].join(', ')})`);
}

// 3 and 4. Plan Your Visit's working blocks, and the type scale on every page.
{
  const { ctx, page } = await open(1440, 900);
  for (const p of paths) {
    await go(page, p);
    const r = await page.evaluate(() => [...document.querySelectorAll('main .big')].filter((h) => h.getClientRects().length && !h.classList.contains('sr')).map((h) => {
      const size = parseFloat(getComputedStyle(h).fontSize);
      return { text: h.textContent.trim(), size, lines: Math.round(h.getBoundingClientRect().height / (size * 0.96)), working: h.hasAttribute('data-working'), title: h.tagName === 'H1' };
    }));
    for (const h of r) {
      n++;
      const words = h.text.split(/\s+/).length;
      if (words > 12) fail(`${p}: "${h.text.slice(0, 50)}" is ${words} words, too long for a big head`);
      if (isHome(p) && !h.title) continue;
      if (h.lines >= 3 && h.size > 120.5) fail(`${p}: "${h.text}" sets in ${h.lines} lines at ${Math.round(h.size)} px; three or more lines take the 7.5rem cap`);
      if (h.working && h.size > 120.5) fail(`${p}: "${h.text}" heads working content at ${Math.round(h.size)} px, over the 7.5rem cap`);
    }
    if (p === '/plan-your-visit/') {
      const at = await page.evaluate(() => {
        const y = (s) => { const e = document.querySelector(s); return e ? Math.round(e.getBoundingClientRect().top + scrollY) : null; };
        const buy = [...document.querySelectorAll('#admission .btn')].find((a) => /Purchase Tickets/.test(a.textContent));
        return { hours: y('#hours'), table: y('#admission .price-table'), buy: buy ? Math.round(buy.getBoundingClientRect().top + scrollY) : null };
      });
      n += 3;
      if (!(at.hours <= 1800)) fail(`${p}: the hours start at y=${at.hours}, past two screens`);
      if (!(at.table <= 1980)) fail(`${p}: the admission table starts at y=${at.table}, past about two screens`);
      if (!(at.buy <= 2250)) fail(`${p}: Purchase Tickets is at y=${at.buy}, past two and a half screens`);
      console.log(`Plan Your Visit at 1440x900: hours at y=${at.hours}, admission table at y=${at.table}, Purchase Tickets at y=${at.buy}`);
    }
  }
  await ctx.close();
}

// 5. The home page's first screen.
const home = async (width, height) => {
  const { ctx, page } = await open(width, height);
  await go(page, '/');
  const r = await page.evaluate((kids) => {
    const h1 = document.querySelector('.hero h1');
    const imgEl = document.querySelector('.hero-photo img');
    const img = imgEl.getBoundingClientRect();
    const fig = document.querySelector('.hero-photo').getBoundingClientRect();
    const note = document.querySelector('.hero-note').getBoundingClientRect();
    const grid = document.querySelector('.hero .grid');
    const g = grid.getBoundingClientRect();
    const gap = parseFloat(getComputedStyle(grid).columnGap);
    const col = (g.width - gap * 11) / 12;
    const line = (k) => g.left + (k - 1) * (col + gap); // left edge of column k
    const beam = getComputedStyle(document.querySelector('.hero .beam')).transform;
    // the children's faces, placed as the photo is cropped on screen (object-fit: cover)
    const cs = getComputedStyle(imgEl);
    const scale = Math.max(img.width / imgEl.naturalWidth, img.height / imgEl.naturalHeight);
    const dw = imgEl.naturalWidth * scale, dh = imgEl.naturalHeight * scale;
    const [px, py] = cs.objectPosition.split(' ').map((v) => parseFloat(v) / 100);
    const boxes = JSON.parse(imgEl.dataset.faces || '[]');
    const name = imgEl.currentSrc.split('/').pop().replace(/\..*$/, '');
    const children = (Object.entries(kids).find(([k]) => k !== '_about' && name.startsWith(k)) ?? [null, []])[1].map((i) => boxes[i]).filter(Boolean);
    const inView = children.filter(([x, y, w, h]) => {
      const top = img.top + (img.height - dh) * py + y * dh, bottom = top + h * dh;
      const left = img.left + (img.width - dw) * px + x * dw, right = left + w * dw;
      return top >= img.top && bottom <= Math.min(img.bottom, innerHeight) && left >= img.left && right <= img.right;
    }).length;
    const lh = parseFloat(getComputedStyle(h1).lineHeight);
    return {
      size: parseFloat(getComputedStyle(h1).fontSize), lines: Math.round(h1.getBoundingClientRect().height / lh),
      shown: Math.max(0, Math.min(img.bottom, innerHeight) - Math.max(img.top, 0)) / img.height,
      photo: [fig.left - line(1), fig.right - (line(9) - gap)], note: [note.left - line(9), note.right - g.right], noteTop: note.top - fig.top,
      noteWhole: note.bottom <= innerHeight, beam, kids: children.length, inView,
    };
  }, faces.children);
  await ctx.close();
  return r;
};
const shots = {};
for (const [w, h] of [[1440, 900], [1366, 768], [1280, 720], [1440, 1110]]) shots[`${w}x${h}`] = await home(w, h);
const a = shots['1440x900'];
n += 8;
if (a.photo.some((d) => Math.abs(d) > 2)) fail(`/ @1440: the photo is not on columns 1 to 8 (${a.photo.map(Math.round)})`);
if (a.note.some((d) => Math.abs(d) > 2)) fail(`/ @1440: the words are not on columns 9 to 12 (${a.note.map(Math.round)})`);
if (Math.abs(a.noteTop) > 2) fail(`/ @1440: the words do not start at the photo's top edge (${Math.round(a.noteTop)} px off)`);
if (!(a.beam === 'none' || a.beam === 'matrix(1, 0, 0, 1, 0, 0)')) fail(`/ @1440: the first screen's beam is not in place`);
for (const k of ['1440x900', '1366x768', '1280x720']) if (!shots[k].inView) fail(`/ @${k}: no child's face is whole inside the first screen (${shots[k].kids} children's faces in the photo's face map)`);
if (!shots['1440x900'].noteWhole || !shots['1440x1110'].noteWhole) fail(`/ : the words beside the lead photo are not whole in the first screen (1440x900 ${shots['1440x900'].noteWhole}, 1440x1110 ${shots['1440x1110'].noteWhole})`);

// 6. The home headline and the braces.
for (const width of [390, 720, 768, 880, 1100, 1240, 1440]) {
  const { ctx, page } = await open(width, 900);
  await go(page, '/');
  const r = await page.evaluate(() => {
    const hero = document.querySelector('.hero');
    const braces = [...hero.querySelectorAll('.brace')].map((b) => b.getBoundingClientRect());
    const low = Math.max(...braces.map((b) => b.bottom));
    const h1 = hero.querySelector('h1');
    const range = document.createRange(); range.selectNodeContents(h1);
    const lefts = [...new Set([...range.getClientRects()].filter((b) => b.width > 1).map((b) => Math.round(b.left)))];
    const grid = hero.querySelector('.grid').getBoundingClientRect();
    const photo = hero.querySelector('.hero-photo').getBoundingClientRect();
    return { low, h1: h1.getBoundingClientRect().top, lefts, col: Math.round(grid.left), indent: getComputedStyle(h1).textIndent, photo: photo.top, phone: innerWidth < 700 };
  });
  await ctx.close();
  n += 2;
  if (r.h1 < r.low) fail(`/ @${width}: the headline starts at y=${Math.round(r.h1)}, above the braces' foot at ${Math.round(r.low)}`);
  if (r.lefts.some((l) => Math.abs(l - r.col) > 2) || parseFloat(r.indent) !== 0) fail(`/ @${width}: the headline's lines do not all start on the column line (${r.lefts.join(', ')} vs ${r.col}; indent ${r.indent})`);
  if (r.phone && r.photo < r.low) { n++; fail(`/ @${width}: the lead photo starts at y=${Math.round(r.photo)}, over the braces (foot at ${Math.round(r.low)})`); }
}
await browser.close();
for (const [k, s] of Object.entries(shots)) console.log(`first screen at ${k}: headline ${s.size.toFixed(1)} px in ${s.lines} lines, ${Math.round(s.shown * 100)}% of the lead photo showing, ${s.inView} of ${s.kids} children's faces whole in view, words beside the photo ${s.noteWhole ? 'whole' : 'cut'}`);
console.log(`check-first-screen: ${bad} problem(s) in ${n} checks; the title on every page at ${SIZES.map((s) => s.join('x')).join(', ')}; title, lede, and first action at 1440x900 (whole) and 1280x720 (starting); the type scale at 1440; the home first screen and headline`);
process.exit(bad ? 1 : 0);
