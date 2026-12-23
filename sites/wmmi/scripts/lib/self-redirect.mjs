// A redirect to its own absolute address. Every redirect in routing.json today
// goes to a page on this site by path, so none can loop; but a rule that sent an
// old address to the same path on wmmi.org would be somewhere else on the demo
// hosts and would send a visitor to itself, forever, once this site is wmmi.org.
// So a build whose SITE_URL is not a demo host stops on any such rule.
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
