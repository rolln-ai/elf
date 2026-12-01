# Redirect check

Checked Dec 1, 2026, 2:56 PM (America/Denver) against https://weecycle.elf.rolln.ai with `node scripts/check-redirects.mjs https://weecycle.elf.rolln.ai`.

## Summary

- Old paths inventoried in [url-map.csv](url-map.csv): **709**
- Status breakdown: **30 kept**, **674 301**, **5 410**
- Unmapped paths: **0**
- Requests made: **2115** (each path as published, plus its opposite trailing-slash form where that applies, plus the old preview host requests below)
- Passed: **2115**
- Failed: **0**
- Redirects that land on the homepage: **4** (requests for /home/, /, /?utm_source=check, which was itself a homepage URL)
- Platform 308s (trailing-slash normalisation instead of a 301): **0**
- Old preview host https://elf-weecycle.vercel.app: **713** requests (every old path, plus query-string samples), **713** answered one 301 to the same path and query on https://weecycle.elf.rolln.ai

A pass means one of three outcomes:

- A kept path answers 200 directly.
- A 301 path answers exactly one 301 whose `Location` is the mapped page, and that page answers 200. No second redirect, and no homepage landing unless the old URL was the homepage.
- A 410 path answers 410 (its slash-less form may take one 301 to the canonical URL, which answers 410).

## Where the paths came from

| Source | Paths |
| --- | ---: |
| Events Calendar API (every event, past and upcoming) | 392 |
| Yoast sitemaps (partners, venues, series, taxonomies, event categories, recurring dates) | 233 |
| Page sitemap and WordPress REST pages | 35 |
| PDFs in the media library | 15 |
| Mixed-case variants of kept pages | 13 |
| Archive, feed and alias URLs that answered on weecycle.org | 11 |
| Shortcut links in weecycle.org navigation and footer | 9 |
| added | 1 |

Not inventoried on purpose:

- About 97 image URLs listed in the sitemaps. These are files, not pages. The photos this site uses were re-hosted through its own image pipeline. The rest stay with the WordPress media library.
- WordPress system paths such as `/wp-admin/`, `/wp-login.php`, `/wp-json/` and `/xmlrpc.php`. They are not published pages.

## Failures

None.

## Full results

Every request and its outcome is in [redirect-check.csv](redirect-check.csv).
