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
import { rules, pinned, pinnedOn, fixed, fixedLink, localPath, resolve, strayLinks, wrongFixed, wrongPinned, wrongSlots, slots } from '../src/lib/links.ts';
import { reader, line, facts, slug } from '../src/lib/text.ts';

const D = pinned.donate;
const live = Object.values(fixed).map((f) => f.address);
const cases = {
  donate: { ok: [D], no: ['https://forms.donorsnap.com/', 'https://forms.donorsnap.com/form?id=00000000-0000-0000-0000-000000000000', `${D}&x=1`, ` ${D}`, D.replace('https', 'http'), D.replace('forms.donorsnap.com', 'forms.donorsnap.com.evil.example'), 'https://www.paypal.com/donate', 'javascript:alert(1)', ''] },
  social: { ok: ['https://www.facebook.com/mtcarmelcenter'], no: ['https://facebook.com.evil.example/x', 'https://www.mtcarmelcenter.org/', 'http://www.facebook.com/mtcarmelcenter'] },
  map: { ok: ['https://www.google.com/maps/search/?api=1&query=911+Robinson+Ave+Trinidad+CO+81082'], no: ['https://www.google.com.evil.example/maps', 'http://www.google.com/maps'] },
  // The Legacy Brick store is pinned, path and all (security review S1): another campaign on the same host is refused.
  bricks: { ok: [pinned.bricks], no: ['https://www.thatsmybrick.com/mtcarmel', 'https://www.thatsmybrick.com/mtchwcc', 'https://www.thatsmybrick.com/mtchwcc/?ref=x', 'https://www.thatsmybrick.com/mtchwcc/other', 'https://www.thatsmybrick.com/', 'http://www.thatsmybrick.com/mtchwcc/', 'https://thatsmybrick.com/mtchwcc/', 'https://thatsmybrick.com.evil.example/mtchwcc/', ''] },
  // A Beacon issue is a share link to one file, never a path into someone's OneDrive (S3).
  newsletter: { ok: ['https://phillong-my.sharepoint.com/:b:/p/someone/IQAzFftuN5kmQbqwbHa4PvQ5Ab86Qlb0wbajxvDybsX5b9w?e=qL36ua', 'https://phillong-my.sharepoint.com/:b:/p/someone/IQA2g59QHOd0TprMPjLJhuJ5AX7Z6dnotq_Mdn179fVNdBA'], no: ['https://phillong-my.sharepoint.com/:b:/r/personal/x/Documents/December.pdf', 'https://phillong-my.sharepoint.com/:b:/r/personal/x_y_com/Documents/Beacon/December%202025.pdf?csf=1&web=1&e=abc', 'https://phillong-my.sharepoint.com/personal/x/_layouts/15/onedrive.aspx', 'https://someone-my.sharepoint.com/:b:/r/x.pdf', 'https://phillong-my.sharepoint.com/:b:/p/someone/IQAzFftuN5kmQbqwbHa4PvQ5Ab86Qlb0wbajxvDybsX5b9w?download=1'] },
  page: {
    ok: ['/', '/catering', '/event-calendar/free-movie-elf', '/about-us#history', 'mailto:csegotta@mc-wcc.org', 'tel:+17198454838', 'pinned:donate', 'https://www.facebook.com/mtcarmelcenter', 'https://www.saludclinic.org/'],
    no: ['https://www.thatsmybrick.com/mtchwcc/', 'https://www.thatsmybrick.com/other/', '//evil.example', '/\\evil.example', '/catering/', 'javascript:alert(1)', 'JaVaScRiPt:alert(1)', 'data:text/html,x', 'http://www.mtcarmelcenter.org/', 'https://evil.example/', 'mailto:someone@evil.example', 'mailto:csegotta@mc-wcc.org?bcc=x@evil.example', 'tel:5551234', 'tel:+171984548755', 'catering', '#top', 'https://www.paypal.com/donate',
      'pinned:constructor', 'pinned:__proto__', 'live:contact', 'fixed:contact', 'constructor:name',
      // The three live pages with the old forms are not an editor's to write, by address or by name.
      ...live],
  },
};
let n = 0;
for (const [rule, { ok, no }] of Object.entries(cases)) {
  for (const h of ok) { assert.equal(rules[rule](h), true, `${rule} should allow ${h}`); n++; }
  for (const h of no) { assert.equal(rules[rule](h), false, `${rule} should refuse ${h}`); n++; }
}
// No content file writes a fixed address or the Donate address itself.
const content = fs.readdirSync('src/content', { recursive: true }).filter((f) => /\.(json|md)$/.test(f) && f !== 'settings/site.json').map((f) => [f, fs.readFileSync(`src/content/${f}`, 'utf8')]);
for (const [f, text] of content) for (const a of [...live, ...Object.values(pinned)]) assert.ok(!text.includes(`(${a}`) && !text.includes(`"${a}"`), `${f} repeats ${a}. Write pinned:donate or pinned:bricks, or leave the live pages to their templates.`);
// The finished pages: each fixed address on its own page, and no other.
for (const [page, href, want] of [
  ['/contact', fixed.contact.address, true], ['/', fixed.contact.address, false], ['/newsletter', fixed.contact.address, false],
  ['/newsletter', fixed.newsletter.address, true], ['/contact', fixed.newsletter.address, false],
  ['/sponsorship-opportunities', fixed.sponsor.address, true], ['/waystosupport', fixed.sponsor.address, false],
  ['/', D, true], ['/catering', D, true], ['/', 'https://evil.example/', false], ['/', 'https://www.mtcarmelcenter.org/events', false],
]) {
  assert.equal(strayLinks(`<p><a href="${href}">x</a></p>`, page).length === 0, want, `${href} on ${page} should be ${want ? 'allowed' : 'refused'}`); n++;
}
// Every Donate link goes to its one address, on every page, or the build stops.
const a = (words, href) => `<a class="btn" href="${href}">${words}</a>`;
const head = a('Donate', D);
const others = [...live, 'https://forms.donorsnap.com/form?id=00000000-0000-0000-0000-000000000000', 'https://evil.example/', '/waystosupport'];
for (const s of slots) for (const w of s.words) {
  assert.deepEqual(wrongSlots(head + a(w, resolve(s.goes))), [], w); n++;
  for (const o of others) { assert.ok(wrongSlots(head + a(w, o)).length, `"${w}" must not go to ${o}`); n++; }
}
assert.equal(wrongSlots(a('Read more', '/about-us')).length, 1, 'every page must hold a Donate button');
// The Legacy Brick store at all four placements (the gift section on the home
// page, Emily's Garden, and Ways to Support, and the link in Ways to Support's
// words): a changed path, a query, a swap to another address, a link too many,
// and a missing one each stop the build, by its words or by its count.
const B = pinned.bricks;
const brick = (href, words = 'Purchase your Legacy Brick') => a(words, href);
const placements = Object.entries(pinnedOn.bricks).flatMap(([page, k]) => Array.from({ length: k }, (_, i) => [page, k, i]));
assert.equal(placements.length, 4, 'the Legacy Brick store has four placements');
for (const [page, k, i] of placements) {
  const words = page === '/waystosupport' && i === 1 ? 'thatsmybrick.com' : 'Purchase your Legacy Brick';
  const html = (swap) => head + Array.from({ length: k }, (_, j) => (j === i ? swap : brick(B, j === 1 ? 'thatsmybrick.com' : undefined))).join('');
  assert.deepEqual([...wrongSlots(html(brick(B, words))), ...wrongPinned(html(brick(B, words)), page)], [], `${page}, link ${i + 1}`); n++;
  for (const other of ['https://www.thatsmybrick.com/mtcarmel/', `${B}?ref=campaign`, `${B}other`, 'https://www.thatsmybrick.com/', 'https://bricks.evil.example/mtchwcc/', '/waystosupport']) {
    assert.ok(wrongSlots(html(brick(other, words))).length && wrongPinned(html(brick(other, words)), page).length, `${page}, link ${i + 1}: "${words}" must not go to ${other}`); n++;
  }
  assert.ok(wrongPinned(html(''), page).length, `${page} without its link ${i + 1} to the store must be refused`); n++;
  assert.ok(wrongPinned(html(brick(B, words)) + brick(B), page).length, `${page} with a link too many must be refused`); n++;
}
assert.ok(wrongPinned(head + brick(B), '/catering').length, 'the store is linked only from its own pages');
assert.ok(wrongSlots(head + a('Read more', B)).length, 'only words listed for it may go to the store');
assert.equal(line('[thatsmybrick.com](pinned:bricks)', 'test'), `<a href="${B}">thatsmybrick.com</a>`);
assert.throws(() => line(`[thatsmybrick.com](${B})`, 'test'), /must be/, 'the store is written pinned:bricks, never by its address');
n += 3;
assert.equal(wrongSlots(head + a('Read more', D)).length, 1, 'only words listed for it may go to the Donate form');
// The three fixed links: the page that holds one must hold it, at its one
// address. A swap, a page without it, the same words beside it going
// elsewhere, and a copy on another page all stop the build.
assert.deepEqual(Object.keys(fixed).sort(), ['contact', 'newsletter', 'sponsor']);
const fix = (name, href, words = name) => `<a class="btn" href="${href}" data-fixed="${name}">${words}</a>`;
for (const [name, f] of Object.entries(fixed)) {
  const own = fix(name, f.address);
  assert.equal(fixedLink(name, f.page), f.address);
  assert.throws(() => fixedLink(name, '/'), /may not hold/);
  assert.deepEqual(wrongFixed(head + own, f.page), [], name);
  assert.ok(wrongFixed(head, f.page).length, `${f.page} without its link "${name}" must be refused`);
  assert.ok(wrongFixed(head + a(name, f.address), f.page).length, `an editor's own link may not stand in for "${name}"`);
  assert.ok(wrongFixed(head + own, '/about-us').length, `"${name}" must not be on another page`);
  n += 4;
  for (const o of [...others.filter((x) => x !== f.address), '/']) {
    assert.ok(wrongFixed(head + fix(name, o), f.page).length, `"${name}" must not go to ${o}`);
    assert.ok(wrongFixed(head + own + a(name, o), f.page).length, `the words of "${name}" must not also go to ${o}`);
    n += 2;
  }
}
assert.throws(() => fixedLink('constructor', '/'), /may not hold/);
// The editor's own rule for a link refuses them too.
const HREF = new RegExp(/const HREF = \['((?:[^'\\]|\\.)*)'/.exec(fs.readFileSync('src/pages/admin/config.yml.ts', 'utf8'))[1].replace(/\\\\/g, '\\'));
assert.ok(HREF.test('/catering') && HREF.test('/s/Rental-Agreement.pdf') && HREF.test('pinned:donate') && HREF.test('tel:+17198454838'));
for (const h of [...live, 'https://mtcarmelcenter.org/contact', 'javascript:alert(1)', 'mailto:x@evil.example']) assert.equal(HREF.test(h), false, `the editor should refuse ${h}`);
assert.equal(localPath('/about-us'), true); assert.equal(localPath('/about-us/'), false); assert.equal(localPath('//evil.example'), false);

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
assert.equal(line('Call 719-845-4838.', 'test'), 'Call <a class="tel" href="tel:+17198454838">719-845-4838</a>.');
assert.equal(line('Call (719) 845-4877.', 'test'), 'Call <a class="tel" href="tel:+17198454877">(719) 845-4877</a>.');
assert.equal(line('[Donate](pinned:donate "button")', 'test'), `<a class="btn" href="${D}">Donate</a>`);
assert.equal(slug('Emily’s "Garden" <b>'), 'emilys-garden');
assert.equal(facts('{{register}}', 'test'), '(719) ' + JSON.parse(fs.readFileSync('src/content/settings/site.json', 'utf8')).register.slice(4));
for (const k of ['{{nope}}', '{{constructor}}', '{{__proto__}}']) assert.throws(() => facts(k, 'test'), /is not a fact/);

// CMS sign-in: off unless the switch, the repository, and both GitHub values are
// set, never on a preview host, and only through a GitHub App, with no classic scope.
const { oauthConfig, noScope, callbackUrl, isDemoHost, pkceVerifier, pkceChallenge, VERIFIER, tokenReach, reachesOnly, STATE_COOKIE, PKCE_COOKIE } = await import('../src/lib/oauth.ts');
const keep = { ...process.env };
const set = (o) => { for (const k of ['CMS_SIGN_IN', 'CMS_REPO', 'CMS_OAUTH_SCOPE', 'GITHUB_CLIENT_ID', 'GITHUB_CLIENT_SECRET']) delete process.env[k]; Object.assign(process.env, o); };
const all = { CMS_SIGN_IN: '1', CMS_REPO: 'example/site', GITHUB_CLIENT_ID: 'id', GITHUB_CLIENT_SECRET: 'secret' };
set({}); assert.equal(oauthConfig('www.mtcarmelcenter.org').configured, false, 'sign-in must be off with nothing set');
set({ ...all, CMS_SIGN_IN: '' }); assert.equal(oauthConfig('www.mtcarmelcenter.org').configured, false, 'credentials alone must not switch sign-in on');
set({ ...all, CMS_REPO: '' }); assert.equal(oauthConfig('www.mtcarmelcenter.org').configured, false, 'sign-in must be off without CMS_REPO');
set(all);
for (const h of ['mtcarmel.elf.rolln.ai', 'elf-mtcarmel.vercel.app', 'elf-mtcarmel-abc123-rolln.vercel.app', 'MTCARMEL.ELF.ROLLN.AI']) {
  assert.equal(isDemoHost(h), true); assert.equal(oauthConfig(h).configured, false, `sign-in must stay off on ${h}`);
}
assert.equal(oauthConfig('www.mtcarmelcenter.org').configured, true, 'sign-in turns on only with every setting, off the preview hosts');
for (const wide of ['public_repo', 'repo', 'public_repo repo', 'admin:org', 'user', 'workflow']) {
  set({ ...all, CMS_OAUTH_SCOPE: wide }); assert.equal(oauthConfig('www.mtcarmelcenter.org').configured, false, `sign-in must stay off when CMS_OAUTH_SCOPE is "${wide}"`);
}
set({ ...all, CMS_REPO: 'not a repository' }); assert.equal(oauthConfig('www.mtcarmelcenter.org').configured, false, 'CMS_REPO must be owner/name');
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
const home = 'https://www.mtcarmelcenter.org';
assert.equal(callbackUrl(home), `${home}/api/callback`);
const began = await start({ url: new URL(`${home}/api/auth`) });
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
console.log(`check-guards: ${n} link cases passed; every Donate link goes to its one address and cannot be swapped; the Legacy Brick store is pinned at all four placements, and a changed path, a query, a swap, or an omission stops the build; the three live-form links are each on their page, and a swap or an omission stops the build; other outside pages are held to their listed hosts; raw HTML in a page stops the build; a release to another Vercel project is refused; CMS sign-in is off on the preview hosts and unless every setting is present, and a whole sign-in against a stand-in for GitHub passes`);
