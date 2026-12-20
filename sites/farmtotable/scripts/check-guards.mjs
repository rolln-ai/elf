// Proves the guards with hostile input, without touching the site's content:
// the link rules (src/lib/links.ts), the text formatter (src/lib/text.ts), the
// CMS sign-in locks (src/lib/oauth.ts), the release target, and the PDF header
// rule (routing.json). Adapted from Day 18 (security review S5). Runs as part
// of "pnpm build".
//   node scripts/check-guards.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { target, wrongTarget } from './lib/release-target.mjs';
import { rules, pinned, fixed, forms, slots, placed, fixedLink, localPath, mailOk, resolve, strayLinks, wrongFixed, wrongPlaced, wrongSlots } from '../src/lib/links.ts';
import { reader, line, block, facts, slug } from '../src/lib/text.ts';

const D = pinned.donate;
const R = pinned.residents;
const live = Object.values(fixed).map((f) => f.address);
const formAt = Object.values(forms).map((f) => f.address);
const cases = {
  donate: { ok: [D], no: ['https://www.coloradogives.org/organization/Other', `${D}?mode=edit`, `${D}/`, `${D}&x=1`, ` ${D}`, D.replace('https', 'http'), D.replace('www.coloradogives.org', 'www.coloradogives.org.evil.example'), 'https://secure.givelively.org/donate/greccio', 'javascript:alert(1)', ''] },
  // The resident portal is pinned, path and all (security review S1): another path or a query on the same host is refused.
  residents: { ok: [R], no: ['https://account.appfolio.com/', `${R}?next=https://evil.example/`, `${R}/`, 'https://account.appfolio.com/resident/sign-up', 'https://evil.appfolio.com/resident/sign-in', 'https://account.appfolio.com.evil.example/resident/sign-in', R.replace('https', 'http'), 'https://grecciohousing.appfolio.com/connect', ''] },
  social: { ok: ['https://www.facebook.com/grecciohousing'], no: ['https://facebook.com.evil.example/x', 'https://www.greccio.org/', 'http://www.facebook.com/grecciohousing'] },
  careers: { ok: ['https://www.indeed.com/q-greccio-housing-l-colorado-springs,-co-jobs.html'], no: ['https://www.indeed.com.evil.example/', 'http://www.indeed.com/'] },
  page: {
    ok: ['/', '/properties', '/post/march-newsletter', '/about#our-mission', '#top', '/_files/ugd/f9df9e_61a87262f9274c4eb7965c86cc15ceed.pdf', 'mailto:info@greccio.org', 'mailto:Leasing@greccio.org?subject=Interest%20List%20-%20Jet%20Wing%20Flats', 'tel:+17194751422', 'pinned:donate', 'pinned:residents', 'https://www.facebook.com/grecciohousing', 'https://www.thepetcross.org/', ...formAt],
    no: ['//evil.example', '/\\evil.example', '/properties/', 'javascript:alert(1)', 'JaVaScRiPt:alert(1)', 'data:text/html,x', 'http://www.greccio.org/', 'https://evil.example/', 'properties', 'tel:5551234', 'tel:+171947514222',
      'pinned:constructor', 'pinned:__proto__', 'pinned:', 'fixed:newsletter', 'constructor:name',
      // Mail goes to one mailbox at greccio.org, with at most a subject (security review S4).
      'mailto:someone@evil.example', 'mailto:info@greccio.org.evil.example', 'mailto:info@greccio.org,someone@evil.example', 'mailto:info%40evil.example@greccio.org',
      'mailto:info@greccio.org?bcc=someone@evil.example', 'mailto:info@greccio.org?cc=someone@evil.example', 'mailto:info@greccio.org?body=x', 'mailto:info@greccio.org?to=someone@evil.example',
      'mailto:info@greccio.org?subject=Hi&bcc=someone@evil.example', 'mailto:info@greccio.org?subject=a&subject=b', 'mailto:info@greccio.org?subject=Hi%0D%0ABcc:%20someone@evil.example', 'mailto:info@greccio.org?subject=Hi%0Abcc=x',
      'mailto:info@greccio.org?subject=Interest List', 'mailto:info@greccio.org?Subject=Hi', 'mailto:info@greccio.org?subject=%E0%A4%A', 'mailto:info@greccio.org#x',
      // Donate and the resident portal are written by name, never by address, and the live pages are not an editor's to write.
      D, R, ...live,
      // An outside form is its exact saved address, and no other form on the same host (S3).
      ...formAt.map((f) => `${f}?usp=sf_link`), 'https://forms.gle/AnotherForm1234', 'https://docs.google.com/forms/d/e/1FAIpQLSdOtherFormOtherFormOtherFormOtherForm/viewform', 'https://docs.google.com/forms/', 'https://form.jotform.com/123'],
  },
};
let n = 0;
for (const [rule, { ok, no }] of Object.entries(cases)) {
  for (const h of ok) { assert.equal(rules[rule](h), true, `${rule} should allow ${h}`); n++; }
  for (const h of no) { assert.equal(rules[rule](h), false, `${rule} should refuse ${h}`); n++; }
}
assert.equal(mailOk('mailto:info@greccio.org?subject=Interest%20List'), true);
assert.equal(mailOk('mailto:info@greccio.org?subject='), true);
// No content file writes a fixed address, a pinned address, or a form address outside its link.
const content = fs.readdirSync('src/content', { recursive: true }).filter((f) => /\.(json|md)$/.test(f) && f !== 'settings/site.json').map((f) => [f, fs.readFileSync(`src/content/${f}`, 'utf8')]);
const whole = (text, a) => text.includes(`(${a})`) || text.includes(`(${a} `) || text.includes(`"${a}"`);
for (const [f, text] of content) for (const a of [...live, D, R]) assert.ok(!whole(text, a), `${f} repeats ${a}. Write pinned:donate or pinned:residents, or leave the live pages to their templates.`);
// The finished pages: each fixed address and form on its own page, and no other.
const own = (o) => Object.values(o).filter((f) => f.page !== '*');
for (const f of [...own(fixed), ...own(forms)]) {
  for (const [page, want] of [[f.page, true], ['/', false], ['/about', false], ['/post/greccio-garden-spotlight', false]]) {
    assert.equal(strayLinks(`<p><a href="${f.address}">x</a></p>`, page).length === 0, want, `${f.address} on ${page} should be ${want ? 'allowed' : 'refused'}`); n++;
  }
}
for (const [page, href, want] of [['/', fixed.newsletter.address, true], ['/about', fixed.newsletter.address, true], ['/', D, true], ['/', R, true], ['/', 'https://evil.example/', false], ['/', 'https://www.greccio.org/about', true], ['/', 'https://docs.google.com/forms/d/e/x/viewform', false]]) {
  assert.equal(strayLinks(`<p><a href="${href}">x</a></p>`, page).length === 0, want, `${href} on ${page} should be ${want ? 'allowed' : 'refused'}`); n++;
}

// Every Donate and resident link goes to its one address, on every page, or the build stops.
const a = (words, href) => `<a class="button" href="${href}">${words}</a>`;
const head = a('Donate', D);
const others = [...live, ...formAt, 'https://evil.example/', '/ways-to-give', 'https://www.coloradogives.org/organization/Other', `${R}?x=1`, 'https://account.appfolio.com/'];
for (const s of slots) for (const w of s.words) {
  assert.deepEqual(wrongSlots(head + a(w, resolve(s.goes))), [], w); n++;
  for (const o of others) { assert.ok(wrongSlots(head + a(w, o)).length, `"${w}" must not go to ${o}`); n++; }
  // Words are matched whole, so an icon's hidden label or a change of case cannot slip past.
  assert.ok(wrongSlots(head + a(w.toUpperCase(), 'https://evil.example/')).length, `"${w.toUpperCase()}" must not go elsewhere`); n++;
}
assert.equal(wrongSlots(a('Read more', '/about')).length, 1, 'every page must hold a Donate button');
assert.equal(wrongSlots(head + a('Read more', D)).length, 1, 'only words listed for it may go to Colorado Gives');
assert.equal(wrongSlots(head + a('Sign in', R)).length, 1, 'only words listed for it may go to the resident portal');
n += 3;
// Every placement: a page that holds what "placed" asks passes; one missing,
// swapped, or changed link stops the build.
const pages = ['/', '/about', ...Object.keys(placed).filter((p) => p !== '*')];
for (const page of pages) {
  const want = { ...placed['*'] };
  for (const [w, k] of Object.entries(placed[page] ?? {})) want[w] = Math.max(want[w] ?? 0, k);
  const links = Object.entries(want).flatMap(([w, k]) => Array.from({ length: k }, () => [w, resolve(slots.find((s) => s.words.includes(w)).goes)]));
  const html = (skip, swap) => head + links.map(([w, h], i) => (i === skip ? swap ?? '' : a(w, h))).join('');
  assert.deepEqual([...wrongSlots(html()), ...wrongPlaced(html(), page)], [], page); n++;
  links.forEach(([w, h], i) => {
    assert.ok(wrongPlaced(html(i), page).length, `${page} without its link ${i + 1} ("${w}") must be refused`);
    for (const o of ['https://evil.example/', `${h}?x=1`, '/ways-to-give']) assert.ok(wrongPlaced(html(i, a(w, o)), page).length && wrongSlots(html(i, a(w, o))).length, `${page}: "${w}" must not go to ${o}`);
    n += 4;
  });
}

// The fixed links: the page that holds one must hold it, at its one address. A
// swap, a page without it, the same words beside it going elsewhere, and a copy
// on another page all stop the build.
assert.deepEqual(Object.keys(fixed).sort(), ['habitability', 'newsletter', 'volunteer']);
const fix = (name, href, words = name) => `<a href="${href}" data-fixed="${name}">${words}</a>`;
const footer = fix('newsletter', fixed.newsletter.address);
for (const [name, f] of Object.entries(fixed)) {
  const home = f.page === '*' ? '/about' : f.page;
  const mine = fix(name, f.address);
  const rest = name === 'newsletter' ? '' : footer;
  assert.equal(fixedLink(name, f.page), f.address);
  assert.deepEqual(wrongFixed(head + rest + mine, home), [], name);
  assert.ok(wrongFixed(head + rest, home).length, `${home} without its link "${name}" must be refused`);
  assert.ok(wrongFixed(head + rest + a(name, f.address), home).length, `an editor's own link may not stand in for "${name}"`);
  n += 4;
  if (f.page !== '*') {
    assert.throws(() => fixedLink(name, '/'), /may not hold/);
    assert.ok(wrongFixed(head + footer + mine, '/about').length, `"${name}" must not be on another page`);
    n += 2;
  }
  for (const o of [...others.filter((x) => x !== f.address), '/']) {
    assert.ok(wrongFixed(head + rest + fix(name, o), home).length, `"${name}" must not go to ${o}`);
    assert.ok(wrongFixed(head + rest + mine + a(name, o), home).length, `the words of "${name}" must not also go to ${o}`);
    n += 2;
  }
}
assert.throws(() => fixedLink('constructor', '/'), /may not hold/);
assert.ok(wrongFixed(head + footer + fix('constructor', '/'), '/').length, 'a made-up fixed name is refused');
// The outside forms: each on its page with its words, at its exact address.
assert.deepEqual(Object.keys(forms).sort(), ['adopt', 'bentley', 'coolscience']);
for (const [name, f] of Object.entries(forms)) {
  const mine = a(f.words, f.address);
  assert.deepEqual(wrongFixed(head + footer + mine, f.page), [], name);
  assert.ok(wrongFixed(head + footer, f.page).length, `${f.page} without its form "${name}" must be refused`);
  for (const o of [`${f.address}?usp=sf_link`, 'https://forms.gle/AnotherForm1234', 'https://evil.example/']) assert.ok(wrongFixed(head + footer + a(f.words, o), f.page).length, `"${f.words}" must not go to ${o}`);
  n += 5;
}
// The editor's own rule for a link refuses the hostile ones too.
const cfg = fs.readFileSync('src/pages/admin/config.yml.ts', 'utf8');
const HREF = new RegExp(/const HREF = \['((?:[^'\\]|\\.)*)'/.exec(cfg)[1].replace(/\\\\/g, '\\'));
for (const h of ['/properties', '/_files/ugd/file.pdf', 'pinned:donate', 'pinned:residents', 'tel:+17194751422', 'mailto:info@greccio.org', 'mailto:Leasing@greccio.org?subject=Interest%20List']) { assert.ok(HREF.test(h), `the editor should allow ${h}`); n++; }
for (const h of ['javascript:alert(1)', 'mailto:x@evil.example', 'mailto:info@greccio.org?subject=Hi&bcc=x@evil.example', 'mailto:info@greccio.org?bcc=x@evil.example', 'mailto:info@greccio.org?subject=Hi there', 'pinned:constructor', 'http://www.greccio.org/']) { assert.equal(HREF.test(h), false, `the editor should refuse ${h}`); n++; }
assert.match(cfg, /name === 'donate' \|\| name === 'residents'\)\) return \{[^}]*pattern: exact\(pinned\[name\]\)/, 'the editor holds Donate and the resident portal to their exact addresses');
assert.equal(localPath('/about'), true); assert.equal(localPath('/about/'), false); assert.equal(localPath('//evil.example'), false);

// The text formatter: raw HTML stops the build, a link must pass the page
// rule, the rest is escaped, and a phone number becomes a tel: link.
const md = (t) => reader('test').md.parse(t);
assert.throws(() => md('<script>alert(1)</script>'), /raw HTML/);
assert.throws(() => line('a <img src=x onerror=alert(1)> b', 'test'), /raw HTML/);
assert.equal(line('a < b & "c"', 'test'), 'a &lt; b &amp; &quot;c&quot;');
assert.throws(() => line('[x](https://evil.example/)', 'test'), /must be/);
assert.throws(() => line('[x](javascript:alert(1))', 'test'), /must be/);
assert.throws(() => line(`[Pay rent](${R})`, 'test'), /must be/, 'the resident portal is written pinned:residents, never by its address');
assert.throws(() => line('[x](mailto:info@greccio.org?subject=Hi&bcc=x@evil.example)', 'test'), /must be/);
assert.throws(() => md('https://evil.example/'), /must be/);
assert.throws(() => md('Look: ![x](https://evil.example/x.png)'), /paragraph of its own/);
assert.equal(line('Call 719-475-1422.', 'test'), 'Call <a class="tel" href="tel:+17194751422">719-475-1422</a>.');
assert.equal(line('Call (719) 475-1422.', 'test'), 'Call <a class="tel" href="tel:+17194751422">(719) 475-1422</a>.');
assert.equal(line('[Donate](pinned:donate "button")', 'test'), `<a class="button" href="${D}">Donate</a>`);
assert.equal(line('[Pay rent](pinned:residents)', 'test'), `<a href="${R}">Pay rent</a>`);
// A lead-in and one link on its own line is that link's line, with the full target (design review D12).
assert.equal(block('Direct: 719-741-2790', 'test'), '<p>Direct: <a class="tel line" href="tel:+17197412790">719-741-2790</a></p>\n');
assert.equal(block('Call 719-741-2790 today.', 'test'), '<p>Call <a class="tel" href="tel:+17197412790">719-741-2790</a> today.</p>\n');
assert.equal(slug('Greccio’s "Story" <b>'), 'greccios-story');
assert.equal(facts('{{office}}', 'test'), '(719) ' + JSON.parse(fs.readFileSync('src/content/settings/site.json', 'utf8')).phone.slice(4));
for (const k of ['{{nope}}', '{{constructor}}', '{{__proto__}}']) assert.throws(() => facts(k, 'test'), /is not a fact/);

// CMS sign-in: off unless the switch, the repository, and both GitHub values are
// set, never on a preview host, and only through a GitHub App, with no classic scope.
const { oauthConfig, noScope, callbackUrl, isDemoHost, pkceVerifier, pkceChallenge, VERIFIER, tokenReach, reachesOnly, STATE_COOKIE, PKCE_COOKIE } = await import('../src/lib/oauth.ts');
const keep = { ...process.env };
const set = (o) => { for (const k of ['CMS_SIGN_IN', 'CMS_REPO', 'CMS_OAUTH_SCOPE', 'GITHUB_CLIENT_ID', 'GITHUB_CLIENT_SECRET']) delete process.env[k]; Object.assign(process.env, o); };
const all = { CMS_SIGN_IN: '1', CMS_REPO: 'example/site', GITHUB_CLIENT_ID: 'id', GITHUB_CLIENT_SECRET: 'secret' };
const site = 'www.greccio.org';
set({}); assert.equal(oauthConfig(site).configured, false, 'sign-in must be off with nothing set');
set({ ...all, CMS_SIGN_IN: '' }); assert.equal(oauthConfig(site).configured, false, 'credentials alone must not switch sign-in on');
set({ ...all, CMS_REPO: '' }); assert.equal(oauthConfig(site).configured, false, 'sign-in must be off without CMS_REPO');
set(all);
for (const h of ['greccio.elf.rolln.ai', 'elf-greccio.vercel.app', 'elf-greccio-abc123-rolln.vercel.app', 'GRECCIO.ELF.ROLLN.AI', 'greccio.elf.rolln.ai:443']) {
  assert.equal(isDemoHost(h), true); assert.equal(oauthConfig(h).configured, false, `sign-in must stay off on ${h}`);
}
assert.equal(oauthConfig(site).configured, true, 'sign-in turns on only with every setting, off the preview hosts');
for (const wide of ['public_repo', 'repo', 'public_repo repo', 'admin:org', 'user', 'workflow']) {
  set({ ...all, CMS_OAUTH_SCOPE: wide }); assert.equal(oauthConfig(site).configured, false, `sign-in must stay off when CMS_OAUTH_SCOPE is "${wide}"`);
}
set({ ...all, CMS_REPO: 'not a repository' }); assert.equal(oauthConfig(site).configured, false, 'CMS_REPO must be owner/name');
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
const origin = `https://${site}`;
assert.equal(callbackUrl(origin), `${origin}/api/callback`);
const began = await start({ url: new URL(`${origin}/api/auth`) });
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
assert.equal(target.projectName, 'elf-greccio');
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

// Greccio's PDFs get one policy, the sandboxed one, and pages never get it (security review S6).
const routing = JSON.parse(fs.readFileSync('routing.json', 'utf8'));
const csp = (p) => routing.headers.filter((h) => new RegExp(`^${h.source}$`).test(p) && h.headers.some((x) => /^content-security-policy$/i.test(x.key))).map((h) => h.headers.find((x) => /^content-security-policy$/i.test(x.key)).value);
for (const pdf of fs.readdirSync('public/_files/ugd').filter((f) => f.endsWith('.pdf'))) {
  const got = [...new Set(csp(`/_files/ugd/${pdf}`))];
  assert.equal(got.length, 1, `${pdf} must get one Content-Security-Policy`); assert.match(got[0], /sandbox/); assert.match(got[0], /default-src 'none'/); n++;
}
for (const p of ['/', '/about', '/post/march-newsletter', '/s/file.pdf']) { assert.ok(csp(p).length && csp(p).every((v) => !/sandbox/.test(v)), `${p} gets the page policy`); n++; }

// The crawl of the old site is kept for reference. It must not keep Facebook
// click IDs (security review S8) or a map key.
const crawl = fs.readdirSync('docs/crawl', { recursive: true }).filter((f) => fs.statSync(`docs/crawl/${f}`).isFile()).map((f) => [f, fs.readFileSync(`docs/crawl/${f}`, 'utf8')]);
const tracked = crawl.filter(([, t]) => /fbclid=|AIza[0-9A-Za-z_-]{30,}/.test(t)).map(([f]) => f);
assert.deepEqual(tracked, [], `docs/crawl still holds a click ID or a map key in: ${tracked.join(', ')}`);
console.log(`check-guards: ${n} cases passed; Donate and the resident portal each go to one exact address, and a swap, a changed path, a query, or a missing placement stops the build; the three live-form links and the three outside forms are each on their own page at their exact address; mail links reach one greccio.org mailbox with at most a subject; raw HTML in a page stops the build; a release to another Vercel project is refused; each PDF gets the one sandboxed policy; CMS sign-in is off on the preview hosts and unless every setting is present, and a whole sign-in against a stand-in for GitHub passes`);
