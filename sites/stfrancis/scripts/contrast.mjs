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
//   node scripts/contrast.mjs --write    also write the table into docs/design-review.md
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
  ['--text-on-dark', '--ground-night', 'text', 'Masthead, menu, phone dock, and footer text'],
  ['--text-on-dark', '--ground-awning', 'text', 'Headline, visit panel, and inner page title bands'],
  ['--text-on-dark', '--ground-green', 'text', 'Outreach and Give copy'],
  ['--text-on-light', '--ground-morning', 'text', 'Body text on the morning ground'],
  ['--text-on-light', '--ground-paper', 'text', 'Body text on paper, the hours sign, and form fields'],
  ['--heading-on-light', '--ground-morning', 'text', 'Headings and the Since 1983 line on morning'],
  ['--heading-on-light', '--ground-paper', 'text', 'Headings on paper'],
  ['--text-on-color', '--ground-housing', 'large', 'Housing block: heading, lead, and the 595 sentence (all large)'],
  ['--text-on-color', '--ground-quote', 'large', "David's quote and its source line (large)"],
  ['--action-text', '--action', 'text', 'Button label on dark grounds (Donate, Get help)'],
  ['--action-text', '--action-hover', 'text', 'The same button on hover'],
  ['--action-light-text', '--action-light', 'text', 'Button label on light grounds'],
  ['--action-light-text', '--action-light-hover', 'text', 'The same button on hover'],
  ['--marker-text', '--marker', 'text', "Today's row and the Closed today line in the hours sign"],
  // non-text marks (WCAG 1.4.11)
  ['--action', '--ground-night', 'ui', 'Button edge on the masthead, dock, and menu'],
  ['--action', '--ground-awning', 'ui', 'Button edge on the title bands'],
  ['--action', '--ground-green', 'ui', 'Button edge on the Give band'],
  ['--action-hover', '--ground-night', 'ui', 'Hovered button edge on night'],
  ['--action-hover', '--ground-green', 'ui', 'Hovered button edge on green'],
  ['--action-light', '--ground-morning', 'ui', 'Button edge on morning'],
  ['--action-light', '--ground-paper', 'ui', 'Button edge on paper'],
  ['--action-light', '--ground-housing', 'ui', 'Button edge on the Housing block'],
  ['--action-light-hover', '--ground-housing', 'ui', 'Hovered button edge on the Housing block'],
  ['--marker', '--ground-paper', 'ui', "Today's row and the sign's top edge against the sign"],
  ['--marker', '--ground-morning', 'ui', "The sign's top edge against the morning ground"],
  ['--mark', '--ground-morning', 'ui', 'Underlines under the goal links'],
  ['--mark', '--ground-paper', 'ui', 'The same underlines on the Programs page'],
  ['--field-border', '--ground-paper', 'ui', 'Form field edges'],
  ['--field-border', '--ground-morning', 'ui', 'Form field edges against the band behind the form'],
  ['--rule-on-light', '--ground-paper', 'ui', 'Table and list lines on paper'],
  ['--rule-on-light', '--ground-morning', 'ui', 'Table and list lines on morning'],
  ['--rule-on-dark', '--ground-night', 'ui', 'Dock edge, menu and footer lines'],
  ['--rule-on-dark', '--ground-awning', 'ui', 'Lines in the title bands'],
  ['--light', '--ground-awning', 'ui', 'The edge of the visit panel and the light under the door'],
  ['--focus-dark', '--ground-paper', 'ui', 'Focus ring on paper'],
  ['--focus-dark', '--ground-morning', 'ui', 'Focus ring on morning'],
  ['--focus-dark', '--ground-housing', 'ui', 'Focus ring on the Housing block'],
  ['--focus-dark', '--ground-quote', 'ui', 'Focus ring on the quote'],
  ['--focus-light', '--ground-night', 'ui', 'Focus ring on night'],
  ['--focus-light', '--ground-awning', 'ui', 'Focus ring on awning'],
  ['--focus-light', '--ground-green', 'ui', 'Focus ring on green'],
  ['--focus-light', '--focus-dark', 'ui', 'The two bands of the focus ring against each other'],
];

const problems = [];
const rows = PAIRS.map(([fg, bg, kind, where]) => {
  const a = ratio(resolve(base, fg), resolve(base, bg));
  const h = ratio(resolve(high, fg), resolve(high, bg));
  if (a < T[kind]) problems.push(`${fg} on ${bg} is ${a.toFixed(2)}:1, under ${T[kind]}:1 (${where})`);
  // with "more contrast" on, text must reach AAA and marks must still pass
  const need = kind === 'text' ? 7 : kind === 'large' ? 4.5 : 3;
  if (h < need) problems.push(`more contrast: ${fg} on ${bg} is ${h.toFixed(2)}:1, under ${need}:1 (${where})`);
  return { fg, bg, kind, where, a, h, fgHex: resolve(base, fg), bgHex: resolve(base, bg) };
});

// components use roles only
const global = stripComments(fs.readFileSync('src/styles/global.css', 'utf8'));
const raw = global.match(/#[0-9a-f]{3,8}\b|\brgba?\(|\bhsla?\(|\boklch\(/gi);
if (raw) problems.push(`global.css uses raw colors (${[...new Set(raw)].join(', ')}). Use a role from tokens.css.`);
for (const b of brand) if (new RegExp(`var\\(${b}\\)`).test(global)) problems.push(`global.css uses the brand color ${b} directly. Use a role from tokens.css.`);
const paired = new Set(PAIRS.flatMap((p) => [p[0], p[1]]));
const decorative = new Set(['--door']); // the door leaves are hidden from forced colors and carry no information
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
const summary = `Lowest ratios: text ${lt.a.toFixed(2)}:1 (\`${lt.fg}\` on \`${lt.bg}\`), large text ${ll.a.toFixed(2)}:1 (\`${ll.fg}\` on \`${ll.bg}\`), and non-text ${lu.a.toFixed(2)}:1 (\`${lu.fg}\` on \`${lu.bg}\`). ${rows.filter((r) => r.kind === 'text' && r.a >= 7).length} of ${rows.filter((r) => r.kind === 'text').length} text pairs reach AAA (7:1).`;
const tokenTable = [
  '| Token | Value | Role |',
  '| --- | --- | --- |',
  ...roleNames.map((r) => `| \`${r}\` | ${base[r].replace(/^var\((--[a-z-]+)\)$/, '`$1`')} ${resolve(base, r)} | ${roles[r] ?? ''} |`),
].join('\n');

console.log(table + '\n\n' + summary + '\n');
if (process.argv.includes('--write')) {
  const file = 'docs/design-review.md';
  const doc = fs.readFileSync(file, 'utf8');
  const put = (text, tag, body) => {
    const re = new RegExp(`<!-- ${tag}:start -->[\\s\\S]*?<!-- ${tag}:end -->`);
    if (!re.test(text)) throw new Error(`contrast: ${file} has no ${tag} markers`);
    return text.replace(re, `<!-- ${tag}:start -->\n${body}\n<!-- ${tag}:end -->`);
  };
  fs.writeFileSync(file, put(put(doc, 'tokens', tokenTable), 'contrast', table + '\n\n' + summary));
  console.log(`contrast: tables written to ${file}`);
}
if (problems.length) {
  for (const p of problems) console.error('contrast: ' + p);
  process.exit(1);
}
console.log(`contrast: ${rows.length} pairs pass, in the default palette and with more contrast on`);
