# Redirect check

Checked 2026-12-17 against https://elsistema.elf.rolln.ai. Source: `docs/url-map.csv`, 281 rows: 276 addresses from elsistemacolorado.org (33 kept, 13 moved, and 230 gone), and 5 pages that are new.

| Measure | Count |
| --- | --- |
| Paths checked | 281 |
| Answer 200 at the exact path, with no redirect | 38 of 38 kept or new |
| One 301 to a page that answers 200 | 13 of 13 moved |
| 410 Gone | 230 of 230 gone |
| 404 | 0 |
| Redirect chains | 0 |
| Redirects that land on the home page | 0 |
| Failures | 0 |
| Kept and moved paths asked for again with a slash at the end | 49 |
| Of those, the ones that take one hop | 49 |
| Paths answered with both `noindex` and `nofollow` in `X-Robots-Tag` | 281 of 281 |
| Every answer asked for (the paths, the paths with a slash at the end, the redirect targets, and a made-up address for the 404) with both | 574 of 574 |

Squarespace writes ESC's addresses with no slash at the end, and so does this site. A kept path typed with one takes one redirect to the right address. A moved path takes one 301 either way.

This is a preview host, so an answer without both `noindex` and `nofollow` counts as a failure.

The reason for each row is in the notes column of the map.

Rerun: `node scripts/check-redirects.mjs https://elsistema.elf.rolln.ai`

This run followed the release of commit `ae598ac3`. The squash merge to main (`6fffc7a8`) has the same site files, plus `usage.json`.
