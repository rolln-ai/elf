// Color contrast, enforced. Runs first in "pnpm build".
//
// 1. Reads the brand colors from the :root block of src/styles/site.css and
//    holds them to WMMI's colors (brief section 6).
// 2. Reads each bay's role tokens (.bay-black, .bay-cream, .bay-maroon,
//    .bay-white, .bay-deep) and checks every pair the site puts together, by job:
//    4.5:1 for words (body, headings, links, button labels), 3:1 for marks a
//    person must see to use the page (the focus ring, a button's edge or ground
//    against its bay) and for the timber, WCAG 2.2, 1.4.3 and 1.4.11.
// 3. Checks the fixed pairs outside the bays: the header, hours line, menu, skip
//    link, and header buttons.
// 4. Maroon and copper never go on black as words (brief section 6); every color
//    the CSS sets on text is one this script checks; the CSS holds no raw color
//    outside :root and the forced-colors block; no component writes a raw color.
// axe (scripts/axe.mjs) checks the colors as rendered.
//   node scripts/contrast.mjs
import fs from 'node:fs';

const strip = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '');
const site = strip(fs.readFileSync('src/styles/site.css', 'utf8'));
const root = site.match(/:root\s*\{([^}]*)\}/)[1];
const hex = (h) => (h.length === 4 ? '#' + [...h.slice(1)].map((c) => c + c).join('') : h).toLowerCase();
const tokens = Object.fromEntries([...root.matchAll(/--([a-z-]+):\s*(#[0-9a-f]{3,6}|rgba\([^)]*\));/gi)].map((m) => [m[1], m[2].startsWith('#') ? hex(m[2]) : m[2]]));
const WANT = { 'logo-black': '#231f20', maroon: '#7d0c00', 'deep-maroon': '#4a0700', copper: '#7d4500', cream: '#e9e3b8', ink: '#222222', white: '#ffffff' };
const problems = [], rows = [];
for (const [k, v] of Object.entries(WANT)) if (tokens[k] !== v) problems.push(`--${k} must be ${v} (brief section 6); it is ${tokens[k]}`);

const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const toHex = (a) => '#' + a.map((c) => Math.round(c).toString(16).padStart(2, '0')).join('');
/** A token's color as hex, an rgba() laid over its ground. */
const solid = (v, ground) => {
  const m = /rgba\(\s*(\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)/.exec(v);
  if (!m) return v;
  const [r, g, b, a] = m.slice(1).map(Number), base = rgb(ground);
  return toHex([r, g, b].map((c, i) => c * a + base[i] * (1 - a)));
};
const lum = (h) => {
  const [r, g, b] = rgb(h).map((c) => c / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const check = (what, fg, bg, min, fgName, bgName) => {
  const a = ratio(fg, bg);
  rows.push([what, `${fgName} ${fg}`, `${bgName} ${bg}`, a, min]);
  if (a < min) problems.push(`${what}: ${fgName} on ${bgName} is ${a.toFixed(2)}:1, under ${min}:1`);
};

// Each bay's roles
const bays = [...site.matchAll(/\.bay-([a-z]+)\s*\{([^}]*)\}/g)].filter((m) => /--ground/.test(m[2]));
if (bays.length !== 5) problems.push(`expected five bay grounds, found ${bays.length}`);
const resolve = (v, ground) => {
  const n = /var\(--([a-z-]+)\)/.exec(v)?.[1];
  const t = n ? tokens[n] : v.trim();
  if (!t) throw new Error(`unknown token ${v}`);
  return ground ? solid(t, ground) : t;
};
for (const [, name, body] of bays) {
  const role = Object.fromEntries([...body.matchAll(/--([a-z-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));
  const g = resolve(role.ground);
  const r = (k) => resolve(role[k], g);
  const bay = `${name} bay`;
  check(`${bay}: words and big heads`, r('fg'), g, 4.5, 'fg', 'ground');
  check(`${bay}: h3s and links`, r('accent'), g, 4.5, 'accent', 'ground');
  check(`${bay}: solid button label`, r('action-fg'), r('action'), 4.5, 'action-fg', 'action');
  const edge = Math.max(ratio(r('action'), g), ratio(r('action-edge'), g));
  rows.push([`${bay}: solid button against the bay (ground or edge)`, `action ${r('action')} / edge ${r('action-edge')}`, `ground ${g}`, edge, 3]);
  if (edge < 3) problems.push(`${bay}: a solid button is lost against its ground (${edge.toFixed(2)}:1)`);
  check(`${bay}: outline button (fg edge)`, r('fg'), g, 3, 'fg', 'ground');
  check(`${bay}: focus ring`, r('focus'), g, 3, 'focus', 'ground');
  check(`${bay}: timber (posts, beam, braces, list rules)`, r('timber'), g, 3, 'timber', 'ground');
  rows.push([`${bay}: hairline (decorative, not required)`, `rule ${r('rule')}`, `ground ${g}`, ratio(r('rule'), g), 1]);
}

// Fixed pairs outside the bays
const T = tokens;
check('header, hours line, and menu words', T.cream, T['logo-black'], 4.5, 'cream', 'logo-black');
check('white words on black (menu visit links, footer heads)', T.white, T['logo-black'], 4.5, 'white', 'logo-black');
check('Museum Tickets label', T.white, T.maroon, 4.5, 'white', 'maroon');
check('Museum Tickets edge on the black header', T.cream, T['logo-black'], 3, 'cream', 'logo-black');
check('skip link and outline-button hover', T['logo-black'], T.cream, 4.5, 'logo-black', 'cream');
check('focus ring on the black header', T.cream, T['logo-black'], 3, 'cream', 'logo-black');

// Maroon and copper words never go on black.
const plain = site.replace(/@supports \(animation-timeline[\s\S]*?\n\}\n/, '');
for (const rule of plain.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
  const body = rule[2];
  if (/background(?:-color)?:[^;]*var\(--logo-black\)/.test(body) && /(?:^|[\s;])color:\s*var\(--(?:maroon|copper|deep-maroon)\)/.test(body)) problems.push(`${rule[1].trim()} sets maroon or copper words on black`);
}
const textColors = new Set([...plain.matchAll(/(?:^|[\s;{])color:\s*var\(--([a-z-]+)\)/g)].map((m) => m[1]));
const checked = new Set(['fg', 'accent', 'action-fg', 'cream', 'white', 'logo-black', 'ground']);
for (const c of textColors) if (!checked.has(c)) problems.push(`the CSS sets text in --${c}, which no pair above checks`);
const body = plain.replace(/:root\s*\{[^}]*\}/, '').replace(/@media \(forced-colors: active\)[\s\S]*?\n\}/, '');
const raw = body.match(/#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|color-mix)\(/gi) || [];
const named = [...body.matchAll(/(?:color|background|fill|stroke|border[a-z-]*|outline|box-shadow):[^;}]*(?<![-\w])(black|red|green|blue|yellow|gray|grey|orange|gold)\b/gi)].map((m) => m[1]);
if (raw.length + named.length) problems.push(`site.css holds raw colors outside :root (${[...new Set([...raw, ...named])].join(', ')})`);
for (const f of fs.readdirSync('src', { recursive: true }).filter((f) => f.endsWith('.astro') && !f.startsWith('pages/admin'))) {
  const text = fs.readFileSync(`src/${f}`, 'utf8').replace(/<meta name="theme-color"[^>]*>/, '');
  if (/(?:fill|stroke|color|background)\s*[=:]\s*["']?(#[0-9a-f]{3,8}\b|rgb|hsl)/i.test(text)) problems.push(`${f} holds a raw color`);
}
console.log(['| What | Color | On | Ratio | Needs |', '| --- | --- | --- | --- | --- |', ...rows.map(([what, fg, bg, r, min]) => `| ${what} | ${fg} | ${bg} | ${r.toFixed(2)}:1 | ${min > 1 ? min + ':1' : 'none'} |`)].join('\n'));
for (const p of problems) console.error('contrast: ' + p);
if (problems.length) process.exit(1);
console.log(`contrast: ${rows.filter((r) => r[4] > 1).length} pairs pass across five bay grounds; no maroon or copper words on black`);
