# ensightskills.org rebuild (Elf Days, Day 5)

A volunteer-built rebuild of [ensightskills.org](https://ensightskills.org/) for Ensight Skills Center and the Curtis Strong Center (low vision rehabilitation in Fort Collins, Greeley, and Denver). Preview: https://ensightskills.elf.rolln.ai/ (noindexed).

- Astro 7, static output, on Vercel. Fonts are self-hosted: Atkinson Hyperlegible Next and Atkinson Hyperlegible Mono (OFL).
- Decap CMS at `/admin/` edits `src/content/` (settings, posts, and pages).
- Every old URL is preserved: kept, one 301, or 410. See `docs/url-map.csv`.

```sh
pnpm install
pnpm dev
pnpm build
```

See [HANDOFF.md](HANDOFF.md) for deploying, editing, the URL map, the CMS, cutover, and open questions.
