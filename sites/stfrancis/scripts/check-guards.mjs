// Proves the guards with hostile input, without touching the site's content:
// the link rules (src/lib/links.ts) and the CMS sign-in locks
// (src/lib/oauth.ts). It also makes sure the crawl of the old site does not
// republish a map key. Runs as part of "pnpm build".
//   node scripts/check-guards.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { rules } from '../src/lib/links.ts';

const cases = {
  giving: { ok: ['https://secure.etransfer.com/StFrancisCenter/donate.cfm'], no: ['http://secure.etransfer.com/StFrancisCenter/donate.cfm', 'https://secure.etransfer.com.evil.example/x', 'https://evil.example/secure.etransfer.com', 'https://secure.etransfer.com@evil.example/', 'https://secure.etransfer.com:8443/x', 'javascript:alert(1)', 'data:text/html,x', '/donate/', ''] },
  volunteer: { ok: ['https://www.volgistics.com/appform/2145380031'], no: ['https://volgistics.evil.example/appform', 'https://www.sfcdenver.org/'] },
  register: { ok: ['https://www.sfcdenver.org/sfc-events/sfc-tour-9am/', '/events/sfc-tour/', '/sfc-events/sfc-tour-2pm/#register'], no: ['//evil.example', '/\\evil.example', 'https://tickets.evil.example/x', 'http://www.sfcdenver.org/x', 'https://www.google.com/x', 'events', 'javascript:alert(1)'] },
  job: { ok: ['https://stfranciscenter.bamboohr.com/careers/133'], no: ['https://bamboohr.com.evil.example/careers/133', 'https://evil.bamboohr.com/careers/133'] },
  map: { ok: ['https://www.google.com/maps/search/?api=1&query=2323+Curtis+Street%2C+Denver%2C+CO+80205'], no: ['https://maps.evil.example/', 'https://www.sfcdenver.org/'] },
  social: { ok: ['https://www.facebook.com/StFrancisCenter/', 'https://twitter.com/StFrancisCenter'], no: ['https://facebook.com.evil.example/x', 'https://www.sfcdenver.org/'] },
  partner: { ok: ['https://cdola.colorado.gov/hctc'], no: ['http://cdola.colorado.gov/hctc', 'https://colorado.gov.evil.example/'] },
  site: { ok: ['https://www.sfcdenver.org'], no: ['https://www.sfcdenver.org.evil.example', 'http://www.sfcdenver.org'] },
};
let n = 0;
for (const [rule, { ok, no }] of Object.entries(cases)) {
  for (const h of ok) { assert.equal(rules[rule](h), true, `${rule} should allow ${h}`); n++; }
  for (const h of no) { assert.equal(rules[rule](h), false, `${rule} should refuse ${h}`); n++; }
}

// CMS sign-in: off unless the switch, the repository, and both GitHub values are
// set, never on a preview host, and only for the one narrow scope.
const { oauthConfig, scopeAllowed, isDemoHost, OAUTH_SCOPE } = await import('../src/lib/oauth.ts');
const keep = { ...process.env };
const set = (o) => { for (const k of ['CMS_SIGN_IN', 'CMS_REPO', 'GITHUB_CLIENT_ID', 'GITHUB_CLIENT_SECRET']) delete process.env[k]; Object.assign(process.env, o); };
const all = { CMS_SIGN_IN: '1', CMS_REPO: 'example/site', GITHUB_CLIENT_ID: 'id', GITHUB_CLIENT_SECRET: 'secret' };
set({}); assert.equal(oauthConfig('www.sfcdenver.org').configured, false, 'sign-in must be off with nothing set');
set({ ...all, CMS_SIGN_IN: '' }); assert.equal(oauthConfig('www.sfcdenver.org').configured, false, 'credentials alone must not switch sign-in on');
set({ ...all, CMS_REPO: '' }); assert.equal(oauthConfig('www.sfcdenver.org').configured, false, 'sign-in must be off without CMS_REPO');
set(all);
for (const h of ['stfrancis.elf.rolln.ai', 'elf-stfrancis.vercel.app', 'elf-stfrancis-abc123-rolln.vercel.app', 'STFRANCIS.ELF.ROLLN.AI']) {
  assert.equal(isDemoHost(h), true); assert.equal(oauthConfig(h).configured, false, `sign-in must stay off on ${h}`);
}
assert.equal(oauthConfig('www.sfcdenver.org').configured, true, 'sign-in turns on only with every setting, off the preview hosts');
assert.equal(OAUTH_SCOPE, 'public_repo');
for (const sc of ['repo', 'public_repo,repo', 'public_repo workflow', 'admin:org', 'user']) assert.equal(scopeAllowed(sc), false, `a token with scope "${sc}" must be refused`);
for (const sc of ['public_repo', '', undefined]) assert.equal(scopeAllowed(sc), true);
for (const k of Object.keys(all)) delete process.env[k];
Object.assign(process.env, keep);

// The crawl of the old site is kept for reference. It must not republish the
// browser key that was in the old pages' map embeds.
const keyed = fs.readdirSync('docs/crawl', { recursive: true }).filter((f) => fs.statSync(`docs/crawl/${f}`).isFile())
  .filter((f) => /AIza[0-9A-Za-z_-]{30,}/.test(fs.readFileSync(`docs/crawl/${f}`, 'utf8')));
assert.deepEqual(keyed, [], `docs/crawl still holds a map key. Replace its value with REDACTED in: ${keyed.join(', ')}`);
console.log(`check-guards: ${n} link cases passed, CMS sign-in stays off on every preview host, and the crawl holds no map key`);
