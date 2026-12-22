# Bikes Together website (Elf Day 22)

A volunteer-built concept for [Bikes Together](https://www.bikestogether.org/), the nonprofit bike shop and learning community in Denver. It is not the organization's official site. Live preview: https://bikestogether.elf.rolln.ai/ (hidden from search engines).

The design is Opus's "Plus" concept (`concepts/opus/`): Bikes Together writes its work as sums, "Bike Shop + Learning Community + Social Change," and the plus is the one idea, in the headlines and as one big drawn pink plus where two blocks meet.

- **Run, edit, deploy, own the CMS, and go live:** [HANDOFF.md](HANDOFF.md)
- **Every old address and what it became:** [docs/url-map.csv](docs/url-map.csv), checked live in [docs/redirect-check.md](docs/redirect-check.md)
- **Where the words differ from bikestogether.org:** [docs/copy-changes.md](docs/copy-changes.md)
- **Labels and lines that aren't on a crawled page, with reasons:** [docs/labels-ok.txt](docs/labels-ok.txt), [docs/words-ok.txt](docs/words-ok.txt), [docs/copy-check-ok.txt](docs/copy-check-ok.txt)

```sh
fnm use && pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # every check, then the site
```

Astro 7 (static, on Vercel), Decap CMS 3.18.0 at `/admin`, Barlow and Barlow Condensed self-hosted. No analytics, no cookies, no forms, and nothing embedded.

## Pages

21 pages at the old site's own addresses: `/`, `/shop-service`, `/shop`, `/services`, `/bike-parts`, `/donate-a-bike`, `/learn`, `/mechanics-classes`, `/community-events` (GEM), `/copy-of-gem-community-events` (Community Events), `/join-us`, `/engage-with-us`, `/donate`, `/move`, `/about`, `/staff-board`, `/contact`, `/work-with-us`, `/product-page/4-part-bicycle-mechanics-gift`, and the 404 and 410 pages.

## Figures, and where each comes from

Every figure is in a sentence, as Bikes Together wrote it; none is set as a big number, a counter, or a stat strip (`scripts/check-figures.mjs`). Each is cited to the page or document it comes from.

| On this site | Figure | Source |
| --- | --- | --- |
| / and /about | "We plan to move all operations and build a Community Bike Hub in the (4x bigger) Sun Valley shop in 2027." | bikestogether.org/about (and the campaign on /move) |
| / | "In the past five years, we've nearly doubled the number of people served each year, to 2,600 in 2025." | The ['New Hub' Campaign Booklet](https://www.bikestogether.org/_files/ugd/a5dbb0_7b9d8e31364943ca9d20911970dc156a.pdf), "Landscape & Opportunity" (linked beside it) |
| /, /donate, /move | "For every dollar you donate, we match it with $2 of internally-generated revenue." | bikestogether.org/donate |
| /about | "794 safe-to-ride bikes sold at no- or low-cost, 50% of whom use bikes as their primary form of transportation for work, groceries, family and school." | The [2025 Program Impacts sheet](https://www.bikestogether.org/_files/ugd/a5dbb0_60eac9856a84489fba8b4ed0f0fcbcab.pdf), linked from /about |
| /about | "780 Learn & Repair sessions hosted..." | The 2025 Program Impacts sheet |
| /about | "86 active volunteers contributed over 2,600 hours in all aspects of the organization." | The 2025 Program Impacts sheet (for 2025) |
| /engage-with-us | "Our 100+ active volunteers offer over 2,500 hours of service to Bikes Together every year!" | bikestogether.org/engage-with-us, as written; it differs from the impact sheet (HANDOFF.md, "Suggested edits") |
| /about | The Derailer Bicycle Collective "operating out of a series of garages for 15 years" | bikestogether.org/about |
| /donate | "We've earned the trust of tens of thousands of community members and partner organizations in Denver over almost 20 years." | bikestogether.org/donate |
| /donate, /move | "Join the New Hub Club by donating $1,000+ in 2026" | The flyer image on bikestogether.org/donate and /move (brief.md, section 4); hidden after December 31, 2026 |
| /donate-a-bike | "Each year about 1,700 bikes are donated to Bikes Together and almost 26 tons are diverted from the landfill" | bikestogether.org/donate-a-bike |
| /services | The tune-up packages and their prices ($220 and the others), and the à la carte prices | bikestogether.org/services |
| /shop | "suggested prices between $25-$300 but can go down to half price" | bikestogether.org/shop (each refurbished bike's price is kept in the CMS but not shown: HANDOFF.md) |
| /bike-parts | "All used parts have a suggested price, and, we can go down to half price." | bikestogether.org/bike-parts |
| /mechanics-classes, /product-page/4-part-bicycle-mechanics-gift | "$300 per person," "2 hours, once a week for 4 weeks," "8 students max per series" | bikestogether.org/mechanics-classes and the store's product page |
| /work-with-us | "at least 3 days / 21 hours per week" | bikestogether.org/work-with-us |

## Checks

`pnpm build` stops on: a secret or tracking link in the source, a color pair under its contrast, a PDF, or an upload in either photo folder that isn't a clean image of the type its name says (its own self-test plants a bad file in each folder first), any link the rules don't allow (src/lib/link-hosts.json), a phone number in the words that isn't the shop's, a reopening date that isn't on the calendar, a word or label that isn't Bikes Together's, the legal lines changing, a URL-map row without its answer, a redirect that would point at its own address once the site is bikestogether.org, a photo description that names a gender or an age, a missing share card, or a home page over its word budget. The browser checks (the first screen at seven sizes, accessibility, grid edges, headings and measure, overflow, focus, the header's two actions, type sizes, text over photos, faces, the one motion, color vision and forced colors, photo sizes and srcset choices, figures, links in sentences, and dates, including the day after the reopening on every page) run against the built site, and `scripts/check-escape.mjs` builds a copy with hostile CMS text and a moved reopening date; `HANDOFF.md` says how.

Part of Elf Days, a series of volunteer-built sites for Colorado nonprofits: https://elf.rolln.ai/
