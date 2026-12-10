// Proves the guards with hostile input, without touching the site's content:
// the Markdown cleaner (src/lib/clean.ts), the link rules (src/lib/links.ts),
// and the CMS sign-in locks (src/lib/oauth.ts). Runs as part of "pnpm build".
//   node scripts/check-clean.mjs
import assert from 'node:assert/strict';
import { clean } from '../src/lib/clean.ts';
import { rules, safeHref } from '../src/lib/links.ts';

const dirty = `<p onclick="x()">Hello <b style="color:red">there</b> <script>alert(1)</script><img src="https://evil.example/x.png" onerror="x()" alt="a">
<a href="javascript:alert(1)">bad</a> <a href="/volunteer" target="_blank" onclick="x()">good</a> <a href="data:text/html,x">data</a></p>
<iframe src="https://evil.example"></iframe><form action="https://evil.example"><input name="q"><button>Go</button></form>
<style>body{display:none}</style><svg onload="x()"><circle/></svg><marquee>moving</marquee><base href="https://evil.example/">
<img src="/photos/a.jpg" alt="ok"><a href="//evil.example">protocol-relative</a><a href=" JAVASCRIPT:alert(1)">spaced</a>`;
const out = clean(dirty);
for (const bad of ['<script', 'onclick', 'onerror', 'onload', 'style=', '<style', '<iframe', '<form', '<input', '<button', '<svg', '<base', '<marquee', 'javascript:', 'JAVASCRIPT:', 'data:', 'evil.example', 'target=']) {
  assert.ok(!out.includes(bad), `the cleaner let "${bad}" through:\n${out}`);
}
for (const good of ['Hello', '<b>there</b>', '<a href="/volunteer">good</a>', '<img src="/photos/a.jpg" alt="ok">', 'moving', 'bad', 'protocol-relative']) {
  assert.ok(out.includes(good), `the cleaner dropped "${good}":\n${out}`);
}

const cases = {
  nav: { ok: ['/volunteer', '/projects#past', '/calendar?week=2'], no: ['https://www.concretecouch.org/donate', '//evil.example', '/\\evil.example', 'javascript:alert(1)', 'volunteer', '', 'mailto:community@concretecouch.org', '/a b'] },
  action: { ok: ['/donate', 'https://campaign.givepikespeak.org/nonprofit/concrete-couch', 'https://www.zeffy.com/en-US/peer-to-peer/couchella', 'mailto:community@concretecouch.org?subject=Build%20the%20Coyote'], no: ['http://www.concretecouch.org/donate', 'https://www.concretecouch.org.evil.example/donate', 'https://evil.example/www.concretecouch.org', 'https://www.concretecouch.org@evil.example/', 'https://www.zeffy.com:8443/x', 'mailto:someone@evil.example', 'javascript:alert(1)', 'data:text/html,x', 'tel:+18554526824'] },
  rsvp: { ok: ['https://www.concretecouch.org/event-details-registration/voluntopia-2026-12-12-10-00'], no: ['/calendar', 'https://tickets.evil.example/x', 'http://www.concretecouch.org/x', 'https://www.google.com/x'] },
  map: { ok: ['https://www.google.com/maps/search/?api=1&query=Concrete+Coyote'], no: ['https://maps.evil.example/', 'https://www.concretecouch.org/'] },
  social: { ok: ['https://www.instagram.com/concretecouch'], no: ['https://instagram.com.evil.example/x', 'https://www.concretecouch.org/'] },
};
let n = 0;
for (const [rule, { ok, no }] of Object.entries(cases)) {
  for (const h of ok) { assert.equal(rules[rule](h), true, `${rule} should allow ${h}`); n++; }
  for (const h of no) { assert.equal(rules[rule](h), false, `${rule} should refuse ${h}`); n++; }
}
for (const h of ['javascript:alert(1)', ' javascript:alert(1)', 'data:text/html,x', 'vbscript:x', '//evil.example', 'file:///etc/passwd']) { assert.equal(safeHref(h), false, `text links should refuse ${h}`); n++; }
for (const h of ['/about', '#dates', 'https://example.org/', 'mailto:a@b.org', 'tel:+18554526824']) { assert.equal(safeHref(h), true, `text links should allow ${h}`); n++; }

// CMS sign-in: off unless the switch, the repository, and both GitHub values are
// set, never on a preview host, and only for the one narrow scope.
const { oauthConfig, scopeAllowed, isDemoHost, OAUTH_SCOPE } = await import('../src/lib/oauth.ts');
const keep = { ...process.env };
const set = (o) => { for (const k of ['CMS_SIGN_IN', 'CMS_REPO', 'GITHUB_CLIENT_ID', 'GITHUB_CLIENT_SECRET']) delete process.env[k]; Object.assign(process.env, o); };
const all = { CMS_SIGN_IN: '1', CMS_REPO: 'example/site', GITHUB_CLIENT_ID: 'id', GITHUB_CLIENT_SECRET: 'secret' };
set({}); assert.equal(oauthConfig('www.concretecouch.org').configured, false, 'sign-in must be off with nothing set');
set({ ...all, CMS_SIGN_IN: '' }); assert.equal(oauthConfig('www.concretecouch.org').configured, false, 'credentials alone must not switch sign-in on');
set({ ...all, CMS_REPO: '' }); assert.equal(oauthConfig('www.concretecouch.org').configured, false, 'sign-in must be off without CMS_REPO');
set(all);
for (const h of ['concretecouch.elf.rolln.ai', 'elf-concretecouch.vercel.app', 'elf-concretecouch-abc123-rolln.vercel.app', 'CONCRETECOUCH.ELF.ROLLN.AI']) {
  assert.equal(isDemoHost(h), true); assert.equal(oauthConfig(h).configured, false, `sign-in must stay off on ${h}`);
}
assert.equal(oauthConfig('www.concretecouch.org').configured, true, 'sign-in turns on only with every setting, off the preview hosts');
assert.equal(oauthConfig('www.concretecouch.org').scope, 'public_repo');
assert.equal(OAUTH_SCOPE, 'public_repo');
for (const sc of ['repo', 'public_repo,repo', 'public_repo workflow', 'admin:org', 'user']) assert.equal(scopeAllowed(sc), false, `a token with scope "${sc}" must be refused`);
for (const sc of ['public_repo', '', undefined]) assert.equal(scopeAllowed(sc), true);
for (const k of Object.keys(all)) delete process.env[k];
Object.assign(process.env, keep);
// The crawl of the old site is kept for reference. It must not republish a
// browser key that was in the old pages' map embeds.
const fs = await import('node:fs');
const keyed = fs.readdirSync('docs/crawl', { recursive: true }).filter((f) => fs.statSync(`docs/crawl/${f}`).isFile())
  .filter((f) => /clientKey=(?!REDACTED)|AIza[0-9A-Za-z_-]{30,}/.test(fs.readFileSync(`docs/crawl/${f}`, 'utf8')));
assert.deepEqual(keyed, [], `docs/crawl still holds a map key. Replace its value with REDACTED in: ${keyed.join(', ')}`);
console.log('check-clean: CMS sign-in stays off without the switch, the repository, and the credentials, and on every preview host');
console.log(`check-clean: the cleaner dropped every active element and attribute, and ${n} link cases passed`);
