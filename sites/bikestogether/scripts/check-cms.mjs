// Checks the built Decap config against the content it edits, so a config
// mistake fails the build instead of showing an editor an error page.
//   node scripts/check-cms.mjs            (after astro build)
//   node scripts/check-cms.mjs --browser <base-url>   also loads /admin/ and
//                                          checks Decap accepts the config
// 1. The YAML parses, and every collection has what Decap requires.
// 2. Every file a collection names exists.
// 3. Every key in a content file has a field in the config, and every
//    required field has a value in the file. A key with no field could not be
//    edited; a field with no key would open empty.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { parse } from 'yaml';

const root = resolve(import.meta.dirname, '..');
const out = ['.vercel/output/static/admin/config.yml', 'dist/client/admin/config.yml', 'dist/admin/config.yml'].map((p) => join(root, p)).find(existsSync);
if (!out) { console.error('check-cms: no built admin/config.yml found. Run astro build first.'); process.exit(2); }
const cfg = parse(readFileSync(out, 'utf8'));
const problems = [];
const say = (m) => problems.push(m);

const fieldsOf = (f) => f.fields || (f.field ? [f.field] : null);
// Walks a value against a field list.
const walk = (value, fields, where) => {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) { say(`${where}: expected an object`); return; }
  const names = new Set(fields.map((f) => f.name));
  // A key starting with "_" is a note to whoever edits the file by hand; the editor leaves it alone.
  for (const k of Object.keys(value)) if (!k.startsWith('_') && !names.has(k)) say(`${where}.${k}: in the content file, but the editor has no field for it`);
  for (const f of fields) {
    if (!f.name || !f.widget) { say(`${where}: a field is missing its name or widget (${JSON.stringify(f).slice(0, 80)})`); continue; }
    const v = value[f.name];
    if (v === undefined) { if (f.required !== false && f.default === undefined) say(`${where}.${f.name}: the editor requires it, but the content file has no value`); continue; }
    if (f.widget === 'object') walk(v, f.fields, `${where}.${f.name}`);
    if (f.widget === 'list') {
      if (!Array.isArray(v)) { say(`${where}.${f.name}: expected a list`); continue; }
      if (f.types) v.forEach((item, i) => {
        const type = f.types.find((t) => t.name === item?.type);
        if (!type) say(`${where}.${f.name}[${i}]: the editor has no "${item?.type}" block, so it could not open this entry`);
        else walk(item, [{ name: 'type', widget: 'hidden' }, ...type.fields], `${where}.${f.name}[${i}]`);
      });
      else if (f.fields) v.forEach((item, i) => walk(item, f.fields, `${where}.${f.name}[${i}]`));
      else if (f.field) v.forEach((item, i) => { if (typeof item !== 'string') say(`${where}.${f.name}[${i}]: expected text`); });
    }
    if (f.widget === 'select') {
      const allowed = new Set(f.options.map((o) => (typeof o === 'object' ? o.value : o)));
      for (const o of f.options) if (typeof (typeof o === 'object' ? o.value : o) !== 'string') say(`${where}.${f.name}: option values must be text (Decap rejects numbers)`);
      for (const x of f.multiple ? v : [v]) if (!allowed.has(x)) say(`${where}.${f.name}: "${x}" is not one of the options`);
    }
    if (f.pattern && typeof v === 'string' && !(v === '' && f.required === false) && !new RegExp(f.pattern[0]).test(v)) say(`${where}.${f.name}: "${v}" does not match the editor's rule`);
  }
};

if (!cfg?.backend?.name) say('backend.name is missing');
if (!Array.isArray(cfg?.collections) || !cfg.collections.length) say('no collections');
const prefix = process.env.CMS_PATH_PREFIX ? process.env.CMS_PATH_PREFIX.replace(/^\/+|\/+$/g, '') + '/' : '';
const local = (p) => join(root, prefix && p.startsWith(prefix) ? p.slice(prefix.length) : p);
let files = 0;
for (const c of cfg.collections || []) {
  if (!c.name || !c.label) say(`a collection is missing its name or label`);
  if (c.folder) {
    if (!Array.isArray(c.fields)) { say(`${c.name}: no fields`); continue; }
    const dir = local(c.folder);
    if (!existsSync(dir)) { say(`${c.name}: folder ${c.folder} does not exist`); continue; }
    for (const f of readdirSync(dir).filter((x) => x.endsWith('.json'))) { files++; walk(JSON.parse(readFileSync(join(dir, f), 'utf8')), c.fields, `${c.name}/${f}`); }
    // Markdown entries: the front matter against every field but the body.
    for (const f of readdirSync(dir).filter((x) => x.endsWith('.md'))) {
      const m = readFileSync(join(dir, f), 'utf8').match(/^---\n([\s\S]*?)\n---\n/);
      if (!m) { say(`${c.name}/${f}: no front matter`); continue; }
      files++; walk(parse(m[1]) ?? {}, c.fields.filter((x) => x.name !== 'body'), `${c.name}/${f}`);
    }
  } else if (Array.isArray(c.files)) {
    for (const f of c.files) {
      if (!f.name || !f.label || !f.file || !Array.isArray(f.fields)) { say(`${c.name}: the entry "${f.name || '?'}" needs name, label, file, and fields`); continue; }
      const path = local(f.file);
      if (!existsSync(path)) { say(`${c.name}/${f.name}: ${f.file} does not exist`); continue; }
      files++; walk(JSON.parse(readFileSync(path, 'utf8')), f.fields, `${c.name}/${f.name}`);
    }
  } else say(`${c.name}: needs a folder or a list of files`);
}

const bi = process.argv.indexOf('--browser');
if (bi > 0) {
  const { createRequire } = await import('node:module');
  const require = createRequire(resolve(root, '../../package.json'));
  const { chromium } = require('playwright');
  const base = (process.argv[bi + 1] || 'http://localhost:41622').replace(/\/$/, '');
  const browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e).split('\n')[0]));
  await page.goto(base + '/admin/', { waitUntil: 'load' });
  await page.waitForTimeout(3000);
  const text = await page.evaluate(() => document.body.innerText);
  if (/Error loading the CMS configuration|Config Errors/i.test(text)) say(`Decap rejects the config at ${base}/admin/: ${text.replace(/\s+/g, ' ').slice(0, 300)}`);
  else if (!/log ?in/i.test(text)) say(`${base}/admin/ did not show Decap's sign-in screen: "${text.replace(/\s+/g, ' ').slice(0, 120)}"`);
  for (const e of errors) say(`${base}/admin/ script error: ${e}`);
  await browser.close();
}

// The editor names this organization, and no other one from an earlier build (security review S8, design review D10).
{
  const shell = out.replace(/config\.yml$/, 'index.html');
  const title = existsSync(shell) ? /<title>([^<]*)<\/title>/.exec(readFileSync(shell, 'utf8'))?.[1] : undefined;
  if (title !== 'Bikes Together content editor') say(`the editor's title is "${title}", not "Bikes Together content editor"`);
  if (!/bikestogether/i.test(cfg.backend?.repo ?? '')) say(`the editor's repository setting "${cfg.backend?.repo}" does not name this site`);
  const site = out.replace(/admin\/config\.yml$/, '');
  for (const f of readdirSync(site, { recursive: true }).filter((x) => /\.(html|yml|json|xml|txt|js)$/.test(x) && !String(x).startsWith('admin/decap/'))) {
    const t = readFileSync(join(site, f), 'utf8');
    const m = /\b(Colorado Farm to Table|coloradofarmtotable|CFTT|Greccio|Mount Carmel|Matthews House|thematthewshouse)\b/i.exec(t);
    if (m) say(`${f} names "${m[0]}", an organization from an earlier build`);
  }
}

for (const p of problems) console.log('   ' + p);
console.log(`check-cms: the editor is titled for Bikes Together, no other organization's name in the output, ${(cfg.collections || []).length} collections, ${files} content files, ${problems.length} problem(s)`);
process.exit(problems.length ? 1 : 0);
