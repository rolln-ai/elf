# Lakewood Arts Council: handoff

A volunteer-built rebuild of https://www.lakewoodarts.org/ for Elf Days, Day 6 (Dec 6, 2026). The preview is at **https://lakewoodarts.elf.rolln.ai/** and is noindexed. Until DNS for that host is live, the same deploy answers at https://elf-lakewoodarts.vercel.app/. This is a first reviewable build. The design review and security review have not run yet.

- **LAC's public contact:** lac@lakewoodarts.org, 303-980-0625, 6501 West Colfax Avenue, Lakewood, CO 80214.
- **Donate destination:** https://square.link/u/3ncaRKSH. This is LAC's own Square link, unchanged.
- **Become a member:** https://square.link/u/q9TbTUfs. This is also unchanged.
- **Draft PR:** see the PR linked from this branch, `t3/day-06-lakewoodarts`. It is not for merge.

## What changed

- **Design: "Pull a Print"** (concept A in [concepts/fable/concept-a/](concepts/fable/concept-a/README.md)). The site is a riso press sheet. It uses cream paper and four inks from LAC's logo and site: sky, vermilion, deep teal, and sun yellow. Section heads print slightly out of register, and slug lines carry a sheet name, the inks, and a registration mark. Each show gets its own two-ink poster. See [docs/art-direction.md](docs/art-direction.md).
- **People first.** The home page opens with LAC's own photo of an artist drawing at her easel, printed in four inks, beside the plain headline. Volunteer and Donate sit in the header at every width, including 390, and again under the lede.
- **The press.** Press "Pull a print", drag the squeegee with a mouse, or tap it on a phone. The next photo prints in passes, a few pixels out of register, and the edition number counts up. It is a real `<button>`, so Enter and Space work. A swipe on a phone still scrolls the page. With reduced motion on, the next print swaps in one step. The photo is never blank during a pull, and no ink shape crosses a face. See [docs/interactions.json](docs/interactions.json).
- **Two-ink photos, with the original one press away.** Section photos are vermilion and teal duotones. Hovering shows the full-color photo, and an "Original" button does the same for touch and keyboard.
- **What happens here.** LAC's own figures are set large: founded in 1988, over 30 co-op artists, $3 Friday Open Studio for members, and the free Spotlight Wall for schools and nonprofits.
- **All of LAC's content is kept.** That covers all 381 events at their old `/event/...` paths, all 54 real shop items at `/store/...`, 21 co-op artists with their own pages, the show galleries, the four years of education articles, and the 28 PDF and Word files at their old `/s/...` paths.
- **Past events hide themselves.** Past events drop off Shows and the home page at build time, and the browser hides anything that ends after the last build. Every past event stays in [/shows/past](https://lakewoodarts.elf.rolln.ai/shows/past), sorted by year.
- **New pages built from LAC's own words:** Friday Open Studio, Volunteer (Get involved), Partners and sponsors, Garden Tour, Privacy, and Accessibility. The About page has real text in place of Squarespace's placeholder captions.
- **URLs.** 533 old URLs are checked: 487 kept at the same path and 46 with one 301. There are 0 404s and 0 chains. See [URLs](#urls).
- **Dropped:** the Squarespace cart and checkout (see [Forms and checkout](#forms-and-checkout)), the broken newsletter block, and site search. The site sets no cookies and runs no third-party script. YouTube loads only on pages with a video, through the privacy-enhanced player.

## Run it

```sh
cd sites/lakewoodarts
fnm use            # Node 24
pnpm install
pnpm dev           # http://localhost:4321
pnpm build         # astro build, then scripts/copy-check.mjs
```

## Edit content

Decap CMS is at `/admin`. Until LAC connects its own repository (see [Own the CMS and auth](#own-the-cms-and-auth)), it opens with a placeholder repository and cannot save.

| File | What it holds |
| --- | --- |
| `src/content/settings/site.json` | Name, contact, EIN, address, hours (for people and for search engines), Donate and membership links, and social links |
| `src/content/settings/home.json` | Headline, intro, the four press prints, section headings, the figures, the quote, and the closing actions |
| `src/content/settings/shows.json` | Current shows. Each one becomes a poster. A poster comes down the day after its `end` date |
| `src/content/settings/classes.json` | Friday Open Studio and upcoming classes, with registration links. A class drops off after its `end` time |
| `src/content/settings/membership.json` | The five membership levels and their benefits, word for word from LAC's page |
| `src/content/events/*.md` | Every event, one file each, at `/event/<file name>` |
| `src/content/artists/*.md` | Co-op artists: portrait, work, and the artist's own statement |
| `src/content/shop/*.md` | Shop items (masks and registrations) |
| `src/content/pages/*.json` | Migrated Squarespace pages, rendered as-is: show galleries, calls for art, press, education, and masks |

New press prints come from `node scripts/prints.mjs`. It separates a photo in `src/assets/photos/` into four ink plates and writes them to `public/print/`.

## Deploy

The Vercel project is `elf-lakewoodarts` (team rolln). It is Git-disconnected and deployed by hand:

```sh
cd sites/lakewoodarts
vercel link --yes --project elf-lakewoodarts --scope rolln
vercel pull --yes --environment production --scope rolln
vercel build --prod --scope rolln
node scripts/finalize-output.mjs        # puts the header routes ahead of the redirects
vercel deploy --prebuilt --prod --scope rolln
```

`finalize-output.mjs` matters. Without it, a 301 goes out without `X-Robots-Tag` or the security headers, and the redirect check reports fewer than 533 noindex responses.

- **Domain:** `lakewoodarts.elf.rolln.ai`, CNAME (DNS only) to `355c622aed1b142d.vercel-dns-016.com`.
- **Headers:** `vercel.json` sets `X-Robots-Tag: noindex, nofollow` on the demo hosts, HSTS, `nosniff`, frame denial, a referrer policy, a permissions policy, and a CSP. Scripts come from this site only, plus one inline line by hash. Frames come only from `youtube-nocookie.com`.

## URLs

- [docs/old-urls.txt](docs/old-urls.txt): 482 sitemap URLs, 14 Wayback Machine paths that belonged to LAC, 28 linked documents, and 9 likely typed paths.
- [docs/url-map.csv](docs/url-map.csv): each old URL, its status, the new path, and why.
- [docs/redirect-check.md](docs/redirect-check.md): the live check. 533 checked, 487 answer 200, 46 take one 301 to a page that answers 200, 0 return 404, 0 chains, and 533 of 533 carry noindex.
- Three redirects land on the home page. Each one is an old copy or alias of the home page itself: `/home`, `/home-impact`, and `/home.html`.
- Event pages no longer on the old site go to `/shows/past`. Squarespace test products (`/store/test`, `/store/test-1`, `/store/test-2`, and `/store/emi-test`) go to `/store`.
- Rebuild the map after adding or removing pages: `node scripts/build-url-map.mjs && node scripts/redirects.mjs`. Check a deploy with `node scripts/check-redirects.mjs <base-url>`.

## Forms and checkout

A static site cannot take form entries or payments. Every form and checkout still works through LAC's existing services, so nothing is lost before cutover. Each needs a decision at cutover.

| What | Where it lives now | In this preview |
| --- | --- | --- |
| Donate | Square link `3ncaRKSH` | Same link, in the header, the hero, Donate, and the footer actions |
| Become a member | Square link `q9TbTUfs`, which then leads to a Squarespace form | Same link. The printable form is `/s/Lakewood-Arts-Council-Membership-App.pdf` |
| Social Coloring registration | Square link `YYmt6rw6` | Same link |
| Crafts and Cocoa registration | Squarespace form at `/website-form-3` | Links to that form on lakewoodarts.org |
| Handmade Gift Market registration | Squarespace form at `/website-form` | Links to that form on lakewoodarts.org |
| Volunteer interests survey | Squarespace form on `/get-involved` | Links to that page on lakewoodarts.org |
| Contact form | Squarespace form on `/contact` | Links to that page on lakewoodarts.org, with all three email addresses shown |
| Wall and Window Rental inquiry | Squarespace form on `/calls-for-art` | Links to that page on lakewoodarts.org |
| Co-op agreement | Google Form | Same link |
| Shop checkout (masks, class and show fees) | Squarespace commerce | Each item links to its own page on lakewoodarts.org |
| Paint and Sip registration form | Squarespace form on `/registration-thank-you` | Old page redirects to Classes |

At cutover, LAC can move each Squarespace form to a Google Form or a form service and each product to a Square link. Then update the links in `site.json`, `classes.json`, and the shop files.

## Own the CMS and auth

`src/pages/admin/config.yml.ts` reads `CMS_REPO`, `CMS_BRANCH`, and `CMS_PATH_PREFIX`. `src/pages/api/auth.ts` and `src/pages/api/callback.ts` run GitHub OAuth for Decap. LAC needs its own GitHub repository and an OAuth app, with `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` set in Vercel. The demo is deliberately not pointed at the shared Elf Days repository.

## Domain and search (cutover)

1. Point `lakewoodarts.org` and `www` at the Vercel project.
2. Set `SITE_URL=https://www.lakewoodarts.org` and `INDEXABLE=1`, and rebuild. That removes the robots meta, the demo banner, and the About this preview note.
3. Remove the two `X-Robots-Tag` header rules in `vercel.json`, and replace `public/robots.txt` with the text in its comment.
4. Submit `/sitemap-index.xml` in Google Search Console.

## Fixes made to LAC's own content

- Event addresses say "Lakewood" where Squarespace said "Denver". It is the same street address.
- Headings in migrated pages are re-leveled so none skip a level. Emoji in headings on the calls page are removed.
- Links to old paths inside migrated text point at the new pages, so they make no extra hop.
- A stray "Pay for blah blah blah" button on the press page and the "Link to New Calls" button on the calls page are not shown.
- The Garden Tour "Buy ticket here" link pointed at the calls page and is removed.

## Suggested edits for LAC

The series writing rules ask for serial commas and no em dashes. LAC's own words are kept as written. These are listed in [docs/lac-verbatim.txt](docs/lac-verbatim.txt) or come straight from migrated pages, which `scripts/copy-check.mjs` skips:

- "depend on membership dues, fundraising, grants and donations" could read "grants, and donations".
- "events, openings, calls and classes" could read "calls, and classes".
- "We supports all the arts" on About could read "We support all the arts".
- "We're looking for a schools to adopt" on Classes could read "a school to adopt".
- Several event descriptions and one artist statement use a dash or skip the serial comma. The copy check prints them all with `node scripts/copy-check.mjs` after removing the source sentences from its allow list.

## Open questions (for LAC)

- **Hours.** The site's schema says Wednesday and Thursday 12 to 6, Friday 12 to 9, and Saturday and Sunday 12 to 5, and this build uses that. One footer block says Thursday 12 to 5. The Masks page says Wednesday to Saturday 12 to 5, open late until 9 on the first and third Fridays. Which is right?
- **Founding year.** The brief said 1986. The logo and About page say 1988, and this build says 1988.
- **Search and Find, and the Community Walls show.** Their end dates are not published. Gene Barber's flyer says he is showing "through November". Both posters stay up until someone sets an end date in `shows.json`.
- **Barb Tobiska.** LAC still captions her photo "Barb Tobiska, our founder, at Friday Open Studio", and this build reuses that caption on Classes, Friday Open Studio, About, and in the press. Is LAC comfortable with that?
- **Garden Tour.** Is there a 2027 tour? The page shows past tours and a contact line until there is.
- **Artists without portraits.** Jennifer Bennett and Kat Perdue have no portrait on the old site, so they show initials.
- **`/volunteer`.** The old site linked to it, but it was never built. It now redirects to Volunteer (Get involved).

## Checks

| Check | Result |
| --- | --- |
| Copy check | `pnpm build`: 489 pages, 0 findings |
| Redirects | 533 of 533, 0 failures ([docs/redirect-check.md](docs/redirect-check.md)) |
| axe-core 4.10.3 | 0 violations at any impact on 24 pages at 390 and 1440 ([docs/axe.json](docs/axe.json)) |
| Lighthouse 12.8.2, mobile | 100 performance, 100 accessibility, and 100 best practices on five pages. SEO is 69 only because of `is-crawlable`: the demo is noindexed on purpose ([docs/lighthouse.md](docs/lighthouse.md)) |
| Interactions | 39 of 39 ([docs/interactions.json](docs/interactions.json)) |

## Files

- [docs/art-direction.md](docs/art-direction.md): the press sheet, type, inks, contrast, and motion.
- [docs/design-review.md](docs/design-review.md): the builder's self-review, the science-led check, and the slop audit.
- [docs/captures/](docs/captures/): before captures (lakewoodarts.org) and after captures (the preview) at 1440, 960, and 390.
- [usage.json](usage.json): the token ledger. The Fable concept pitch and this build ran in the same T3 thread and session, so its builder row includes the concept work (about $5.56 in run 1). The Opus concept thread is the art-direction row. The build thread was still running when the ledger was written, so re-run `elf-usage.py` with the same arguments at the end to top it up.
