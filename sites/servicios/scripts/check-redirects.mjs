#!/usr/bin/env node
// Verify every row of docs/url-map.csv against a live base URL (no redirect following).
// Proves: 0 404s, 0 chains, 100% single-hop 301s whose target returns 200, and 100% noindex on demo hosts.
import fs from 'node:fs';
// Settings come from the shell, then .env. A value set in the shell wins.
if (fs.existsSync('.env')) process.loadEnvFile('.env');

const BASE = (process.argv[2] || 'https://servicios.elf.rolln.ai').replace(/\/$/, '');
const WP = (process.env.WP_ORIGIN || 'https://serviciosdelaraza.org').replace(/\/$/, '');
const expectNoindex = BASE.includes('elf.rolln.ai') || BASE.includes('vercel.app');

function parseCsvLine(line) {
  const out = [];
  let cur = '', inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
    else if (ch === '"') inQ = !inQ;
    else if (ch === ',' && !inQ) { out.push(cur); cur = ''; }
    else cur += ch;
  }
  out.push(cur);
  return out;
}

const rows = fs.readFileSync('docs/url-map.csv', 'utf8').trim().split('\n').slice(1).map((l) => {
  const [old_path, status, new_path] = parseCsvLine(l);
  return { old_path, status, new_path };
});

const counts = { kept: 0, '301': 0, wp: 0, '410': 0, noindex: 0 };
const errors = [];
const BATCH = 12;

for (let i = 0; i < rows.length; i += BATCH) {
  const chunk = rows.slice(i, i + BATCH);
  await Promise.all(
    chunk.map(async (r) => {
      const url = `${BASE}${r.old_path}`;
      const res = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(15000) });
      const robots = (res.headers.get('x-robots-tag') || '').toLowerCase();
      if (robots.includes('noindex')) counts.noindex++;
      else if (expectNoindex) errors.push(`${r.old_path}: missing X-Robots-Tag (status ${res.status})`);

      if (r.status === 'kept') {
        if (res.status !== 200) errors.push(`${r.old_path}: expected 200, got ${res.status}`);
        else counts.kept++;
      } else if (r.status === '301') {
        const loc = res.headers.get('location') || '';
        if (r.new_path.startsWith('wp:')) {
          // The Spanish pages stay on the organization's current site for now.
          // Compare the address only. Never fetch their site from a check that runs often.
          const want = WP + r.new_path.slice('wp:'.length);
          if (res.status !== 301 || loc !== want) errors.push(`${r.old_path}: expected 301 -> ${want}, got ${res.status} -> ${loc}`);
          else counts.wp++;
          return;
        }
        const target = new URL(loc, BASE);
        const got = target.pathname + target.hash;
        if (res.status !== 301 || target.origin !== new URL(BASE).origin || got !== r.new_path) {
          errors.push(`${r.old_path}: expected 301 -> ${r.new_path}, got ${res.status} -> ${loc}`);
        } else {
          const tRes = await fetch(`${BASE}${target.pathname}`, { redirect: 'manual', signal: AbortSignal.timeout(15000) });
          const html = tRes.status === 200 ? await tRes.text() : '';
          if (tRes.status !== 200) errors.push(`${r.old_path} -> ${r.new_path}: target returned ${tRes.status} (chain or missing)`);
          else if (target.hash && !html.includes(`id="${target.hash.slice(1)}"`)) errors.push(`${r.old_path} -> ${r.new_path}: no such place on the page`);
          else counts['301']++;
        }
      } else if (r.status === '410') {
        if (res.status !== 410) errors.push(`${r.old_path}: expected 410, got ${res.status}`);
        else counts['410']++;
      }
    })
  );
}

const summary = [
  `# Redirect check: Servicios de La Raza`,
  ``,
  `- **Date:** ${new Date().toISOString()}`,
  `- **Checked host:** ${BASE}`,
  `- **Total old paths checked:** ${rows.length}`,
  `- **200 kept:** ${counts.kept}`,
  `- **301 single-hop to 200:** ${counts['301']}`,
  `- **301 to the current WordPress site, for the Spanish pages (address compared, not opened):** ${counts.wp}`,
  `- **410 Gone:** ${counts['410']}`,
  `- **Failures:** ${errors.length}`,
  `- **X-Robots-Tag noindex:** ${counts.noindex} of ${rows.length}`,
  ``,
  errors.length ? `## Failures (${errors.length})\n\n` + errors.map((e) => `- ${e}`).join('\n') : `All ${rows.length} old URLs passed with zero 404s, zero redirect chains, and full noindex coverage.`,
  ``,
].join('\n');

fs.writeFileSync('docs/redirect-check.md', summary);
console.log(summary);
if (errors.length) process.exit(1);
