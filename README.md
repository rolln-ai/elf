# Elf Day

Every day in December, one Colorado Front Range nonprofit site (Fort Collins, Boulder, Denver, Colorado Springs, Pueblo, and the towns between) is rebuilt from scratch — custom stack, brand, animation, and motion — using the organization's own content. This repo is the program home and the source for the hub at [elf.rolln.ai](https://elf.rolln.ai).

The hub may be indexed. Every nonprofit demo is noindexed (`noindex, nofollow` meta tag and `X-Robots-Tag` header) so it does not compete with the organization's own site.

## The hub

The repo root is the hub: an Astro site with one parcel per day of December. Each day is a JSON file in `src/content/days/`.

```sh
pnpm install && pnpm dev    # http://localhost:4321
```

- Add or update a day: [docs/adding-a-day.md](docs/adding-a-day.md)
- Run, deploy, and maintain the hub: [HANDOFF.md](HANDOFF.md)

## How a build ships

Follow [BUILD_STANDARD.md](BUILD_STANDARD.md). In short:

1. A custom build in a dedicated T3 Code thread (`Elf Day: {slug}`).
2. A separate design red-team thread, then fixes. Write `docs/design-review.md`.
3. A separate security red-team thread, then fixes. Write `docs/security-review.md`.
4. A complete [HANDOFF.md](templates/HANDOFF.md): run, edit, deploy, own the CMS and auth, and maintain the site.
5. `usage.json` with tokens and the dollar equivalent, including the review threads.

Thread prompts for the hub and for WeeCycle (day one, Dec 1) live in [thread-instructions/](thread-instructions/). Review and handoff starting shapes are in [templates/](templates/). Per-build token tracking is documented in [token-tracking.md](token-tracking.md).

Do not email organizations or post on X from these threads. Haydn sends the package and any post.
