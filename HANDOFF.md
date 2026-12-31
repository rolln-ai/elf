# Handoff: Elf Day hub (elf.rolln.ai)

The hub is the advent wall for Elf Day, one parcel per day of December 2026. Each opens to a nonprofit rebuild: its before and after, demo, repo, and token cost. Unlike the demos, the hub is meant to be indexed.

**Status:** both red-team reviews have run and their fixes are in. No high-severity design, AI-slop, or security findings are open. One design step is deferred until a day is published: the real-device check of the before/after slider (D12). See [docs/design-review.md](docs/design-review.md) and [docs/security-review.md](docs/security-review.md).

## What you have

| | |
| --- | --- |
| Live hub | https://elf.rolln.ai (attached, verified, HTTPS; may be indexed) |
| Vercel host | https://elf-day-hub.vercel.app still serves the hub with 200 and `X-Robots-Tag: noindex, nofollow`. A redirect to elf.rolln.ai is not approved. |
| Demos | `https://<slug>.elf.rolln.ai/`, for example https://weecycle.elf.rolln.ai/ |
| Source | https://github.com/rolln-ai/elf (`main`). WeeCycle's site is at https://github.com/rolln-ai/elf/tree/main/sites/weecycle |
| Hosting | Vercel project `elf-day-hub`, team `rolln`. CLI deploys only; Git integration not connected. |
| Data and CMS | One JSON file per day in `src/content/days/`, checked by a schema at build time. No CMS. |
| Auth | None. The site is fully static, with no forms, accounts, API routes, cookies, or admin pages. |
| Usage | [usage.json](usage.json): the build thread plus both review threads |

## Stack

- **Astro 7**, static output. Pages ship under 1 KB of inline JavaScript, for three things: today's door highlight, the odometer trigger, and before/after slider dragging.
- **Fonts**, self-hosted and Vite-hashed. Fraunces (Latin subset pinned to the soft, wonky display cut, about 41 KB) for display; Atkinson Hyperlegible Next for body; Atkinson Hyperlegible Mono for numbers. All are under the SIL Open Font License.
- **Share cards** (`/og/*.png`) are rendered at build time with satori and sharp. Each file name includes a hash of the card's data, so social platforms fetch a new image when a day changes.
- **CSP.** Astro's `security.csp` writes a hashed `<meta>` policy. `vercel.json` adds `frame-ancestors`, HSTS, and the other header-only protections. `scripts/check-dist.mjs` runs on every build and fails it if a script appears before the policy or JSON-LD isn't escaped.
- **Supply chain.** `pnpm-workspace.yaml` refuses package versions younger than 14 days (`minimumReleaseAge`) and pins a patched `fflate`. Vercel installs with `--frozen-lockfile`. Node 24 is pinned in `.node-version`, `engines`, and the Vercel project.

## Run it locally

```sh
fnm use              # Node 24 (.node-version)
corepack enable      # pnpm version pinned in package.json
pnpm install
pnpm dev             # http://localhost:4321
pnpm build           # static site in dist/, then the CSP/JSON-LD guard
pnpm preview         # serve dist/
```

## Add or update a day

Full guide: [docs/adding-a-day.md](docs/adding-a-day.md). Short version:

1. **Day one, first thing:** `pnpm capture <slug> before <live-url>`, then commit the captures. The live site can change at any time.
2. Create or edit `src/content/days/NN-slug.json`. Copy `01-weecycle.json` to start. Add a `people` photo from the organization's own images; the hub leads with it (`docs/science-led-design.md`, rule 1).
3. Set `status`: `building` while the rebuild is in progress (the parcel glows and rattles, and the day page shows the "before"), then `published` after both of that site's red teams are closed (lid off, demo, repo, slider, receipt).
4. When the rebuild's preview is final (both reviews closed): `pnpm capture <slug> after <preview-url>`, then run `pnpm days:sync <slug>`. It copies counts and pricing from the build's `usage.json` into the day file. `usageSource` must be `sites/<slug>/usage.json` or a `https://raw.githubusercontent.com/rolln-ai/…/usage.json` URL.
5. Run `pnpm build`, then deploy (below), then run `pnpm check:links https://elf-day-hub.vercel.app`.

### Before and after captures

`pnpm capture <slug> compare` makes the handoff-email image (`handoff/<slug>-before-after.png`): the old and new desktop first screens side by side, 1600 px wide and under 1 MB. WeeCycle's is at `handoff/weecycle-before-after.png`.

`scripts/capture.mjs` (`pnpm capture <slug> <before|after> <https-url>`) uses headless Chrome through Playwright. It saves desktop 1440×900 and phone 390×844 captures, each as the first screen (2×) and the full page (1×), as WebP files named `<phase>-<device>-<frame>.webp` in `src/content/days/<slug>/captures/`, with a `captures.json` manifest. The hub serves them as AVIF/WebP. They drive the day page slider and whole-page view, the published parcel's peek, and the share card (the phone first screens side by side, Before and After, once the after set exists). The full rules are in "Before-and-after captures" in [BUILD_STANDARD.md](BUILD_STANDARD.md). It uses the local Google Chrome; set `PLAYWRIGHT_CHROMIUM=1` to use Playwright's bundled browser instead (`pnpm exec playwright install chromium`).

WeeCycle's before set was captured from https://weecycle.org/ on Nov 30, 2026 (about 7:45 pm Denver) and lives in `src/content/days/weecycle/captures/`. Its after set was captured from the clean demo host https://weecycle.elf.rolln.ai/ (deployment `dpl_3ptn1VvLdcVKEhqPu86Pgm4V2iaT`, commit `b230daf` on `main`, with Shop in the header, the "wee ones" underline in the hero and the "About this preview" note) on Dec 1, 2026. It replaced earlier after sets from `dpl_9QjXrRbHmca37FN6im96uMvzkkD8` (`1e44106`), `dpl_4tXEgwkJzAG8KLCowPAtvNNFYas8` (`b047a20`), `dpl_4yKETbYvR5cKmJXKkt4VJpnDXkoT` (`832c814`), `dpl_DZbTW3rvK4hCyaiKkk7fWgj3C4cv` (`7fc865d`), `dpl_3sQDvSXNnTibAESYy9NFdPL4pDAg` (`fc41559`), `dpl_9aVDDsn3XSrsynDjWDhjMeBLsBCB` (`6dd427e`), `dpl_GawgvT6BW25P7F4hCkyKT9bT19zZ` (`5881d80`), and `dpl_5rkDXAcjiYoBfaHvk5jz2pUKHvZZ` (`e6c4b99`).

The newest open day automatically becomes the parcel on the hero's windowsill. Use only facts from the nonprofit's site, the rebuild's repo, and `usage.json`. The schema rejects non-https links and any `<` or `>` in display text.

## Own the data path (why there is no CMS)

A git-based CMS such as Decap would need a GitHub OAuth proxy on Vercel: a serverless function, an OAuth app, and a client secret. That is a new auth surface for about 31 edits a year, all made by build threads that already work in the repo. A schema-checked JSON file per day is simpler, and a bad edit fails the build rather than the live page. Edits reach `main` only by pull request, because of the ruleset described under "Repo guardrails".

### If you add Decap later

- Use a GitHub App, or an OAuth app limited to `rolln-ai/elf`, not a broad `repo` scope.
- The OAuth proxy must check `state` and must `postMessage` only to the site's own origin.
- Store the client secret as a Sensitive Vercel environment variable, scoped to Production.
- Turn on `publish_mode: editorial_workflow`, so CMS edits arrive as pull requests against the protected `main`.
- Give `/admin/` its own CSP, noindex it, and loosen nothing site-wide.

## Deploy

```sh
git status                              # clean, and pushed
vercel deploy --prod --scope rolln      # updates elf-day-hub.vercel.app (and elf.rolln.ai once attached)
vercel deploy --scope rolln             # optional SSO-protected preview of a branch
```

Deploy only from a clean commit that is already pushed, so the live site always matches public source. Vercel runs `pnpm install --frozen-lockfile` and `pnpm build`, then serves `dist/`. No environment variables are needed. `.vercelignore` keeps `sites/`, `docs/`, and the planning files out of the upload.

**Last deploy:** see the "Deploy log" at the bottom of this file.

### The domain (attached and live, Dec 1, 2026)

`elf.rolln.ai` is attached to `elf-day-hub` with a DNS-only Cloudflare `CNAME elf → ef640b7c3ca44b81.vercel-dns-016.com`, verified, and serving HTTPS 200. Demos live at `https://<slug>.elf.rolln.ai/`; WeeCycle is at https://weecycle.elf.rolln.ai/ (`CNAME weecycle.elf → bc936ce277cc4229.vercel-dns-016.com`). Details and the remaining steps are in [docs/domain-cutover.md](docs/domain-cutover.md).

#### How it was attached

The full, ordered checklist is in [docs/domain-cutover.md](docs/domain-cutover.md). In short:

1. Add `elf.rolln.ai` to Project `elf-day-hub` in Vercel (Settings → Domains).
2. In Cloudflare (the `rolln.ai` zone), create `CNAME elf → ef640b7c3ca44b81.vercel-dns-016.com`, **DNS only**. Use the value Vercel shows, if different.
3. Wait for Valid Configuration and HTTPS. Confirm there is no `X-Robots-Tag` on `elf.rolln.ai`, and run `pnpm check:links https://elf.rolln.ai`.
4. Submit the sitemap in Search Console when Haydn is ready. A redirect from `elf-day-hub.vercel.app` to `elf.rolln.ai` is **not approved**; that host keeps serving the hub with 200 until he says otherwise.

Canonical URLs, the sitemap, and share-card URLs already point at `https://elf.rolln.ai` (`site` in `astro.config.mjs`).

## Links and redirects

The hub is a new site, so it has no old-site URL map. Rebuilds do need one; see "No lost paths" in [BUILD_STANDARD.md](BUILD_STANDARD.md) and the templates in `templates/docs/`. For the hub, `pnpm check:links <base-url>` crawls every internal link, share card, sitemap URL, and day route and fails on anything that isn't a direct 200. The latest run is in [docs/redirect-check.md](docs/redirect-check.md): 20 URLs, all 200, no redirects.

## Repo guardrails

Turned on for `rolln-ai/elf` on Nov 30, 2026:

- Secret scanning, push protection, and non-provider pattern scanning
- Dependabot alerts and Dependabot security updates
- Ruleset "Protect main": no deletion, no force pushes, and a pull request is required to change `main` (0 approvals, so Haydn can merge his own)

Still optional, for Haydn: connect Vercel's Git integration with production branch `main` (then drop the CLI-only rule above), and turn on secret-scanning validity checks. Give each new `rolln-ai` nonprofit repo the same baseline.

### Public history (security review S2)

`shortlist.md` and parts of `token-tracking.md` (GitHub account notes, machine IDs, blockers) were public on `main` before this branch. This branch removes or trims them, and private copies are kept on the build machine outside the repo. They still exist in git history. Rewriting history on a public repo can't be undone and breaks existing clones, so it was not done. If the remaining shortlist must stay secret before the X post, that is Haydn's call.

## Maintain

- **Dependencies.** Run `pnpm outdated`, then `pnpm update` (the 14-day guard applies), then `pnpm audit`. Rebuild and spot-check `/`, a day page, and a share card.
- **Fonts.** `scripts/subset-fonts.sh` rebuilds the Fraunces subset and the share-card instances. It needs Python `fonttools` and `brotli`.
- **Generated CSS.** `node scripts/gen-css.mjs` regenerates the per-day view-transition names. They are static rules because the CSP forbids inline `style` attributes.
- **Motion.** Every decorative loop is finite, and all motion turns off under `prefers-reduced-motion`. Keep it that way (design review D8).
- **After December.** Door states come from the data, not the clock. Only the "Today" badge depends on the date, and it goes quiet after Dec 31.
- **Backups.** Everything is in git. Vercel can redeploy any earlier deployment from its dashboard.

## Search, sharing, and speed

- Each page has a unique title and description. Every page has a canonical URL. The site has `sitemap-index.xml` and `robots.txt`.
- JSON-LD on the home page: `WebSite`, `Organization` (rolln), an `ItemList` of open days, and `FAQPage` (matching the visible questions). Day pages get `WebPage` with `about: NGO`, `BreadcrumbList`, and `SoftwareSourceCode` once a repo exists. All of it is escaped and rendered after the CSP.
- Share cards are 1200×630 PNGs in the same workshop look, with alt text in `og:image:alt`.
- Mobile Lighthouse on the preview after the fixes: Performance 100, Accessibility 100, Best Practices 100 on both home and the WeeCycle page. LCP is 1.4 s and 1.5 s, CLS 0, TBT 0 ms. SEO shows 66 and 69 only because the `vercel.app` host is noindexed on purpose.

## Reviews and usage

- Design review and AI-slop audit, with resolutions and the brand rationale: [docs/design-review.md](docs/design-review.md)
- Security review, with resolutions: [docs/security-review.md](docs/security-review.md)
- Hub link check: [docs/redirect-check.md](docs/redirect-check.md)
- Tokens: [usage.json](usage.json) covers all four hub threads. The build thread (`mcp:launch:04a3e55c…`) and the earlier build thread it replaced (`mcp:launch:f449cd05…`) are in it, plus the design review (`mcp:launch:d06895fc…`) and security review (`mcp:launch:55931189…`). That's 4 Claude Code sessions, resolved through T3's state database. Snapshot at 8:21 pm Nov 30 (America/Denver): 106,268,701 tokens on Claude Opus 5.5 ($36.50 at list price), most of it (104.9M) cache reads. The build thread keeps growing while it works, so regenerate it at handoff. Regenerate with the command in `token-tracking.md`; it lists every session it counts.

## Deploy log

| Date | Commit | Deployment | URL |
| --- | --- | --- | --- |
| 2026-11-30 | `3243112` | first preview | https://elf-day-hub.vercel.app |
| 2026-11-30 | `de72508` | `dpl_EhCy773G1DUvr3GVeFcwWSoDGxui` | https://elf-day-hub.vercel.app |
| 2026-11-30 | `e288229` (pushed) | `dpl_GfsJWM4Sk1dH5XFb3AWFXQtziUtC` | https://elf-day-hub.vercel.app |
| 2026-11-30 | `73bfa98` (pushed): captures drive the slider and share cards | `dpl_3G83qKb2L3yVdNqsbB3YwKi8LzC6` | https://elf-day-hub.vercel.app |
| 2026-11-30 | `c8dd4f5` (pushed): WeeCycle after set, live slider and split share card | `dpl_FvXxxxfq8rngbKpHyHdYb1Rwbq7w` | https://elf-day-hub.vercel.app |
| 2026-11-30 | `33fa5c7` (pushed): share card redrawn as Before/After phone screens | `dpl_9Tkqx21pC722gWqTQtRZZiY5uSrs` | https://elf-day-hub.vercel.app |
| 2026-11-30 | `8aa6e66` (pushed): WeeCycle after set recaptured after D8 | `dpl_CC8rSKnmQesFQGxVUQ4nKFvXmPDH` | https://elf-day-hub.vercel.app |
| 2026-12-01 | `9e09222` (pushed): WeeCycle after set recaptured after the type-and-balance pass | `dpl_3S4jnLhZZjGu9qUXtzDGtjm6KbpU` | https://elf-day-hub.vercel.app |
| 2026-12-01 | `9d30333` (pushed): WeeCycle after set recaptured after the modernization pass | `dpl_GVFRcJxgXvPu9QMic3GYwF2GBFrJ` | https://elf-day-hub.vercel.app |
| 2026-12-01 | `e5269d6` (pushed): WeeCycle after set recaptured after the 11:17 AM review fixes | `dpl_3PMyv7zsu9Cr8FUHNRMgypeQNdi3` | https://elf-day-hub.vercel.app |
| 2026-12-01 | `8b44323` (pushed): WeeCycle after set recaptured after the journey and hero fixes | `dpl_6usEo1sNzdt1HVpoBQWPR38jRhGs` | https://elf-day-hub.vercel.app |
| 2026-12-01 | `08f2027` (pushed): before/after slider drag fix | `dpl_nd6jiRPEDESHUErADpwi98P4EFXh` | https://elf.rolln.ai (also elf-day-hub.vercel.app) |
| 2026-12-01 | `a678058` (pushed): homepage refinement pass (single warm surface, quieter type and chrome) | `dpl_EDCdV1iAPS9VcbARBTvevZc5kuUk` | https://elf.rolln.ai |
| 2026-12-01 | `e6aa6c2` (pushed): lead with people (science-led brief) | `dpl_6Gm6jfSwe22hCLUvwgg1QTxS3qHU` | https://elf.rolln.ai |
| 2026-12-01 | `79c9308` (pushed): second refinement, lamplit workshop hero | `dpl_3R42thNdtF3kS363osfEyh5eYDxs` | https://elf.rolln.ai |
| 2026-12-01 | `bd6960c` (pushed): v4, inside the workshop (shelf elf, tree, floor) | `dpl_8RgAbVyx2jDbyDqDUEoLqe3tj746` | https://elf.rolln.ai |
| 2026-12-02 | `7a5a004` (pushed): Day 2 Westside CARES merged (#11) | `dpl_61j9ECfQzi8skJBf3ttcN2HoXejb` | https://elf.rolln.ai |
| 2026-12-02 | `e605355` (pushed): Day 2 Westside CARES, Haydn's 6:15 PM edits, refreshed after captures (#14) | `dpl_3PRE4iXd8GzQUZJFG5e9zGMQN7Sj` | https://elf.rolln.ai |
| 2026-12-13 | `66cffcb` (pushed): Days 12 Respite Care (#54) and 13 Meals on Wheels of Boulder (#55) published | `dpl_DjEDMfobwF57tdLNDEPkroEEwPzy` | https://elf.rolln.ai |
| 2026-12-16 | `0034b12` (pushed): Day 16 Rocky Mountain Raptor Program published (#61) | `dpl_5WBo9HSfm9p5asUyGkx8413NMYZC` | https://elf.rolln.ai |
| 2026-12-17 | `6fffc7a` (pushed): Day 17 El Sistema Colorado published (#63) | `dpl_EEvruGpYbXPAtYodh7STS1vjRYo5` | https://elf.rolln.ai |
| 2026-12-18 | `28cf624` (pushed): Day 18 Mt. Carmel Wellness & Community Center published (#66) | `dpl_HKGdS2U2Lesd92KDArBNrBtD8xJ6` | https://elf.rolln.ai |
| 2026-12-19 | `05bbfeb` (pushed): Day 19 Greccio Housing published (#68) | `dpl_GbK7yUUVFhP5Vjf9HjqWkhmYNjvT` | https://elf.rolln.ai |
| 2026-12-20 | `9e8742c` (pushed): Day 20 Colorado Farm to Table published (#70) | `dpl_Ft7FKQcBNEvv6TFKRsLogk2k5gjx` | https://elf.rolln.ai |
| 2026-12-21 | `1558c37` (pushed): Day 21 The Matthews House published (#72) | `dpl_6V1CRF64ZU6fTWMhWongK5ghgwXh` | https://elf.rolln.ai |
| 2026-12-22 | `558b8f6` (pushed): Day 22 Bikes Together published (#75) | `dpl_3fHMUheyESKxYWMHBv4pw6QfGGUN` | https://elf.rolln.ai |
| 2026-12-23 | `dcc8c63` (pushed): Day 23 Western Museum of Mining & Industry published (#77) | `dpl_HMx7E8ucatGeLqJgDY8VpmXZNR82` | https://elf.rolln.ai |
| 2026-12-24 | [`dee193ca`](https://github.com/rolln-ai/elf/commit/dee193ca022003ecc129820200e30bf29b5d5f96) Day 24 Colorado Therapeutic Riding Center published ([#79](https://github.com/rolln-ai/elf/pull/79)) | [`dpl_5uStmiHzffiCPkn7cS27J3Smpjj4`](https://vercel.com/rolln/elf-day-hub/5uStmiHzffiCPkn7cS27J3Smpjj4) | https://elf.rolln.ai/days/ctrc/ |
| 2026-12-25 | [`8eece555`](https://github.com/rolln-ai/elf/commit/8eece555) Day 25 Manna Soup Kitchen published ([#82](https://github.com/rolln-ai/elf/pull/82)) | [`dpl_Fo8gzLTTJ1CUNSgg4dMdUHB24rfn`](https://vercel.com/rolln/elf-day-hub/Fo8gzLTTJ1CUNSgg4dMdUHB24rfn) | https://elf.rolln.ai/days/manna/ |
| 2026-12-26 | [`640c5297`](https://github.com/rolln-ai/elf/commit/640c5297) Day 26 Posada published ([#85](https://github.com/rolln-ai/elf/pull/85)) | [`dpl_2hqB1hrKMGUvX5VmFWUAQXEbyxtA`](https://vercel.com/rolln/elf-day-hub/2hqB1hrKMGUvX5VmFWUAQXEbyxtA) | https://elf.rolln.ai/days/posada/ |
| 2026-12-27 | [`c19e7775`](https://github.com/rolln-ai/elf/commit/c19e7775) Day 27 Poudre Wilderness Volunteers published ([#87](https://github.com/rolln-ai/elf/pull/87)) | [`dpl_7C3eZCJquCQXTqB4daQz3Gb9tq1A`](https://vercel.com/rolln/elf-day-hub/7C3eZCJquCQXTqB4daQz3Gb9tq1A) | https://elf.rolln.ai/days/pwv/ |
| 2026-12-28 | [`e56aabf5`](https://github.com/rolln-ai/elf/commit/e56aabf5) Day 28 Picketwire Players published ([#91](https://github.com/rolln-ai/elf/pull/91)) | [`dpl_7CfY8fpw3UYryz5eq2oN4Ct4ffRR`](https://vercel.com/rolln/elf-day-hub/7CfY8fpw3UYryz5eq2oN4Ct4ffRR) | https://elf.rolln.ai/days/picketwire/ |
| 2026-12-29 | [`dd427797`](https://github.com/rolln-ai/elf/commit/dd427797) Day 29 Carousel of Happiness published ([#93](https://github.com/rolln-ai/elf/pull/93)) | [`dpl_8PaUiTLvNeQPWyHNSH8ytM7jLjVu`](https://vercel.com/rolln/elf-day-hub/8PaUiTLvNeQPWyHNSH8ytM7jLjVu) | https://elf.rolln.ai/days/carousel/ |
| 2026-12-30 | [`7ed42fc0`](https://github.com/rolln-ai/elf/commit/7ed42fc0) Day 30 Servicios de La Raza published ([#95](https://github.com/rolln-ai/elf/pull/95)) | [`dpl_Hy5RuDFeX8jgAvojTnmwkpo42yeH`](https://vercel.com/rolln/elf-day-hub/Hy5RuDFeX8jgAvojTnmwkpo42yeH) | https://elf.rolln.ai/days/servicios/ |
| 2026-12-31 | [`f84e9a34`](https://github.com/rolln-ai/elf/commit/f84e9a34) Day 31 Rio Grande Headwaters Restoration Project published ([#97](https://github.com/rolln-ai/elf/pull/97)) | [`dpl_9HKczgf1wtgwNvP89kr1Z4pD57t9`](https://vercel.com/rolln/elf-day-hub/9HKczgf1wtgwNvP89kr1Z4pD57t9) | https://elf.rolln.ai/days/riogrande/ |
