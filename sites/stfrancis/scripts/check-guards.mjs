// Proves the guards with hostile input, without touching the site's content:
// the link rules (src/lib/links.ts) and the CMS sign-in locks
// (src/lib/oauth.ts). It also makes sure the crawl of the old site does not
// republish a map key. Runs as part of "pnpm build".
//   node scripts/check-guards.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { rules } from '../src/lib/links.ts';

const cases = {
  giving: { ok: ['https://secure.etransfer.com/StFrancisCenter/donate.cfm'], no: ['https://secure.etransfer.com/AnotherOrg/donate.cfm', 'https://secure.etransfer.com/StFrancisCenter/donate.cfm?to=elsewhere', 'https://secure.etransfer.com/StFrancisCenter/donate.cfm#x', 'http://secure.etransfer.com/StFrancisCenter/donate.cfm', 'https://secure.etransfer.com.evil.example/x', 'https://evil.example/secure.etransfer.com', 'https://secure.etransfer.com@evil.example/', 'https://secure.etransfer.com:8443/x', 'javascript:alert(1)', 'data:text/html,x', '/donate/', ''] },
  volunteer: { ok: ['https://www.volgistics.com/appform/2145380031'], no: ['https://www.volgistics.com/appform/1111111111', 'https://www.volgistics.com/appform/2145380031/x', 'https://volgistics.evil.example/appform', 'https://www.sfcdenver.org/'] },
  register: { ok: ['https://www.sfcdenver.org/sfc-events/sfc-tour-9am/', '/events/sfc-tour/', '/sfc-events/sfc-tour-2pm/#register', 'https://secure.etransfer.com/StFrancisCenter/gala.cfm'], no: ['//evil.example', '/\\evil.example', 'https://tickets.evil.example/x', 'http://www.sfcdenver.org/x', 'https://www.google.com/x', 'events', 'javascript:alert(1)'] },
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
// set, never on a preview host, and only with one of the two narrow scopes.
const { oauthConfig, oauthScope, scopeAllowed, isDemoHost, SCOPES, pkceVerifier, pkceChallenge, VERIFIER, tokenReach, reachesOnly } = await import('../src/lib/oauth.ts');
const keep = { ...process.env };
const set = (o) => { for (const k of ['CMS_SIGN_IN', 'CMS_REPO', 'CMS_OAUTH_SCOPE', 'GITHUB_CLIENT_ID', 'GITHUB_CLIENT_SECRET']) delete process.env[k]; Object.assign(process.env, o); };
const all = { CMS_SIGN_IN: '1', CMS_REPO: 'example/site', GITHUB_CLIENT_ID: 'id', GITHUB_CLIENT_SECRET: 'secret' };
set({}); assert.equal(oauthConfig('www.sfcdenver.org').configured, false, 'sign-in must be off with nothing set');
set({ ...all, CMS_SIGN_IN: '' }); assert.equal(oauthConfig('www.sfcdenver.org').configured, false, 'credentials alone must not switch sign-in on');
set({ ...all, CMS_REPO: '' }); assert.equal(oauthConfig('www.sfcdenver.org').configured, false, 'sign-in must be off without CMS_REPO');
set(all);
for (const h of ['stfrancis.elf.rolln.ai', 'elf-stfrancis.vercel.app', 'elf-stfrancis-abc123-rolln.vercel.app', 'STFRANCIS.ELF.ROLLN.AI']) {
  assert.equal(isDemoHost(h), true); assert.equal(oauthConfig(h).configured, false, `sign-in must stay off on ${h}`);
}
assert.equal(oauthConfig('www.sfcdenver.org').configured, true, 'sign-in turns on only with every setting, off the preview hosts');
// The scope: nothing (a GitHub App, the default) or public_repo. Never "repo".
assert.deepEqual([...SCOPES], ['', 'public_repo']);
assert.equal(oauthScope(), '', 'with no setting the scope is empty: a GitHub App');
assert.equal(oauthConfig('www.sfcdenver.org').scope, '');
set({ ...all, CMS_OAUTH_SCOPE: 'public_repo' }); assert.equal(oauthConfig('www.sfcdenver.org').scope, 'public_repo'); assert.equal(oauthConfig('www.sfcdenver.org').configured, true);
for (const wide of ['repo', 'public_repo repo', 'admin:org', 'user', 'workflow']) {
  set({ ...all, CMS_OAUTH_SCOPE: wide }); assert.equal(oauthConfig('www.sfcdenver.org').configured, false, `sign-in must stay off when CMS_OAUTH_SCOPE is "${wide}"`);
}
set({ ...all, CMS_REPO: 'not a repository' }); assert.equal(oauthConfig('www.sfcdenver.org').configured, false, 'CMS_REPO must be owner/name');
for (const sc of ['repo', 'public_repo,repo', 'public_repo workflow', 'admin:org', 'user']) for (const asked of SCOPES) assert.equal(scopeAllowed(sc, asked), false, `a token with scope "${sc}" must be refused`);
assert.equal(scopeAllowed('public_repo', ''), false, 'a GitHub App sign-in must not accept a token that carries a classic scope');
for (const sc of ['', undefined]) assert.equal(scopeAllowed(sc, ''), true);
assert.equal(scopeAllowed('public_repo', 'public_repo'), true);
// PKCE: the RFC 7636 example, and a fresh verifier each time.
assert.equal(await pkceChallenge('dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk'), 'E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM');
const v1 = pkceVerifier(), v2 = pkceVerifier();
assert.ok(VERIFIER.test(v1) && VERIFIER.test(v2) && v1 !== v2, 'PKCE verifiers must be 43 or more URL-safe characters, and never repeat');
// A GitHub App token must reach the content repository and nothing else.
const github = (installs) => async (url) => {
  const m = String(url).match(/installations\/(\d+)\/repositories/);
  const body = m ? { total_count: installs[m[1]].length, repositories: installs[m[1]].map((full_name) => ({ full_name })) } : { total_count: Object.keys(installs).length, installations: Object.keys(installs).map((id) => ({ id: Number(id) })) };
  return new Response(JSON.stringify(body), { status: 200 });
};
assert.equal(reachesOnly(await tokenReach('t', github({ 1: ['Example/Site'] })), 'example/site'), true);
assert.equal(reachesOnly(await tokenReach('t', github({ 1: ['example/site', 'example/payroll'] })), 'example/site'), false, 'an App installed on a second repository must be refused');
assert.equal(reachesOnly(await tokenReach('t', github({ 1: ['example/site'], 2: ['other/thing'] })), 'example/site'), false, 'an App installed on a second account must be refused');
assert.equal(reachesOnly(await tokenReach('t', github({})), 'example/site'), false, 'an App installed nowhere must be refused');
assert.equal(reachesOnly(await tokenReach('t', github({ 1: ['example/other'] })), 'example/site'), false);
await assert.rejects(tokenReach('t', async () => new Response('{}', { status: 403 })), 'a token GitHub will not describe must be refused');
for (const k of [...Object.keys(all), 'CMS_OAUTH_SCOPE']) delete process.env[k];
Object.assign(process.env, keep);

// The crawl of the old site is kept for reference. It must not republish the
// browser key that was in the old pages' map embeds.
const keyed = fs.readdirSync('docs/crawl', { recursive: true }).filter((f) => fs.statSync(`docs/crawl/${f}`).isFile())
  .filter((f) => /AIza[0-9A-Za-z_-]{30,}/.test(fs.readFileSync(`docs/crawl/${f}`, 'utf8')));
assert.deepEqual(keyed, [], `docs/crawl still holds a map key. Replace its value with REDACTED in: ${keyed.join(', ')}`);
console.log(`check-guards: ${n} link cases passed, the Donate and volunteer links are pinned, CMS sign-in stays off on every preview host and takes only a narrow scope with PKCE, and the crawl holds no map key`);
