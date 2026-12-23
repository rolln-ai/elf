# Western Museum of Mining & Industry website (Elf Day 23)

A volunteer-built concept for the [Western Museum of Mining & Industry](https://wmmi.org/) (WMMI) in Colorado Springs. It is not the museum's official site. Live preview: https://wmmi.elf.rolln.ai/ (hidden from search engines).

The design is Opus's "Post & Beam" concept (`concepts/opus/`): every page is built as the timber frame of WMMI's machine hall, two posts down the page and each section a bay under its own beam and knee braces. The headings are Marcellus SC, the face closest to the museum's logo, set big the way Fable's concept set them (`concepts/fable/`): each heading's longest word fills the grid, and no word ever breaks.

- **Run, edit, deploy, own the CMS, and go live:** [HANDOFF.md](HANDOFF.md)
- **Every old address and what it became:** [docs/url-map.csv](docs/url-map.csv), checked live in [docs/redirect-check.md](docs/redirect-check.md)
- **Where the words differ from wmmi.org:** [docs/copy-changes.md](docs/copy-changes.md)
- **Labels and lines that aren't on a crawled page, with reasons:** [docs/labels-ok.txt](docs/labels-ok.txt), [docs/words-ok.txt](docs/words-ok.txt), [docs/copy-check-ok.txt](docs/copy-check-ok.txt)

```sh
fnm use 24 && pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # every check, then the site
```

Astro 7 (static, on Vercel), Decap CMS at `/admin`, Marcellus SC and Archivo self-hosted. No analytics, no cookies, no pop-ups, no forms, and nothing embedded: tickets, membership, the Reynolds House tour, camps, Homeschool Days, and lectures link to their FareHarbor items, and every Donate goes to the Donate page, which puts FareHarbor's donation item first.

## Pages

48 pages at the old site's own addresses, `.html` names and folders alike: Home (`/` and `/welcome.html`), Contact, and the Plan Your Visit, Education, News & Events, Research, Get Involved, and Who We Are sections with every page in them, plus the pumpkin patch survey, the 404 page, and the 410 page. `docs/url-map.csv` lists all 79 old addresses: 48 kept, 18 moved with one 301, and 13 gone with a 410.

## Checks

`pnpm build` stops on: a secret or tracking link in the source, a color pair under its contrast, an upload that isn't a clean image of the type its name says, a PDF, an unsafe link pattern or redirect, a word or label that isn't WMMI's, a paragraph run together, a missing share card, any link the rules don't allow (`src/lib/link-hosts.json`), a Donate that doesn't go to the Donate page, a Bloomerang link, a URL-map row without its answer, an em dash or spaced en dash outside the museum's own listed sentences, the legal lines changing, a photo description that names a gender or an age, a CMS field that doesn't match its content, or a home page over its word budget. The browser checks (the first screen at seven sizes, the one motion, figures, photo sizes, faces, text over photos, dated rows, grid edges, overflow, type sizes, focus, Museum Tickets and Donate at every scroll stop, color vision and forced colors, headings and measure, links in sentences, and axe) run against the built site, and `scripts/check-escape.mjs` builds a copy with hostile CMS entries; `HANDOFF.md` says how.

Part of Elf Days, a series of volunteer-built sites for Colorado nonprofits: https://elf.rolln.ai/
