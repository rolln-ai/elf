# Handoff: Respite Care

This rebuild of respitecareinc.org is a gift to Respite Care, Inc. Every word, number, and photo in it comes from the current site, the 2024 to 2025 Impact Report, and the digital brochure. The public demo is a preview. It carries a noindex tag and header so it doesn't compete with the current site in search, and it takes no forms and no gifts.

## What you received

- Demo: https://respitecare.elf.rolln.ai/, served by the Vercel project `elf-respitecare`, which also answers at https://elf-respitecare.vercel.app/.
- Code: https://github.com/rolln-ai/elf/tree/t3/day-12-respitecare-fixes/sites/respitecare, the build plus the fixes from the design and security reviews (`docs/design-review.md`, `docs/security-review.md`). The preview note on every page links the day's main branch, `t3/day-12-respitecare`, where this build lands once it is merged.
- CMS: Decap CMS 3.18.0 at `/admin/`. It edits files in the repository, so there's no database and no monthly fee.
- Auth: editors sign in with GitHub through two small functions, `/api/auth` and `/api/callback`. Sign-in is off on the demo hosts. You turn it on with your own GitHub App on your own domain.

The site is Astro 7.4.13, built to static pages and hosted on Vercel. `package.json` and `pnpm-lock.yaml` pin every dependency to an exact version. The site has no analytics, no cookies, and no tracking of any kind.

## Run it locally

```
fnm use                # Node 24, from .node-version
corepack enable        # pnpm 10.28.2, from package.json
pnpm install
pnpm dev               # http://localhost:4321
pnpm build             # the checks, then the site
```

`pnpm build` runs these checks in order and stops at the first failure:

| Check | What it guards |
| --- | --- |
| `scripts/contrast.mjs` | 29 text and UI color pairs the CSS uses, in the normal palette and with "more contrast" on: 4.5:1 for text and 3:1 for lines, rings, and button edges. `--tokens` prints the table. |
| `scripts/check-uploads.mjs` | Files editors upload. |
| `scripts/check-guards.mjs` | 557 cases. The eighteen pinned links stay pinned and can't be swapped for each other, for a changed identifier, or for an added query string; editor links go only to allowed hosts; the Venmo handle comes from the pinned Venmo link; CMS sign-in stays off on every preview host, and the classic `public_repo` mode accepts only that exact grant. |
| `scripts/check-vendor.mjs` | The 98 copied Decap files match the 3.18.0 release. |
| `scripts/check-map.mjs` | `docs/url-map.csv` and the site agree. Every kept row has a page and every page is a kept row. Every 301 goes to a kept page in one hop and never to the home page. `vercel.json` holds exactly the map's redirects. |
| `astro build` | The pages. |
| `scripts/check-cms.mjs` | Every content file matches the editor's fields. |
| `scripts/copy-check.mjs` | No em dashes or spaced en dashes, no shouting in capitals, and serial commas in anything written for this site. Sentences that match the crawl stay as you wrote them. `docs/copy-check-ok.txt` lists eight sentences the comma test misreads. |
| `scripts/check-links.mjs` | Every internal link resolves, outside links use https, phone links are well formed (an extension is allowed), and email links go only to respitecareinc.org. |

The browser checks run against a local copy of the built site (`pnpm serve`, port 41130) and use the Playwright install at the repository root:

| Command | What it checks |
| --- | --- |
| `node scripts/check-edges.mjs http://localhost:41130 paths.txt` | At 1440, 1280, 1024, 768, 390, and 320, every item sits on the 12-column grid, and the logo, headings, text, and photos share one left edge. |
| `node scripts/check-overflow.mjs http://localhost:41130 paths.txt --widths 1440,1280,1024,768,390,320` | Nothing is cut off sideways. Add `--spacing` to apply WCAG text spacing. |
| `node scripts/check-focus.mjs http://localhost:41130 paths.txt` | Every keyboard stop at 390 and 1440 shows a 3px ring, is on screen, and is at least 48 by 48px. |
| `node scripts/check-motion.mjs http://localhost:41130 paths.txt` | Each drawn edge follows the scroll from 0% to 100%. With reduced motion, nothing animates and every edge is painted whole. |
| `node scripts/check-dates.mjs` | At set Denver times: events moving from Coming up to Past on Donate, the home page's Coming up slot, the Colorado Gives Day words before and after the day, `?date=` working only on preview hosts, and the menu closing on Escape and on tabbing out. |
| `node scripts/axe.mjs http://localhost:41130 path/to/axe.min.js out.json /path ...` | axe-core at 390 and 1440. |
| `node scripts/check-faces.mjs http://localhost:41130 paths.txt` | Every photo on every page at twelve screen sizes, from 1920 by 1080 down to 320 by 568: no painted edge covers a face, the top and bottom of the frame cut no face, and each photo shows at least one whole face. `--ranges` prints the focal points that would pass. |
| `node scripts/check-words.mjs http://localhost:41130 paths.txt` | No heading or button breaks a word across two lines or runs past its box, at fourteen widths from 1920 to 320. |
| `node scripts/words.mjs` | Visible words on the home page, as a browser shows it. |

`node scripts/paths.mjs > paths.txt` lists every page.

The faces those checks use are in `src/lib/faces.json`, written by `node scripts/faces.mjs`. It runs the macOS Vision face detector on every photo, pads each box to cover hair and chin, and adds the few faces Vision misses (listed in the script). Run it on a Mac after adding or retouching a photo.

## Edit content

Go to `/admin/` and sign in with GitHub. Each save opens a draft. Press Publish to put it on the site. Once your repository is connected to your Vercel project, each publish rebuilds the site.

| In the editor | What it changes |
| --- | --- |
| Events | Title, date (and an end date for a run of days), place, a sentence or two, and a link to the page about it. Donate and the home page list events. An event moves from Coming up to Past on its own once its last day ends in Denver, with no rebuild. When nothing is coming up, the home page hides its Coming up slot and Donate says so. |
| Notices | A short dated announcement for the Donate band on the home page: label, text, an optional link, and optional start and end dates. The newest notice in its dates shows, and one past its end date disappears by itself. Today it holds the 2026 "moved into our new building" notice. |
| Home page | Every heading and paragraph on the home page, the parent quote, and its attribution. |
| Age groups | Pebbles, Rocks, and Boulders on Age groups: each group's name, ages, words, and photo. |
| Activities | Each section on Activities (Day Camp, Wilderness Camp, Field Trips, In-house visitors): title, words, photo, and an optional link. |
| Contact, hours, and links | Address, phone and extensions, every email address, hours, tax ID, social links, and the outside links (Donate, Colorado Gives, Seeds of Gratitude, Venmo, tours, jobs, the volunteer portal and sign-ups, ChildPilot, MyProCare, and the Google Forms). |

Page text that isn't in that table lives in the `.astro` files under `src/pages/`. Each file is plain HTML with a short header. Change the words, commit, and the site rebuilds.

Links an editor can set are checked at build time (`src/lib/links.ts`, with the allowed hosts in `src/lib/link-hosts.json`). A link anywhere else stops the build with a sentence saying why. An email address must end in `@respitecareinc.org`.

Eighteen links are pinned to one exact address each, because they take money, an application, a sign-up, a sign-in, or a family's information: Donate (`https://respitecareinc.org/donatenow`), Colorado Gives, Seeds of Gratitude on Qgiv, Venmo, the Gusto job posting, the Bloomerang volunteer portal, ChildPilot, MyProCare, the Calendly tour sign-up, the Day Camp, Field Trip, and Garden volunteer sign-ups, and the six Google Forms (Prospective Families, volunteer interest, testimonial, family testimonial, feedback, and Hugman Award nominations). The editor refuses any other value, and so does the build. To change one, change `pinned` in `src/lib/link-hosts.json` and the link in `src/content/settings/site.json` in the same commit, and have a second person review it. The Venmo handle the site prints (@RespiteCareInc) is read from the pinned Venmo address, so the handle and the link always name the same account.

An event's or a notice's link may go to a page here, to respitecareinc.org, to a listed partner, or to one of the pinned addresses, never to any other sign-up, form, payment, or signing page.

Photos are in `docs/photos/`, and `docs/photos.md` says where each came from. `src/lib/photos.ts` holds each photo's description for screen readers and its focal point. A photo without a description can't be used, and no description names anyone. Four photos have a retouched copy in `src/assets/retouched/` that the site uses in place of the original: three with a name badge blurred, and one cropped to the person signing the beam (`docs/photos.md`, "Retouched on the site").

Each photo on a page has a focal point (`pos`, and `posPhone` under 768px) chosen so `check-faces.mjs` passes at every size. If you change a photo or its focal point, run that check.

## Deploy

The demo is the Vercel project `elf-respitecare` (team rolln). It has no Git connection and is deployed by hand from `sites/respitecare/` with one command:

```
node scripts/release.mjs
```

The script deploys only from a clean tree whose commit is already pushed, so the deployment record always names the source it was built from. It stops if any file is changed or untracked, if the commit isn't on the remote branch, or if the Node versions disagree (package.json, the running Node, and the Vercel project are all Node 24). Then it runs these steps and reads the deployment record back:

```
vercel pull --yes --environment production --scope rolln   # it then deletes the .env files this wrote, and only those
vercel build --prod --scope rolln
node scripts/finalize-output.mjs
vercel deploy --prebuilt --prod --scope rolln
```

`finalize-output.mjs` does four things:

- puts the header rules ahead of the redirects, so a 301 also carries `X-Robots-Tag` and the security headers,
- adds the eight 410 routes,
- puts the map's redirects ahead of the trailing-slash redirect, so `/lunch/` still reaches `/luncheon` in one hop,
- removes photo files no page uses.

On your own Vercel account, release the same way, from your own computer or a CI job, with the same four commands in the same order: `vercel build` first, then `finalize-output.mjs`, then `vercel deploy --prebuilt`. `finalize-output.mjs` must run on the output of `vercel build`, because only `vercel build` adds the redirects and headers from `vercel.json`. Run after `pnpm build` alone, it stops with "found 0 redirect routes for 22 redirect rows", and nothing is deployed. To use the release script, run `vercel link` in this folder once, then `VERCEL_SCOPE=your-team node scripts/release.mjs`. Don't connect the Vercel project to Git: a Git build runs only `pnpm build`, so its redirects would go out without the robots and security headers and the eight 410s would be missing.

After each deploy:

```
curl -sI https://respitecare.elf.rolln.ai/ | grep -i x-robots-tag
curl -sI https://respitecare.elf.rolln.ai/ball-registration   # 301 to /respiteball, with X-Robots-Tag and the security headers
curl -sI https://respitecare.elf.rolln.ai/winacar             # 410, with the same headers
node scripts/check-redirects.mjs https://respitecare.elf.rolln.ai
```

The second command writes `docs/redirect-check.md`. Commit it.

Environment variables, all optional (`.env.example`):

| Variable | What it does |
| --- | --- |
| `SITE_URL` | The public address, used for canonical links, the sitemap, and share images. The default is the demo address. At cutover, set it to `https://respitecareinc.org`. That also switches the donation, newsletter, and contact pages to their own-domain wording. |
| `INDEXABLE` | Set to `1` only on your own domain. It removes the noindex tag and the "About this preview" note. |
| `CMS_REPO`, `CMS_BRANCH`, `CMS_PATH_PREFIX` | The GitHub repository, branch, and folder the editor writes to. |
| `CMS_SIGN_IN` | Set to `1` to turn on editor sign-in. |
| `CMS_OAUTH_SCOPE` | Leave it empty for a GitHub App, the recommended setup. Set it to `public_repo` only for a classic OAuth app on a public repository. Any other value keeps sign-in off. |
| `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | Your GitHub App's values. Set them in Vercel, never in the repository. |

## Own the CMS and auth

Nothing here belongs to rolln or to Elf Days once you take it. The editor keeps its GitHub token in the browser, so that token should reach this site's repository and nothing else.

1. **A GitHub organization of your own.** Create one for Respite Care, or use one you already have, and copy this folder into a repository there. Make the repository private if drafts should stay private: every unpublished edit is a pull request, and anyone can read pull requests on a public repository.
2. **A GitHub App owned by that organization.** Under the organization's Developer settings, create a GitHub App. Give it repository permissions for Contents (read and write) and Pull requests (read and write), and nothing else. Set its callback URL to `https://respitecareinc.org/api/callback`, with no slash at the end, so GitHub returns straight to the handler and its no-store and no-referrer headers apply on the first response, and choose "Only on this account" for where it can be installed.
3. **Install it on one repository.** Choose "Only select repositories", then the site's repository. Sign-in checks this every time and refuses if the App can reach any other repository.
4. **Settings in Vercel.** Set `CMS_REPO` to `your-org/your-repo`, set `CMS_SIGN_IN=1`, and add the App's client id and a client secret. Leave `CMS_OAUTH_SCOPE` empty.
5. **Who can edit** follows write access to the repository. Add or remove a person in GitHub and their editor access changes with it. Ask every editor to turn on two-factor sign-in.
6. **Protect the publish branch.** Require a pull request and one approval on `main`, so one person writes and another publishes.
7. **Keep previews private.** Turn on Vercel Deployment Protection for preview deployments.
8. **Test the first sign-in.** Sign-in has been tested only against stand-ins, because the demo has no App and no repository. On your own domain, sign in at `/admin/`, save a draft, and check that it appears as a pull request. Then try an account with no write access and check that it can't save.
9. **To rotate the secret,** make a new client secret in the App settings, replace it in Vercel, and redeploy.

If you can't use a GitHub App, a classic OAuth app works for a public repository with `CMS_OAUTH_SCOPE=public_repo`. That token is wider: it can write to every public repository the editor can. Give each editor a GitHub account used only for this site. The sign-in accepts the token only when GitHub reports exactly the `public_repo` grant. The wider `repo` scope is never requested or accepted, so a private repository needs the GitHub App.

How the sign-in protects you:

- It runs only when every setting above is in place.
- It uses a one-time state value and a PKCE challenge (S256), and checks both.
- It refuses a token with more access than it asked for.
- It hands the token only to the editor page on your own domain.
- It refuses to run on `*.elf.rolln.ai` and `*.vercel.app`; there `/api/auth` answers "CMS sign-in is switched off on this deployment."
- The demo's editor config names a repository that doesn't exist (`CMS_REPO_NOT_SET/respitecare-site`), so the demo editor can be opened and looked at but can't write anywhere. Its page and settings hold nothing secret.

## Maintain the site

- **Events.** Add each event as it's announced. Past events move to Past by themselves. Ended events stay listed under Past until you delete them.
- **Colorado Gives Day.** Each autumn, change `DAY` at the top of `src/pages/colorado-gives-day.astro` to the new date and add the event in the editor. Until that date ends, the page invites people to give on the day. After it, the page thanks donors and points to the Colorado Gives page. Both switches happen in the visitor's browser, in Denver time, with no rebuild.
- **Notices.** Give a notice an end date so it retires itself.
- **Share images.** `node scripts/og.mjs` redraws the seven 1200 by 630 images in `public/` from `src/lib/share.json`. It places each crop from the faces in `src/lib/faces.json`: every face in the photo must be whole in the frame and at least 30px above the painted edge, or the script stops and says which photo to change.
- **Favicons and logos.** `node scripts/icons.mjs` redraws the favicons from the heart in your logo and writes the header and footer logos from `docs/photos/brand/`.
- **Painted edges.** `node scripts/edges.mjs` regenerates the brush edges in `src/lib/edges.json`. Each band picks its edge from the page address, so a regenerated set changes every edge at once.
- **Dependencies.** Run `pnpm outdated` and `pnpm audit` every few months. Versions are exact, so nothing changes until you choose.
- **The editor.** Decap is copied into `public/admin/decap/`, so `pnpm audit` doesn't cover it. Watch Decap's releases for security fixes. After an upgrade, compare the files with `npm pack decap-cms@<version>` and run `node scripts/check-vendor.mjs --write`.

## Removing noindex at cutover

Do these before respitecareinc.org points at this site.

1. **Put the donation form on `/donatenow`.** Every Donate button goes to `https://respitecareinc.org/donatenow`, your live Bloomerang form. Once respitecareinc.org is this site, that address is this site's Donate now page, which has no form. Add the Bloomerang widget there (the `onOwnDomain` branch of `src/pages/donatenow.astro`) and add Bloomerang's hosts to the CSP in `vercel.json`. Until then, the page asks people to give by phone at extension 2.
2. **Do the same for the newsletter and the contact form.** The newsletter sign-up page and the message form on Contact us link to the WordPress pages on respitecareinc.org. On your own domain they become "call us" until you add a sign-up form and a message form you control.
3. **Copy the files.** The brochure, the 2024 to 2025 Impact Report, and the Gift Acceptance Policy weren't in the crawl. They redirect to Specialized care, Our financials, and Donate for now. Put each in `public/wp-content/uploads/` at its old path and change its row in `docs/url-map.csv` back to `kept`. The annual reports, closure dates, permission forms, newsletter, and other documents linked from Our financials, Family portal, and Scheduling still point at `https://respitecareinc.org/wp-content/uploads/…` (the `doc()` helper in `src/lib/site.ts`). Copy them into `public/` at the same paths or they break when WordPress goes away.
4. **Set `SITE_URL=https://respitecareinc.org` and `INDEXABLE=1`** in Vercel. The `X-Robots-Tag` header already turns itself off on `respitecareinc.org` and `www.respitecareinc.org` (`vercel.json`). `INDEXABLE=1` removes the meta tag and the preview note.
5. **Point both hostnames at Vercel,** and redirect `www` to the bare domain in the project's domain settings.
6. **Run the redirect check against the real domain:** `node scripts/check-redirects.mjs https://respitecareinc.org`.
7. **Submit the sitemap,** `/sitemap-index.xml`, in Google Search Console.

## Forms and embeds

Nothing on the demo posts anywhere, and no form was test-submitted to the live site. The demo's CSP allows a form to post only to the site itself. Every form here is a link to your own form on its own service, with a line under the button naming the host ("This is Respite Care's own form, on docs.google.com.").

| What (brief section 10) | On the old site | On this demo | On your own domain |
| --- | --- | --- | --- |
| Bloomerang donation form, `/donatenow` | Embedded widget | Donate now explains that the preview takes no gifts, and its button opens the live form. Every Donate button, header included, goes to `https://respitecareinc.org/donatenow` (pinned). Venmo, phone, mail, and Colorado Gives are listed too. | Embed the widget (cutover item 1). |
| Colorado Gives | Link | "Donate through the Colorado Gives portal" on Colorado Gives Day and Donate (pinned). | Same. |
| Seeds of Gratitude on Qgiv | Link | Button on Seeds of Gratitude (pinned). | Same. |
| Venmo | The handle, @RespiteCareInc | A link to `https://venmo.com/u/RespiteCareInc`, built from the handle; the crawl has no Venmo URL (pinned). | Check the address once. |
| WPForms contact form, `/contact-us` | Form | A note and a button to the live form on respitecareinc.org, plus the who-to-email list and the phone number. | "Call or email" until you add a form you control (cutover item 2). |
| Newsletter sign-up, `/newsletter-sign-up-form` | Form | A note and a button to the live sign-up page. "Read the newsletter" links the June 2025 issue on respitecareinc.org. | Same as the contact form. |
| Prospective Families (Google Form) | Link | Buttons on New families and Contact us (pinned). | Same. |
| Volunteer interest (Google Form) | Link | Button on Volunteer (pinned). | Same. |
| Testimonial, Family Testimonial, and Feedback (Google Forms) | Links | Buttons on Contact us and Family portal. | Same. |
| Hugman Award nominations (Google Form) | Link | "Nominate a staff member" on Hugman Awards. | Same. |
| Bloomerang Volunteer portal and the Day Camp, Field Trip, and Garden sign-ups | Links | Buttons on Volunteer and Activities. The portal is pinned. | Same. |
| HelloSign (temporary volunteer form, field trip permission) | Links | Links on Volunteer and Family portal. | Same. |
| Calendly tours | Link | Every "Take a tour" button. | Same. |
| Tour guest form, `/tourguestform` | Form | The page's thank-you words, then email Abbi Lockner or call. | Same, or add a form you control. |
| Gusto job posting | Link | "Join our team" on Apply (pinned). | Same. |
| ChildPilot and MyProCare | Links | Family portal and Scheduling (both pinned). The crawl's MyProCare link was http; it's https here. | Same. |
| Adobe Sign (Legacy Circle intent, board policies) | Links | Buttons on Legacy Circle and Board of directors. | Same. |
| Amazon wish list, the program wish list (Google Doc), King Soopers Community Rewards | Links | Donate. | Same. |
| The menu rotation (Google Sheet) and the Drive folders (board packet, family photos) | Links | Family portal and Board of directors. | Same. |
| Respite Ball photos (enjoyphotos.com) | Link | Respite Ball. | Same. |
| YouTube: mission (`J_FiVOBTJ4g`), new home (`DWKEQ7gN5_8`), campaign (`LFs0tu5OsE4`), Luncheon (`hIVbEsmWpFk`) | Embedded players | Links on Our mission, Our home, the campaign page, and Luncheon. Nothing is embedded, so pages load no YouTube scripts or cookies. | Same, or embed with youtube-nocookie.com and add it to the CSP. |
| Brochure, Impact Report, Gift Acceptance Policy PDFs | Files | Redirects to their pages (cutover item 3). The Impact Report's numbers, staff, board, and grantors are typed into Donate, Our financials, Our team, and Respite Giving Society. | Copy the files. |
| Maps | Address text | The address opens a Google Maps search. No embedded map. | Same. |

## Old links and redirects

The map is `docs/url-map.csv`, 69 rows: 39 `kept` at the same address, 22 `301`s to one specific page, and 8 `410`s (the 2021 raffle rules, the win-a-car form, the empty 2020 coronavirus page, `/tester`, the published `/page-not-found`, two author archives, and the one category). Each row's note says why. Nothing redirects to the home page. The live check, `docs/redirect-check.md`, passes all 69, plus 65 trailing-slash variants, each in one hop.

- The redirects live in `vercel.json` under `redirects`, written from the map by `pnpm redirects`. `scripts/finalize-output.mjs` adds the 410s.
- To add a redirect, add a row to the map, run `pnpm redirects`, deploy, and run the check.

Rows I changed: the three PDF rows were `kept` and are now `301`, because the PDFs aren't in the crawl (cutover item 3).

## Domain and search

The demo is noindexed in two ways:

- every page has a `noindex, nofollow` meta tag,
- every response from `*.vercel.app`, `respitecare.elf.rolln.ai`, and any host other than respitecareinc.org carries an `X-Robots-Tag: noindex, nofollow` header.

Every page also carries the "About this preview" note.

Three kinds of response come from Vercel itself, before the site's own rules run, and carry less than the full header. None of them serves any page content: the plain `http://` address answers with a 308 redirect to `https://` and no robots header, the sign-in wall on Vercel's team-only addresses (`elf-respitecare-rolln.vercel.app` and each deployment's own address) answers 302 with `noindex` alone, and a request Vercel blocks outright (the editor's source map, `/admin/decap/decap-cms.js.map`) answers 403 with `noindex` alone. Every page, file, redirect, 404, and 410 the site itself serves carries `noindex, nofollow`. After each release, check both words on a page, a 301, and a 410 (the commands under Deploy).

**The board page.** `/boardofdirectors` is for board members. It stays at its old address, as the map asks, but it is left out of the sitemap and carries its own `noindex, nofollow` (a meta tag on the page and a header in `vercel.json` for that path) on every host, after cutover too. Its links go to the board policies on Adobe Acrobat Sign and the board packet in a Google Drive folder. Those documents are yours to protect: anyone with the links can open them, so limit who can see the Drive folder and the signing form in Google and Adobe, not on this site.

Search and sharing:

- **Titles and canonicals.** Each page has its own title (60 characters at most), description (155 characters at most, the main fact first), and canonical link.
- **Sitemap.** `/sitemap-index.xml`, listed in `/robots.txt`. It leaves out the editor, the sign-in functions, the 410 page, and the board page.
- **Structured data.** Every page carries NGO data: name, address, phone, tax ID, and logo.
- **Share images.** Seven 1200 by 630 images, each with one of your photos of real people above a crimson band, every face whole and at least 30px clear of the paint:
  - home and default: "Respite Care gives the gift of time to families."
  - family pages: "For families, start here"
  - care pages: specialized care
  - Activities: "Opening doors for enrichment"
  - Volunteer
  - giving pages: "Give the gift of respite"
  - new-home pages: "Our new home"
- **Favicons.** Drawn from the heart in your logo.

## Brand rationale

- **Type.** Montserrat, the face your own site uses, in the play it already makes: a light 300 lead-in over an 800 capital payload ("Respite Care gives / THE GIFT OF TIME"). Every page title and section heading uses that pair. Body text is Noto Serif, the body face on your current site, so families meet a familiar voice. It's at least 18px on phones and 20px on desktop. Both fonts are self-hosted with their OFL licenses in `public/fonts/`.
- **Color.** Your brand colors, each with one role (`src/styles/tokens.css`):
  - Crimson `#AA384C` is the paint that leads: the hero, page title bands, the Donate band, and primary buttons on white.
  - Teal-navy `#1D495B` is all text on light grounds, the dark bands, and the footer.
  - Mint `#D1E6D5` is relief bands only.
  - White is ground and text on color.
  - The slate blue `#7B92AC` isn't used, because white on it is only 3.2:1.
  - With "more contrast" on, crimson and navy deepen. Forced-colors mode hides the painted edges and gives buttons a border. Meaning never rests on color alone: links are underlined and buttons are labeled.
- **Layout.** One container and one 12-column grid on every page. Photos run full bleed, never cut into shapes, and nothing is laid over a photo. Each band joins the next with a hand-painted brush edge in the band's own color, reaching into the photo above it only across floor, grass, or sky, never a face. Inner pages use one row shape. From 1320px wide, the light-and-bold heading takes the first five columns and stays in view (sticky) while its words scroll past in the other seven; below that, the heading sits above its words. Long lists (the FAQ, the Donate questions, the history, the memorial letter, and the block schedule) always put the heading above, at one reading measure, so no heading sits alone beside a tall list. Headings never break a word: each bold heading shrinks to fit its longest word in its column.
- **Photos.** Every photo frame has a fixed shape (a wide 25:11 band, a 12:5 title photo, 3:2 or 4:3 on phones) with a minimum height, and each photo has its own focal point, so faces never sit in a strip the paint can reach. `check-faces.mjs` proves it at twelve screen sizes.
- **Motion.** One: an edge marked to draw paints itself across the page in a single brush pass as it scrolls into view. It runs on the home page and nine inner pages. It's CSS only, on a registered `--pass` property and a `view()` timeline. It runs only where the browser supports scroll timelines and the visitor hasn't asked for less motion. Otherwise every edge is simply painted.
- **Style board.** No idea is borrowed from the shared board. The brush edge is Respite Care's own: the current site already joins its sections with white brush strokes, and this build gives them the brand's colors. I considered "two colours, two jobs" and didn't use it. Crimson leads both the family path and giving on your site, and splitting them would have put a fifth color on the page.

## Fixed (brief section 8)

- **The hero.** The home page opens on a photo with the words below it, never on it. Donate and the phone number are on the first screen of every page, phone included: the phone header puts the number and Donate on a second row, and that row stays at the top of the screen as you scroll (the logo row scrolls away). Both are 48px tall, and the header keeps clear of a phone's notch.
- **Our Team** is a real page, with staff and board from the 2024 to 2025 Impact Report.
- **Events.** Past events show as past. Events move to Past by themselves, the menu names the Holiday Ball, Luncheon, and Colorado Gives Day pages without dates, and Colorado Gives Day switches its words after December 8.
- **Numbers.** Where your pages disagree, the site uses one figure with its source and year. Children served is 163, from the 2024 to 2025 Impact Report, on Donate and Our financials, with 58,032 hours of child care, 5,692 volunteer hours, and 201 overnight stays. The conflicts are under Suggested edits.
- **Dated pages** follow the map: the raffle, win-a-car, coronavirus, tester, and page-not-found pages answer 410, and the duplicate Ball and Luncheon pages redirect to one page each.
- **No cookie banner,** because nothing sets a cookie.
- **New families.** One page in steps: who we serve, the form, talking with us, a tour, and questions.

## Suggested edits

Places where your pages disagree, read oddly, or look out of date. Your words stay as written except where noted. Each one is your call.

**Numbers that disagree**
- **Children served.** Donate says 140, Our financials says 179, and the Impact Report says 163. The site uses 163, from the Impact Report.
- **Building size.** The FAQ says 10,000 square feet and the campaign page says 20,000. The site states neither; the FAQ's square-footage clause is left out.
- **Campaign total.** The campaign page says "we have already raised $11.5 million" under "$12 Million Raised!". The site keeps the $12 million headline and drops the older line.
- **Our financials** has empty number counters and refers to the "2023/2024 fiscal year". The site uses the Impact Report's 2024 to 2025 figures.

**Dates**
- **Colorado Gives Day.** The page says both "December 8, 2026" and "December 9th", and mentions the 2025 tax year. The site uses December 8 and leaves out the tax year.
- **Seeds of Gratitude** has a September 30 deadline line that has passed. It's left out.
- **Luncheon** says "Full Program COMING SOON" after the event. It's left out.
- **Campaign page.** Construction dates and the renderings describe a building that has opened. They're left out, and the page now reads as a thank-you.

**Contacts and links**
- **Who to contact.** One address is written "m addy@respitecareinc.org". The site uses maddy@respitecareinc.org.
- **Family resources.** "211 Colorado" links to the state's CCCAP page, so 211 Colorado is left out here, and that link sits under tuition assistance as "CCCAP for families, from the state". In the health list, "Foothills Gateway" links to the state's pediatric behavioral therapies provider list, which is listed again right beside it, so here Foothills Gateway links to its own children's page. "Learn More About Respite Coalition Voucher Program" and "Click for CCCAP Income Limits" have no address on your page, so they have no link here. Tender Care Pediatric Services has no link either.
- **Anastasia's memorial.** Its donate link pointed at Cathy Markley's memorial form. Here both memorial pages' donate links go to the Donate button's form.
- **http links.** The MyProCare and tax.colorado.gov links were http. They're https here.
- **Form 990.** Our financials mentions the Form 990 but links none. It says to contact you for a copy.
- **ChildPilot and MyProCare** are both named for scheduling and billing. Which one families should use now is unclear, so both are linked.

**Wording**
- **History.** The 2013 entry on Our mission is cut off mid-sentence. It ends at "the lower level of the building was finished".
- **Waiver name.** The FAQ says "Child Extensive Support CES Waiver". The state's name is "Children's Extensive Support (CES) Waiver". It's kept as you wrote it.
- **Dashes.** Some parent quotes and the memorial letter use spaced dashes. In Anastasia's memorial letter they became commas, and her dates read "2001 to 2024". The parent quotes used on this site are exact, and the ones with a spaced dash weren't used.
- **Our Team** was a 403 page. It now lists people, from the Impact Report, without headshots, because the crawl has none.

## Labels I wrote

Plain labels I added, none of them facts. Change any of them.

- **Heading pairs.** The light-and-bold heading pairs on inner pages that aren't your own phrases, such as "Thanks to generous donors, / OUR IMPACT", "Gifts of things: / IN-KIND DONATIONS", "Giving together: / EVENTS", "Questions about / GIVING", "Our / STAFF", "Every age, / EVERY DAY", "Built for / TODAY AND TOMORROW", "A community / EFFORT", "More than / JUST A BUILDING", and "To our community, / THANK YOU". After the design review, every heading I wrote is a statement, not a question: "Questions / AND ANSWERS" on New families (was "Still have / Questions?"), "Start as a / NEW FAMILY" on the FAQ (was "Ready to / START?"), "More ways / TO HELP" on the Lopez Luncheon page (was "Want to / DO MORE?"), "What we call a / THIRD-PARTY EVENT" on Host a fundraiser, and "See if Respite Care is / A GOOD FIT" on Contact us. Question headings that are your own words stay as you wrote them: "Have a Story to Tell?", "What is the Legacy Circle?", "Who can I invite?", and "Weren't able to join us?".
- **New families steps.** "First, / Who we serve", "Then, / Fill out the form", "Next, / Talk with us", "Come and / See our home", and "Questions / and answers". Under the title, "Already enrolled?" with links to Family portal and Scheduling.
- **Donate questions.** Each answer's heading is a short statement: "Tax deductions", "Gifts of items or services", "How your gift is used", "Planned giving", "Gifts of stock or securities", "Your information stays private", "Visiting Respite Care", and "The Respite Giving Society". The answers are your words.
- **Footer and events.** The footer's "Open 24 hours, 7 days a week" and "Office: weekdays, 9:00AM to 5:00PM", shortened from your hours. Also the events lines "Coming up", "Past events", and "Nothing is on the calendar right now. Join the newsletter to hear about the next event."
- **Colorado Gives Day after-text.** "Colorado Gives Day 2026 was December 8. Thank you to everyone who gave! You can still give through our Colorado Gives page any day of the year."
- **Preview notes** on Donate now, Newsletter sign-up, and Contact us, and the line under every form button naming its host.
- **Footer.** "Scheduling" added to the For families list, so enrolled families reach it from every page.
- **Photo descriptions.** The screen-reader descriptions of the photos new to the site after the design review, such as "A girl and a volunteer hug and laugh together at Day Camp." None names anyone.
- **Links and cards.** Link labels such as "Watch the video on YouTube", "How our care works", "Other ways to give", and "See activities", and the share-image lines.

## Judgment calls

- **Home page length.** 425 visible words with the header, footer, and preview note (290 in the page itself), under the 450 limit. To get there, the second Enrichment paragraph (the Wilderness Camp week) left the home page. It's on Activities.
- **Header.** Four links (Our care, Activities, Volunteer, Our home), the Menu for every other page, For families, the phone number, and Donate. Below 1280px the four links fold into the Menu. Below 768px the phone number and Donate get their own row, which stays at the top of the screen while the logo row scrolls away, so a parent can call or give from anywhere on a long page. Below 360px the logo shrinks and the word "Menu" is hidden (screen readers still hear it), so the header keeps two rows.
- **Enrolled families.** "For families" still opens New families, the page for families who are new. Its title band now has an "Already enrolled?" line with Family portal and Scheduling, one tap from the header.
- **Donate goes to `/donatenow` on respitecareinc.org,** the page with the live Bloomerang form, not straight to Bloomerang. That's the address your own buttons use, and the crawl has no Bloomerang form URL.
- **PDFs redirect.** The three PDFs in the map aren't in the crawl, so they redirect to their pages instead of serving a file I don't have.
- **Faces first.** Paint never covers a face and no crop cuts one, at any screen size (`check-faces.mjs`, twelve sizes from 1920 by 1080 to 320 by 568). Where a photo couldn't pass at every size, it moved: close-ups became photos in the reading column, shown whole, and wider photos took the title and band spots. The five donor pages (Respite Ball, Luncheon, Giving Society, Tax credit, and Legacy Circle) each gained one photo in the column.
- **Faces over the laptop fold.** The design review asked for the title band's button near 700px on a 1366 by 768 laptop, and also for title photos tall enough that no face is cut or painted over. Those two pull against each other, and the faces won. The title photo keeps a 12:5 frame at least 420px tall, so on inner pages the button sits below the first screen of a laptop (about 930 to 1180px down at 1280 by 720 and 1366 by 768). The band's top padding is tighter and the lede runs nine columns wide, so the band is as short as it can be. The header's For families, phone number, and Donate stay on screen at all times, and on the home page the button is on the first screen (689px at 1280 by 720).
- **Repeated photos.** Most pages now have their own title photo. A few photos still appear on two pages because each fits only a few spots: the building aerial (Our home and Tour), the grand opening lobby tour (Seeds of Gratitude and New families), the garden shed volunteers (Host a fundraiser and Volunteer), and the Wilderness Camp wheelchair photo (the home page and Donate).
- **Events.** The three 2026 events (Luncheon, Holiday Ball, Colorado Gives Day) are in the editor, and all three are past as of December 13, 2026, so Donate shows them under Past and the home page's Coming up slot is hidden.
- **Our Team** names people and roles only. The Impact Report has no photos or bios.
- **Campaign page** is kept, as the map asks, as a thank-you. Its donate links to the closed campaign forms are gone.
- **Forms on your own domain** become "call or email" until you connect a form service, rather than a form that posts to a service nobody has set up.
- **YouTube** is linked, not embedded, to keep third-party scripts off the site.
- **Tap targets** are at least 48 by 48px everywhere, including links that stand alone in a list or a contact line. Links inside a sentence are exempt, as WCAG allows.
- **Long email addresses** wrap at any character on narrow screens so they never run off the page. Headings and buttons never do: their words stay whole.
- **Small text.** Content text is at least 18px: staff roles, figure labels, source lines, notes, and the footer's address, hours, and preview note. Montserrat Light (300) is used only at display sizes, about 28px and up. Below that, the lead-in of a heading is 400.
- **The framework setting** on the Vercel project was "Other". I set it to Astro, matching the earlier Elf Days projects, so `vercel build` reads the adapter's output.
