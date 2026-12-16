# Rocky Mountain Raptor Program

A rebuild of [rmrp.org](https://www.rmrp.org/) for the Rocky Mountain Raptor Program, which rescues, treats, and releases injured hawks, owls, eagles, and falcons from Fort Collins, Colorado. Elf Days, Day 16. It was built as a gift, with their own words and photos, from the approved GPT concept, "Under the Cottonwood."

- Preview: https://rmrp.elf.rolln.ai/ (noindexed)
- Handoff notes for RMRP: [HANDOFF.md](HANDOFF.md)
- Redirect check: [docs/redirect-check.md](docs/redirect-check.md)
- What changed in their text: [docs/copy-changes.md](docs/copy-changes.md)

All 478 old addresses are accounted for: 201 kept, 73 moved with one 301, and 204 gone (410).

## What is here

| Path | What it holds |
| --- | --- |
| `src/pages/` | The home page, one route for every other page, the 404 and 410 pages, the editor at `/admin/`, and two sign-in functions |
| `src/views/` | One layout per kind of page: text, section index, raptor in distress, events, news, ambassadors, people, SOAR, the 1987 Club, the wish list, and document lists |
| `src/content/` | What editors change: `events/`, `news/` (75 posts), `ambassadors/` (35 birds), `people/` (19), `pages/` (76), and `settings/` |
| `src/styles/` | `tokens.css` holds every color, each with one job. `global.css` is the shared system and the home page. `inner.css` is the rest |
| `public/js/site.js` | The phone menu, and events that leave the page when they end, in Fort Collins time |
| `src/lib/link-hosts.json`, `src/lib/links.ts` | Where a link may go. Donate and the donor login are pinned. Every form, ticket page, and wish-list store is named once with the pages it belongs on, and a ticket page with its event |
| `src/lib/text.ts`, `src/lib/md.ts` | Markdown to page sections, and the shared facts (`{{hotline}}`, `{{mailing}}`, and so on) |
| `docs/url-map.csv` | Every old address and what it is here. `pnpm redirects` writes the 301s into `routing.json` from it |
| `routing.json` | Every header rule and redirect. `pnpm build` writes them into the finished output with `scripts/finalize-output.mjs`, ahead of the 410s |
| `docs/words-ok.txt`, `docs/labels-ok.txt` | The few lines and labels that differ from RMRP's, each with its reason |
| `docs/crawl/`, `docs/photos/` | The source: a crawl of rmrp.org from December 16, 2026, and its photos |
| `concepts/`, `gallery/` | The home page concepts and their gallery, kept as they were |

## Run it

```
fnm use
pnpm install
pnpm dev
```

`pnpm build` runs the checks, builds, and runs more checks on the result. [HANDOFF.md](HANDOFF.md) says what each one guards.

## Browser checks

These use the Playwright install at the repo root. Start the built site with `pnpm build && pnpm serve` (http://localhost:41162), and list the pages with `node scripts/paths.mjs > paths.txt`. Each takes an address, then that list or a few paths, then `--widths` if you want others.

| Command | What it checks | Last result |
| --- | --- | --- |
| `node scripts/axe.mjs http://localhost:41162 paths.txt` | axe-core at 390 and 1440 | 0 violations, 201 pages |
| `node scripts/check-edges.mjs http://localhost:41162 paths.txt` | One grid on every page at 1440, 1280, 1024, 768, and 390 | Pass, 201 pages |
| `node scripts/check-headings.mjs http://localhost:41162 paths.txt` | No heading alone over empty paper, one h1, no skipped level, and the reading measure, at six widths | Pass, 201 pages |
| `node scripts/check-overflow.mjs http://localhost:41162 paths.txt` | Nothing cut off sideways at five widths. `--spacing` adds WCAG text spacing | Pass both ways, 201 pages |
| `node scripts/check-focus.mjs http://localhost:41162 paths.txt` | Every keyboard stop shows its ring, is on screen, and is at least 48px tall | Pass, 201 pages |
| `node scripts/check-call.mjs http://localhost:41162 paths.txt` | The hotline, Donate, and When to take action can be pressed at every scroll position, at six widths, the 404 page included | Pass, 202 pages |
| `node scripts/check-right.mjs http://localhost:41162 paths.txt` | No long page leaves its right side empty at 1440 or 1280 | Pass, 201 pages; the emptiest is at 46%, and the limit is 48% |
| `node scripts/check-type.mjs http://localhost:41162 paths.txt` | No number breaks across two lines, and no text is under 18px on a phone | Pass, 202 pages |
| `node scripts/check-overlap.mjs http://localhost:41162 paths.txt` | Every line of text against the real pixels behind it, so no leaf or photo makes words hard to read, at six widths | Pass, 201 pages |
| `node scripts/check-motion.mjs http://localhost:41162 paths.txt` | The twigs beside the owl in care follow the scroll to full leaf, stand in full leaf with reduced motion, and nothing else on the site moves | Pass, 201 pages |
| `node scripts/check-dates.mjs http://localhost:41162` | Events leave by date, `?date=` works on preview hosts only, and the menu works from the keyboard and without JavaScript | Pass |
| `node scripts/check-redirects.mjs https://rmrp.elf.rolln.ai` | Every row of the URL map on a live host. Writes `docs/redirect-check.md` | Pass, 478 rows |
| `node scripts/words.mjs /` | Visible words on the home page | 428 |

Run `node scripts/og.mjs` after a bird's or a person's portrait changes. Until then their page falls back to the logo card, so a link never shows an old face. `node scripts/og.mjs` and `node scripts/icons.mjs` redraw the share images and the icons.

## Deploy

`pnpm release`, from this folder, with a clean and pushed tree. See "Deploy" in [HANDOFF.md](HANDOFF.md). Never deploy from `gallery/`, which is linked to another Vercel project.

## Photos

All photos are RMRP's own, from their site. `docs/photos.md` lists where each came from and how to treat the people and birds in them.
