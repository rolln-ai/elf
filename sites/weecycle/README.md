# WeeCycle website (Elf Day rebuild)

A rebuild of [weecycle.org](https://weecycle.org/) made for WeeCycle on Giving Tuesday 2026, as day one of [Elf Day](https://github.com/rolln-ai/elf). WeeCycle recycles essential baby gear and gets diapers, formula, cribs, car seats and strollers to Colorado families who need them.

- Preview: https://elf-weecycle.vercel.app/ (noindexed)
- Stack: Astro 7 static site, Decap CMS at `/admin/`, GitHub sign-in through the site's own OAuth functions (off on the preview)
- Content: WeeCycle's own words, photos, numbers, distribution dates and partner list

Start with [HANDOFF.md](HANDOFF.md). It covers running the site, editing content, deploying, owning the CMS and auth, and cutting over to weecycle.org.

Other docs:

- [docs/art-direction.md](docs/art-direction.md) and [docs/art-direction-build-notes.md](docs/art-direction-build-notes.md): the current art direction and how the build meets it
- [docs/brief.md](docs/brief.md): stack and design rationale
- [docs/before-after.md](docs/before-after.md): what was broken on the old homepage and what changed
- [docs/design-review.md](docs/design-review.md) and [docs/security-review.md](docs/security-review.md): red-team reviews and the fixes made
- [docs/url-map.csv](docs/url-map.csv) and [docs/redirect-check.md](docs/redirect-check.md): every old weecycle.org URL and where it goes now

```sh
pnpm install
pnpm dev
```
