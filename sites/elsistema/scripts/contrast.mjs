// Color contrast, enforced. Runs in "pnpm build".
//
// 1. Reads src/styles/tokens.css: the brand colors, and the set of jobs each
//    ground gives them (.on-black, .on-white, .on-teal, .on-gold, .on-crimson),
//    with and without prefers-contrast: more.
// 2. On every ground, checks words, headings, buttons, button labels, lines, and
//    the focus ring: 4.5:1 for words, 3:1 for marks (WCAG 2.2, 1.4.3 and 1.4.11).
//    Also the crimson Donate button on black, and the parts of the stage.
// 3. Checks that the CSS and the components hold no raw color, and use a brand
//    color directly only for the drawn instruments, the page's own ground, and
//    the skip link.
//
//   node scripts/contrast.mjs            check and print
import fs from 'node:fs';

const strip = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '');
const css = strip(fs.readFileSync('src/styles/tokens.css', 'utf8'));
const more = css.match(/@media \(prefers-contrast: more\) \{([\s\S]*)\}\s*$/);
if (!more) throw new Error('contrast: tokens.css has no prefers-contrast: more block');
const blocks = (text) => Object.fromEntries([...text.matchAll(/([^{}\s][^{}]*)\{([^{}]*)\}/g)].map((m) => [m[1].trim(), Object.fromEntries([...m[2].matchAll(/(--[a-z-]+):\s*([^;]+);/g)].map((d) => [d[1], d[2].trim()]))]));
const plain = blocks(css.slice(0, more.index)), high = blocks(more[1]);
const brand = plain[':root'];
const grounds = Object.keys(plain).filter((k) => k.startsWith('.on-'));
const JOBS = ['--ground', '--ink', '--head', '--act', '--act-ink', '--rule', '--focus'];
const hex = (v, where) => {
  const name = /^var\((--[a-z-]+)\)$/.exec(v ?? '')?.[1];
  if (!name || !/^#[0-9a-f]{6}$/i.test(brand[name] ?? '')) throw new Error(`contrast: ${where} must be one brand color, written var(--name). It is "${v}"`);
  return brand[name];
};
const lum = (h) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

const PAIRS = [
  ['--ink', '--ground', 4.5, 'words'], ['--head', '--ground', 4.5, 'headings and links'], ['--act-ink', '--act', 4.5, 'a button’s label'],
  ['--act', '--ground', 3, 'a button'], ['--rule', '--ground', 3, 'lines between rows'], ['--focus', '--ground', 3, 'the focus ring'],
];
const problems = [], rows = [];
const test = (where, what, a, b, min) => {
  const r = ratio(a, b);
  rows.push([where, what, a, b, r, min]);
  if (r < min) problems.push(`${what} on ${where} is ${r.toFixed(2)}:1, under ${min}:1`);
  return r;
};
for (const g of grounds) {
  for (const j of JOBS) if (!plain[g][j]) problems.push(`${g} sets no ${j}`);
  const at = (set, j) => hex(set[j], `${g} ${j}`);
  const loud = { ...plain[g], ...high[g] };
  for (const [fg, bg, min, what] of PAIRS) {
    const a = test(g, what, at(plain[g], fg), at(plain[g], bg), min);
    const h = test(`${g}, more contrast`, what, at(loud, fg), at(loud, bg), min);
    if (h + 0.005 < a) problems.push(`more contrast: ${what} on ${g} drops from ${a.toFixed(2)}:1 to ${h.toFixed(2)}:1`);
  }
}
// The Donate button. It stands on black, in the header and in the phone bar.
const give = { ...plain['.on-black'], ...plain['.give'] };
test('.on-black', 'the Donate button', hex(give['--act'], '.give --act'), hex(give['--ground'], '.on-black --ground'), 3);
test('.on-black', 'the Donate button’s label', hex(give['--act-ink'], '.give --act-ink'), hex(give['--act'], '.give --act'), 4.5);
// The stage. Every instrument has a white edge, a white neck, and white pegs, so
// its shape never rests on the color of its body. The bows are also counted out
// in words beside them.
const art = strip(fs.readFileSync('src/styles/global.css', 'utf8'));
for (const part of ['.body', '.peg']) if (!new RegExp(`\\${part} \\{ stroke: var\\(--white\\)`).test(art)) problems.push(`${part} has lost its white edge`);
test('the stage', 'an instrument’s edge, neck, and pegs', brand['--white'], brand['--black'], 3);
for (const [c, name] of [['--teal', 'teal'], ['--gold', 'gold'], ['--crimson', 'crimson'], ['--white', 'white']]) test('the stage', `a ${name} bow`, brand[c], brand['--black'], 3);
for (const c of ['--teal', '--gold', '--crimson', '--indigo']) test('the stage', `the white edge beside ${c.slice(2)}`, brand['--white'], brand[c], 2);

// No raw colors, and brand colors only where they are drawn.
const ART = /^(\.skip|body|\.(t|g|c|i|w)|\.(body|neck|peg|cut|hole|string)(\.pale)?)$/;
for (const f of ['global', 'inner', 'home']) {
  const text = strip(fs.readFileSync(`src/styles/${f}.css`, 'utf8'));
  const raw = text.match(/#[0-9a-f]{3,8}\b|\b(rgba?|hsla?|oklch|color-mix)\(/gi);
  if (raw) problems.push(`${f}.css holds raw colors (${[...new Set(raw)].join(', ')})`);
  for (const m of text.matchAll(/([^{}]+)\{([^{}]*)\}/g)) for (const b of Object.keys(brand)) {
    if (m[2].includes(`var(${b})`) && !ART.test(m[1].trim())) problems.push(`${f}.css: "${m[1].trim()}" uses the brand color ${b}. Use a job (--ink, --head, --act, --rule) from tokens.css.`);
  }
}
for (const f of fs.readdirSync('src', { recursive: true }).filter((f) => f.endsWith('.astro') && !f.startsWith('pages/admin'))) {
  const text = fs.readFileSync(`src/${f}`, 'utf8').replace(/<meta name="theme-color"[^>]*>/, '');
  if (/(?:fill|stroke|color|background)\s*[=:]\s*["']?(#[0-9a-f]{3,8}\b|rgb|hsl)/i.test(text)) problems.push(`${f} holds a raw color`);
  for (const m of text.matchAll(/\bon-(black|white|teal|gold|crimson)\b|\bon-[a-z]+\b/g)) if (!m[1] && grounds.length && /class/.test(text.slice(Math.max(0, m.index - 40), m.index))) problems.push(`${f} names a ground that tokens.css does not have: ${m[0]}`);
}
console.log(['| Ground | What | Colors | Ratio | Needs |', '| --- | --- | --- | --- | --- |', ...rows.map(([w, what, a, b, r, min]) => `| ${w} | ${what} | ${a} on ${b} | ${r.toFixed(2)}:1 | ${min}:1 |`)].join('\n'));
const low = (min) => rows.filter((r) => r[5] === min).sort((x, y) => x[4] - y[4])[0];
console.log(`\nLowest: words ${low(4.5)[4].toFixed(2)}:1 (${low(4.5)[1]}, ${low(4.5)[0]}), marks ${low(3)[4].toFixed(2)}:1 (${low(3)[1]}, ${low(3)[0]}).`);
for (const p of problems) console.error('contrast: ' + p);
if (problems.length) process.exit(1);
console.log(`contrast: ${rows.length} pairs pass on ${grounds.length} grounds, in the usual colors and with more contrast on`);
