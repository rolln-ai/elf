# Roice-Hurst Humane Society (Elf Days, Day 9)

A volunteer-built rebuild of [rhhumanesociety.org](https://rhhumanesociety.org/), with a preview at https://elf-roicehurst.vercel.app/ (noindexed).

- [HANDOFF.md](HANDOFF.md): what changed, how to edit and deploy, forms and embeds, URLs, cutover, what was fixed, suggested edits, and open questions.
- [docs/design-review.md](docs/design-review.md) and [docs/security-review.md](docs/security-review.md): the two red-team reviews, each finding with what was done about it.
- [docs/url-map.csv](docs/url-map.csv) and [docs/redirect-check.md](docs/redirect-check.md): all 890 old URLs and where each goes.
- [docs/brief.md](docs/brief.md) and [docs/build-task.md](docs/build-task.md): the research brief and the build task.
- [concepts/](concepts/): the morning's seven design concepts. This build is The Ampersand (`concepts/opus/`) after a slop pass, with ideas from the Fable concept (`concepts/fable/`).
- [docs/evidence/](docs/evidence/): screenshots of the home page at 1440 and 390 px, the axe results, and the Lighthouse report.

Astro static site, with Decap CMS at `/admin/`. Run `fnm use && pnpm install && pnpm dev`.
