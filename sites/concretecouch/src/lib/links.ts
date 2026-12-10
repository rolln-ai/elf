// Where a link set in the CMS may go. Every editable link is parsed as a URL
// and checked here before a build can finish, so a content edit cannot send a
// visitor to an unrelated donation, ticket, or sign-up page, or to a
// javascript: or data: address. The hosts live in link-hosts.json.
// This file imports nothing from Astro, so the content schema, the settings
// loader, and the build scripts can all use it.
import hosts from './link-hosts.json' with { type: 'json' };

type Group = 'site' | 'giving' | 'maps' | 'social' | 'archive' | 'preview';
const list = (groups: Group[]) => groups.flatMap((g) => hosts[g]);
const BASE = 'https://local.invalid';

/** A page on this site: /path, with an optional query or #anchor. */
export function localPath(href: string): boolean {
  if (typeof href !== 'string' || !/^\/(?![/\\])[^\s\\]*$/.test(href)) return false;
  try {
    const u = new URL(href, BASE);
    return u.origin === BASE && !/[\u0000-\u001f]/.test(href);
  } catch {
    return false;
  }
}

/** An https address on one of the named groups of hosts, with no user name or odd port. */
export function approvedUrl(href: string, groups: Group[]): boolean {
  if (typeof href !== 'string' || !/^https:\/\//i.test(href.trim())) return false;
  try {
    const u = new URL(href.trim());
    return u.protocol === 'https:' && !u.username && !u.password && !u.port && list(groups).includes(u.hostname.toLowerCase());
  } catch {
    return false;
  }
}

/** A mailto: link to one of the organization's own mail domains. */
export function ownMail(href: string): boolean {
  const m = /^mailto:([^?\s]+)(\?[^\s]*)?$/i.exec(typeof href === 'string' ? href.trim() : '');
  if (!m) return false;
  const at = m[1].lastIndexOf('@');
  return at > 0 && hosts.mail.includes(m[1].slice(at + 1).toLowerCase()) && /^[A-Za-z0-9._%+-]+$/.test(m[1].slice(0, at));
}

// The rule for each kind of link field.
export const rules = {
  /** Header, menu, footer, and phone dock: pages on this site only. */
  nav: (h: string) => localPath(h),
  /** Buttons and text links in page content. */
  action: (h: string) => localPath(h) || approvedUrl(h, ['site', 'giving', 'archive', 'maps']) || ownMail(h),
  /** RSVP and ticket links on events. */
  rsvp: (h: string) => approvedUrl(h, ['site', 'giving']),
  /** Map links. */
  map: (h: string) => approvedUrl(h, ['maps']),
  /** Social profiles. */
  social: (h: string) => approvedUrl(h, ['social']),
};
export const say = {
  nav: 'must be a page on this site, starting with / (for example /volunteer)',
  action: `must be a page on this site (starting with /), an email to the organization, or an https address on ${list(['site', 'giving', 'archive', 'maps']).join(', ')}`,
  rsvp: `must be an https address on ${list(['site', 'giving']).join(', ')}`,
  map: `must be an https address on ${list(['maps']).join(', ')}`,
  social: `must be an https address on ${list(['social']).join(', ')}`,
};
export type Rule = keyof typeof rules;

/** Stops the build with a plain message when a link breaks its rule. */
export function mustBe(rule: Rule, href: unknown, where: string): void {
  if (typeof href !== 'string' || !rules[rule](href)) {
    throw new Error(`${where} ${say[rule]}. It is ${JSON.stringify(href)}. To allow a new host, add it to src/lib/link-hosts.json.`);
  }
}

/** A link inside page text (Markdown): a web address, an email, a phone number, a page here, or an anchor. */
export const safeHref = (href: string): boolean => /^(https?:\/\/|mailto:|tel:|\/(?![/\\])|#)/i.test(href.trim()) && !/[\u0000-\u001f]/.test(href);
