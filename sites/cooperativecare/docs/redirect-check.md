# Redirect check

Checked Dec 4, 2026, 3:55 PM (America/Denver) against https://cooperativecare.elf.rolln.ai with `node scripts/check-redirects.mjs https://cooperativecare.elf.rolln.ai`.


## Summary

- Old paths inventoried in [url-map.csv](url-map.csv): **166**
- Status breakdown: **2 kept**, **164 301**, **0 410**
- Unmapped paths: **0**
- Requests made: **295** (each path as published, plus its opposite trailing-slash form where that applies)
- Passed: **293**
- Failed: **0**
- Platform exceptions (Vercel collapses `//` with a 308 first, then one 301): **2** requests for /get-help//get-help/258-guardian-angel-rescue-mission
- Redirects that land on the homepage: **9** (requests for /hero-a/, /hero-b/, /hero-c/, /index.htm, /index.html, /index.php, which was itself a homepage URL)
- Platform 308s (trailing-slash normalisation instead of a 301): **0**

A pass means one of three outcomes:

- A kept path answers 200 directly.
- A 301 path answers exactly one 301 whose `Location` is the mapped page, and that page answers 200. No second redirect, and no homepage landing unless the old URL was the homepage.
- A 410 path answers 410 (its slash-less form may take one 301 to the canonical URL, which answers 410).

## Where the paths came from

| Source | Paths |
| --- | ---: |
| map | 166 |

Not inventoried on purpose (see docs/inventory.md and HANDOFF.md):

- Image files under `/wp-content/uploads/`. The images this site uses are re-hosted under `/media/` and `/_astro/`.
- WordPress system paths such as `/wp-admin/`, `/wp-login.php`, `/wp-json/` and `/xmlrpc.php`. They are not published pages.
- Links that were already 404 or 403 on cooperativecare.org (docs/crawl/url-map-leftovers.json, "alreadyBroken").

## Failures

None.

## Full results

Every request and its outcome is in [redirect-check.csv](redirect-check.csv).
