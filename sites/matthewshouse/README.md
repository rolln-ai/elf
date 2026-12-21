# The Matthews House

A rebuild of [thematthewshouse.org](https://www.thematthewshouse.org/) for The Matthews House, which walks alongside youth, young adults, and families in Fort Collins, Loveland, and across Northern Colorado, and runs The Landing Youth Shelter. Elf Days, Day 21. It was built as a gift, with The Matthews House's own words and photos.

The design is GPT's concept, "Keep in Touch" (`concepts/gpt/`), ported to every page. The first screen is the team panorama, the headline on navy, and a receiver beside The Landing's number. A rotary phone sits beside From Day One, the founder's story of giving a young man phone minutes so they could keep in touch. On phones a yellow dock keeps the shelter line one tap away on every page; from 62rem up the sticky header carries it beside Get help. Inner pages use the concept's parts: headings beside their words, six-and-five story rows with the organization's photos, ruled rows, and one cream band.

- Preview: https://matthewshouse.elf.rolln.ai/ (noindexed)
- Handoff notes for The Matthews House: [HANDOFF.md](HANDOFF.md)
- Redirect check: [docs/redirect-check.md](docs/redirect-check.md)
- What changed in their text: [docs/copy-changes.md](docs/copy-changes.md)
- The Day 21 reviews and their resolutions: [docs/design-review.md](docs/design-review.md) and [docs/security-review.md](docs/security-review.md)

The URL map has 80 rows: 54 kept at their old addresses, 3 redirected (301), and 23 gone (410).

## What is here

| Path | What it holds |
| --- | --- |
| `src/pages/` | The home page, the shelter page, About Us, the 2025 annual report, Business Membership, the end-of-year campaign, the blog index, Events, Contact, Program Referral, one template for the other pages and posts, the 404 and 410 pages, the editor at `/admin/`, and two sign-in functions |
| `src/components/` | `Header`, `Dock` (the shelter line and Get help), `Footer`, `Emergency` (the four numbers), `PageHead`, `Sections`, `Receiver`, and `Telephone` |
| `src/content/` | What editors change: `pages/` (12), `posts/` (31), `events/` (3), `team/` (14), and `settings/` (7: contacts and the footer, the home page, the campaign, the shelter, About Us, Business Membership, and the annual report) |
| `src/styles/site.css` | The tokens, the twelve-column grid, the rows, and the two motions |
| `src/lib/` | `lines.ts` (the four crisis numbers, one field each, and every line built from them), `links.ts` and `link-hosts.json` (where a link may go; Donate and the volunteer sign-up are pinned, and each page's required links by section), `tiers.ts` (Business Membership's table), `share.json` (the share cards), `text.ts` (the text formatter), and `when.ts` and `events.ts` (dates in Fort Collins time) |
| `public/js/site.js` | The phone menu, the program directory, and events and campaign links that leave the page when they end |
| `public/fonts/` | Fraunces and Atkinson Hyperlegible, with their OFL licenses |
| `docs/url-map.csv`, `routing.json` | Every old address and what it is here; the headers, redirects, and 410 routes that `pnpm build` writes into the output |
| `docs/words-ok.txt`, `docs/labels-ok.txt`, `docs/copy-check-ok.txt` | The few lines, labels, and kept dashes the checks allow, each with its reason |
| `docs/crawl/` | The source: a crawl of thematthewshouse.org from December 2026 |
| `concepts/`, `gallery/` | The home page concepts and their gallery, kept as they were |

## Run it

```
fnm use
pnpm install
pnpm dev
```

`pnpm build` runs the checks, builds, and runs more checks on the result. `pnpm check:browser` runs the browser checks against the built site served by `node scripts/serve.mjs 41873`. [HANDOFF.md](HANDOFF.md) says what each one guards, how to deploy, and how to take over the editor.
