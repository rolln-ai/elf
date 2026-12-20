# Greccio Housing

A rebuild of [greccio.org](https://www.greccio.org/) for Greccio Housing, a nonprofit that owns and manages affordable housing in Colorado Springs and Teller County. Elf Days, Day 19. It was built as a gift, with Greccio's own words and photos.

The design is GPT's concept, "Rain, Sun, or Snow" (`concepts/gpt-alt/`), ported to every page. Greccio's maintenance team answers the call "in rain, sun, or snow," so the first screen is a drawn Colorado neighborhood around a woman smiling on the front walk. Rain crosses it as the page scrolls, and snow comes back beside the maintenance links.

- Preview: https://greccio.elf.rolln.ai/ (noindexed)
- Handoff notes for Greccio: [HANDOFF.md](HANDOFF.md)
- Redirect check: [docs/redirect-check.md](docs/redirect-check.md)
- What changed in their text: [docs/copy-changes.md](docs/copy-changes.md)

The URL map has 114 rows: 108 kept at their old addresses (101 pages and 7 PDFs) and 6 gone (410). Nothing redirects.

## What is here

| Path | What it holds |
| --- | --- |
| `src/pages/` | The home page, Properties, What We Do, Volunteer Opportunities, Financial Donations and Financial Information, Teller County, Events, the Habitability Request page, the Newsfeed and each post, one template for the other pages, the 404 and 410 pages, the editor at `/admin`, and two sign-in functions |
| `src/components/` | `Header` (the resident bar, the call, and Donate), `Footer` (the legal notices and the preview note), `PropertyPage` (every property), `PostList`, `PageHead`, and `Weather` (the snow photo) |
| `src/content/` | What editors change: `properties/` (27), `posts/` (56, with newsletter images and five transcripts), `events/`, `programs/` (12), `roles/` (6), `pages/` (6), and `settings/` (contact details, the home page, headings, and giving) |
| `src/assets/newsletters/` | The resident newsletters, cut into readable slices |
| `src/styles/` | `site.css` holds the palette, the grid, the first screen, and both motions. `inner.css` is every other page |
| `src/lib/legal.ts` | The legal and fair-housing text, word for word, checked against the crawl in the build |
| `public/js/site.js` | The phone menu, and events that leave the page when they end, Colorado Springs time |
| `public/_files/ugd/` | The 7 financial PDFs, at their old addresses |
| `src/lib/link-hosts.json`, `src/lib/links.ts` | Where a link may go. Donate is pinned to Colorado Gives, and three links to Greccio's live pages are fixed |
| `docs/url-map.csv` | Every old address and what it is here |
| `routing.json` | Every header rule and the 410 routes. `pnpm build` writes them into the finished output |
| `docs/words-ok.txt`, `docs/labels-ok.txt`, `docs/copy-check-ok.txt` | The few lines and labels that differ from Greccio's, each with its reason |
| `docs/crawl/`, `docs/photos/` | The source: a crawl of greccio.org from December 2026, and its photos |
| `concepts/`, `gallery/` | The seven home page concepts and their gallery, kept as they were |

## Run it

```
fnm use
pnpm install
pnpm dev
```

`pnpm build` runs the checks, builds, and runs more checks on the result. [HANDOFF.md](HANDOFF.md) says what each one guards.
