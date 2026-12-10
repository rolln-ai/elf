# Concrete Couch: handoff

A volunteer-built rebuild of https://www.concretecouch.org/ for Elf Days, Day 10 (Dec 10, 2026). It was made as a gift for Concrete Couch and uses their own words, photos, colors, and display face. The preview is noindexed, so it does not compete with their current site.

## What you received

- **Demo:** https://elf-concretecouch.vercel.app/ (live). https://concretecouch.elf.rolln.ai/ is the planned address. Its DNS record was not in place when this was written.
- **Repo:** `sites/concretecouch/` in https://github.com/rolln-ai/elf, on the branch `t3/day-10-concretecouch-site` until it is merged.
- **CMS:** Decap CMS at `/admin`. On the demo it points at a placeholder repository on purpose and cannot save (see [Own the CMS and auth](#own-the-cms-and-auth)).
- **Auth:** GitHub sign-in for the CMS, through `/api/auth` and `/api/callback`. The site has no other accounts, no cookies, and no analytics.
- **Concrete Couch's public contact, as on their site:** community@concretecouch.org, (855) 452-6824, Concrete Coyote Community Park, 1100 S. Royer St., Colorado Springs, CO 80903.

## What changed

- **Design: "Set by hand."** The page is a tiled wall. Charcoal is the grout, and Concrete Couch's pink, lime, cream, and butter are the tiles. Every display letter is a tile cut from their own hand-made face. A pile of shards becomes their mosaic couch, and each of their fifteen invitations slides over beside "with us!". The reasons are in [docs/design-review.md](docs/design-review.md).
- **People first.** The first screen is the photo of the kids sorting stones, the headline "We build community through creative projects.", and the mission in a pink patch. Donate, Volunteer, and What's on are in the header, the hero, and the phone dock.
- **A short home page.** 432 visible words, counting the header, the footer, and the preview note (`pnpm words`). The current home page runs past 13,000 px.
- **Volunteer is in the menu,** with Voluntopia and Build the Coyote side by side.
- **Two ways to give, each explained in one sentence,** on [Donate](https://elf-concretecouch.vercel.app/donate).
- **Past dates never show.** Events drop off at build time, and a small script hides any row whose day has passed since the last build.
- **Every page has a title, a description, alt text, and one heading order.** The fifteen "with us!" lines are in the page once.

## Pages

| Page | Address |
| --- | --- |
| Home | [/](https://elf-concretecouch.vercel.app/) |
| Programs | [/programs](https://elf-concretecouch.vercel.app/programs) |
| Voluntopia | [/programs/voluntopia](https://elf-concretecouch.vercel.app/programs/voluntopia) |
| Build the Coyote | [/programs/build-the-coyote](https://elf-concretecouch.vercel.app/programs/build-the-coyote) |
| Creative Builders Academy | [/creative-builders-academy](https://elf-concretecouch.vercel.app/creative-builders-academy) |
| Sustainability Skill Share | [/second-saturday-skill-share](https://elf-concretecouch.vercel.app/second-saturday-skill-share) |
| First Saturday Citizen Science | [/programs/citizen-science](https://elf-concretecouch.vercel.app/programs/citizen-science) |
| Environmental Restoration Program | [/programs/environmental-restoration-program](https://elf-concretecouch.vercel.app/programs/environmental-restoration-program) |
| Trail Building | [/programs/trail-building](https://elf-concretecouch.vercel.app/programs/trail-building) |
| Coyoetry | [/programs/coyoetry](https://elf-concretecouch.vercel.app/programs/coyoetry) |
| Music Jam | [/programs/music-jam](https://elf-concretecouch.vercel.app/programs/music-jam) |
| FAB LAB | [/programs/fab-lab](https://elf-concretecouch.vercel.app/programs/fab-lab) |
| Ground and Gather Yoga | [/programs/yoga](https://elf-concretecouch.vercel.app/programs/yoga) |
| Dancelympics | [/programs/dancelympics](https://elf-concretecouch.vercel.app/programs/dancelympics) |
| Projects | [/projects](https://elf-concretecouch.vercel.app/projects) |
| Project planning sheet | [/project-planning-sheet](https://elf-concretecouch.vercel.app/project-planning-sheet) |
| Sam Dunlap Wall of Inspiration | [/sam-dunlap-wall-of-inspiration](https://elf-concretecouch.vercel.app/sam-dunlap-wall-of-inspiration) |
| Focus on the Creek | [/focus-on-the-creek](https://elf-concretecouch.vercel.app/focus-on-the-creek) |
| Ivywild Bear Sculpture | [/ivywild-bear](https://elf-concretecouch.vercel.app/ivywild-bear) |
| Concrete Coyote (the park) | [/concrete-coyote](https://elf-concretecouch.vercel.app/concrete-coyote) |
| Volunteer | [/volunteer](https://elf-concretecouch.vercel.app/volunteer) |
| Liability waiver | [/waiver](https://elf-concretecouch.vercel.app/waiver) |
| Calendar (What's on) | [/calendar](https://elf-concretecouch.vercel.app/calendar) |
| Concrete Couchella | [/couchella](https://elf-concretecouch.vercel.app/couchella) |
| Lantern Parade | [/lantern-parade](https://elf-concretecouch.vercel.app/lantern-parade) |
| Juneteenth | [/juneteenth](https://elf-concretecouch.vercel.app/juneteenth) |
| Summer camps | [/summercamps](https://elf-concretecouch.vercel.app/summercamps) |
| Donate | [/donate](https://elf-concretecouch.vercel.app/donate) |
| About | [/about](https://elf-concretecouch.vercel.app/about) |
| Contact | [/contact](https://elf-concretecouch.vercel.app/contact) |
| Not found (404) | [/nope](https://elf-concretecouch.vercel.app/nope) |
| Retired page (410) | [/general-5](https://elf-concretecouch.vercel.app/general-5) |
| CMS | [/admin](https://elf-concretecouch.vercel.app/admin) |

Programs that already had a page on the current site keep that address. That is why two program pages sit outside `/programs/`.

## Run it locally

```sh
cd sites/concretecouch
fnm use                # Node 24, from the repo root's .node-version
pnpm install           # pnpm 10.28.2
pnpm dev               # http://localhost:4321
pnpm build             # checks uploads, builds, then runs the copy and link checks
node scripts/serve.mjs # serves the built site at http://localhost:41100
```

## Edit content

Decap CMS at `/admin` edits the same files listed here. Until Concrete Couch connects its own repository, edit the files directly.

| File | What it holds |
| --- | --- |
| `src/content/events/*.md` | One file per date on the calendar: title, start, end, place, the program it belongs to, and its RSVP or ticket link. 62 dates are loaded, through February 2027 |
| `src/content/programs/*.md` | One file per program: day, time, place, summary, photo, color, and the page text |
| `src/content/settings/home.json` | The home page: headline, mission, each section's words, buttons, and the fifteen lines |
| `src/content/settings/site.json` | Name, legal line, address, phone, email, social links, and the outside links (donation form, GIVE!, Zeffy, calendar, contact form, planning sheet) |
| `src/content/settings/nav.json` | Header, menu, and footer links |
| `src/lib/photos.ts` | Every photo's alt text. The files are in `docs/photos/`, and `docs/photos.md` says where each came from |
| `src/lib/team.json` | The team list on About and Contact |

- A date whose day has passed stops showing on its own. Nothing needs deleting.
- `src/lib/site.ts` pins the hosts for the donation form, GIVE!, Zeffy, and the other outside links. If an edit points one of them at another host, the build stops. Change the host there, in review, when a service moves.
- Photos are read from `docs/photos/`. A new photo needs a description in `src/lib/photos.ts` before a page can use it. The build makes AVIF and WebP copies at five widths.
- `pnpm events` rewrites the event files from `docs/crawl/_calendar-live.json`, the calendar as read on Dec 10, 2026. After handoff, edit events in the CMS instead.

## Deploy

The Vercel project is `elf-concretecouch` (team rolln). It is not connected to Git and is deployed by hand, from this folder only:

```sh
cd sites/concretecouch
vercel pull --yes --environment production --scope rolln   # then delete any .env* file it writes
vercel build --prod --scope rolln
node scripts/finalize-output.mjs
vercel deploy --prebuilt --prod --scope rolln
```

- `.vercel/project.json` is written by hand (project `prj_EyXHbQqjgE5tq2kjspt0diEDFBPG`). Do not run `vercel link` here. It can connect the shared repository.
- `finalize-output.mjs` matters. It puts the header rules ahead of the redirects, so every 301 and 410 carries `X-Robots-Tag` and the security headers. It also turns the 42 retired paths into real 410 answers and removes image files no page uses.
- **Environment variables** (all optional, listed in `.env.example`): `SITE_URL`, `INDEXABLE`, `CMS_REPO`, `CMS_BRANCH`, `CMS_PATH_PREFIX`, `GITHUB_CLIENT_ID`, and `GITHUB_CLIENT_SECRET`.
- **Headers:** `vercel.json` sets `X-Robots-Tag: noindex, nofollow` on `*.vercel.app`, on `concretecouch.elf.rolln.ai`, and on every other host except `concretecouch.org` as a catch-all. It also sets HSTS, `nosniff`, frame denial, a referrer policy, a permissions policy, and a content security policy that allows scripts, styles, images, and fonts from this site only. `/admin` has its own, looser policy so Decap can run.
- The Vercel project's Node setting is 26.x and the two CMS sign-in functions run on Node 24. Both work. Setting the project to 24.x would make them match.

## Own the CMS and auth

Nobody can sign in to the CMS on the demo. `src/pages/admin/config.yml.ts` reads `CMS_REPO`, and without it the config names a placeholder repository and `/api/auth` answers 503. That is deliberate: the demo must never write to the shared Elf Days repository.

To turn it on, Concrete Couch needs:

1. Its own GitHub repository holding this folder. Set `CMS_REPO` to `owner/name`, `CMS_BRANCH` to the branch, and `CMS_PATH_PREFIX` only if the site is not at the repository root.
2. A GitHub OAuth app whose callback is `https://<their domain>/api/callback`. Put its id and secret in Vercel as `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET`. Never commit them.
3. Editors: anyone with write access to that repository can sign in. Add or remove an editor by changing repository access in GitHub. Rotate the secret in the OAuth app's settings, then update it in Vercel.

Edits go through Decap's editorial workflow, so each one is a pull request that someone publishes. Everything here is open source and free to run. Nothing ties the site to a paid service.

## Maintain the site

- **Dependencies** are pinned to exact versions in `package.json` with their own `pnpm-lock.yaml`. Update a few times a year, then run `pnpm build`.
- **Backups:** the repository is the backup. All content is in files.
- **Forms:** the site has none of its own, so it has no spam to manage. See the next section.
- **After a change,** `pnpm build` fails on a broken internal link, a missing upload, an em dash, or a list without its serial comma in text we wrote. The organization's own sentences that the check would flag are listed in `docs/copy-check-ok.txt`.

## Forms, embeds, and outside links

A static site cannot take form entries or payments. Each one below still works through the service Concrete Couch already uses. **The Wix forms must move before the domain does.** Once `concretecouch.org` points at this site, a link to `www.concretecouch.org/donate` or `/contact` would open this site's own page, not the Wix form. Google Forms, Zeffy, or a form service can replace each one. Then update the link in `site.json` or on the page named.

| What | Where it lives now | In this build |
| --- | --- | --- |
| Wix donation form | `/donate` and the home page on Wix | [Donate](https://elf-concretecouch.vercel.app/donate) explains it in one sentence and links to the Wix form (`links.donateForm`) |
| GIVE! campaign | campaign.givepikespeak.org | Same link, on Donate and in the home page's closing patch (`links.give`) |
| Wix Events calendar, RSVP, and ticket pages | `/calendar` and `/event-details-registration/...` | [Calendar](https://elf-concretecouch.vercel.app/calendar) lists 62 dates by week, with a filter (Everything, At Concrete Coyote, No ticket needed). Each RSVP or Buy tickets link opens that date's page on the current site. A link to the current calendar covers later dates. Old registration addresses redirect to the program, project, or festival page |
| Contact form | `/contact` | [Contact](https://elf-concretecouch.vercel.app/contact) leads with the email address, phone, and the team list, and links to the form on the current site (`links.contactForm`) |
| Mailing list signup | `/contact` | "Join the mailing list" on Contact and in the footer links to the same form |
| Project planning sheet form | `/project-planning-sheet` | [Project planning sheet](https://elf-concretecouch.vercel.app/project-planning-sheet) links to the form on the current site and to the PDF, which is kept at its old address |
| Wall of Inspiration volunteer form | `/sdwi-volunteer` | Redirects to the [wall's page](https://elf-concretecouch.vercel.app/sam-dunlap-wall-of-inspiration). The wall is finished, so the form is not linked |
| Couchella volunteer, artist, performer, and vendor forms | `/couchella-volunteers`, `/couchella-artists`, `/couchella-performers`, `/couchella-vendors` | Each is a heading under "Get involved" on [Couchella](https://elf-concretecouch.vercel.app/couchella#get-involved) that links to its form on the current site. The old addresses redirect to those headings |
| Couchella talent show form (closed) | Wix | Not linked. Its old address redirects to Couchella |
| Couchella feedback form with reCAPTCHA | `/couchella` | "Send feedback on 2026" links to the current site's Couchella page. No reCAPTCHA loads here |
| Couchella Zeffy page | zeffy.com | Same link, on Couchella and Donate (`links.zeffy`) |
| Liability waiver | `/waiver` | [Waiver](https://elf-concretecouch.vercel.app/waiver) shows the text word for word. Signing still happens wherever Concrete Couch collects it now |
| Holiday potluck registration (2025) | `/holiday` | Answers 410. The event is over |
| Google Maps embeds | Program pages | A text link to Google Maps with the park's address. No map loads, so no Google script or cookie |
| YouTube links and news coverage | `/sam-dunlap-wall-of-inspiration`, `/focus-on-the-creek` | The crawl did not capture these links, so each page says "on the current site" and links to the live page. Add the videos directly when the links are in hand |
| Public Art Archive collection | publicartarchive.org | "Explore past projects" on the home page and Projects (`links.archive`) |
| Wix store, cart, and member login | Wix | Not carried over. The store held stock placeholder products. See [Removed](#removed) |
| PDFs: Focus on the Creek overview, Lantern Building Guide, and the planning sheet | `/_files/ugd/...` | All three are served from the same addresses |
| Sponsor logos | Home page | Not carried over. Several logos' alt text misspells the sponsor's name, and there was no list to check them against. About thanks sponsors in Concrete Couch's own words. Add the list once it is confirmed |

## Old links and redirects

- [docs/url-map.csv](docs/url-map.csv) has all 694 old addresses: 29 kept, 623 redirected with one 301 to a specific page, and 42 retired with a 410 and a reason. Nothing redirects to the home page.
- The redirects are in `vercel.json`. `node scripts/url-map.mjs` rebuilds the map, and `node scripts/redirects.mjs` writes the rules from it.
- [docs/redirect-check.md](docs/redirect-check.md) is the last run against the deployed site: 694 checked, 0 failures, 0 chains, 0 404s, and 694 of 694 carry `X-Robots-Tag: noindex`.
- Check a deploy with `node scripts/check-redirects.mjs <base-url>`. Run it again on the real domain after cutover.
- 605 of the redirects are old event registration pages. Each goes to the page for its program, project, or festival, where upcoming dates are listed.

## Removed

Each of these answers 410 (gone) unless a redirect is named. The reason for each is in the notes column of the map.

- **Wix store placeholders:** nine stock products under `/product-page/` (a ceramic coffee mug, a tote bag, and so on) and four `/category/` pages. Concrete Couch never sold them.
- **Template pages:**
  - `/general-5`, `/editing-page`, and `/inquiry-services-page` answer 410.
  - `/events` redirects to the calendar.
  - `/event-sponsors` redirects to the sponsor section of Couchella.
  - `/copy-of-volunteer` redirects to internships on Volunteer. Its "This is a Paragraph" text is dropped.
  - `/events/filmmaker-spotlight-series`, a Wix sample event, answers 410.
- **Three generic blog posts and `/blog`.** The posts misspell the name as "Concret Couch" and give 2004 as the founding year.
- **Five Wix member profile pages** under `/profile/`. Member login is not carried over.
- **`/holiday`,** the 2025 potluck registration.
- **`/hidden`,** a hidden test page, **`/cart-page`,** the store's cart, and **`/donation-thank-you-page`,** where the Wix donation form sends a donor afterward. That last one is another reason to move the donation form before the domain.
- **Twelve one-off event registration pages** for events that are over and have no page to carry them.
- **The cart icon and the member login** in the header.

## Fixed

- The phone's first screen is a photo, the headline, and the mission. It was a GIVE! logo and about 100 words.
- The home page is about 6,800 px tall on desktop. It was about 13,000 px.
- Volunteer is in the menu. The header and phone dock hold Donate, Volunteer, and What's on.
- The two donate paths are explained side by side.
- Past dates no longer show as upcoming.
- Past projects have captions, and the Wall of Inspiration, Focus on the Creek, and the Ivywild Bear have their own pages.
- The fifteen "with us!" lines appear once, as a list.
- Every image has alt text, and every page has a title and a description. The home title is "Concrete Couch | Community art and Concrete Coyote Community Park, Colorado Springs". It was "Home | Concretecouch".
- Program times and the park address are structured fields, so the Skill Share time reads "10:00 a.m. to 12:00 p.m." and the address reads "Colorado Springs, CO".
- Lantern Parade and Juneteenth are written as past events, because their 2026 dates have passed.

## Changes to Concrete Couch's words

Their words are kept as written, with these exceptions. Each one is small and keeps the meaning.

- The mission ends with a period on the home page. The current site ends it with an ellipsis.
- Em dashes in three passages are set as commas: the first core belief, "Our Process" on Projects, and the Sam Dunlap text. The series writing rules do not allow the dash.
- "(1933–2019)" reads "1933 to 2019".
- The calendar intro's clause "take a peak" is left out.
- The Juneteenth sentence that ends "grant from _____" is left out.

## Suggested edits

These are Concrete Couch's to decide. None was fixed inside a quote.

- "take a peak" in the calendar intro could read "take a peek".
- "Colorado Spring, CO" on program pages could read "Colorado Springs, CO".
- "1o:00 a.m." on the Skill Share page has a letter o in place of a zero.
- "Jospeh" in a sponsor logo's alt text is likely "Joseph".
- "grant from _____" on the Juneteenth page is missing the funder's name.
- The blog posts say "Founded in 2004", and the rest of the site says "Since 2003".
- "Concret Couch" appears in the blog posts and on `/inquiry-services-page`.
- A news link on the Wall of Inspiration page is labeled "2055 KOAA 5", which looks like a year typo.
- The waiver says "purcahse" and names "Bus to Show, Inc." in places. It is shown word for word on [Waiver](https://elf-concretecouch.vercel.app/waiver). If that name is left over from another organization's waiver, it is worth a lawyer's look.
- The legal line and several program blurbs skip the serial comma or use Title Case. They are kept as written (`docs/copy-check-ok.txt`).

## Open questions for Concrete Couch

- **Event times.** Some calendar dates had no time in the export, so their rows show the place only. Each links to its RSVP page.
- **Sponsors.** Please confirm the current sponsor list and spellings before any logos go back on the site.
- **News and video links** for the Wall of Inspiration and Focus on the Creek.
- **People in photos.** No photo names anyone, because the source does not name them in those photos. Captions describe what is in the picture.
- **Couchella 2027 dates** are "to be announced" on the current site, and this build says the same.

## Before and after

The before and after captures for the hub are made by the orchestrator thread (`pnpm capture concretecouch before|after <url>`) and live in the hub's `src/content/days/concretecouch/captures/`. This build's own evidence is in [docs/evidence/](docs/evidence/): the home page at 1440 and 390, first screen and full page with reduced motion, and seven screens mid-scroll with motion on.

## Domain and search (cutover)

1. Move the Wix forms first (see [Forms, embeds, and outside links](#forms-embeds-and-outside-links)).
2. Point `concretecouch.org` and `www` at the Vercel project.
3. Set `SITE_URL=https://www.concretecouch.org` and `INDEXABLE=1`, then rebuild. That removes the robots meta tag and the "About this preview" note, and points the canonical addresses and the sitemap at the real domain.
4. The `X-Robots-Tag` rules in `vercel.json` never match `concretecouch.org`, so they need no change. Confirm with `curl -sI https://www.concretecouch.org/` that the header is gone.
5. Run `node scripts/check-redirects.mjs https://www.concretecouch.org`.
6. Submit `/sitemap-index.xml` in Google Search Console.

## Checks

| Check | Result |
| --- | --- |
| Copy check and link check | `pnpm build`: 32 pages, 0 findings, 1,687 internal links, 0 problems |
| Redirects | 694 of 694, 0 failures ([docs/redirect-check.md](docs/redirect-check.md)) |
| axe-core 4.11.1 | 0 violations at any impact on 31 pages at 390 and 1440 ([docs/evidence/axe.json](docs/evidence/axe.json)) |
| Lighthouse 12.8.2, mobile, home | 100 performance, 100 accessibility, and 100 best practices on three runs. SEO is 69 only because of `is-crawlable`: the demo is noindexed on purpose ([docs/evidence/lighthouse-mobile-home.json](docs/evidence/lighthouse-mobile-home.json)) |
| Sideways scroll and cut-off text | None on 30 pages at 320, 390, 768, 1024, and 1440 (`pnpm check:overflow`) |
| Console errors and failed requests | None on 31 pages at 390 and 1440 |
| Status and noindex | All 30 pages and `/admin` answer 200 without sign-in, with the robots meta tag and the `X-Robots-Tag` header |
| Home page words | 432 (`pnpm words`) |

## Design and security reviews

See [docs/design-review.md](docs/design-review.md). The brand rationale and the builder's own checks are filled in. The separate design review and the security review (`docs/security-review.md`) had not run when this was written.
