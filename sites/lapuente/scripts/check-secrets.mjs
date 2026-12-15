// Stops the build when a file in docs/ or src/ holds a link that signs someone
// in: an auto-login address, or an address that carries a session or sign-in
// token. The old site published one (HANDOFF.md, "Before you go live"); the
// crawl keeps "[auto-login link removed]" in its place. Runs in "pnpm build".
//   node scripts/check-secrets.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const URLS = /https?:\/\/[^\s"'<>`)\]]+/gi;
// A long run of letters and digits that is not a plain word or number: a token.
const token = (s) => /^[A-Za-z0-9._~+-]{16,}$/.test(s) && /[0-9]/.test(s) && /[A-Za-z]/.test(s);
const PATH_NAMES = /^(auto[-_]?login|autologin|magic[-_]?link|sso[-_]?login|login[-_]?token|hash|token|session|sid|auth[-_]?token|access[-_]?token)$/i;
const QUERY_NAMES = /^(token|access_token|id_token|refresh_token|auth|auth_token|authtoken|login_token|session|session_id|sessionid|sid|phpsessid|jsessionid|sesskey|hash|key|apikey|api_key|sig|signature|ticket|otp|magic|autologin|auto_login)$/i;

/** Why a URL may not be kept, or '' when it is fine. */
export function signsIn(href) {
  let u;
  try { u = new URL(href); } catch { return ''; }
  const parts = u.pathname.split('/').filter(Boolean).map((p) => { try { return decodeURIComponent(p); } catch { return p; } });
  if (parts.some((p) => /^(auto[-_]?login|magic[-_]?link)$/i.test(p))) return 'an auto-login address';
  if (/;jsessionid=/i.test(u.pathname)) return 'a session id in the address';
  for (let i = 0; i < parts.length - 1; i++) if (PATH_NAMES.test(parts[i]) && token(parts[i + 1])) return `a "${parts[i]}" token in the address`;
  for (const [name, value] of u.searchParams) if (QUERY_NAMES.test(name) && token(value)) return `a "${name}" token in the address`;
  return '';
}

// The rule itself, with made-up addresses. None of these is a real link.
const fake = 'a1b2c3d4e5'.repeat(4);
for (const bad of [
  `https://case.example/auth/autologin/org_id/1585/hash/${fake}`, `https://case.example/auto-login/${fake}`, 'https://case.example/Auto_Login',
  `https://case.example/in?token=${fake}`, `https://case.example/in?next=/&access_token=${fake}`, `http://case.example/page?PHPSESSID=${fake}`,
  `https://case.example/app;jsessionid=${fake}`, `https://case.example/session/${fake}/home`, `https://case.example/x?sid=${fake}#top`,
]) assert.notEqual(signsIn(bad), '', `the check should refuse ${bad}`);
for (const fine of [
  'https://durangoadulted.org/', 'https://www.paypal.com/donate/?hosted_button_id=8DGWJ5NL47JX2', 'https://www.youtube.com/watch?v=bXHQIZWGKYI',
  'https://forms.office.com/Pages/ResponsePage.aspx?id=lIvIQjgQKke7ncc0DflPmueXgBFyKxZDnUURMlf4LS1UQkUyUEdGTUk1RlAySVlRVEYyUDRCVlJQRi4u',
  'https://www.google.com/maps/search/?api=1&query=701+Camino+del+Rio+Suite+301+Durango+CO+81301', 'https://example.org/login', 'https://example.org/hash/tables',
  'https://maps.googleapis.com/maps/api/js?key=REDACTED', 'https://github.com/rolln-ai/elf/commit/d59e1c9a96cedf1044488ea82d107610b1304bda',
]) assert.equal(signsIn(fine), '', `the check should allow ${fine}`);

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
        const why = signsIn(href.replace(/[.,;:!?]+$/, ''));
        // The address itself is never printed: the log would publish it again.
        if (why) found.push(`${file}:${n + 1}: ${why}, on ${new URL(href).hostname}`);
      }
    }
  }
}
assert.deepEqual(found, [], `A link that signs someone in may not be kept in docs/ or src/. Replace each with the text "[auto-login link removed]":\n${found.join('\n')}\n`);
console.log(`check-secrets: ${links} addresses in ${files} files under docs/ and src/, and none is an auto-login link or carries a session or sign-in token`);
