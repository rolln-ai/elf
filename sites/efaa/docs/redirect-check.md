# Redirect check

Checked Dec 3, 2026, 9:45 AM (America/Denver) against http://localhost:4343 with `node scripts/check-redirects.mjs http://localhost:4343`.

> **Local run.** This run used `scripts/serve-local.mjs`, which serves the production build and applies `vercel.json` through Vercel's own `@vercel/routing-utils`, with the redirects ahead of the Astro adapter's trailing-slash rule as on Vercel. Re-run against https://efaa.elf.rolln.ai after the first deploy and replace this file.


## Summary

- Old paths inventoried in [url-map.csv](url-map.csv): **706**
- Status breakdown: **280 kept**, **426 301**, **0 410**
- Unmapped paths: **0**
- Requests made: **1007** (each path as published, plus its opposite trailing-slash form where that applies)
- Passed: **1007**
- Failed: **0**
- Redirects that land on the homepage: **3** (requests for /?page_id=5802, /fundraise/, which was itself a homepage URL)
- Platform 308s (trailing-slash normalisation instead of a 301): **0**

A pass means one of three outcomes:

- A kept path answers 200 directly.
- A 301 path answers exactly one 301 whose `Location` is the mapped page, and that page answers 200. No second redirect, and no homepage landing unless the old URL was the homepage.
- A 410 path answers 410 (its slash-less form may take one 301 to the canonical URL, which answers 410).

## Where the paths came from

| Source | Paths |
| --- | ---: |
| Links found in the pages, and legacy redirects | 409 |
| Links inside EFAA’s own content | 203 |
| Query-string URLs (?p=, ?page_id=, ?attachment_id=) | 75 |
| Feeds, archive pages and the search URL probed on www.efaa.org | 7 |
| WordPress sitemaps (pages, posts, categories) | 7 |
| WordPress REST API links (pages, posts, history, categories, tags) | 5 |

Not inventoried on purpose (see docs/inventory.md and HANDOFF.md):

- Image files under `/wp-content/uploads/`. The images this site uses are re-hosted under `/media/` and `/_astro/`.
- WordPress system paths such as `/wp-admin/`, `/wp-login.php`, `/wp-json/` and `/xmlrpc.php`. They are not published pages.
- Links that were already 404 or 403 on www.efaa.org (docs/crawl/url-map-leftovers.json, "alreadyBroken").

## Failures

None.

## Full results

Every request and its outcome is in [redirect-check.csv](redirect-check.csv).
