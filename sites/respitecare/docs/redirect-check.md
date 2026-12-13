# Redirect check

Checked 2026-12-13 against https://respitecare.elf.rolln.ai. Source: `docs/url-map.csv`, which lists every URL in respitecareinc.org's sitemaps (pages, author archives, and the one category), the three PDFs the crawled pages link to, and the two older addresses the home page still links to.

| Measure | Count |
| --- | --- |
| Old URLs checked | 69 |
| Kept: answer 200 at the same path | 39 |
| One 301 to an address that answers 200 | 22 |
| 410 Gone | 8 |
| 404 | 0 |
| Redirect chains | 0 |
| Redirects that land on the home page | 0 |
| Failures | 0 |
| Responses with `X-Robots-Tag: noindex` | 69 of 69 |
| Old page paths asked for again with a trailing slash | 65 |
| Of those, the ones that reach the same place in one hop | 65 |

By kind: pages, 39 kept, 19 redirected, 5 gone. Author and category archives, 0 kept, 0 redirected, 3 gone. Linked PDFs (`/wp-content/uploads/...`), 0 kept, 3 redirected, 0 gone.

No redirect lands on the home page. The old site's addresses have no trailing slash, and each answers at that address with no bounce. Asked for with a slash, a kept page answers 308 to the address without it, a moved page still answers one 301 straight to its new page, and a gone page answers 410.

The three PDFs are not in the crawl, so they redirect to the page that carries their content for now. At cutover they go back in `public/` at their old paths and the rows go back to `kept` (HANDOFF.md).

The reason for each row is in the notes column of the map.

Rerun: `node scripts/check-redirects.mjs https://respitecare.elf.rolln.ai`
