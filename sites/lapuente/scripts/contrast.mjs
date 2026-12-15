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
  ['--text', '--ground', 'text', 'Body text and headings on linen'],
  ['--text', '--ground-paper', 'text', 'Quote cards, notes, the event strip, and the phone menu'],
  ['--text-quiet', '--ground', 'text', 'Addresses, hours, and attributions on linen'],
  ['--text-quiet', '--ground-paper', 'text', 'The same on white cards'],
  ['--link', '--ground', 'text', 'Text links on linen'],
  ['--link', '--ground-paper', 'text', 'Text links on white cards'],
  ['--text-on-dark', '--ground-board', 'text', 'The signboard, the footer, and the skip link'],
  ['--text-soft-on-dark', '--ground-board', 'text', 'Supporting text on the signboard and the footer'],
  ['--text-on-dark', '--ground-board-hover', 'text', 'A brown button on hover'],
  ['--text-on-dark', '--ground-give', 'text', 'The gift band'],
  ['--text-soft-on-dark', '--ground-give', 'text', 'Supporting text on the gift band'],
  ['--text-on-dark', '--ground-serve', 'text', 'The volunteer band'],
  ['--text-soft-on-dark', '--ground-serve', 'text', 'Supporting text on the volunteer band'],
  ['--action-text', '--action', 'text', 'The Donate label'],
  ['--action-text', '--action-hover', 'text', 'Donate on hover'],
  ['--beacon-text', '--beacon', 'text', 'The label on a gold button (brown on gold only)'],
  ['--beacon-text', '--beacon-hover', 'text', 'A gold button on hover'],
  ['--serve-text', '--ground-paper', 'text', 'The label on the white Volunteer button'],
  ['--serve-text', '--ground', 'text', 'That button on hover'],
  // non-text marks (WCAG 1.4.11)
  ['--action', '--ground', 'ui', 'The Donate button on linen, and the red underline of a phone number'],
  ['--action', '--ground-paper', 'ui', 'The red edge of a quote card'],
  ['--action-hover', '--ground', 'ui', 'Donate on hover'],
  ['--ground-board', '--ground', 'ui', 'A brown button and a photo frame on linen'],
  ['--ground-board-hover', '--ground', 'ui', 'A brown button on hover'],
  ['--beacon', '--ground-board', 'ui', 'The gold button and gold rule on the signboard, and the gold underline in the footer'],
  ['--beacon', '--ground-give', 'ui', 'A gold button on the gift band'],
  ['--beacon', '--ground-serve', 'ui', 'The gold wreath and stems on the volunteer band'],
  ['--beacon-hover', '--ground-board', 'ui', 'A gold button on hover, on the signboard'],
  ['--beacon-hover', '--ground-give', 'ui', 'A gold button on hover, on the gift band'],
  ['--ground-paper', '--ground-serve', 'ui', 'The white Volunteer button on the volunteer band'],
  ['--rule', '--ground', 'ui', 'Lines between rows on linen'],
  ['--rule', '--ground-paper', 'ui', 'Lines inside the phone menu'],
  ['--rule-strong', '--ground', 'ui', 'The heavy line that opens a list or a section'],
  ['--rule-strong', '--ground-paper', 'ui', 'The edge of the phone menu'],
  ['--text-soft-on-dark', '--ground-give', 'ui', 'Lines between gifts, and the light edge of the Donate button on the gift band'],
  ['--text-soft-on-dark', '--ground-board', 'ui', 'The light edge of a Donate button on the signboard, and lines in the footer'],
  ['--focus', '--ground', 'ui', 'Focus ring on linen'],
  ['--focus', '--ground-paper', 'ui', 'Focus ring on white cards'],
  ['--focus-on-dark', '--ground-board', 'ui', 'Focus ring on the signboard and the footer'],
  ['--focus-on-dark', '--ground-give', 'ui', 'Focus ring on the gift band'],
  ['--focus-on-dark', '--ground-serve', 'ui', 'Focus ring on the volunteer band'],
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
// Fills that never carry text or meaning: the sun in the valley drawing, and the
// gold accent line beside a note, a quote, or the event strip on linen and white.
const decorative = new Set(['--sun', '--accent-line']);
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
// Gold carries brown text only, and gold is never text.
for (const [fg, bg, kind, where] of PAIRS) for (const set of [base, high]) {
  const f = resolve(set, fg), g = resolve(set, bg);
  const golds = [resolve(base, '--gold'), resolve(base, '--gold-deep')], brown = resolve(base, '--brown');
  if (golds.includes(g) && f !== brown) problems.push(`${fg} on ${bg} puts something other than brown on gold (${where})`);
  if (golds.includes(f) && kind !== 'ui') problems.push(`${fg} on ${bg} uses gold as text (${where})`);
}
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
