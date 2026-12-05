# Redirect check

Checked Dec 5, 2026, 1:13 PM (America/Denver) against https://ensightskills.elf.rolln.ai with `node scripts/check-redirects.mjs https://ensightskills.elf.rolln.ai`.


## Summary

- Old paths inventoried in [url-map.csv](url-map.csv): **1017**
- Status breakdown: **701 kept**, **244 301**, **72 410**
- Unmapped paths: **0**
- Requests made: **1654** (each path as published, plus its opposite trailing-slash form where that applies)
- Passed: **1654**
- Failed: **0**
- Platform exceptions (Vercel collapses `//` with a 308 first, then one 301): **0** requests
- Redirects that land on the homepage: **4** (requests for /home/, /index.htm, /toc.htm, which was itself a homepage URL)
- Platform 308s (trailing-slash normalisation instead of a 301): **458**

A pass means one of three outcomes:

- A kept path answers 200 directly.
- A 301 path answers exactly one 301 whose `Location` is the mapped page, and that page answers 200. No second redirect, and no homepage landing unless the old URL was the homepage.
- A 410 path answers 410. Under `/wpa-stats-type/` it answers in place. Missing old files under `/wp-content/` and the few other retired URLs (the query forms of `/` and `/index.php`, `/ads.txt`, two stray ids, one FrontPage file) take one 301 to `/api/gone/`, which answers 410. Vercel runs server routes on a static site only for slash paths, so a file path cannot answer 410 in place.

## Where the paths came from

The 1017 old paths are every unique path found in ensightskills.org's WordPress sitemaps (130 posts, 30 pages, 23 categories, 232 tags, 14 analytics-plugin terms), the links inside its pages, and the Wayback Machine's index of the domain (827 paths, including the pre-2010 FrontPage site). Each was requested on the live site on Dec 5, 2026 without following redirects; the `status_now` column of url-map.csv records the answer. See docs/inventory.md.

Not inventoried on purpose: WordPress system paths such as `/wp-admin/`, `/wp-login.php`, `/wp-json/`, and `/xmlrpc.php`. They are not published pages.

## Failures

None.

## Full results

Every request and its outcome is in [redirect-check.csv](redirect-check.csv).
