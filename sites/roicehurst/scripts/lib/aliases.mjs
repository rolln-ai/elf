// The old site's short links and where each one lands on this site. Used by
// the content import (so body links go straight to the page, with no redirect
// hop) and by scripts/url-map.mjs (so the old short link still works).
export const ALIASES = {
  '/petpantry/': '/programs/petpantry/',
  '/clinic/': '/programs/low-cost-vaccination-clinic/',
  '/boarding/': '/programs/crisis/',
  '/spayneuter/': '/programs/spayneuter/',
  '/homewardhounds/': '/programs/homewardhounds/',
  '/behaviorcounseling/': '/programs/behavior/',
  '/behavior/': '/programs/behavior/',
  '/smartgiving/': '/support/smartgiving/',
  '/wishlist/': '/support/wishlist/',
  '/corporate/': '/support/corporate/',
  '/legacy/': '/support/legacy/',
  '/veterinaryresources/': '/resources/veterinaryresources/',
  '/events/': '/calendar/',
  '/home1/': '/',
  '/petpoint-2/': '/adopt/',
  '/givetokittens/': '/donate/',
  '/hito/': '/donate/',
  '/lea/': '/donate/',
  '/gift/': '/donate/',
  '/luncheon/': '/support/legacy/',
  '/blog/': '/resources/blog/',
  '/stories/': '/about/stories/',
  '/staff/': '/about/staff/',
  '/board/': '/about/board/',
  '/contact/': '/about/contact/',
  '/jakesfund/': '/about/jakesfund/',
  '/lost/': '/resources/lost/',
  '/found/': '/resources/found/',
};
const HOST = /^https?:\/\/(?:www\.)?rhhumanesociety\.org/i;
// A link on the old site as a path on this one; null for anything else.
// Uploaded files (PDFs and images) stay on the old host until cutover.
export function internalPath(url) {
  if (!HOST.test(url) && !url.startsWith('/')) return null;
  let rest = url.replace(HOST, '') || '/';
  if (/^\/wp-content\//.test(rest)) return null;
  let [path, hash = ''] = rest.split('#');
  path = path.split('?')[0];
  if (!path.endsWith('/') && !/\.[a-z0-9]{2,5}$/i.test(path)) path += '/';
  path = path.replace(/\/{2,}/g, '/').toLowerCase();
  path = ALIASES[path] ?? path;
  return path + (hash ? `#${hash}` : '');
}
