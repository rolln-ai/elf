# Redirect check

Checked 2026-12-14 against https://durangoadulted.elf.rolln.ai. Source: `docs/url-map.csv`, which lists every URL in durangoadulted.org's sitemaps, the documents its pages link to, and the older addresses that the crawled pages still link to.

| Measure | Count |
| --- | --- |
| Old URLs checked | 198 |
| Kept: answer 200 at the same path | 69 |
| One 301 to an address that answers 200 | 124 |
| One 308 to the same page with its trailing slash | 4 |
| 410 Gone | 1 |
| 404 | 0 |
| Redirect chains | 0 |
| Redirects that land on the home page | 0 |
| Failures | 0 |
| Old URLs answered with both `noindex` and `nofollow` in `X-Robots-Tag` | 198 of 198 |
| Every answer asked for (old URLs, the same paths without a slash, the pages redirects land on, and a made-up address for the 404) with both | 374 of 374 |
| Old page paths asked for again without the trailing slash | 155 |
| Of those, the ones that reach the same place in one hop | 155 |

By kind: pages, 30 kept, 12 redirected, 1 gone. Stories, 39 kept, 0 redirected, 0 gone. WordPress tags, categories, authors, courses, feeds, and paged lists, 0 kept, 79 redirected, 0 gone. Documents (PDFs and Word files), 0 kept, 37 redirected, 0 gone.

No redirect lands on the home page. Asked for without its slash, a kept page answers 308 to the address with it, and a moved page still answers one 301 straight to its new page. The 4 rows that are a kept page's address written without its slash are answered by that same 308.

Documents are not in this repository. Each old document address redirects to the section of the page that lists it, and that page links the center's own copy until the files are copied in at cutover (HANDOFF.md, "Removing noindex at cutover").

This is a preview host, so an answer from the site without both `noindex` and `nofollow` counts as a failure. Three answers come from Vercel before the site's own rules and are outside this check: the plain `http://` address, the sign-in wall on Vercel's team-only addresses, and a blocked source map (HANDOFF.md, "Domain and search").

The reason for each row is in the notes column of the map.

Rerun: `node scripts/check-redirects.mjs https://durangoadulted.elf.rolln.ai`
