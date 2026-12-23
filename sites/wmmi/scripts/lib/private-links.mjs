// What the crawl of the org site (copied from Day 18) may not keep: links that open the org's
// own files (files on Google Drive, Docs, and Sheets), a file's place in someone's
// own OneDrive or SharePoint (/personal/...), its board portal, sign-in links,
// keys, online meeting links, and the dial-in codes printed beside them. scripts/crawl.mjs cuts them as it saves, and
// scripts/check-secrets.mjs stops the build if one is in docs/ or src/.

// A long run of letters and digits that is not a plain word or number: a token.
const token = (s) => /^[A-Za-z0-9._~+-]{16,}$/.test(s) && /[0-9]/.test(s) && /[A-Za-z]/.test(s);
const PATH_NAMES = /^(auto[-_]?login|autologin|magic[-_]?link|sso[-_]?login|login[-_]?token|hash|token|session|sid|auth[-_]?token|access[-_]?token)$/i;
// Ad and mail click ids name the reader who clicked (security review S6). They are cut at any depth,
// in an address inside an address too, encoded once or twice.
const CLICK_IDS = /^(fbclid|gclid|dclid|gbraid|wbraid|msclkid|igshid|yclid|mc_cid|mc_eid)$/i;
const CLICK_VALUE = /((?:^|[?&;]|%3F|%26|%253F|%2526)(?:fbclid|gclid|dclid|gbraid|wbraid|msclkid|igshid|yclid|mc_cid|mc_eid)(?:=|%3D|%253D))(?!REDACTED(?:$|[&#]|%26|%2526))[^&#]*?(?=$|[&#]|%26|%2526)/gi;
// Share and widget parameters (security review S4): Instagram's share token, share and
// referral ids, and the reCAPTCHA frame's per-load values. Cut by name, whatever the value.
export const SHARE_NAMES = /^(stkn|igsh|igshid|si|share_id|shareid|ref_src|ref_url|mibextid|xmt|bft|cb)$/i;
const RECAPTCHA = (u) => /(^|\.)(google\.com|recaptcha\.net|gstatic\.com)$/i.test(u.hostname) && /\/recaptcha\//i.test(u.pathname);
// A file's place on someone's own computer (security review S5): a drive letter with
// a profile or system folder, or a home folder, inside any scheme, decoded once or twice.
export const LOCAL_PATH = /(?<![A-Za-z0-9])[A-Za-z]:(?:\\{1,2}|\/)(?:Users|Documents and Settings|ProgramData|Windows)(?:\\{1,2}|\/)(?!\.\.\.)[^\\\/\s"'<>]+|(?:^|[\s"'(=:]|file:\/\/)\/(?:Users|home)\/[^\/\s"']+\/(?:Desktop|Documents|Downloads|OneDrive|Library|Pictures)\b/i;
const decoded = (t) => { let out = t; for (let i = 0; i < 2; i++) { try { out = decodeURIComponent(out); } catch { break; } } return out; };
/** True when the text names a place on someone's own computer, in any scheme or none. */
export const localDrive = (t) => typeof t === 'string' && (LOCAL_PATH.test(t) || LOCAL_PATH.test(decoded(t)));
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

/** A file's own place in someone's OneDrive or SharePoint, which names their account and folders. A share link (/:b:/p/name/code) is not one. */
export function personalPath(href) {
  let u;
  try { u = new URL(href); } catch { return false; }
  const host = u.hostname.toLowerCase(), p = decodeURIComponent(u.pathname).toLowerCase();
  if (/(^|\.)onedrive\.live\.com$|^1drv\.ms$/.test(host)) return true;
  return /\.sharepoint\.com$/.test(host) && /(^|\/)(personal|_layouts)\//.test(p);
}

/** A link that joins an online meeting: GoTo, Zoom, Teams, Google Meet, or Webex. */
export function meeting(href) {
  let u;
  try { u = new URL(href); } catch { return false; }
  const host = u.hostname.toLowerCase(), p = u.pathname;
  if (/(^|\.)(meet\.goto\.com|gotomeet\.me|gotomeeting\.com|goto\.com)$/.test(host) && /\d{6,}|\/join\//.test(p)) return true;
  if (/(^|\.)zoom\.(us|com)$/.test(host) && /^\/(j|w|s|my|wc)\//.test(p)) return true;
  if (/^teams\.(microsoft|live)\.com$/.test(host) && /meetup-join|\/meet\//i.test(p)) return true;
  if (host === 'meet.google.com' && p.length > 1) return true;
  return /(^|\.)webex\.com$/.test(host) && /\/(meet|join|j\.php|wbxmjs)/i.test(p);
}

// "Access Code: 123-456-789", "Meeting ID 123 4567 8901", "Passcode: 4821": a code to join a call.
export const DIAL_CODE = /\b(access|meeting|participant|attendee|conference|webinar)\s*(code|id|number|#)\s*:?\s*\d[\d -]{4,}\d|\b(passcode|pin)\s*:?\s*\d{4,}/gi;
/** Text with each labeled dial-in code cut, the label kept. */
export const redactCodes = (text) => text.replace(DIAL_CODE, (m) => `${m.replace(/[\d -]+$/, '').replace(/\s*:?\s*$/, '')}: [redacted]`);

/** Why an address may not be kept, or '' when it is fine. */
export function mayNotKeep(href) {
  if (localDrive(href)) return 'a local drive or profile path';
  let u;
  try { u = new URL(href); } catch { return ''; }
  if (RECAPTCHA(u) && u.search) return 'a reCAPTCHA frame address with its per-load values (keep the widget name and origin only)';
  if (ownFile(href)) return "a file of the org's own at Google";
  // A tax filing (a Form 990 and its e-file pages) can hold signatures, e-file PINs, and
  // donors' names and addresses (Day 20; security review S4). Never kept, whoever hosts it.
  // Wix names a file by a long hex hash, which can hold "990" by chance, so the hash is set aside first.
  if (/\.pdf$/i.test(u.pathname) && /990|8879|publicinspection|tax[-_ ]?(return|filing|document)/i.test(decodeURIComponent(u.pathname).replace(/[0-9a-f]{24,}/gi, ''))) return 'a tax filing';
  if (personalPath(href)) return 'a file path in someone’s own OneDrive or SharePoint';
  if (meeting(href)) return 'an online meeting link';
  const parts = u.pathname.split('/').filter(Boolean).map((p) => { try { return decodeURIComponent(p); } catch { return p; } });
  if (parts.some((p) => /^(auto[-_]?login|magic[-_]?link)$/i.test(p))) return 'an auto-login address';
  if (/;jsessionid=/i.test(u.pathname)) return 'a session id in the address';
  // Facebook's outbound wrapper signs the click for the reader who made it (h=, c[0]=); keep only where it goes.
  if (/^l\.(facebook|instagram)\.com$/i.test(u.hostname) && u.pathname === '/l.php') return 'a Facebook link wrapper (keep only the address inside it)';
  for (let i = 0; i < parts.length - 1; i++) if (PATH_NAMES.test(parts[i]) && token(parts[i + 1])) return `a "${parts[i]}" token in the address`;
  for (const [name, value] of u.searchParams) {
    // A Mailchimp or ad click id names the reader who clicked (Day 20 build task, security review S6).
    if (/^mc_(cid|eid)$/i.test(name) && value && value !== 'REDACTED') return 'a Mailchimp click id in the address';
    if (CLICK_IDS.test(name) && value && value !== 'REDACTED') return `a "${name}" click id in the address`;
    if (QUERY_NAMES.test(name) && token(value)) return `a "${name}" token in the address`;
    if (SHARE_NAMES.test(name) && value) return `a "${name}" share or widget parameter`;
    // An address inside an address, as video widgets write them.
    const inner = /^https?:\/\//i.test(value) ? mayNotKeep(value) : '';
    if (inner) return inner;
  }
  return '';
}

// A Google Maps API key, as Wix map widgets carry one (Day 20 build task), anywhere in a file.
export const MAPS_KEY = /AIza[0-9A-Za-z_-]{30,}/g;
export const URLS = /https?:\/\/[^\s"'<>`)\]]+/gi;
/** Text with every such address cut: a key or token loses its value, and the rest go whole. */
export const redact = (text) => text.replace(URLS, (href) => {
  if (!mayNotKeep(href)) return href;
  if (localDrive(href)) return '[redacted: local file path]';
  try {
    const s = new URL(href);
    if (RECAPTCHA(s)) return `${s.origin}${s.pathname}`;
    let cut = false;
    for (const name of [...s.searchParams.keys()]) if (SHARE_NAMES.test(name)) { s.searchParams.delete(name); cut = true; }
    if (cut && !mayNotKeep(s.href)) return s.href;
  } catch { /* not an address after all */ }
  try {
    const w = new URL(href);
    if (/^l\.(facebook|instagram)\.com$/i.test(w.hostname) && w.pathname === '/l.php' && /^https?:\/\//i.test(w.searchParams.get('u') || '')) return redact(w.searchParams.get('u'));
  } catch { /* not an address after all */ }
  const keyless = href.replace(/([?&](?:amp;)?)([\w-]+)=([^&#]*)/g, (m, lead, name, value) => (QUERY_NAMES.test(name) && token(value) ? `${lead}${name}=REDACTED` : m)).replace(CLICK_VALUE, '$1REDACTED');
  return mayNotKeep(keyless) ? (mayNotKeep(keyless) === 'a tax filing' ? '[withheld: tax filing, not linked or served]' : ownFile(href) ? '[redacted: board file]' : personalPath(href) ? '[redacted: personal file path]' : meeting(href) ? '[redacted: meeting link]' : '[redacted: sign-in link]') : keyless;
});
/** Everything the crawl may not keep, cut: the addresses above and the dial-in codes. */
export const redactAll = (text) => redactCodes(redact(text)).replace(new RegExp('(?:' + LOCAL_PATH.source + ')' + '[^\\s"\'<>)\\]]*', 'gi'), '[redacted: local file path]');
