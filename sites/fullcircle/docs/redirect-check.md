# Redirect check

Checked 2026-12-08 against https://elf-fullcircle-site.vercel.app. Source: `docs/url-map.csv`: every URL in fullcircleleadville.org's sitemap, the pages the live site already redirects, the six news PDFs linked from /in-the-news, and the Squarespace sitemap address.

| Measure | Count |
| --- | --- |
| Old URLs checked | 53 |
| Answer 200 at the same path | 29 |
| One 301 to a page that answers 200 | 20 |
| 410 Gone (template leftovers, never Full Circle content) | 4 |
| 404 | 0 |
| Redirect chains | 0 |
| Redirects that land on the home page | 1 |
| Failures | 0 |
| Responses with `X-Robots-Tag: noindex` | 53 of 53 |

The home page landings are old copies or aliases of the home page itself: `/work-1` (unlinked duplicate of the home page).

Rerun: `node scripts/check-redirects.mjs https://elf-fullcircle-site.vercel.app`
