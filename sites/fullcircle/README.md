# Full Circle of Lake County (Elf Days, Day 8)

A volunteer-built rebuild of [fullcircleleadville.org](https://www.fullcircleleadville.org/), with a preview at https://fullcircle.elf.rolln.ai/ (noindexed).

- [HANDOFF.md](HANDOFF.md): what changed, how to edit and deploy, forms and embeds, URLs, cutover, suggested edits, and open questions.
- [docs/design-review.md](docs/design-review.md) and [docs/security-review.md](docs/security-review.md): the red-team reviews and fixes.
- [docs/url-map.csv](docs/url-map.csv) and [docs/redirect-check.md](docs/redirect-check.md): every old URL and where it goes.
- [concepts/](concepts/): the morning's design concepts. This build started from the calm revision of the Opus concept. Later on Dec 8 the home page was redesigned: Gemini 4 Neon did a structure pass, and the final version is image-led (see [docs/references/](docs/references/README.md)).

Astro static site, with Decap CMS at `/admin`. Run `pnpm install && pnpm dev`.
