// One rule for every link on the site. Editors can change links in the CMS, so
// each is checked here when the site is built: a page on this site, an address
// at rmrp.org, a plain US phone number, a name from link-hosts.json, or a plain
// https address on a host listed there. Donate is pinned to one exact address.
import linkHosts from './link-hosts.json' with { type: 'json' };

type Named = Record<string, { address: string; on: string[] }>;
const named = linkHosts.named as Record<string, Named>;
const open = linkHosts.open as Record<string, string[]>;
export const pinned = linkHosts.pinned;
export const mailHosts = linkHosts.mail;
const BASE = 'https://preview.invalid';
const has = (o: object, k: string) => Object.prototype.hasOwnProperty.call(o, k);

/** A page on this site: /path/, with an optional query or #anchor. */
export function localPath(href: unknown): boolean {
  if (typeof href !== 'string' || !/^\/(?![/\\])[^\s\\]*$/.test(href)) return false;
  try { return new URL(href, BASE).origin === BASE && !/[\u0000-\u001f]/.test(href); } catch { return false; }
}

/** The address parsed once, if it is plain https written in its standard spelling. */
function plain(href: unknown): URL | null {
  if (typeof href !== 'string') return null;
  try {
    const u = new URL(href);
    const same = u.href === href || u.href === `${href}/`;
    return same && u.protocol === 'https:' && !u.username && !u.password && !u.port ? u : null;
  } catch { return null; }
}
/** An https address on one of the named groups of hosts (all of them by default). */
export function approvedUrl(href: unknown, groups: string[] = Object.keys(open)): boolean {
  const u = plain(href);
  // RMRP's current site is linked for its files only. Its pages are pages here.
  if (u && open.site.includes(u.hostname) && !(u.pathname.startsWith('/wp-content/uploads/') && !u.search)) return false;
  return !!u && groups.some((g) => has(open, g) && open[g].includes(u.hostname));
}
const esc = (s: string) => s.replace(/\./g, '\\.');
export const mailOk = (h: unknown): boolean => typeof h === 'string' && new RegExp(`^mailto:[A-Za-z0-9._%+-]+@(${linkHosts.mail.map(esc).join('|')})$`, 'i').test(h);
export const telOk = (h: unknown): boolean => typeof h === 'string' && /^tel:\+1[0-9]{10}$/.test(h);

/** "form:support-volunteer" to the entry listed under that name, or null. */
function byName(href: unknown) {
  const m = typeof href === 'string' && /^([a-z]+):([a-z0-9-]+)$/.exec(href);
  return m && has(named, m[1]) && has(named[m[1]], m[2]) ? named[m[1]][m[2]] : null;
}
const entries = Object.values(named).flatMap((g) => Object.values(g));
/** A form's or a ticket page's own address may not be typed into a page: only its name. */
const typedOut = (h: unknown) => typeof h === 'string' && entries.some((e) => e.address === h);
/** The address a link in the content goes to. A name becomes its one listed address. */
export const resolve = (href: string): string => byName(href)?.address ?? href;

export const rules = {
  /** The Donate button: RMRP's own donate page, exactly. */
  donate: (h: unknown) => h === pinned.donate,
  /** The donor portal, exactly. */
  portal: (h: unknown) => h === pinned.portal,
  social: (h: unknown) => approvedUrl(h, ['social']),
  store: (h: unknown) => approvedUrl(h, ['store']),
  map: (h: unknown) => approvedUrl(h, ['map']),
  /** A newsletter or annual report: a PDF on RMRP's own site, or one uploaded here. */
  document: (h: unknown) => (typeof h === 'string' && /^\/documents\/[A-Za-z0-9._-]+\.pdf$/.test(h)) || (approvedUrl(h, ['site']) && /^https:\/\/www\.rmrp\.org\/wp-content\/uploads\/[^?#]+\.pdf$/.test(String(h))),
  /** Any link in a page's text. */
  page: (h: unknown): boolean => localPath(h) || mailOk(h) || telOk(h) || h === pinned.donate || h === pinned.portal || byName(h) !== null || (approvedUrl(h) && !typedOut(h)),
};
export type Rule = keyof typeof rules;
export const say = (rule: Rule): string =>
  rule === 'donate' || rule === 'portal' ? `must be exactly ${pinned[rule]}`
    : rule === 'document' ? 'must be a PDF under https://www.rmrp.org/wp-content/uploads/ or one uploaded here (/documents/name.pdf)'
    : rule === 'page' ? 'must be a page on this site starting with /, a name from src/lib/link-hosts.json (form:support-volunteer), an email address at rmrp.org, a phone number, or a plain https address on a host listed there'
    : `must be a plain https address on ${open[rule].join(', ')}`;

/** Stops the build with a plain message when a link breaks its rule. */
export function mustBe(rule: Rule, href: unknown, where: string): void {
  if (!rules[rule](href)) throw new Error(`${where} ${say(rule)}. It is ${JSON.stringify(href)}. To allow a new address, add it to src/lib/link-hosts.json in a reviewed commit.`);
}

/** Why a finished page may not carry an outside address, or null when it may. */
export function refused(address: string, page: string): string | null {
  const listed = entries.filter((e) => e.address === address);
  if (listed.length) return listed.some((e) => e.on.includes(page)) ? null : `listed for ${[...new Set(listed.flatMap((e) => e.on))].join(' and ')} only`;
  if (address === pinned.donate || address === pinned.portal || approvedUrl(address)) return null;
  return 'not listed in src/lib/link-hosts.json';
}
/** Every outside link in one built page that does not belong there. */
export const strayLinks = (html: string, page: string): string[] =>
  [...html.matchAll(/\shref="(https?:[^"]*)"/gi)].map((m) => m[1].replace(/&amp;|&#38;|&#x26;/gi, '&')).flatMap((a) => { const why = refused(a, page); return why ? [`${a} is ${why}`] : []; });
