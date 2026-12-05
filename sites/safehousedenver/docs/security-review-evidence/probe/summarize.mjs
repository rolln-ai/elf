// Prints a short summary of probe-results.json.
//   node docs/security-review-evidence/probe/summarize.mjs docs/security-review-evidence/probe-results.json
import { readFileSync } from 'node:fs';
const d = JSON.parse(readFileSync(process.argv[2], 'utf8'));
for (const r of d.report) {
  console.log(`${r.page} ${r.status} -> ${r.finalUrl} reqs=${r.requests.length} thirdParty=${JSON.stringify(r.thirdParty)} cookies=${JSON.stringify(r.cookies)} ls=${JSON.stringify(r.ls)} ss=${JSON.stringify(r.ss)} sw=${r.sw} manifest=${r.manifest} prefetch=${JSON.stringify(r.prefetch)} iframes=${r.iframes} forms=${JSON.stringify(r.forms)} inline=${JSON.stringify(r.inlineScripts)} refmeta=${r.referrerMeta}`);
}
console.log(JSON.stringify(d.qe, null, 1));
const ext = new Set(d.report.flatMap((r) => r.ext));
console.log([...ext].sort().join('\n'));
