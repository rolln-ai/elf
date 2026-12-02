// The one switch between "demo" and "live" for search engines.
//
//   PUBLIC_INDEXABLE=true   pages carry no robots meta, robots.txt points at
//                           SITE_URL's sitemap, and the preview banner goes.
//   unset (the default)     every page is noindex, nofollow and shows the
//                           "Volunteer-built preview" banner.
//
// NOINDEX=false (the switch used before) still works the same way.
// The X-Robots-Tag header in vercel.json only matches *.vercel.app and
// <slug>.elf.rolln.ai hosts, so it is never sent on westsidecares.org whatever
// this flag says.
// See docs/cutover-runbook.md, "Turn indexing on".
const env = (k: string) => String((import.meta.env as Record<string, unknown>)[k] ?? process.env[k] ?? '').trim().toLowerCase();

export const indexable = env('PUBLIC_INDEXABLE') === 'true' || env('NOINDEX') === 'false';
