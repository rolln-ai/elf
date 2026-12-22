// Color contrast, enforced. Runs first in "pnpm build".
//
// 1. Reads the role tokens from the :root block of src/styles/site.css and
//    holds them to the concept's values (concepts/opus/).
// 2. Checks every pair the site puts together, by job: 4.5:1 for words, 3:1
//    for large display words and for marks a person must see to use the page
//    (the focus ring, a button's edge against its ground, rules), WCAG 2.2,
//    1.4.3 and 1.4.11.
// 3. White never goes on sun yellow or sky.
// 4. Every color the CSS sets on text is in a pair; the CSS holds no raw color
//    outside :root and the forced-colors block; no component writes a raw color.
// axe (scripts/axe.mjs) checks the colors as rendered.
//   node scripts/contrast.mjs
import fs from 'node:fs';

const strip = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '');
const site = strip(fs.readFileSync('src/styles/site.css', 'utf8'));
const root = site.match(/:root\s*\{([^}]*)\}/)[1];
const brand = { white: '#ffffff', ...Object.fromEntries([...root.matchAll(/--([a-z-]+):\s*(#[0-9a-f]{3,6});/gi)].map((m) => [m[1], m[2].length === 4 ? '#' + [...m[2].slice(1)].map((c) => c + c).join('') : m[2].toLowerCase()])) };
const WANT = { night: '#000000', paper: '#fafaf8', ink: '#000000', light: '#ffffff', plus: '#ff2b93', sky: '#00b2e4', sun: '#fff05c' };
const problems = [], rows = [];
for (const [k, v] of Object.entries(WANT)) if (brand[k] !== v) problems.push(`--${k} must be ${v} (the concept's token); it is ${brand[k]}`);
const lum = (h) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
// [foreground, ground, minimum, what it is]
const PAIRS = [
  ['ink', 'paper', 4.5, 'words on paper'],
  ['ink', 'sky', 4.5, 'words on sky'],
  ['ink', 'sun', 4.5, 'words on sun yellow (the campaign, drop-off days)'],
  ['ink', 'plus', 4.5, 'the words on the hot-pink Donate button'],
  ['light', 'night', 4.5, 'words on black (first screens, the header, the footer)'],
  ['sun', 'night', 4.5, 'the move line and the reopening line on black'],
  ['plus', 'night', 4.5, 'the plus glyph on black'],
  ['plus-deep', 'paper', 3, 'the plus glyph in display headings on paper (large text)'],
  ['ink', 'paper', 3, 'the focus ring, a button edge, and rules on paper'],
  ['ink', 'sky', 3, 'the focus ring, a button edge (Donate has a black edge), and rules on sky'],
  ['ink', 'sun', 3, 'the focus ring, a button edge, and rules on sun'],
  ['sun', 'night', 3, 'the focus ring on black'],
  ['plus', 'night', 3, 'the Donate button against black'],
  ['rule-night', 'night', 3, 'rules and hairlines on black'],
  ['rule-more', 'night', 4.5, 'rules on black when more contrast is asked for'],
];
for (const [fg, bg, min, what] of PAIRS) {
  const a = ratio(brand[fg], brand[bg]);
  rows.push([what, fg, bg, a, min]);
  if (a < min) problems.push(`${what}: ${fg} on ${bg} is ${a.toFixed(2)}:1, under ${min}:1`);
}
// White and paper never go on sun yellow or sky.
const plain = site.replace(/@supports \(animation-timeline[\s\S]*?\n\}\n/, '');
for (const rule of plain.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
  const body = rule[2];
  if (/background(?:-color)?:[^;]*var\(--(?:sun|sky)\)/.test(body) && /(?:^|[\s;])color:\s*(?:white|var\(--(?:paper|light)\))/.test(body)) problems.push(`${rule[1].trim()} sets white words on sun or sky`);
}
const textColors = new Set([...plain.matchAll(/(?:^|[\s;{])color:\s*(?:var\(--([a-z]+)\)|(white))/g)].map((m) => m[1] || m[2]));
const paired = new Set(PAIRS.filter((p) => p[2] === 4.5).map((p) => p[0]));
for (const c of textColors) if (!paired.has(c)) problems.push(`the CSS sets text in ${c}, which no pair above checks`);
const body = plain.replace(/:root\s*\{[^}]*\}/, '').replace(/@media \(forced-colors: active\)[\s\S]*?\n\}/, '');
const raw = body.match(/#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|color-mix)\(/gi) || [];
const named = [...body.matchAll(/(?:color|background|fill|stroke|border[a-z-]*|outline|box-shadow):[^;}]*(?<!--)\b(black|red|green|blue|yellow|gray|grey|orange|gold)\b/gi)].map((m) => m[1]);
if (raw.length + named.length) problems.push(`site.css holds raw colors (${[...new Set([...raw, ...named])].join(', ')})`);
for (const f of fs.readdirSync('src', { recursive: true }).filter((f) => f.endsWith('.astro') && !f.startsWith('pages/admin') )) {
  const text = fs.readFileSync(`src/${f}`, 'utf8').replace(/<meta name="theme-color"[^>]*>/, '');
  if (/(?:fill|stroke|color|background)\s*[=:]\s*["']?(#[0-9a-f]{3,8}\b|rgb|hsl)/i.test(text)) problems.push(`${f} holds a raw color`);
}
console.log(['| What | Colors | Ratio | Needs |', '| --- | --- | --- | --- |', ...rows.map(([what, fg, bg, r, min]) => `| ${what} | ${fg} ${brand[fg]} on ${bg} ${brand[bg]} | ${r.toFixed(2)}:1 | ${min}:1 |`)].join('\n'));
for (const p of problems) console.error('contrast: ' + p);
if (problems.length) process.exit(1);
console.log(`contrast: ${PAIRS.length} pairs pass; no white words on sun or sky`);
