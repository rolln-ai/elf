# Handoff: St. Francis Center

This rebuild was made as a gift for St. Francis Center in Denver. It uses the words, numbers, and photos already on sfcdenver.org. The public demo is a preview. It carries a noindex tag and header, so it does not compete with the current site in search.

## What you received

- Demo: https://stfrancis.elf.rolln.ai/ and the same build at https://elf-stfrancis.vercel.app/
- Repo: https://github.com/rolln-ai/elf/tree/main/sites/stfrancis once the day's branch merges. Until then the code is on the branch `t3/day-11-stfrancis`.
- CMS: Decap CMS 3.18.0 at `/admin/`. It edits JSON files in the repo, so there is no database and no monthly fee.
- Auth: GitHub sign-in for editors, through two small functions at `/api/auth/` and `/api/callback/`. Sign-in is switched off on the demo hosts. You turn it on with your own GitHub app on your own domain.

The site is Astro 7.4.13, built to static pages, hosted on Vercel. Every dependency is pinned to an exact version in `package.json` and `pnpm-lock.yaml`.

## Run it locally

```
fnm use                # Node 24, from .node-version
corepack enable        # pnpm 10.28.2, from package.json
pnpm install
pnpm dev               # http://localhost:4321
pnpm build             # the checks, then the site
```

`pnpm build` stops if any of these fail: the contrast check, the upload check, the link rules, the CMS config check, the copy check, or the link check. That is on purpose. A pale color pair or a broken editor config fails the build before anyone sees it.

## Edit content

Go to `/admin/` and sign in with GitHub. Each save opens a draft. Press Publish to put it on the site. Once your repository is connected to your Vercel project, each publish rebuilds the site.

| In the editor | What it changes |
| --- | --- |
| Tours and events | Day Center tour dates and special events. An entry leaves the site by itself when its end time passes in Denver, with no rebuild. With no end time, it leaves at the end of its day. |
| Job openings | The list on Job openings. Each entry links to its BambooHR posting. |
| Hours | One file, `src/content/settings/hours.json`. The Day Center rows drive the hours sign, today's hours at the top of every page, the footer line, and the phone bar. The noon close on the third Wednesday is one field. A list of all-day closures covers staff retreats. Intake, core services, Wellness, OneHome, Employment Services, Off-Site Storage, and Donation Station hours are in the same file. |
| In-kind needs | The urgent and ongoing lists on In-kind donations. |
| Home page | The headline, the goal line's lead-in, and the copy for each block. |
| Contact details and links | Address, phone numbers, email, social links, the donation link, the volunteer application link, and where PDFs are served from. |

Page text that is not in that table lives in the `.astro` files under `src/pages/`. Each file is plain HTML with a short header. Change the words, commit, and the site rebuilds.

Links an editor can set are checked at build time (`src/lib/links.ts`). A donation link must go to eTransfer, a job link to BambooHR, and so on. A link to anywhere else stops the build with a sentence that says why.

Photos are in `docs/photos/`, and `docs/photos.md` says where each one came from. `src/lib/photos.ts` holds each photo's description. A photo without a description cannot be used. Nobody is named in any description, because sfcdenver.org never captions a photo with a name.

## Deploy

The demo is the Vercel project `elf-stfrancis`. It has no Git connection. It is deployed by hand from `sites/stfrancis/`:

```
vercel pull --yes --environment production --scope rolln   # then delete the .env file it writes
vercel build --prod --scope rolln
node scripts/finalize-output.mjs
vercel deploy --prebuilt --prod --scope rolln
```

`finalize-output.mjs` matters. It puts the header rules ahead of the redirects so a 301 also carries `X-Robots-Tag` and the security headers, adds the one 410, and removes photo files no page uses.

On your own Vercel account you would import the repo, set the root directory to this folder, and add `node scripts/finalize-output.mjs` to the build command after `astro build`.

Environment variables, all optional (`.env.example`):

| Variable | What it does |
| --- | --- |
| `SITE_URL` | The public address, for canonical links, the sitemap, and share images. Default is the demo address. |
| `INDEXABLE` | Set to `1` only on your own domain. It removes the noindex tag. |
| `CMS_REPO`, `CMS_BRANCH`, `CMS_PATH_PREFIX` | The GitHub repository, branch, and folder the editor writes to. |
| `CMS_SIGN_IN` | Set to `1` to turn editor sign-in on. |
| `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | Your GitHub app's values. Set them in Vercel, never in the repo. |

## Own the CMS and auth

Nothing here belongs to rolln or to Elf Days once you take it.

1. Copy this folder into a GitHub repository that St. Francis Center owns.
2. Create a GitHub App in your organization with read and write access to that one repository's contents and pull requests. Set its callback URL to `https://your-domain/api/callback/`.
3. In Vercel, set `CMS_REPO` to `your-org/your-repo`, `CMS_SIGN_IN=1`, and the app's client id and secret.
4. Who can edit is decided by who has write access to the repository. Add or remove a person in GitHub and their editor access follows.
5. To rotate the secret, make a new client secret in the GitHub App settings, replace it in Vercel, and redeploy.

Sign-in refuses to run on `*.elf.rolln.ai` and `*.vercel.app`, and the editor config on the demo points at a repository name that does not exist. The demo editor can be opened and looked at, and it cannot write anywhere.

Decap, Astro, and the fonts are open source. The site can move to any static host. Only the two sign-in functions need a host that runs Node.

## Before cutover

These must happen before sfcdenver.org points at this site.

1. **Copy the PDFs.** 24 documents are still served from `https://www.sfcdenver.org/wp-content/uploads/…`: annual updates, impact reports, 990s, newsletters, the volunteer handbook, and press releases. Copy each into `public/wp-content/uploads/` at the same path, then change the two PDF rows in `docs/url-map.csv` to `kept` and run `pnpm redirects`. If you skip this, those links and the two redirects will point back at this site and loop.
2. **Replace tour registration.** Each Register link goes to the booking form on the live site at `https://www.sfcdenver.org/sfc-events/sfc-tour-9am/` or `/sfc-tour-2pm/`. After cutover those addresses are pages on this site, so the links would circle. Pick a form tool, put its link in each tour entry, or change the link to an email to the Director of Community Engagement and Volunteers.
3. **Set `SITE_URL` and `INDEXABLE=1`,** and remove nothing else. The `X-Robots-Tag` header already switches itself off on `sfcdenver.org` and `www.sfcdenver.org`.
4. **Run the redirect check against the real domain:** `node scripts/check-redirects.mjs https://www.sfcdenver.org`.
5. **Resubmit the sitemap** at `/sitemap-index.xml` in Google Search Console.

## Forms and outside links

One form, never test-submitted:

- Newsletter signup on News and publications posts to your Mailchimp list at `sfcdenver.us6.list-manage.com`. Mailchimp handles spam and confirmation.

Outside links the site depends on:

| Link | Where it is used |
| --- | --- |
| eTransfer donation page, `secure.etransfer.com` | Every Donate button |
| Volgistics application, `https://www.volgistics.com/appform/2145380031` | Volunteer |
| BambooHR, `stfranciscenter.bamboohr.com/careers/133` and `/121` | Job openings |
| Vehicles for Charity | Financial donations |
| Colorado Homeless Contribution Tax Credit, `cdola.colorado.gov/hctc` | Donate, Financial donations, Special events |
| Tour booking pages on `www.sfcdenver.org` | Tours, until item 2 above is done |
| PDFs on `www.sfcdenver.org` | 24 documents, until item 1 above is done |
| Mailchimp archive, `us6.campaign-archive.com` and `mailchi.mp` | News and publications |
| Facebook and YouTube | Footer. A Twitter link is stored in settings and not shown. |
| Google Maps search for 2323 Curtis Street | The address, everywhere |
| News stories and reading list links | News and publications, Further education and advocacy, Initiative 300 |

`node scripts/check-links.mjs --hosts` prints every outside host and how many links go to it.

## Maintain the site

- Hours are the thing to keep right. Change them in one place and every page follows.
- Add tour dates twice a year. Old ones remove themselves.
- Run `pnpm outdated` every few months. Versions are exact, so nothing changes until you choose.
- The content is in Git. Every edit is a commit you can undo.
- There is no analytics script of any kind, no cookies, and no tracking.

## Fixed

Structural problems on the old site that this rebuild corrects.

- The home page now says what St. Francis Center does in its first line, with today's hours, the address, and the phone number beside it.
- Hours, the address, and the phone number are one tap away on every page. Phone numbers dial and the address opens a map.
- The October 16, 2026 gala was still listed as upcoming. Events now leave when they end.
- The tour list hides past dates by itself.
- Five closed job postings redirect to Job openings, which lists the two current ones.
- Five COVID-19 update pages redirect to News and publications.
- A Google Maps browser key was in the old site's page source. It is gone from the crawl copy in this repo. You may want to restrict or rotate that key in Google Cloud.
- One image on Financial donations was AI-generated. It is not used.
- Typos corrected: "a least", a stray "six", "in to", "is it returned", "tranformation".
- Photo descriptions for screen readers on every photo.

## Suggested edits

Places where your sources disagree or the copy looks out of date. I picked the most recent dated source where one number had to show, and changed nothing else. Each one is your call.

- **Guests per day.** Day Center Services says "approximately 600". The 2025 Impact Report says an average of 496. The site uses 496.
- **Main phone number.** 303-297-1577 in most places, 303.297.1576 in one. The site uses 1577.
- **Employment Services number.** The old page shows 303-244-0763 and its link dials 303-813-0005. The site shows and dials 0763.
- **Core services hours.** Day Center Services and Get help list different times. The site uses the Day Center Services table.
- **Off-site storage hours.** The storage page and Day Center Services disagree. The site uses the storage page.
- **Unit counts.** Cathedral Square is 49 units in one place and 50 in another. Warren Residences is 50 residents in one and 49 studios in another. The site leaves both counts out.
- **Cents of every dollar.** Financial donations says 86 cents, In-kind says 91%, and the 2025 Impact Report says 82%. Only the report's own figure appears, on the Impact Report page.
- **Andrew Spinks' number.** 303-244-0745 and 303-995-0055 both appear. The site uses 0745.
- **Employment Services hours** read "Sunday to Wednesday". That may be meant as Monday.
- **Tours on Friday, January 1, 2027.** The old site lists both. Likely a holiday.
- **The tour description** said "from 9am-2pm". There are two tours, so the site says "at 9 am and 2 pm".
- **Two Volgistics links.** The older one forwards to the application form the site links to.
- **"Four key areas"** introduces a list of five.
- **Non-congregate shelter** is still described in places, and a November 2026 press release announces the Stone Creek closure. The site does not list it as a program.
- **Volunteer Handbook** says updated 10.07.20 on the page and 9.16.20 in the file name.
- **Volunteer Safety Protocol** is dated 04/05/2022. It is kept as written with a note that says so.
- **Urban Education.** The booking site `sfcdenverurbaned.org` did not answer. The page is kept, unlisted in the menu, and ends with info@sfcdenver.org.
- **Initiative 300** is kept as a dated archive page. You may prefer to retire it.
- **`/advo/`** is an older copy of the advocacy page that still names the previous mayor. It redirects to the current page.
- **Left out for now:** CDC "Helpful resources" links from 2020, three bare YouTube links, the Meal Train button, the past gala's invitation, and a link to `DirectDollars2016.pdf`.
- **Labels I wrote.** Row headings such as "Who we serve", "Our goals", "After move-in", and "Where and when" are plain labels I added so long pages can be scanned. The two KDVR link labels are my descriptions of the stories. In-kind items are tidied to sentence case. Change any of them.

## Before and after

Screenshots of the previous site are in the Elf Day hub repo under `src/content/days/stfrancis/captures/`, at 1440 by 900 and 390 by 844, first screen and full page.

- Before captured: December 11, 2026, about 4:03 AM, from https://www.sfcdenver.org/
- After captured: not yet. The hub owner takes the after set from the final preview once both reviews close.

Build checklist:

- [x] Before set captured on day one from the live site
- [ ] After set captured from the final noindexed preview after both reviews closed (`pnpm capture stfrancis after https://stfrancis.elf.rolln.ai/`)
- [ ] Day page slider, parcel peek, and share card checked on the hub preview

This build's own screenshots are in `docs/evidence/`.

## Old links and redirects

Every public address on sfcdenver.org was mapped before launch. The map is `docs/url-map.csv`, 64 rows: 34 `kept` at the same address, 29 `301` to one specific page, and 1 `410` for `/1854-2/`, an untitled page that held only a 2021 gala flyer image. Each row's note gives the reason. Nothing redirects to the home page.

- Where the redirects live: `vercel.json` `redirects`, generated from the map by `pnpm redirects`. The 410 is added by `scripts/finalize-output.mjs`.
- How to add one: add a row to `docs/url-map.csv`, run `pnpm redirects`, deploy, then run the check.
- How to check: `node scripts/check-redirects.mjs https://elf-stfrancis.vercel.app`. It asks for every old address with redirects off, with and without the trailing slash, and fails on any 404, chain, or wrong target. The last run is in `docs/redirect-check.md`: 64 checked, 0 failures.
- After you point your domain at the new site, run the check again against your real domain.

## Domain and search

The demo is noindexed two ways: a `noindex, nofollow` meta tag on every page and an `X-Robots-Tag: noindex, nofollow` header on every response from `*.vercel.app`, `stfrancis.elf.rolln.ai`, and any host that is not sfcdenver.org. On your own domain the header stops by itself, and `INDEXABLE=1` removes the meta tag.

Each page has its own title and description, a canonical link, and an Organization entry in JSON-LD. The share image is `public/og.jpg`, made by `scripts/og.mjs`.

## Design and security reviews

See `docs/design-review.md` and `docs/security-review.md`. The design review holds the color token list, the contrast table, and the color-vision and forced-colors checks.
