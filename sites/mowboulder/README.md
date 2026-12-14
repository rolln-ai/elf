# Meals on Wheels of Boulder

A rebuild of [mowboulder.org](https://mowboulder.org/) for Meals on Wheels of Boulder, which delivers meals and a daily well-being check to Boulder residents from 3701 Canfield St. Elf Days, Day 13. It was built as a gift, with their own words, menus, and photos, from the approved "opus" concept, "The noon window".

- Preview: https://mowboulder.elf.rolln.ai/ (noindexed)
- Handoff notes for Meals on Wheels of Boulder: [HANDOFF.md](HANDOFF.md)
- Redirect check: [docs/redirect-check.md](docs/redirect-check.md)

## What is here

| Path | What it holds |
| --- | --- |
| `src/pages/` | The home page, 28 inner pages, the blog index, the blog post route (38 posts at `/YYYY/MM/slug/`), the 404 page, the removed-page notice, the editor at `/admin/`, and two sign-in functions |
| `src/content/` | What editors change: the monthly menus, events, blog posts, home page copy, the café and market, and contact details |
| `src/styles/tokens.css` | Every color, each with one job |
| `src/styles/global.css` | The rest of the styles. It uses the jobs, never a raw hex |
| `src/components/Clock.astro` | The plate clock, drawn from a start and end time |
| `public/js/site.js` | This week's menu on the home page, today on Menus, and events moving to Past, all in Denver time; the page menu |
| `src/lib/share.json`, `scripts/og.mjs` | The four share images and their alt text |
| `docs/url-map.csv` | Every old address and where it goes |
| `docs/crawl/`, `docs/photos/` | The source: a crawl of mowboulder.org from December 13, 2026, and its photos |
| `concepts/`, `gallery/` | The five homepage concepts and their gallery, kept as they were |

## Run it

```
fnm use
pnpm install
pnpm dev
```

`pnpm build` runs the checks and then builds. It fails on a color pair under its WCAG threshold, a link that breaks the link rules, a URL map out of step with the pages or `vercel.json`, an editor config that does not match the content files, an em dash, a missing Oxford comma, or a dead internal link.

## Checks

The browser checks use the Playwright install at the repo root and want a running site. Start one with `pnpm build && pnpm serve`, which serves `http://localhost:41130`.

| Command | What it checks |
| --- | --- |
| `node scripts/contrast.mjs` | 35 color pairs, in the default palette and with more contrast on. `--tokens` prints the table |
| `node scripts/check-edges.mjs <url> <paths>` | Every grid item on the ten-column grid, one left edge per page, at 1440, 1280, 1024, 768, and 390 |
| `node scripts/check-overflow.mjs <url> <paths> [--spacing]` | Nothing cut off at 320, 390, and 1440 (or `--widths`), with WCAG text spacing if asked |
| `node scripts/check-focus.mjs <url> <paths>` | Tabs through every page at 390 and 1440: ring visible, on screen, targets at least 48px tall |
| `node scripts/check-dates.mjs [url]` | Moves the browser clock: the home menu week, the empty-week fallback, today on Menus, events moving to Past, and the page menu |
| `node scripts/check-motion.mjs [url]` | The clock sweep moves with the scroll and reaches its end, and nothing moves with reduced motion |
| `node scripts/axe.mjs <url> <axe.min.js> <out.json> <paths>` | axe-core at 390 and 1440 |
| `node scripts/check-redirects.mjs <url>` | Every row of the URL map against a live host, and writes `docs/redirect-check.md` |
| `node scripts/og.mjs [url]` | Redraws the share images |
| `node scripts/words.mjs` | The home page word count |
| `node scripts/check-map.mjs` | Runs in the build: the URL map against the pages and `vercel.json` |
| `node scripts/check-guards.mjs` | Runs in the build: the link rules, the sign-in scope rules, PKCE, and the token reach check |
| `node scripts/check-vendor.mjs` | Runs in the build: the copied Decap files match the release they were checked against |

`node scripts/paths.mjs > paths.txt` lists the built pages for the checks that take a list.

## Deploy

`pnpm release` does it: it refuses a tree with uncommitted or unpushed work, checks that every Node setting agrees, builds, deploys, and reads the deployment record back. The steps it runs are in [HANDOFF.md](HANDOFF.md) under "Deploy". Deploy from this folder, never from the repo root.

## Photos

All photos are Meals on Wheels of Boulder's own, from their site. `docs/photos.md` lists where each came from. Nobody in a photo is named.
