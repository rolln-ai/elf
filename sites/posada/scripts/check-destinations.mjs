#!/usr/bin/env node
// Link allowlist (security review S1). Every href and src in the built HTML must be:
//   - internal (starts with "/" but not "//", or "#"), mailto:, or tel:; or
//   - an https URL that is exactly one of PINNED (money, sign-ups, store, newsletter, documents), or
//   - an https URL on one of the reviewed INFO_HOSTS (partners, social profiles, public notices).
// Anything else fails the build: unknown hosts, look-alike hosts, http:, javascript:, protocol-relative URLs.
// Each pinned destination must also appear in the build, and site.json must hold the same values.
import fs from 'node:fs';
import path from 'node:path';

const site = JSON.parse(fs.readFileSync(path.resolve('src/content/site.json'), 'utf8'));

// site.json keys whose values are pinned exactly.
const PINNED = new Map([
  ['donate', 'https://www.coloradogives.org/organization/Posada'],
  ['registry', 'https://www.walmart.com/registry/RR/bb4a17f3-483c-48c0-b947-48ae8edb6ddc'],
  ['taxCredit', 'https://cdola.colorado.gov/hctc'],
  ['facebook', 'https://www.facebook.com/PosadaPuebloCO'],
  ['directorVideo', 'https://www.posadapueblo.org/our-team'],
  ['maps', 'https://www.google.com/maps/search/?api=1&query=501+Belmont+Ave%2C+Pueblo%2C+CO+81004'],
]);
const PINNED_KEYS = [...PINNED.keys()];
// Annual reports stay on Posada's own site until the PDFs have been read and moved (HANDOFF.md, "Cutover").
const REPORTS = /^https:\/\/www\.posadapueblo\.org\/_files\/ugd\/7b2a71_[0-9a-f]{32}\.pdf$/;
const EXTRA_EXACT = new Set(['https://www.posadapueblo.org/']);
// Hosts where a link of any path is acceptable (no money or sign-ups). Exact hostnames only.
const INFO_HOSTS = new Set(['github.com', 'elf.rolln.ai']);
const MONEY_HOSTS = new Set(['www.coloradogives.org', 'www.walmart.com', 'www.facebook.com', 'www.google.com', 'cdola.colorado.gov', 'www.posadapueblo.org']);

const failures = [];
if (site.reports.length !== 6 || site.reports.some((r) => !REPORTS.test(r.href))) failures.push('site.json reports: expected six PDFs on posadapueblo.org/_files');
if (process.env.INDEXABLE === '1') failures.push('INDEXABLE=1: posadapueblo.org/_files and /our-team links would point back at this site. Move the PDFs and the director video first (HANDOFF.md, "Cutover").');
for (const key of PINNED_KEYS) {
  if (site.links?.[key] !== PINNED.get(key)) failures.push(`site.json links.${key} is "${site.links?.[key]}", expected "${PINNED.get(key)}"`);
}
const ownHost = new URL(process.env.SITE_URL || 'https://posada.elf.rolln.ai').hostname.toLowerCase(); // canonical and og URLs
const allowedExact = new Set([...PINNED.values(), ...EXTRA_EXACT]);

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(full, out);
    else if (ent.name.endsWith('.html')) out.push(full);
  }
  return out;
}
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').trim();

const staticDir = path.resolve('.vercel/output/static');
const htmlFiles = walk(staticDir);
const seen = new Set();
let checked = 0;
for (const file of htmlFiles) {
  const rel = path.relative(staticDir, file);
  const html = fs.readFileSync(file, 'utf8');
  for (const m of html.matchAll(/\s(?:href|src|action|formaction)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi)) {
    const raw = decode(m[1] ?? m[2] ?? m[3] ?? '');
    checked++;
    if (raw === '' || raw.startsWith('#')) continue;
    if (raw.startsWith('/') && !raw.startsWith('//') && !raw.startsWith('/\\')) continue;
    if (/^mailto:[^@\s]+@[^@\s]+$/i.test(raw) || /^tel:\+?[0-9]+(,[0-9]+)?$/i.test(raw)) continue;
    let u;
    try { u = new URL(raw); } catch { failures.push(`${rel}: unparseable link "${raw}"`); continue; }
    if (u.protocol !== 'https:') { failures.push(`${rel}: link with disallowed scheme "${raw}"`); continue; }
    const host = u.hostname.toLowerCase();
    if (host === ownHost) continue;
    if (allowedExact.has(raw)) { seen.add(raw); continue; }
    if (REPORTS.test(raw)) continue;
    if (MONEY_HOSTS.has(host)) { failures.push(`${rel}: unapproved URL on a pinned host "${raw}"`); continue; }
    if (INFO_HOSTS.has(host)) continue;
    failures.push(`${rel}: link to an unreviewed host "${raw}"`);
  }
}
for (const [key, url] of PINNED) {
  if (!seen.has(url)) failures.push(`Built HTML is missing the pinned destination ${key}: ${url}`);
}

if (failures.length) {
  console.error('check-destinations FAILED:\n' + failures.join('\n'));
  process.exit(1);
}
console.log(`check-destinations: PASS (${checked} links in ${htmlFiles.length} HTML files; all ${PINNED.size} pinned destinations present; no unreviewed hosts).`);
