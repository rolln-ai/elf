// Color contrast, enforced. Runs in "pnpm build".
//
// 1. Reads the palette from the :root block of src/styles/site.css (the
//    blend's tokens, kept as they are) and adds white.
// 2. Checks every pair the site puts together, by job: 4.5:1 for words, 3:1
//    for marks (lines, icons, the focus ring, a button's edge), WCAG 2.2,
//    1.4.3 and 1.4.11. The same pairs are checked again with the colors that
//    the prefers-contrast: more block in src/styles/inner.css swaps in, and
//    none may get worse.
// 3. Checks that each color the CSS uses for text is in a pair below, that the
//    CSS holds no raw color outside :root (white is the only named color), and
//    that no component writes a raw color.
// axe (scripts/axe.mjs) then checks the colors as rendered on every page.
//
//   node scripts/contrast.mjs            check and print
import fs from 'node:fs';

const strip = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '');
const site = strip(fs.readFileSync('src/styles/site.css', 'utf8'));
const inner = strip(fs.readFileSync('src/styles/inner.css', 'utf8'));
const root = site.match(/:root\s*\{([^}]*)\}/)[1];
const brand = { white: '#ffffff', ...Object.fromEntries([...root.matchAll(/--([a-z]+):\s*(#[0-9a-f]{6});/gi)].map((m) => [m[1], m[2].toLowerCase()])) };
const lum = (h) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

// [foreground, ground, minimum, what it is, the color it becomes with more contrast]
const PAIRS = [
  ['ink', 'paper', 4.5, 'body words'],
  ['navy', 'paper', 4.5, 'headings, links, and the Donate and calendar labels'],
  ['leaf', 'paper', 4.5, 'the place line and the phone icon', 'ink'],
  ['white', 'navy', 4.5, 'words, headings, and links on the navy bands'],
  ['gold', 'navy', 4.5, 'dates and amounts on the navy bands'],
  ['mint', 'navy', 4.5, 'times, roles, and sizes on the navy bands', 'white'],
  ['ink', 'gold', 4.5, 'the gold register button and the gift section'],
  ['navy', 'gold', 4.5, 'links in the gift section'],
  ['white', 'navy', 4.5, 'the Event Calendar button and navy buttons'],
  ['navy', 'white', 4.5, 'the skip link and the header on white'],
  ['poppy', 'paper', 3, 'the heart beside Donate (a mark; the word says Donate)'],
  ['grass', 'paper', 3, 'lines between sections', 'ink'],
  ['mint', 'navy', 3, 'lines between rows on the navy bands', 'white'],
  ['ink', 'paper', 3, 'the focus ring'],
  ['white', 'navy', 3, 'the focus ring’s white halo on navy'],
  ['ink', 'gold', 3, 'the edge of the gold register button'],
];
const problems = [], rows = [];
for (const [fg, bg, min, what, louder] of PAIRS) {
  for (const c of [fg, bg, louder].filter(Boolean)) if (!brand[c]) problems.push(`${c} is not in the palette`);
  if (problems.length) break;
  const a = ratio(brand[fg], brand[bg]);
  rows.push([what, fg, bg, a, min]);
  if (a < min) problems.push(`${what}: ${fg} on ${bg} is ${a.toFixed(2)}:1, under ${min}:1`);
  if (louder) {
    const h = ratio(brand[louder], brand[bg]);
    rows.push([`${what}, more contrast`, louder, bg, h, min]);
    if (h + 0.005 < a) problems.push(`more contrast: ${what} drops from ${a.toFixed(2)}:1 to ${h.toFixed(2)}:1`);
    const block = inner.match(/@media \(prefers-contrast: more\) \{([\s\S]*?)\n\}/)?.[1] ?? '';
    if (!block.includes(`var(--${louder === 'white' ? 'paper' : louder})`) && !(louder === 'white' && /\bwhite\b/.test(block))) problems.push(`inner.css has no prefers-contrast: more rule that swaps in ${louder} for ${what}`);
  }
}

// Every color the CSS sets on text is in a pair.
const textColors = new Set([...(site + inner).matchAll(/(?:^|[\s;{])color:\s*(?:var\(--([a-z]+)\)|(white))/g)].map((m) => m[1] || m[2]));
const paired = new Set(PAIRS.filter((p) => p[2] === 4.5).flatMap((p) => [p[0], p[4]]).filter(Boolean));
for (const c of textColors) if (!paired.has(c)) problems.push(`the CSS sets text in ${c}, which no pair above checks`);

// No raw colors outside :root, and none in the components.
for (const [f, text] of [['site', site.replace(/:root\s*\{[^}]*\}/, '')], ['inner', inner]]) {
  const raw = (text.match(/#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|color-mix)\(/gi) || []);
  const named = [...text.matchAll(/(?:color|background|fill|stroke|border[a-z-]*|outline|box-shadow):[^;}]*\b(black|red|green|blue|yellow|gray|grey)\b/gi)].map((m) => m[1]);
  const all = [...raw, ...named];
  if (all.length) problems.push(`${f}.css holds raw colors (${[...new Set(all)].join(', ')})`);
}
for (const f of fs.readdirSync('src', { recursive: true }).filter((f) => f.endsWith('.astro') && !f.startsWith('pages/admin'))) {
  const text = fs.readFileSync(`src/${f}`, 'utf8').replace(/<meta name="theme-color"[^>]*>/, '');
  if (/(?:fill|stroke|color|background)\s*[=:]\s*["']?(#[0-9a-f]{3,8}\b|rgb|hsl)/i.test(text)) problems.push(`${f} holds a raw color`);
}

console.log(['| What | Colors | Ratio | Needs |', '| --- | --- | --- | --- |', ...rows.map(([what, fg, bg, r, min]) => `| ${what} | ${fg} ${brand[fg]} on ${bg} ${brand[bg]} | ${r.toFixed(2)}:1 | ${min}:1 |`)].join('\n'));
const low = (min) => rows.filter((r) => r[4] === min).sort((x, y) => x[3] - y[3])[0];
if (rows.length) console.log(`\nLowest: words ${low(4.5)[3].toFixed(2)}:1 (${low(4.5)[0]}), marks ${low(3)[3].toFixed(2)}:1 (${low(3)[0]}).`);
for (const p of problems) console.error('contrast: ' + p);
if (problems.length) process.exit(1);
console.log(`contrast: ${rows.length} pairs pass, in the usual colors and with more contrast on`);
