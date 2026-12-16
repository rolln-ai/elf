# Redirect check

Checked 2026-12-16 against https://rmrp.elf.rolln.ai. Source: `docs/url-map.csv`, all 478 old addresses on rmrp.org: 201 kept, 73 moved, and 204 gone.

| Measure | Count |
| --- | --- |
| Paths checked | 478 |
| Answer 200 at the exact path, with no redirect | 201 of 201 kept |
| One 301 to a page that answers 200 | 73 of 73 moved |
| 410 Gone | 204 of 204 gone |
| 404 | 0 |
| Redirect chains | 0 |
| Redirects that land on the home page | 0 |
| Failures | 0 |
| Kept and moved paths asked for again without the trailing slash | 273 |
| Of those, the ones that take one hop | 273 |
| Paths answered with both `noindex` and `nofollow` in `X-Robots-Tag` | 478 of 478 |
| Every answer asked for (the paths, the paths without a slash, the redirect targets, and a made-up address for the 404) with both | 825 of 825 |

RMRP's WordPress site writes every address with a trailing slash, and so does this one. A kept path without the slash takes one 308 to it. A moved path takes one 301 either way.

This is a preview host, so an answer without both `noindex` and `nofollow` counts as a failure.

The reason for each row is in the notes column of the map.

Rerun: `node scripts/check-redirects.mjs https://rmrp.elf.rolln.ai`

This run followed the release of commit `a3e1d505`, which closed both reviews.
