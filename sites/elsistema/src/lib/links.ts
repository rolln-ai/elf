// One rule for every link on the site. Editors can change links in the CMS, so
// each is checked here when the site is built: a page on this site, an address
// at elsistemacolorado.org, a plain US phone number, one of ESC's four Google
// Forms, a name from link-hosts.json, or a plain https address on a host listed
// there. Donate is pinned to one exact address.
import linkHosts from './link-hosts.json' with { type: 'json' };
import site from '../content/settings/site.json' with { type: 'json' };

type Named = Record<string, { address: string; on: string[] }>;
const named = linkHosts.named as Record<string, Named>;
const open = linkHosts.open as Record<string, string[]>;
export const forms = site.forms as Record<string, string>;
export const pinned = linkHosts.pinned;
/** Words that always go to one address: Donate, and the four forms. */
export const slots = linkHosts.slots as { words: string[]; goes: string }[];
const BASE = 'https://preview.invalid';
const has = (o: object, k: string) => Object.prototype.hasOwnProperty.call(o, k);

/** A page on this site, written as Squarespace does: /path with no slash at the end, and an optional #anchor. */
export function localPath(href: unknown): boolean {
  if (typeof href !== 'string' || !/^\/(?![/\\])[^\s\\?]*$/.test(href)) return false;
  if (/.\/(#|$)/.test(href)) return false;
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
  return !!u && groups.some((g) => has(open, g) && open[g].includes(u.hostname) && (g !== 'newsletter' || /^\/deliveries\/[0-9a-f-]{36}\/body\.html$/.test(u.pathname)));
}
/** A Google Form. ESC can point each of its four form links at another one. */
export function googleForm(href: unknown): boolean {
  const u = plain(href);
  return !!u && ((u.hostname === 'docs.google.com' && /^\/forms\/d\/(e\/)?[\w-]{20,}\/(viewform|edit)$/.test(u.pathname)) || (u.hostname === 'forms.gle' && /^\/\w{10,}$/.test(u.pathname)));
}
const esc = (s: string) => s.replace(/\./g, '\\.');
export const mailOk = (h: unknown): boolean => typeof h === 'string' && new RegExp(`^mailto:[A-Za-z0-9._%+-]+@(${linkHosts.mail.map(esc).join('|')})$`, 'i').test(h);
export const telOk = (h: unknown): boolean => typeof h === 'string' && /^tel:\+1[0-9]{10}$/.test(h);

/** "live:volunteer" or "form:interest" to its one address, or null. */
function byName(href: unknown): string | null {
  const m = typeof href === 'string' && /^([a-z]+):([a-z0-9-]+)$/.exec(href);
  if (!m) return null;
  if (m[1] === 'form') return has(forms, m[2]) ? forms[m[2]] : null;
  if (m[1] === 'pinned') return has(pinned, m[2]) ? pinned[m[2] as keyof typeof pinned] : null;
  return has(named, m[1]) && has(named[m[1]], m[2]) ? named[m[1]][m[2]].address : null;
}
const entries = Object.values(named).flatMap((g) => Object.values(g));
/** The address a link in the content goes to. A name becomes its one listed address. */
export const resolve = (href: string): string => byName(href) ?? href;

export const rules = {
  donate: (h: unknown) => h === pinned.donate,
  form: (h: unknown) => googleForm(h),
  social: (h: unknown) => approvedUrl(h, ['social']),
  film: (h: unknown) => approvedUrl(h, ['film']),
  report: (h: unknown) => approvedUrl(h, ['report']),
  newsletter: (h: unknown) => approvedUrl(h, ['newsletter']),
  map: (h: unknown) => approvedUrl(h, ['map']),
  /** Any link in a page. An address that has a name is written by its name. */
  page: (h: unknown): boolean => localPath(h) || mailOk(h) || telOk(h) || byName(h) !== null || (approvedUrl(h) && !entries.some((e) => e.address === h)),
};
export type Rule = keyof typeof rules;
export const say = (rule: Rule): string =>
  rule === 'donate' ? `must be exactly ${pinned.donate}`
    : rule === 'form' ? 'must be a Google Form (https://docs.google.com/forms/d/.../viewform or https://forms.gle/...)'
    : rule === 'page' ? 'must be a page on this site (/volunteer, with no slash at the end), a name from src/lib/link-hosts.json (live:volunteer), a form (form:interest), an email address at elsistemacolorado.org, a phone number, or a plain https address on a host listed there'
    : `must be a plain https address on ${open[rule].join(', ')}`;

/** Stops the build with a plain message when a link breaks its rule. */
export function mustBe(rule: Rule, href: unknown, where: string): void {
  if (!rules[rule](href)) throw new Error(`${where} ${say(rule)}. It is ${JSON.stringify(href)}. To allow a new address, add it to src/lib/link-hosts.json in a reviewed commit.`);
}
/** A link in a page's content, checked and turned into its address. */
export function to(href: string, where: string): string { mustBe('page', href, where); return resolve(href); }

/** Why a finished page may not carry an outside address, or null when it may. */
export function refused(address: string, page: string): string | null {
  const listed = entries.filter((e) => e.address === address);
  if (listed.length) return listed.some((e) => e.on.includes(page) || e.on.includes('*')) ? null : `listed for ${[...new Set(listed.flatMap((e) => e.on))].join(' and ')} only`;
  if (address === pinned.donate || Object.values(forms).includes(address) || approvedUrl(address)) return null;
  return 'not listed in src/lib/link-hosts.json';
}
const decode = (s: string) => s.replace(/&amp;|&#38;|&#x26;/gi, '&');
/** Every outside link in one built page that does not belong there. */
export const strayLinks = (html: string, page: string): string[] =>
  [...html.matchAll(/\shref="(https?:[^"]*)"/gi)].map((m) => decode(m[1])).flatMap((a) => { const why = refused(a, page); return why ? [`${a} is ${why}`] : []; });
const anchors = (html: string) => [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)].map((m) => ({
  href: decode(/\shref="([^"]*)"/i.exec(m[1])?.[1] ?? ''),
  words: m[2].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim().toLowerCase(),
}));
/** Every Donate or form link on one built page, header, dock, and footer included, that does not go where its words say. */
export function wrongSlots(html: string): string[] {
  const bad: string[] = [];
  for (const a of anchors(html)) {
    const s = slots.find((x) => x.words.some((w) => w.toLowerCase() === a.words));
    if (s && a.href !== resolve(s.goes)) bad.push(`"${a.words}" goes to ${a.href}, not ${resolve(s.goes)}`);
    if (a.href === pinned.donate && s?.goes !== 'pinned:donate') bad.push(`"${a.words}" goes to the Donate form, and its words are not listed for it`);
  }
  if (!anchors(html).some((a) => a.href === pinned.donate)) bad.push('there is no Donate button');
  return bad;
}
