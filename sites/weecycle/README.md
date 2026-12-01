# WeeCycle website (Elf Day rebuild)

A rebuild of [weecycle.org](https://weecycle.org/) made for WeeCycle on Giving Tuesday 2026, as day one of [Elf Day](https://github.com/rolln-ai/elf). WeeCycle recycles essential baby gear and gets diapers, formula, cribs, car seats and strollers to Colorado families who need them.

- Preview: https://weecycle.elf.rolln.ai/ (noindexed). The old https://elf-weecycle.vercel.app/ address redirects there.
- Elf Day series: https://elf.rolln.ai/
- Stack: Astro 7 static site, Decap CMS at `/admin/`, GitHub sign-in through the site's own OAuth functions (off on the preview)
- Content: WeeCycle's own words, photos, numbers, distribution dates and partner list

Start with [HANDOFF.md](HANDOFF.md). It covers running the site, editing content, deploying, and owning the CMS and auth. The move to weecycle.org is in [docs/cutover-runbook.md](docs/cutover-runbook.md).

Other docs:

- [docs/art-direction.md](docs/art-direction.md) and [docs/art-direction-build-notes.md](docs/art-direction-build-notes.md): the current art direction and how the build meets it
- [docs/brief.md](docs/brief.md): stack and design rationale
- [docs/before-after.md](docs/before-after.md): what was broken on the old homepage and what changed
- [docs/design-review.md](docs/design-review.md), [docs/design-review-modernization.md](docs/design-review-modernization.md) and [docs/security-review.md](docs/security-review.md): red-team reviews and the fixes made
- [docs/url-map.csv](docs/url-map.csv) and [docs/redirect-check.md](docs/redirect-check.md): every old weecycle.org URL and where it goes now
- [docs/forms-inventory.md](docs/forms-inventory.md): every form and embed on weecycle.org and where it went
- [docs/cutover-runbook.md](docs/cutover-runbook.md): DNS, Vercel, search indexing (`PUBLIC_INDEXABLE`), CMS sign-in, form email, rollback
- [docs/cms-editor-guide.md](docs/cms-editor-guide.md): a short guide for WeeCycle's editors

```sh
pnpm install
pnpm dev
```
