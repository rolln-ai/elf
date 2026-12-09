import site from '../content/settings/site.json';
import nav from '../content/settings/nav.json';
import home from '../content/settings/home.json';
import staff from '../content/settings/staff.json';
import board from '../content/settings/board.json';
export { site, nav, home, staff, board };

// The demo host is noindexed. Set INDEXABLE=1 at cutover (HANDOFF.md).
export const indexable = process.env.INDEXABLE === '1';
export const isExternal = (href: string) => /^(https?:|mailto:|tel:)/.test(href);
// Forms that still live on Roice-Hurst's WordPress site (Gravity Forms) are
// linked there until they are rebuilt or moved (HANDOFF.md, "Forms").
export const oldSite = (path: string) => `${site.links.oldSite}${path}`;
export const telHref = (n: string) => `tel:+1${n.replace(/\D/g, '').slice(0, 10)}`;
