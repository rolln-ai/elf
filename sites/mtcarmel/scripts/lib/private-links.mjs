// What the crawl of mtcarmelcenter.org (copied from Day 17) may not keep: links that open the org's
// own files (files on Google Drive, Docs, and Sheets), its board
// portal, sign-in links, and keys. scripts/crawl.mjs cuts them as it saves, and
// scripts/check-secrets.mjs stops the build if one is in docs/ or src/.

// A long run of letters and digits that is not a plain word or number: a token.
const token = (s) => /^[A-Za-z0-9._~+-]{16,}$/.test(s) && /[0-9]/.test(s) && /[A-Za-z]/.test(s);
const PATH_NAMES = /^(auto[-_]?login|autologin|magic[-_]?link|sso[-_]?login|login[-_]?token|hash|token|session|sid|auth[-_]?token|access[-_]?token)$/i;
const QUERY_NAMES = /^(token|access_token|id_token|refresh_token|auth|auth_token|authtoken|login_token|session|session_id|sessionid|sid|phpsessid|jsessionid|sesskey|hash|key|apikey|api_key|sig|signature|ticket|otp|magic|autologin|auto_login)$/i;

/** A page of the old site that is for the board, not the public. */
export const portal = (href) => { try { return /(^|\/)[a-z0-9-]*board-portal[a-z0-9-]*(\/|$)/i.test(new URL(href).pathname); } catch { return false; } };

/** A file or folder of the org's own at Google. A Google Form is for visitors, so it may stay. */
export function ownFile(href) {
  let u;
  try { u = new URL(href); } catch { return false; }
  if (/^(drive|sheets|slides)\.google\.com$/i.test(u.hostname)) return u.pathname.length > 1;
  return /^docs\.google\.com$/i.test(u.hostname) && !/^\/forms\//.test(u.pathname) && u.pathname.length > 1;
}

/** Why an address may not be kept, or '' when it is fine. */
export function mayNotKeep(href) {
  let u;
  try { u = new URL(href); } catch { return ''; }
  if (ownFile(href)) return "a file of the org's own at Google";
  const parts = u.pathname.split('/').filter(Boolean).map((p) => { try { return decodeURIComponent(p); } catch { return p; } });
  if (parts.some((p) => /^(auto[-_]?login|magic[-_]?link)$/i.test(p))) return 'an auto-login address';
  if (/;jsessionid=/i.test(u.pathname)) return 'a session id in the address';
  for (let i = 0; i < parts.length - 1; i++) if (PATH_NAMES.test(parts[i]) && token(parts[i + 1])) return `a "${parts[i]}" token in the address`;
  for (const [name, value] of u.searchParams) {
    if (QUERY_NAMES.test(name) && token(value)) return `a "${name}" token in the address`;
    // An address inside an address, as video widgets write them.
    const inner = /^https?:\/\//i.test(value) ? mayNotKeep(value) : '';
    if (inner) return inner;
  }
  return '';
}

export const URLS = /https?:\/\/[^\s"'<>`)\]]+/gi;
/** Text with every such address cut: a key or token loses its value, and the rest go whole. */
export const redact = (text) => text.replace(URLS, (href) => {
  if (!mayNotKeep(href)) return href;
  const keyless = href.replace(/([?&](?:amp;)?)([\w-]+)=([^&#]*)/g, (m, lead, name, value) => (QUERY_NAMES.test(name) && token(value) ? `${lead}${name}=REDACTED` : m));
  return mayNotKeep(keyless) ? (ownFile(href) ? '[redacted: board file]' : '[redacted: sign-in link]') : keyless;
});
