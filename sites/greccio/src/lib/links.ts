// One rule for every link on the site. Editors can change links in the CMS, so
// each is checked when the site is built: a page on this site, an email address
// at greccio.org, a plain US phone number, pinned:donate, or a plain https
// address on a host listed in link-hosts.json. Donate is pinned to one address.
import linkHosts from './link-hosts.json' with { type: 'json' };

const open = linkHosts.open as Record<string, string[]>;
export const pinned = linkHosts.pinned;
export const fixed = linkHosts.fixed as Record<string, string>;
export const slots = linkHosts.slots as { words: string[]; goes: string }[];
const BASE = 'https://preview.invalid';
const has = (o: object, k: string) => Object.prototype.hasOwnProperty.call(o, k);

/** A page on this site, written as Wix does: /path with no slash at the end, and an optional #anchor. */
export function localPath(href: unknown): boolean {
  if (typeof href === 'string' && /^#[a-z0-9-]+$/.test(href)) return true;
  if (typeof href !== 'string' || !/^\/(?![/\\])[^\s\\?]*$/.test(href)) return false;
  if (/.\/(#|$)/.test(href)) return false;
  try { return new URL(href, BASE).origin === BASE && !/[\u0000-\u001f]/.test(href); } catch { return false; }
}
function plain(href: unknown): URL | null {
  if (typeof href !== 'string') return null;
  try {
    const u = new URL(href);
    const same = u.href === href || u.href === `${href}/` || decodeURI(u.href) === decodeURI(href);
    return same && u.protocol === 'https:' && !u.username && !u.password && !u.port ? u : null;
  } catch { return null; }
}
/** An https address on one of the named groups of hosts (all of them by default). */
export function approvedUrl(href: unknown, groups: string[] = Object.keys(open)): boolean {
  const u = plain(href);
  return !!u && groups.some((g) => has(open, g) && open[g].includes(u.hostname));
}
const esc = (s: string) => s.replace(/\./g, '\\.');
export const mailOk = (h: unknown): boolean => typeof h === 'string' && new RegExp(`^mailto:[A-Za-z0-9._%+-]+@(${linkHosts.mail.map(esc).join('|')})(\\?subject=[^\\s"<>]*)?$`, 'i').test(h);
export const telOk = (h: unknown): boolean => typeof h === 'string' && /^tel:\+1[0-9]{10}$/.test(h);
const isFixed = (h: unknown) => Object.values(fixed).includes(h as string);

/** "pinned:donate" to its one address, or the address itself. */
export const resolve = (href: string): string => (href === 'pinned:donate' ? pinned.donate : href);

export const rules = {
  donate: (h: unknown) => h === pinned.donate,
  residents: (h: unknown) => approvedUrl(h, ['residents']),
  social: (h: unknown) => approvedUrl(h, ['social']),
  careers: (h: unknown) => approvedUrl(h, ['careers']),
  /** Any link in a page's content. Greccio's own live pages with forms are written by templates only. */
  page: (h: unknown): boolean => !isFixed(h) && (localPath(h) || mailOk(h) || telOk(h) || h === 'pinned:donate' || approvedUrl(h)),
};
export type Rule = keyof typeof rules;
export const say = (rule: Rule): string =>
  rule === 'donate' ? `must be exactly ${pinned.donate}`
    : rule === 'page' ? 'must be a page on this site (/about, with no slash at the end), pinned:donate, an email address at greccio.org, a phone number, or a plain https address on a host listed in src/lib/link-hosts.json'
    : `must be a plain https address on ${open[rule].join(', ')}`;

/** Stops the build with a plain message when a link breaks its rule. */
export function mustBe(rule: Rule, href: unknown, where: string): void {
  if (!rules[rule](href)) throw new Error(`${where} ${say(rule)}. It is ${JSON.stringify(href)}. To allow a new address, add it to src/lib/link-hosts.json in a reviewed commit.`);
}
/** A link in a page's content, checked and turned into its address. */
export function to(href: string, where: string): string { mustBe('page', href, where); return resolve(href); }

/** Why a finished page may not carry an outside address, or null when it may. */
export function refused(address: string): string | null {
  if (address === pinned.donate || isFixed(address) || approvedUrl(address)) return null;
  return 'not listed in src/lib/link-hosts.json';
}
const decode = (s: string) => s.replace(/&amp;|&#38;|&#x26;/gi, '&');
/** Every outside link in one built page that is not allowed. */
export const strayLinks = (html: string): string[] =>
  [...html.matchAll(/\shref="(https?:[^"]*)"/gi)].map((m) => decode(m[1])).flatMap((a) => { const why = refused(a); return why ? [`${a} is ${why}`] : []; });
const anchors = (html: string) => [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)].map((m) => ({
  href: decode(/\shref="([^"]*)"/i.exec(m[1])?.[1] ?? ''),
  words: (/\saria-label="([^"]*)"/i.exec(m[1])?.[1] ?? m[2].replace(/<[^>]+>/g, '')).replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim().toLowerCase(),
}));
/** Every Donate link on one built page that does not go to Colorado Gives, and any page with no Donate link. */
export function wrongSlots(html: string): string[] {
  const bad: string[] = [];
  for (const a of anchors(html)) {
    const s = slots.find((x) => x.words.some((w) => w.toLowerCase() === a.words));
    if (s && a.href !== resolve(s.goes)) bad.push(`"${a.words}" goes to ${a.href}, not ${resolve(s.goes)}`);
  }
  if (!anchors(html).some((a) => a.href === pinned.donate)) bad.push('there is no Donate link');
  return bad;
}
