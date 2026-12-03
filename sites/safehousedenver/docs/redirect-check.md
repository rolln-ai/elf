# Redirect check

Checked Dec 3, 2026, 7:48 AM (America/Denver) against http://localhost:4347 with `node scripts/check-redirects.mjs http://localhost:4347`.

> **Local run** against the production build, with vercel.json applied by Vercel's own @vercel/routing-utils (scripts/serve-local.mjs). Re-run against the demo host after each deploy.


## Summary

- Old paths inventoried in [url-map.csv](url-map.csv): **44**
- Status breakdown: **29 kept**, **15 301**, **0 410**
- Unmapped paths: **0**
- Requests made: **78** (each path as published, plus its opposite trailing-slash form where that applies)
- Passed: **78**
- Failed: **0**
- Redirects that land on the homepage: **2** (requests for /home, which was itself a homepage URL)
- Platform 308s (trailing-slash normalisation instead of a 301): **0**

A pass means one of three outcomes:

- A kept path answers 200 directly.
- A 301 path answers exactly one 301 whose `Location` is the mapped page, and that page answers 200. No second redirect, and no homepage landing unless the old URL was the homepage.
- A 410 path answers 410 (its slash-less form may take one 301 to the canonical URL, which answers 410).

## Where the paths came from

| Source | Paths |
| --- | ---: |
| Squarespace sitemap.xml | 27 |
| Navigation folders, links one level deep, and Squarespace system URLs that answered | 14 |
| Files linked from pages (re-hosted) and robots.txt | 3 |

Not inventoried on purpose (see docs/inventory.md):

- Squarespace platform paths (`/universal/`, `/static/`, `/api/`, `/config`, `/account`): Squarespace chrome, not published pages.
- Images on `images.squarespace-cdn.com` (another host; the photos this site uses are served from its own image pipeline).
- Guessed paths that were already 404 on safehouse-denver.org (docs/crawl/results.json).

## Failures

None.

## Full results

Every request and its outcome is in [redirect-check.csv](redirect-check.csv).
