// Turns docs/url-map.csv into the redirect and 410 rules in vercel.json.
// Edit the CSV (or scripts/build-url-map.py), then run `pnpm redirects` and
// commit both files.
//
//   kept  the same path serves the page here. The slash-less form of a page
//         gets one 301 to the trailing-slash URL.
//   301   one permanent redirect to a specific page (never the homepage,
//         unless the old URL was the homepage). Vercel matches paths
//         case-sensitively, so each mixed-case variant is its own row.
//         Old query-string URLs (/?p=2202, /?page_id=2202, /?cat=3,
//         /?attachment_id=2306) become a rule on "/" that matches that query.
//   410   gone. This script writes a small server endpoint at that path
//         (src/pages/<path>/index.ts) that answers 410.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const csvPath = path.join(root, 'docs/url-map.csv');
const vercelPath = path.join(root, 'vercel.json');

export function parseCsv(text) {
  const rows = [];
  let row = [], field = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) {
      if (ch === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (ch === '"') q = false;
      else field += ch;
    } else if (ch === '"') q = true;
    else if (ch === ',') { row.push(field); field = ''; }
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(field); field = '';
      if (row.some((c) => c !== '')) rows.push(row);
      row = [];
    } else field += ch;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  const [head, ...body] = rows;
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ''])));
}

// Escape characters that path-to-regexp treats as syntax.
const esc = (p) => p.replace(/[(){}*+?:]/g, (c) => '\\' + c);
const isFile = (p) => /\.[a-z0-9]+$/i.test(p);
const trim = (p) => (p.length > 1 ? p.replace(/\/$/, '') : p);

// The demo's public host. The project's *.vercel.app aliases answer one 301
// to the same path (and query) there, before any path rule, like WeeCycle.
// It is switched on only once westsidecares.elf.rolln.ai resolves and has its
// certificate; before that, the alias would redirect reviewers to a dead host:
//   REDIRECT_PREVIEW_HOSTS=true pnpm redirects   (then build and deploy)
// Per-deployment URLs (elf-westsidecares-<hash>-rolln.vercel.app) stay as they
// are, so a specific deployment can still be inspected.
const DEMO_ORIGIN = 'https://westsidecares.elf.rolln.ai';
const OLD_PREVIEW_HOSTS = process.env.REDIRECT_PREVIEW_HOSTS === 'true' ? ['elf-westsidecares.vercel.app', 'elf-westsidecares-rolln.vercel.app'] : [];
// Old URLs that were the home page itself (WordPress page 2375).
const HOME_ALIASES = ['/', '/home/', '/index.php', '/?p=2375', '/?page_id=2375'];
const hostRe = (h) => '^' + h.replace(/[.]/g, '\\.') + '$';

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const rows = parseCsv(fs.readFileSync(csvPath, 'utf8'));
  const errors = [];
  const redirects = OLD_PREVIEW_HOSTS.map((h) => ({
    source: '/(.*)',
    has: [{ type: 'host', value: hostRe(h) }],
    destination: `${DEMO_ORIGIN}/$1`,
    statusCode: 301,
  }));
  const gone = [];
  const seen = new Set();

  for (const r of rows) {
    const p = r.old_path;
    if (!p.startsWith('/')) errors.push(`${p}: old_path must start with /`);
    if (r.status === '301') {
      if (!r.new_path) errors.push(`${p}: 301 needs new_path`);
      if ((r.new_path === '/' || r.new_path.startsWith('/#') || r.new_path.startsWith('/?')) && !HOME_ALIASES.includes(p)) {
        errors.push(`${p}: refusing to redirect a non-homepage URL to the homepage`);
      }
      if (p.startsWith('/?')) {
        const [k, v] = p.slice(2).split('=');
        const key = `q:${k}=${v}`;
        if (seen.has(key)) continue;
        seen.add(key);
        redirects.push({ source: '/', has: [{ type: 'query', key: k, value: `^${v}$` }], destination: r.new_path, statusCode: 301 });
        continue;
      }
      // A row that only adds the trailing slash ("/donate" -> "/donate/")
      // must match the slash-less form alone, or it would loop.
      const slashOnly = trim(p) === trim(r.new_path.replace(/#.*$/, ''));
      const source = isFile(p) || slashOnly ? esc(p) : esc(trim(p)) + '{/}?';
      if (seen.has(source)) continue;
      seen.add(source);
      redirects.push({ source, destination: r.new_path, statusCode: 301 });
    } else if (r.status === 'kept') {
      const canonical = r.new_path || p;
      if (!isFile(canonical) && canonical !== '/' && canonical.endsWith('/')) {
        // "/about" -> "/about/" in one hop (instead of the platform's 308).
        const source = esc(trim(canonical));
        const key = 'slash:' + source;
        if (!seen.has(key)) {
          seen.add(key);
          redirects.push({ source, destination: canonical, statusCode: 301 });
        }
      }
    } else if (r.status === '410') {
      if (isFile(p) || p.includes('?')) { errors.push(`${p}: 410 is only supported for page paths`); continue; }
      gone.push(trim(p));
      redirects.push({ source: esc(trim(p)), destination: trim(p) + '/', statusCode: 301 });
    } else {
      errors.push(`${p}: unknown status "${r.status}"`);
    }
  }

  if (errors.length) {
    console.error(errors.join('\n'));
    process.exit(1);
  }

  // 410 endpoints. Remove ones that are no longer in the map, write current ones.
  const pagesDir = path.join(root, 'src/pages');
  const marker = '// generated by scripts/redirects.mjs (410 Gone)';
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
  for (const f of walk(pagesDir)) {
    if (f.endsWith('.ts') && fs.readFileSync(f, 'utf8').startsWith(marker)) {
      fs.rmSync(f);
      let d = path.dirname(f);
      while (d !== pagesDir && fs.readdirSync(d).length === 0) { fs.rmdirSync(d); d = path.dirname(d); }
    }
  }
  for (const g of gone) {
    const file = path.join(pagesDir, g, 'index.ts');
    if (fs.existsSync(file) || fs.existsSync(path.join(pagesDir, g + '.astro')) || fs.existsSync(path.join(pagesDir, g, 'index.astro'))) {
      console.error(`${g}: a page already exists at this path; it cannot also be 410`);
      process.exit(1);
    }
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const rel = path.relative(path.dirname(file), path.join(root, 'src/lib/gone')).replace(/\\/g, '/');
    // Astro only reads a literal `prerender` export, so it is written here.
    fs.writeFileSync(file, `${marker}\nexport const prerender = false;\nexport { GET } from '${rel.startsWith('.') ? rel : './' + rel}';\n`);
  }

  const vercel = JSON.parse(fs.readFileSync(vercelPath, 'utf8'));
  vercel.redirects = redirects;
  fs.writeFileSync(vercelPath, JSON.stringify(vercel, null, 2) + '\n');
  const count = (s) => rows.filter((r) => r.status === s).length;
  console.log(`url-map: ${rows.length} paths (${count('kept')} kept, ${count('301')} 301, ${count('410')} 410) -> ${redirects.length} redirect rules, ${gone.length} gone endpoints`);
}
