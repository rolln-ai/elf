// Stops the build when a file in docs/ or src/ holds a link it may not: one that
// signs someone in, one that carries a session, a token, or a key, or one that
// opens a file of ESC's own on Google Drive, Docs, or Sheets (the board's
// finances were linked from a page of the old site). The rule is in
// scripts/lib/private-links.mjs, which the crawl uses too. Runs in "pnpm build".
//   node scripts/check-secrets.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { mayNotKeep, portal, redact, URLS } from './lib/private-links.mjs';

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
]) assert.notEqual(mayNotKeep(bad), '', `the check should refuse ${bad}`);
for (const fine of [
  'https://www.elsistemacolorado.org/', 'https://www.youtube.com/watch?v=mVbZEMt3NfM', 'https://forms.gle/c86FBEbU7ipNfoLc8',
  'https://docs.google.com/forms/d/e/1FAIpQLSfOO27Z9QlTTl130i5vCSN032DwaROzedJyW9Y5_q5G9nLxOw/viewform',
  'https://www.zeffy.com/en-US/donation-form/annual-giving-campaign-14', 'https://example.org/login', 'https://example.org/hash/tables',
  'https://simplyk-bucket-production.s3.ca-central-1.amazonaws.com/deliveries/5b034255-288c-4183-b504-173846c24e19/body.html',
  widget, `${widget}&key=REDACTED`,
]) assert.equal(mayNotKeep(fine), '', `the check should allow ${fine}`);

// What the crawl saves goes through the same rule.
assert.equal(redact(`[Button: FY23 Budget](${sheet})`), '[Button: FY23 Budget]([redacted: board file])');
assert.equal(redact(`"href": "${drive}"`), '"href": "[redacted: board file]"');
assert.equal(redact(`[Embed: ${widget}&key=${fake}&x=1]`), `[Embed: ${widget}&key=REDACTED&x=1]`);
assert.equal(redact(`(https://case.example/auto-login/${fake})`), '([redacted: sign-in link])');
assert.equal(redact(`See ${widget}.`), `See ${widget}.`);
assert.ok(portal('https://www.elsistemacolorado.org/esc-board-portal-copy') && !portal('https://www.elsistemacolorado.org/board') && !portal('https://www.elsistemacolorado.org/board-application'), 'the crawl leaves out the board portal, and no other page');

const TEXT = /\.(md|mdx|json|csv|txt|html?|xml|ya?ml|astro|ts|tsx|js|mjs|cjs|css|svg)$/i;
const found = [];
let files = 0, links = 0;
for (const root of ['docs', 'src']) {
  for (const f of fs.readdirSync(root, { recursive: true })) {
    const file = path.join(root, f);
    if (!TEXT.test(file) || !fs.statSync(file).isFile()) continue;
    files++;
    for (const [n, line] of fs.readFileSync(file, 'utf8').split('\n').entries()) {
      for (const [href] of line.matchAll(URLS)) {
        links++;
        const why = mayNotKeep(href.replace(/[.,;:!?]+$/, ''));
        // The address itself is never printed: the log would publish it again.
        if (why) found.push(`${file}:${n + 1}: ${why}, on ${new URL(href).hostname}`);
      }
    }
  }
}
assert.deepEqual(found, [], `These links may not be kept in docs/ or src/. Put [redacted] in place of the address, or REDACTED in place of a key:\n${found.join('\n')}\n`);
console.log(`check-secrets: ${links} addresses in ${files} files under docs/ and src/, and none signs anyone in, carries a token or a key, or opens a file of ESC's own`);
