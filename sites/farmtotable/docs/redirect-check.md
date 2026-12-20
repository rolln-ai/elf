# Redirect check

Checked 2026-12-20 against https://farmtotable.elf.rolln.ai. Source: `docs/url-map.csv`, 142 rows: 141 addresses from coloradofarmtotable.org (121 kept, 9 moved, and 11 gone), and 1 page that is new.

| Measure | Count |
| --- | --- |
| Paths checked | 142 |
| Answer 200 at the exact path, with no redirect | 122 of 122 kept or new |
| One 301 to a page that answers 200 | 9 of 9 moved |
| 410 Gone | 11 of 11 gone |
| 404 | 0 |
| Redirect chains | 0 |
| Redirects that land on the home page | 0 |
| PDFs with one Content-Security-Policy, with `sandbox` | 9 of 9 |
| Failures | 0 |
| Kept and moved paths asked for again with a slash at the end | 130 |
| Of those, the ones that take one hop | 130 |
| Paths answered with both `noindex` and `nofollow` in `X-Robots-Tag` | 142 of 142 |
| Every answer asked for (the paths, the paths with a slash at the end, the redirect targets, and a made-up address for the 404) with both | 293 of 293 |

Wix writes CFTT's addresses with no slash at the end, and so does this site. A kept path typed with one takes one redirect to the right address. A moved path takes one 301 either way.

This is a preview host, so an answer without both `noindex` and `nofollow` counts as a failure.

The reason for each row is in the notes column of the map.

Rerun: `node scripts/check-redirects.mjs https://farmtotable.elf.rolln.ai`
