# Mt. Carmel Wellness & Community Center

A rebuild of [mtcarmelcenter.org](https://www.mtcarmelcenter.org/) for Mt. Carmel Wellness & Community Center, a nonprofit wellness and community center in Trinidad, Colorado. Elf Days, Day 18. It was built as a gift, with their own words and photos.

The design is GPT's concept, "The Ribbon Hem", with content the other concepts added, all set in GPT's own styles (`concepts/blend/`). The striped hems of Mt. Carmel's folklórico dancers sweep into the class calendar, and come back as a gift ribbon around the Legacy Bricks.

- Preview: https://mtcarmel.elf.rolln.ai/ (noindexed)
- Handoff notes for Mt. Carmel: [HANDOFF.md](HANDOFF.md)
- Redirect check: [docs/redirect-check.md](docs/redirect-check.md)
- What changed in their text: [docs/copy-changes.md](docs/copy-changes.md)

The URL map has 4,119 rows: 164 kept at their old addresses (143 pages and 21 PDFs), 1 redirect (`/home` to `/`), and 3,954 gone (410).

## What is here

| Path | What it holds |
| --- | --- |
| `src/pages/` | The home page, the Event Calendar and each event, Wellness Programs, Our Team, Event Spaces, Sponsorship, Newsletter, one template for the other pages, the 404 and 410 pages, the editor at `/admin`, and two sign-in functions |
| `src/components/` | `Hem` is the striped hem, `Wrap` is the gift ribbon, `Gift` is the gold gift section, `Weekly` is the Every week strip, and `Header`, `Dock`, and `Footer` hold the phones and Donate |
| `src/content/` | What editors change: `events/` (113), `programs/` (14), `people/` (18), `pages/` (one JSON file per page), and `settings/` (contact details, giving, and newsletters) |
| `src/styles/` | `site.css` holds the palette, the grid, the first screen, and both motions. `inner.css` is every other page |
| `public/js/site.js` | The menu, and classes that leave the page when they end, Trinidad time |
| `public/s/` | The 21 PDFs, at their old addresses |
| `src/lib/link-hosts.json`, `src/lib/links.ts` | Where a link may go. Donate is pinned to DonorSnap, the Legacy Brick store to its one address at all four placements, and three links to Mt. Carmel’s live form pages are fixed |
| `docs/url-map.csv` | Every old address and what it is here. `pnpm redirects` writes the redirect into `routing.json` from it |
| `routing.json` | Every header rule and redirect. `pnpm build` writes them into the finished output, ahead of the 410s |
| `docs/words-ok.txt`, `docs/labels-ok.txt`, `docs/copy-check-ok.txt` | The few lines and labels that differ from Mt. Carmel's, each with its reason |
| `docs/crawl/`, `docs/photos/` | The source: a crawl of mtcarmelcenter.org from December 18, 2026, and its photos |
| `concepts/`, `gallery/` | The home page concepts, the blend, and their gallery, kept as they were |

## Run it

```
fnm use
pnpm install
pnpm dev
```

`pnpm build` runs the checks, builds, and runs more checks on the result. [HANDOFF.md](HANDOFF.md) says what each one guards.

## Browser checks

These use the Playwright install at the repo root, in Chrome. Start the built site with `pnpm build && pnpm serve` (http://localhost:41162). With nothing after the name, each checks every page. It also takes an address, then some paths, then `--widths`.

| Command | What it checks | Last result |
| --- | --- | --- |
| `node scripts/axe.mjs` | axe-core at 390 and 1440 | 0 violations, 144 pages with the 404 |
| `node scripts/check-edges.mjs` | One 12-column grid on every page at 1440, 1280, 1024, 768, and 390 | Pass, 13,560 grids and items |
| `node scripts/check-headings.mjs` | No heading alone over empty space, one h1, no skipped level, and the reading measure | Pass, 1,566 headings |
| `node scripts/check-overflow.mjs` | Nothing cut off sideways at five widths | Pass, 143 pages |
| `node scripts/check-focus.mjs` | Every keyboard stop shows its ring, is on screen, and is big enough to press | Pass, 7,214 stops |
| `node scripts/check-call.mjs` | Donate and the classes line (4838) can be pressed at every scroll position, at six widths, and Salud's number is on the first screen of Physical and Dental Health | Pass, 5,855 stops on 144 pages, and 12 Salud checks |
| `node scripts/check-type.mjs` | No number breaks across two lines, and no text is under 17 px | Pass, 9,130 numbers |
| `node scripts/check-overlap.mjs` | Every line of text against the real pixels behind it, the 404 included | Pass, 22,502 lines on 144 pages |
| `node scripts/check-motion.mjs` | The hem sweeps and the ribbon wraps with the scroll, only on their three pages each, both finished with reduced motion, and nothing else moves | Pass, 414 checks |
| `node scripts/check-dates.mjs` | Classes leave by date on the calendar, event pages, the home page, and Wellness Programs. `?date=` works on preview hosts only, and the menu works from the keyboard and without JavaScript | Pass, 437 checks on 110 events, with runs of days in one row |
| `node scripts/check-cms.mjs --browser http://localhost:41162` | The editor loads its settings | Pass |
| `node scripts/check-redirects.mjs https://mtcarmel.elf.rolln.ai` | Every row of the URL map on a live host. Writes `docs/redirect-check.md` | See that file |
| `node scripts/words.mjs /` | Visible words on the home page | 530, with the preview note in the footer's 118 |

Lighthouse, mobile, on a local build before the review fixes (not rerun after them): performance 99 to 100, accessibility 100, and best practices 100 on the home page, Event Calendar, Our Team, Ways to Support, and an event page.

Phones were emulated in Chrome. Nothing was tested on a physical phone, in Safari, or in Firefox.

## Deploy

`pnpm release`, from this folder, with a clean and pushed tree. It deploys to the Vercel project `elf-mtcarmel`. See "Deploy" in [HANDOFF.md](HANDOFF.md). Never deploy from `gallery/`, which is linked to another Vercel project.

## Photos

All photos are Mt. Carmel's own, from their site. `docs/photos.md` says how to treat the people in them. No one was removed from any photo, and no child is named.
