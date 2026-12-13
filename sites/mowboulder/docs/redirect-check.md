# Redirect check

Checked 2026-12-13 against https://mowboulder.elf.rolln.ai. Source: `docs/url-map.csv`, which lists every URL in mowboulder.org's sitemaps, the WordPress admin address, and the older addresses that the crawled pages still link to.

| Measure | Count |
| --- | --- |
| Old URLs checked | 136 |
| Kept: answer 200 at the same path | 67 |
| One 301 to an address that answers 200 | 65 |
| 410 Gone | 4 |
| 404 | 0 |
| Redirect chains | 0 |
| Redirects that land on the home page | 0 |
| Failures | 0 |
| Responses with `X-Robots-Tag: noindex` | 136 of 136 |
| Old paths asked for again without the trailing slash | 135 |
| Of those, the ones that reach the same place in one hop | 135 |

By kind: pages, 29 kept, 26 redirected, 4 gone. Blog posts (`/YYYY/MM/slug/`), 38 kept, 2 redirected, 0 gone. Staff and board profile pages and paged lists (`/team-members/...`, `/blog/page/N/`), 0 kept, 37 redirected, 0 gone.

No redirect lands on the home page. Every old path ends in a slash, as WordPress wrote them, and answers at that address with no bounce. Asked for without the slash, a kept page answers 308 to the address with it, and a moved page still answers one 301 straight to its new page.

Not asked for: `https://www.mowboulder.org/` to `https://mowboulder.org/`. That row is about the org's own domain, which this preview does not serve; at cutover it becomes a domain redirect in Vercel (HANDOFF.md, "Removing noindex at cutover").

The reason for each row is in the notes column of the map.

Rerun: `node scripts/check-redirects.mjs https://mowboulder.elf.rolln.ai`
