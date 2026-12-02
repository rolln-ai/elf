# Westside CARES website (Elf Day rebuild)

A volunteer-built rebuild of [westsidecares.org](https://www.westsidecares.org/) for [Elf Day](https://elf.rolln.ai/), day 2 (December 2, 2026). Westside CARES is a collaboration of 20+ interfaith communities on the west side of Colorado Springs, "providing care and compassion to our neighbors in need".

It is a private, noindexed preview. Nothing here changes westsidecares.org or its donation flow.

- **Stack:** [Astro](https://astro.build/) (static pages, two small server routes) with [Decap CMS](https://decapcms.org/) at `/admin/`, on Vercel. Content lives in this folder as JSON and Markdown.
- **Design:** "Glad you're here", from [docs/art-direction.md](docs/art-direction.md): their own neighbor portraits first, a live "Open today until 12:30 pm" status from their hours and closures, and two doors in the logo's colors.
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
