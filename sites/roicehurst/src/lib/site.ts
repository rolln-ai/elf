import site from '../content/settings/site.json';
import nav from '../content/settings/nav.json';
import home from '../content/settings/home.json';
import staff from '../content/settings/staff.json';
import board from '../content/settings/board.json';
export { site, nav, home, staff, board };

// The demo host is noindexed. Set INDEXABLE=1 at cutover (HANDOFF.md).
export const indexable = process.env.INDEXABLE === '1';
// The newsletter form posts to Roice-Hurst's real Mailchimp list, so it is off
// unless NEWSLETTER_LIVE=1. A preview must never write to that list.
export const newsletterLive = process.env.NEWSLETTER_LIVE === '1';

// Where money, sign-ups, and adoptions go is pinned. If an edit in the CMS
// points one of these links at another host, the build stops instead of
// publishing it. To move a service, change the host here, in code review.
const pinned: Record<string, string[]> = {
  shelterluv: ['new.shelterluv.com'],
  donate: ['rhhumanesociety.app.neoncrm.com'],
  donorLogin: ['rhhumanesociety.app.neoncrm.com'],
  appeal: ['rhhumanesociety.app.neoncrm.com'],
  directMail: ['rhhumanesociety.app.neoncrm.com'],
  jakesFund: ['www.coloradogives.org'],
  volunteerApply: ['bttr.im', 'app.betterimpact.com'],
  volunteerGroup: ['bttr.im', 'app.betterimpact.com'],
  volunteerPortal: ['bttr.im', 'app.betterimpact.com'],
  fosterApply: ['bttr.im', 'app.betterimpact.com'],
  fosterPortal: ['bttr.im', 'app.betterimpact.com'],
  clinic: ['clinichq.com'],
  newsletter: ['rhhumanesociety.us17.list-manage.com'],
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
// Forms that still live on Roice-Hurst's WordPress site (Gravity Forms) are
// linked there until they are rebuilt or moved (HANDOFF.md, "Forms").
export const oldSite = (path: string) => `${site.links.oldSite}${path}`;
export const telHref = (n: string) => `tel:+1${n.replace(/\D/g, '').slice(0, 10)}`;
