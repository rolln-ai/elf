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
import { rules, pinned, fixed, forms, slots, placed, required, fixedLink, localPath, mailOk, resolve, strayLinks, wrongFixed, wrongPlaced, wrongRequired, wrongSlots, filing } from '../src/lib/links.ts';
import { reader, line, block, facts, slug } from '../src/lib/text.ts';

const D = pinned.donate, V = pinned.volunteer;
const live = Object.values(fixed).map((f) => f.address);
const formAt = Object.values(forms).map((f) => f.address);
const F990 = 'https://www.thematthewshouse.org/wp-content/uploads/2026/10/2025_MATTHT_990E_PublicInspectionTaxDocuments_The-Matthews-House.pdf';
const cases = {
  donate: { ok: [D], no: ['https://secure.qgiv.com/for/someoneelse/', `${D}?amount=50`, D.slice(0, -1), `${D}#x`, ` ${D}`, D.replace('https', 'http'), D.replace('secure.qgiv.com', 'secure.qgiv.com.evil.example'), 'https://matthewshouseco-bloom.kindful.com/?campaign=1296280', 'javascript:alert(1)', ''] },
  volunteer: { ok: [V], no: [`${V}/`, `${V}?x=1`, V.replace('https', 'http'), 'https://app.initlive.com/JE/another', 'https://app.initlive.com.evil.example/JE/p1iach8ozggtu0', ''] },
  social: { ok: ['https://www.facebook.com/thematthewshouse/', 'https://www.instagram.com/thematthewshousefoco/', 'https://www.youtube.com/@TheMatthewsHouseNoCo'], no: ['https://facebook.com.evil.example/x', 'https://www.thematthewshouse.org/', 'http://www.facebook.com/thematthewshouse/'] },
  maps: { ok: ['https://www.google.com/maps/place/814+E+16th+St,+Loveland,+CO+80538/'], no: ['https://www.google.com.evil.example/', 'http://www.google.com/maps'] },
  page: {
    ok: ['/', '/about-us/', '/shelter/#get-help', '/#programs', '#top', '/host-homes/', 'mailto:info@thematthewshouse.org', 'mailto:Lise@TheMatthewsHouse.org', 'mailto:info@thematthewshouse.org?subject=How%20can%20we%20help%3F', 'tel:+19706993886', 'tel:911', 'pinned:donate', 'pinned:volunteer', 'https://www.facebook.com/thematthewshouse/', 'https://nocounify.org/', ...formAt],
    no: ['//evil.example', '/\\evil.example', '/about-us', '/About-Us/', 'javascript:alert(1)', 'JaVaScRiPt:alert(1)', 'data:text/html,x', 'http://www.thematthewshouse.org/', 'https://evil.example/', 'about-us/', 'tel:5551234', 'tel:+197069938866', 'tel:912',
      'pinned:constructor', 'pinned:__proto__', 'pinned:', 'fixed:referral', 'constructor:name',
      // A tax filing is never linked, wherever it is.
      F990, 'https://www.thematthewshouse.org/wp-content/uploads/2024/05/2023-Form-990.pdf', 'https://www.thematthewshouse.org/wp-content/uploads/2026/10/Schedule-B.pdf',
      // The old site's pages are not linked: this site has them.
      'https://www.thematthewshouse.org/about-us/', 'https://thematthewshouse.org/host-homes/',
      // Private files and a document link nobody here has opened.
      'https://drive.google.com/file/d/1ESruVRcRoxbhgcgbshNkC_Gp9FELyvO6/view', 'https://docs.google.com/spreadsheets/d/x/edit', 'https://acrobat.adobe.com/id/urn:aaid:sc:US:a70c4dde-f613-4793-8359-b1fd6bd17d60',
      // Mail goes to one mailbox at thematthewshouse.org, with at most a subject.
      'mailto:someone@evil.example', 'mailto:info@thematthewshouse.org.evil.example', 'mailto:info@thematthewshouse.org,someone@evil.example', 'mailto:info%40evil.example@thematthewshouse.org',
      'mailto:info@thematthewshouse.org?bcc=someone@evil.example', 'mailto:info@thematthewshouse.org?cc=someone@evil.example', 'mailto:info@thematthewshouse.org?body=x',
      'mailto:info@thematthewshouse.org?subject=Hi&bcc=someone@evil.example', 'mailto:info@thematthewshouse.org?subject=a&subject=b', 'mailto:info@thematthewshouse.org?subject=Hi%0D%0ABcc:%20someone@evil.example',
      'mailto:info@thematthewshouse.org?subject=Hi there', 'mailto:info@thematthewshouse.org#x',
      // Donate and volunteer sign-up are written by name, never by address, and the live form pages are not an editor's to write.
      D, V, ...live,
      // An outside form is its exact saved address, and no other form on the same host.
      ...formAt.map((f) => `${f}?usp=sf_link`), 'https://forms.gle/AnotherForm1234', 'https://docs.google.com/forms/d/1jDfhYFW4RbuJ3OpxgPmaSnkP6yODMnS6qAJjz2Fgr8g/viewform?ts=66e9b48d&edit_requested=true', 'https://docs.google.com/forms/', 'https://form.jotform.com/123'],
  },
};
let n = 0;
for (const [rule, { ok, no }] of Object.entries(cases)) {
  for (const h of ok) { assert.equal(rules[rule](h), true, `${rule} should allow ${h}`); n++; }
  for (const h of no) { assert.equal(rules[rule](h), false, `${rule} should refuse ${h}`); n++; }
}
for (const h of [F990, 'https://example.org/Form-990.pdf', '/files/990/', 'https://x.example/8879-EO.pdf']) { assert.equal(filing(h), true, `${h} is a filing`); n++; }
assert.equal(mailOk('mailto:info@thematthewshouse.org?subject=Interest%20List'), true);
// No content file writes a fixed address or a pinned address outside its link.
const content = fs.readdirSync('src/content', { recursive: true }).filter((f) => /\.(json|md)$/.test(f) && f !== 'settings/site.json').map((f) => [f, fs.readFileSync(`src/content/${f}`, 'utf8')]);
const whole = (text, a) => text.includes(`(${a})`) || text.includes(`(${a} `) || text.includes(`"${a}"`);
for (const [f, text] of content) for (const a of [...live, D, V]) assert.ok(!whole(text, a), `${f} repeats ${a}. Write pinned:donate or pinned:volunteer, or leave the live form pages to their templates.`);
for (const [f, text] of content) assert.ok(!/990/.test(text.replace(/\b\d{3}[-.]\d{3}[-.]\d{4}\b/g, '')) || !/\.pdf/i.test(text), `${f} mentions a 990 PDF`);
// The finished pages: each fixed address and form on its own page, and no other; a filing nowhere.
const own = (o) => Object.values(o).filter((f) => f.page !== '*');
for (const f of [...own(fixed), ...own(forms)]) {
  for (const [page, want] of [[f.page, true], ['/', false], ['/about-us/', false], ['/host-homes/', false]]) {
    assert.equal(strayLinks(`<p><a href="${f.address}">x</a></p>`, page).length === 0, want, `${f.address} on ${page} should be ${want ? 'allowed' : 'refused'}`); n++;
  }
}
for (const [page, href, want] of [['/about-us/', fixed.newsletter.address, true], ['/', D, true], ['/', V, true], ['/', F990, false], ['/annual-report-2025/', F990, false], ['/', 'https://evil.example/', false], ['/', 'https://www.thematthewshouse.org/about-us/', false], ['/', 'https://docs.google.com/forms/d/e/x/viewform', false]]) {
  assert.equal(strayLinks(`<p><a href="${href}">x</a></p>`, page).length === 0, want, `${href} on ${page} should be ${want ? 'allowed' : 'refused'}`); n++;
}

// Every Donate link and every open-positions link goes to its one address, on every page, or the build stops.
const a = (words, href) => `<a class="button" href="${href}">${words}</a>`;
const head = a('Donate', D);
const others = [...live, ...formAt, 'https://evil.example/', '/ways-to-give/', 'https://secure.qgiv.com/for/someoneelse/', `${V}?x=1`, 'https://app.initlive.com/'];
for (const s of slots) for (const w of s.words) {
  assert.deepEqual(wrongSlots(head + a(w, resolve(s.goes))), [], w); n++;
  for (const o of others) { assert.ok(wrongSlots(head + a(w, o)).length, `"${w}" must not go to ${o}`); n++; }
  assert.ok(wrongSlots(head + a(w.toUpperCase(), 'https://evil.example/')).length, `"${w.toUpperCase()}" must not go elsewhere`); n++;
}
assert.equal(wrongSlots(a('Read more', '/about-us/')).length, 1, 'every page must hold a Donate button');
assert.equal(wrongSlots(head + a('Read more', D)).length, 1, 'only words listed for it may go to Qgiv');
assert.equal(wrongSlots(head + a('Sign up', V)).length, 1, 'only words listed for it may go to InitLive');
n += 3;
// Every placement: a page that holds what "placed" asks passes; one missing,
// swapped, or changed link stops the build.
const pages = ['/', '/about-us/', ...Object.keys(placed).filter((p) => p !== '*')];
for (const page of pages) {
  const top = Object.entries(placed['*']).flatMap(([w, k]) => Array.from({ length: k }, () => [w, resolve(slots.find((s) => s.words.includes(w)).goes), 'top']));
  const body = Object.entries(placed[page] ?? {}).flatMap(([w, k]) => Array.from({ length: k }, () => [w, resolve(slots.find((s) => s.words.includes(w)).goes), 'main']));
  const links = [...top, ...body];
  const html = (skip, swap) => {
    const put = (where) => links.map(([w, h, at], i) => (at !== where ? '' : i === skip ? swap ?? '' : a(w, h))).join('');
    return `<header>${put('top')}</header><main>${put('main')}</main>`;
  };
  assert.deepEqual([...wrongSlots(html()), ...wrongPlaced(html(), page)], [], page); n++;
  links.forEach(([w, h, at], i) => {
    const short = at === 'main' || links.filter(([x], j) => x === w && j !== i).length < placed['*'][w];
    if (short) assert.ok(wrongPlaced(html(i), page).length, `${page} without its link ${i + 1} ("${w}") must be refused`);
    for (const o of ['https://evil.example/', `${h}#x`, '/ways-to-give/']) assert.ok((!short || wrongPlaced(html(i, a(w, o)), page).length) && wrongSlots(html(i, a(w, o))).length, `${page}: "${w}" must not go to ${o}`);
    n += 4;
    if (at === 'main') { assert.ok(wrongPlaced(html(i).replace('</header>', `${a(w, h)}</header>`) + `<footer>${a(w, h)}</footer>`, page).length, `${page}: a header or footer "${w}" must not stand in for the body's`); n++; }
  });
}

// Required actions by page and section (security review S5): each must be in its own
// section, with its words, to its address. Missing, moved to another section, sent
// elsewhere, or only in the header or footer, it stops the build.
assert.ok(required.length >= 14, 'the required actions are listed');
for (const p of ['/', '/our-work/', '/child-care-contribution-tax-credit/', '/volunteer/', '/end-of-the-year-2026/']) assert.ok(required.some((r) => r.page === p), `${p} has required actions`);
assert.equal(required.filter((r) => r.page === '/child-care-contribution-tax-credit/' && r.words === 'Tax Credit Form').length, 2, 'both tax credit form placements are required');
assert.equal(required.filter((r) => r.page === '/our-work/').length, 2, 'both Our Work gift links are required');
assert.ok(required.some((r) => r.page === '/' && r.goes === 'pinned:volunteer'), 'the home volunteer link is required');
const addressOf = (g) => (g.startsWith('forms:') ? forms[g.slice(6)].address : resolve(g));
for (const page of new Set(required.map((r) => r.page))) {
  const mine = required.filter((r) => r.page === page);
  const secs = [...new Set(mine.map((r) => r.section))];
  const build = (skip = -1, swap = null, elsewhere = false) => `<header>${mine.map((r) => `<a href="${addressOf(r.goes)}">${r.words}</a>`).join('')}</header><main>${secs.map((sec) => `<section ${sec.endsWith('-h') || sec === 'page-title' ? 'aria-labelledby' : 'id'}="${sec}"><h2>x</h2>${mine.map((r, i) => (r.section !== sec || i === skip ? '' : `<a href="${swap && i === swap.i ? swap.to : addressOf(r.goes)}">${r.words}</a>`)).join('')}</section>`).join('')}${elsewhere ? '<section id="elsewhere">' + mine.map((r) => `<a href="${addressOf(r.goes)}">${r.words}</a>`).join('') + '</section>' : ''}</main><footer>${mine.map((r) => `<a href="${addressOf(r.goes)}">${r.words}</a>`).join('')}</footer>`;
  assert.deepEqual(wrongRequired(build(), page), [], page); n++;
  mine.forEach((r, i) => {
    assert.ok(wrongRequired(build(i, null, true), page).some((b) => b.includes(`"${r.words}"`)), `${page}: without "${r.words}" in "${r.section}" must be refused, even with it in the header, the footer, and another section`); n++;
    for (const to of ['https://evil.example/', '/contact/', addressOf(r.goes) + 'x']) { assert.ok(wrongRequired(build(-1, { i, to }), page).some((b) => b.includes(`"${r.words}"`)), `${page}: "${r.words}" to ${to} must be refused`); n++; }
  });
}

// The fixed links: the page that holds one must hold it, at its one address.
assert.deepEqual(Object.keys(fixed).sort(), ['contact', 'newsletter', 'referral']);
const fix = (name, href, words = name) => `<a href="${href}" data-fixed="${name}">${words}</a>`;
const footer = fix('newsletter', fixed.newsletter.address, 'Join our mailing list for updates & newsletters');
for (const [name, f] of Object.entries(fixed)) {
  const home = f.page === '*' ? '/about-us/' : f.page;
  const mine = fix(name, f.address);
  const rest = name === 'newsletter' ? '' : footer;
  assert.equal(fixedLink(name, f.page), f.address);
  assert.deepEqual(wrongFixed(head + rest + mine, home), [], name);
  assert.ok(wrongFixed(head + rest, home).length, `${home} without its link "${name}" must be refused`);
  assert.ok(wrongFixed(head + rest + a(name, f.address), home).length, `an editor's own link may not stand in for "${name}"`);
  n += 4;
  if (f.page !== '*') {
    assert.throws(() => fixedLink(name, '/'), /may not hold/);
    assert.ok(wrongFixed(head + footer + mine, '/about-us/').length, `"${name}" must not be on another page`);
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
assert.deepEqual(Object.keys(forms).sort(), ['board', 'safecare', 'taxcredit']);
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
for (const h of ['/about-us/', '/shelter/#get-help', 'pinned:donate', 'pinned:volunteer', 'tel:+19706993886', 'tel:911', 'mailto:info@thematthewshouse.org', 'mailto:info@thematthewshouse.org?subject=How%20can%20we%20help%3F']) { assert.ok(HREF.test(h), `the editor should allow ${h}`); n++; }
for (const h of ['javascript:alert(1)', 'mailto:x@evil.example', 'mailto:info@thematthewshouse.org?subject=Hi&bcc=x@evil.example', 'mailto:info@thematthewshouse.org?bcc=x@evil.example', 'mailto:info@thematthewshouse.org?subject=Hi there', 'pinned:constructor', 'pinned:campaign', 'http://www.thematthewshouse.org/', '/about-us']) { assert.equal(HREF.test(h), false, `the editor should refuse ${h}`); n++; }
assert.match(cfg, /Object\.hasOwn\(pinned, name\)\) return \{[^}]*pattern: exact\(pinned\[name as keyof typeof pinned\]\)/, 'the editor holds every pinned address to its exact value');
assert.equal(localPath('/about-us/'), true); assert.equal(localPath('/about-us'), false); assert.equal(localPath('//evil.example'), false);

// The text formatter: raw HTML stops the build, a link must pass the page
// rule, the rest is escaped, and a phone number becomes a tel: link.
const md = (t) => reader('test').md.parse(t);
assert.throws(() => md('<script>alert(1)</script>'), /raw HTML/);
assert.throws(() => line('a <img src=x onerror=alert(1)> b', 'test'), /raw HTML/);
assert.equal(line('a < b & "c"', 'test'), 'a &lt; b &amp; &quot;c&quot;');
assert.throws(() => line('[x](https://evil.example/)', 'test'), /must be/);
assert.throws(() => line('[x](javascript:alert(1))', 'test'), /must be/);
assert.throws(() => line(`[View Our Open Volunteer Positions](${V})`, 'test'), /must be/, 'open positions are written pinned:volunteer, never by their address');
assert.throws(() => line('[x](mailto:info@thematthewshouse.org?subject=Hi&bcc=x@evil.example)', 'test'), /must be/);
assert.throws(() => line(`[View Our 990](${F990})`, 'test'), /must be/, 'a filing is never linked');
assert.throws(() => md('https://evil.example/'), /must be/);
assert.throws(() => md('Look: ![x](https://evil.example/x.png)'), /paragraph of its own/);
assert.equal(line('Call 970-699-3886.', 'test'), 'Call <a class="tel" href="tel:+19706993886">970-699-3886</a>.');
assert.equal(line('Call 970.472.4293.', 'test'), 'Call <a class="tel" href="tel:+19704724293">970.472.4293</a>.');
assert.equal(line('please call 911.', 'test'), 'please call <a class="tel" href="tel:911">911</a>.');
// A button that leaves the site carries the arrow, as in a page head (D15); one to a page here does not.
assert.equal(line('[Volunteer](/volunteer/ "button")', 'test'), '<a class="button" href="/volunteer/">Volunteer</a>');
assert.equal(line('[View Our Open Volunteer Positions](pinned:volunteer)', 'test'), `<a href="${V}">View Our Open Volunteer Positions</a>`);
assert.equal(line('Visit www.thematthewshouse.org today.', 'test'), 'Visit www.thematthewshouse.org today.', 'the site’s own address in the words stays text');
// A lead-in and one link on its own line is that link's line, with the full target (design review D12).
assert.equal(block('Phone: 970.472.4293', 'test'), '<p>Phone: <a class="tel line" href="tel:+19704724293">970.472.4293</a></p>\n');
assert.equal(block('Call 970-699-3886 today.', 'test'), '<p>Call <a class="tel" href="tel:+19706993886">970-699-3886</a> today.</p>\n');
assert.equal(slug('T.J.’s "Tractor" <b>'), 't-j-s-tractor');
const SITE = JSON.parse(fs.readFileSync('src/content/settings/site.json', 'utf8'));
assert.equal(facts('{{shelterVoice}}', 'test'), SITE.crisis.shelterVoice);
assert.equal(facts('{{shelterText.dots}} (text)', 'test'), `${SITE.crisis.shelterText.replace(/-/g, '.')} (text)`);
for (const k of ['{{nope}}', '{{constructor}}', '{{__proto__}}', '{{shelterPhone}}', '{{officePhone.dots}}']) assert.throws(() => facts(k, 'test'), /is not a number this site knows/);

// The crisis numbers (security review S1): one field per role, and every label,
// link, and sentence built from it. Change one field and every place that
// carries it changes, in both of its written forms and in its tel: or sms: link,
// and nothing keeps the old number.
{
  const L = await import('../src/lib/lines.ts');
  const SHELTER = JSON.parse(fs.readFileSync('src/content/settings/shelter.json', 'utf8'));
  const HOME = JSON.parse(fs.readFileSync('src/content/settings/home.json', 'utf8'));
  const PAGES = fs.readdirSync('src/content/pages').map((f) => fs.readFileSync(`src/content/pages/${f}`, 'utf8'));
  // Everything the site builds from the four fields, as one text: the dock and the header (shelterLine),
  // the home page's first screen and directory, the Get help band and the footer (emergency), Contact
  // (locations), the program pages, and every sentence on /shelter/ that names a number.
  const render = (st) => JSON.stringify({
    emergency: L.emergency(st), places: L.locations(st), shelter: L.shelterLine(st),
    programs: [...HOME.programs.map((p) => p.line), ...PAGES.map((t) => /^line: "([^"]*)"/m.exec(t)?.[1] ?? '')].map((r) => L.programLine(r, st, 'test')),
    sentences: [SHELTER.description, ...SHELTER.places.map((p) => p.text), ...SHELTER.steps.map((x) => x.text), ...SHELTER.faq.map((q) => q.text)].map((t) => facts(t, 'test', st)),
  });
  const forms = (n) => [n, n.replace(/-/g, '.'), `+1${n.replace(/-/g, '')}`];
  const count = (text, n) => forms(n).reduce((c, f) => c + text.split(f).length - 1, 0);
  const before = render(SITE);
  const fresh = ['970-555-0101', '970-555-0102', '970-555-0103', '970-555-0104'];
  for (const [i, role] of L.ROLES.entries()) {
    const old = SITE.crisis[role];
    const changed = structuredClone(SITE); changed.crisis[role] = fresh[i];
    const after = render(changed);
    assert.ok(count(before, old) > 0, `${role} is used somewhere`);
    assert.equal(count(after, old), 0, `changing crisis.${role} leaves no ${old} anywhere`);
    assert.equal(count(after, fresh[i]), count(before, old), `changing crisis.${role} changes every one of its ${count(before, old)} places`);
    for (const other of L.ROLES.filter((r) => r !== role)) assert.equal(count(after, SITE.crisis[other]), count(before, SITE.crisis[other]), `changing ${role} leaves ${other} alone`);
    n += 4;
  }
  // The build stops when a role is missing, empty, doubled, or out of the live order.
  const bad = (change, why) => { const st = structuredClone(SITE); change(st); assert.throws(() => L.emergency(st), why); n++; };
  bad((st) => { delete st.crisis.parents; }, /crisis\.parents is missing/);
  bad((st) => { st.crisis.shelterText = ''; }, /crisis\.shelterText is missing/);
  bad((st) => { st.crisis.youthPrograms = '970.472.0609'; }, /must be written like/);
  bad((st) => { st.crisis.parents = st.crisis.shelterVoice; }, /hold the same number/);
  bad((st) => { st.crisis.hotline = '970-555-0199'; }, /is not a role/);
  bad((st) => { st.emergency.lines = [st.emergency.lines[1], st.emergency.lines[0], ...st.emergency.lines.slice(2)]; }, /the order is youthPrograms, shelterVoice/);
  bad((st) => { st.emergency.lines = st.emergency.lines.slice(0, 3); }, /911 is missing/);
  bad((st) => { st.emergency.lines[2] = st.emergency.lines[0]; }, /parents is missing/);
  bad((st) => { st.emergency.lines[1] = 'For youth and young adult programming, call 970-472-0609.'; }, /youthPrograms is missing/);
  bad((st) => { st.emergency.lines[0] = 'Call {{shelterVoice}} or {{shelterText}}.'; }, /more than one number/);
  assert.throws(() => L.programLine('shelterVoice', SITE, 'test'), /youthPrograms or parents/); n++;
  // No crisis number is written out anywhere else in the source, so none can drift from its field.
  // (Nicole Armstrong's own phone on Business Membership is a person's line, not a role.)
  const digits = L.ROLES.map((r) => SITE.crisis[r].replace(/-/g, ''));
  const loose = [];
  for (const dir of ['src', 'public/js']) for (const f of fs.readdirSync(dir, { recursive: true })) {
    const file = path.join(dir, f);
    if (!/\.(astro|ts|js|mjs|json|md)$/.test(file) || file === path.join('src', 'content', 'settings', 'site.json') || /src\/content\/posts\//.test(file)) continue;
    for (const [k, l] of fs.readFileSync(file, 'utf8').split('\n').entries()) for (const m of l.matchAll(/\d{3}[-.]\d{3}[-.]\d{4}/g)) if (digits.includes(m[0].replace(/\D/g, '')) && !(file.endsWith('membership.json') && /Nicole|"phone"/.test(l))) loose.push(`${file}:${k + 1}: ${m[0]}`);
  }
  assert.deepEqual(loose, [], `a crisis number is written out instead of read from its field:\n${loose.join('\n')}`); n++;
}

// CMS sign-in: off unless the switch, the repository, and both GitHub values are
// set, never on a preview host, and only through a GitHub App, with no classic scope.
const { oauthConfig, noScope, callbackUrl, isDemoHost, pkceVerifier, pkceChallenge, VERIFIER, tokenReach, reachesOnly, STATE_COOKIE, PKCE_COOKIE } = await import('../src/lib/oauth.ts');
const keep = { ...process.env };
const set = (o) => { for (const k of ['CMS_SIGN_IN', 'CMS_REPO', 'CMS_OAUTH_SCOPE', 'GITHUB_CLIENT_ID', 'GITHUB_CLIENT_SECRET']) delete process.env[k]; Object.assign(process.env, o); };
const all = { CMS_SIGN_IN: '1', CMS_REPO: 'example/site', GITHUB_CLIENT_ID: 'id', GITHUB_CLIENT_SECRET: 'secret' };
const site = 'www.thematthewshouse.org';
set({}); assert.equal(oauthConfig(site).configured, false, 'sign-in must be off with nothing set');
set({ ...all, CMS_SIGN_IN: '' }); assert.equal(oauthConfig(site).configured, false, 'credentials alone must not switch sign-in on');
set({ ...all, CMS_REPO: '' }); assert.equal(oauthConfig(site).configured, false, 'sign-in must be off without CMS_REPO');
set(all);
for (const h of ['matthewshouse.elf.rolln.ai', 'elf-matthewshouse.vercel.app', 'elf-matthewshouse-abc123-rolln.vercel.app', 'MATTHEWSHOUSE.ELF.ROLLN.AI', 'matthewshouse.elf.rolln.ai:443']) {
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
assert.equal(callbackUrl(origin), `${origin}/api/callback/`, 'the callback is the handler\'s own path, with its slash');
const began = await start({ url: new URL(`${origin}/api/auth/`) });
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
// Security review S3: the CMS, the callback helper, and the App registration in HANDOFF.md all
// use the handlers' real paths, with the slash, so no sign-in step starts with a redirect.
for (const f of ['HANDOFF.md', '.env.example']) assert.ok(!/\/api\/(auth|callback)(?![\/\w])/.test(fs.readFileSync(f, 'utf8')), `${f} must give the sign-in addresses with the slash at the end`);
assert.match(fs.readFileSync('HANDOFF.md', 'utf8'), /https:\/\/www\.thematthewshouse\.org\/api\/callback\//, 'HANDOFF.md must give the callback address with its slash');
assert.match(fs.readFileSync('src/pages/admin/config.yml.ts', 'utf8'), /auth_endpoint: AUTH_PATH\.slice\(1\)/, 'the CMS starts sign-in at the handler\'s own path');
for (const k of [...Object.keys(all), 'CMS_OAUTH_SCOPE']) delete process.env[k];
Object.assign(process.env, keep);

// A release goes to one Vercel project. The release script runs here in a
// folder linked to another one, and must stop before it pulls or deploys.
assert.equal(target.projectName, 'elf-matthewshouse');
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

// No PDF is served here, and the page policy covers every path (no sandboxed exception is left over).
const routing = JSON.parse(fs.readFileSync('routing.json', 'utf8'));
const csp = (p) => routing.headers.filter((h) => new RegExp(`^${h.source}$`).test(p) && h.headers.some((x) => /^content-security-policy$/i.test(x.key))).map((h) => h.headers.find((x) => /^content-security-policy$/i.test(x.key)).value);
for (const p of ['/', '/about-us/', '/host-homes/', '/shelter/']) { assert.ok(csp(p).length && csp(p).every((v) => /default-src 'self'/.test(v) && /frame-ancestors 'none'/.test(v)), `${p} gets the page policy`); n++; }

// The crawl of the old site is kept for reference. It must not keep Facebook
// click IDs, Mailchimp click IDs, or a map key.
const crawl = fs.readdirSync('docs/crawl', { recursive: true }).filter((f) => fs.statSync(`docs/crawl/${f}`).isFile()).map((f) => [f, fs.readFileSync(`docs/crawl/${f}`, 'utf8')]);
const tracked = crawl.filter(([, t]) => /(?:fbclid|gclid|msclkid|mc_cid|mc_eid)(?:=|%3D|%253D)(?!REDACTED)|l\.facebook\.com\/l\.php|AIza[0-9A-Za-z_-]{30,}/.test(t)).map(([f]) => f);
assert.deepEqual(tracked, [], `docs/crawl still holds a click ID or a map key in: ${tracked.join(', ')}`);
console.log(`check-guards: ${n} cases passed; each crisis number is one field, and changing it changes every place it appears, while a missing, doubled, or reordered role stops the build; Donate and open volunteer positions each go to one exact address, and a swap, a changed path, a query, or a missing placement stops the build; a Form 990 or other filing is refused wherever it is written; the three live-form links and the three outside forms are each on their own page at their exact address; mail links reach one thematthewshouse.org mailbox with at most a subject; raw HTML in a page stops the build; a release to another Vercel project is refused, and its settings pull runs in a throwaway folder that is deleted even when the pull fails, with an existing .env file stopping it; CMS sign-in is off on the preview hosts and unless every setting is present, and a whole sign-in against a stand-in for GitHub passes`);
