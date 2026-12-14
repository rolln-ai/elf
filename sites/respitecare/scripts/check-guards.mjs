// Proves the guards with hostile input, without touching the site's content:
// the link rules (src/lib/links.ts) and the CMS sign-in locks
// (src/lib/oauth.ts). It also makes sure the crawl of the old site does not
// republish a map key. Runs as part of "pnpm build".
//   node scripts/check-guards.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { rules, venmoHandle } from '../src/lib/links.ts';
import hosts from '../src/lib/link-hosts.json' with { type: 'json' };
const P = hosts.pinned;
const D = P.donate, Q = P.seeds, G = P.coloradoGives, V = P.venmo, J = P.jobs, B = P.volunteerPortal, C = P.childPilot, M = P.myProCare, F = P.newFamiliesForm, W = P.volunteerForm;
const hostile = (u) => [`${u}?to=elsewhere`, `${u}#x`, u.replace('https:', 'http:'), u.replace('://', '://evil.example/'), u.replace(/^https:\/\/([^/]+)/, 'https://$1.evil.example'), u.replace(/^https:\/\/([^/]+)/, 'https://$1@evil.example'), u.replace(/^https:\/\/([^/]+)/, 'https://$1:8443')];
const T = P.tours, DC = P.dayCampSignUp, FT = P.fieldTripSignUp, GS = P.gardenSignUp, TF = P.testimonialForm, FTF = P.familyTestimonialForm, FB = P.feedbackForm, H = P.hugmanForm;
const pins = Object.entries(P).filter(([k]) => k !== '_about').map(([, v]) => v);
assert.equal(pins.length, 18, 'eighteen pinned addresses');
assert.equal(new Set(pins).size, pins.length, 'no two pins may share an address');
// A same-provider swap, a changed identifier, and an added or changed query string, for each sign-up and form pin.
const idSwap = (u) => { const url = new URL(u); const seg = url.pathname.split('/').reduce((a, b) => (b.length > a.length ? b : a), ''); url.pathname = url.pathname.replace(seg, seg.slice(0, -1) + (seg.endsWith('x') ? 'y' : 'x')); const out = url.href; assert.notEqual(out, u); return out; };
const query = (u) => (u.includes('?') ? [u.replace(/\?.*$/, ''), u.replace(/\?.*$/, '?usp=pp_url&entry.1=x'), `${u}&entry.1=x`] : [`${u}?usp=pp_url`, `${u}?a=1`]);
const tight = (u, ...extra) => ({ ok: [u], no: [...hostile(u), idSwap(u), ...query(u), ...extra, ...pins.filter((x) => x !== u)] });
const cases = {
  donate: { ok: [D], no: [...hostile(D), 'https://respitecareinc.org/donate', 'javascript:alert(1)', 'data:text/html,x', '/donatenow', '', ...pins.filter((x) => x !== D)] },
  seeds: { ok: [Q], no: [...hostile(Q), 'https://secure.qgiv.com/for/anotherorg/', ...pins.filter((x) => x !== Q)] },
  coloradoGives: { ok: [G], no: [...hostile(G), 'https://www.coloradogives.org/organization/anotherorg', ...pins.filter((x) => x !== G)] },
  venmo: { ok: [V], no: [...hostile(V), 'https://venmo.com/u/SomeoneElse', ...pins.filter((x) => x !== V)] },
  jobs: { ok: [J], no: [...hostile(J), 'https://jobs.gusto.com/postings/another-job', ...pins.filter((x) => x !== J)] },
  volunteerPortal: { ok: [B], no: [...hostile(B), ...pins.filter((x) => x !== B)] },
  childPilot: { ok: [C], no: [...hostile(C), 'https://evil.childpilot.com/parents', ...pins.filter((x) => x !== C)] },
  myProCare: { ok: [M], no: [...hostile(M), 'http://www.myprocare.com/', ...pins.filter((x) => x !== M)] },
  newFamiliesForm: { ok: [F], no: [...hostile(F), 'https://docs.google.com/forms/d/e/somebody-else/viewform', ...pins.filter((x) => x !== F)] },
  volunteerForm: { ok: [W], no: [...hostile(W), ...pins.filter((x) => x !== W)] },
  tours: tight(T, 'https://calendly.com/someone-else/tours', 'https://calendly.com/respitecareinc/other', 'https://calendly.com/respitecareinc'),
  dayCampSignUp: tight(DC, 'https://volunteer.bloomerang.co/JE/abcdefghijklmn'),
  fieldTripSignUp: tight(FT, 'https://volunteer.bloomerang.co/JE/abcdefghijklmn'),
  gardenSignUp: tight(GS, 'https://volunteer.bloomerang.co/JE/abcdefghijklmn'),
  testimonialForm: tight(TF, 'https://docs.google.com/forms/d/e/somebody-else/viewform'),
  familyTestimonialForm: tight(FTF, 'https://docs.google.com/forms/d/e/somebody-else/viewform'),
  feedbackForm: tight(FB, 'https://docs.google.com/forms/d/e/somebody-else/viewform'),
  hugmanForm: tight(H, 'https://docs.google.com/forms/d/e/somebody-else/viewform'),
  // An event or notice may link to a page here, respitecareinc.org, a listed partner, or a pinned address. Never to an unpinned payment, sign-up, form, or signing page.
  register: { ok: ['/respiteball', '/our-home#top', 'https://respitecareinc.org/luncheon', 'https://www.kingsoopers.com/i/community/community-rewards', ...pins], no: ['//evil.example', '/\\evil.example', 'https://tickets.evil.example/x', 'http://respitecareinc.org/x', 'events', 'javascript:alert(1)', 'https://secure.qgiv.com/for/anotherorg/', 'https://venmo.com/u/SomeoneElse', 'https://www.google.com/x', 'https://calendly.com/someone-else/tours', 'https://volunteer.bloomerang.co/JE/abcdefghijklmn', 'https://docs.google.com/forms/d/e/somebody-else/viewform', 'https://app.hellosign.com/s/abc', 'https://na4.documents.adobe.com/public/esignWidget?wid=x', `${T}?x=1`, `${TF}&entry.1=x`] },
  map: { ok: ['https://www.google.com/maps/search/?api=1&query=5000+Vista+Del+Pico+Dr.'], no: ['https://maps.evil.example/', 'https://respitecareinc.org/'] },
  social: { ok: ['https://www.facebook.com/RespiteCareInc/', 'https://www.instagram.com/respitecare/'], no: ['https://facebook.com.evil.example/x', 'https://respitecareinc.org/'] },
  partner: { ok: ['https://thearc.org/'], no: ['http://thearc.org/', 'https://thearc.org.evil.example/'] },
  site: { ok: ['https://respitecareinc.org'], no: ['https://respitecareinc.org.evil.example', 'http://respitecareinc.org'] },
};
let n = 0;
for (const [rule, { ok, no }] of Object.entries(cases)) {
  assert.ok(rules[rule], `no rule named ${rule}`);
  for (const h of ok) { assert.equal(rules[rule](h), true, `${rule} should allow ${h}`); n++; }
  for (const h of no) { assert.equal(rules[rule](h), false, `${rule} should refuse ${h}`); n++; }
}

// The Venmo handle is read from the pinned address, never typed separately.
assert.equal(venmoHandle(V), '@' + V.split('/u/')[1]); n++;
for (const bad of ['https://venmo.com/u/SomeoneElse', `${V}?txn=pay`, V.replace('https:', 'http:'), '', 'https://venmo.com/RespiteCareInc']) { assert.throws(() => venmoHandle(bad), undefined, `venmoHandle must refuse ${bad}`); n++; }

// CMS sign-in: off unless the switch, the repository, and both GitHub values are
// set, never on a preview host, and only with one of the two narrow scopes.
const { oauthConfig, oauthScope, scopeAllowed, isDemoHost, SCOPES, pkceVerifier, pkceChallenge, VERIFIER, tokenReach, reachesOnly } = await import('../src/lib/oauth.ts');
const keep = { ...process.env };
const set = (o) => { for (const k of ['CMS_SIGN_IN', 'CMS_REPO', 'CMS_OAUTH_SCOPE', 'GITHUB_CLIENT_ID', 'GITHUB_CLIENT_SECRET']) delete process.env[k]; Object.assign(process.env, o); };
const all = { CMS_SIGN_IN: '1', CMS_REPO: 'example/site', GITHUB_CLIENT_ID: 'id', GITHUB_CLIENT_SECRET: 'secret' };
set({}); assert.equal(oauthConfig('respitecareinc.org').configured, false, 'sign-in must be off with nothing set');
set({ ...all, CMS_SIGN_IN: '' }); assert.equal(oauthConfig('respitecareinc.org').configured, false, 'credentials alone must not switch sign-in on');
set({ ...all, CMS_REPO: '' }); assert.equal(oauthConfig('respitecareinc.org').configured, false, 'sign-in must be off without CMS_REPO');
set(all);
for (const h of ['respitecare.elf.rolln.ai', 'elf-respitecare.vercel.app', 'elf-respitecare-abc123-rolln.vercel.app', 'RESPITECARE.ELF.ROLLN.AI']) {
  assert.equal(isDemoHost(h), true); assert.equal(oauthConfig(h).configured, false, `sign-in must stay off on ${h}`);
}
assert.equal(oauthConfig('respitecareinc.org').configured, true, 'sign-in turns on only with every setting, off the preview hosts');
// The scope: nothing (a GitHub App, the default) or public_repo. Never "repo".
assert.deepEqual([...SCOPES], ['', 'public_repo']);
assert.equal(oauthScope(), '', 'with no setting the scope is empty: a GitHub App');
assert.equal(oauthConfig('respitecareinc.org').scope, '');
set({ ...all, CMS_OAUTH_SCOPE: 'public_repo' }); assert.equal(oauthConfig('respitecareinc.org').scope, 'public_repo'); assert.equal(oauthConfig('respitecareinc.org').configured, true);
for (const wide of ['repo', 'public_repo repo', 'admin:org', 'user', 'workflow']) {
  set({ ...all, CMS_OAUTH_SCOPE: wide }); assert.equal(oauthConfig('respitecareinc.org').configured, false, `sign-in must stay off when CMS_OAUTH_SCOPE is "${wide}"`);
}
set({ ...all, CMS_REPO: 'not a repository' }); assert.equal(oauthConfig('respitecareinc.org').configured, false, 'CMS_REPO must be owner/name');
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

// The crawl of the old site is kept for reference. It must not republish the
// browser key that was in the old pages' map embeds.
const keyed = fs.readdirSync('docs/crawl', { recursive: true }).filter((f) => fs.statSync(`docs/crawl/${f}`).isFile())
  .filter((f) => /AIza[0-9A-Za-z_-]{30,}/.test(fs.readFileSync(`docs/crawl/${f}`, 'utf8')));
assert.deepEqual(keyed, [], `docs/crawl still holds a map key. Replace its value with REDACTED in: ${keyed.join(', ')}`);
console.log(`check-guards: ${n} link cases passed, the eighteen money, application, sign-up, form, and sign-in links are pinned and can't be swapped, the Venmo handle comes from the pinned link, CMS sign-in stays off on every preview host and takes only a narrow scope with PKCE, and the crawl holds no map key`);
