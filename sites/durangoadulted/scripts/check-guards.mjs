// Proves the guards with hostile input, without touching the site's content:
// the link rules (src/lib/links.ts) and the CMS sign-in locks
// (src/lib/oauth.ts). It also makes sure the crawl of the old site does not
// republish a map key. Runs as part of "pnpm build".
//   node scripts/check-guards.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { rules, storyPath, pinned } from '../src/lib/links.ts';
import { sanitizePost, postHrefOk } from '../src/lib/sanitize.mjs';

const D = 'https://www.paypal.com/donate/?hosted_button_id=8DGWJ5NL47JX2';
const G = 'https://www.coloradogives.org/organization/DurangoAdultEducationCenter';
const T = pinned.timeSheet;
const cases = {
  giving: { ok: [D], no: [G, 'https://www.paypal.com/donate/?hosted_button_id=AAAAAAAAAAAAA', `${D}&to=elsewhere`, `${D}#x`, D.replace('https:', 'http:'), 'https://www.paypal.com.evil.example/donate/?hosted_button_id=8DGWJ5NL47JX2', 'https://evil.example/www.paypal.com', 'https://www.paypal.com@evil.example/', 'https://www.paypal.com:8443/donate/?hosted_button_id=8DGWJ5NL47JX2', 'https://quickclick.com/r/ma6fy', 'javascript:alert(1)', 'data:text/html,x', '/donate-now/', ''] },
  coloradoGives: { ok: [G], no: [D, 'https://www.coloradogives.org/organization/AnotherOrg', `${G}/`, `${G}?x=1`, 'https://coloradogives.org.evil.example/x'] },
  // An event or class may not link to a cart or payment form that nobody reviewed.
  register: { ok: ['https://durangoadulted.org/spellebration-2027-entry-form/', '/spellebration-2027-entry-form/', '/events/#top', 'https://home.pearsonvue.com/Test-takers.aspx'], no: ['https://forms.office.com/r/abc', 'https://forms.office.com/', 'https://forms.gle/abc', T, '//evil.example', '/\\evil.example', 'https://tickets.evil.example/x', 'http://durangoadulted.org/x', 'https://www.google.com/x', 'events', 'javascript:alert(1)', D, G, 'https://quickclick.com/r/czrg0', 'https://www.paypal.com/donate/?hosted_button_id=AAAAAAAAAAAAA', 'https://form.jotform.com/221426442225144'] },
  map: { ok: ['https://www.google.com/maps/search/?api=1&query=701+Camino+del+Rio+Suite+301+Durango+CO+81301'], no: ['https://maps.evil.example/', 'https://durangoadulted.org/'] },
  social: { ok: ['https://www.facebook.com/adultedcenter', 'https://www.instagram.com/adultedcentersw/'], no: ['https://facebook.com.evil.example/x', 'https://durangoadulted.org/'] },
  partner: { ok: ['https://home.pearsonvue.com/Test-takers.aspx', 'https://www.ps-s.org/'], no: ['http://www.ps-s.org/', 'https://ps-s.org.evil.example/'] },
  // The time sheet is one form, not a host: another form there, or the host's front page, is refused.
  timeSheet: { ok: [T], no: ['https://forms.office.com/', 'https://forms.office.com/Pages/ResponsePage.aspx?id=abc', 'https://forms.office.com/r/abc', `${T}&x=1`, `${T}#x`, T.replace('https:', 'http:'), T.replace('forms.office.com', 'forms.office.com.evil.example'), 'https://forms.gle/abc', 'https://form.jotform.com/221426442225144', 'https://quickclick.com/r/ma6fy', '/volunteer/', ''] },
  site: { ok: ['https://durangoadulted.org'], no: ['https://durangoadulted.org.evil.example', 'http://durangoadulted.org'] },
};
let n = 0;
for (const [rule, { ok, no }] of Object.entries(cases)) {
  for (const h of ok) { assert.equal(rules[rule](h), true, `${rule} should allow ${h}`); n++; }
  for (const h of no) { assert.equal(rules[rule](h), false, `${rule} should refuse ${h}`); n++; }
}
// The reviewed lists are separate: no listed event form is the time sheet, a cart, or a pinned address.
{
  const hosts = JSON.parse(fs.readFileSync('src/lib/link-hosts.json', 'utf8'));
  assert.ok(T && /^https:\/\/forms\.office\.com\/Pages\/ResponsePage\.aspx\?id=[A-Za-z0-9_.-]{20,}$/.test(T), 'the time sheet must be pinned to one full form address');
  for (const h of hosts.eventForms.allowed) {
    n++;
    assert.notEqual(h, T, 'the time sheet must not be listed as an event form');
    assert.ok(!Object.values(hosts.pinned).includes(h) && !hosts.paymentPages.allowed.includes(h), `${h} is listed as both a form and a payment page`);
    assert.equal(rules.register(h), true, `the listed event form ${h} must be on one of the form hosts`);
    assert.equal(rules.timeSheet(h), false, 'an event form must not pass as the time sheet');
  }
}

// The home page's featured story: a published story by its file name, and nothing else.
{
  const stories = fs.readdirSync('src/content/posts').filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3));
  const picked = JSON.parse(fs.readFileSync('src/content/settings/home.json', 'utf8')).story;
  assert.equal(storyPath(picked, stories), `/${picked}/`, 'the story picked today must be a published story'); n++;
  assert.equal(storyPath('adults-seek-a-complete-education', ['adults-seek-a-complete-education']), '/adults-seek-a-complete-education/'); n++;
  for (const bad of ['https://evil.example/story/', 'https://durangoadulted.org/adults-seek-a-complete-education/', '//evil.example', '/adults-seek-a-complete-education/', 'a-story-that-was-never-written', 'donate-now', '../admin', 'adults-seek-a-complete-education/../donate-now', 'Adults-Seek-A-Complete-Education', 'javascript:alert(1)', '', null, undefined, 7]) {
    n++;
    assert.throws(() => storyPath(bad, stories), /must name one published story/, `the featured story must refuse ${JSON.stringify(bad)}`);
  }
}

// CMS sign-in: off unless the switch, the repository, and both GitHub values are
// set, never on a preview host, and only with one of the two narrow scopes.
const { oauthConfig, oauthScope, scopeAllowed, isDemoHost, SCOPES, pkceVerifier, pkceChallenge, VERIFIER, tokenReach, reachesOnly } = await import('../src/lib/oauth.ts');
const keep = { ...process.env };
const set = (o) => { for (const k of ['CMS_SIGN_IN', 'CMS_REPO', 'CMS_OAUTH_SCOPE', 'GITHUB_CLIENT_ID', 'GITHUB_CLIENT_SECRET']) delete process.env[k]; Object.assign(process.env, o); };
const all = { CMS_SIGN_IN: '1', CMS_REPO: 'example/site', GITHUB_CLIENT_ID: 'id', GITHUB_CLIENT_SECRET: 'secret' };
set({}); assert.equal(oauthConfig('durangoadulted.org').configured, false, 'sign-in must be off with nothing set');
set({ ...all, CMS_SIGN_IN: '' }); assert.equal(oauthConfig('durangoadulted.org').configured, false, 'credentials alone must not switch sign-in on');
set({ ...all, CMS_REPO: '' }); assert.equal(oauthConfig('durangoadulted.org').configured, false, 'sign-in must be off without CMS_REPO');
set(all);
for (const h of ['durangoadulted.elf.rolln.ai', 'elf-durangoadulted.vercel.app', 'elf-durangoadulted-abc123-rolln.vercel.app', 'DURANGOADULTED.ELF.ROLLN.AI']) {
  assert.equal(isDemoHost(h), true); assert.equal(oauthConfig(h).configured, false, `sign-in must stay off on ${h}`);
}
assert.equal(oauthConfig('durangoadulted.org').configured, true, 'sign-in turns on only with every setting, off the preview hosts');
// The scope: nothing (a GitHub App, the default) or public_repo. Never "repo".
assert.deepEqual([...SCOPES], ['', 'public_repo']);
assert.equal(oauthScope(), '', 'with no setting the scope is empty: a GitHub App');
assert.equal(oauthConfig('durangoadulted.org').scope, '');
set({ ...all, CMS_OAUTH_SCOPE: 'public_repo' }); assert.equal(oauthConfig('durangoadulted.org').scope, 'public_repo'); assert.equal(oauthConfig('durangoadulted.org').configured, true);
for (const wide of ['repo', 'public_repo repo', 'admin:org', 'user', 'workflow']) {
  set({ ...all, CMS_OAUTH_SCOPE: wide }); assert.equal(oauthConfig('durangoadulted.org').configured, false, `sign-in must stay off when CMS_OAUTH_SCOPE is "${wide}"`);
}
set({ ...all, CMS_REPO: 'not a repository' }); assert.equal(oauthConfig('durangoadulted.org').configured, false, 'CMS_REPO must be owner/name');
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

// Story bodies: raw HTML in an editor's Markdown can't run, embed, collect,
// or link anywhere the CMS's own link fields couldn't.
{
  const clean = sanitizePost('<p onclick="x()">Hi <script>alert(1)</script><b style="color:red">there</b></p><form action="https://evil.example"><input name="card"><button>Pay</button></form><iframe src="https://evil.example"></iframe><img src=x onerror=alert(1)><svg><a href="https://evil.example">x</a></svg><style>p{}</style><!-- note --><p><a href="https://www.pbs.org/newshour/">PBS</a> and <a href="/donate-now/">give</a></p><h2 id="a" class="x">Head</h2><details open><summary>More</summary>kept</details>', 'test');
  assert.doesNotMatch(clean, /script|onclick|onerror|style|form|input|button|iframe|img|svg|evil|<!--|details|summary|class="x"/i, `the sanitizer let something through: ${clean}`);
  assert.match(clean, /<p>Hi <b>there<\/b><\/p>/);
  assert.match(clean, /<a href="https:\/\/www\.pbs\.org\/newshour\/">PBS<\/a>/, 'a cited host is kept');
  assert.match(clean, /<h2 id="a">Head<\/h2>/);
  assert.match(clean, /More/);
  for (const href of ['javascript:alert(1)', 'JaVaScRiPt:alert(1)', 'java&#x09;script:alert(1)', 'data:text/html,x', 'http://evil.example/', 'https://evil.example/', 'https://www.paypal.com/donate/?hosted_button_id=AAAAAAAAAAAAA', 'https://quickclick.com/r/ma6fy', 'https://durangoadulted.org.evil.example/', 'http://durangoadulted.org.evil.example/', '//evil.example/', '/\\evil.example', 'mailto:someone@evil.example', 'https://user@durangoadulted.org/']) {
    n++;
    assert.throws(() => sanitizePost(`<p><a href="${href}">x</a></p>`, 'test'), undefined, `a story link to ${href} must stop the build`);
  }
  for (const href of ['/donate-now/', '#top', 'https://durangoadulted.org/x/', 'mailto:info@durangoadulted.org', 'tel:+19703854354', D, G]) { n++; assert.equal(postHrefOk(href), true, `${href} should be allowed in a story`); }
  assert.equal(sanitizePost('<p><a href="/donate-now/">Give</a></p>'), '<p class="line"><a href="/donate-now/">Give</a></p>');
  // Markdown turns a bare www.durangoadulted.org into an http link; the center's own host is upgraded, nothing else is.
  assert.match(sanitizePost('<p><a href="http://www.durangoadulted.org">www.durangoadulted.org</a></p>'), /href="https:\/\/www\.durangoadulted\.org"/);
}

// The crawl of the old site is kept for reference. It must not republish the
// browser key that was in the old pages' map embeds.
const keyed = fs.readdirSync('docs/crawl', { recursive: true }).filter((f) => fs.statSync(`docs/crawl/${f}`).isFile())
  .filter((f) => /AIza[0-9A-Za-z_-]{30,}/.test(fs.readFileSync(`docs/crawl/${f}`, 'utf8')));
assert.deepEqual(keyed, [], `docs/crawl still holds a map key. Replace its value with REDACTED in: ${keyed.join(', ')}`);
console.log(`check-guards: ${n} link cases passed, the two links that take money and the volunteers' time sheet are pinned and can't be swapped, an event links only to a form or cart listed by its exact address, the home page's featured story must be a published story, story bodies are rebuilt from an allowlist and their links held to the approved hosts, CMS sign-in stays off on every preview host and takes only a narrow scope with PKCE, and the crawl holds no map key`);
