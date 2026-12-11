# St. Francis Center

A rebuild of [sfcdenver.org](https://www.sfcdenver.org/) for St. Francis Center, a day shelter and housing provider at 2323 Curtis Street in Denver. Elf Days, Day 11. It was built as a gift, with their own words, numbers, and photos.

- Preview: https://stfrancis.elf.rolln.ai/ (noindexed)
- Handoff notes for St. Francis Center: [HANDOFF.md](HANDOFF.md)
- Design notes, color tokens, and the contrast table: [docs/design-review.md](docs/design-review.md)

## What is here

| Path | What it holds |
| --- | --- |
| `src/pages/` | 34 public pages, the 404 page, the removed-page notice, the editor at `/admin/`, and two sign-in functions |
| `src/content/` | What editors change: tours and events, job openings, hours, in-kind needs, home page copy, and contact details |
| `src/styles/tokens.css` | Every color, each with one job |
| `src/styles/global.css` | The rest of the styles. It uses the jobs, never a raw hex |
| `public/js/site.js` | Today's hours in Denver time, the Today mark on the hours sign, "Closed today" on a day in the closures list, and hiding tours that have ended |
| `src/lib/share.json`, `scripts/og.mjs` | The four share images and their alt text. `pnpm og` redraws them |
| `docs/url-map.csv` | Every old address and where it goes |
| `docs/crawl/`, `docs/photos/` | The source: a crawl of sfcdenver.org from December 11, 2026 and its photos |
| `concepts/` | The seven concepts and the blend this site was built from |

## Run it

```
fnm use
pnpm install
pnpm dev
```

`pnpm build` runs the checks and then builds. It fails on a color pair under its WCAG threshold, a link that breaks the link rules, an editor config that does not match the content files, an em dash, a missing Oxford comma, or a dead internal link.

## Checks

The browser checks use the Playwright install at the repo root and want a running site. Start one with `pnpm build && pnpm serve`, which serves `http://localhost:41110`.

| Command | What it checks |
| --- | --- |
| `node scripts/contrast.mjs` | 42 color pairs, in the default palette and with more contrast on. `--write` refreshes the tables in the design review |
| `node scripts/cvd.mjs` | How far apart the brand colors stay under protanopia, deuteranopia, and tritanopia |
| `node scripts/check-cms.mjs --browser <url>` | The editor config against the content files, then loads `/admin/` |
| `node scripts/check-dates.mjs <url>` | Moves the browser clock: past tours hide, and the hours follow Denver's day, the third Wednesday and a test closure included. Also the phone menu and the phone bar on a short screen |
| `node scripts/check-motion.mjs <url>` | The scroll-tied motion moves with the scroll and reaches its end, and reduced motion shows the finished state |
| `node scripts/check-focus.mjs <url> <paths>` | Tabs through every page at 390 and 1440: ring visible, on screen, target big enough |
| `node scripts/check-overflow.mjs <url> <paths> [--spacing]` | Nothing cut off at 320, 390, and 1440, with WCAG text spacing if asked |
| `node scripts/check-console.mjs <url> <paths>` | No console errors or failed requests |
| `node scripts/axe.mjs <url> node_modules/axe-core/axe.min.js docs/axe.json <paths>` | axe-core at 390 and 1440 |
| `node scripts/check-redirects.mjs <url>` | Every row of the URL map, and writes `docs/redirect-check.md` |
| `node scripts/shoot.mjs` | The screenshots in `docs/evidence/` |
| `node scripts/words.mjs` | The home page word count |
| `node scripts/check-guards.mjs` | Runs in the build: the link rules, the sign-in scope rules, PKCE, and the token reach check |
| `node scripts/check-vendor.mjs` | Runs in the build: the copied Decap files match the release they were checked against |

`node scripts/paths.mjs > paths.txt` lists the built pages for the checks that take a list.

## Deploy

`pnpm release` does it: it refuses a tree with uncommitted or unpushed work, checks that every Node setting agrees, builds, deploys, and reads the deployment record back. The steps it runs are in [HANDOFF.md](HANDOFF.md) under "Deploy". Deploy from this folder, never from the repo root.

## Photos

All photos are St. Francis Center's own, from their site. Four are by Marc Piscotty, © 2025, and are credited in the footer. Nobody in a photo is named.
