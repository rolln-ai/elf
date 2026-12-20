# Colorado Farm to Table

A rebuild of [coloradofarmtotable.org](https://www.coloradofarmtotable.org/) for Colorado Farm to Table, a nonprofit farm in Salida that grows vegetables and gives them to food banks throughout Colorado. Elf Days, Day 20. It was built as a gift, with CFTT's own words and photos.

The design is GPT's concept, "The Harvest Print" (`concepts/gpt-alt/`), ported to every page. CFTT's own page title, "Growing Healthy Food for Coloradans in Need," fills a corn-yellow poster in Anton, with the Salida broccoli harvest between its two lines. Farther down, a halftone print clears to full color as the old red tractor and the transplanting crew scroll into view.

- Preview: https://farmtotable.elf.rolln.ai/ (noindexed)
- Handoff notes for CFTT: [HANDOFF.md](HANDOFF.md)
- Redirect check: [docs/redirect-check.md](docs/redirect-check.md)
- What changed in their text: [docs/copy-changes.md](docs/copy-changes.md)

The URL map has 142 rows: 114 kept at their old addresses (111 pages and 3 PDFs), 1 new page (`/events`), 10 redirected (301), and 17 gone (410), six of them withheld PDFs: the five Form 990 packets, which the Vercel firewall answers with 403 first, and the board application.

## What is here

| Path | What it holds |
| --- | --- |
| `src/pages/` | The home page, Our impact, Partners, Team, Colorado Gives Day, Events, Equipment for sale, Gallery, the blog with its categories, tags, and posts, the Newsletter articles archive, one template for the other pages and articles, the 404 and 410 pages, the editor at `/admin`, and two sign-in functions |
| `src/components/` | `Header` (the seal, the menu, Volunteer, and Donate), `Footer` (the legal line, contacts, the tagline band, and the preview note), `PageHead`, `Rows`, and the post lists |
| `src/content/` | What editors change: `pages/` (10), `posts/` (32), `articles/` (47), `events/` (2), `team/` (9), and `settings/` (10: contacts, the home page, the tractor campaign, giving, volunteering, impact, partners, reports, equipment, and categories) |
| `src/styles/site.css` | The five tokens, the twelve-column grid, the poster, the story rows, and the print pass |
| `src/lib/` | `links.ts` and `link-hosts.json` (where a link may go; Donate, the campaign, Harvest Circle, and volunteer sign-up are pinned), `text.ts` (the text formatter), and `anton.ts` (fits Anton headlines to the measure) |
| `public/js/site.js` | The phone menu, and events that leave the page when they end, Salida time |
| `public/_files/ugd/` | The 3 annual report PDFs, at their old addresses, each reviewed and listed by SHA-256 in `scripts/pdf-approved.json` |
| `public/fonts/` | Anton and Wix Madefor, with their OFL licenses |
| `docs/url-map.csv`, `routing.json` | Every old address and what it is here; the headers, redirects, and 410 routes that `pnpm build` writes into the output |
| `docs/words-ok.txt`, `docs/labels-ok.txt`, `docs/copy-check-ok.txt` | The few lines, labels, and kept dashes that the checks allow, each with its reason |
| `docs/crawl/`, `docs/photos/` | The source: a crawl of coloradofarmtotable.org from December 2026, and its photos |
| `concepts/`, `gallery/` | The eight home page concepts and their gallery, kept as they were |

## Run it

```
fnm use
pnpm install
pnpm dev
```

`pnpm build` runs the checks, builds, and runs more checks on the result. `pnpm check:browser` runs the browser checks against `pnpm serve`. [HANDOFF.md](HANDOFF.md) says what each one guards.
