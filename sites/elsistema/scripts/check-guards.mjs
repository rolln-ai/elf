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
import { rules, pinned, forms, fixed, fixedLink, localPath, resolve, strayLinks, wrongFixed, wrongSlots, slots } from '../src/lib/links.ts';
import { reader, line, facts, slug } from '../src/lib/text.ts';

const named = linkHosts.named;
const D = pinned.donate;
const entries = Object.entries(named).flatMap(([g, es]) => Object.entries(es).map(([k, e]) => [`${g}:${k}`, e]));
const another = 'https://docs.google.com/forms/d/e/1FAIpQLSomeone-Elses-Form/viewform';
const letter = 'https://simplyk-bucket-production.s3.ca-central-1.amazonaws.com/deliveries/5b034255-288c-4183-b504-173846c24e19/body.html';
const cases = {
  donate: { ok: [D], no: ['https://www.zeffy.com/', 'https://www.zeffy.com/en-US/donation-form/another-campaign', `${D}?x=1`, ` ${D}`, D.replace('https', 'http'), D.replace('www.zeffy.com', 'www.zeffy.com.evil.example'), 'https://www.paypal.com/donate', 'javascript:alert(1)', ''] },
  // ESC can point a form link at a new Google Form, and at nothing else.
  form: { ok: [...Object.values(forms), another], no: ['https://docs.google.com/document/d/abcdefghijklmnopqrstuvwxyz/edit', 'https://docs.google.com.evil.example/forms/d/e/1FAIpQLSomeone-Elses-Form/viewform', another.replace('https', 'http'), 'https://forms.gle/', 'https://evil.example/forms', D, '/donate', ''] },
  social: { ok: ['https://www.facebook.com/ElSistemaColorado'], no: ['https://facebook.com.evil.example/x', 'https://www.elsistemacolorado.org/', 'http://www.facebook.com/ElSistemaColorado'] },
  film: { ok: ['https://www.youtube.com/watch?v=mVbZEMt3NfM'], no: ['https://youtube.evil.example/watch?v=mVbZEMt3NfM', 'https://www.facebook.com/ElSistemaColorado'] },
  report: { ok: ['https://online.fliphtml5.com/elsistemacolorado/ypqe/'], no: ['https://fliphtml5.com.evil.example/x', letter] },
  newsletter: { ok: [letter], no: [letter.replace('/deliveries/', '/uploads/'), letter.replace('body.html', 'evil.html'), letter.replace('simplyk-bucket-production', 'someone-else'), `${letter}/../x`] },
  map: { ok: ['https://www.google.com/maps/search/?api=1&query=2980+Curtis+Street+Denver+CO+80205'], no: ['https://www.google.com.evil.example/maps'] },
  page: {
    ok: ['/', '/donate', '/summer-programs#festival', 'mailto:info@elsistemacolorado.org', 'tel:+13032843639', 'pinned:donate', ...Object.keys(forms).map((k) => `form:${k}`), ...entries.map(([k]) => k), 'https://www.youtube.com/watch?v=mVbZEMt3NfM', 'https://www.google.com/maps/search/?api=1&query=Denver'],
    no: ['//evil.example', '/\\evil.example', '/donate/', 'javascript:alert(1)', 'JaVaScRiPt:alert(1)', 'data:text/html,x', 'http://www.elsistemacolorado.org/', 'https://evil.example/', 'mailto:someone@evil.example', 'mailto:info@elsistemacolorado.org?bcc=x@evil.example', 'tel:5551234', 'donate', '#top', 'https://www.paypal.com/donate',
      // Forms and other people's pages: by name only, and only the names on the list.
      D, 'https://www.zeffy.com/en-US/donation-form/another-campaign', another, ...Object.values(forms), ...entries.map(([, e]) => e.address),
      'form:not-listed', 'form:constructor', 'form:__proto__', 'zeffy:nope', 'nope:volunteer',
      // The seven fixed links are not an editor's to write, by address or by name.
      ...Object.values(fixed).map((f) => f.address), ...Object.keys(fixed).flatMap((k) => [`fixed:${k}`, `live:${k}`]), 'zeffy:organization', 'giving:colorado-gives', 'constructor:name', 'pinned:constructor'],
  },
};
let n = 0;
for (const [rule, { ok, no }] of Object.entries(cases)) {
  for (const h of ok) { assert.equal(rules[rule](h), true, `${rule} should allow ${h}`); n++; }
  for (const h of no) { assert.equal(rules[rule](h), false, `${rule} should refuse ${h}`); n++; }
}
// One list of outside destinations. Each has its own address and says which pages it belongs on.
const outside = [...entries.map(([, e]) => e.address), ...Object.values(fixed).map((f) => f.address), ...Object.values(forms), D];
assert.equal(new Set(outside).size, outside.length, 'two names share an address');
for (const [name, e] of entries) assert.ok(/^https:\/\//.test(e.address) && e.on.length && e.on.every((p) => p === '*' || localPath(p)), `${name} needs an address and the pages it belongs on`);
// An address with a name is typed once. Nothing in the content repeats it.
const content = fs.readdirSync('src/content', { recursive: true }).filter((f) => /\.(json|md)$/.test(f) && f !== 'settings/site.json').map((f) => [f, fs.readFileSync(`src/content/${f}`, 'utf8')]);
for (const [f, text] of content) for (const a of outside) assert.ok(!text.includes(`(${a}`) && !text.includes(`"${a}"`), `${f} repeats ${a}. Use its name from src/lib/link-hosts.json.`);
// The finished pages: each address on the pages it is listed for, and no other.
for (const [page, href, want] of [
  ['/volunteer', fixed.volunteer.address, true], ['/', fixed.volunteer.address, false], ['/contact-esc', fixed.volunteer.address, false],
  ['/contact-esc', fixed.contact.address, true], ['/board-application', fixed.board.address, true], ['/donate', fixed.board.address, false],
  ['/giving-circles', fixed.zeffy.address, true], ['/donate', fixed.zeffy.address, false], ['/', named.zeffy.newsletter.address, true],
  ['/', D, true], ['/volunteer', D, true], ['/', forms.interest, true],
  ['/', another, false], ['/', 'https://evil.example/', false], ['/', `${D}&amp;x=1`, false], ['/', 'https://www.zeffy.com/en-US/donation-form/another-campaign', false],
]) {
  assert.equal(strayLinks(`<p><a href="${href}">x</a></p>`, page).length === 0, want, `${href} on ${page} should be ${want ? 'allowed' : 'refused'}`); n++;
}
// Every Donate button and every form link goes to its one address, on every page,
// or the build stops: a swap with another form, a lookalike, another campaign,
// other words on the Donate address, and a page with no Donate button at all.
const a = (words, href) => `<a class="btn" href="${href}">${words}</a>`;
const head = a('Donate', D);
const others = [...outside, 'https://www.zeffy.com/en-US/donation-form/another-campaign', 'https://evil.example/', '/donate'];
for (const s of slots) for (const w of s.words) {
  assert.deepEqual(wrongSlots(head + a(w, resolve(s.goes))), [], w); n++;
  for (const o of others.filter((x) => x !== resolve(s.goes))) { assert.ok(wrongSlots(head + a(w, o)).length, `"${w}" must not go to ${o}`); n++; }
}
assert.equal(wrongSlots(a('Interest form', forms.interest)).length, 1, 'every page must hold a Donate button');
assert.equal(wrongSlots(head + a('Interest form', D)).length > 0, true);
assert.equal(wrongSlots(head + a('Read more', D)).length, 1, 'only words listed for it may go to the Donate form');
for (const w of ['Donate', 'Interest form', 'Formulario de interés', 'Families register here', 'Interested preschools click here']) assert.ok(slots.some((s) => s.words.includes(w)), `link-hosts.json must hold the words "${w}"`);
// The seven fixed links (the security review's S2): the page that holds one must
// hold it, at its one address. A swap with any other approved address, a page
// without it, the same words beside it going elsewhere, and a copy on another
// page all stop the build.
assert.deepEqual(Object.keys(fixed).sort(), ['board', 'colorado', 'commitment', 'contact', 'instruments', 'volunteer', 'zeffy']);
const fix = (name, href, words = name) => `<a class="btn" href="${href}" data-fixed="${name}">${words}</a>`;
for (const [name, f] of Object.entries(fixed)) {
  const rest = Object.entries(fixed).filter(([k, x]) => k !== name && x.page === f.page).map(([k, x]) => fix(k, x.address)).join('');
  const own = fix(name, f.address);
  assert.equal(fixedLink(name, f.page), f.address);
  assert.throws(() => fixedLink(name, '/'), /may not hold/);
  assert.deepEqual(wrongFixed(head + rest + own, f.page), [], name);
  assert.ok(wrongFixed(head + rest, f.page).length, `${f.page} without its link "${name}" must be refused`);
  assert.ok(wrongFixed(head + rest + a(name, f.address), f.page).length, `an editor's own link may not stand in for "${name}"`);
  assert.ok(wrongFixed(head + own, '/staff').length, `"${name}" must not be on another page`);
  n += 4;
  for (const o of [...others.filter((x) => x !== f.address), another, '/']) {
    assert.ok(wrongFixed(head + rest + fix(name, o), f.page).length, `"${name}" must not go to ${o}`);
    assert.ok(wrongFixed(head + rest + own + a(name, o), f.page).length, `the words of "${name}" must not also go to ${o}`);
    n += 2;
  }
}
assert.throws(() => fixedLink('constructor', '/'), /may not hold/);
// The editor's own rule for a link refuses them too, and no content file names one.
const HREF = new RegExp(/const HREF = \['((?:[^'\\]|\\.)*)'/.exec(fs.readFileSync('src/pages/admin/config.yml.ts', 'utf8'))[1].replace(/\\\\/g, '\\'));
assert.ok(HREF.test('/volunteer') && HREF.test('form:interest') && HREF.test('pinned:donate'));
for (const h of [fixed.commitment.address, ...Object.keys(fixed).flatMap((k) => [`fixed:${k}`, `live:${k}`])]) assert.equal(HREF.test(h), false, `the editor should refuse ${h}`);
assert.equal(localPath('/staff'), true); assert.equal(localPath('/staff/'), false); assert.equal(localPath('//evil.example'), false);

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
assert.equal(line('Call 303-284-3639.', 'test'), 'Call <a class="tel" href="tel:+13032843639">303-284-3639</a>.');
assert.equal(line('[Donate](pinned:donate "button")', 'test'), `<a class="btn" href="${D}">Donate</a>`);
assert.equal(slug('Sponsor "Luna" <b>'), 'sponsor-luna');
assert.equal(facts('{{ein}}', 'test'), JSON.parse(fs.readFileSync('src/content/settings/site.json', 'utf8')).ein);
for (const k of ['{{nope}}', '{{constructor}}', '{{__proto__}}']) assert.throws(() => facts(k, 'test'), /is not a fact/);

// CMS sign-in: off unless the switch, the repository, and both GitHub values are
// set, never on a preview host, and only through a GitHub App, with no classic scope.
const { oauthConfig, noScope, callbackUrl, isDemoHost, pkceVerifier, pkceChallenge, VERIFIER, tokenReach, reachesOnly, STATE_COOKIE, PKCE_COOKIE } = await import('../src/lib/oauth.ts');
const keep = { ...process.env };
const set = (o) => { for (const k of ['CMS_SIGN_IN', 'CMS_REPO', 'CMS_OAUTH_SCOPE', 'GITHUB_CLIENT_ID', 'GITHUB_CLIENT_SECRET']) delete process.env[k]; Object.assign(process.env, o); };
const all = { CMS_SIGN_IN: '1', CMS_REPO: 'example/site', GITHUB_CLIENT_ID: 'id', GITHUB_CLIENT_SECRET: 'secret' };
set({}); assert.equal(oauthConfig('www.elsistemacolorado.org').configured, false, 'sign-in must be off with nothing set');
set({ ...all, CMS_SIGN_IN: '' }); assert.equal(oauthConfig('www.elsistemacolorado.org').configured, false, 'credentials alone must not switch sign-in on');
set({ ...all, CMS_REPO: '' }); assert.equal(oauthConfig('www.elsistemacolorado.org').configured, false, 'sign-in must be off without CMS_REPO');
set(all);
for (const h of ['elsistema.elf.rolln.ai', 'elf-elsistema.vercel.app', 'elf-elsistema-abc123-rolln.vercel.app', 'ELSISTEMA.ELF.ROLLN.AI']) {
  assert.equal(isDemoHost(h), true); assert.equal(oauthConfig(h).configured, false, `sign-in must stay off on ${h}`);
}
assert.equal(oauthConfig('www.elsistemacolorado.org').configured, true, 'sign-in turns on only with every setting, off the preview hosts');
for (const wide of ['public_repo', 'repo', 'public_repo repo', 'admin:org', 'user', 'workflow']) {
  set({ ...all, CMS_OAUTH_SCOPE: wide }); assert.equal(oauthConfig('www.elsistemacolorado.org').configured, false, `sign-in must stay off when CMS_OAUTH_SCOPE is "${wide}"`);
}
set({ ...all, CMS_REPO: 'not a repository' }); assert.equal(oauthConfig('www.elsistemacolorado.org').configured, false, 'CMS_REPO must be owner/name');
for (const sc of ['public_repo', 'repo', 'public_repo,repo', 'public_repo workflow', 'admin:org', 'user']) assert.equal(noScope(sc), false, `a token with scope "${sc}" must be refused`);
for (const sc of ['', undefined, ' ', ',']) assert.equal(noScope(sc), true);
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
// One whole sign-in against a stand-in for GitHub: the callback address sent at
// the start and the one sent with the code are the same, character for character.
set(all);
const { GET: start } = await import('../src/pages/api/auth.ts');
const { GET: finish } = await import('../src/pages/api/callback.ts');
const own = 'https://www.elsistemacolorado.org';
assert.equal(callbackUrl(own), `${own}/api/callback`);
const began = await start({ url: new URL(`${own}/api/auth`) });
const asked = new URL(began.headers.get('location'));
assert.equal(asked.origin + asked.pathname, 'https://github.com/login/oauth/authorize');
assert.equal(asked.searchParams.get('scope'), null, 'a GitHub App sign-in asks for no scope');
const jar = began.headers.getSetCookie().map((c) => c.split(';')[0]).join('; ');
assert.ok(jar.includes(STATE_COOKIE) && jar.includes(PKCE_COOKIE));
const signIn = async ({ scope = '', reach = ['example/site'], state = asked.searchParams.get('state') } = {}) => {
  const real = globalThis.fetch, sent = [];
  globalThis.fetch = async (url, init) => {
    if (String(url).startsWith('https://api.github.com/')) return github({ 1: reach })(url);
    assert.equal(String(url), 'https://github.com/login/oauth/access_token'); sent.push(JSON.parse(init.body));
    return new Response(JSON.stringify({ access_token: 'stand-in', scope }), { status: 200 });
  };
  try { const back = new URL(asked.searchParams.get('redirect_uri')); back.search = new URLSearchParams({ code: 'abc', state }); const res = await finish({ url: back, request: new Request(back, { headers: { cookie: jar } }) }); return { status: res.status, text: await res.text(), sent }; } finally { globalThis.fetch = real; }
};
const good = await signIn();
assert.equal(good.status, 200); assert.equal(good.sent.length, 1);
assert.equal(good.sent[0].redirect_uri, asked.searchParams.get('redirect_uri'), 'the callback address must be the same in both requests');
assert.equal(await pkceChallenge(good.sent[0].code_verifier), asked.searchParams.get('code_challenge'));
assert.equal((await signIn({ scope: 'public_repo' })).status, 403, 'a classic token must be refused');
assert.equal((await signIn({ reach: ['example/site', 'example/payroll'] })).status, 403, 'a token that reaches a second repository must be refused');
const forged = await signIn({ state: 'forged' }); assert.equal(forged.status, 400); assert.equal(forged.sent.length, 0, 'a forged state never reaches GitHub');
for (const f of ['HANDOFF.md', '.env.example']) assert.ok(!/\/api\/callback\//.test(fs.readFileSync(f, 'utf8')), `${f} must give the callback address with no slash at the end`);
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
console.log(`check-guards: ${n} link cases passed; every Donate button and form link goes to its one address and cannot be swapped; the seven fixed links are each on their page, and a swap or an omission stops the build; other outside pages are held to their listed names, addresses, and pages; raw HTML in a page stops the build; a release to another Vercel project is refused; CMS sign-in is off on the preview hosts and unless every setting is present, and a whole sign-in against a stand-in for GitHub passes`);
