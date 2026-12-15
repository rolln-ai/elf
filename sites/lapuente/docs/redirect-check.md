# Redirect check

Checked 2026-12-15 against https://lapuente.elf.rolln.ai. Source: `docs/url-map.csv`: the 38 paths in lapuentehome.org's sitemap, all kept at the same address, and 1 new page (`/get-help`).

| Measure | Count |
| --- | --- |
| Paths checked | 39 |
| Answer 200 at the exact path, with no redirect | 39 |
| One 301 to a page that answers 200 | 0 |
| 410 Gone | 0 |
| 404 | 0 |
| Redirect chains | 0 |
| Redirects that land on the home page | 0 |
| Failures | 0 |
| Paths asked for again with a trailing slash | 38 |
| Of those, the ones that reach the exact path in one 308 | 38 |
| Paths answered with both `noindex` and `nofollow` in `X-Robots-Tag` | 39 of 39 |
| Every answer asked for (the paths, the same paths with a slash, and a made-up address for the 404) with both | 78 of 78 |

No old address moves, so there are no 301s and nothing lands on the home page. La Puente's Webflow site writes every address without a trailing slash, and so does this one: the exact old path answers 200, and the same path with a slash added answers one 308 to it.

This is a preview host, so an answer without both `noindex` and `nofollow` counts as a failure.

The reason for each row is in the notes column of the map.

Rerun: `node scripts/check-redirects.mjs https://lapuente.elf.rolln.ai`
