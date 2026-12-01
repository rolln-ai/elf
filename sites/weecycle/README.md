# WeeCycle website (Elf Day rebuild)

A rebuild of [weecycle.org](https://weecycle.org/) made for WeeCycle on Giving Tuesday 2026, as day one of [Elf Day](https://github.com/rolln-ai/elf). WeeCycle recycles essential baby gear and gets diapers, formula, cribs, car seats and strollers to Colorado families who need them.

- Preview: https://elf-weecycle.vercel.app/ (noindexed)
- Stack: Astro 7 static site, Decap CMS at `/admin/`, GitHub sign-in through the site's own OAuth functions
- Content: WeeCycle's own words, photos, numbers, distribution dates and partner list

Start with [HANDOFF.md](HANDOFF.md). It covers running the site, editing content, deploying, owning the CMS and auth, and cutting over to weecycle.org.

Other docs:

- [docs/brief.md](docs/brief.md): stack, visual direction and motion
- [docs/before-after.md](docs/before-after.md): what was broken on the old homepage and what changed
- [docs/design-review.md](docs/design-review.md) and [docs/security-review.md](docs/security-review.md): red-team reviews (pending)

```sh
pnpm install
pnpm dev
```
