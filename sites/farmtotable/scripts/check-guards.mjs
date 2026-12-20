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
import { pullSettings, strayEnv } from './lib/release-pull.mjs';
import { rules, pinned, fixed, forms, slots, placed, fixedLink, localPath, mailOk, resolve, strayLinks, wrongFixed, wrongPlaced, wrongSlots } from '../src/lib/links.ts';
import { reader, line, block, facts, slug } from '../src/lib/text.ts';

const D = pinned.donate;
const C = pinned.campaign, O = pinned.organization, V = pinned.volunteer;
const live = Object.values(fixed).map((f) => f.address);
const formAt = Object.values(forms).map((f) => f.address);
const cases = {
  donate: { ok: [D], no: ['https://www.coloradogives.org/organization/Other', `${D}?mode=edit`, `${D}/`, `${D}&x=1`, ` ${D}`, D.replace('https', 'http'), D.replace('www.coloradogives.org', 'www.coloradogives.org.evil.example'), 'https://secure.givelively.org/donate/farm', 'javascript:alert(1)', ''] },
  // The campaign, the organization page, and volunteer sign-up are pinned, path and query and all.
  campaign: { ok: [C], no: [`${C}/`, `${C}?x=1`, C.replace('https', 'http'), 'https://www.coloradogives.org/story/other', D, ''] },
  organization: { ok: [O], no: [`${O}/`, 'https://www.coloradogives.org/organization/Other', O.replace('www.coloradogives.org', 'www.coloradogives.org.evil.example'), ''] },
  volunteer: { ok: [V], no: [V.replace('121250', '121251'), `${V}&next=https://evil.example/`, V.replace('https', 'http'), 'https://www.chaffeevolunteers.org/', 'https://evil.chaffeevolunteers.org/agency/detail/?agency_id=121250', ''] },
  social: { ok: ['https://www.facebook.com/nonprofitfarm/', 'https://www.instagram.com/colorado_farm_to_table/'], no: ['https://facebook.com.evil.example/x', 'https://www.coloradofarmtotable.org/', 'http://www.facebook.com/nonprofitfarm/'] },
  media: { ok: ['https://www.youtube.com/watch?v=lfCxg-lF_SA'], no: ['https://www.youtube.com.evil.example/', 'http://www.youtube.com/'] },
  page: {
    ok: ['/', '/about', '/post/t-j-needs-a-new-tractor', '/blog/categories/harvest', '/about#vision', '#top', '/_files/ugd/5c9309_ffb265bba8e14e36a9116e8dfaf66daa.pdf', 'mailto:info@coloradofarmtotable.org', 'mailto:info@coloradofarmtotable.org?subject=How%20can%20we%20help%3F', 'tel:+17192072209', 'pinned:donate', 'pinned:campaign', 'pinned:organization', 'pinned:volunteer', 'https://www.facebook.com/nonprofitfarm/', 'https://www.themountainmail.com/', ...formAt],
    no: ['//evil.example', '/\\evil.example', '/properties/', 'javascript:alert(1)', 'JaVaScRiPt:alert(1)', 'data:text/html,x', 'http://www.coloradofarmtotable.org/', 'https://evil.example/', 'about', '/about/', 'tel:5551234', 'tel:+171920722099',
      'pinned:constructor', 'pinned:__proto__', 'pinned:', 'fixed:newsletter', 'constructor:name',
      // Mail goes to one mailbox at coloradofarmtotable.org, with at most a subject.
      'mailto:someone@evil.example', 'mailto:info@coloradofarmtotable.org.evil.example', 'mailto:info@coloradofarmtotable.org,someone@evil.example', 'mailto:info%40evil.example@coloradofarmtotable.org',
      'mailto:info@coloradofarmtotable.org?bcc=someone@evil.example', 'mailto:info@coloradofarmtotable.org?cc=someone@evil.example', 'mailto:info@coloradofarmtotable.org?body=x', 'mailto:info@coloradofarmtotable.org?to=someone@evil.example',
      'mailto:info@coloradofarmtotable.org?subject=Hi&bcc=someone@evil.example', 'mailto:info@coloradofarmtotable.org?subject=a&subject=b', 'mailto:info@coloradofarmtotable.org?subject=Hi%0D%0ABcc:%20someone@evil.example', 'mailto:info@coloradofarmtotable.org?subject=Hi%0Abcc=x',
      'mailto:info@coloradofarmtotable.org?subject=Interest List', 'mailto:info@coloradofarmtotable.org?Subject=Hi', 'mailto:info@coloradofarmtotable.org?subject=%E0%A4%A', 'mailto:info@coloradofarmtotable.org#x',
      // Donate and the other pinned addresses are written by name, never by address, and the live pages are not an editor's to write.
      D, C, O, V, ...live,
      // An outside form is its exact saved address, and no other form on the same host (S3).
      ...formAt.map((f) => `${f}?usp=sf_link`), 'https://forms.gle/AnotherForm1234', 'https://docs.google.com/forms/d/e/1FAIpQLSdOtherFormOtherFormOtherFormOtherForm/viewform', 'https://docs.google.com/forms/', 'https://form.jotform.com/123'],
  },
};
let n = 0;
for (const [rule, { ok, no }] of Object.entries(cases)) {
  for (const h of ok) { assert.equal(rules[rule](h), true, `${rule} should allow ${h}`); n++; }
  for (const h of no) { assert.equal(rules[rule](h), false, `${rule} should refuse ${h}`); n++; }
}
assert.equal(mailOk('mailto:info@coloradofarmtotable.org?subject=Interest%20List'), true);
assert.equal(mailOk('mailto:info@coloradofarmtotable.org?subject='), true);
// No content file writes a fixed address, a pinned address, or a form address outside its link.
const content = fs.readdirSync('src/content', { recursive: true }).filter((f) => /\.(json|md)$/.test(f) && f !== 'settings/site.json').map((f) => [f, fs.readFileSync(`src/content/${f}`, 'utf8')]);
const whole = (text, a) => text.includes(`(${a})`) || text.includes(`(${a} `) || text.includes(`"${a}"`);
for (const [f, text] of content) for (const a of [...live, D, C, O, V]) assert.ok(!whole(text, a), `${f} repeats ${a}. Write pinned:donate, pinned:campaign, pinned:organization, or pinned:volunteer, or leave the live pages to their templates.`);
// The finished pages: each fixed address and form on its own page, and no other.
const own = (o) => Object.values(o).filter((f) => f.page !== '*');
for (const f of [...own(fixed), ...own(forms)]) {
  for (const [page, want] of [[f.page, true], ['/', false], ['/about', false], ['/post/t-j-needs-a-new-tractor', false]]) {
    assert.equal(strayLinks(`<p><a href="${f.address}">x</a></p>`, page).length === 0, want, `${f.address} on ${page} should be ${want ? 'allowed' : 'refused'}`); n++;
  }
}
for (const [page, href, want] of [['/newsletter-signup', fixed.newsletter.address, true], ['/about', fixed.newsletter.address, false], ['/', D, true], ['/', C, true], ['/', V, true], ['/', 'https://evil.example/', false], ['/', 'https://www.coloradofarmtotable.org/about', false], ['/', 'https://docs.google.com/forms/d/e/x/viewform', false]]) {
  assert.equal(strayLinks(`<p><a href="${href}">x</a></p>`, page).length === 0, want, `${href} on ${page} should be ${want ? 'allowed' : 'refused'}`); n++;
}

// Every Donate, Donate Now, Harvest Circle, and sign-up link goes to its one address, on every page, or the build stops.
const a = (words, href) => `<a class="button" href="${href}">${words}</a>`;
const head = a('Donate', D);
const others = [...live, ...formAt, 'https://evil.example/', '/members-and-partners', 'https://www.coloradogives.org/organization/Other', `${V}&x=1`, 'https://www.chaffeevolunteers.org/'];
for (const s of slots) for (const w of s.words) {
  assert.deepEqual(wrongSlots(head + a(w, resolve(s.goes))), [], w); n++;
  for (const o of others) { assert.ok(wrongSlots(head + a(w, o)).length, `"${w}" must not go to ${o}`); n++; }
  // Words are matched whole, so an icon's hidden label or a change of case cannot slip past.
  assert.ok(wrongSlots(head + a(w.toUpperCase(), 'https://evil.example/')).length, `"${w.toUpperCase()}" must not go elsewhere`); n++;
}
assert.equal(wrongSlots(a('Read more', '/about')).length, 1, 'every page must hold a Donate button');
assert.equal(wrongSlots(head + a('Read more', D)).length, 1, 'only words listed for it may go to Colorado Gives');
assert.equal(wrongSlots(head + a('Sign up', V)).length, 1, 'only words listed for it may go to volunteer sign-up');
n += 3;
// Every placement: a page that holds what "placed" asks passes; one missing,
// swapped, or changed link stops the build.
const pages = ['/', '/about', ...Object.keys(placed).filter((p) => p !== '*')];
for (const page of pages) {
  // The header holds what "*" asks; the main content holds the page's own entry (security review S5).
  const top = Object.entries(placed['*']).flatMap(([w, k]) => Array.from({ length: k }, () => [w, resolve(slots.find((s) => s.words.includes(w)).goes), 'top']));
  const body = Object.entries(placed[page] ?? {}).flatMap(([w, k]) => Array.from({ length: k }, () => [w, resolve(slots.find((s) => s.words.includes(w)).goes), 'main']));
  const links = [...top, ...body];
  const html = (skip, swap) => {
    const put = (where) => links.map(([w, h, at], i) => (at !== where ? '' : i === skip ? swap ?? '' : a(w, h))).join('');
    return `<header>${put('top')}</header><main>${put('main')}</main>`;
  };
  assert.deepEqual([...wrongSlots(html()), ...wrongPlaced(html(), page)], [], page); n++;
  links.forEach(([w, h, at], i) => {
    // A header link is missed only when the whole page falls short; a body link always is.
    const short = at === 'main' || links.filter(([x], j) => x === w && j !== i).length < placed['*'][w];
    if (short) assert.ok(wrongPlaced(html(i), page).length, `${page} without its link ${i + 1} ("${w}") must be refused`);
    for (const o of ['https://evil.example/', `${h}#x`, '/members-and-partners']) assert.ok((!short || wrongPlaced(html(i, a(w, o)), page).length) && wrongSlots(html(i, a(w, o))).length, `${page}: "${w}" must not go to ${o}`);
    n += 4;
    // The same link in the header or footer does not stand in for a body link that is gone.
    if (at === 'main') { assert.ok(wrongPlaced(html(i).replace('</header>', `${a(w, h)}</header>`) + `<footer>${a(w, h)}</footer>`, page).length, `${page}: a header or footer "${w}" must not stand in for the body's`); n++; }
  });
}

// The fixed links: the page that holds one must hold it, at its one address. A
// swap, a page without it, the same words beside it going elsewhere, and a copy
// on another page all stop the build.
assert.deepEqual(Object.keys(fixed).sort(), ['board', 'contact', 'newsletter']);
const fix = (name, href, words = name) => `<a href="${href}" data-fixed="${name}">${words}</a>`;
const footer = '';
for (const [name, f] of Object.entries(fixed)) {
  const home = f.page === '*' ? '/about' : f.page;
  const mine = fix(name, f.address);
  const rest = '';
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
assert.deepEqual(Object.keys(forms).sort(), []);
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
for (const h of ['/about', '/_files/ugd/file.pdf', 'pinned:donate', 'pinned:campaign', 'pinned:organization', 'pinned:volunteer', 'tel:+17192072209', 'mailto:info@coloradofarmtotable.org', 'mailto:info@coloradofarmtotable.org?subject=How%20can%20we%20help%3F']) { assert.ok(HREF.test(h), `the editor should allow ${h}`); n++; }
for (const h of ['javascript:alert(1)', 'mailto:x@evil.example', 'mailto:info@coloradofarmtotable.org?subject=Hi&bcc=x@evil.example', 'mailto:info@coloradofarmtotable.org?bcc=x@evil.example', 'mailto:info@coloradofarmtotable.org?subject=Hi there', 'pinned:constructor', 'pinned:residents', 'http://www.coloradofarmtotable.org/']) { assert.equal(HREF.test(h), false, `the editor should refuse ${h}`); n++; }
assert.match(cfg, /Object\.hasOwn\(pinned, name\)\) return \{[^}]*pattern: exact\(pinned\[name as keyof typeof pinned\]\)/, 'the editor holds every pinned address to its exact value');
assert.equal(localPath('/about'), true); assert.equal(localPath('/about/'), false); assert.equal(localPath('//evil.example'), false);

// The text formatter: raw HTML stops the build, a link must pass the page
// rule, the rest is escaped, and a phone number becomes a tel: link.
const md = (t) => reader('test').md.parse(t);
assert.throws(() => md('<script>alert(1)</script>'), /raw HTML/);
assert.throws(() => line('a <img src=x onerror=alert(1)> b', 'test'), /raw HTML/);
assert.equal(line('a < b & "c"', 'test'), 'a &lt; b &amp; &quot;c&quot;');
assert.throws(() => line('[x](https://evil.example/)', 'test'), /must be/);
assert.throws(() => line('[x](javascript:alert(1))', 'test'), /must be/);
assert.throws(() => line(`[Apply Here](${V})`, 'test'), /must be/, 'volunteer sign-up is written pinned:volunteer, never by its address');
assert.throws(() => line('[x](mailto:info@coloradofarmtotable.org?subject=Hi&bcc=x@evil.example)', 'test'), /must be/);
assert.throws(() => md('https://evil.example/'), /must be/);
assert.throws(() => md('Look: ![x](https://evil.example/x.png)'), /paragraph of its own/);
assert.equal(line('Call 719-207-2209.', 'test'), 'Call <a class="tel" href="tel:+17192072209">719-207-2209</a>.');
assert.equal(line('Call (719) 207-2209.', 'test'), 'Call <a class="tel" href="tel:+17192072209">(719) 207-2209</a>.');
// A button that leaves the site carries the arrow, as in a page head (D15); one to a page here does not.
assert.equal(line('[Donate](pinned:donate "button")', 'test'), `<a class="button" href="${D}">Donate <svg aria-hidden="true"><use href="#out" /></svg></a>`);
assert.equal(line('[Volunteer](/volunteer "button")', 'test'), '<a class="button" href="/volunteer">Volunteer</a>');
assert.equal(line('[Apply Here](pinned:volunteer)', 'test'), `<a href="${V}">Apply Here</a>`);
assert.equal(line('Visit www.coloradofarmtotable.org today.', 'test'), 'Visit www.coloradofarmtotable.org today.', 'the site’s own address in the words stays text');
assert.equal(line('Visit www.themountainmail.com today.', 'test'), 'Visit <a href="https://www.themountainmail.com">www.themountainmail.com</a> today.', 'a bare www address is linked over https');
// A lead-in and one link on its own line is that link's line, with the full target (design review D12).
assert.equal(block('Phone: 719-207-2209', 'test'), '<p>Phone: <a class="tel line" href="tel:+17192072209">719-207-2209</a></p>\n');
assert.equal(block('Call 719-207-2209 today.', 'test'), '<p>Call <a class="tel" href="tel:+17192072209">719-207-2209</a> today.</p>\n');
assert.equal(slug('T.J.’s "Tractor" <b>'), 't-j-s-tractor');
assert.equal(facts('{{phone}}', 'test'), '(719) ' + JSON.parse(fs.readFileSync('src/content/settings/site.json', 'utf8')).phone.slice(4));
for (const k of ['{{nope}}', '{{constructor}}', '{{__proto__}}']) assert.throws(() => facts(k, 'test'), /is not a fact/);

// CMS sign-in: off unless the switch, the repository, and both GitHub values are
// set, never on a preview host, and only through a GitHub App, with no classic scope.
const { oauthConfig, noScope, callbackUrl, isDemoHost, pkceVerifier, pkceChallenge, VERIFIER, tokenReach, reachesOnly, STATE_COOKIE, PKCE_COOKIE } = await import('../src/lib/oauth.ts');
const keep = { ...process.env };
const set = (o) => { for (const k of ['CMS_SIGN_IN', 'CMS_REPO', 'CMS_OAUTH_SCOPE', 'GITHUB_CLIENT_ID', 'GITHUB_CLIENT_SECRET']) delete process.env[k]; Object.assign(process.env, o); };
const all = { CMS_SIGN_IN: '1', CMS_REPO: 'example/site', GITHUB_CLIENT_ID: 'id', GITHUB_CLIENT_SECRET: 'secret' };
const site = 'www.coloradofarmtotable.org';
set({}); assert.equal(oauthConfig(site).configured, false, 'sign-in must be off with nothing set');
set({ ...all, CMS_SIGN_IN: '' }); assert.equal(oauthConfig(site).configured, false, 'credentials alone must not switch sign-in on');
set({ ...all, CMS_REPO: '' }); assert.equal(oauthConfig(site).configured, false, 'sign-in must be off without CMS_REPO');
set(all);
for (const h of ['farmtotable.elf.rolln.ai', 'elf-farmtotable.vercel.app', 'elf-farmtotable-abc123-rolln.vercel.app', 'FARMTOTABLE.ELF.ROLLN.AI', 'farmtotable.elf.rolln.ai:443']) {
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
assert.equal(target.projectName, 'elf-farmtotable');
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

// The release's settings pull runs in a throwaway folder (security review S7),
// tried here with a stand-in for "vercel pull" and dummy values.
{
  const site = fs.mkdtempSync(path.join(os.tmpdir(), 'release-pull-'));
  fs.mkdirSync(`${site}/.vercel`);
  fs.writeFileSync(`${site}/.vercel/project.json`, JSON.stringify({ ...target }));
  fs.writeFileSync(`${site}/.env.example`, 'SITE_URL=\n');
  const pulled = (dir) => {
    assert.notEqual(path.resolve(dir), path.resolve(site), 'the pull must not run in the site folder');
    fs.writeFileSync(`${dir}/.vercel/project.json`, JSON.stringify({ ...target, settings: { nodeVersion: '24.x' } }));
    fs.writeFileSync(`${dir}/.vercel/.env.production.local`, 'GITHUB_CLIENT_SECRET=dummy-value\n');
    fs.writeFileSync(`${dir}/.env.local`, 'GITHUB_CLIENT_SECRET=dummy-value\n');
  };
  let used = '';
  pullSettings(site, (dir) => { used = dir; pulled(dir); });
  assert.equal(JSON.parse(fs.readFileSync(`${site}/.vercel/project.json`, 'utf8')).settings.nodeVersion, '24.x', 'the pulled settings come back');
  assert.deepEqual(strayEnv(site), [], 'no pulled value lands in the site folder'); n++;
  assert.ok(!fs.existsSync(used), 'the throwaway folder is gone after a pull'); n++;
  assert.throws(() => pullSettings(site, (dir) => { used = dir; fs.writeFileSync(`${dir}/.env.local`, 'X=dummy\n'); throw new Error('network down'); }), /network down/);
  assert.ok(!fs.existsSync(used), 'the throwaway folder is gone after a failed pull'); assert.deepEqual(strayEnv(site), []); n++;
  assert.throws(() => pullSettings(site, (dir) => { used = dir; fs.rmSync(`${dir}/.vercel/project.json`); }), /no .vercel\/project.json/); assert.ok(!fs.existsSync(used)); n++;
  for (const f of ['.env.local', '.vercel/.env.production.local']) {
    fs.writeFileSync(`${site}/${f}`, 'SITE_URL=someone-else\n');
    let ran = false;
    assert.throws(() => pullSettings(site, () => { ran = true; }), /in the way/, `an existing ${f} stops the release`);
    assert.equal(ran, false, 'nothing is pulled beside an existing .env file');
    assert.equal(fs.readFileSync(`${site}/${f}`, 'utf8'), 'SITE_URL=someone-else\n', 'and it is left as it was'); n++;
    fs.rmSync(`${site}/${f}`);
  }
  fs.rmSync(site, { recursive: true });
}

// CFTT's PDFs get one policy, the sandboxed one, and pages never get it (security review S6).
const routing = JSON.parse(fs.readFileSync('routing.json', 'utf8'));
const csp = (p) => routing.headers.filter((h) => new RegExp(`^${h.source}$`).test(p) && h.headers.some((x) => /^content-security-policy$/i.test(x.key))).map((h) => h.headers.find((x) => /^content-security-policy$/i.test(x.key)).value);
for (const pdf of fs.readdirSync('public/_files/ugd').filter((f) => f.endsWith('.pdf'))) {
  const got = [...new Set(csp(`/_files/ugd/${pdf}`))];
  assert.equal(got.length, 1, `${pdf} must get one Content-Security-Policy`); assert.match(got[0], /sandbox/); assert.match(got[0], /default-src 'none'/); n++;
}
for (const p of ['/', '/about', '/post/t-j-needs-a-new-tractor', '/s/file.pdf']) { assert.ok(csp(p).length && csp(p).every((v) => !/sandbox/.test(v)), `${p} gets the page policy`); n++; }

// The crawl of the old site is kept for reference. It must not keep Facebook
// click IDs, Mailchimp click IDs, or a map key.
const crawl = fs.readdirSync('docs/crawl', { recursive: true }).filter((f) => fs.statSync(`docs/crawl/${f}`).isFile()).map((f) => [f, fs.readFileSync(`docs/crawl/${f}`, 'utf8')]);
const tracked = crawl.filter(([, t]) => /(?:fbclid|gclid|msclkid|mc_cid|mc_eid)(?:=|%3D|%253D)(?!REDACTED)|l\.facebook\.com\/l\.php|AIza[0-9A-Za-z_-]{30,}/.test(t)).map(([f]) => f);
assert.deepEqual(tracked, [], `docs/crawl still holds a click ID or a map key in: ${tracked.join(', ')}`);
console.log(`check-guards: ${n} cases passed; Donate, the tractor campaign, the Harvest Circle, and volunteer sign-up each go to one exact address, and a swap, a changed path, a query, or a missing placement stops the build; the three live-form links are each on their own page at their exact address; mail links reach one coloradofarmtotable.org mailbox with at most a subject; raw HTML in a page stops the build; a release to another Vercel project is refused, and its settings pull runs in a throwaway folder that is deleted even when the pull fails, with an existing .env file stopping it; each PDF gets the one sandboxed policy; CMS sign-in is off on the preview hosts and unless every setting is present, and a whole sign-in against a stand-in for GitHub passes`);
