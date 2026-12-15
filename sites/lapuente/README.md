# La Puente

A rebuild of [lapuentehome.org](https://www.lapuentehome.org/) for La Puente Home, Inc., which runs a shelter, a food bank network, and seven more programs from Alamosa, Colorado, in the San Luis Valley. Elf Days, Day 15. It was built as a gift, with their own words and photos, from the approved Gemini concept, "The Welcome Sign", with the illustration and the two scroll motions from the GPT concept.

- Preview: https://lapuente.elf.rolln.ai/ (noindexed)
- Handoff notes for La Puente: [HANDOFF.md](HANDOFF.md)
- Redirect check: [docs/redirect-check.md](docs/redirect-check.md)

All 38 addresses in La Puente's sitemap answer at the same address here. One page is new: `/get-help`.

## What is here

| Path | What it holds |
| --- | --- |
| `src/pages/` | The home page, Get help, one route for the 30 content pages, the event route (seven events), the 404 page, the editor at `/admin`, and two sign-in functions |
| `src/content/pages/` | The words of the 30 content pages, one JSON file each, at the page's own address |
| `src/content/programs/`, `src/content/events/`, `src/content/settings/` | What editors change: program hours, phones, addresses, and gift amounts; events; home page copy; Get help; the pantry schedule; the newsletter list; the leadership directory; and contact details |
| `src/styles/tokens.css` | Every color, each with one job |
| `src/styles/global.css` | The rest of the styles. It uses the jobs, never a raw hex |
| `public/js/site.js` | Events marking themselves past in Alamosa time, the phone menu, and the video that loads only when asked |
| `src/lib/link-hosts.json`, `src/lib/links.ts` | Where a link may go. The Donate and Colorado Gives links are pinned, and every form, gift fund, and wish list is named once with the pages it belongs on |
| `src/lib/share.json`, `scripts/og.mjs` | The ten share images and their alt text |
| `docs/url-map.csv` | Every old address and what it is here |
| `docs/crawl/`, `docs/photos/` | The source: a crawl of lapuentehome.org from December 15, 2026, and its photos |
| `docs/copy-changes.md` | The 14 lines where a dash in La Puente's text became other punctuation |
| `concepts/`, `gallery/` | The homepage concepts and their gallery, kept as they were |

## Run it

```
fnm use
pnpm install
pnpm dev
```

`pnpm build` runs the checks and then builds. It fails on a color pair under its WCAG threshold, a link that breaks the link rules or sits on the wrong page, a URL map out of step with the pages, an editor config that does not match the content files, an em dash, a missing Oxford comma, a dead internal link or anchor, or a form or embed on any page.

## Checks

The browser checks use the Playwright install at the repo root and want a running site. Start one with `pnpm build && pnpm serve`, which serves `http://localhost:41151`.

| Command | What it checks |
| --- | --- |
| `node scripts/contrast.mjs` | 41 color pairs, in the default palette and with more contrast on. `--tokens` prints the table |
| `node scripts/check-edges.mjs <url> <paths>` | One container edge per page and every grid item on the twelve-column grid, at 1440, 1280, 1024, 768, and 390 |
| `node scripts/check-headings.mjs <url> <paths>` | No section heading alone over empty space |
| `node scripts/check-overflow.mjs <url> <paths> [--spacing]` | Nothing cut off at 320, 390, and 1440, with WCAG text spacing if asked |
| `node scripts/check-focus.mjs <url> <paths>` | Tabs through every page at 390 and 1440: ring visible, on screen, targets at least 48px tall |
| `node scripts/check-dates.mjs [url]` | Moves the browser clock: each event going from Upcoming to Past on time, the home page strip, and the phone menu |
| `node scripts/check-motion.mjs [url]` | The sun and the two stems move with the scroll and reach their end, and nothing moves with reduced motion. The first screen shows a whole sun |
| `node scripts/check-overlap.mjs <url> <paths>` | No drawing covers text, a link, a photo, or a signboard, the 404 page included |
| `node scripts/check-call.mjs <url> <paths>` | On a phone, a call link is on screen at every scroll position |
| `node scripts/check-labels.mjs` | Every heading and label is in the crawl, or in `docs/labels-ok.txt` with a reason |
| `node scripts/axe.mjs <url> <axe.min.js> <out.json> <paths>` | axe-core at 390 and 1440 |
| `node scripts/check-redirects.mjs <url>` | Every row of the URL map against a live host, the same paths with a slash added, both `noindex` and `nofollow` on every answer from a preview host, and writes `docs/redirect-check.md` |
| `node scripts/og.mjs`, `node scripts/icons.mjs` | Redraw the share images and the icons |
| `node scripts/words.mjs /` | The home page word count |
| `node scripts/check-map.mjs` | Runs in the build: the URL map against the pages |
| `node scripts/check-guards.mjs` | Runs in the build: the link rules (pinned money links, named forms, gift funds, and wish lists), the release target, and the sign-in rules |
| `node scripts/check-secrets.mjs` | Runs in the build: no auto-login link and no session or sign-in token in `docs/` or `src/` |
| `node scripts/check-vendor.mjs` | Runs in the build: the copied Decap files match the release they were checked against |

`node scripts/paths.mjs > paths.txt` lists the built pages for the checks that take a list.

## Deploy

`pnpm release` does it. It refuses a folder linked to another Vercel project (`scripts/release-target.json`) and a tree with uncommitted or unpushed work, checks that every Node setting agrees, builds, deploys, and reads the deployment record back. The steps it runs are in [HANDOFF.md](HANDOFF.md) under "Deploy". Deploy from this folder, never from the repo root or from `gallery/`, which is linked to a different Vercel project.

## Photos

All photos are La Puente's own, from their site. `docs/photos.md` lists where each came from. Nobody in a photo is named, no quote sits beside a portrait, and the encampment photos appear only on Street Outreach.

## Not for search engines yet

Every page carries a noindex tag and every response a noindex header until La Puente takes the site to their own domain. [HANDOFF.md](HANDOFF.md) has the cutover steps.
