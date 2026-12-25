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
const PINNED_KEYS = ['donate', 'donateCulinary', 'wishlist', 'wishlistBusiness', 'gardenWorkday', 'gardenThursday', 'merch', 'newsletter', 'usdaStatement', 'antiDiscrimination', 'maps'];
const PINNED = new Map([
  ['donate', 'https://donorbox.org/manna-soup-kitchen-donation-campaign'],
  ['donateCulinary', 'https://donorbox.org/manna-culinary-kitchen-donation'],
  ['wishlist', 'https://www.amazon.com/hz/wishlist/ls/3CTU08L8HQD31'],
  ['wishlistBusiness', 'https://www.amazon.com/hz/wishlist/ls/2C2ED5Z2NSRFG/ref=hz_ls_biz_ex'],
  ['gardenWorkday', 'https://app.vomo.org/opportunity/manna-garden-weekly-workday'],
  ['gardenThursday', 'https://app.vomo.org/opportunity/thursday-morning-manna-garden-care'],
  ['merch', 'https://www.bonfire.com/store/manna-1/'],
  ['newsletter', 'https://mailchi.mp/mannasoupkitchen/spring-forward-with-manna-2026-update'],
  ['usdaStatement', 'https://drive.google.com/file/d/1Ah9fZa_7qfIDO8JpF5JV4zHnXRewveBI/view'],
  ['antiDiscrimination', 'https://ccrd.colorado.gov/anti-discrimination-notices'],
  ['maps', 'https://maps.google.com/?q=1100+Avenida+Del+Sol,+Durango,+CO+81301'],
]);
// Exact URLs that appear on one page only (not in site.json).
const EXTRA_EXACT = new Set([
  'https://drive.google.com/file/d/1KoigETxpMwSzKRQDnC-BlcSH2ZJmdXzh/view', // HCTC Taxpayer Handbook (donate)
  'https://www.facebook.com/reel/873214829168898', // volunteer video
]);
// Hosts where a link of any path is acceptable (no money or sign-ups). Exact hostnames only.
const INFO_HOSTS = new Set([
  'www.facebook.com', 'www.instagram.com', 'www.linkedin.com', 'www.youtube.com',
  'www.mannasoupkitchen.org', 'github.com', 'elf.rolln.ai',
  'www.axishealthsystem.org', 'www.durangosaso.org', 'alternativehorizons.org', 'www.plannedparenthood.org', 'www.lpcgov.org',
  'wageesco.org', 'transparency-in-coverage.uhc.com', 'www.usda.gov',
  'www.alpinebank.com', 'www.swcommunityfoundation.org', 'www.teamupsw.org',
]);
const MONEY_HOSTS = new Set(['donorbox.org', 'www.amazon.com', 'app.vomo.org', 'www.bonfire.com', 'mailchi.mp', 'drive.google.com', 'maps.google.com', 'ccrd.colorado.gov']);

const failures = [];
for (const key of PINNED_KEYS) {
  if (site.links?.[key] !== PINNED.get(key)) failures.push(`site.json links.${key} is "${site.links?.[key]}", expected "${PINNED.get(key)}"`);
}
const ownHost = new URL(process.env.SITE_URL || 'https://manna.elf.rolln.ai').hostname.toLowerCase(); // canonical and og URLs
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
    if (MONEY_HOSTS.has(host)) { failures.push(`${rel}: unapproved URL on a pinned host "${raw}"`); continue; }
    if (INFO_HOSTS.has(host)) continue;
    failures.push(`${rel}: link to an unreviewed host "${raw}"`);
  }
}
// Seasonal sign-ups leave the build when their season ends (garden.astro), so they may be absent.
const SEASONAL = new Set(['gardenWorkday', 'gardenThursday']);
for (const [key, url] of PINNED) {
  if (!seen.has(url) && !SEASONAL.has(key)) failures.push(`Built HTML is missing the pinned destination ${key}: ${url}`);
}

if (failures.length) {
  console.error('check-destinations FAILED:\n' + failures.join('\n'));
  process.exit(1);
}
console.log(`check-destinations: PASS (${checked} links in ${htmlFiles.length} HTML files; ${[...PINNED.values()].filter((u) => seen.has(u)).length} of ${PINNED.size} pinned destinations present, seasonal ones may be out of season; no unreviewed hosts).`);
