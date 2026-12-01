# Redirect and link check: Elf Day hub

The hub is a new site with no old-site URLs, so it has no `docs/url-map.csv` (see "No lost paths" in `BUILD_STANDARD.md`). This check proves the hub's own links, share-card URLs, sitemap URLs, and day routes all resolve directly.

- Preview tested: https://elf-day-hub.vercel.app (production alias of Vercel project `elf-day-hub`, deployment `dpl_EhCy773G1DUvr3GVeFcwWSoDGxui`; re-run with the same result on `dpl_GfsJWM4Sk1dH5XFb3AWFXQtziUtC`, commit `e288229`)
- Run at: 2026-11-30, about 6:20 pm America/Denver
- Command: `pnpm check:links https://elf-day-hub.vercel.app` (`scripts/check-links.mjs`)
- Result: **20 URLs, all 200, no redirects, no 404s.**

## What the script does

It starts at `/`, `/robots.txt`, and `/sitemap-index.xml` and requests every same-site URL it finds with redirects disabled. That covers `href`, `src`, `srcset`, `og:url`, `og:image`, and `twitter:image` values, plus sitemap `<loc>` entries and the `Sitemap:` line. Absolute `https://elf.rolln.ai` URLs (canonical, sitemap, share cards) are rewritten to the base URL under test. Any status other than 200 fails the run, and any 3xx is reported with its `Location`. External links (GitHub, rolln.ai, the nonprofits' own sites) are out of scope.

## Output

```
200  /
200  /_astro/_slug_.BqNHyNJC.css
200  /_astro/atkinson-next.BcXVPD7q.woff2
200  /_astro/Base.BQUFAwIy.css
200  /_astro/before.CfClHPuD_1Lh3iM.webp
200  /_astro/before.CfClHPuD_1St3RT.webp
200  /_astro/before.CfClHPuD_1XkNCF.webp
200  /_astro/before.CfClHPuD_Z1s5tG2.webp
200  /_astro/before.CfClHPuD_Z208VXh.webp
200  /_astro/fraunces-display.vXPA9pC6.woff2
200  /_astro/index.CwYEVuE4.css
200  /apple-touch-icon.png
200  /days/weecycle/
200  /favicon-32.png
200  /favicon.svg
200  /og/days/weecycle-0ec6b8a4.png
200  /og/home-2a08979e.png
200  /robots.txt
200  /sitemap-0.xml
200  /sitemap-index.xml

check-links: 20 URLs, all 200 with no redirects
```

## Spot checks

| Request | Result | Expected |
| --- | --- | --- |
| `/days/weecycle` (no trailing slash) | 308 → `/days/weecycle/` → 200, one hop | Vercel's `trailingSlash: true`. Every internal link already uses the slash form, so this hop only affects hand-typed URLs. |
| `/nope/` | 404, with the custom "This parcel isn't on the wall" page (noindex) | Intended |
| `/days/WeeCycle/` | 404 | Day slugs are lowercase by schema (`^[a-z0-9-]+$`), and nothing links to a mixed-case form. |
| `/og/home.png`, `/og/days/weecycle.png` | 404 | These were the unversioned card names on the first preview. They were never posted anywhere, and design finding D9 replaced them with hashed names (`/og/home-<hash>.png`). |

## Re-running

Run `pnpm check:links <base-url>` after every deploy that adds a day, and again against `https://elf.rolln.ai` once the domain is attached. Then update this file.
