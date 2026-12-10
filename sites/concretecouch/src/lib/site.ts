import site from '../content/settings/site.json';
import nav from '../content/settings/nav.json';
import home from '../content/settings/home.json';
export { site, nav, home };

// The demo host is noindexed. Set INDEXABLE=1 at cutover (HANDOFF.md).
export const indexable = process.env.INDEXABLE === '1';

// Where money and sign-ups go is pinned. If an edit in the CMS points one of
// these links at another host, the build stops instead of publishing it. To
// move a service, change the host here, in code review.
const pinned: Record<string, string[]> = {
  oldSite: ['www.concretecouch.org'],
  donateForm: ['www.concretecouch.org'],
  give: ['campaign.givepikespeak.org'],
  zeffy: ['www.zeffy.com'],
  archive: ['publicartarchive.org'],
  calendar: ['www.concretecouch.org'],
  contactForm: ['www.concretecouch.org'],
  planningSheet: ['www.concretecouch.org'],
};
for (const [key, hosts] of Object.entries(pinned)) {
  const value = (site.links as Record<string, string>)[key];
  let url: URL | null = null;
  try { url = new URL(value); } catch { /* reported below */ }
  if (!url || url.protocol !== 'https:' || !hosts.includes(url.hostname)) {
    throw new Error(`site.json: links.${key} must be an https address on ${hosts.join(' or ')}. It is "${value}". See src/lib/site.ts.`);
  }
}
export const isExternal = (href: string) => /^(https?:|mailto:|tel:)/.test(href);
// Forms and RSVP pages that still live on Concrete Couch's Wix site are linked
// there until they are rebuilt or moved (HANDOFF.md, "Forms and embeds").
export const oldSite = (path: string) => `${site.links.oldSite}${path}`;
export const eventPage = (slug: string) => oldSite(`/event-details-registration/${slug}`);
export const mail = (address: string, subject?: string) => `mailto:${address}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
