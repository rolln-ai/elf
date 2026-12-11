# Redirect check

Checked 2026-12-11 against https://elf-stfrancis.vercel.app. Source: `docs/url-map.csv`, which lists every URL in sfcdenver.org's sitemaps (pages, the tour pages of its events plugin, and that plugin's form and category pages), the two PDFs the brief names, and eight more old addresses that the crawled pages link to.

| Measure | Count |
| --- | --- |
| Old URLs checked | 64 |
| Kept: answer 200 at the same path | 34 |
| One 301 to an address that answers 200 | 29 |
| 410 Gone | 1 |
| 404 | 0 |
| Redirect chains | 0 |
| Redirects that land on the home page | 0 |
| Failures | 0 |
| Responses with `X-Robots-Tag: noindex` | 64 of 64 |
| Old paths asked for again without the trailing slash | 61 |
| Of those, the ones that reach the same place in one hop | 61 |

By kind: pages, 32 kept, 17 redirected, 1 gone. Tour pages and events-plugin pages (`/sfc-events/`, `/mec-form/`, `/mec-category/`), 2 kept, 3 redirected, 0 gone. Photo attachment pages (`/img_.../`), 0 kept, 7 redirected, 0 gone. PDFs, 0 kept, 2 redirected, 0 gone.

No redirect lands on the home page. Every old path ends in a slash, as WordPress wrote them, and answers at that address with no bounce. Asked for without the slash, a kept page answers 308 to the address with it, and a moved page still answers one 301 straight to its new page.

2 redirects go to a file on www.sfcdenver.org: the two PDFs, which are not in the crawl. Each was checked with one HEAD request. At cutover those files must be copied into `public/wp-content/uploads/` at the same paths and the two rows changed to `kept`, or the redirects would point back at this site (HANDOFF.md, "Before cutover").

The reason for each row is in the notes column of the map.

Rerun: `node scripts/check-redirects.mjs https://elf-stfrancis.vercel.app`
