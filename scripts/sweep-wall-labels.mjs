// Width sweep for the workshop wall's shelf labels and gift tags.
// At every 10px from 320 to 1920 (plus the breakpoint edges) it measures every
// wall .label and .tag and fails if any of these is true:
//   - two labels or two tags intersect
//   - a label or tag leaves its own column (1px tolerance)
//   - a label is clipped by the wall's overflow, or its text is cut off
//     (scrollWidth > clientWidth, a word broken across lines, a word outside the tag)
//   - a label covers a gift on the shelf below
//   - labels on the same shelf have different heights
//   - the page scrolls sideways
// A second pass hovers every labelled door, since the label swings on hover.
//
// Usage: node scripts/sweep-wall-labels.mjs <url> [--json out.json] [--shots dir]
import { mkdirSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright';

const args = process.argv.slice(2);
const url = args[0];
const opt = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
if (!url) {
  console.error('usage: node scripts/sweep-wall-labels.mjs <url> [--json out.json] [--shots dir]');
  process.exit(2);
}

const widths = new Set();
for (let w = 320; w <= 1920; w += 10) widths.add(w);
// Either side of the 4-column (34rem) and 7-column (52rem) breakpoints.
for (const w of [543, 544, 545, 831, 832, 833]) widths.add(w);
const sweep = [...widths].sort((a, b) => a - b);

/** Runs in the page. Returns the failures and a few numbers for the report. */
function measure(tol) {
  const round = (n) => Math.round(n * 100) / 100;
  const box = (el) => {
    const r = el.getBoundingClientRect();
    return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height };
  };
  const hit = (a, b) => a.l < b.r - tol && b.l < a.r - tol && a.t < b.b - tol && b.t < a.b - tol;
  const fails = [];
  const wrap = document.querySelector('.wall-wrap');
  const wrapBox = box(wrap);
  const doors = [...document.querySelectorAll('.wall > .door')].map((el) => ({
    el,
    day: Number(el.dataset.day),
    cell: box(el),
    label: el.querySelector('.label'),
    tag: el.querySelector('.tag'),
  }));
  const cols = getComputedStyle(document.querySelector('.wall')).gridTemplateColumns.split(' ').length;

  const labels = doors.filter((d) => d.label).map((d) => ({ ...d, box: box(d.label) }));
  const tags = doors.filter((d) => d.tag).map((d) => ({ ...d, box: box(d.tag) }));

  for (const [kind, list] of [['label', labels], ['tag', tags]]) {
    for (const d of list) {
      if (d.box.l < d.cell.l - tol || d.box.r > d.cell.r + tol) {
        fails.push(`${kind} ${d.day} leaves its column by ${round(Math.max(d.cell.l - d.box.l, d.box.r - d.cell.r))}px`);
      }
      if (d.box.l < wrapBox.l - tol || d.box.r > wrapBox.r + tol) fails.push(`${kind} ${d.day} is clipped by the wall`);
    }
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        if (hit(list[i].box, list[j].box)) fails.push(`${kind}s ${list[i].day} and ${list[j].day} overlap`);
      }
    }
  }

  let maxLines = 0;
  for (const d of labels) {
    const name = d.label.querySelector('.label-name');
    for (const el of [d.label, ...d.label.children]) {
      if (el.scrollWidth > el.clientWidth + tol) fails.push(`label ${d.day} text is truncated (${el.className})`);
    }
    if (d.box.b > wrapBox.b + tol) fails.push(`label ${d.day} hangs ${round(d.box.b - wrapBox.b)}px below the wall`);
    // Each word must sit on one line, inside the tag.
    const text = name.firstChild;
    for (const m of text.data.matchAll(/\S+/g)) {
      const range = document.createRange();
      range.setStart(text, m.index);
      range.setEnd(text, m.index + m[0].length);
      const rects = [...range.getClientRects()].filter((r) => r.width > 0);
      if (new Set(rects.map((r) => Math.round(r.top))).size > 1) fails.push(`label ${d.day} breaks "${m[0]}" mid-word`);
      for (const r of rects) {
        // The tag is tilted, so compare against its bounding box.
        if (r.left < d.box.l - tol || r.right > d.box.r + tol) fails.push(`label ${d.day} word "${m[0]}" is outside the tag`);
      }
    }
    // One client rect per line box; per-word tops are unreliable on a tilted tag.
    const whole = document.createRange();
    whole.selectNodeContents(text);
    d.lines = [...whole.getClientRects()].filter((r) => r.width > 0).length;
    maxLines = Math.max(maxLines, d.lines);
    if (d.lines > 2) fails.push(`label ${d.day} name takes ${d.lines} lines`);
    // The label hangs below its plank; it must not cover a gift on the shelf below.
    for (const other of doors) {
      if (other.el === d.el) continue;
      for (const part of other.el.querySelectorAll('.box, .lid, .bow, .peek, .tag')) {
        if (hit(d.box, box(part))) fails.push(`label ${d.day} covers the ${part.classList[0]} of day ${other.day}`);
      }
    }
  }

  // Same shelf, same label height.
  const shelves = new Map();
  for (const d of labels) {
    const key = Math.round(d.cell.t);
    shelves.set(key, [...(shelves.get(key) ?? []), d]);
  }
  for (const shelf of shelves.values()) {
    const hs = shelf.map((d) => d.label.offsetHeight);
    if (Math.max(...hs) - Math.min(...hs) > tol) fails.push(`labels ${shelf.map((d) => d.day).join(', ')} have heights ${hs.join('/')}`);
  }

  const doc = document.documentElement;
  if (doc.scrollWidth > doc.clientWidth) fails.push(`page scrolls sideways by ${doc.scrollWidth - doc.clientWidth}px`);

  return {
    fails,
    cols,
    cell: round(doors[0].cell.w),
    labels: labels.map((d) => ({ day: d.day, w: round(d.box.w), h: d.label.offsetHeight, lines: d.lines, text: d.label.querySelector('.label-name').textContent })),
    maxLines,
  };
}

const browser = await chromium.launch({ channel: 'chrome' });
const rows = [];
for (const hover of [false, true]) {
  // bypassCSP: the page's CSP would block the style tag below.
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce', bypassCSP: true });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  // Transitions off, so a resize or a hover is measured in its final state.
  await page.addStyleTag({ content: '*, *::before, *::after { transition: none !important; animation: none !important; }' });
  for (const width of sweep) {
    await page.setViewportSize({ width, height: 900 });
    await page.locator('.wall').scrollIntoViewIfNeeded();
    if (!hover) {
      rows.push({ width, hover, ...(await page.evaluate(measure, 1)) });
      continue;
    }
    const fails = new Set();
    const hits = page.locator('.wall > .door:has(.label) > a.door-hit');
    for (let i = 0; i < (await hits.count()); i++) {
      await hits.nth(i).hover({ position: { x: 8, y: 8 } });
      for (const f of (await page.evaluate(measure, 1)).fails) fails.add(f);
    }
    await page.mouse.move(0, 0);
    rows.push({ width, hover, fails: [...fails] });
  }
  await ctx.close();
}

const shots = opt('--shots');
if (shots) {
  mkdirSync(shots, { recursive: true });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  for (const width of [1440, 960, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => document.fonts.ready);
    await page.locator('#calendar').scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.locator('#calendar').screenshot({ path: `${shots}/after-${width}.png` });
    console.log(`${shots}/after-${width}.png`);
  }
  await ctx.close();
}
await browser.close();

const rest = rows.filter((r) => !r.hover);
const bad = rows.filter((r) => r.fails.length);
const show = (r) =>
  `${String(r.width).padStart(4)}px  ${r.cols} cols  cell ${String(r.cell).padStart(6)}px  ` +
  r.labels.map((l) => `${l.day}:${l.w}x${l.h}`).join('  ');
console.log('\nAt rest, 7-column start and the 860-1000 band:');
for (const r of rest.filter((r) => r.width === 832 || (r.width >= 860 && r.width <= 1000))) console.log(show(r));
console.log('\nOther checkpoints:');
for (const r of rest.filter((r) => [320, 390, 540, 544, 830, 1280, 1440, 1920].includes(r.width))) console.log(show(r));
for (const r of bad) console.log(`FAIL ${r.width}px${r.hover ? ' (hover)' : ''}: ${r.fails.join('; ')}`);
const badWidths = new Set(bad.map((r) => r.width));
console.log(
  `\n${sweep.length} widths (${sweep[0]}-${sweep.at(-1)}), at rest and hovered: ` +
    (bad.length ? `${badWidths.size} widths FAIL` : 'all pass'),
);
const out = opt('--json');
if (out) writeFileSync(out, JSON.stringify(rows, null, 1));
process.exit(bad.length ? 1 : 0);
