// Proves the guards with hostile input, without touching the site's content:
// the link rules (src/lib/links.ts), the text formatter (src/lib/text.ts), and
// the CMS sign-in locks (src/lib/oauth.ts). Runs as part of "pnpm build".
//   node scripts/check-guards.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { target, wrongTarget } from './lib/release-target.mjs';
import linkHosts from '../src/lib/link-hosts.json' with { type: 'json' };
import { rules, pinned, localPath, resolve, strayLinks } from '../src/lib/links.ts';
import { reader, line, facts, slug } from '../src/lib/text.ts';

const { form: forms, tickets } = linkHosts.named;
const D = pinned.donate, P = pinned.portal;
const unlisted = 'https://docs.google.com/forms/d/e/1FAIpQLSomeone-Elses-Form/viewform';
const pdf = 'https://www.rmrp.org/wp-content/uploads/2026/12/shrunk-digital-2026-Fall-Newsletter.pdf';
const cases = {
  donate: { ok: [D], no: [P, 'https://www.rmrp.org/donate', `${D}?x=1`, ` ${D}`, D.replace('https', 'http'), 'https://rmrp.org/donate/', 'https://www.rmrp.org.evil.example/donate/', 'https://www.paypal.com/donate', 'javascript:alert(1)', ''] },
  portal: { ok: [P], no: [D, `${P}login?token=abc`, 'https://rmrp.givevirtuous.org.evil.example/', 'https://someone-else.givevirtuous.org/'] },
  document: { ok: [pdf, '/documents/2026-winter-newsletter.pdf'], no: [`${pdf}?x=1`, pdf.replace('https', 'http'), pdf.replace('www.rmrp.org', 'www.rmrp.org.evil.example'), pdf.replace('www.', 'user@www.'), pdf.replace('.org/', '.org:8443/'), pdf.replace('.pdf', '.exe'), 'https://www.rmrp.org/wp-admin/x.pdf', '/documents/../admin/x.pdf', '/documents/x.html', unlisted] },
  social: { ok: ['https://www.facebook.com/raptorprogram'], no: ['https://facebook.com.evil.example/x', 'https://www.rmrp.org/'] },
  store: { ok: ['https://rocky-mountain-raptor-program.square.site/'], no: ['https://someone-else.square.site/', 'https://square.site/'] },
  page: {
    ok: ['/donate/', '/soar-program/#sponsor', 'mailto:give@rmrp.org', 'tel:+19702220322', D, P, pdf, ...Object.keys(forms).map((k) => `form:${k}`), ...Object.keys(tickets).map((k) => `tickets:${k}`), 'https://ahnow.org/'],
    no: ['//evil.example', '/\\evil.example', 'javascript:alert(1)', 'JaVaScRiPt:alert(1)', 'data:text/html,x', 'http://www.rmrp.org/', 'https://evil.example/', 'mailto:someone@evil.example', 'mailto:give@rmrp.org?bcc=x@evil.example', 'tel:5551234', 'donate', '#top', 'https://www.paypal.com/donate',
      // forms and ticket pages: by name only, and only the names on the list
      unlisted, 'https://forms.gle/x', 'https://my.onecause.com/event/organizations/another', forms['support-volunteer'].address, tickets.gala.address,
      'form:not-listed', 'form:constructor', 'form:__proto__', 'tickets:support-volunteer', 'form:gala'],
  },
};
let n = 0;
for (const [rule, { ok, no }] of Object.entries(cases)) {
  for (const h of ok) { assert.equal(rules[rule](h), true, `${rule} should allow ${h}`); n++; }
  for (const h of no) { assert.equal(rules[rule](h), false, `${rule} should refuse ${h}`); n++; }
}
// One list of outside destinations. Every form and ticket page has its own
// address, says which pages it belongs on, and is not the Donate link.
const listed = [...Object.entries(forms), ...Object.entries(tickets)];
assert.equal(new Set([...listed.map(([, e]) => e.address), D, P]).size, listed.length + 2, 'two forms or ticket pages share an address');
for (const [name, e] of listed) assert.ok(/^https:\/\//.test(e.address) && e.on.length && e.on.every((p) => p === '/' || /^\/.+\/$/.test(p)), `${name} needs an address and the pages it belongs on, each with both slashes`);
// The address is written once. A change to it follows into every copy.
const before = forms['support-volunteer'].address;
forms['support-volunteer'].address = 'https://docs.google.com/forms/d/e/new/viewform';
assert.equal(resolve('form:support-volunteer'), 'https://docs.google.com/forms/d/e/new/viewform');
assert.equal(line('[a](form:support-volunteer)', 'test'), '<a href="https://docs.google.com/forms/d/e/new/viewform">a</a>');
forms['support-volunteer'].address = before;
const content = fs.readdirSync('src/content', { recursive: true }).filter((f) => /\.(json|md)$/.test(f)).map((f) => [f, fs.readFileSync(`src/content/${f}`, 'utf8')]);
for (const [f, text] of content) for (const [name, e] of listed) assert.ok(!text.includes(`(${e.address}`) && !text.includes(`"${e.address}"`), `${f} repeats ${e.address}. Use its name, ${name}, from src/lib/link-hosts.json.`);
// The finished pages: each address on the pages it is listed for, and no other.
for (const [path, href, want] of [
  ['/volunteer/support-volunteer-opportunities/', forms['support-volunteer'].address, true],
  ['/volunteer/', forms['support-volunteer'].address, false],
  ['/eggstravaganza/', forms['support-volunteer'].address, false], // one form for another
  ['/events/', tickets.gala.address, true], ['/gala-sponsorship/', tickets.gala.address, false],
  ['/donate/', tickets.gala.address, false],
  ['/donate/', D, true], ['/', D, true], ['/donor-portal/', P, true],
  ['/', unlisted, false], ['/', 'https://evil.example/', false], ['/', `${D}&amp;x=1`, false],
]) {
  assert.equal(strayLinks(`<p><a href="${href}">x</a></p>`, path).length === 0, want, `${href} on ${path} should be ${want ? 'allowed' : 'refused'}`); n++;
}
assert.equal(localPath('/about/'), true); assert.equal(localPath('//evil.example'), false);

// The text formatter: raw HTML stops the build, a link must pass the page
// rule, the rest is escaped, and a phone number becomes a tel: link.
const md = (t) => reader('test').md.parse(t);
assert.throws(() => md('<script>alert(1)</script>'), /raw HTML/);
assert.throws(() => line('a <img src=x onerror=alert(1)> b', 'test'), /raw HTML/);
assert.equal(line('a < b & "c"', 'test'), 'a &lt; b &amp; &quot;c&quot;');
assert.throws(() => line('[x](https://evil.example/)', 'test'), /must be/);
assert.throws(() => line('[x](javascript:alert(1))', 'test'), /must be/);
assert.throws(() => md('https://evil.example/'), /must be/);
assert.throws(() => md('Look: ![x](https://evil.example/x.png)'), /paragraph of its own/);
assert.equal(line('Call 970-222-0322.', 'test'), 'Call <a class="tel" href="tel:+19702220322">970-222-0322</a>.');
assert.equal(line('[Donate](/donate/ "button")', 'test').startsWith('<a class="button" href="/donate/">Donate<svg'), true);
assert.equal(slug('Sponsor "Jasper" <b>'), 'sponsor-jasper');
assert.equal(facts('{{hotline}}', 'test'), JSON.parse(fs.readFileSync('src/content/settings/site.json', 'utf8')).hotline);
for (const k of ['{{nope}}', '{{constructor}}', '{{__proto__}}']) assert.throws(() => facts(k, 'test'), /is not a fact/);

// CMS sign-in: off unless the switch, the repository, and both GitHub values are
// set, never on a preview host, and only with one of the two narrow scopes.
const { oauthConfig, oauthScope, scopeAllowed, isDemoHost, SCOPES, pkceVerifier, pkceChallenge, VERIFIER, tokenReach, reachesOnly } = await import('../src/lib/oauth.ts');
const keep = { ...process.env };
const set = (o) => { for (const k of ['CMS_SIGN_IN', 'CMS_REPO', 'CMS_OAUTH_SCOPE', 'GITHUB_CLIENT_ID', 'GITHUB_CLIENT_SECRET']) delete process.env[k]; Object.assign(process.env, o); };
const all = { CMS_SIGN_IN: '1', CMS_REPO: 'example/site', GITHUB_CLIENT_ID: 'id', GITHUB_CLIENT_SECRET: 'secret' };
set({}); assert.equal(oauthConfig('www.rmrp.org').configured, false, 'sign-in must be off with nothing set');
set({ ...all, CMS_SIGN_IN: '' }); assert.equal(oauthConfig('www.rmrp.org').configured, false, 'credentials alone must not switch sign-in on');
set({ ...all, CMS_REPO: '' }); assert.equal(oauthConfig('www.rmrp.org').configured, false, 'sign-in must be off without CMS_REPO');
set(all);
for (const h of ['rmrp.elf.rolln.ai', 'elf-rmrp.vercel.app', 'elf-rmrp-abc123-rolln.vercel.app', 'RMRP.ELF.ROLLN.AI']) {
  assert.equal(isDemoHost(h), true); assert.equal(oauthConfig(h).configured, false, `sign-in must stay off on ${h}`);
}
assert.equal(oauthConfig('www.rmrp.org').configured, true, 'sign-in turns on only with every setting, off the preview hosts');
// The scope: nothing (a GitHub App, the default) or public_repo. Never "repo".
assert.deepEqual([...SCOPES], ['', 'public_repo']);
assert.equal(oauthScope(), '', 'with no setting the scope is empty: a GitHub App');
assert.equal(oauthConfig('www.rmrp.org').scope, '');
set({ ...all, CMS_OAUTH_SCOPE: 'public_repo' }); assert.equal(oauthConfig('www.rmrp.org').scope, 'public_repo'); assert.equal(oauthConfig('www.rmrp.org').configured, true);
for (const wide of ['repo', 'public_repo repo', 'admin:org', 'user', 'workflow']) {
  set({ ...all, CMS_OAUTH_SCOPE: wide }); assert.equal(oauthConfig('www.rmrp.org').configured, false, `sign-in must stay off when CMS_OAUTH_SCOPE is "${wide}"`);
}
set({ ...all, CMS_REPO: 'not a repository' }); assert.equal(oauthConfig('www.rmrp.org').configured, false, 'CMS_REPO must be owner/name');
for (const sc of ['repo', 'public_repo,repo', 'public_repo workflow', 'admin:org', 'user']) for (const asked of SCOPES) assert.equal(scopeAllowed(sc, asked), false, `a token with scope "${sc}" must be refused`);
assert.equal(scopeAllowed('public_repo', ''), false, 'a GitHub App sign-in must not accept a token that carries a classic scope');
for (const sc of ['', undefined]) assert.equal(scopeAllowed(sc, ''), true);
assert.equal(scopeAllowed('public_repo', 'public_repo'), true);
for (const sc of ['', '  ', undefined, ',', 'public_repo public_repo']) assert.equal(scopeAllowed(sc, 'public_repo'), false, `a classic sign-in must refuse a missing, blank, or repeated grant (${JSON.stringify(sc)})`);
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

// A release goes to one Vercel project. The release script runs here in a
// folder linked to another one, and must stop before it pulls or deploys.
assert.equal(wrongTarget(target), null);
assert.match(wrongTarget({ ...target, projectId: 'prj_another' }), /the project is prj_another/);
assert.match(wrongTarget({ ...target, orgId: 'team_another' }), /the team is team_another/);
assert.ok(wrongTarget({}) && wrongTarget(), 'a folder with no IDs must be refused');
const elsewhere = fs.mkdtempSync(path.join(os.tmpdir(), 'release-'));
fs.mkdirSync(`${elsewhere}/.vercel`);
fs.writeFileSync(`${elsewhere}/astro.config.mjs`, '');
for (const wrong of [{ projectId: 'prj_another' }, { orgId: 'team_another' }]) {
  fs.writeFileSync(`${elsewhere}/.vercel/project.json`, JSON.stringify({ ...target, ...wrong }));
  // An empty PATH: if the script got as far as git or vercel, it would fail in another way.
  const r = spawnSync(process.execPath, [path.resolve('scripts/release.mjs')], { cwd: elsewhere, encoding: 'utf8', env: { PATH: '' } });
  assert.equal(r.status, 1); assert.match(r.stderr, /linked to the wrong place/);
}
fs.rmSync(elsewhere, { recursive: true });

// The crawl of the old site is kept for reference. It must not republish the
// browser key that was in the old pages' map embeds.
const keyed = fs.readdirSync('docs/crawl', { recursive: true }).filter((f) => fs.statSync(`docs/crawl/${f}`).isFile())
  .filter((f) => /AIza[0-9A-Za-z_-]{30,}/.test(fs.readFileSync(`docs/crawl/${f}`, 'utf8')));
assert.deepEqual(keyed, [], `docs/crawl still holds a map key. Replace its value with REDACTED in: ${keyed.join(', ')}`);
console.log(`check-guards: ${n} link cases passed; the Donate link and the donor portal are pinned and cannot be swapped; forms and ticket pages are held to their listed names, addresses, and pages; raw HTML in a page stops the build; a release to another Vercel project is refused; CMS sign-in is off on the preview hosts and unless every setting is present`);
