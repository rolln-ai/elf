// Color contrast, enforced. Runs first in "pnpm build".
//
// 1. Reads the six role tokens from the :root block of src/styles/site.css.
// 2. Checks every pair the site puts together, by job: 4.5:1 for words, 3:1
//    for marks a person must see to use the page (the focus ring, icons that
//    stand alone), WCAG 2.2, 1.4.3 and 1.4.11.
// 3. White never goes on sky or print: no rule that sets a sky or print ground
//    may set white or paper text.
// 4. Every color the CSS sets on text is in a pair; the CSS holds no raw color
//    outside :root; no component writes a raw color. Orange and gold live only
//    in the drawn art (public/art/*.svg), never in the CSS.
// Lines between rows (sky) and the quote's rule (print) are decoration beside
// words that carry the meaning, so 1.4.11 does not apply; they are listed so
// the choice stays visible. axe (scripts/axe.mjs) checks the colors as rendered.
//   node scripts/contrast.mjs
import fs from 'node:fs';

const strip = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '');
const site = strip(fs.readFileSync('src/styles/site.css', 'utf8'));
const inner = strip(fs.readFileSync('src/styles/inner.css', 'utf8'));
const root = site.match(/:root\s*\{([^}]*)\}/)[1];
const brand = { white: '#ffffff', ...Object.fromEntries([...root.matchAll(/--([a-z]+):\s*(#[0-9a-f]{3,6});/gi)].map((m) => [m[1], m[2].length === 4 ? '#' + [...m[2].slice(1)].map((c) => c + c).join('') : m[2].toLowerCase()])) };
const WANT = { ink: '#003a50', action: '#305f7e', paper: '#ffffff', sky: '#afd3e9', frost: '#eaf5fb', print: '#58a8d8' };
const problems = [], rows = [];
for (const [k, v] of Object.entries(WANT)) if (brand[k] !== v) problems.push(`--${k} must be ${v} (the concept's token); it is ${brand[k]}`);
const lum = (h) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
// [foreground, ground, minimum, what it is]
const PAIRS = [
  ['ink', 'paper', 4.5, 'body words, headings, and links on white'],
  ['ink', 'sky', 4.5, 'words on the sky field (hero, page heads, maintenance)'],
  ['ink', 'frost', 4.5, 'words on frost (resident bar, resources, footer)'],
  ['paper', 'action', 4.5, 'button words'],
  ['paper', 'ink', 4.5, 'the hero button and button hover'],
  ['action', 'paper', 4.5, 'secondary words on white (dates, kinds)'],
  ['action', 'frost', 4.5, 'secondary words on frost'],
  ['ink', 'paper', 3, 'the focus ring on white'],
  ['ink', 'sky', 3, 'the focus ring on sky'],
  ['ink', 'frost', 3, 'the focus ring on frost'],
  ['action', 'paper', 3, 'a button against the page'],
];
for (const [fg, bg, min, what] of PAIRS) {
  const a = ratio(brand[fg], brand[bg]);
  rows.push([what, fg, bg, a, min]);
  if (a < min) problems.push(`${what}: ${fg} on ${bg} is ${a.toFixed(2)}:1, under ${min}:1`);
}
const DECOR = [['sky', 'paper', 'lines between directory rows'], ['print', 'frost', 'the rule beside a quote']];
for (const [fg, bg, what] of DECOR) rows.push([`${what} (decoration)`, fg, bg, ratio(brand[fg], brand[bg]), 0]);

const css = site + inner;
for (const rule of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
  const body = rule[2];
  if (/background(?:-color)?:[^;]*var\(--(sky|print)\)/.test(body) && /(?:^|[\s;])color:\s*(?:white|var\(--paper\))/.test(body)) problems.push(`${rule[1].trim()} sets white words on sky or print`);
}
const textColors = new Set([...css.matchAll(/(?:^|[\s;{])color:\s*(?:var\(--([a-z]+)\)|(white))/g)].map((m) => m[1] || m[2]).map((c) => (c === 'white' ? 'paper' : c)));
const paired = new Set(PAIRS.filter((p) => p[2] === 4.5).map((p) => p[0]));
for (const c of textColors) if (!paired.has(c)) problems.push(`the CSS sets text in ${c}, which no pair above checks`);
for (const [f, text] of [['site', site.replace(/:root\s*\{[^}]*\}/, '')], ['inner', inner]]) {
  const raw = (text.match(/#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|color-mix)\(/gi) || []);
  const named = [...text.matchAll(/(?:color|background|fill|stroke|border[a-z-]*|outline|box-shadow):[^;}]*\b(black|red|green|blue|yellow|gray|grey|orange|gold)\b/gi)].map((m) => m[1]);
  const all = [...raw, ...named];
  if (all.length) problems.push(`${f}.css holds raw colors (${[...new Set(all)].join(', ')})`);
}
for (const f of fs.readdirSync('src', { recursive: true }).filter((f) => f.endsWith('.astro') && !f.startsWith('pages/admin'))) {
  const text = fs.readFileSync(`src/${f}`, 'utf8').replace(/<meta name="theme-color"[^>]*>/, '').replace(/fill="#fff" stroke="#fff"/, '');
  if (/(?:fill|stroke|color|background)\s*[=:]\s*["']?(#[0-9a-f]{3,8}\b|rgb|hsl)/i.test(text)) problems.push(`${f} holds a raw color`);
}
console.log(['| What | Colors | Ratio | Needs |', '| --- | --- | --- | --- |', ...rows.map(([what, fg, bg, r, min]) => `| ${what} | ${fg} ${brand[fg]} on ${bg} ${brand[bg]} | ${r.toFixed(2)}:1 | ${min ? `${min}:1` : 'decoration'} |`)].join('\n'));
for (const p of problems) console.error('contrast: ' + p);
if (problems.length) process.exit(1);
console.log(`contrast: ${PAIRS.length} pairs pass; no white on sky or print`);
