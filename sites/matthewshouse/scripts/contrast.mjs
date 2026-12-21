// Color contrast, enforced. Runs first in "pnpm build".
//
// 1. Reads the five role tokens from the :root block of src/styles/site.css
//    and holds them to the concept's values (concepts/gpt/README.md).
// 2. Checks every pair the site puts together, by job: 4.5:1 for words, 3:1
//    for marks a person must see to use the page (the focus ring, a button's
//    edge against its ground), WCAG 2.2, 1.4.3 and 1.4.11.
// 3. White never goes on yellow: no rule that sets a yellow ground may set
//    paper or white words.
// 4. Every color the CSS sets on text is in a pair; the CSS holds no raw color
//    outside :root and the forced-colors block; no component writes a raw
//    color, except the two drawings (Receiver and Telephone), which may use
//    only the token values.
// axe (scripts/axe.mjs) checks the colors as rendered.
//   node scripts/contrast.mjs
import fs from 'node:fs';

const strip = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '');
const site = strip(fs.readFileSync('src/styles/site.css', 'utf8'));
const root = site.match(/:root\s*\{([^}]*)\}/)[1];
const brand = { white: '#ffffff', ...Object.fromEntries([...root.matchAll(/--([a-z]+):\s*(#[0-9a-f]{3,6});/gi)].map((m) => [m[1], m[2].length === 4 ? '#' + [...m[2].slice(1)].map((c) => c + c).join('') : m[2].toLowerCase()])) };
const WANT = { navy: '#152c3f', body: '#324d62', paper: '#fbf8f0', cream: '#f2eedc', yellow: '#faca47' };
const problems = [], rows = [];
for (const [k, v] of Object.entries(WANT)) if (brand[k] !== v) problems.push(`--${k} must be ${v} (the concept's token); it is ${brand[k]}`);
const lum = (h) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
// [foreground, ground, minimum, what it is]
const PAIRS = [
  ['navy', 'paper', 4.5, 'headings, navigation, links, and words on paper'],
  ['body', 'paper', 4.5, 'reading text on paper'],
  ['navy', 'cream', 4.5, 'the directory, headings, and links on cream'],
  ['body', 'cream', 4.5, 'program descriptions on cream'],
  ['navy', 'yellow', 4.5, 'Donate, the dock, and the founder story on yellow'],
  ['paper', 'navy', 4.5, 'the headline, the footer, and words on navy'],
  ['yellow', 'navy', 4.5, 'the shelter number and links on navy'],
  ['navy', 'paper', 3, 'the focus ring, a button edge, and rules on paper'],
  ['navy', 'cream', 3, 'the focus ring and rules on cream'],
  ['navy', 'yellow', 3, 'the focus ring, the dock edge, and a button edge on yellow'],
  ['paper', 'navy', 3, 'the focus ring on navy'],
  ['yellow', 'navy', 3, 'the yellow Donate button against navy'],
  ['body', 'paper', 3, 'thin rules on paper'],
];
for (const [fg, bg, min, what] of PAIRS) {
  const a = ratio(brand[fg], brand[bg]);
  rows.push([what, fg, bg, a, min]);
  if (a < min) problems.push(`${what}: ${fg} on ${bg} is ${a.toFixed(2)}:1, under ${min}:1`);
}
// White and paper never go on yellow.
const plain = site.replace(/@supports \(animation-timeline[\s\S]*?\n\}\n/, '');
for (const rule of plain.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
  const body = rule[2];
  if (/background(?:-color)?:[^;]*var\(--yellow\)/.test(body) && /(?:^|[\s;])color:\s*(?:white|var\(--paper\))/.test(body)) problems.push(`${rule[1].trim()} sets white words on yellow`);
}
const textColors = new Set([...plain.matchAll(/(?:^|[\s;{])color:\s*(?:var\(--([a-z]+)\)|(white))/g)].map((m) => m[1] || m[2]));
const paired = new Set(PAIRS.filter((p) => p[2] === 4.5).map((p) => p[0]));
for (const c of textColors) if (!paired.has(c)) problems.push(`the CSS sets text in ${c}, which no pair above checks`);
const body = plain.replace(/:root\s*\{[^}]*\}/, '').replace(/@media \(forced-colors: active\)[\s\S]*?\n\}/, '');
const raw = body.match(/#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|color-mix)\(/gi) || [];
const named = [...body.matchAll(/(?:color|background|fill|stroke|border[a-z-]*|outline|box-shadow):[^;}]*(?<!--)\b(black|red|green|blue|yellow|gray|grey|orange|gold)\b/gi)].map((m) => m[1]);
if (raw.length + named.length) problems.push(`site.css holds raw colors (${[...new Set([...raw, ...named])].join(', ')})`);
const tokens = new Set(Object.values(WANT));
for (const f of ['components/Receiver.astro', 'components/Telephone.astro']) {
  for (const m of fs.readFileSync(`src/${f}`, 'utf8').matchAll(/#[0-9a-f]{6}\b/gi)) if (!tokens.has(m[0].toLowerCase())) problems.push(`${f} draws in ${m[0]}, which is not a token`);
}
for (const f of fs.readdirSync('src', { recursive: true }).filter((f) => f.endsWith('.astro') && !f.startsWith('pages/admin') && !/(Receiver|Telephone)\.astro$/.test(f))) {
  const text = fs.readFileSync(`src/${f}`, 'utf8').replace(/<meta name="theme-color"[^>]*>/, '');
  if (/(?:fill|stroke|color|background)\s*[=:]\s*["']?(#[0-9a-f]{3,8}\b|rgb|hsl)/i.test(text)) problems.push(`${f} holds a raw color`);
}
console.log(['| What | Colors | Ratio | Needs |', '| --- | --- | --- | --- |', ...rows.map(([what, fg, bg, r, min]) => `| ${what} | ${fg} ${brand[fg]} on ${bg} ${brand[bg]} | ${r.toFixed(2)}:1 | ${min}:1 |`)].join('\n'));
for (const p of problems) console.error('contrast: ' + p);
if (problems.length) process.exit(1);
console.log(`contrast: ${PAIRS.length} pairs pass; no white words on yellow`);
