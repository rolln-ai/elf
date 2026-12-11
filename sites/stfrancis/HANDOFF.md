# Handoff: St. Francis Center

This rebuild was made as a gift for St. Francis Center in Denver. It uses the words, numbers, and photos already on sfcdenver.org. The public demo is a preview. It carries a noindex tag and header, so it does not compete with the current site in search.

## What you received

- Demo: https://stfrancis.elf.rolln.ai/ and the same build at https://elf-stfrancis.vercel.app/
- Repo: https://github.com/rolln-ai/elf/tree/main/sites/stfrancis once the day's branch merges. Until then the code is on the branch `t3/day-11-stfrancis`.
- CMS: Decap CMS 3.18.0 at `/admin/`. It edits JSON files in the repo, so there is no database and no monthly fee.
- Auth: GitHub sign-in for editors, through two small functions at `/api/auth/` and `/api/callback/`. Sign-in is switched off on the demo hosts. You turn it on with your own GitHub App on your own domain.

The site is Astro 7.4.13, built to static pages, hosted on Vercel. Every dependency is pinned to an exact version in `package.json` and `pnpm-lock.yaml`.

## Run it locally

```
fnm use                # Node 24, from .node-version
corepack enable        # pnpm 10.28.2, from package.json
pnpm install
pnpm dev               # http://localhost:4321
pnpm build             # the checks, then the site
```

`pnpm build` stops if any of these fail: the contrast check, the upload check, the link and sign-in rules, the check of the editor's own files, the CMS config check, the copy check, or the link check. That is on purpose. A pale color pair or a broken editor config fails the build before anyone sees it.

## Edit content

Go to `/admin/` and sign in with GitHub. Each save opens a draft. Press Publish to put it on the site. Once your repository is connected to your Vercel project, each publish rebuilds the site.

| In the editor | What it changes |
| --- | --- |
| Tours and events | Day Center tour dates and special events. An entry leaves the site by itself when its end time passes in Denver, with no rebuild. With no end time, it leaves at the end of its day. |
| Job openings | The list on Job openings. Each entry links to its BambooHR posting. |
| Hours | One file, `src/content/settings/hours.json`. The Day Center rows drive the hours sign, today's hours at the top of every page, the footer line, and the phone bar. The noon close on the third Wednesday is one field. "Days the Day Center is closed all day" is a list of dates, each with an optional reason in your own words. On a listed day the sign, the top of the page, and the phone bar all say "Closed today" with your reason, and the day before the phone bar says "Closed tomorrow". The list is empty now: add your staff retreat days and any holidays you close. Intake, core services, Wellness, OneHome, Employment Services, Off-Site Storage, and Donation Station hours are in the same file. |
| In-kind needs | The urgent and ongoing lists on In-kind donations. |
| Home page | The headline, the goal line's lead-in, and the copy for each block. |
| Contact details and links | Address, phone numbers, email, social links, and where PDFs are served from. The donation link and the volunteer application link show here too, and they are pinned: see below. |

Page text that is not in that table lives in the `.astro` files under `src/pages/`. Each file is plain HTML with a short header. Change the words, commit, and the site rebuilds.

Links an editor can set are checked at build time (`src/lib/links.ts`). A job link must go to BambooHR, a map link to Google Maps, and so on. A link to anywhere else stops the build with a sentence that says why.

Two links are pinned to one exact address each, because they take money and applications: the Donate button (`https://secure.etransfer.com/StFrancisCenter/donate.cfm`) and the volunteer application (`https://www.volgistics.com/appform/2145380031`). The editor refuses any other value. To change one, change `pinned` in `src/lib/link-hosts.json` and the link in `src/content/settings/site.json` in the same commit, and have a second person review it.

Photos are in `docs/photos/`, and `docs/photos.md` says where each one came from. `src/lib/photos.ts` holds each photo's description. A photo without a description cannot be used. Nobody is named in any description, because sfcdenver.org never captions a photo with a name.

## Deploy

The demo is the Vercel project `elf-stfrancis`. It has no Git connection. It is deployed by hand from `sites/stfrancis/`, with one command:

```
node scripts/release.mjs
```

The script deploys only from a clean tree whose commit is already pushed, so the deployment record always names the source it was built from. It refuses to start if any file is changed or untracked, if the commit is not on the remote branch, or if the Node version in `package.json`, the one running, and the Vercel project setting disagree (all three are Node 24). Then it runs these steps and reads the deployment record back to confirm the commit and that it is not marked dirty:

```
vercel pull --yes --environment production --scope rolln   # then it deletes the .env file this writes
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
| `CMS_OAUTH_SCOPE` | Leave empty for a GitHub App, which is the recommended setup. Set to `public_repo` only for a classic OAuth app on a public repository. Any other value keeps sign-in off. |
| `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | Your GitHub App's values. Set them in Vercel, never in the repo. |

## Own the CMS and auth

Nothing here belongs to rolln or to Elf Days once you take it.

The recommended setup keeps an editor's sign-in worth as little as possible. The editor keeps its GitHub token in the browser, so the token should reach this site's repository and nothing else.

1. **A GitHub organization of your own.** Create one for St. Francis Center, or use the one you have, and copy this folder into a repository in it. Use a private repository if drafts should stay private: every unpublished edit is a pull request, and on a public repository anyone can read it.
2. **A GitHub App owned by that organization.** In the organization's settings, under Developer settings, create a GitHub App. Give it repository permissions for Contents (read and write) and Pull requests (read and write), and nothing else. Set its callback URL to `https://your-domain/api/callback/`. Under "Where can this GitHub App be installed?" choose "Only on this account".
3. **Install it on one repository.** Install the App on your organization and choose "Only select repositories", then the site's repository. Sign-in checks this every time: if the App can reach any other repository, on any account, the site refuses the sign-in.
4. **Settings in Vercel.** Set `CMS_REPO` to `your-org/your-repo`, `CMS_SIGN_IN=1`, and the App's client id and a client secret. Leave `CMS_OAUTH_SCOPE` empty.
5. **Who can edit** is decided by who has write access to the repository. Add or remove a person in GitHub and their editor access follows. Ask every editor to turn on two-factor sign-in in GitHub.
6. **Protect the publish branch.** In the repository's settings, add a branch protection rule for `main` that requires a pull request and one approval from a second person. Then one editor writes and another publishes. Check it once with an editor account and a read-only account before you rely on it.
7. **Keep previews private.** In Vercel, turn on Deployment Protection for preview deployments, so a draft's preview is not public.
8. **Test the first sign-in.** The sign-in has been tested with stand-ins for GitHub, and never against GitHub itself, because the demo has no App and no repository. On your own domain, open `/admin/`, sign in as an editor, save a draft, and check that it appears as a pull request in your repository. Then sign in with an account that has no write access and check that it cannot save. If sign-in is refused with a note about repositories, the App is installed on more than the one repository: go back to step 3.
9. **To rotate the secret,** make a new client secret in the GitHub App settings, replace it in Vercel, and redeploy. If the App's user tokens are set to expire, editors sign in again every eight hours. That is the safer setting.

If you cannot use a GitHub App, a classic OAuth app works for a public repository with `CMS_OAUTH_SCOPE=public_repo`. That token is wider: it can write to every public repository the signed-in account can write to. In that case give each editor a dedicated GitHub account that belongs only to your organization and has write access only to the site's repository. The wider `repo` scope is never requested and never accepted, so a private repository needs the GitHub App.

What the sign-in does to protect you: it runs only with every setting above in place, it sends GitHub a one-time state value and a PKCE challenge (S256) and checks both on the way back, it refuses a token that carries more access than was asked for, and it hands the token only to the editor page on your own domain.

Sign-in refuses to run on `*.elf.rolln.ai` and `*.vercel.app`, and the editor config on the demo points at a repository name that does not exist. The demo editor can be opened and looked at, and it cannot write anywhere. The editor page and its settings file are public on the demo on purpose, so you can see what your staff would use. They hold nothing secret: the editor is open-source Decap, and the settings are in this repository. On your own domain you can put `/admin/` behind Vercel's Deployment Protection or a firewall rule if you would like it hidden from visitors.

Decap, Astro, and the fonts are open source. The site can move to any static host. Only the two sign-in functions need a host that runs Node.

## Before cutover

These must happen before sfcdenver.org points at this site.

1. **Copy the PDFs.** 24 documents are still served from `https://www.sfcdenver.org/wp-content/uploads/…`: annual updates, impact reports, 990s, newsletters, the volunteer handbook, and press releases. Copy each into `public/wp-content/uploads/` at the same path, then change the two PDF rows in `docs/url-map.csv` to `kept` and run `pnpm redirects`. If you skip this, those links and the two redirects will point back at this site and loop.
2. **Replace tour registration.** Each Register link goes to the booking form on the live site at `https://www.sfcdenver.org/sfc-events/sfc-tour-9am/` or `/sfc-tour-2pm/`. After cutover those addresses are pages on this site, so the links would circle. Pick a form tool, put its link in each tour entry, or change the link to an email to the Director of Community Engagement and Volunteers.
3. **Set `SITE_URL` to `https://www.sfcdenver.org` and `INDEXABLE=1`,** and remove nothing else. The `X-Robots-Tag` header already switches itself off on `sfcdenver.org` and `www.sfcdenver.org`. `SITE_URL` also switches the newsletter form on: see "Forms and outside links".
4. **Run the redirect check against the real domain:** `node scripts/check-redirects.mjs https://www.sfcdenver.org`.
5. **Resubmit the sitemap** at `/sitemap-index.xml` in Google Search Console.

## Forms and outside links

One form, never test-submitted:

- Newsletter signup on News and publications posts to your Mailchimp list at `sfcdenver.us6.list-manage.com`. The form is only in a build made for your own domain (`SITE_URL` set to sfcdenver.org). On the demo the page shows a "Subscribe on sfcdenver.org" link to your live signup and sends nothing, and the demo's security header does not allow a form to post to Mailchimp at all. Before cutover, check three things in your Mailchimp audience settings: double opt-in is on, reCAPTCHA is on for signup forms, and the signup form's required fields match the three fields here (email, first name, and last name).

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
- Run `pnpm outdated` and `pnpm audit` every few months. Versions are exact, so nothing changes until you choose.
- The editor (Decap CMS 3.18.0) is copied into `public/admin/decap/`, so `pnpm audit` does not cover it. Watch the Decap releases page for security fixes. `scripts/check-vendor.mjs` runs in every build and stops it if any of the 98 copied files differs from the release they were checked against. After an upgrade, compare the new files with `npm pack decap-cms@<version>` and run it with `--write`.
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
- A Google Maps browser key is in your live site's page source. It is your own public browser key, so it was never secret, but the copy of your pages in this repo now has it removed, and the build stops if it comes back. One early commit on the working branch still holds the pages as they were crawled. In Google Cloud, check that the key is restricted to your website's addresses and to the Maps APIs you use, and replace it if it is not.
- One image on Financial donations was AI-generated. It is not used.
- Typos corrected: "a least", a stray "six", "in to", "is it returned", "tranformation".
- Photo descriptions for screen readers on every photo.

## Suggested edits

Places where your sources disagree or the copy looks out of date. I picked the most recent dated source where one number had to show, and changed nothing else. Each one is your call.

- **Guests per day.** Day Center Services says "approximately 600". The 2025 Impact Report says an average of 496. The site uses 496.
- **Main phone number.** 303-297-1577 in most places, 303.297.1576 in one. The site uses 1577.
- **Employment Services number.** The old page shows 303-244-0763 and its link dials 303-813-0005. The site shows and dials 0763.
- **Core services hours.** Day Center Services and Get help list different times. The site uses the Day Center Services table, in one place: Get help links to it.
- **Days you are closed.** Day Center Services says you "close all day twice annually for staff retreats", and no page gives the dates or any holiday closings. The site cannot say "Closed today" on a day it does not know about. Add the dates under Hours in the editor.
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

Three kinds of response come from Vercel itself, before the site's own rules run, and carry less than the full header. None of them serves any page content: the plain `http://` address answers with a redirect to `https://` and no robots header, the sign-in wall on Vercel's team-only addresses answers with `noindex` alone, and a request Vercel blocks outright (the editor's source map) answers 403 with `noindex` alone. Every page, file, redirect, 404, and 410 the site itself serves carries `noindex, nofollow`.

Each page has its own title and description, a canonical link, and an Organization entry in JSON-LD. There are four share images, each with one of your photos of a person: `public/og.jpg` for the home page and most pages, and one each for Get help, Donate, and Volunteer. `scripts/og.mjs` draws them from `src/lib/share.json`.

## Design and security reviews

See `docs/design-review.md` and `docs/security-review.md`. The design review holds the color token list, the contrast table, and the color-vision and forced-colors checks.
