// Proves the guards with hostile input, without touching the site's content:
// the link rules (src/lib/links.ts), the text formatter (src/lib/text.ts), the
// CMS sign-in locks (src/lib/oauth.ts), the release target and its settings
// pull, and the page policy (routing.json). Adapted from the Day 18 and Day 21
// builds. Runs as part of "pnpm build".
//   node scripts/check-guards.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { target, wrongTarget } from './lib/release-target.mjs';
import { pullSettings, strayEnv } from './lib/release-pull.mjs';
import { rules, pinned, fixed, documents, slots, placed, required, fixedLink, localPath, mailOk, telOk, resolve, strayLinks, wrongFixed, wrongPlaced, wrongRequired, wrongSlots, filing } from '../src/lib/links.ts';
import * as text from '../src/lib/text.ts';
import { line, plain, phoneLink, head as heading, slug } from '../src/lib/text.ts';
import { calendarDate, fill, spell } from '../src/lib/facts.ts';
import { selfRedirects, pointsAtItself } from './lib/self-redirect.mjs';

const D = pinned.donate;
const live = Object.values(fixed).map((f) => f.address);
const JOB = documents.find((d) => /a2015006148f47d9900d08b8aec60bc2/.test(d));
const F990 = 'https://www.bikestogether.org/_files/ugd/a5dbb0_2099_Form-990_EXAMPLE.pdf';
const cases = {
  donate: { ok: [D], no: ['https://www.coloradogives.org/organization/someoneelse', `${D}?amount=50`, `${D}/`, D.slice(0, -1), `${D}#x`, ` ${D}`, D.replace('https', 'http'), D.replace('www.coloradogives.org', 'www.coloradogives.org.evil.example'), 'https://www.bikestogether.org/donate', 'javascript:alert(1)', ''] },
  social: { ok: ['https://www.instagram.com/bikes.together/', 'https://www.facebook.com/BikesTogether'], no: ['https://www.instagram.com.evil.example/x', 'https://www.bikestogether.org/', 'http://www.facebook.com/BikesTogether', 'https://user:pass@www.facebook.com/x', 'https://www.facebook.com:8443/x'] },
  partners: { ok: ['https://www.peopleforbikes.org/', 'https://bikestreets.com/place/shops/bikes-together-denver-1089-osage-st'], no: ['https://evil.example/', 'https://bikestreets.com.evil.example/'] },
  document: { ok: documents, no: [F990, `${documents[0]}?x=1`, documents[0].replace('https', 'http'), 'https://www.bikestogether.org/_files/ugd/a5dbb0_00000000000000000000000000000000.pdf'] },
  page: {
    ok: ['/', '/about', '/services', '/learn#classes', '#top', '/product-page/4-part-bicycle-mechanics-gift', 'mailto:info@bikestogether.org', 'mailto:molly@bikestogether.org?subject=Mechanics%20class', 'tel:+17204038757', 'pinned:donate', 'https://www.instagram.com/bikes.together/', 'https://denverite.com/', ...documents],
    no: ['//evil.example', '/\\evil.example', '/about/', '/About', 'about', 'javascript:alert(1)', 'JaVaScRiPt:alert(1)', 'data:text/html,x', 'http://www.bikestogether.org/', 'https://evil.example/', 'tel:4038757', 'tel:+172040387570', 'tel:911x',
      'pinned:constructor', 'pinned:__proto__', 'pinned:', 'pinned:volunteer', 'fixed:voucher', 'constructor:name',
      // A tax filing is never linked, wherever it is.
      F990, 'https://www.bikestogether.org/_files/ugd/Example-Schedule-B.pdf', 'https://www.bikestogether.org/_files/ugd/tax-return-2099.pdf',
      // The old site's pages are not linked: this site has them. A PDF not listed is not linked either.
      'https://www.bikestogether.org/about', 'https://bikestogether.org/services', 'https://www.bikestogether.org/_files/ugd/a5dbb0_ffffffffffffffffffffffffffffffff.pdf',
      // Private files nobody here has opened.
      'https://drive.google.com/file/d/EXAMPLE-not-a-real-file-id/view', 'https://docs.google.com/forms/d/e/x/viewform', 'https://form.jotform.com/123',
      // Mail goes to one mailbox at bikestogether.org, with at most a subject.
      'mailto:someone@evil.example', 'mailto:info@bikestogether.org.evil.example', 'mailto:info@bikestogether.org,someone@evil.example', 'mailto:info%40evil.example@bikestogether.org',
      'mailto:info@bikestogether.org?bcc=someone@evil.example', 'mailto:info@bikestogether.org?cc=someone@evil.example', 'mailto:info@bikestogether.org?body=x',
      'mailto:info@bikestogether.org?subject=Hi&bcc=someone@evil.example', 'mailto:info@bikestogether.org?subject=a&subject=b', 'mailto:info@bikestogether.org?subject=Hi%0D%0ABcc:%20someone@evil.example',
      'mailto:info@bikestogether.org?subject=Hi there', 'mailto:info@bikestogether.org#x',
      // Donate is written by name, never by address, and the live pages are not an editor's to write.
      D, ...live],
  },
};
let n = 0;
for (const [rule, { ok, no }] of Object.entries(cases)) {
  for (const h of ok) { assert.equal(rules[rule](h), true, `${rule} should allow ${h}`); n++; }
  for (const h of no) { assert.equal(rules[rule](h), false, `${rule} should refuse ${h}`); n++; }
}
for (const h of [F990, 'https://example.org/Form-990.pdf', '/files/990', 'https://x.example/8879-EO.pdf', 'https://x.example/schedule_b.pdf']) { assert.equal(filing(h), true, `${h} is a filing`); n++; }
// Wix names a file by a hex hash, and the job posting's hash holds "990" by chance: it is not a filing.
assert.ok(JOB, 'the job posting PDF is listed'); assert.equal(filing(JOB), false, 'a hash that holds 990 is not a filing'); n += 2;
assert.equal(mailOk('mailto:info@bikestogether.org?subject=Interest%20List'), true);
assert.equal(telOk('tel:+17204038757'), true); assert.equal(telOk('tel:+1720403875'), false); n += 3;
assert.equal(localPath('/about'), true); assert.equal(localPath('/about/'), false); assert.equal(localPath('//evil.example'), false); n += 3;

// No content file writes the Donate address or a fixed address, and none names a filing PDF.
const content = fs.readdirSync('src/content', { recursive: true }).filter((f) => /\.(json|md)$/.test(f) && f !== path.join('settings', 'site.json')).map((f) => [f, fs.readFileSync(`src/content/${f}`, 'utf8')]);
const whole = (text, a) => text.includes(`(${a})`) || text.includes(`(${a} `) || text.includes(`"${a}"`);
for (const [f, text] of content) for (const a of [...live, D]) { assert.ok(!whole(text, a), `${f} repeats ${a}. Write pinned:donate, or leave the live pages to their templates.`); n++; }
for (const [f, text] of content) for (const pdf of text.match(/[^\s"()]+\.pdf\b/gi) ?? []) { assert.ok(!filing(pdf), `${f} names a filing PDF: ${pdf}`); n++; }

// The finished pages: the voucher link on its own page, and no other; the newsletter link everywhere; a filing nowhere.
const V = fixed.voucher;
for (const [page, want] of [[V.page, true], ['/', false], ['/about', false], ['/learn', false]]) {
  assert.equal(strayLinks(`<p><a href="${V.address}">x</a></p>`, page).length === 0, want, `${V.address} on ${page} should be ${want ? 'allowed' : 'refused'}`); n++;
}
for (const [page, href, want] of [['/about', fixed.newsletter.address, true], ['/', D, true], ['/', JOB, true], ['/', F990, false], ['/about', F990, false], ['/', 'https://evil.example/', false], ['/', 'https://www.bikestogether.org/about', false], ['/', 'https://docs.google.com/forms/d/e/x/viewform', false]]) {
  assert.equal(strayLinks(`<p><a href="${href}">x</a></p>`, page).length === 0, want, `${href} on ${page} should be ${want ? 'allowed' : 'refused'}`); n++;
}

// Every Donate link goes to its one address, on every page, or the build stops.
const a = (words, href) => `<a class="btn" href="${href}">${words}</a>`;
const top = a('Donate', D);
const others = [...live, 'https://evil.example/', '/donate', 'https://www.coloradogives.org/organization/someoneelse', `${D}?x=1`, `${D}/`];
for (const s of slots) for (const w of s.words) {
  assert.deepEqual(wrongSlots(top + a(w, resolve(s.goes))), [], w); n++;
  for (const o of others) { assert.ok(wrongSlots(top + a(w, o)).length, `"${w}" must not go to ${o}`); n++; }
  assert.ok(wrongSlots(top + a(w.toUpperCase(), 'https://evil.example/')).length, `"${w.toUpperCase()}" must not go elsewhere`); n++;
}
assert.equal(wrongSlots(a('Read more', '/about')).length, 1, 'every page must hold a Donate button');
assert.equal(wrongSlots(top + a('Read more', D)).length, 1, 'only words listed for it may go to Colorado Gives');
n += 2;
// Every placement: a page that holds what "placed" asks passes; one missing,
// swapped, or changed link stops the build.
const pages = ['/', '/about', ...Object.keys(placed).filter((p) => p !== '*' && p !== '/')];
for (const page of pages) {
  const inTop = Object.entries(placed['*']).flatMap(([w, k]) => Array.from({ length: k }, () => [w, resolve(slots.find((s) => s.words.includes(w)).goes), 'top']));
  const inBody = Object.entries(placed[page] ?? {}).flatMap(([w, k]) => Array.from({ length: k }, () => [w, resolve(slots.find((s) => s.words.includes(w)).goes), 'main']));
  const links = [...inTop, ...inBody];
  const html = (skip, swap) => {
    const put = (where) => links.map(([w, h, at], i) => (at !== where ? '' : i === skip ? swap ?? '' : a(w, h))).join('');
    return `<header>${put('top')}</header><main>${put('main')}</main>`;
  };
  assert.deepEqual([...wrongSlots(html()), ...wrongPlaced(html(), page)], [], page); n++;
  links.forEach(([w, h, at], i) => {
    const short = at === 'main' || links.filter(([x], j) => x === w && j !== i).length < placed['*'][w];
    if (short) assert.ok(wrongPlaced(html(i), page).length, `${page} without its link ${i + 1} ("${w}") must be refused`);
    for (const o of ['https://evil.example/', `${h}#x`, '/donate']) assert.ok((!short || wrongPlaced(html(i, a(w, o)), page).length) && wrongSlots(html(i, a(w, o))).length, `${page}: "${w}" must not go to ${o}`);
    n += 4;
    if (at === 'main') { assert.ok(wrongPlaced(html(i).replace('</header>', `${a(w, h)}</header>`) + `<footer>${a(w, h)}</footer>`, page).length, `${page}: a header or footer "${w}" must not stand in for the body's`); n++; }
  });
}

// Required actions by page and section: each must be in its own section, with
// its words, to its address. Missing, moved to another section, sent
// elsewhere, or only in the header or footer, it stops the build.
assert.ok(required.length >= 6, 'the required actions are listed');
for (const p of ['/', '/services', '/donate', '/move', '/engage-with-us']) assert.ok(required.some((r) => r.page === p), `${p} has required actions`);
assert.ok(required.some((r) => r.page === '/' && r.goes === 'tel:+17204038757'), 'the home page call link is required');
for (const page of new Set(required.map((r) => r.page))) {
  const mine = required.filter((r) => r.page === page);
  const secs = [...new Set(mine.map((r) => r.section))];
  const build = (skip = -1, swap = null, elsewhere = false) => `<header>${mine.map((r) => `<a href="${resolve(r.goes)}">${r.words}</a>`).join('')}</header><main>${secs.map((sec) => `<section ${sec.endsWith('-h') || sec === 'page-title' ? 'aria-labelledby' : 'id'}="${sec}"><h2>x</h2>${mine.map((r, i) => (r.section !== sec || i === skip ? '' : `<a href="${swap && i === swap.i ? swap.to : resolve(r.goes)}">${r.words}</a>`.repeat(r.count ?? 1))).join('')}</section>`).join('')}${elsewhere ? '<section id="elsewhere">' + mine.map((r) => `<a href="${resolve(r.goes)}">${r.words}</a>`).join('') + '</section>' : ''}</main><footer>${mine.map((r) => `<a href="${resolve(r.goes)}">${r.words}</a>`).join('')}</footer>`;
  assert.deepEqual(wrongRequired(build(), page), [], page); n++;
  mine.forEach((r, i) => {
    assert.ok(wrongRequired(build(i, null, true), page).some((b) => b.includes(`"${r.words}"`)), `${page}: without "${r.words}" in "${r.section}" must be refused, even with it in the header, the footer, and another section`); n++;
    if ((r.count ?? 1) > 1) { const [head, body] = build().split('<main>'); const one = `${head}<main>${body.replace(`<a href="${resolve(r.goes)}">${r.words}</a>`, '')}`; assert.ok(wrongRequired(one, page).some((b) => b.includes(`"${r.words}"`)), `${page}: one of the ${r.count} "${r.words}" taken away must be refused`); n++; }
    for (const to of ['https://evil.example/', '/contact', resolve(r.goes) + 'x']) { assert.ok(wrongRequired(build(-1, { i, to }), page).some((b) => b.includes(`"${r.words}"`)), `${page}: "${r.words}" to ${to} must be refused`); n++; }
  });
}

// The fixed links: the page that holds one must hold it, at its one address.
assert.deepEqual(Object.keys(fixed).sort(), ['newsletter', 'voucher']);
const fix = (name, href, words = name) => `<a href="${href}" data-fixed="${name}">${words}</a>`;
const footer = fix('newsletter', fixed.newsletter.address, 'Subscribe to our newsletter');
for (const [name, f] of Object.entries(fixed)) {
  const home = f.page === '*' ? '/about' : f.page;
  const mine = fix(name, f.address);
  const rest = name === 'newsletter' ? '' : footer;
  assert.equal(fixedLink(name, f.page), f.address);
  assert.deepEqual(wrongFixed(top + rest + mine, home), [], name);
  assert.ok(wrongFixed(top + rest, home).length, `${home} without its link "${name}" must be refused`);
  assert.ok(wrongFixed(top + rest + a(name, f.address), home).length, `an editor's own link may not stand in for "${name}"`);
  n += 4;
  if (f.page !== '*') {
    assert.throws(() => fixedLink(name, '/'), /may not hold/);
    assert.ok(wrongFixed(top + footer + mine, '/about').length, `"${name}" must not be on another page`);
    n += 2;
  }
  for (const o of [...others.filter((x) => x !== f.address), '/']) {
    assert.ok(wrongFixed(top + rest + fix(name, o), home).length, `"${name}" must not go to ${o}`);
    n++;
  }
}
assert.throws(() => fixedLink('constructor', '/'), /may not hold/);
assert.ok(wrongFixed(top + footer + fix('constructor', '/'), '/').length, 'a made-up fixed name is refused');
n += 2;

// The editor holds the pinned Donate address to its exact value, and the PDFs to the listed ones.
const cfg = fs.readFileSync('src/pages/admin/config.yml.ts', 'utf8');
assert.match(cfg, /Object\.hasOwn\(pinned, name\)\) return \{[^}]*pattern: exact\(pinned\[name as keyof typeof pinned\]\)/, 'the editor holds the pinned address to its exact value');
assert.match(cfg, /at === 'site\.documents'\) return \{[^}]*pattern: DOC/, 'the editor holds each PDF to the listed ones');
n += 2;

// The text formatter: anything that looks like HTML is set as text, a link
// must pass the page rule, and a phone number becomes a tel: link.
assert.equal(line('a <script>alert(1)</script> b', 'test'), 'a &lt;script&gt;alert(1)&lt;/script&gt; b');
assert.equal(line('a <img src=x onerror=alert(1)> b', 'test'), 'a &lt;img src=x onerror=alert(1)&gt; b');
assert.equal(line('a < b & "c"', 'test'), 'a &lt; b &amp; &quot;c&quot;');
assert.throws(() => line('[x](https://evil.example/)', 'test'), /must be/);
assert.throws(() => line('[x](javascript:alert)', 'test'), /must be/);
assert.ok(!line('[x](javascript:alert(1))', 'test').includes('<a'), 'an address with brackets in it is never read as a link');
assert.throws(() => line(`[Donate](${D})`, 'test'), /must be/, 'Donate is written pinned:donate, never by its address');
assert.throws(() => line('[x](mailto:info@bikestogether.org?subject=Hi&bcc=x@evil.example)', 'test'), /must be/);
assert.throws(() => line(`[Our 990](${F990})`, 'test'), /must be/, 'a filing is never linked');
assert.throws(() => line('[x](/about/)', 'test'), /must be/, 'a page here is written without the slash');
assert.equal(line('[Donate](pinned:donate)', 'test'), `<a href="${D}">Donate</a>`);
assert.equal(line(`[the booklet](${documents[0]})`, 'test'), `<a href="${documents[0]}" data-doc>the booklet</a> (PDF)`);
assert.equal(line('[x"><script>](/about)', 'test'), '<a href="/about">x&quot;&gt;&lt;script&gt;</a>');
assert.equal(line('Call (720) 403-8757.', 'test'), 'Call <a class="tel" href="tel:+17204038757">(720) 403-8757</a>.');
assert.equal(line('Call 720-403-8757.', 'test'), 'Call <a class="tel" href="tel:+17204038757">720-403-8757</a>.');
assert.equal(heading('Learn + Repair'), 'Learn <span class="plus">+</span> Repair');
assert.equal(heading('<b>x</b> + y'), '&lt;b&gt;x&lt;/b&gt; <span class="plus">+</span> y');
assert.equal(slug('Learn + Repair: "Our" <b>'), 'learn-repair-our-b');
n += 17;
// Plain text (date rows, notices, the campaign): escaped before anything else,
// so markup and entities show as written, and only the formatter's own spans
// and the shop's tel: link are elements (security review S1).
assert.equal(plain('<b>Jan 9</b> &amp; &lt;i&gt; 1-4pm'), '&lt;b&gt;Jan 9&lt;/b&gt; &amp;amp; &amp;lt;i&amp;gt; <span class="nb">1-4pm</span>');
assert.equal(plain('<img src=x onerror=alert(1)>'), '&lt;img src=x onerror=alert(1)&gt;');
assert.equal(plain('$1,000+ by 12/31 &#60;'), '$1,000+ by <span class="nb">12/31</span> &amp;#60;');
assert.equal(plain('Call {phone} today'), 'Call <a class="tel" href="tel:+17204038757">(720) 403-8757</a> today');
assert.equal(plain('"><a href="https://evil.example/">x</a>'), '&quot;&gt;&lt;a href=&quot;https://evil.example/&quot;&gt;x&lt;/a&gt;');
assert.equal(text.whole, undefined, 'the helper that takes HTML stays private to text.ts');
assert.equal(heading('<i>x</i> &amp; y'), '&lt;i&gt;x&lt;/i&gt; &amp;amp; y');
n += 7;
// Only the shop's number is ever dialed (S4): another number in the words stops the build.
for (const t of ['Call (303) 555-0100.', 'Call 303-555-0100.', 'Call (720) 403-8758.']) { assert.throws(() => line(t, 'test'), /not the shop's phone number/, t); assert.throws(() => plain(t, 'test'), /not the shop's phone number/, t); n += 2; }
assert.throws(() => phoneLink('(303) 555-0100'), /not the shop's phone number/); n++;
// Facts written once (S4, S6): {phone} and {reopens} fill in; an unknown {name} stops the build.
assert.equal(fill('Call {phone} by {reopens} ({reopensShort})'), `Call (720) 403-8757 by ${spell(JSON.parse(fs.readFileSync('src/content/settings/site.json', 'utf8')).move.reopens, 'x').long} (${spell(JSON.parse(fs.readFileSync('src/content/settings/site.json', 'utf8')).move.reopens, 'x').short})`);
for (const t of ['{nope}', '{constructor}', '{__proto__}', '{}', '{toString}']) { assert.throws(() => fill(t, 'test'), /is not a fact/, t); n++; }
// The reopening date is a real day in one form (S6).
assert.deepEqual(spell('2027-02-03', 'test'), { long: 'February 3, 2027', short: 'Feb 3, 2027' });
assert.deepEqual(spell('2028-02-29', 'test'), { long: 'February 29, 2028', short: 'Feb 29, 2028' });
for (const d of ['2027-02-30', '2027-02-29', '2027-13-01', '2027-00-10', '2027-04-31', '2027-1-20', '01/20/2027', 'January 20, 2027', '2027-01-20T23:59', '', null, 20270120, '1999-01-20']) { assert.throws(() => calendarDate(d, 'test'), undefined, String(d)); n++; }
n += 3;

// A cutover build stops on a redirect to its own address (security review S3).
{
  const { redirects } = JSON.parse(fs.readFileSync('routing.json', 'utf8'));
  const pdfs = redirects.filter((r) => /^https:\/\/www\.bikestogether\.org\//.test(r.destination));
  assert.ok(pdfs.length >= 1, 'routing.json still sends the PDFs to www.bikestogether.org');
  for (const host of ['https://bikestogether.elf.rolln.ai', 'https://elf-bikestogether.vercel.app', 'http://localhost:41622']) { assert.deepEqual(selfRedirects(redirects, host), [], `no loop on ${host}`); n++; }
  for (const host of ['https://www.bikestogether.org', 'https://bikestogether.org', 'https://WWW.BikesTogether.org']) { assert.equal(selfRedirects(redirects, host).length, pdfs.length, `on ${host} each PDF rule points at itself`); n++; }
  assert.deepEqual(selfRedirects([{ source: '/a', destination: 'https://www.bikestogether.org/b' }, { source: '/c{/}?', destination: 'https://elsewhere.example/c' }], 'https://www.bikestogether.org'), [], 'a redirect to another path or host is not a loop');
  assert.equal(selfRedirects([{ source: '/c{/}?', destination: 'https://bikestogether.org/c/' }], 'https://www.bikestogether.org').length, 1, 'the apex and a trailing slash are the same address');
  const run = spawnSync(process.execPath, ['scripts/finalize-output.mjs', '--check'], { env: { ...process.env, SITE_URL: 'https://www.bikestogether.org' }, encoding: 'utf8' });
  assert.ok(run.status !== 0 && /would send a visitor to the same address/.test(run.stderr), 'a build for www.bikestogether.org stops before it writes the output');
  assert.equal(pointsAtItself('https://www.bikestogether.org', '/x.pdf', 'https://bikestogether.org/x.pdf'), true);
  assert.equal(pointsAtItself('https://bikestogether.elf.rolln.ai', '/x.pdf', 'https://www.bikestogether.org/x.pdf'), false);
  n += 5;
}

// CMS sign-in: off unless the switch, the repository, and both GitHub values are
// set, never on a preview host, and only through a GitHub App, with no classic scope.
const { oauthConfig, noScope, callbackUrl, isDemoHost, pkceVerifier, pkceChallenge, VERIFIER, tokenReach, reachesOnly, STATE_COOKIE, PKCE_COOKIE } = await import('../src/lib/oauth.ts');
const keep = { ...process.env };
const set = (o) => { for (const k of ['CMS_SIGN_IN', 'CMS_REPO', 'CMS_OAUTH_SCOPE', 'GITHUB_CLIENT_ID', 'GITHUB_CLIENT_SECRET']) delete process.env[k]; Object.assign(process.env, o); };
const all = { CMS_SIGN_IN: '1', CMS_REPO: 'example/site', GITHUB_CLIENT_ID: 'id', GITHUB_CLIENT_SECRET: 'secret' };
const site = 'www.bikestogether.org';
set({}); assert.equal(oauthConfig(site).configured, false, 'sign-in must be off with nothing set');
set({ ...all, CMS_SIGN_IN: '' }); assert.equal(oauthConfig(site).configured, false, 'credentials alone must not switch sign-in on');
set({ ...all, CMS_REPO: '' }); assert.equal(oauthConfig(site).configured, false, 'sign-in must be off without CMS_REPO');
set(all);
for (const h of ['bikestogether.elf.rolln.ai', 'elf-bikestogether.vercel.app', 'elf-bikestogether-abc123-rolln.vercel.app', 'BIKESTOGETHER.ELF.ROLLN.AI', 'bikestogether.elf.rolln.ai:443']) {
  assert.equal(isDemoHost(h), true); assert.equal(oauthConfig(h).configured, false, `sign-in must stay off on ${h}`); n += 2;
}
for (const h of ['www.bikestogether.org', 'bikestogether.org', 'elf.rolln.ai.evil.example', 'vercel.app.evil.example']) { assert.equal(isDemoHost(h), false, `${h} is not a preview host`); n++; }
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
assert.match(fs.readFileSync('HANDOFF.md', 'utf8'), /https:\/\/www\.bikestogether\.org\/api\/callback(?![\/\w])/, 'HANDOFF.md must give the callback address');
assert.match(cfg, /auth_endpoint: AUTH_PATH\.slice\(1\)/, 'the CMS starts sign-in at the handler\'s own path');
n += 4;
for (const k of [...Object.keys(all), 'CMS_OAUTH_SCOPE']) delete process.env[k];
Object.assign(process.env, keep);

// A release goes to one Vercel project. The release script runs here in a
// folder linked to another one, and must stop before it pulls or deploys.
assert.equal(target.projectName, 'elf-bikestogether');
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
for (const p of ['/', '/about', '/services', '/product-page/4-part-bicycle-mechanics-gift', '/admin']) { assert.ok(csp(p).length && csp(p).every((v) => /default-src 'self'/.test(v) && /frame-ancestors 'none'/.test(v)), `${p} gets the page policy`); n++; }

// The crawl of the old site is kept for reference. It must not keep Facebook
// click IDs, Mailchimp click IDs, or a map key.
const crawl = fs.readdirSync('docs/crawl', { recursive: true }).filter((f) => fs.statSync(`docs/crawl/${f}`).isFile()).map((f) => [f, fs.readFileSync(`docs/crawl/${f}`, 'utf8')]);
const tracked = crawl.filter(([, t]) => /(?:fbclid|gclid|msclkid|mc_cid|mc_eid)(?:=|%3D|%253D)(?!REDACTED)|l\.facebook\.com\/l\.php|AIza[0-9A-Za-z_-]{30,}/.test(t)).map(([f]) => f);
assert.deepEqual(tracked, [], `docs/crawl still holds a click ID or a map key in: ${tracked.join(', ')}`);
console.log(`check-guards: ${n} cases passed; Donate goes to one exact Colorado Gives address, and a swap, a changed path, a query, or a missing placement stops the build; the required call, Donate, and move links are each in their own section; a Form 990 or other filing is refused wherever it is written, while a Wix hash that holds 990 is not mistaken for one; the newsletter and class voucher links go to bikestogether.org at their exact addresses, the voucher on its page only; mail links reach one bikestogether.org mailbox with at most a subject; HTML in the words is set as text; a release to another Vercel project is refused, and its settings pull runs in a throwaway folder that is deleted even when the pull fails, with an existing .env file stopping it; CMS sign-in is off on the preview hosts and unless every setting is present, and a whole sign-in against a stand-in for GitHub passes`);
