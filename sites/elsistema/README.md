# El Sistema Colorado

A rebuild of [elsistemacolorado.org](https://www.elsistemacolorado.org/) for El Sistema Colorado, a free after school string orchestra and music education program in Denver. Elf Days, Day 17. It was built as a gift, with their own words and photos: Fable's concept, "Three Hundred Strokes", with the instrument stage from Opus's "Bigger Than They Are" and the first screen from GPT's "Concert Tees", its burst drawn in Fable's strokes. The home page below it is a blend of Fable's and GPT's redesigns (`docs/home-redesign/`).

- Preview: https://elsistema.elf.rolln.ai/ (noindexed)
- Handoff notes for El Sistema Colorado: [HANDOFF.md](HANDOFF.md)
- Redirect check: [docs/redirect-check.md](docs/redirect-check.md)
- What changed in their text: [docs/copy-changes.md](docs/copy-changes.md)

The URL map has 281 rows: 33 kept, 5 new, 13 moved with one 301, and 230 gone (410).

## What is here

| Path | What it holds |
| --- | --- |
| `src/pages/` | One file per page, the past and coming events, the 404 and 410 pages, the editor at `/admin`, and two sign-in functions |
| `src/components/` | `Stage` is the instruments, `Three` is the 300 strokes, `Lineup` is staff, faculty, and board, and `Dates` is the coming events |
| `src/content/` | What editors change: `pages/` (one JSON file per page), `events/` (13), `people/` (20), and `settings/` |
| `src/styles/` | `tokens.css` holds every color and the jobs each ground gives it. `global.css` is the shared system, the first screen, and both motions. `home.css` is the home page below it. `inner.css` is the rest |
| `src/drawings/`, `tools/` | The drawings, and the scripts that make them. `tools/strokes.mjs` stops if a count is not exactly 300. `tools/instruments.mjs` draws the four instruments at true size |
| `public/js/site.js` | The phone menu, and events that leave the page when they end, Denver time |
| `src/lib/link-hosts.json`, `src/lib/links.ts` | Where a link may go. Donate is pinned, seven more links are fixed to their own pages, and each form link's words go to its one address |
| `docs/url-map.csv` | Every old address and what it is here. `pnpm redirects` writes the 301s into `routing.json` from it |
| `routing.json` | Every header rule and redirect. `pnpm build` writes them into the finished output, ahead of the 410s |
| `docs/words-ok.txt`, `docs/labels-ok.txt`, `docs/copy-check-ok.txt` | The few lines and labels that differ from ESC's, each with its reason |
| `docs/crawl/`, `docs/photos/` | The source: a crawl of elsistemacolorado.org from December 17, 2026, and its photos |
| `concepts/`, `gallery/` | The home page concepts and their gallery, kept as they were |

## Run it

```
fnm use
pnpm install
pnpm dev
```

`pnpm build` runs the checks, builds, and runs more checks on the result. [HANDOFF.md](HANDOFF.md) says what each one guards.

## Browser checks

These use the Playwright install at the repo root. Start the built site with `pnpm build && pnpm serve` (http://localhost:41162). With nothing after the name, each checks every page. It also takes an address, then some paths, then `--widths`.

| Command | What it checks | Last result |
| --- | --- | --- |
| `node scripts/axe.mjs` | axe-core at 390 and 1440 | 0 violations, 38 pages with the 404 |
| `node scripts/check-edges.mjs` | One grid on every page at 1440, 1280, 1024, 768, and 390 | Pass |
| `node scripts/check-headings.mjs` | No heading alone over empty space, one h1, no skipped level, and the reading measure, at six widths | Pass |
| `node scripts/check-overflow.mjs` | Nothing cut off sideways at five widths. `--spacing` adds WCAG text spacing | Pass both ways |
| `node scripts/check-focus.mjs` | Every keyboard stop shows its ring, is on screen, and is big enough to press | Pass |
| `node scripts/check-call.mjs` | Donate and Enroll can be pressed at every scroll position, at six widths | Pass |
| `node scripts/check-right.mjs` | No long page leaves its right side empty | Pass; the emptiest is at 36%, and the limit is 48% |
| `node scripts/check-type.mjs` | No number breaks across two lines, and no text is under 18 px on a phone | Pass |
| `node scripts/check-overlap.mjs` | Every line of text against the real pixels behind it, at six widths | Pass |
| `node scripts/check-motion.mjs` | The 300 strokes light and the four instruments stand with the scroll, no instrument crosses the words on its way up, both are finished with reduced motion, and nothing else moves | Pass |
| `node scripts/check-dates.mjs` | Events leave by date, `?date=` works on preview hosts only, and the menu works from the keyboard and without JavaScript | Pass |
| `node scripts/check-cms.mjs --browser http://localhost:41162` | The editor loads its settings | Pass |
| `node scripts/check-redirects.mjs https://elsistema.elf.rolln.ai` | Every row of the URL map on a live host. Writes `docs/redirect-check.md` | See that file |
| `node scripts/words.mjs /` | Visible words on the home page | 354, with the preview note |

Phones were emulated in Chrome. Nothing was tested on a physical phone, in Safari, or in Firefox.

## Deploy

`pnpm release`, from this folder, with a clean and pushed tree. See "Deploy" in [HANDOFF.md](HANDOFF.md). Never deploy from `gallery/`, which is linked to another Vercel project.

## Photos

All photos are ESC's own, from their site. `docs/photos.md` says how to treat the people in them. No one was removed from any photo.
