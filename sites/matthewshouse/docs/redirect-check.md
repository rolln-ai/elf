# Redirect check

Checked 2026-12-21 against https://matthewshouse.elf.rolln.ai. Source: `docs/url-map.csv`, all 80 old addresses on thematthewshouse.org: 54 kept, 3 moved, and 23 gone.

| Measure | Count |
| --- | --- |
| Paths checked | 80 |
| Answer 200 at the exact path, with no redirect | 54 of 54 kept |
| One 301 to a page that answers 200 | 3 of 3 moved |
| 410 Gone | 23 of 23 gone |
| 404 | 0 |
| Redirect chains | 0 |
| Redirects that land on the home page | 0 |
| Failures | 0 |
| Kept and moved paths asked for again without the trailing slash | 55 |
| Of those, the ones that take one hop | 55 |
| Paths answered with both `noindex` and `nofollow` in `X-Robots-Tag` | 80 of 80 |
| Editor sign-in addresses (`/api/auth/`, `/api/callback/`) that answer 503 directly, with no redirect | 2 of 2 |
| Every answer asked for (the paths, the paths without a slash, the redirect targets, the sign-in addresses, and a made-up address for the 404) with both | 141 of 141 |

The Matthews House's WordPress site writes every address with a trailing slash, and so does this one. A kept path without the slash takes one 308 to it. A moved path takes one 301 either way.

This is a preview host, so an answer without both `noindex` and `nofollow` counts as a failure.

The reason for each row is in the notes column of the map.

Rerun: `node scripts/check-redirects.mjs https://matthewshouse.elf.rolln.ai`

This run followed the merge to main (`1558c372`): 80 of 80, 0 failures. The live site is the release of commit `0b7da12b` (`dpl_6Da4piEaUZoLbypEHUB1ZjBtFGW9`); main has the same site files, plus the redirect-check notes, `usage.json`, and the after captures.
