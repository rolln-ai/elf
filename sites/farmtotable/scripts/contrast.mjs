// Color contrast, enforced. Runs first in "pnpm build".
//
// 1. Reads the five role tokens from the :root block of src/styles/site.css
//    and holds them to the concept's values (concepts/gpt-alt/print.css).
// 2. Checks every pair the site puts together, by job: 4.5:1 for words, 3:1
//    for marks a person must see to use the page (the focus ring, a button's
//    edge against its ground), WCAG 2.2, 1.4.3 and 1.4.11.
// 3. Yellow and orange never carry white type: no rule that sets a corn or
//    action ground may set white or paper text.
// 4. Every color the CSS sets on text is in a pair; the CSS holds no raw color
//    outside :root and the print pass; no component writes a raw color.
// The print pass (.press::after) is a halftone over a photo, not words, and it
// ends fully in color; scripts/check-motion.mjs checks it. axe
// (scripts/axe.mjs) checks the colors as rendered.
//   node scripts/contrast.mjs
import fs from 'node:fs';

const strip = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '');
const site = strip(fs.readFileSync('src/styles/site.css', 'utf8'));
const root = site.match(/:root\s*\{([^}]*)\}/)[1];
const brand = { white: '#ffffff', ...Object.fromEntries([...root.matchAll(/--([a-z]+):\s*(#[0-9a-f]{3,6});/gi)].map((m) => [m[1], m[2].length === 4 ? '#' + [...m[2].slice(1)].map((c) => c + c).join('') : m[2].toLowerCase()])) };
const WANT = { corn: '#e69805', ink: '#0d2120', paper: '#f0e4d8', dirt: '#923a22', action: '#ffb84d' };
const problems = [], rows = [];
for (const [k, v] of Object.entries(WANT)) if (brand[k] !== v) problems.push(`--${k} must be ${v} (the concept's token); it is ${brand[k]}`);
const lum = (h) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
// [foreground, ground, minimum, what it is]
const PAIRS = [
  ['ink', 'corn', 4.5, 'words, headings, and links on corn (poster, page heads, footer)'],
  ['ink', 'paper', 4.5, 'words, headings, and links on paper'],
  ['white', 'dirt', 4.5, 'words on Red Dirt (the tractor appeal)'],
  ['paper', 'dirt', 4.5, 'the Anton title on Red Dirt'],
  ['white', 'ink', 4.5, 'words on ink (volunteering), and button words on an ink button'],
  ['corn', 'ink', 4.5, 'the Anton title on ink'],
  ['ink', 'action', 4.5, 'button words on an action button (on dirt and ink)'],
  ['dirt', 'paper', 4.5, 'the year on Our Impact, in Anton on paper'],
  ['ink', 'white', 4.5, 'button words on hover on dirt and ink'],
  ['white', 'dirt', 4.5, 'button words on hover on corn and paper'],
  ['ink', 'corn', 3, 'the focus ring and an ink button on corn'],
  ['ink', 'paper', 3, 'the focus ring and an ink button on paper'],
  ['white', 'dirt', 3, 'the focus ring on Red Dirt'],
  ['white', 'ink', 3, 'the focus ring on ink'],
  ['action', 'dirt', 3, 'an action button against Red Dirt'],
  ['action', 'ink', 3, 'an action button against ink'],
];
for (const [fg, bg, min, what] of PAIRS) {
  const a = ratio(brand[fg], brand[bg]);
  rows.push([what, fg, bg, a, min]);
  if (a < min) problems.push(`${what}: ${fg} on ${bg} is ${a.toFixed(2)}:1, under ${min}:1`);
}
// Yellow and orange never carry white type.
const plain = site.replace(/@supports \(animation-timeline[\s\S]*?\n\}\n/, '');
for (const rule of plain.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
  const body = rule[2];
  if (/background(?:-color)?:[^;]*var\(--(corn|action)\)/.test(body) && /(?:^|[\s;])color:\s*(?:white|var\(--paper\))/.test(body)) problems.push(`${rule[1].trim()} sets white words on corn or action`);
}
const textColors = new Set([...plain.matchAll(/(?:^|[\s;{])color:\s*(?:var\(--([a-z]+)\)|(white))/g)].map((m) => m[1] || m[2]));
const paired = new Set(PAIRS.filter((p) => p[2] === 4.5).map((p) => p[0]));
for (const c of textColors) if (!paired.has(c)) problems.push(`the CSS sets text in ${c}, which no pair above checks`);
const body = plain.replace(/:root\s*\{[^}]*\}/, '').replace(/@media \(forced-colors: active\)[\s\S]*?\n\}/, '');
const raw = body.match(/#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|color-mix)\(/gi) || [];
const named = [...body.matchAll(/(?:color|background|fill|stroke|border[a-z-]*|outline|box-shadow):[^;}]*\b(black|red|green|blue|yellow|gray|grey|orange|gold)\b/gi)].map((m) => m[1]);
if (raw.length + named.length) problems.push(`site.css holds raw colors (${[...new Set([...raw, ...named])].join(', ')})`);
for (const f of fs.readdirSync('src', { recursive: true }).filter((f) => f.endsWith('.astro') && !f.startsWith('pages/admin'))) {
  const text = fs.readFileSync(`src/${f}`, 'utf8').replace(/<meta name="theme-color"[^>]*>/, '');
  if (/(?:fill|stroke|color|background)\s*[=:]\s*["']?(#[0-9a-f]{3,8}\b|rgb|hsl)/i.test(text)) problems.push(`${f} holds a raw color`);
}
console.log(['| What | Colors | Ratio | Needs |', '| --- | --- | --- | --- |', ...rows.map(([what, fg, bg, r, min]) => `| ${what} | ${fg} ${brand[fg]} on ${bg} ${brand[bg]} | ${r.toFixed(2)}:1 | ${min}:1 |`)].join('\n'));
for (const p of problems) console.error('contrast: ' + p);
if (problems.length) process.exit(1);
console.log(`contrast: ${PAIRS.length} pairs pass; no white words on corn or action`);
