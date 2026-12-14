# Durango Adult Education Center

A rebuild of [durangoadulted.org](https://durangoadulted.org/) for the Durango Adult Education Center, which teaches free GED and English classes to adults in Durango and Cortez. Elf Days, Day 14. It was built as a gift, with their own words and photos, from the approved "gpt" concept, "Side by Side".

- Preview: https://durangoadulted.elf.rolln.ai/ (noindexed)
- Handoff notes for the center: [HANDOFF.md](HANDOFF.md)
- Redirect check: [docs/redirect-check.md](docs/redirect-check.md)

GED and English are two separate choices everywhere they appear together, each under its own question. Citizenship tutoring sits under English.

## What is here

| Path | What it holds |
| --- | --- |
| `src/pages/` | The home page, 29 inner pages, the story route (39 stories, each at its old address), the 404 page, the removed-page notice, the editor at `/admin/`, and two sign-in functions |
| `src/content/` | What editors change: events and classes, stories, staff, class schedules and test days, home page copy, gift amounts, contact details, the board, and sponsors |
| `src/styles/tokens.css` | Every color, each with one job |
| `src/styles/global.css` | The rest of the styles. It uses the jobs, never a raw hex |
| `public/js/site.js` | Events, early prices, and test days leaving the page in Denver time, the Classes menu, and videos that load only when asked |
| `src/lib/link-hosts.json`, `src/lib/links.ts` | Where a link may go. The PayPal and Colorado Gives links are pinned |
| `src/lib/share.json`, `scripts/og.mjs` | The seven share images and their alt text |
| `docs/url-map.csv` | Every old address and where it goes |
| `docs/crawl/`, `docs/photos/` | The source: a crawl of durangoadulted.org from December 14, 2026, and its photos |
| `concepts/`, `gallery/` | The homepage concepts and their gallery, kept as they were |

## Run it

```
fnm use
pnpm install
pnpm dev
```

`pnpm build` runs the checks and then builds. It fails on a color pair under its WCAG threshold, a link that breaks the link rules, a URL map out of step with the pages or `vercel.json`, an editor config that does not match the content files, an em dash, a missing Oxford comma, or a dead internal link.

## Checks

The browser checks use the Playwright install at the repo root and want a running site. Start one with `pnpm build && pnpm serve`, which serves `http://localhost:41141`.

| Command | What it checks |
| --- | --- |
| `node scripts/contrast.mjs` | 20 color pairs, in the default palette and with more contrast on. `--tokens` prints the table |
| `node scripts/check-edges.mjs <url> <paths>` | One container edge per page and every grid item on the twelve-column grid, at 1440, 1280, 1024, 768, and 390 |
| `node scripts/check-headings.mjs <url> <paths>` | No section heading alone over empty space: it stays beside its text on wide screens and sits directly above it on narrow ones, at 1440, 1280, 1024, 768, 390, and 320 |
| `node scripts/check-overflow.mjs <url> <paths> [--spacing]` | Nothing cut off at 320, 390, and 1440 (or `--widths`), with WCAG text spacing if asked |
| `node scripts/check-focus.mjs <url> <paths>` | Tabs through every page at 390 and 1440: ring visible, on screen, targets at least 48px tall |
| `node scripts/check-dates.mjs [url]` | Moves the browser clock: events, early prices, and test days leaving on time, and the Classes menu |
| `node scripts/check-motion.mjs [url]` | The train moves with the scroll and reaches its end, and nothing moves with reduced motion |
| `node scripts/axe.mjs <url> <axe.min.js> <out.json> <paths>` | axe-core at 390 and 1440 |
| `node scripts/check-redirects.mjs <url>` | Every row of the URL map against a live host, both `noindex` and `nofollow` on every answer from a preview host, and writes `docs/redirect-check.md` |
| `node scripts/og.mjs`, `node scripts/icons.mjs` | Redraw the share images and the icons |
| `node scripts/words.mjs` | The home page word count |
| `node scripts/check-map.mjs` | Runs in the build: the URL map against the pages and `vercel.json` |
| `node scripts/check-guards.mjs` | Runs in the build: the link rules (pinned money links and time sheet, listed event forms, the featured story), the story sanitizer, and the sign-in rules |
| `node scripts/check-secrets.mjs` | Runs in the build: no auto-login link and no session or sign-in token in `docs/` or `src/` |
| `node scripts/check-vendor.mjs` | Runs in the build: the copied Decap files match the release they were checked against |

`node scripts/paths.mjs > paths.txt` lists the built pages for the checks that take a list.

## Deploy

`pnpm release` does it. It refuses a tree with uncommitted or unpushed work, checks that every Node setting agrees, builds, deploys, and reads the deployment record back. The steps it runs are in [HANDOFF.md](HANDOFF.md) under "Deploy". Deploy from this folder, never from the repo root or from `gallery/`.

## Photos

All photos are the center's own, from their site. `docs/photos.md` lists where each came from. Nobody in a photo is named.
