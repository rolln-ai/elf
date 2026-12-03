// The one switch between "demo" and "live" for search engines.
//
//   PUBLIC_INDEXABLE=true   pages carry no robots meta, robots.txt points at
//                           SITE_URL's sitemap, and the preview note goes.
//   unset (the default)     every page is noindex, nofollow and shows the
//                           "Volunteer-built preview" note.
//
// The X-Robots-Tag header in vercel.json only matches *.vercel.app and
// <slug>.elf.rolln.ai hosts, so it is never sent on safehouse-denver.org
// whatever this flag says.
const env = (k: string) => String((import.meta.env as Record<string, unknown>)[k] ?? process.env[k] ?? '').trim().toLowerCase();

export const indexable = env('PUBLIC_INDEXABLE') === 'true';
