# Respite Care

A rebuild of [respitecareinc.org](https://respitecareinc.org/) for Respite Care, Inc., which gives families of children with developmental disabilities the gift of time: specialized child care, 24 hours a day, 7 days a week, at its home in Timnath, Colorado. Elf Days, Day 12. It was built as a gift, from their own words and photos, using the approved concept "Painted Edges" (opus-alt).

- Preview: https://respitecare.elf.rolln.ai/ (noindexed)
- Handoff notes for Respite Care: [HANDOFF.md](HANDOFF.md)
- Redirect check: [docs/redirect-check.md](docs/redirect-check.md)

## What is here

| Path | What it holds |
| --- | --- |
| `src/pages/` | The home page, 38 inner pages, the 404 page, the removed-page notice, the editor at `/admin/`, and two sign-in functions under `/api/` |
| `src/content/` | What editors change: events, notices, home page copy, age groups, activities, and contact details and links |
| `src/styles/tokens.css` | Every color, each with one role |
| `src/styles/global.css` | The rest of the styles. It uses the roles, never a raw hex |
| `src/lib/edges.json`, `src/components/Edge.astro` | The painted brush edges between bands (`scripts/edges.mjs` draws them) |
| `src/lib/link-hosts.json`, `src/lib/links.ts` | The hosts an editor may link to, and the ten pinned links |
| `public/js/site.js` | Events moving to Past, date-bound words, all in Denver time; the page menu |
| `src/lib/share.json`, `scripts/og.mjs` | The seven share images and their alt text |
| `docs/url-map.csv` | Every old address and where it goes |
| `docs/crawl/`, `docs/photos/` | The source: a crawl of respitecareinc.org from December 12, 2026, the Impact Report and brochure text, and the photos |
| `concepts/`, `gallery/` | The homepage concepts and their gallery, kept as they were |

## Run it

```
fnm use
pnpm install
pnpm dev
```

`pnpm build` runs the checks, then builds. It fails on any of these:

- a color pair under its WCAG threshold,
- a link that breaks the link rules,
- a URL map out of step with the pages or `vercel.json`,
- an editor config that doesn't match the content files,
- an em dash or a missing Oxford comma,
- a dead internal link.

## Checks

The browser checks use the Playwright install at the repo root and need a running site. Start one with `pnpm build && pnpm serve`, which serves `http://localhost:41130`.

| Command | What it checks |
| --- | --- |
| `node scripts/contrast.mjs` | 29 color pairs, in the default palette and with more contrast on. `--tokens` prints the table |
| `node scripts/check-edges.mjs <url> <paths>` | Every item on the 12-column grid, one left edge per page, at 1440, 1280, 1024, 768, 390, and 320 |
| `node scripts/check-overflow.mjs <url> <paths> [--widths ...] [--spacing]` | Nothing cut off sideways, with WCAG text spacing if asked |
| `node scripts/check-focus.mjs <url> <paths>` | Tabs through every page at 390 and 1440: ring visible, on screen, targets at least 48 by 48px |
| `node scripts/check-dates.mjs [url]` | Moves the browser clock: events moving to Past, the home Coming up slot, Colorado Gives Day before and after, `?date=` on preview hosts only, and the page menu |
| `node scripts/check-motion.mjs [url] [paths]` | Each drawn edge follows the scroll to its end, and nothing moves with reduced motion |
| `node scripts/axe.mjs <url> <axe.min.js> <out.json> <paths>` | axe-core at 390 and 1440 |
| `node scripts/words.mjs [url]` | The home page's visible word count |
| `node scripts/check-redirects.mjs <url>` | Every row of the URL map against a live host; writes `docs/redirect-check.md` |
| `node scripts/og.mjs` | Redraws the share images |

`node scripts/paths.mjs > paths.txt` lists the built pages for the checks that take a list.

## Deploy

`node scripts/release.mjs` deploys to the Vercel project `elf-respitecare`. It refuses a tree with uncommitted or unpushed work, checks that every Node setting agrees, builds, deploys, and reads the deployment record back. The steps are in [HANDOFF.md](HANDOFF.md) under "Deploy". Run it from this folder, never from the repo root.

## Photos

All photos are Respite Care's own, from their site. `docs/photos.md` says where each came from. Nobody in a photo is named.
