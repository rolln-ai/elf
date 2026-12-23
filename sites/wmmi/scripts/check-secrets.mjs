// Stops the build when a file in docs/ or src/ holds a link it may not: one that
// signs someone in, one that carries a session, a token, or a key, one that
// opens a private file on Google Drive, Docs, or Sheets (the rule came from
// Day 17, where a board's finances were linked), a file's path in someone's own
// OneDrive or SharePoint, or an online meeting link; or a labeled dial-in code
// ("Access Code: ...") beside one (Day 18's security review, S2 and S3), or a
// tax filing such as a Form 990 (Day 21's security review, S4). The rule is in
// scripts/lib/private-links.mjs, which the crawl uses too. Runs in "pnpm build".
//   node scripts/check-secrets.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { mayNotKeep, redact, redactAll, localDrive, URLS, DIAL_CODE, MAPS_KEY } from './lib/private-links.mjs';

// The rule itself, with made-up addresses. None of these is a real link.
const fake = 'a1b2c3d4e5'.repeat(4);
const widget = 'https://cdn.embedly.com/widgets/media.html?src=https%3A%2F%2Fwww.youtube.com%2Fembed%2Fabc&type=text%2Fhtml&schema=youtube';
const sheet = `https://docs.google.com/spreadsheets/d/${fake}/edit#gid=1`, drive = `https://drive.google.com/drive/folders/${fake}?ths=true`;
for (const bad of [
  `https://case.example/auth/autologin/org_id/1585/hash/${fake}`, `https://case.example/auto-login/${fake}`, 'https://case.example/Auto_Login',
  `https://case.example/in?token=${fake}`, `https://case.example/in?next=/&access_token=${fake}`, `http://case.example/page?PHPSESSID=${fake}`,
  `https://case.example/app;jsessionid=${fake}`, `https://case.example/session/${fake}/home`, `https://case.example/x?sid=${fake}#top`,
  // A video widget gets no pass: not for its own key, and not for anything else it carries.
  `${widget}&key=${fake}`, `${widget}&token=${fake}`, `${widget}&url=${encodeURIComponent(`https://case.example/in?access_token=${fake}`)}`,
  sheet, drive, `https://docs.google.com/document/d/${fake}/edit`, `https://case.example/go?to=${encodeURIComponent(drive)}`,
  // A file's own place in someone's OneDrive names their account and folders.
  'https://example-my.sharepoint.com/:b:/r/personal/someone_example_com/Documents/Letters/Issue%201.pdf?csf=1&web=1',
  'https://example-my.sharepoint.com/personal/someone_example_com/_layouts/15/onedrive.aspx', 'https://onedrive.live.com/?id=ABC123&cid=DEF456', 'https://1drv.ms/b/s!Abc',
  // A link that joins a meeting, with its number in it.
  'https://meet.goto.com/123456789', 'https://global.gotomeeting.com/join/123456789', 'https://us02web.zoom.us/j/81234567890?pwd=abc', 'https://meet.google.com/abc-defg-hij',
  'https://teams.microsoft.com/l/meetup-join/19%3ameeting_abc/0', 'https://example.webex.com/meet/someone',
  // A Mailchimp click id, even a short one, and a Maps key in a widget address.
  'https://case.example/news?mc_cid=abc123&mc_eid=def456', 'https://case.example/?MC_EID=x1', `https://maps.googleapis.com/maps/api/js?key=AIza${fake}`,
  // An ad click id, plain or inside a Facebook link wrapper, encoded once or twice (security review S6).
  // A tax filing, wherever it is hosted (security review S4).
  'https://case.example/wp-content/uploads/2026/10/2025_CASE_990E_PublicInspectionTaxDocuments.pdf', 'https://case.example/files/Form%20990%202024.pdf', 'https://case.example/8879-EO.pdf', 'https://case.example/_files/ugd/a5dbb0_990-2025.pdf',
  // Share and widget parameters by name, and the reCAPTCHA frame's values (security review S4).
  'https://www.instagram.com/p/EXAMPLE/?stkn=abc123', 'https://youtu.be/EXAMPLE?si=abc', 'https://www.google.com/recaptcha/api2/bframe?hl=en&v=x&k=6LeEXAMPLE&bft=0&cb=abc',
  // A place on someone's own computer, inside any scheme (security review S5); the profile is made up.
  'http://C:/Users/ExampleProfile/Desktop/Flyer.pdf', 'https://case.example/go?f=C%3A%5CUsers%5CExampleProfile%5CDocuments%5Cx.pdf', 'file:///Users/example/Documents/x.pdf',
  'https://case.example/?fbclid=IwAR0abcDEF', 'https://l.facebook.com/l.php?u=http%3A%2F%2Fcase.example%2F%3Ffbclid%3DIwAR0abcDEF&h=AT0x',
  `https://l.facebook.com/l.php?u=${encodeURIComponent('https://case.example/go?u=' + encodeURIComponent('https://case.example/?gclid=Cj0abc'))}`, 'https://case.example/?msclkid=abc123',
]) assert.notEqual(mayNotKeep(bad), '', `the check should refuse ${bad}`);
for (const fine of [
  'https://wmmi.org/', 'https://www.facebook.com/WMMI.ColoradoSprings', 'https://fareharbor.com/wmmi/items/169719/',
  // A Firespring download is named by an id that may hold "990" by chance: that alone is not a filing.
  'https://wmmi.org/file_download/inline/2c1d0990-4b8e-4f6a-9d2e-7a3b5c6d8e9f',
  'https://account.appfolio.com/resident/sign-in', 'https://forms.gle/abcdEFGH12345', 'https://example.org/login', 'https://example.org/hash/tables',
  widget, `${widget}&key=REDACTED`,
  // A share link to one file names no folder, so it may stay.
  'https://example-my.sharepoint.com/:b:/p/someone/AbCdEfGh123?e=xyz', 'https://www.goto.com/', 'https://zoom.us/', 'https://www.webex.com/',
  'https://example.org/990-main-st/', 'https://example.org/annual-report-2025.pdf',
  'https://www.google.com/recaptcha/api2/bframe', 'https://www.youtube.com/watch?v=EXAMPLE0000', 'https://example.org/users/home/',
]) assert.equal(mayNotKeep(fine), '', `the check should allow ${fine}`);
assert.equal(redact('"https://www.instagram.com/p/EXAMPLE/?stkn=abc123"'), '"https://www.instagram.com/p/EXAMPLE/"');
assert.equal(redact('https://www.google.com/recaptcha/api2/anchor?ar=1&k=6LeEXAMPLE&co=x&cb=y'), 'https://www.google.com/recaptcha/api2/anchor');
assert.equal(redactAll('see C:\\Users\\ExampleProfile\\Desktop\\x.pdf here'), 'see [redacted: local file path] here');
for (const t of ['C:\\Users\\ExampleProfile\\x', 'mailto:C:/Users/ExampleProfile/x', 'C%3A%5CUsers%5CExampleProfile', '/home/example/Documents/x']) assert.ok(localDrive(t), `the check should find a local path in ${t}`);
for (const t of ['Colorado: Users of the museum', '/who-we-are/team.html', 'https://example.org/users/home/']) assert.ok(!localDrive(t), `the check should allow ${t}`);

// What the crawl saves goes through the same rule.
assert.equal(redact(`[Button: FY23 Budget](${sheet})`), '[Button: FY23 Budget]([redacted: board file])');
assert.equal(redact(`"href": "${drive}"`), '"href": "[redacted: board file]"');
assert.equal(redact(`[Embed: ${widget}&key=${fake}&x=1]`), `[Embed: ${widget}&key=REDACTED&x=1]`);
assert.equal(redact(`(https://case.example/auto-login/${fake})`), '([redacted: sign-in link])');
assert.equal(redact(`See ${widget}.`), `See ${widget}.`);
assert.equal(redact('Join at https://meet.goto.com/123456789 now'), 'Join at [redacted: meeting link] now');
assert.equal(redact('"https://case.example/uploads/2023_PublicInspectionTaxDocuments.pdf"'), '"[withheld: tax filing, not linked or served]"');
assert.equal(redact('"href": "https://l.facebook.com/l.php?u=http%3A%2F%2Fcase.example%2F%3Ffbclid%3DIwAR0abcDEF&h=AT0x"'), '"href": "http://case.example/?fbclid=REDACTED"');
assert.equal(redact('https://case.example/?a=1&fbclid=IwAR0abc#top'), 'https://case.example/?a=1&fbclid=REDACTED#top');
assert.equal(mayNotKeep('http://case.example/?fbclid=REDACTED'), '', 'a redacted click id is fine');
assert.notEqual(mayNotKeep('https://l.facebook.com/l.php?u=http%3A%2F%2Fcase.example%2F&h=AT0x'), '', 'a Facebook wrapper is unwrapped');
assert.equal(redact('"href": "https://example-my.sharepoint.com/:b:/r/personal/a_b_com/Documents/x.pdf?csf=1"'), '"href": "[redacted: personal file path]"');
// A dial-in code beside its label goes; the label stays, so the page still reads.
for (const [said, kept] of [['Access Code: 123-456-789', 'Access Code: [redacted]'], ['Meeting ID 812 3456 7890', 'Meeting ID: [redacted]'], ['Passcode: 482193', 'Passcode: [redacted]'], ['Conference number: 5551234', 'Conference number: [redacted]']]) {
  assert.equal(redactAll(said), kept); assert.ok(said.match(DIAL_CODE), `the check should find "${said}"`);
}
for (const fine of ['Call 719-475-1422 to see if you qualify.', 'Monday Nov. 7, 2022 5:30 to 6:30 PM', 'Access Code: [redacted]', 'the meeting on 11-7-2022']) assert.equal(fine.match(DIAL_CODE), null, `the check should allow "${fine}"`);

assert.ok(`"apiKey":"AIza${fake}"`.match(MAPS_KEY), 'the check should find a Maps key outside an address');
assert.equal('AIzaSy'.match(MAPS_KEY), null);

const TEXT = /\.(md|mdx|json|csv|txt|html?|xml|ya?ml|astro|ts|tsx|js|mjs|cjs|css|svg)$/i;
const found = [];
let files = 0, links = 0;
for (const root of ['docs', 'src', 'public']) {
  for (const f of fs.readdirSync(root, { recursive: true })) {
    const file = path.join(root, f);
    if (!TEXT.test(file) || !fs.statSync(file).isFile()) continue;
    files++;
    for (const [n, line] of fs.readFileSync(file, 'utf8').split('\n').entries()) {
      // The code itself is never printed either.
      if (MAPS_KEY.test(line)) found.push(`${file}:${n + 1}: a Google Maps key`);
      MAPS_KEY.lastIndex = 0;
      if (localDrive(line)) found.push(`${file}:${n + 1}: a local drive or profile path`);
      for (const m of line.matchAll(DIAL_CODE)) found.push(`${file}:${n + 1}: a dial-in code labeled "${m[0].replace(/[\d -]+$/, '').trim()}"`);
      for (const [href] of line.matchAll(URLS)) {
        links++;
        const why = mayNotKeep(href.replace(/[.,;:!?]+$/, ''));
        // The address itself is never printed: the log would publish it again.
        if (why) found.push(`${file}:${n + 1}: ${why}, on ${new URL(href).hostname}`);
      }
    }
  }
}
assert.deepEqual(found, [], `These may not be kept in docs/, src/, or public/. Put [redacted] in place of the address or code, or REDACTED in place of a key:\n${found.join('\n')}\n`);
console.log(`check-secrets: ${links} addresses in ${files} files under docs/, src/, and public/, and none signs anyone in, carries a token, a key (a Google Maps key included), a Mailchimp or ad click id, or a Facebook link wrapper, opens a private file, names a personal file path or a place on a local drive, carries a share or widget parameter, joins a meeting, or is a tax filing; no dial-in code is kept`);
