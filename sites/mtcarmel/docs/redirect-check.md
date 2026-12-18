# Redirect check

Checked 2026-12-18 against https://mtcarmel.elf.rolln.ai. Source: `docs/url-map.csv`, 4119 rows: 4119 addresses from mtcarmelcenter.org (164 kept, 1 moved, and 3954 gone), and 0 pages that are new.

| Measure | Count |
| --- | --- |
| Paths checked | 4119 |
| Answer 200 at the exact path, with no redirect | 164 of 164 kept or new |
| One 301 to a page that answers 200 | 1 of 1 moved |
| 410 Gone | 3954 of 3954 gone |
| 404 | 0 |
| Redirect chains | 0 |
| Redirects that land on the home page, other than /home | 0 |
| Failures | 0 |
| Kept and moved paths asked for again with a slash at the end | 143 |
| Of those, the ones that take one hop | 143 |
| Paths answered with both `noindex` and `nofollow` in `X-Robots-Tag` | 4119 of 4119 |
| Every answer asked for (the paths, the paths with a slash at the end, the redirect targets, and a made-up address for the 404) with both | 8218 of 8218 |

Squarespace writes Mt. Carmel's addresses with no slash at the end, and so does this site. A kept path typed with one takes one redirect to the right address. A moved path takes one 301 either way.

This is a preview host, so an answer without both `noindex` and `nofollow` counts as a failure.

The reason for each row is in the notes column of the map.

Rerun: `node scripts/check-redirects.mjs https://mtcarmel.elf.rolln.ai`

This run followed the merge to main (`28cf6249`). The live site is the release of commit `ed1d73a7`; main has the same site files, plus `usage.json` and the closing notes in both reviews.
