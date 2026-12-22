// Writes the 301 rows of docs/url-map.csv into routing.json as one-hop
// redirects. Each matches with or without a trailing slash; on a deployment,
// scripts/finalize-output.mjs puts them ahead of the rule that drops the slash,
// so an old address never takes two hops. A row whose old address is itself the
// slashed form of a kept page (/about/) matches that exact address only.
// (The 410 rows are added to the build output by scripts/finalize-output.mjs,
// because a redirect list has no way to answer 410.)
// Run after editing the map: node scripts/redirects.mjs
import fs from 'node:fs';
import { urlMap, sourceOf, exactOf } from './lib/csv.mjs';
const redirects = urlMap().filter((r) => r.status === '301').map((r) => ({ source: r.old.length > 1 && r.old.endsWith('/') ? exactOf(r.old) : sourceOf(r.old), destination: r.target, statusCode: 301 }));
const cfg = JSON.parse(fs.readFileSync('routing.json', 'utf8'));
cfg.redirects = redirects;
fs.writeFileSync('routing.json', JSON.stringify(cfg, null, 2) + '\n');
console.log(`routing.json: ${redirects.length} redirects`);
