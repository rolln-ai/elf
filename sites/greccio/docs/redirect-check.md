# Redirect check

Checked 2026-12-20 against https://greccio.elf.rolln.ai. Source: `docs/url-map.csv`, 114 rows: 114 addresses from greccio.org (108 kept, 0 moved, and 6 gone), and 0 pages that are new.

| Measure | Count |
| --- | --- |
| Paths checked | 114 |
| Answer 200 at the exact path, with no redirect | 108 of 108 kept or new |
| One 301 to a page that answers 200 | 0 of 0 moved |
| 410 Gone | 6 of 6 gone |
| 404 | 0 |
| Redirect chains | 0 |
| Redirects that land on the home page | 0 |
| PDFs with one Content-Security-Policy, with `sandbox` | 7 of 7 |
| Failures | 0 |
| Kept and moved paths asked for again with a slash at the end | 107 |
| Of those, the ones that take one hop | 107 |
| Paths answered with both `noindex` and `nofollow` in `X-Robots-Tag` | 114 of 114 |
| Every answer asked for (the paths, the paths with a slash at the end, the redirect targets, and a made-up address for the 404) with both | 228 of 228 |

Wix writes Greccio's addresses with no slash at the end, and so does this site. A kept path typed with one takes one redirect to the right address. A moved path takes one 301 either way.

This is a preview host, so an answer without both `noindex` and `nofollow` counts as a failure.

The reason for each row is in the notes column of the map.

Rerun: `node scripts/check-redirects.mjs https://greccio.elf.rolln.ai`

This run followed the merge to main (`05bbfeba`). The live site is the release of commit `b50444b2`; main has the same site files, plus `usage.json` and the closing notes in the handoff and the security review.
