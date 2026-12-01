# Handoff: Elf Day hub (elf.rolln.ai)

The hub is the advent wall for Elf Day: one parcel per day of December 2026. Each opens to a nonprofit rebuild with its before and after, demo, repo, and token cost. Unlike the demos, the hub is meant to be indexed.

> **Status:** draft. The design and security red teams have not run yet. This file gets finished after their findings are fixed.

## What you received

- **Preview:** https://elf-day-hub.vercel.app (temporary; `*.vercel.app` hosts send `X-Robots-Tag: noindex, nofollow`)
- **Production domain:** `elf.rolln.ai` (not attached yet; attach it in Vercel when the reviews are closed)
- **Repo:** https://github.com/rolln-ai/elf (the hub lives at the repo root; nonprofit builds may live under `sites/`)
- **Hosting:** Vercel project `elf-day-hub` in the `rolln` team. Deployed from the CLI; no Git integration yet.
- **CMS:** none. Days are JSON files in `src/content/days/`, checked by a schema at build time. See "Why no CMS" below.
- **Auth:** none. The site is fully static. It has no forms, accounts, API routes, or admin pages.

## Stack

- [Astro](https://astro.build) 7, static output. The pages ship a few hundred bytes of inline JavaScript: today's door highlight, the odometer trigger, and the before/after slider.
- Fonts are self-hosted and Vite-hashed. Fraunces (subset to Latin, ~41 KB) for display, Atkinson Hyperlegible Next for body text, and Atkinson Hyperlegible Mono for the tallies. All three are under the SIL Open Font License.
- Share cards (`/og/*.png`) are rendered at build time with satori (layout) and sharp (rasterizing).
- CSP: Astro's `security.csp` writes a hashed `<meta>` policy for every inline script and style. `vercel.json` adds `frame-ancestors`, HSTS, and the other header-only protections.
- Supply chain: `pnpm-workspace.yaml` sets `minimumReleaseAge` to 14 days, so pnpm refuses package versions younger than two weeks. Lockfile installs are frozen on Vercel.

## Run it locally

```sh
fnm use              # Node 24 (see .node-version); Node 22.12+ works
corepack enable      # uses the pnpm version pinned in package.json
pnpm install
pnpm dev             # http://localhost:4321
pnpm build           # static site in dist/
pnpm preview         # serve dist/
```

## Add or update a day

Full guide: [docs/adding-a-day.md](docs/adding-a-day.md). Short version:

1. Create or edit `src/content/days/NN-slug.json` (copy `01-weecycle.json`).
2. Put screenshots in `src/content/days/<slug>/`.
3. Set `status` to `building` while the site is in progress and to `published` once it has shipped.
4. Run `pnpm days:sync <slug>` to copy totals from the build's `usage.json`.
5. Run `pnpm build`, then deploy.

Use only facts from the nonprofit's site, the rebuild's repo, and `usage.json`.

### Why no CMS

A git-based CMS such as Decap would need a GitHub OAuth proxy on Vercel: a serverless function, an OAuth app, and a client secret. That is a new auth surface for about 31 edits a year, all made by build threads that already work in the repo. A schema-checked JSON file per day is simpler, and a bad edit fails the build rather than the live page. If non-developers later need to add days, Decap CMS with the GitHub backend can be added on top of the same files without changing the schema.

## Deploy

```sh
vercel deploy --scope rolln            # preview deployment (behind Vercel SSO)
vercel deploy --prod --scope rolln     # production (elf-day-hub.vercel.app, and elf.rolln.ai once attached)
```

Vercel runs `pnpm install --frozen-lockfile` and `pnpm build` and serves `dist/`. The project needs no environment variables. `.vercelignore` keeps `sites/`, `docs/`, and the planning files out of the upload.

**Attaching elf.rolln.ai** (after both reviews close): in Vercel, open Project → Settings → Domains and add `elf.rolln.ai`, then create the CNAME record Vercel shows. The `X-Robots-Tag: noindex` rule in `vercel.json` only matches `*.vercel.app` hosts, so the real domain will be indexable. Canonical URLs, the sitemap, and share-card URLs already use `https://elf.rolln.ai` (set as `site` in `astro.config.mjs`).

## Maintain

- **Dependencies:** `pnpm outdated`, then `pnpm update`. The 14-day release-age guard applies. Rebuild and spot-check `/`, a day page, and `/og/home.png`.
- **Fonts:** `scripts/subset-fonts.sh` rebuilds the Fraunces subset (needs Python `fonttools` and `brotli`).
- **Generated CSS:** `node scripts/gen-css.mjs` regenerates the snow positions and per-door view-transition names. Those values are static files because the CSP forbids inline `style` attributes.
- **After the month ends:** the wall still works after December, because door states come from the data, not the clock. Only the "today" glow depends on the date, and it switches off on its own after Dec 31.
- **Backups:** everything lives in git. Vercel can redeploy any earlier deployment from its dashboard.

## Search, sharing, and speed

- Unique titles and descriptions per page, canonical URLs, `sitemap-index.xml`, and `robots.txt`.
- JSON-LD: `WebSite`, `Organization` (rolln), `ItemList` of open days, and `FAQPage` (matches the visible questions) on the home page. Day pages get `WebPage` with `about: NGO`, `BreadcrumbList`, and `SoftwareSourceCode` once a repo exists.
- Share cards: 1200×630 PNG per page, with alt text in `og:image:alt`.
- Lighthouse (mobile, Nov 30 on the preview): Performance 100, Accessibility 100, Best Practices 100. SEO showed 66 only because the `vercel.app` host is noindexed on purpose.

## Design and security reviews

See `docs/design-review.md` and `docs/security-review.md` (written by separate review threads).

## Usage

`usage.json` for the hub (build thread plus both review threads) gets added once the reviews are closed. See `token-tracking.md` and `elf-usage.py`.
