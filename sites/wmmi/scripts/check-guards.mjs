// Proves the guards with hostile input, without touching the site's content:
// the link rules (src/lib/links.ts), the text formatter (src/lib/text.ts), the
// Donate rule, the CMS sign-in locks (src/lib/oauth.ts), the release target and
// its settings pull, and the page policy (routing.json). Adapted from the Day 22
// build. Runs as part of "pnpm build". Every outside address below is made up
// on a real host, or on example hosts that resolve nowhere.
//   node scripts/check-guards.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { target, wrongTarget } from './lib/release-target.mjs';
import { pullSettings, strayEnv } from './lib/release-pull.mjs';
import { localPath, mailOk, telOk, fareharborOk, fareharborItem, pinOk, contentWhy, resolve, approvedUrl, refusedHref, pageLink, to, refused, strayLinks, wrongDonate, DONATE_PAGE, DONATE_ONLINE } from '../src/lib/links.ts';
import * as text from '../src/lib/text.ts';
import { line, plain, phoneLink, slug } from '../src/lib/text.ts';
import { selfRedirects, pointsAtItself } from './lib/self-redirect.mjs';
import { privateProblems } from './lib/private-crawl.mjs';
import { priceOk, checkPrices } from '../src/lib/prices.ts';

let n = 0;
const yes = (f, h, why = '') => { assert.equal(f(h), true, `${f.name} should allow ${h} ${why}`); n++; };
const no = (f, h, why = '') => { assert.equal(f(h), false, `${f.name} should refuse ${h} ${why}`); n++; };

// A page on this site, written the way Firespring wrote WMMI's addresses.
for (const h of ['/', '/plan-your-visit/', '/education/school-trips.html', '/research/resources.html#resource-page-stem', '/get-involved/donations.html', '#holiday-hours']) yes(localPath, h);
for (const h of ['//evil.example', '/\\evil.example', '/plan-your-visit', '/Plan-Your-Visit/', 'plan-your-visit/', '/education/school-trips.html/', '/x.html/../y.html', '/a//b.html', 'javascript:alert(1)', 'JaVaScRiPt:alert(1)', 'data:text/html,x', '/x.php', '/x.html?y=1', '', null, 42]) no(localPath, h);
// One mailbox at wmmi.org, and nothing after it.
for (const h of ['mailto:info@wmmi.org', 'mailto:education@wmmi.org', 'mailto:museum.manager@wmmi.org']) yes(mailOk, h);
for (const h of ['mailto:someone@evil.example', 'mailto:info@wmmi.org.evil.example', 'mailto:info@wmmi.org,someone@evil.example', 'mailto:info%40evil.example@wmmi.org', 'mailto:info@wmmi.org?bcc=someone@evil.example', 'mailto:info@wmmi.org?subject=Hi', 'mailto:info@wmmi.org#x', 'mailto:info@wmmi.org%0D%0ABcc:x@evil.example']) no(mailOk, h);
// The museum's phone only.
yes(telOk, 'tel:+17194880880');
for (const h of ['tel:+17194880881', 'tel:7194880880', 'tel:+171948808800', 'tel:911']) no(telOk, h);
// FareHarbor: listed items only, never the storefront, a script, or an embed API.
for (const h of ['https://fareharbor.com/wmmi/items/169719/', 'https://fareharbor.com/embeds/book/wmmi/items/77485/', 'https://fareharbor.com/embeds/book/wmmi/items/116855/?full-items=yes&flow=no', 'https://fareharbor.com/wmmi/items/489803/calendar/']) yes(fareharborOk, h);
for (const h of ['https://fareharbor.com/wmmi/', 'https://fareharbor.com/wmmi/items/999999/', 'http://fareharbor.com/wmmi/items/169719/', 'https://fareharbor.com.evil.example/wmmi/items/169719/', 'https://fareharbor.com/someoneelse/items/169719/', 'https://fareharbor.com/embeds/script/calendar/wmmi/', 'https://fareharbor.com:8443/wmmi/items/169719/', 'https://user:pass@fareharbor.com/wmmi/items/169719/']) no(fareharborOk, h);
// Outside addresses: listed hosts only, https, no sign-in, key, or file address.
for (const h of ['https://signup.e2ma.net/signup/1986604/1923180', 'https://www.youtube.com/watch?v=EXAMPLE0000', 'https://wmmi.org/contact.html', 'https://wmmi.org/file_download/inline/2c1d0990-4b8e-4f6a-9d2e-7a3b5c6d8e9f', 'http://opac.libraryworld.com/', 'https://github.com/rolln-ai/elf', 'https://elf.rolln.ai/']) yes(approvedUrl, h);
for (const h of ['https://crm.bloomerang.co/HostedDonation?ApiKey=pub_EXAMPLE', 'https://bloomerang.co/', 'file:///C:/Users/ExampleProfile/Desktop/example.pdf', 'https://wmmi.org/who-we-are/team.html', 'https://wmmi.org/file_download/inline/not-an-id', 'http://wmmi.org/contact.html', 'http://opac.libraryworld.com/x', 'https://evil.example/', 'https://www.youtube.com.evil.example/', 'https://www.facebook.com:8443/x', 'https://user:pass@www.facebook.com/x', 'https://www.facebook.com/login?token=abc', 'https://example.org/?apikey=x', 'javascript:alert(1)', '']) no(approvedUrl, h);
for (const h of ['https://crm.bloomerang.co/x', 'file:///x', 'https://fareharbor.com/embeds/api/v1/', 'https://x.example/?session_id=1', null]) { assert.equal(refusedHref(h), true, `${h} is refused`); n++; }
// Each action's pin (security review S2): the one FareHarbor item with only its
// listed query options, the one Emma list, the one host. A different item on the
// same host, another list, a lookalike host, and missing or malformed values fail.
for (const [h, item] of [['https://fareharbor.com/wmmi/items/77485/', '77485'], ['https://fareharbor.com/embeds/book/wmmi/items/77488/?full-items=yes&flow=41147', '77488'], ['https://fareharbor.com/wmmi/items/489803/calendar/', '489803']]) { assert.equal(fareharborItem(h), item); n++; }
for (const h of ['https://fareharbor.com/wmmi/items/77485/?ref=x', 'https://fareharbor.com/wmmi/items/77485/?flow=no&full-items=yes', 'https://fareharbor.com/wmmi/items/77485/#x', 'https://fareharbor.com/wmmi/items/77485', 'https://fareharbor.com/WMMI/items/77485/', 'https://fareharbor.com/wmmi/items/77485/x/', 'https://fareharbor.com/embeds/book/wmmi/items/77485/?full-items=yes&flow=no&asn=x', ' https://fareharbor.com/wmmi/items/77485/', '', null, 77485]) { assert.equal(fareharborItem(h), null, `fareharborItem should refuse ${h}`); n++; }
yes((h) => pinOk('tickets', h), 'https://fareharbor.com/wmmi/items/77485/');
yes((h) => pinOk('tickets', h), 'https://fareharbor.com/embeds/book/wmmi/items/77485/?full-items=yes&flow=no');
for (const [k, h] of [['tickets', 'https://fareharbor.com/wmmi/items/77485/../77488/'], ['tickets', 'https://fareharbor.com/wmmi/items/77488/'], ['tickets', 'https://fareharbor.com/wmmi/items/169719/'], ['tickets', 'https://fareharbor.com/wmmi/items/999999/'], ['donateOnline', 'https://fareharbor.com/wmmi/items/77485/'], ['membership', 'https://fareharbor.com/wmmi/items/77485/'], ['lecture', 'https://fareharbor.com/wmmi/items/116855/'], ['newsletter', 'https://signup.e2ma.net/signup/1986604/9999999'], ['newsletter', 'https://signup.e2ma.net/signup/1986604/1923180?x=1'], ['newsletter', 'http://signup.e2ma.net/signup/1986604/1923180'], ['facebook', 'https://www.facebook.com.evil.example/WMMI'], ['facebook', 'https://m.facebook.com/WMMI'], ['facebook', 'https://www.facebook.com/x#y'], ['tickets', ''], ['tickets', null], ['tickets', 'not a link'], ['nosuchkey', 'https://fareharbor.com/wmmi/items/77485/']]) { no((h2) => pinOk(k, h2), h, `as ${k}`); }
// The page-words rule: a known kind first, then the field's own destination.
for (const [h, page] of [['/plan-your-visit/', undefined], ['#holiday-hours', undefined], ['mailto:info@wmmi.org', undefined], ['tel:+17194880880', undefined], ['https://www.youtube.com/watch?v=EXAMPLE0000', undefined], ['https://wmmi.org/contact.html', '/contact.html'], ['https://wmmi.org/file_download/inline/2c1d0990-4b8e-4f6a-9d2e-7a3b5c6d8e9f', '/research/archives-guides-collections-listings.html']]) { assert.equal(contentWhy(h, page), null, `contentWhy should allow ${h}`); n++; }
for (const [h, page] of [[undefined], [''], [42], ['plan-your-visit/'], ['/no-such-page.html'], ['/plan-your-visit'], ['//evil.example/'], ['javascript:alert(1)'], ['data:text/html,x'], ['ftp://wmmi.org/'], ['map'], ['?x=1'], ['https://fareharbor.com/wmmi/items/77485/'], ['https://signup.e2ma.net/signup/1986604/1923180'], ['https://wmmi.org/contact.html', '/plan-your-visit/'], ['https://wmmi.org/contact.html'], ['https://wmmi.org/file_download/inline/2c1d0990-4b8e-4f6a-9d2e-7a3b5c6d8e9f', '/'], ['https://evil.example/'], ['mailto:someone@evil.example'], ['tel:911']]) { assert.notEqual(contentWhy(h, page), null, `contentWhy should refuse ${h} on ${page}`); n++; }
// A cutover build (INDEXABLE=1) links no form to its own page and no file on the departing host (S7).
process.env.INDEXABLE = '1';
for (const [h, page] of [['https://wmmi.org/contact.html', '/contact.html'], ['https://wmmi.org/file_download/inline/2c1d0990-4b8e-4f6a-9d2e-7a3b5c6d8e9f', '/research/archives-guides-collections-listings.html']]) { assert.match(contentWhy(h, page) ?? '', /cutover/, `a cutover build should refuse ${h}`); n++; }
delete process.env.INDEXABLE;
// site:<key> fills in the pinned setting; anything else names no pin.
assert.equal(resolve('site:tickets', 'test'), 'https://fareharbor.com/wmmi/items/77485/'); n++;
for (const raw of ['site:', 'site:nosuch', 'site:__proto__', 'site:toString', 'SITE:tickets', 'site:tickets ', '', null, 7, 'https://fareharbor.com/wmmi/items/77488/']) { assert.throws(() => resolve(raw, 'test', '/'), /names no pinned link|is not allowed/, `resolve should refuse ${raw}`); n++; }

// Prices (security review S9): a dollar amount or the approved free label only.
for (const p of ['Free', '$0', '$7', '$14', '$45', '$12.50', '$1200']) yes(priceOk, p);
for (const p of ['See desk', 'free', 'FREE', '14', '$14 ', ' $14', '$14.5', '$014', '$14,00', '$12-14', '$14 or so', '<b>$14</b>', '$', '$12345', '', null, 14]) no(priceOk, p);
checkPrices(); n++;
assert.throws(() => checkPrices([['visit.json: admission.rows[0] (test)', 'See desk']]), /must be a dollar amount/); n++;

// The page rule, and its error message.
for (const h of ['/', 'mailto:info@wmmi.org', 'tel:+17194880880', 'https://fareharbor.com/wmmi/items/169719/']) yes(pageLink, h);
assert.throws(() => to('https://evil.example/', 'test'), /is not allowed/); n++;
// The FareHarbor donation item belongs on the Donate page only; every Donate button goes to the Donate page.
assert.equal(refused(DONATE_ONLINE, DONATE_PAGE), null);
assert.match(refused(DONATE_ONLINE, '/'), /Donate page only/);
assert.match(refused('https://crm.bloomerang.co/HostedDonation?ApiKey=pub_EXAMPLE', DONATE_PAGE), /refused/);
assert.equal(strayLinks(`<a href="${DONATE_ONLINE}">x</a>`, DONATE_PAGE).length, 0);
assert.equal(strayLinks(`<a href="${DONATE_ONLINE}">x</a>`, '/plan-your-visit/').length, 1);
assert.equal(strayLinks('<a href="https://evil.example/">x</a><a href="file:///C:/x.pdf">y</a><a href="javascript:alert(1)">z</a>', '/').length, 3);
n += 6;
const d = (words, href) => `<a class="btn" href="${href}">${words}</a>`;
assert.deepEqual(wrongDonate(d('Donate', DONATE_PAGE)), []);
for (const o of [DONATE_ONLINE, 'https://crm.bloomerang.co/HostedDonation?ApiKey=pub_EXAMPLE', '/get-involved/', `${DONATE_PAGE}#x`, '/get-involved/donations.html/']) { assert.ok(wrongDonate(d('Donate', DONATE_PAGE) + d('Donate', o)).length, `Donate must not go to ${o}`); assert.ok(wrongDonate(d('DONATE NOW', o) + d('Donate', DONATE_PAGE)).length); n += 2; }
assert.ok(wrongDonate(d('Read more', '/')).length, 'every page must hold a Donate link to the Donate page'); n += 2;

// No content file names Bloomerang or a file:/// path, and the private volunteer page is quoted nowhere.
const content = fs.readdirSync('src', { recursive: true }).filter((f) => /\.(json|md|astro|ts)$/.test(f)).map((f) => [f, fs.readFileSync(`src/${f}`, 'utf8')]);
for (const [f, t] of content) { assert.ok(!/bloomerang\.co|file:\/\/\//i.test(t.replace(/"refused": \[[^\]]*\]/, '')) || f.endsWith('links.ts') || f.endsWith('link-hosts.json'), `${f} names Bloomerang or a file:/// path`); assert.ok(!/education-volunteer/.test(t), `${f} names the private volunteer page`); n += 2; }

// The text formatter: anything that looks like HTML is set as text, a link must
// pass the page rule, the museum's phone and wmmi.org mailboxes become links,
// and any other phone number stays text.
assert.equal(line('a <script>alert(1)</script> b', 'test'), 'a &lt;script&gt;alert(1)&lt;/script&gt; b');
assert.equal(line('a <img src=x onerror=alert(1)> b', 'test'), 'a &lt;img src=x onerror=alert(1)&gt; b');
assert.equal(line('a < b & "c"', 'test'), 'a &lt; b &amp; &quot;c&quot;');
assert.throws(() => line('[x](https://evil.example/)', 'test'), /is not allowed/);
assert.throws(() => line('[x](javascript:alert)', 'test'), /is not allowed/);
assert.ok(!line('[x](javascript:alert(1))', 'test').includes('<a'), 'an address with brackets in it is never read as a link');
assert.throws(() => line('[Give](https://crm.bloomerang.co/HostedDonation?ApiKey=pub_EXAMPLE)', 'test'), /is not allowed/);
assert.throws(() => line('[x](mailto:info@wmmi.org?bcc=x@evil.example)', 'test'), /is not allowed/);
assert.throws(() => line('[x](/plan-your-visit)', 'test'), /is not allowed/, 'a folder is written with its slash');
assert.equal(line('[Plan your visit](/plan-your-visit/)', 'test'), '<a href="/plan-your-visit/">Plan your visit</a>');
assert.equal(line('[x"><script>](/)', 'test'), '<a href="/">x&quot;&gt;&lt;script&gt;</a>');
assert.equal(line('Call {phone}.', 'test'), 'Call <a class="tel" data-call="copy" href="tel:+17194880880">(719) 488-0880</a>.', 'the phone fills in from the setting');
assert.throws(() => line('Call 719-488-0880.', 'test'), /Write \{phone\}/, 'the museum\'s number written by hand stops the build (S8)');
assert.equal(line('Call (303) 555-0100.', 'test'), 'Call <span class="num">(303) 555-0100</span>.', 'another number is never dialed');
assert.equal(line('Email info@wmmi.org today', 'test'), 'Email <a class="mail" href="mailto:info@wmmi.org">info@wmmi.org</a> today');
assert.equal(line('Email someone@evil.example', 'test'), 'Email someone@evil.example');
assert.equal(line('x@wmmi.org.evil.example', 'test'), 'x@wmmi.org.evil.example');
assert.equal(slug('Hours, Tours & Location: "Our" <b>'), 'hours-tours-and-location-our-b');
assert.equal(phoneLink('(303) 555-0100'), '<span class="num">(303) 555-0100</span>');
n += 19;
assert.equal(plain('<b>Jan 9</b> &amp; &lt;i&gt;'), '&lt;b&gt;Jan 9&lt;/b&gt; &amp;amp; &amp;lt;i&amp;gt;');
assert.equal(plain('<img src=x onerror=alert(1)>'), '&lt;img src=x onerror=alert(1)&gt;');
assert.equal(plain('[x](/)'), '[x](/)', 'plain words never make a link');
assert.equal(plain('"><a href="https://evil.example/">x</a>'), '&quot;&gt;&lt;a href=&quot;https://evil.example/&quot;&gt;x&lt;/a&gt;');
assert.throws(() => line(42, 'test'), /expected words/);
assert.equal(text.whole, undefined);
n += 6;

// Redirects: every one goes to a page on this site by path, one hop, never to
// the home page, and none can point at itself, on the demo hosts or on wmmi.org.
{
  const { redirects } = JSON.parse(fs.readFileSync('routing.json', 'utf8'));
  for (const r of redirects) { assert.ok(localPath(r.destination), `${r.source} goes to ${r.destination}, which is not a page on this site`); assert.notEqual(r.destination, '/', `${r.source} must not redirect to the home page`); n += 2; }
  const dests = new Set(redirects.map((r) => r.destination.split('#')[0]));
  for (const r of redirects) assert.ok(![...dests].some((x) => new RegExp(`^${r.source.replace('{/}?', '/?')}$`).test(x)), `${r.source} is itself a redirect destination (two hops)`);
  for (const host of ['https://wmmi.elf.rolln.ai', 'https://elf-wmmi.vercel.app', 'https://wmmi.org', 'https://www.wmmi.org']) { assert.deepEqual(selfRedirects(redirects, host), [], `no loop on ${host}`); n++; }
  assert.equal(selfRedirects([{ source: '/c{/}?', destination: 'https://wmmi.org/c/' }], 'https://www.wmmi.org').length, 1, 'the apex and a trailing slash are the same address');
  assert.equal(pointsAtItself('https://wmmi.org', '/x.html', 'https://www.wmmi.org/x.html'), true);
  assert.equal(pointsAtItself('https://wmmi.elf.rolln.ai', '/x.html', 'https://wmmi.org/x.html'), false);
  n += 3;
}

const cfg = fs.readFileSync('src/pages/admin/config.yml.ts', 'utf8');
// CMS sign-in: off unless the switch, the repository, and both GitHub values are
// set, never on a preview host, and only through a GitHub App, with no classic scope.
const { oauthConfig, noScope, callbackUrl, isDemoHost, pkceVerifier, pkceChallenge, VERIFIER, tokenReach, reachesOnly, STATE_COOKIE, PKCE_COOKIE } = await import('../src/lib/oauth.ts');
const keep = { ...process.env };
const set = (o) => { for (const k of ['CMS_SIGN_IN', 'CMS_REPO', 'CMS_OAUTH_SCOPE', 'GITHUB_CLIENT_ID', 'GITHUB_CLIENT_SECRET']) delete process.env[k]; Object.assign(process.env, o); };
const all = { CMS_SIGN_IN: '1', CMS_REPO: 'example/site', GITHUB_CLIENT_ID: 'id', GITHUB_CLIENT_SECRET: 'secret' };
const site = 'wmmi.org';
set({}); assert.equal(oauthConfig(site).configured, false, 'sign-in must be off with nothing set');
set({ ...all, CMS_SIGN_IN: '' }); assert.equal(oauthConfig(site).configured, false, 'credentials alone must not switch sign-in on');
set({ ...all, CMS_REPO: '' }); assert.equal(oauthConfig(site).configured, false, 'sign-in must be off without CMS_REPO');
set(all);
for (const h of ['wmmi.elf.rolln.ai', 'elf-wmmi.vercel.app', 'elf-wmmi-abc123-rolln.vercel.app', 'WMMI.ELF.ROLLN.AI', 'wmmi.elf.rolln.ai:443']) {
  assert.equal(isDemoHost(h), true); assert.equal(oauthConfig(h).configured, false, `sign-in must stay off on ${h}`); n += 2;
}
for (const h of ['wmmi.org', 'www.wmmi.org', 'elf.rolln.ai.evil.example', 'vercel.app.evil.example']) { assert.equal(isDemoHost(h), false, `${h} is not a preview host`); n++; }
assert.equal(oauthConfig(site).configured, true, 'sign-in turns on only with every setting, off the preview hosts');
for (const wide of ['public_repo', 'repo', 'public_repo repo', 'admin:org', 'user', 'workflow']) {
  set({ ...all, CMS_OAUTH_SCOPE: wide }); assert.equal(oauthConfig(site).configured, false, `sign-in must stay off when CMS_OAUTH_SCOPE is "${wide}"`); n++;
}
set({ ...all, CMS_REPO: 'not a repository' }); assert.equal(oauthConfig(site).configured, false, 'CMS_REPO must be owner/name');
for (const sc of ['public_repo', 'repo', 'public_repo,repo', 'public_repo workflow', 'admin:org', 'user']) { assert.equal(noScope(sc), false, `a token with scope "${sc}" must be refused`); n++; }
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
n += 8;
// One whole sign-in against a stand-in for GitHub: the callback address sent at
// the start and the one sent with the code are the same, character for character.
set(all);
const { GET: start } = await import('../src/pages/api/auth.ts');
const { GET: finish } = await import('../src/pages/api/callback.ts');
const origin = `https://${site}`;
assert.equal(callbackUrl(origin), `${origin}/api/callback`, 'the callback is the handler\'s own path, written as this site writes every path, with no slash at the end');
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
n += 12;
// The CMS, the callback, and the App registration in HANDOFF.md all use the
// handlers' real paths, with no slash, so no sign-in step starts with a redirect.
for (const f of ['HANDOFF.md', '.env.example']) assert.ok(!/\/api\/(auth|callback)\//.test(fs.readFileSync(f, 'utf8')), `${f} must give the sign-in addresses with no slash at the end`);
assert.match(fs.readFileSync('HANDOFF.md', 'utf8'), /https:\/\/wmmi\.org\/api\/callback(?![\/\w])/, 'HANDOFF.md must give the callback address');
assert.match(cfg, /auth_endpoint: AUTH_PATH\.slice\(1\)/, 'the CMS starts sign-in at the handler\'s own path');
n += 4;
for (const k of [...Object.keys(all), 'CMS_OAUTH_SCOPE']) delete process.env[k];
Object.assign(process.env, keep);

// A release goes to one Vercel project. The release script runs here in a
// folder linked to another one, and must stop before it pulls or deploys.
assert.equal(target.projectName, 'elf-wmmi');
assert.equal(wrongTarget(target), null);
assert.match(wrongTarget({ ...target, projectId: 'prj_another' }), /the project is prj_another/);
assert.match(wrongTarget({ ...target, orgId: 'team_another' }), /the team is team_another/);
assert.ok(wrongTarget({}) && wrongTarget(), 'a folder with no IDs must be refused');
n += 5;
const elsewhere = fs.mkdtempSync(path.join(os.tmpdir(), 'release-'));
fs.mkdirSync(`${elsewhere}/.vercel`);
fs.writeFileSync(`${elsewhere}/astro.config.mjs`, '');
for (const wrong of [{ projectId: 'prj_another' }, { orgId: 'team_another' }]) {
  fs.writeFileSync(`${elsewhere}/.vercel/project.json`, JSON.stringify({ ...target, ...wrong }));
  // An empty PATH: if the script got as far as git or vercel, it would fail in another way.
  const r = spawnSync(process.execPath, [path.resolve('scripts/release.mjs')], { cwd: elsewhere, encoding: 'utf8', env: { PATH: '' } });
  assert.equal(r.status, 1); assert.match(r.stderr, /linked to the wrong place/); n += 2;
}
fs.rmSync(elsewhere, { recursive: true });

// The release's settings pull runs in a throwaway folder, tried here with a
// stand-in for "vercel pull" and dummy values.
{
  const dir0 = fs.mkdtempSync(path.join(os.tmpdir(), 'release-pull-'));
  fs.mkdirSync(`${dir0}/.vercel`);
  fs.writeFileSync(`${dir0}/.vercel/project.json`, JSON.stringify({ ...target }));
  fs.writeFileSync(`${dir0}/.env.example`, 'SITE_URL=\n');
  const pulled = (dir) => {
    assert.notEqual(path.resolve(dir), path.resolve(dir0), 'the pull must not run in the site folder');
    fs.writeFileSync(`${dir}/.vercel/project.json`, JSON.stringify({ ...target, settings: { nodeVersion: '24.x' } }));
    fs.writeFileSync(`${dir}/.vercel/.env.production.local`, 'GITHUB_CLIENT_SECRET=dummy-value\n');
    fs.writeFileSync(`${dir}/.env.local`, 'GITHUB_CLIENT_SECRET=dummy-value\n');
  };
  let used = '';
  pullSettings(dir0, (dir) => { used = dir; pulled(dir); });
  assert.equal(JSON.parse(fs.readFileSync(`${dir0}/.vercel/project.json`, 'utf8')).settings.nodeVersion, '24.x', 'the pulled settings come back');
  assert.deepEqual(strayEnv(dir0), [], 'no pulled value lands in the site folder'); n++;
  assert.ok(!fs.existsSync(used), 'the throwaway folder is gone after a pull'); n++;
  assert.throws(() => pullSettings(dir0, (dir) => { used = dir; fs.writeFileSync(`${dir}/.env.local`, 'X=dummy\n'); throw new Error('network down'); }), /network down/);
  assert.ok(!fs.existsSync(used), 'the throwaway folder is gone after a failed pull'); assert.deepEqual(strayEnv(dir0), []); n++;
  assert.throws(() => pullSettings(dir0, (dir) => { used = dir; fs.rmSync(`${dir}/.vercel/project.json`); }), /no .vercel\/project.json/); assert.ok(!fs.existsSync(used)); n++;
  for (const f of ['.env.local', '.vercel/.env.production.local']) {
    fs.writeFileSync(`${dir0}/${f}`, 'SITE_URL=someone-else\n');
    let ran = false;
    assert.throws(() => pullSettings(dir0, () => { ran = true; }), /in the way/, `an existing ${f} stops the release`);
    assert.equal(ran, false, 'nothing is pulled beside an existing .env file');
    assert.equal(fs.readFileSync(`${dir0}/${f}`, 'utf8'), 'SITE_URL=someone-else\n', 'and it is left as it was'); n++;
    fs.rmSync(`${dir0}/${f}`);
  }
  fs.rmSync(dir0, { recursive: true });
}

// The page policy covers every path, the no-slash pages included.
const routing = JSON.parse(fs.readFileSync('routing.json', 'utf8'));
const csp = (p) => routing.headers.filter((h) => new RegExp(`^${h.source}$`).test(p) && h.headers.some((x) => /^content-security-policy$/i.test(x.key))).map((h) => h.headers.find((x) => /^content-security-policy$/i.test(x.key)).value);
for (const p of ['/', '/welcome.html', '/plan-your-visit/', '/plan-your-visit/exhibits.html', '/admin/', '/gone/']) { assert.ok(csp(p).length && csp(p).every((v) => /default-src 'self'/.test(v) && /frame-ancestors 'none'/.test(v)), `${p} gets the page policy`); n++; }

// The crawl of the old site is kept for reference. It must not keep Facebook
// click IDs, Mailchimp click IDs, or a map key.
const crawl = fs.readdirSync('docs/crawl', { recursive: true }).filter((f) => fs.statSync(`docs/crawl/${f}`).isFile()).map((f) => [f, fs.readFileSync(`docs/crawl/${f}`, 'utf8')]);
const tracked = crawl.filter(([, t]) => /(?:fbclid|gclid|msclkid|mc_cid|mc_eid)(?:=|%3D|%253D)(?!REDACTED)|l\.facebook\.com\/l\.php|AIza[0-9A-Za-z_-]{30,}/.test(t)).map(([f]) => f);
assert.deepEqual(tracked, [], `docs/crawl still holds a click ID or a map key in: ${tracked.join(', ')}`);

// The private volunteer page (security review S1): the crawl keeps its routing
// record only. First a made-up crawl, with made-up event paths and labels, so the
// guard is known to bite; then the real one.
{
  const P = 'https://wmmi.org/education/education-volunteer.html';
  const ok = [
    ['_sitemap.json', JSON.stringify({ urls: [{ url: 'https://wmmi.org/', lastmod: 'x' }, { url: P, lastmod: 'x' }] })],
    ['_index.json', JSON.stringify([{ url: P, finalUrl: P, status: 200, file: 'page--education--education-volunteer.md', title: 'Not kept', h1: '', words: 0, forms: [], embeds: [], note: 'Not kept: private.' }])],
    ['_links.json', JSON.stringify({ [P]: [], 'https://wmmi.org/education/': [{ href: P, text: 'Volunteers' }] })],
    ['_images.json', JSON.stringify([{ src: 'https://example.invalid/logo.png', pages: ['https://wmmi.org/', P] }])],
    ['page--education--education-volunteer.md', 'Source: ' + P + '\n\nNot kept. Private.'],
  ];
  assert.deepEqual(privateProblems(ok), [], 'the routing record alone passes'); n++;
  const swap = (name, text) => ok.map(([f, t]) => [f, f === name ? text : t]);
  const bad = [
    ['an event link kept on the page', swap('_links.json', JSON.stringify({ [P]: [{ href: 'https://example.invalid/booking/EXAMPLE-1', text: 'Example School, Grade 9' }] }))],
    ['a page under it in the links', swap('_links.json', JSON.stringify({ 'https://wmmi.org/education/education-volunteer/example-event.html': [] }))],
    ['a link from a public page to a page under it', swap('_links.json', JSON.stringify({ 'https://wmmi.org/': [{ href: '/education/education-volunteer/example-group-7.html', text: 'Example group' }] }))],
    ['a title in its index record', swap('_index.json', JSON.stringify([{ url: P, finalUrl: P, title: 'Example Bookings', h1: '', words: 0, forms: [], embeds: [] }]))],
    ['words in its index record', swap('_index.json', JSON.stringify([{ url: P, finalUrl: P, title: 'Not kept', h1: '', words: 412, forms: [], embeds: [] }]))],
    ['a form in its index record', swap('_index.json', JSON.stringify([{ url: P, finalUrl: P, title: 'Not kept', h1: '', words: 0, forms: [{ action: 'https://example.invalid/f' }], embeds: [] }]))],
    ['an extra field in its index record', swap('_index.json', JSON.stringify([{ url: P, finalUrl: P, title: 'Not kept', h1: '', words: 0, forms: [], embeds: [], events: ['Example School'] }]))],
    ['an index record under it', swap('_index.json', JSON.stringify([{ url: 'https://wmmi.org/education/education-volunteer/example.html', title: 'Not kept', words: 0 }]))],
    ['a sitemap address under it', swap('_sitemap.json', JSON.stringify({ urls: [{ url: 'https://wmmi.org/education/education-volunteer/example.html' }] }))],
    ['an image only it shows', swap('_images.json', JSON.stringify([{ src: 'https://example.invalid/group.jpg', alt: 'Example group', pages: [P] }]))],
    ['its text kept', swap('page--education--education-volunteer.md', 'Source: ' + P + '\n\nExample School, Grade 9, booked for an example date. '.repeat(30))],
    ['another file naming it', [...ok, ['full-text/page--education.txt', 'See https://wmmi.org/education/education-volunteer.html?group=example']]],
  ];
  for (const [why, files] of bad) { assert.ok(privateProblems(files).length, `the private page guard should catch ${why}`); n++; }
  const real = privateProblems(crawl);
  assert.deepEqual(real, [], `docs/crawl keeps more than the private page's routing record:\n${real.join('\n')}`); n++;
}
console.log(`check-guards: ${n} cases passed; the crawl keeps only the private volunteer page's routing record; links go only to pages here, one wmmi.org mailbox, the museum's phone, listed FareHarbor items, or listed hosts, and Bloomerang, file:/// paths, keys, and sign-in links are refused; every Donate link goes to the Donate page, and the FareHarbor donation item sits on that page only; HTML in the words is set as text, and only the museum's number is dialed; every redirect is one hop to a page here; a release to another Vercel project is refused, and its settings pull runs in a throwaway folder; CMS sign-in is off on the preview hosts and unless every setting is present, and a whole sign-in against a stand-in for GitHub passes`);
