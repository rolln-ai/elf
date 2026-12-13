// Color contrast, enforced. Runs first in "pnpm build".
//
// 1. Reads the tokens in src/styles/tokens.css (the default set, and the set
//    under prefers-contrast: more).
// 2. Checks every text-on-ground and mark-on-ground pair the CSS uses (PAIRS,
//    below) against its WCAG 2.2 threshold: 4.5:1 for text, 3:1 for large text
//    (24 px, or 18.66 px bold) and for non-text marks (1.4.11).
// 3. Checks that the components use roles only: no raw color in global.css,
//    no brand color name, and no role left out of the pair list.
//
// It prints the table, and fails (exit 1) if any pair is under its threshold.
//   node scripts/contrast.mjs            check and print
import fs from 'node:fs';

const css = fs.readFileSync('src/styles/tokens.css', 'utf8');
const stripComments = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '');
const more = css.match(/@media \(prefers-contrast: more\) \{([\s\S]*)\}\s*$/);
if (!more) throw new Error('contrast: tokens.css has no prefers-contrast: more block');
const baseBlock = css.slice(0, more.index);
const decls = (block) => Object.fromEntries([...stripComments(block).matchAll(/(--[a-z-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));
// the role a token was given, from the comment on its line
const roles = Object.fromEntries([...baseBlock.matchAll(/(--[a-z-]+):\s*[^;]+;\s*\/\*\s*(.*?)\s*\*\//g)].map((m) => [m[1], m[2]]));
const base = decls(baseBlock);
const high = { ...base, ...decls(more[1]) };
const brand = Object.keys(base).filter((k) => /^#/.test(base[k]));
const roleNames = Object.keys(base).filter((k) => !brand.includes(k));

const resolve = (set, name, seen = []) => {
  const v = set[name];
  if (!v) throw new Error(`contrast: unknown token ${name}`);
  if (/^#[0-9a-f]{6}$/i.test(v)) return v.toLowerCase();
  const ref = v.match(/^var\((--[a-z-]+)\)$/);
  if (!ref || seen.includes(name)) throw new Error(`contrast: ${name} must be a six-digit hex or one var(): "${v}"`);
  return resolve(set, ref[1], [...seen, name]);
};
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

// kind: text (4.5, aiming for 7), large (3, aiming for 4.5), ui (3)
const T = { text: 4.5, large: 3, ui: 3 };
const AIM = { text: 7, large: 4.5, ui: 3 };
const PAIRS = [
  // text
  ['--text', '--ground', 'text', 'Body text and headings on white'],
  ['--text', '--ground-relief', 'text', 'Body text and headings on mint bands'],
  ['--text-on-color', '--ground-paint', 'text', 'Text on crimson bands (the hero, title bands, Donate)'],
  ['--text-on-color', '--ground-ink', 'text', 'Text on navy bands and the footer'],
  ['--accent', '--ground', 'text', 'The quote attribution in crimson on white (16 px bold caps)'],
  ['--accent', '--ground-relief', 'text', 'The quote attribution in crimson on mint'],
  ['--action-text', '--action', 'text', 'Label on crimson buttons'],
  ['--action-text', '--action-hover', 'text', 'Label on a hovered crimson button'],
  ['--action-text', '--action-ink', 'text', 'Label on navy buttons'],
  ['--action-text', '--action-ink-hover', 'text', 'Label on a hovered navy button'],
  ['--action-on-color-text', '--action-on-color', 'text', 'Crimson label on a white button (on crimson bands)'],
  ['--action-on-color-text-ink', '--action-on-color', 'text', 'Navy label on a white button (on navy bands)'],
  // non-text marks (WCAG 1.4.11)
  ['--action', '--ground', 'ui', 'Crimson button on white'],
  ['--action-hover', '--ground', 'ui', 'Hovered crimson button on white'],
  ['--action-ink', '--ground', 'ui', 'Navy button on white'],
  ['--action-ink', '--ground-relief', 'ui', 'Navy button on mint'],
  ['--action-ink-hover', '--ground-relief', 'ui', 'Hovered navy button on mint'],
  ['--action-on-color', '--ground-paint', 'ui', 'White button on crimson'],
  ['--action-on-color', '--ground-ink', 'ui', 'White button on navy'],
  ['--accent', '--ground', 'ui', 'Link underlines and the quote rule on white'],
  ['--accent', '--ground-relief', 'ui', 'Link underlines and the quote rule on mint'],
  ['--rule', '--ground', 'ui', 'Rules between list items on white'],
  ['--rule', '--ground-relief', 'ui', 'Rules between list items on mint'],
  ['--rule-on-color', '--ground-paint', 'ui', 'Rules on crimson'],
  ['--rule-on-color', '--ground-ink', 'ui', 'Rules on navy and in the footer'],
  ['--focus', '--ground', 'ui', 'Focus ring on white'],
  ['--focus', '--ground-relief', 'ui', 'Focus ring on mint'],
  ['--focus-on-color', '--ground-paint', 'ui', 'Focus ring on crimson'],
  ['--focus-on-color', '--ground-ink', 'ui', 'Focus ring on navy'],
];

const problems = [];
const rows = PAIRS.map(([fg, bg, kind, where]) => {
  const a = ratio(resolve(base, fg), resolve(base, bg));
  const h = ratio(resolve(high, fg), resolve(high, bg));
  if (a < T[kind]) problems.push(`${fg} on ${bg} is ${a.toFixed(2)}:1, under ${T[kind]}:1 (${where})`);
  // with "more contrast" on, every pair must still pass and none may get weaker
  if (h < T[kind]) problems.push(`more contrast: ${fg} on ${bg} is ${h.toFixed(2)}:1, under ${T[kind]}:1 (${where})`);
  if (h + 0.005 < a) problems.push(`more contrast: ${fg} on ${bg} drops from ${a.toFixed(2)}:1 to ${h.toFixed(2)}:1 (${where})`);
  return { fg, bg, kind, where, a, h, fgHex: resolve(base, fg), bgHex: resolve(base, bg) };
});

// components use roles only
const global = stripComments(fs.readFileSync('src/styles/global.css', 'utf8'));
const raw = global.match(/#[0-9a-f]{3,8}\b|\brgba?\(|\bhsla?\(|\boklch\(/gi);
if (raw) problems.push(`global.css uses raw colors (${[...new Set(raw)].join(', ')}). Use a role from tokens.css.`);
for (const b of brand) if (new RegExp(`var\\(${b}\\)`).test(global)) problems.push(`global.css uses the brand color ${b} directly. Use a role from tokens.css.`);
const paired = new Set(PAIRS.flatMap((p) => [p[0], p[1]]));
const decorative = new Set(['--hairline']); // the line under the header separates nothing a visitor must see
for (const r of roleNames) {
  if (!paired.has(r) && !decorative.has(r)) problems.push(`${r} is in tokens.css but in no pair in scripts/contrast.mjs`);
  if (!new RegExp(`var\\(${r}\\)`).test(global)) problems.push(`${r} is in tokens.css but global.css never uses it`);
}

const level = (r, kind) => (kind === 'ui' ? (r >= 3 ? 'pass' : 'FAIL') : r >= AIM[kind] ? 'AAA' : r >= T[kind] ? 'AA' : 'FAIL');
const kindLabel = { text: 'text', large: 'large text', ui: 'non-text' };
const table = [
  '| Foreground | Ground | Kind | Ratio | Level | More contrast | Where |',
  '| --- | --- | --- | --- | --- | --- | --- |',
  ...rows.map((r) => `| \`${r.fg}\` ${r.fgHex} | \`${r.bg}\` ${r.bgHex} | ${kindLabel[r.kind]} | ${r.a.toFixed(2)}:1 | ${level(r.a, r.kind)} | ${r.h.toFixed(2)}:1 | ${r.where} |`),
].join('\n');
const low = (kinds) => rows.filter((r) => kinds.includes(r.kind)).sort((x, y) => x.a - y.a)[0];
const lt = low(['text']), ll = low(['large']), lu = low(['ui']);
const summary = `Lowest ratios: text ${lt.a.toFixed(2)}:1 (\`${lt.fg}\` on \`${lt.bg}\`), ${ll ? `large text ${ll.a.toFixed(2)}:1 (\`${ll.fg}\` on \`${ll.bg}\`), and ` : 'and '}non-text ${lu.a.toFixed(2)}:1 (\`${lu.fg}\` on \`${lu.bg}\`). ${rows.filter((r) => r.kind === 'text' && r.a >= 7).length} of ${rows.filter((r) => r.kind === 'text').length} text pairs reach AAA (7:1).`;
const tokenTable = [
  '| Token | Value | Role |',
  '| --- | --- | --- |',
  ...roleNames.map((r) => `| \`${r}\` | ${base[r].replace(/^var\((--[a-z-]+)\)$/, '`$1`')} ${resolve(base, r)} | ${roles[r] ?? ''} |`),
].join('\n');

console.log(table + '\n\n' + summary + '\n');
if (process.argv.includes("--tokens")) console.log(tokenTable);
if (problems.length) {
  for (const p of problems) console.error('contrast: ' + p);
  process.exit(1);
}
console.log(`contrast: ${rows.length} pairs pass, in the default palette and with more contrast on`);
