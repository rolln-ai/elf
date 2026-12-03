// Prints one line per page from probe-results.json.
//   node docs/security-review-evidence/probe/summarize.mjs docs/security-review-evidence/probe-results.json
import { readFileSync } from 'node:fs';
const { report } = JSON.parse(readFileSync(process.argv[2], 'utf8'));
for (const r of report) {
  const badRel = r.ext.filter((e) => !/noreferrer/.test(e.rel || '')).length;
  console.log(`${r.page} ${r.status} reqs=${r.nRequests} 3p=[${r.thirdPartyHosts.join(' ')}] cookies=[${r.cookies.join(' ')}] ls=${r.ls.length} ss=${r.ss.length} sw=${r.sw} manifest=${r.manifest} prefetch=${r.prefetch.length} iframes=[${r.iframes.join(' ')}] forms=[${r.forms.join(' | ')}] ext=${r.ext.length} extNoNoreferrer=${badRel} inline=${r.inlineScripts.length} referrerMeta=${r.referrerMeta} robots=${r.robotsMeta} consoleErr=${r.consoleErr.length}`);
}
