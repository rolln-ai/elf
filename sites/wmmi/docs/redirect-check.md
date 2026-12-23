# Redirect check

Checked 2026-12-23 against https://wmmi.elf.rolln.ai. Source: `docs/url-map.csv`, all 79 old addresses on wmmi.org: 48 kept, 18 moved, and 13 gone.

| Measure | Count |
| --- | --- |
| Paths checked | 79 |
| Answer 200 at the exact path, with no redirect | 48 of 48 kept |
| One 301 to the mapped address, a page here that answers 200 | 18 of 18 moved |
| 410 Gone | 13 of 13 gone |
| 404 | 0 |
| Redirect chains | 0 |
| Redirects that land on the home page | 0 |
| Failures | 0 |
| Paths asked for again with the slash changed (added to a moved or gone path, taken off a kept folder) | 38 |
| Of those, the ones that reach the same place (one hop, 200 for a folder, or 410 for a gone path) | 38 |
| Paths answered with both `noindex` and `nofollow` in `X-Robots-Tag` | 79 of 79 |
| Editor sign-in addresses (`/api/auth`, `/api/callback`) that answer 503 directly, with no redirect | 2 of 2 |
| Every answer asked for (the paths, the paths with a slash added, the redirect targets, the sign-in addresses, and a made-up address for the 404) with both | 138 of 138 |

WMMI's site writes its pages with .html and its section folders with a slash at the end, and this site keeps both, so every old address answers at its exact path. A folder asked for without its slash still reaches the folder. A moved path takes one 301 with or without a slash added, and a gone path answers 410 either way.

This is a preview host, so an answer without both `noindex` and `nofollow` counts as a failure.

The reason for each row is in the notes column of the map.

Rerun: `node scripts/check-redirects.mjs https://wmmi.elf.rolln.ai`

This run followed the merge to main (`dcc8c635`): 79 of 79, 0 failures. The live site is the release of commit `d48200fb` (`dpl_Aw4D9icM5ZfHXmSbRSmkEWwLHHVc`); main has the same site files apart from the X card script, which is not part of the build.
