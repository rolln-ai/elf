// Run after `vercel build`, before `vercel deploy --prebuilt`.
// `vercel build` puts the vercel.json redirects ahead of the vercel.json
// headers, so a 301 would go out without X-Robots-Tag or the security headers.
// This moves every header-only route (continue: true, no status) to the top,
// so all responses, redirects included, carry them.
import fs from 'node:fs';
const file = '.vercel/output/config.json';
const cfg = JSON.parse(fs.readFileSync(file, 'utf8'));
const isHeader = (r) => r.continue === true && r.headers && !r.status && !r.dest && !r.handle;
const head = cfg.routes.filter(isHeader);
const rest = cfg.routes.filter((r) => !isHeader(r));
cfg.routes = [...head, ...rest];
fs.writeFileSync(file, JSON.stringify(cfg, null, '\t'));
console.log(`finalize-output: ${head.length} header routes moved ahead of ${rest.filter((r) => r.status === 301).length} redirects`);
