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
import { rules, pinned, videoId, localPath, resolve, giftFund, strayLinks } from '../src/lib/links.ts';
import { inline } from '../src/lib/text.ts';

const hosts = JSON.parse(fs.readFileSync('src/lib/link-hosts.json', 'utf8'));
const D = pinned.giving, G = pinned.coloradoGives;
const { forms: { named: forms }, giftFunds: { named: funds }, wishLists: { named: lists }, docs: { named: docs } } = hosts;
const unlisted = 'https://docs.google.com/forms/d/e/1FAIpQLSomeone-Elses-Form/viewform';
const drive = 'https://drive.google.com/file/d/1SVZFK87myBjS_yRpvm7hIFhBIpUtQSsT/view';
const cases = {
  giving: { ok: [D], no: [G, funds['share-the-magic'].address, D + '?x=1', ` ${D}`, D.replace('https', 'http'), 'https://secure.lglforms.com/form_engine/s/someone-elses-form', 'https://secure.lglforms.com.evil.example/form_engine/s/XaiWLgpZUvD-0X71SkJe6A', 'javascript:alert(1)', ''] },
  coloradoGives: { ok: [G], no: [D, 'https://www.coloradogives.org/organization/SomeoneElse', 'https://www.coloradogives.org/'] },
  document: { ok: [drive], no: [unlisted, 'https://docs.google.com/document/d/1qqo85wg0E2vBy85xrAlkyL3XORwIVr7bv02pq27E6Vw/edit', `${drive}?usp=sharing`, drive.replace('/view', '/edit'), drive.replace('/file/', '/../forms/'), 'https://drive.google.com/drive/folders/1SVZFK87myBjS_yRpvm7hIFhBIpUtQSsT', 'https://drive.google.com.evil.example/file/d/1SVZFK87myBjS_yRpvm7hIFhBIpUtQSsT/view', drive.replace('https', 'http'), drive.replace('drive.', 'user@drive.'), drive.replace('.com/', '.com:8443/')] },
  social: { ok: ['https://www.facebook.com/lapuentehome', 'https://x.com/lapuentehome'], no: ['https://facebook.com.evil.example/x', 'https://www.lapuentehome.org/'] },
  site: { ok: ['https://www.lapuentehome.org', 'https://www.lapuentehome.org/programs/crisis-prevention'], no: ['https://www.lapuentehome.org.evil.example', 'http://www.lapuentehome.org'] },
  page: {
    ok: ['/get-help', '/programs/crisis-prevention#request', 'mailto:giving@lapuente.net', 'tel:+17195895909', D, G, drive, 'newsletter:latest', ...Object.keys(forms).map((k) => `form:${k}`), ...Object.keys(lists).map((k) => `wishlist:${k}`), ...Object.keys(docs).map((k) => `doc:${k}`), 'https://www.indeed.com/cmp/La-Puente-Inc./jobs', 'https://doh.colorado.gov/hctc'],
    no: ['//evil.example', '/\\evil.example', 'javascript:alert(1)', 'JaVaScRiPt:alert(1)', 'data:text/html,x', 'http://www.lapuentehome.org/', 'https://evil.example/', 'mailto:someone@evil.example', 'tel:5551234', 'get-help', '#top', 'https://www.paypal.com/donate',
      // forms, funds, wish lists, and documents: by name only, and only the names on the list
      unlisted, 'HTTPS://DOCS.GOOGLE.COM/forms/d/e/x/viewform', 'https://docs.google.com//forms/d/e/x/viewform', 'https://docs.google.com/%66orms/d/e/x/viewform', 'https://docs.google.com/a/x/forms/d/e/x/viewform', 'https://forms.gle/x',
      'https://secure.lglforms.com/form_engine/s/not-listed', 'https://form.jotform.com/999', 'https://www.amazon.com/dp/B000000000', 'https://www.amazon.com/registries/gl/guest-view/AAAAAAAAAAAA',
      forms.volunteer.address, funds['share-the-magic'].address, lists.vegi.address,
      'form:not-listed', 'form:constructor', 'form:__proto__', 'wishlist:volunteer', 'doc:volunteer', 'newsletter:oldest', 'fund:share-the-magic'],
  },
};
let n = 0;
for (const [rule, { ok, no }] of Object.entries(cases)) {
  for (const h of ok) { assert.equal(rules[rule](h), true, `${rule} should allow ${h}`); n++; }
  for (const h of no) { assert.equal(rules[rule](h), false, `${rule} should refuse ${h}`); n++; }
}
// One list of outside destinations. Every entry says where it belongs, a form or
// a fund has its own address, and nothing that takes money is listed as a form.
const formsAndFunds = [...Object.values(forms), ...Object.values(funds)].map((e) => e.address);
assert.equal(new Set([...formsAndFunds, D, G]).size, formsAndFunds.length + 2, 'two forms or funds share an address');
for (const [name, e] of Object.entries({ ...forms, ...funds, ...lists, ...docs })) assert.ok(/^https:\/\//.test(e.address) && e.on.length && e.on.every((p) => p.startsWith('/')), `${name} needs an address and the pages it belongs on`);
for (const e of Object.values(lists)) assert.match(e.address, /^https:\/\/www\.amazon\.com\/registries\/gl\/guest-view\/[A-Z0-9]{8,16}$/);
assert.equal(giftFund('share-the-magic'), funds['share-the-magic'].address);
for (const id of ['another-event', 'constructor']) assert.throws(() => giftFund(id), /no gift fund is listed/);
// The address is written once. A change to it follows into every copy.
const before = forms.volunteer.address;
assert.ok(inline('[a](form:volunteer)').includes(before));
linkHosts.forms.named.volunteer.address = 'https://docs.google.com/forms/d/e/new/viewform';
assert.equal(resolve('form:volunteer'), 'https://docs.google.com/forms/d/e/new/viewform');
assert.equal(inline('[a](form:volunteer)'), '<a class="solo" href="https://docs.google.com/forms/d/e/new/viewform">a</a>');
linkHosts.forms.named.volunteer.address = before;
const content = fs.readdirSync('src/content', { recursive: true }).filter((f) => f.endsWith('.json')).map((f) => [f, fs.readFileSync(`src/content/${f}`, 'utf8')]);
for (const [f, text] of content) for (const e of [...Object.values(forms), ...Object.values(funds), ...Object.values(lists)]) assert.ok(!text.includes(e.address), `${f} repeats ${e.address}. Use its name from src/lib/link-hosts.json.`);
// The finished pages: each address on the pages it is listed for, and no other.
const a = (href) => `<p><a href="${href}">x</a></p>`;
const page = (href, path, id) => strayLinks(id ? `<section class="section" id="${id}">${a(href)}</section>` : a(href), path).length === 0;
for (const [spot, href, want] of [
  ['/volunteer-careers/community-volunteers', forms.volunteer.address, true],
  ['/event/community-christmas-party', forms['christmas-party-volunteers'].address, true],
  ['/event/community-thanksgiving-meal', forms['christmas-party-volunteers'].address, false], // one event's form on the other
  ['/americorps/americorps-application', forms['host-site'].address, false], // one application for the other
  ['/about-us/book-a-tour', forms.presentation.address, false],
  ['/event/share-the-magic', funds['share-the-magic'].address, true],
  ['/event/share-the-magic', funds['thanksgiving-box-drive'].address, false], // one event's fund on the other
  ['/donate', funds['share-the-magic'].address, false],
  ['/programs/vegi', lists.vegi.address, true],
  ['/programs/vegi', lists.rethreads.address, false], // another program's wish list
  ['/support-us/in-kind-donations#pals', lists['pals-childrens-program'].address, true],
  ['/support-us/in-kind-donations#pals', lists.vegi.address, false], // the right page, the wrong part
  ['/support-us/in-kind-donations', lists.vegi.address, false],
  ['/donate', D, true], ['/donate', G, true], ['/', drive, true],
  ['/', unlisted, false], ['/', 'https://www.amazon.com/dp/B000000000', false], ['/', 'https://evil.example/', false], ['/', `${D}&amp;x=1`, false],
]) {
  const [path, id] = spot.split('#');
  assert.equal(page(href, path, id), want, `${href} on ${spot} should be ${want ? 'allowed' : 'refused'}`); n++;
}
assert.equal(videoId('LxSZelucXqY'), true); assert.equal(videoId('LxSZelucXqY"><script>'), false); assert.equal(videoId(''), false);
assert.equal(localPath('/about-us'), true); assert.equal(localPath('//evil.example'), false);

// The text formatter: everything is escaped, a link must pass the page rule,
// and a phone number or lapuente.net address becomes a tel: or mailto: link.
assert.equal(inline('<script>alert(1)</script> & "x"'), '&lt;script&gt;alert(1)&lt;/script&gt; &amp; &quot;x&quot;');
assert.equal(inline('[Donate](/donate)'), '<a class="solo" href="/donate">Donate</a>');
assert.equal(inline('[Donate](/donate) now'), '<a href="/donate">Donate</a> now');
assert.throws(() => inline('[x](https://evil.example/)'), /must be/);
assert.throws(() => inline('[x](javascript:alert(1))'), /must be/);
assert.equal(inline('Call 719-589-5909 ex. 222.'), 'Call <a href="tel:+17195895909">719-589-5909</a> ex. 222.');
assert.equal(inline('Email giving@lapuente.net.'), 'Email <a href="mailto:giving@lapuente.net">giving@lapuente.net</a>.');
assert.equal(inline('**bold** <b>'), '<strong>bold</strong> &lt;b&gt;');

// CMS sign-in: off unless the switch, the repository, and both GitHub values are
// set, never on a preview host, and only with one of the two narrow scopes.
const { oauthConfig, oauthScope, scopeAllowed, isDemoHost, SCOPES, pkceVerifier, pkceChallenge, VERIFIER, tokenReach, reachesOnly } = await import('../src/lib/oauth.ts');
const keep = { ...process.env };
const set = (o) => { for (const k of ['CMS_SIGN_IN', 'CMS_REPO', 'CMS_OAUTH_SCOPE', 'GITHUB_CLIENT_ID', 'GITHUB_CLIENT_SECRET']) delete process.env[k]; Object.assign(process.env, o); };
const all = { CMS_SIGN_IN: '1', CMS_REPO: 'example/site', GITHUB_CLIENT_ID: 'id', GITHUB_CLIENT_SECRET: 'secret' };
set({}); assert.equal(oauthConfig('lapuentehome.org').configured, false, 'sign-in must be off with nothing set');
set({ ...all, CMS_SIGN_IN: '' }); assert.equal(oauthConfig('lapuentehome.org').configured, false, 'credentials alone must not switch sign-in on');
set({ ...all, CMS_REPO: '' }); assert.equal(oauthConfig('lapuentehome.org').configured, false, 'sign-in must be off without CMS_REPO');
set(all);
for (const h of ['lapuente.elf.rolln.ai', 'elf-lapuente.vercel.app', 'elf-lapuente-abc123-rolln.vercel.app', 'LAPUENTE.ELF.ROLLN.AI']) {
  assert.equal(isDemoHost(h), true); assert.equal(oauthConfig(h).configured, false, `sign-in must stay off on ${h}`);
}
assert.equal(oauthConfig('lapuentehome.org').configured, true, 'sign-in turns on only with every setting, off the preview hosts');
// The scope: nothing (a GitHub App, the default) or public_repo. Never "repo".
assert.deepEqual([...SCOPES], ['', 'public_repo']);
assert.equal(oauthScope(), '', 'with no setting the scope is empty: a GitHub App');
assert.equal(oauthConfig('lapuentehome.org').scope, '');
set({ ...all, CMS_OAUTH_SCOPE: 'public_repo' }); assert.equal(oauthConfig('lapuentehome.org').scope, 'public_repo'); assert.equal(oauthConfig('lapuentehome.org').configured, true);
for (const wide of ['repo', 'public_repo repo', 'admin:org', 'user', 'workflow']) {
  set({ ...all, CMS_OAUTH_SCOPE: wide }); assert.equal(oauthConfig('lapuentehome.org').configured, false, `sign-in must stay off when CMS_OAUTH_SCOPE is "${wide}"`);
}
set({ ...all, CMS_REPO: 'not a repository' }); assert.equal(oauthConfig('lapuentehome.org').configured, false, 'CMS_REPO must be owner/name');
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
console.log(`check-guards: ${n} link cases passed; the Donate and Colorado Gives links are pinned and cannot be swapped; forms, gift funds, wish lists, and documents are held to their listed names, addresses, and pages; page text is escaped; a release to another Vercel project is refused; CMS sign-in is off on the preview hosts and unless every setting is present`);
