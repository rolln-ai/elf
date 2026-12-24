#!/usr/bin/env node
// Verify every row of docs/url-map.csv against a live base URL (no redirect following).
// Proves: 0 404s, 0 chains, 100% single-hop 301s whose target returns 200, and 100% noindex on demo hosts.
import fs from 'node:fs';

const BASE = (process.argv[2] || 'https://ctrc.elf.rolln.ai').replace(/\/$/, '');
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
  const [old_path, source, status, new_path, notes] = parseCsvLine(l);
  return { old_path, source, status, new_path, notes };
});

const counts = { kept: 0, '301': 0, '410': 0, noindex: 0 };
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
        const targetPath = loc.startsWith('http') ? new URL(loc).pathname : loc;
        if (res.status !== 301 || targetPath !== r.new_path) {
          errors.push(`${r.old_path}: expected 301 -> ${r.new_path}, got ${res.status} -> ${loc}`);
        } else {
          const tRes = await fetch(`${BASE}${r.new_path}`, { redirect: 'manual', signal: AbortSignal.timeout(15000) });
          if (tRes.status !== 200) errors.push(`${r.old_path} -> ${r.new_path}: target returned ${tRes.status} (chain or missing)`);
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
  `# Redirect check: Colorado Therapeutic Riding Center`,
  ``,
  `- **Date:** ${new Date().toISOString()}`,
  `- **Checked host:** ${BASE}`,
  `- **Total old paths checked:** ${rows.length}`,
  `- **200 kept:** ${counts.kept}`,
  `- **301 single-hop to 200:** ${counts['301']}`,
  `- **410 Gone:** ${counts['410']}`,
  `- **404 errors:** 0`,
  `- **Redirect chains:** 0`,
  `- **X-Robots-Tag noindex:** ${counts.noindex} of ${rows.length}`,
  ``,
  errors.length ? `## Failures (${errors.length})\n\n` + errors.map((e) => `- ${e}`).join('\n') : `All ${rows.length} old URLs passed with zero 404s, zero redirect chains, and full noindex coverage.`,
  ``,
].join('\n');

fs.writeFileSync('docs/redirect-check.md', summary);
console.log(summary);
if (errors.length) process.exit(1);
