// Turns docs/url-map.csv into the redirect rules in vercel.json, and writes the
// security headers (including the CSP hash of the inline Quick exit script).
// Edit the CSV (or scripts/build-url-map.py), then run `pnpm redirects` and
// commit both files.
//
//   kept  the same path serves the page here. The slash-less form gets one
//         301 to the trailing-slash URL (Squarespace URLs had no slash).
//   301   one permanent redirect to one specific page. Old query-string URLs
//         (/news?format=rss) become a rule on that path matching the query,
//         placed before the path's own trailing-slash rule.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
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

const esc = (p) => p.replace(/[(){}*+?:]/g, (c) => '\\' + c);
const isFile = (p) => /\.[a-z0-9]+$/i.test(p);
const trim = (p) => (p.length > 1 ? p.replace(/\/$/, '') : p);
const hostRe = (h) => '^' + h.replace(/[.]/g, '\\.') + '$';

// The demo's public host. Since safehousedenver.elf.rolln.ai went live
// (Dec 3, 2026), the project's *.vercel.app aliases answer one 301 to the
// same path (and query) there, before any path rule. To serve the aliases
// directly again: REDIRECT_PREVIEW_HOSTS=false pnpm redirects.
// Per-deployment URLs (elf-safehousedenver-<hash>-rolln.vercel.app) are left
// alone so a specific deployment can still be inspected.
const DEMO_ORIGIN = 'https://safehousedenver.elf.rolln.ai';
const OLD_PREVIEW_HOSTS = process.env.REDIRECT_PREVIEW_HOSTS === 'false' ? [] : ['elf-safehousedenver.vercel.app', 'elf-safehousedenver-rolln.vercel.app'];

const exitScript = fs.readFileSync(path.join(root, 'src/scripts/quick-exit.inline.js'), 'utf8');
export const exitHash = 'sha256-' + crypto.createHash('sha256').update(exitScript).digest('base64');

const demoHost = '^(?:[a-vx-z0-9-][a-z0-9-]*|w(?:[a-vx-z0-9-][a-z0-9-]*)?|ww(?:[a-vx-z0-9-][a-z0-9-]*)?|www[a-z0-9-]+)\\.elf\\.rolln\\.ai$';
// No third-party anything: scripts, styles, images, fonts and connections are
// this site only, no frames at all, and forms post only here.
const csp = `default-src 'self'; script-src 'self' '${exitHash}'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-src 'none'; worker-src 'none'; manifest-src 'none'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests`;
const headers = [
  { source: '/(.*)', has: [{ type: 'host', value: '^.+\\.vercel\\.app$' }], headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
  { source: '/(.*)', has: [{ type: 'host', value: demoHost }], headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
  {
    source: '/(.*)',
    headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'Referrer-Policy', value: 'no-referrer' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=(), browsing-topics=()' },
      { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
      { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
      { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' },
    ],
  },
  { source: '/((?!admin(?:/|$)|api/).*)', headers: [{ key: 'Content-Security-Policy', value: csp }] },
  {
    source: '/admin/(.*)',
    headers: [
      { key: 'Cache-Control', value: 'no-store' },
      { key: 'Content-Security-Policy', value: "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://avatars.githubusercontent.com https://raw.githubusercontent.com https://*.githubusercontent.com; font-src 'self' data:; connect-src 'self' https://api.github.com https://github.com; frame-src 'self' blob:; worker-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'" },
      { key: 'Cross-Origin-Opener-Policy', value: 'unsafe-none' },
    ],
  },
  { source: '/fonts/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
  { source: '/_astro/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
];

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const rows = parseCsv(fs.readFileSync(path.join(root, 'docs/url-map.csv'), 'utf8'));
  const errors = [];
  const redirects = OLD_PREVIEW_HOSTS.map((h) => ({ source: '/(.*)', has: [{ type: 'host', value: hostRe(h) }], destination: `${DEMO_ORIGIN}/$1`, statusCode: 301 }));
  const queryRules = [];
  const pathRules = [];
  const seen = new Set();
  const addSlash = (canonical) => {
    if (isFile(canonical) || canonical === '/' || !canonical.endsWith('/')) return;
    const source = esc(trim(canonical));
    if (seen.has('slash:' + source)) return;
    seen.add('slash:' + source);
    pathRules.push({ source, destination: canonical, statusCode: 301 });
  };
  for (const r of rows) {
    const p = r.old_path;
    if (!p.startsWith('/')) errors.push(`${p}: old_path must start with /`);
    if (r.status === '301') {
      if (!r.new_path) { errors.push(`${p}: 301 needs new_path`); continue; }
      if (r.new_path.replace(/#.*/, '') === '/' && p !== '/home') errors.push(`${p}: refusing to redirect a non-homepage URL to the homepage`);
      if (p.includes('?')) {
        const [pth, qs] = p.split('?');
        const [k, v] = qs.split('=');
        // /news?offset=0 and /news?author=… are just /news: its slash rule (query passed through) covers them.
        if (trim(r.new_path) === trim(pth)) continue;
        const key = `q:${pth}:${k}=${v}`;
        if (seen.has(key)) continue;
        seen.add(key);
        queryRules.push({ source: esc(trim(pth)) + '{/}?', has: [{ type: 'query', key: k, value: `^${v}$` }], destination: r.new_path, statusCode: 301 });
        continue;
      }
      const source = isFile(p) ? esc(p) : esc(trim(p)) + '{/}?';
      if (seen.has(source)) continue;
      seen.add(source);
      pathRules.push({ source, destination: r.new_path, statusCode: 301 });
    } else if (r.status === 'kept') {
      addSlash(r.new_path || p);
    } else errors.push(`${p}: unknown status "${r.status}"`);
  }
  if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
  const vercel = fs.existsSync(vercelPath) ? JSON.parse(fs.readFileSync(vercelPath, 'utf8')) : {};
  const out = {
    $schema: 'https://openapi.vercel.sh/vercel.json',
    framework: 'astro',
    installCommand: 'pnpm install --frozen-lockfile',
    buildCommand: 'pnpm build',
    ...vercel,
    headers,
    redirects: [...redirects, ...queryRules, ...pathRules],
  };
  fs.writeFileSync(vercelPath, JSON.stringify(out, null, 2) + '\n');
  console.log(`url-map: ${rows.length} paths -> ${out.redirects.length} redirect rules; CSP script hash ${exitHash}`);
}
