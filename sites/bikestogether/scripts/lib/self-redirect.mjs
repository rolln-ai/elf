// A redirect to its own absolute address (security review S3). The four PDF
// rules in routing.json send each old document address to the same path on
// www.bikestogether.org. On the demo hosts that is somewhere else; once this site
// is www.bikestogether.org, each would send a visitor to itself, forever. So a
// build whose SITE_URL is not a demo host stops on any such rule, and the
// cutover steps in HANDOFF.md say what to decide first.
export const DEMO_HOST = /(^|\.)elf\.rolln\.ai$|\.vercel\.app$|^localhost$|^127\.0\.0\.1$/i;
const bare = (h) => h.toLowerCase().replace(/^www\./, '');
/** The source path a rule answers at, without the optional trailing slash. */
const pathOf = (source) => source.replace(/\{\/\}\?$/, '').replace(/\/$/, '') || '/';
/** Every redirect in the list that would point at its own address on this site. */
export function selfRedirects(redirects, siteUrl) {
  const site = new URL(siteUrl);
  if (DEMO_HOST.test(site.hostname)) return [];
  return redirects.filter((r) => {
    if (!/^https?:\/\//i.test(r.destination)) return false;
    const to = new URL(r.destination);
    return bare(to.hostname) === bare(site.hostname) && (to.pathname.replace(/\/$/, '') || '/') === pathOf(r.source);
  });
}
/** For a live check: is this absolute target the same address as the one asked for? */
export const pointsAtItself = (base, path, target) => {
  if (!/^https?:\/\//i.test(target)) return false;
  const b = new URL(base), t = new URL(target);
  return bare(t.hostname) === bare(b.hostname) && (t.pathname.replace(/\/$/, '') || '/') === (path.replace(/\/$/, '') || '/');
};
