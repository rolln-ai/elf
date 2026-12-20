# Redirect check

Checked 2026-12-20 against https://farmtotable.elf.rolln.ai. Source: `docs/url-map.csv`, 142 rows: 141 addresses from coloradofarmtotable.org (114 kept, 10 moved, and 17 gone), and 1 page that is new.

| Measure | Count |
| --- | --- |
| Paths checked | 142 |
| Answer 200 at the exact path, with no redirect | 115 of 115 kept or new |
| One 301 to a page that answers 200 | 10 of 10 moved |
| 410 Gone | 12 of 12 gone |
| 403 from the firewall, for the withheld Form 990 filings (410 in the map) | 5 of 5 |
| 404 | 0 |
| Redirect chains | 0 |
| Redirects that land on the home page | 0 |
| PDFs with one Content-Security-Policy, with `sandbox` | 3 of 3 |
| Failures | 0 |
| Kept and moved paths asked for again with a slash at the end | 124 |
| Of those, the ones that take one hop | 124 |
| Paths answered with both `noindex` and `nofollow` in `X-Robots-Tag` | 137 of 137 (the firewall's 403s are not counted) |
| Every answer asked for (the paths, the paths with a slash at the end, the redirect targets, and a made-up address for the 404) with both | 284 of 284 |

The five Form 990 filings (2020 to 2024) are withheld: each includes e-file authorization or contributor details. The map marks them 410, and a Vercel firewall rule on the project answers 403 for them on every host and deployment before the site's own 410 can, so this check expects 403 for exactly those five rows. They are asked with HEAD only, so no body is read. The firewall's 403 is Vercel's answer, not the site's, and carries no `X-Robots-Tag`; it serves nothing. The board application PDF is withheld too, and answers the site's own 410.

Wix writes CFTT's addresses with no slash at the end, and so does this site. A kept path typed with one takes one redirect to the right address. A moved path takes one 301 either way.

This is a preview host, so an answer without both `noindex` and `nofollow` counts as a failure.

The reason for each row is in the notes column of the map.

Rerun: `node scripts/check-redirects.mjs https://farmtotable.elf.rolln.ai`

This run followed the merge to main (`9e8742cd`). The live site is the release of commit `a8f692c5`; main has the same site files, plus the redirect-check notes, `usage.json`, and the after captures.
