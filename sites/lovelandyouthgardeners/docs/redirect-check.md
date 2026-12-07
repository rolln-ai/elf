# Redirect check

Checked 2026-12-07 against https://lyg.elf.rolln.ai. Source: `docs/url-map.csv`, built from `docs/old-urls.txt` (the 67 sitemap URLs, Wayback Machine paths that once answered 200, and likely typed paths).

| Measure | Count |
| --- | --- |
| Old URLs checked | 199 |
| Answer 200 at the same path | 65 |
| One 301 to a page that answers 200 | 134 |
| 404 | 0 |
| Redirect chains | 0 |
| Redirects that land on the home page | 1 |
| Failures | 0 |
| Responses with `X-Robots-Tag: noindex` | 199 of 199 |

The home page landings are old copies or aliases of the home page itself: `/index.html` (home page of an earlier site).

Wayback Machine junk is not mapped: feeds, WordPress attachment and comment URLs, numbered query pages, and `.well-known` files. LYG's linked documents under `/uploads/` are served at the same path.

Rerun: `node scripts/check-redirects.mjs https://lyg.elf.rolln.ai`
