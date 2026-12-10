# Concrete Couch (Elf Days, Day 10)

A volunteer-built rebuild of [concretecouch.org](https://www.concretecouch.org/), the Colorado Springs nonprofit that builds community through creative projects. The preview is at https://concretecouch.elf.rolln.ai/ and is noindexed.

- [HANDOFF.md](HANDOFF.md): what changed, every page, how to edit and deploy, forms and outside links, old addresses, what was removed, suggested edits, and cutover.
- [docs/design-review.md](docs/design-review.md): the brand rationale, the alignment pass, the slop pass, the builder's checks, and the design review with what was done about each finding.
- [docs/security-review.md](docs/security-review.md): the security review, with the fix for each finding.
- [docs/url-map.csv](docs/url-map.csv) and [docs/redirect-check.md](docs/redirect-check.md): all 694 old addresses and the check against the deployed site.
- [docs/evidence/](docs/evidence/): home page screenshots at 1440 and 390, the axe results, and the Lighthouse summary.
- [docs/brief.md](docs/brief.md) and [docs/build-task.md](docs/build-task.md): the research and the task this build answers.
- [concepts/](concepts/): the concept round. This build is the Fable concept, "Set by hand".

Astro static site with Decap CMS at `/admin`, no analytics, and no third-party scripts.

```sh
cd sites/concretecouch
fnm use
pnpm install
pnpm dev
```
