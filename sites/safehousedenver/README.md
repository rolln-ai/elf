# SafeHouse Denver website (Elf Day rebuild)

A volunteer-built rebuild of [safehouse-denver.org](https://www.safehouse-denver.org/) for [Elf Day](https://elf.rolln.ai/), day 3 (December 3, 2026). SafeHouse Denver serves survivors of domestic violence and their children through an Emergency Shelter, a Counseling & Advocacy Center and an Extended Stay Program. 24-Hour Crisis Line: (303) 318-9989.

It is a private, noindexed preview. Nothing here changes safehouse-denver.org or its donation forms.

- **Safety first:** a Quick exit button on every page (Esc twice or Shift three times), the crisis line on screen at every width, no third-party scripts, cookies, fonts or embeds anywhere, and automatic night colours. Details in [HANDOFF.md](HANDOFF.md).
- **Stack:** [Astro](https://astro.build/) with [Decap CMS](https://decapcms.org/) at `/admin/`, on Vercel.
- **Design:** "Under this roof", from [docs/art-direction.md](docs/art-direction.md).
- **Every old URL** is kept or redirected in one hop: [docs/url-map.csv](docs/url-map.csv), checked in [docs/redirect-check.md](docs/redirect-check.md).
- **What was on the old site and what each item became:** [docs/inventory.md](docs/inventory.md).
- **Editing:** [docs/cms-editor-guide.md](docs/cms-editor-guide.md).

```sh
fnm use            # Node 24
pnpm install
pnpm dev           # http://localhost:4321
pnpm build
```

Questions, or help adopting it: haydn@rolln.ai.
