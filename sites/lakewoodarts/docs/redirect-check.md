# Redirect check

Checked 2026-12-06 against https://elf-lakewoodarts.vercel.app. Source: `docs/url-map.csv`, built from `docs/old-urls.txt` (the 482 sitemap URLs, Wayback Machine paths, linked documents, and likely typed paths).

| Measure | Count |
| --- | --- |
| Old URLs checked | 533 |
| Answer 200 at the same path | 487 |
| One 301 to a page that answers 200 | 46 |
| 404 | 0 |
| Redirect chains | 0 |
| Redirects that land on the home page | 3 |
| Failures | 0 |
| Responses with `X-Robots-Tag: noindex` | 533 of 533 |

The home page landings are old copies or aliases of the home page itself: `/home-impact` (an unused copy of the home page), `/home.html` (home page of an earlier site), `/home` (Squarespace alias of the home page).

Wayback Machine also holds pages from an unrelated community portal that used this domain before LAC (paths such as `/JavaMan`, `/Nurse`, and `/City_Resources`). Those are not LAC pages and are not mapped.

Rerun: `node scripts/check-redirects.mjs https://elf-lakewoodarts.vercel.app`
