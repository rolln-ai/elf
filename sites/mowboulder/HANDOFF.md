# Handoff: Meals on Wheels of Boulder

This rebuild was made as a gift for Meals on Wheels of Boulder. It uses only the words, numbers, menus, and photos already on mowboulder.org. The public demo is a preview: it carries a noindex tag and header, so it does not compete with the current site in search, and it takes no forms.

## What you received

- Demo: https://mowboulder.elf.rolln.ai/ (the Vercel project `elf-mowboulder`, which also answers at https://elf-mowboulder.vercel.app/).
- Code: https://github.com/rolln-ai/elf/tree/t3/day-13-mowboulder-build/sites/mowboulder. The preview note on every page points at the day's main branch, `t3/day-13-mowboulder`, where this build lands once it is merged.
- CMS: Decap CMS 3.18.0 at `/admin/`. It edits files in the repository, so there is no database and no monthly fee.
- Auth: GitHub sign-in for editors, through two small functions at `/api/auth/` and `/api/callback/`. Sign-in is switched off on the demo hosts. You turn it on with your own GitHub App on your own domain.

The site is Astro 7.4.13, built to static pages, hosted on Vercel. Every dependency is pinned to an exact version in `package.json` and `pnpm-lock.yaml`. There is no analytics script, no cookie, and no tracking of any kind.

## Run it locally

```
fnm use                # Node 24, from .node-version
corepack enable        # pnpm 10.28.2, from package.json
pnpm install
pnpm dev               # http://localhost:4321
pnpm build             # the checks, then the site
```

`pnpm build` runs these and stops on the first failure:

| Check | What it guards |
| --- | --- |
| `scripts/contrast.mjs` | Every text and UI color pair the CSS uses, in the normal palette and with "more contrast" on: 4.5:1 for text, 3:1 for lines, rings, and buttons. `node scripts/contrast.mjs --tokens` prints the table. |
| `scripts/check-uploads.mjs` | Files editors upload. |
| `scripts/check-guards.mjs` | The Donate and volunteer links stay pinned, editor links go only to allowed hosts, CMS sign-in stays off on every preview host. |
| `scripts/check-vendor.mjs` | The 98 copied Decap files match the 3.18.0 release. |
| `scripts/check-map.mjs` | `docs/url-map.csv` and the site agree: every kept row has a page, every page is a kept row, every 301 goes to a kept page in one hop and never to the home page, and `vercel.json` holds exactly the map's redirects. |
| `astro build` | The pages. |
| `scripts/check-cms.mjs` | Every content file matches the editor's fields. |
| `scripts/copy-check.mjs` | No em dashes or spaced en dashes, no shouting in capitals, and serial commas in anything written for this site. Your own sentences, matched against the crawl, are left as you wrote them. |
| `scripts/check-links.mjs` | Every internal link resolves, outside links go to known hosts, and no link points at a form on a preview host. |

Checks that need a browser run against a local copy (`node scripts/serve.mjs`, port 41130) and use the Playwright install at the repository root:

| Command | What it checks |
| --- | --- |
| `node scripts/check-edges.mjs http://localhost:41130 paths.txt` | Every grid item on every page starts and ends on the ten-column grid at 1440, 1280, 1024, 768, and 390, and the logo, headings, text, and photos share one left edge. |
| `node scripts/check-overflow.mjs http://localhost:41130 paths.txt --widths 320,390,768,1024,1440` | Nothing is cut off sideways, including at 320 (400% zoom) and with `--spacing` (WCAG text spacing). |
| `node scripts/check-focus.mjs http://localhost:41130 paths.txt` | Every keyboard stop shows a 3px ring, is on screen, and is at least 48px tall. |
| `node scripts/axe.mjs http://localhost:41130 path/to/axe.min.js out.json /path/ ...` | axe-core at 390 and 1440. |
| `node scripts/check-motion.mjs` | The clock sweep follows the scroll, and nothing moves with reduced motion. |
| `node scripts/check-dates.mjs` | The home menu week, today on Menus, and events moving to Past, at set dates in Denver time. |
| `node scripts/words.mjs` | Visible words on the home page. |

`node scripts/paths.mjs > paths.txt` lists every page.

## Edit content

Go to `/admin/` and sign in with GitHub. Each save opens a draft. Press Publish to put it on the site. Once your repository is connected to your Vercel project, each publish rebuilds the site.

| In the editor | What it changes |
| --- | --- |
| Home-delivered menu | One entry per month, with each weekday's entrée in English and, where you have it, in Spanish, an optional note (like "Christmas"), whether meals go out that day, the line about who to call, and links to the English and Spanish PDFs and Tasty Tidbits. December 2026 is filled in from your menu. The Menus page shows every month entered. The home page's "On the menu" shows this week's entrées (next week's on a weekend) and marks today, read in the visitor's browser in Denver time, so it changes on Monday with no rebuild. When the week has nothing entered, the home page shows a plain "See the menus" link instead of an empty or old week. |
| Events | Title, start, end, place, a sentence or two, a ticket or donation link, and the blog post about it. An event moves from Coming up to Past by itself when its end time passes in Denver, with no rebuild. With no end time it moves at the end of its start day. A campaign that is already running can leave the start empty. |
| Blog posts | Title, month, a one-line summary, and the post. A post's address is `/YYYY/MM/its-title/`, the same pattern WordPress used, and the build refuses a post whose name breaks it. |
| Home page | The headline, the line under it, the three rows of the morning timetable, the story and the officer's words, the "Regardless of age or income" text, and the titles and text of the menu, café and market, and giving bands. |
| Eat Well Café and The Niche Market | Name, address, days, opening and closing times (the café's plate clock draws itself from these), phone, email, and menu links. |
| Contact details, hours, and links | The address, every phone number, email addresses, phone hours, the delivery window, the tax ID, social links, and the outside links (Donate, recurring gifts, sponsorship, Volgistics, the live enrollment forms). |

Page text that is not in that table lives in the `.astro` files under `src/pages/`. Each file is plain HTML with a short header. Change the words, commit, and the site rebuilds.

Links an editor can set are checked at build time (`src/lib/links.ts`). A map link must go to Google Maps, a giving link to Qgiv, a volunteer link to Volgistics, and so on. A link to anywhere else stops the build with a sentence that says why.

Two links are pinned to one exact address each, because they take money and applications: the Donate button (`https://secure.qgiv.com/for/mealsonwheelsofboulder`) and the volunteer application (`https://www.volgistics.com/appform/1380644485`). The editor refuses any other value. To change one, change `pinned` in `src/lib/link-hosts.json` and the link in `src/content/settings/site.json` in the same commit, and have a second person review it.

Photos are in `docs/photos/`, and `docs/photos.md` says where each one came from. `src/lib/photos.ts` holds each photo's description for screen readers. A photo without a description cannot be used. Nobody is named in any description.

## Deploy

The demo is the Vercel project `elf-mowboulder` (team rolln). It has no Git connection. It is deployed by hand from `sites/mowboulder/`, with one command:

```
node scripts/release.mjs
```

The script deploys only from a clean tree whose commit is already pushed, so the deployment record always names the source it was built from. It refuses to start if any file is changed or untracked, if the commit is not on the remote branch, or if the Node version in `package.json`, the one running, and the Vercel project setting disagree (all three are Node 24). Then it runs these steps and reads the deployment record back:

```
vercel pull --yes --environment production --scope rolln   # then it deletes the .env file this writes
vercel build --prod --scope rolln
node scripts/finalize-output.mjs
vercel deploy --prebuilt --prod --scope rolln
```

`finalize-output.mjs` matters. It puts the header rules ahead of the redirects so a 301 also carries `X-Robots-Tag` and the security headers, adds the four 410 routes, puts the map's redirects ahead of the trailing-slash redirect so an old address typed without its slash still lands in one hop, and removes photo files no page uses.

On your own Vercel account you would import the repo, set the root directory to this folder, and add `node scripts/finalize-output.mjs` to the build command after `pnpm build`.

After each deploy:

```
curl -sI https://mowboulder.elf.rolln.ai/ | grep -i x-robots-tag
node scripts/check-redirects.mjs https://mowboulder.elf.rolln.ai
```

The second writes `docs/redirect-check.md`. Commit it.

Environment variables, all optional (`.env.example`):

| Variable | What it does |
| --- | --- |
| `SITE_URL` | The public address, for canonical links, the sitemap, and share images. Default is the demo address. Set to `https://mowboulder.org` at cutover; that also switches the enrollment pages to their own-domain wording. |
| `INDEXABLE` | Set to `1` only on your own domain. It removes the noindex tag and the preview note. |
| `CMS_REPO`, `CMS_BRANCH`, `CMS_PATH_PREFIX` | The GitHub repository, branch, and folder the editor writes to. |
| `CMS_SIGN_IN` | Set to `1` to turn editor sign-in on. |
| `CMS_OAUTH_SCOPE` | Leave empty for a GitHub App, the recommended setup. Set to `public_repo` only for a classic OAuth app on a public repository. Any other value keeps sign-in off. |
| `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | Your GitHub App's values. Set them in Vercel, never in the repo. |

## Own the CMS and auth

Nothing here belongs to rolln or to Elf Days once you take it.

The editor keeps its GitHub token in the browser, so the token should reach this site's repository and nothing else.

1. **A GitHub organization of your own.** Create one for Meals on Wheels of Boulder, or use the one you have, and copy this folder into a repository in it. Use a private repository if drafts should stay private: every unpublished edit is a pull request, and on a public repository anyone can read it.
2. **A GitHub App owned by that organization.** In the organization's settings, under Developer settings, create a GitHub App with repository permissions for Contents (read and write) and Pull requests (read and write), and nothing else. Set its callback URL to `https://mowboulder.org/api/callback/`. Under "Where can this GitHub App be installed?" choose "Only on this account".
3. **Install it on one repository.** Choose "Only select repositories", then the site's repository. Sign-in checks this every time: if the App can reach any other repository, the site refuses the sign-in.
4. **Settings in Vercel.** Set `CMS_REPO` to `your-org/your-repo`, `CMS_SIGN_IN=1`, and the App's client id and a client secret. Leave `CMS_OAUTH_SCOPE` empty.
5. **Who can edit** is decided by write access to the repository. Add or remove a person in GitHub and their editor access follows. Ask every editor to turn on two-factor sign-in in GitHub.
6. **Protect the publish branch.** Add a branch protection rule for `main` that requires a pull request and one approval from a second person. Then one editor writes and another publishes.
7. **Keep previews private.** In Vercel, turn on Deployment Protection for preview deployments.
8. **Test the first sign-in.** Sign-in has been tested with stand-ins for GitHub, never against GitHub itself, because the demo has no App and no repository. On your own domain, open `/admin/`, sign in as an editor, save a draft, and check that it appears as a pull request. Then sign in with an account that has no write access and check that it cannot save.
9. **To rotate the secret,** make a new client secret in the GitHub App settings, replace it in Vercel, and redeploy.

What the sign-in does to protect you: it runs only with every setting above in place, it sends GitHub a one-time state value and a PKCE challenge (S256) and checks both on the way back, it refuses a token that carries more access than was asked for, and it hands the token only to the editor page on your own domain. It refuses to run on `*.elf.rolln.ai` and `*.vercel.app`, and the demo's editor config points at a repository name that does not exist (`CMS_REPO_NOT_SET/mowboulder-site`), so the demo editor can be opened and looked at but cannot write anywhere.

`/admin/` was the WordPress login on the old site. It is now the editor's sign-in page.

## Maintain the site

- Enter each month's menu before the 1st. If you forget, the home page shows a link to Menus instead of an old week, and nothing breaks.
- Add events as they are announced. Old ones move to Past by themselves.
- Run `pnpm outdated` and `pnpm audit` every few months. Versions are exact, so nothing changes until you choose.
- The editor (Decap CMS 3.18.0) is copied into `public/admin/decap/`, so `pnpm audit` does not cover it. Watch the Decap releases page for security fixes. After an upgrade, compare the new files with `npm pack decap-cms@<version>` and run `node scripts/check-vendor.mjs --write`.
- Everything is in Git. Every edit is a commit you can undo.

## Removing noindex at cutover

These must happen before mowboulder.org points at this site.

1. **Copy the files.** Menus, Tasty Tidbits, annual reports, press releases, the Fundraise PDF, the legacy brochure, and two media files are still served from `https://mowboulder.org/wp-content/uploads/…` (the `doc()` helper in `src/lib/site.ts` and the links in the menu and post files). Copy each into `public/wp-content/uploads/` at the same path, including the menu PDFs entered in the editor. The links can stay as they are: once mowboulder.org points here, those addresses are served from the copies. Without the copies they break when WordPress goes away.
2. **Decide the forms** (next section). Until a form service is connected, the enrollment pages ask people to call or email.
3. **Set `SITE_URL=https://mowboulder.org` and `INDEXABLE=1`** in Vercel. The `X-Robots-Tag` header already switches itself off on `mowboulder.org` and `www.mowboulder.org`. `INDEXABLE=1` removes the meta tag and the "About this preview" note.
4. **Point both hostnames at Vercel** and set `www.mowboulder.org` to redirect to `mowboulder.org` in the project's domain settings (the one row in the map that is a whole address).
5. **Change the newsletter link.** "Join our newsletter on mowboulder.org" points at your current home page, where the Constant Contact signup is. Once that page is this site, put your Constant Contact signup link (from Constant Contact's "Sign-up forms") in `links.newsletter`, or add the widget and its host to the CSP in `vercel.json`.
6. **Run the redirect check against the real domain:** `node scripts/check-redirects.mjs https://mowboulder.org`.
7. **Resubmit the sitemap** at `/sitemap-index.xml` in Google Search Console.

## Forms and embeds

Nothing on the demo posts anywhere, and no form was test-submitted to the live site. The demo's security header allows a form to post only to the site itself.

| What (brief section 9 and the crawl) | On the old site | On this demo | On your own domain |
| --- | --- | --- | --- |
| New client enrollment, `/meals-menus/enroll/enroll-general/` | WordPress form with reCAPTCHA | The page's own words, then "This preview doesn't take forms": call (720) 780-3380 or use the form on mowboulder.org (links to the live form). | Asks people to call or email info@mowboulder.org. To take enrollments online, connect a form service you control (for example a HIPAA-appropriate form tool, since enrollment collects health details) and replace `FormNote` on that page with it. |
| Project Homecoming enrollment, `/meals-menus/project-homecoming/enroll-ph/` | Same | Same, linking the live Project Homecoming form. | Same as above. |
| Volunteer application | `/volunteer/apply-to-volunteer/`, a page holding placeholder text | That page redirects to Volunteer, whose Sign Up buttons go straight to the Volgistics application (pinned). | The same Volgistics link. Nothing to change. |
| Volunteer login and court-ordered service | Volgistics | Volgistics links on Volunteer. | Same. |
| Donate (one-time, DAFpay) | Qgiv, and a donate page reporting "technical difficulties" | Every Donate button goes to Qgiv (pinned). `/give/donate/` and `/donate/` redirect to Give. | Same. |
| Recurring gifts (Nourishing Neighbors Network) and sponsorship | Qgiv | Links on Give and in posts. | Same. |
| Newsletter | Constant Contact widget in the footer | A footer link, "Join our newsletter on mowboulder.org", to the live site where the widget is. Nothing is posted to your list from the demo. | See cutover item 5. |
| Monthly menus | PDFs in `/wp-content/uploads/` | December 2026 entered in the editor and shown as a weekday grid on Menus and on the home page, plus links to the English and Spanish PDFs and Tasty Tidbits. | Same; copy the PDFs (cutover item 1). |
| Annual reports and finances | PDFs, 2021 to 2025 | Linked from Finances and reports. | Copy the PDFs. |
| About video (YouTube `cMfHyBeLieQ`) | Embedded player | A link to it on YouTube from About us. Not embedded, so the page loads no YouTube scripts or cookies. | Same, or embed it with youtube-nocookie.com and add that host to the CSP. |
| Story videos on Stories (nine titles under "Videos!") | Embedded players | Not carried: the crawl has the titles but no video addresses, so there was nothing to link. | Add them as links on Stories when you have the addresses. |
| Colorado Gives Day video (`COGivesDayVideo.mp4`) | A file in uploads | Linked from its 2021 post. | Copy the file. |
| KBCO PSA (`March-For-Wheels.mp3`) and radio interviews (KGNU, KRFC) | Files and outside links | Linked from Press and the posts. | Copy the mp3. |
| Maps | Address text | The address opens a Google Maps search everywhere it appears. No embedded map. | Same. |
| Store and merch (Bonfire), bricks (Bricks R Us), vehicles (CarEasy), property (Giving Property), legacy (FreeWill), mortgage campaign (Salsa Labs), Colorado Gives, King Soopers, Subaru Share the Love, 2givelocal | Outside links | Kept as outside links on Give, Build Meals on Wheels, the gift guide, Legacy, Events, and the posts. Each host is on the allowed list in `link-hosts.json`. | Same. |
| Event tickets (Casino Night, Pickleball Palooza, March for Meals) | Qgiv event pages | Kept as links in the posts and on Events (past events stay listed under Past). | Same. |
| Calendar | None on the old site | Events lists dated entries; no calendar embed. | Same. |

`node scripts/check-links.mjs --hosts` prints every outside host and how many links go to it.

## Old links and redirects

The map is `docs/url-map.csv`: 137 rows. 67 are `kept` at the same address (the home page, 28 inner pages, and 38 blog posts), 65 are `301` to one specific page, 4 are `410` (the admin-only "Assets" style page, a test page, and two theme demo pages), and 1 is the `www` host, handled by the domain settings at cutover. Each row's note gives the reason. Nothing redirects to the home page.

- The redirects live in `vercel.json` `redirects`, written from the map by `pnpm redirects`. The 410s are added by `scripts/finalize-output.mjs`.
- To add one: add a row to `docs/url-map.csv`, run `pnpm redirects`, deploy, then run the check.
- The last check is in `docs/redirect-check.md`.

Rows I changed or added, and why:

- `/admin/` was `410`. It is now `kept`: the old WordPress login address now opens the editor's sign-in.
- `/team-members/` was listed twice. The two rows are merged into one `kept` row.
- Added from links on the crawled pages that the sitemaps did not list: `/2024/12/qualified-charitable-distribution-qcd/` and `/2025/02/join-the-nourishing-neighbors-network/` (older addresses of two posts that were later re-dated), `/blog/page/2/` to `/4/` and `/team-members/page/2/` to `/4/` (WordPress's paged lists), `/eat-well-cafe/`, `/the-niche-market/` and its quiche, soup, and fruit pie pages (the café and market's earlier addresses), `/marchformeals2022/`, and `/thanksgivingfeast/`. Each goes to the page that now holds that content.

## Domain and search

The demo is noindexed two ways: a `noindex, nofollow` meta tag on every page, and an `X-Robots-Tag: noindex, nofollow` header on every response from `*.vercel.app`, `mowboulder.elf.rolln.ai`, and any host that is not mowboulder.org. Every page also carries the "About this preview" note.

Each page has its own title and description, a canonical link, and the sitemap at `/sitemap-index.xml`. Every page carries Organization structured data (a NGO entry with the name, address, phone, email, and founding year shown in the footer). There are four 1200 by 630 share images, each with one of your photos of real people beside the page name and phone number: `public/og.jpg` for the home page and most pages, and one each for Meal delivery (and Meals and menus, Enroll), Give, and Volunteer. `node scripts/og.mjs http://localhost:41130` redraws them from `src/lib/share.json`. The favicons are drawn from the rings in your logo.

## Brand rationale

- **Type.** Baloo 2 (ExtraBold) for headings and numbers: round, warm, and close to the soft letterforms of your logo, and its numerals are large and clear for times and dates. Atkinson Hyperlegible Next for everything else, designed for readers with low vision, set at 19px on phones and 22px on desktop. Both are self-hosted with their OFL licenses in `public/fonts/`.
- **Color.** Your theme's own colors, each with one job (`src/styles/tokens.css`): amber is the noon window (the hero, page title bands, and the menu), always with charcoal text; orange is giving only (Donate and the giving band); green is "now" (the delivery arc on the clock and the Today tag), never text; charcoal is every other button, all body text, the story band, and the footer.
- **Layout.** One container and one ten-column grid on every page. Each section is a row under a heavy rule: a label in the first three columns, the words beside it, and a photo in the last four, all starting on one top edge. The morning on the home page is a timetable: the time in large numerals, the words, and a photo, with the 10:45 to 12:45 row's rule in amber. The story band holds the officer's words one sentence per line.
- **Motion.** One: on the home page and Meal delivery, the plate clock's fork sweeps through the green delivery window as the page scrolls. It is CSS only, runs only where the browser supports scroll timelines and the visitor has not asked for less motion, and otherwise the clock stands still with the whole window drawn.
- **Style board.** There is no shared `/style-board/` folder in this branch. From the entries the earlier sites left (`sites/cooperativecare/docs/style-board-entry.md`), this borrows "two colours, two jobs": the help actions are always charcoal and the giving action is always orange, with the same labels in the header, bands, and footer. It suits an organization whose visitors are either looking for meals or looking to give. The story band also follows "the quote is the headline", using the officer's own words, attributed, and naming no one.

## Fixed

- The home page says what you do in its first line, with the delivery window, the phone number, and a way to start meals on the first screen.
- The phone number is on every page: a call bar at the top on phones and a large tappable number in the header on wider screens.
- The donate page's "technical difficulties" notice is gone. Every Donate button goes to Qgiv.
- The "Apply to volunteer" page, which held placeholder text, redirects to Volunteer.
- Events that have ended move to Past by themselves.
- The home page shows this week's meals, read from the editor, instead of a PDF.
- Photo descriptions for screen readers on every photo.

## Suggested edits

Places where your pages disagree, read oddly, or look out of date. I kept your words as written and changed nothing below except where noted. Each one is your call.

- **Delivery window.** Meal delivery's page text says 10:45 a.m. to 12:45 p.m., and its search description says 11:00am to 12:30pm. The site uses 10:45 to 12:45 everywhere.
- **Driver route times.** Volunteer says a route runs 10:30 a.m. to 12:30 p.m., while deliveries reach clients until 12:45. Kept as written.
- **Contact page's old number.** The Contact page's search description lists 303.441.3908. The page shows 720-780-3380, which the site uses.
- **Gift certificate price.** The gift guide sells a café lunch certificate for $6.99 plus tax, and the café page says lunch is $7.99. Kept as written.
- **Subaru Share the Love.** The post says "from November 19, 2026, to January 4, 2026". The event on this site ends January 4, 2027.
- **Colorado Gives Day 2026** (December 8) and its early-giving match are still on Give. They have passed.
- **Meals and menus:** "help maintain health and fosters continued independent living" reads better as "foster".
- **Eat Well Café:** "a volunteer for 5 year" should be "5 years".
- **Give and Stories:** a donor's quote says "Meals on Wheel of Boulder". It is a quote, so it is kept.
- **"Specials events for 2026"** in the corporate sponsorship post. On Give the heading reads "Special events".
- **Dashes and capitals.** Your pages use spaced dashes and some all-capital lines. Here dashes became commas or "to", and capitals became sentence or title case. One em dash, in "change the world — right here at home", became a comma, and "Tasty Tidbits – Cositas Sabrosas" became "Tasty Tidbits: Cositas Sabrosas". In a sponsor's quote on Stories, "a great cause – a truly invaluable experience" became a comma. The flavor names in the quiche posts, written in capitals, follow the quiche page's own casing.
- **Spanish entrées.** Only the English menu was available as text, so the Spanish dish names are empty for December and the Spanish PDF is linked. Type them into the editor's "Entrée, in Spanish" fields and they show under each English name.
- **Labels I wrote.** Row headings such as "How to enroll" and "Flavors", the share-image lines, "Watch our About Us video on YouTube", the preview's form note, the home page's "See the menus" fallback, and the "What one client says" labels for screen readers are plain labels I added. Change any of them.

## Judgment calls

- **Home page length.** The home page reads 473 visible words with the header, the footer, and the required preview note (352 in the page itself). That matches the approved concept (472). To get there, two second sentences in the timetable ("We can prepare meals to meet special dietary requirements." and "Whether you can give two hours or ten hours a week, we need you!") and the Project Homecoming block left the home page. All three are on Meal delivery, Volunteer, and Project Homecoming, and the footer links Project Homecoming.
- **The header** keeps the concept's four links (Meal delivery, Menus, Volunteer, About) and its actions (phone, Get meals, Donate). Every other page is in one menu: an icon labeled "Menu" below 1200px, and "More" beside the four links above it.
- **The footer** carries the concept's link set plus the newsletter, social links, and the tax ID. Blog, Press, Join our team, and the rest are in the menu.
- **Volunteer roles** are ordered by start time, beginning with 7:30 a.m. food preparation, to follow the morning timetable.
- **Give** shows six of your quotes; Stories shows all 37.
- **Press links** are matched to your news list by title. I was least sure of the Boulder Weekly "Nourishing" and "It's not sustainable" items, the two Boulder Reporting Lab items, the hunger action PDF, and the KBCO mp3. One item called "Photos" had no link and is left out.
- **Not carried:** the story videos (no addresses in the crawl) and the Music for Meals promotion, which ended April 2, 2023. `/musicformeals/` redirects to Events.
- **Kelley's bio** on the team page ended mid-sentence in the crawl. It stops at its last full sentence.
- **The team page** adds each person's role from About us.
- **Event years.** The crawl gave no year for the envelope challenge and the McGuckin round-up; they are entered as 2026 from the posts around them. The Annual Appeal has no start date because the post gives none.
- **Forms on your own domain** become "call or email" until you connect a form service, rather than a form that posts to a service nobody has set up.
- **The YouTube video** is a link rather than an embed, to keep the site free of third-party scripts.
- **Long URLs written out as link text** in posts were turned into links on words that were already there ("click here", the station names, and so on), and repeated link lines were removed.
- **Post headings.** The old posts used heading levels three to six at random, which skips levels for screen readers. Every heading inside a post is now one level below the post's title, set at one size.
- **Standalone link lines** in four posts were set as their own paragraphs so each link has a full-size target.

## Before and after

Screenshots of the previous site belong in the Elf Day hub repo under `src/content/days/mowboulder/captures/`, taken by the hub owner. This build's own screenshots were for checking only and are not in the repo.
