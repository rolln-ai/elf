// Where a link set in the CMS, or written in a page's content file, may go.
// Every such link is parsed as a URL and checked here before a build can
// finish, so a content edit cannot send a visitor to an unrelated donation,
// sign-up, or payment page, or to a javascript: or data: address. The hosts
// and the exact addresses live in link-hosts.json.
// This file imports nothing from Astro, so the content schema, the settings
// loader, and the build scripts can all use it.
import hosts from './link-hosts.json' with { type: 'json' };

type Group = 'site' | 'giving' | 'forms' | 'documents' | 'social' | 'video' | 'shops' | 'public' | 'partners';
/** The two addresses that take money: exact, not just the host. */
export const pinned = { giving: hosts.pinned.donate, coloradoGives: hosts.pinned.coloradoGives } as const;
type Pin = keyof typeof pinned;
const isPin = (rule: string): rule is Pin => rule in pinned;
/** La Puente's gift-fund forms for single events, each by its exact address. */
const giftFunds: string[] = hosts.giftFunds.allowed;
/** La Puente's own sign-up and application forms, each by its exact address. */
const listedForms: string[] = hosts.listedForms.allowed;
const list = (groups: Group[]) => groups.flatMap((g) => hosts[g]);
const BASE = 'https://local.invalid';

/** A page on this site: /path, with an optional query or #anchor. */
export function localPath(href: unknown): boolean {
  if (typeof href !== 'string' || !/^\/(?![/\\])[^\s\\]*$/.test(href)) return false;
  try {
    const u = new URL(href, BASE);
    return u.origin === BASE && !/[\u0000-\u001f]/.test(href);
  } catch {
    return false;
  }
}

/** An https address on one of the named groups of hosts, with no user name or odd port. */
export function approvedUrl(href: unknown, groups: Group[]): boolean {
  if (typeof href !== 'string' || !/^https:\/\//i.test(href.trim())) return false;
  try {
    const u = new URL(href.trim());
    return u.protocol === 'https:' && !u.username && !u.password && !u.port && list(groups).includes(u.hostname.toLowerCase());
  } catch {
    return false;
  }
}
const exactly = (href: unknown, want: string) => typeof href === 'string' && href.trim() === want && approvedUrl(want, ['giving']);
const listed = (h: unknown, all: string[], group: Group) => typeof h === 'string' && all.includes(h.trim()) && approvedUrl(h, [group]);
const mailOk = (h: string) => new RegExp(`^mailto:[A-Za-z0-9._%+-]+@(${hosts.mail.map((m) => m.replace(/\./g, '\\.')).join('|')})$`).test(h);
const telOk = (h: string) => /^tel:\+1[0-9]{10}$/.test(h);

// The rule for each kind of link field.
export const rules = {
  /** The Donate button: La Puente's own Little Green Light form, exactly. */
  giving: (h: unknown) => exactly(h, pinned.giving),
  /** The Colorado Gives link: La Puente's own page there, exactly. */
  coloradoGives: (h: unknown) => exactly(h, pinned.coloradoGives),
  /** An event's gift-fund form: one of the listed forms, exactly. Never the Donate address. */
  giftFund: (h: unknown) => listed(h, giftFunds, 'giving'),
  /** A sign-up or application form: one of the listed forms, exactly. */
  form: (h: unknown) => listed(h, listedForms, 'forms'),
  /** A newsletter issue or a document La Puente shares from Google Drive. */
  document: (h: unknown) => approvedUrl(h, ['documents']),
  /** Social profiles. */
  social: (h: unknown) => approvedUrl(h, ['social']),
  /** An Amazon wish list, and nothing else on Amazon. */
  wishlist: (h: unknown) => approvedUrl(h, ['shops']) && /^https:\/\/www\.amazon\.com\/registries\/gl\/guest-view\/[A-Z0-9]{8,16}$/.test(String(h).trim()),
  /** La Puente's own site. */
  site: (h: unknown) => approvedUrl(h, ['site']),
  /** Any link in a page's text: a page here, an address at lapuente.net, a plain
   *  phone number, a pinned or listed address, or one of the named hosts. A host that
   *  takes money or holds a form is never allowed by its host alone. */
  page: (h: unknown): boolean =>
    typeof h === 'string' && (localPath(h) || mailOk(h) || telOk(h) || exactly(h, pinned.giving) || exactly(h, pinned.coloradoGives) ||
      listed(h, giftFunds, 'giving') || listed(h, listedForms, 'forms') ||
      (approvedUrl(h, ['site', 'social', 'video', 'shops', 'public', 'partners', 'documents']) && !/^https:\/\/docs\.google\.com\/forms\//.test(h))),
};
export type Rule = keyof typeof rules;
const hostsFor: Record<Rule, Group[]> = {
  giving: ['giving'], coloradoGives: ['giving'], giftFund: ['giving'], form: ['forms'], document: ['documents'],
  social: ['social'], wishlist: ['shops'], site: ['site'], page: ['site', 'social', 'video', 'shops', 'public', 'partners', 'documents'],
};
export const say = (rule: Rule) =>
  isPin(rule) ? `must be exactly ${pinned[rule]}`
    : rule === 'giftFund' ? 'must be one of the gift-fund forms listed by its exact address in giftFunds in src/lib/link-hosts.json'
    : rule === 'form' ? 'must be one of the forms listed by its exact address in listedForms in src/lib/link-hosts.json'
    : `must be an https address on ${list(hostsFor[rule]).join(', ')}${rule === 'page' ? ', a page on this site starting with /, an email address at lapuente.net, a phone number, or a pinned or listed address in src/lib/link-hosts.json' : ''}`;

/** Stops the build with a plain message when a link breaks its rule. */
export function mustBe(rule: Rule, href: unknown, where: string): void {
  if (typeof href !== 'string' || !rules[rule](href)) {
    const how = isPin(rule) ? 'That address is pinned. To change it, change its pinned value in src/lib/link-hosts.json in the same reviewed commit.' : 'To allow a new host or address, add it to src/lib/link-hosts.json in code review.';
    throw new Error(`${where} ${say(rule)}. It is ${JSON.stringify(href)}. ${how}`);
  }
}

/** A YouTube video id, and nothing else. */
export const videoId = (id: unknown): id is string => typeof id === 'string' && /^[A-Za-z0-9_-]{11}$/.test(id);
