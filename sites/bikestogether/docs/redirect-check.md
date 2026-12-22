# Redirect check

Checked 2026-12-22 against https://bikestogether.elf.rolln.ai. Source: `docs/url-map.csv`, all 28 old addresses on bikestogether.org: 19 kept, 7 moved, and 2 gone.

| Measure | Count |
| --- | --- |
| Paths checked | 28 |
| Answer 200 at the exact path, with no redirect | 19 of 19 kept |
| One 301 to the mapped address (a page here that answers 200, or the org's own PDF on www.bikestogether.org, which is not fetched) | 7 of 7 moved (4 to the org's PDFs) |
| 410 Gone | 2 of 2 gone |
| 404 | 0 |
| Redirect chains | 0 |
| Redirects that land on the home page | 0 |
| Failures | 0 |
| Paths asked for again with a slash added | 26 |
| Of those, the ones that take one hop to the same place (or answer 410 for a gone path) | 26 |
| Paths answered with both `noindex` and `nofollow` in `X-Robots-Tag` | 28 of 28 |
| Editor sign-in addresses (`/api/auth`, `/api/callback`) that answer 503 directly, with no redirect | 2 of 2 |
| Every answer asked for (the paths, the paths with a slash added, the redirect targets, the sign-in addresses, and a made-up address for the 404) with both | 60 of 60 |

Bikes Together's Wix site writes every address with no slash at the end, and so does this one, so every old address answers at its exact path. A kept path with a slash added takes one hop to it (a 301 for /about/, which is in the map, and Vercel's 308 for the rest). A moved path takes one 301 either way, and a gone path answers 410 either way.

This is a preview host, so an answer without both `noindex` and `nofollow` counts as a failure.

The reason for each row is in the notes column of the map.

Rerun: `node scripts/check-redirects.mjs https://bikestogether.elf.rolln.ai`

This run followed the merge to main (`558b8f6c`): 28 of 28, 0 failures. The live site is the release of commit `90573da9` (`dpl_36DLJmrHdmDPQf4m7h1eMKHyEDWM`); main has the same site files.
