// The Decap CMS bundle is vendored in public/admin/decap/ (see the README
// there). "pnpm audit" cannot see it, and only the entry file carries a
// Subresource Integrity hash. This check holds every vendored file to the
// SHA-256 recorded when the set was compared, byte for byte, with the npm
// release, so a changed or added chunk stops the build.
//   node scripts/check-vendor.mjs            verify (runs in "pnpm build")
//   node scripts/check-vendor.mjs --write    record a new set, after an upgrade
//                                            checked against "npm pack decap-cms@<version>"
import fs from 'node:fs';
import { createHash } from 'node:crypto';
const dir = 'public/admin/decap', list = 'scripts/decap-vendor.json';
const now = Object.fromEntries(fs.readdirSync(dir).filter((f) => f !== 'README.md').sort().map((f) => [f, createHash('sha256').update(fs.readFileSync(`${dir}/${f}`)).digest('hex')]));
const version = fs.readFileSync('src/pages/admin/index.astro', 'utf8').match(/DECAP_VERSION = '([^']+)'/)?.[1];
if (process.argv.includes('--write')) {
  fs.writeFileSync(list, JSON.stringify({ package: 'decap-cms', version, files: now }, null, 2) + '\n');
  console.log(`check-vendor: recorded ${Object.keys(now).length} files of decap-cms ${version}`);
  process.exit(0);
}
const want = JSON.parse(fs.readFileSync(list, 'utf8'));
const problems = [];
if (want.version !== version) problems.push(`the admin page loads decap-cms ${version}, and the recorded set is ${want.version}`);
for (const f of Object.keys(want.files)) if (!(f in now)) problems.push(`missing: ${f}`);
for (const [f, hash] of Object.entries(now)) {
  if (!(f in want.files)) problems.push(`not in the recorded set: ${f}`);
  else if (want.files[f] !== hash) problems.push(`changed: ${f}`);
}
for (const p of problems) console.error('check-vendor: ' + p);
if (problems.length) process.exit(1);
console.log(`check-vendor: ${Object.keys(now).length} vendored files match decap-cms ${version}`);
