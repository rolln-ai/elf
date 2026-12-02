# Redirect check

Checked Dec 2, 2026, 2:54 AM (America/Denver) against http://localhost:4330 with `node scripts/check-redirects.mjs http://localhost:4330`.

> **Local run.** No Vercel project exists yet for this preview (Haydn deploys later). This run used `scripts/serve-local.mjs`, which serves the production build and applies `vercel.json` through Vercel's own `@vercel/routing-utils`, with the redirects ahead of the Astro adapter's trailing-slash rule as on Vercel. Re-run against https://westsidecares.elf.rolln.ai after the first deploy and replace this file.


## Summary

- Old paths inventoried in [url-map.csv](url-map.csv): **1070**
- Status breakdown: **106 kept**, **933 301**, **31 410**
- Unmapped paths: **0**
- Requests made: **1629** (each path as published, plus its opposite trailing-slash form where that applies)
- Passed: **1629**
- Failed: **0**
- Redirects that land on the homepage: **5** (requests for /?p=2375, /?page_id=2375, /home/, /index.php, which was itself a homepage URL)
- Platform 308s (trailing-slash normalisation instead of a 301): **0**

A pass means one of three outcomes:

- A kept path answers 200 directly.
- A 301 path answers exactly one 301 whose `Location` is the mapped page, and that page answers 200. No second redirect, and no homepage landing unless the old URL was the homepage.
- A 410 path answers 410 (its slash-less form may take one 301 to the canonical URL, which answers 410).

## Where the paths came from

| Source | Paths |
| --- | ---: |
| Query-string URLs (?p=, ?page_id=, ?attachment_id=) | 420 |
| Media attachment pages (WordPress REST media) | 343 |
| Archive, feed and sitemap URLs that answered on westsidecares.org | 114 |
| WordPress sitemaps (pages, posts, categories) | 62 |
| Files in the media library that no page links to | 44 |
| Links found in the pages, and legacy redirects | 40 |
| PDFs linked from pages (re-hosted) | 36 |
| Mixed-case variants of section pages | 10 |
| robots.txt and sitemap index | 1 |

Not inventoried on purpose (see docs/inventory.md and HANDOFF.md):

- Image files under `/wp-content/uploads/` (hundreds of size variants; robots.txt already kept them out of search). The photos this site uses are served from its own image pipeline.
- WordPress system paths such as `/wp-admin/`, `/wp-login.php`, `/wp-json/` and `/xmlrpc.php`. They are not published pages.
- Links that were already 404 on westsidecares.org (docs/crawl/broken-links.json).

## Failures

None.

## Full results

Every request and its outcome is in [redirect-check.csv](redirect-check.csv).
