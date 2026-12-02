# Westside CARES website (Elf Day rebuild)

A volunteer-built rebuild of [westsidecares.org](https://www.westsidecares.org/) for [Elf Day](https://elf.rolln.ai/), day 2 (December 2, 2026). Westside CARES is a collaboration of 20+ interfaith communities on the west side of Colorado Springs, "providing care and compassion to our neighbors in need".

It is a private, noindexed preview. Nothing here changes westsidecares.org or its donation flow.

- **Stack:** [Astro](https://astro.build/) (static pages, two small server routes) with [Decap CMS](https://decapcms.org/) at `/admin/`, on Vercel. Content lives in this folder as JSON and Markdown.
- **Design:** "Neighbors, on the wall", from [docs/art-direction-2.md](docs/art-direction-2.md). The page is the dark wall of their own Neighbors portrait show, with their neighbor portraits as the light on it, a live "Open today until 12:30 pm" status from their hours and closures, a week of hours and pantries by day, and two doors in the logo's colors. A Lights switch turns the wall white for reading outdoors. The first direction, on stucco, is [docs/art-direction.md](docs/art-direction.md) (draft PR #11).
- **Every old URL** is kept or redirected in one hop: [docs/url-map.csv](docs/url-map.csv), checked in [docs/redirect-check.md](docs/redirect-check.md).
- **What was on the old site and what each item became:** [docs/inventory.md](docs/inventory.md) and [HANDOFF.md](HANDOFF.md).
- **Editing:** [docs/cms-editor-guide.md](docs/cms-editor-guide.md).

```sh
fnm use            # Node 24
pnpm install
pnpm dev           # http://localhost:4321
pnpm build
```

Questions, or help adopting it: haydn@rolln.ai.
