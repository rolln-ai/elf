# Handoff: Durango Adult Education Center

This rebuild was made as a gift for the Durango Adult Education Center. It uses only the words, numbers, and photos already on durangoadulted.org. The public demo is a preview. It carries a noindex tag and header, so it does not compete with the current site in search, and it takes no forms.

## What you received

- Demo: https://durangoadulted.elf.rolln.ai/ (the Vercel project `elf-durangoadulted`, which also answers at https://elf-durangoadulted.vercel.app/).
- Code: https://github.com/rolln-ai/elf/tree/t3/day-14-durangoadulted-build/sites/durangoadulted. The preview note on every page points at `main`, where this build lands once it is merged.
- CMS: Decap CMS 3.18.0 at `/admin/`. It edits files in the repository, so there is no database and no monthly fee.
- Auth: GitHub sign-in for editors, through two small functions at `/api/auth/` and `/api/callback/`. Sign-in is switched off on the demo hosts. You turn it on with your own GitHub App on your own domain.

The site is Astro 7.4.13, built to static pages, hosted on Vercel. Every dependency is pinned to an exact version in `package.json` and `pnpm-lock.yaml`. There is no analytics script, no cookie, and no tracking of any kind.

The two programs stay two separate choices everywhere they appear together: the home page, the Classes menu, Register, and Donate. Each sits under its own question, "No high school diploma?" and "Learning English?". Nothing on the site says one leads to the other: the home page's student story is signed with Pamela Fortune's name and "Durango" alone. Citizenship tutoring sits under English, at `/esl-durango/#citizenship`.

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
| `scripts/check-secrets.mjs` | No file in `docs/` or `src/` holds an auto-login link or an address that carries a session or sign-in token. |
| `scripts/contrast.mjs` | Every text and UI color pair the CSS uses, in the normal palette and with "more contrast" on: 4.5:1 for text, 3:1 for lines, rings, and buttons. It also refuses white beside orange or lime. `node scripts/contrast.mjs --tokens` prints the table. |
| `scripts/check-uploads.mjs` | Files editors upload: images and PDFs only. |
| `scripts/check-guards.mjs` | The two links that take money and the tutor time sheet stay pinned, an event links only to a form or cart listed by its exact address, the home page's featured story is a published story, editor links go only to allowed hosts, a story's raw HTML and unlisted links are stripped or refused, and CMS sign-in stays off on every preview host. |
| `scripts/check-vendor.mjs` | The 98 copied Decap files match the 3.18.0 release. |
| `scripts/check-map.mjs` | `docs/url-map.csv` and the site agree: every kept row has a page, every page is a kept row, every 301 goes to a kept page in one hop, and `vercel.json` holds exactly the map's redirects. |
| `astro build` | The pages. |
| `scripts/check-cms.mjs` | Every content file matches the editor's fields, and every sponsor entry is a name, not a sentence or a line of Markdown. |
| `scripts/copy-check.mjs` | No em dashes or spaced en dashes, no shouting in capitals, and serial commas in anything written for this site. Your own sentences, matched against the crawl, keep the commas you gave them. |
| `scripts/check-links.mjs` | Every internal link resolves, outside links use https, the home page's featured story links to a story this build made, every link inside a story goes to a host in `src/lib/link-hosts.json`, and no form posts to an outside service from a preview build. |

Checks that need a browser run against a local copy (`pnpm serve`, port 41141) and use the Playwright install at the repository root:

| Command | What it checks |
| --- | --- |
| `node scripts/check-edges.mjs http://localhost:41141 paths.txt` | Every container shares one left and right edge, and every grid item starts and ends on the twelve-column grid, at 1440, 1280, 1024, 768, and 390. |
| `node scripts/check-headings.mjs http://localhost:41141 paths.txt` | No section heading sits alone over empty space: beside its text a heading stays on screen for as long as its text does, and stacked it sits directly above its text, at 1440, 1280, 1024, 768, 390, and 320. |
| `node scripts/check-overflow.mjs http://localhost:41141 paths.txt` | Nothing is cut off sideways at 320, 390, and 1440. Add `--spacing` for WCAG text spacing. |
| `node scripts/check-focus.mjs http://localhost:41141 paths.txt` | Every keyboard stop shows a 3px ring, is on screen, and is at least 48px tall. |
| `node scripts/axe.mjs http://localhost:41141 node_modules/axe-core/axe.min.js out.json /path/ ...` | axe-core at 390 and 1440. |
| `node scripts/check-motion.mjs` | The train follows the scroll, and nothing moves with reduced motion. |
| `node scripts/check-dates.mjs` | Events, early prices, and test days leave the page on the right day in Denver time, `?date=` works on preview hosts only, and the Classes menu closes from the keyboard. |
| `node scripts/words.mjs` | Visible words on the home page. |

`node scripts/paths.mjs > paths.txt` lists every page.

## Edit content

Go to `/admin/` and sign in with GitHub. Each save opens a draft. Press Publish to put it on the site. Once your repository is connected to your Vercel project, each publish rebuilds the site.

| In the editor | What it changes |
| --- | --- |
| Events and Community Education classes | Title, kind, start, end, place, a sentence or two, an early price and its last day, the cost, and a registration link. An entry leaves the page by itself when its end passes in Denver, with no rebuild. With no end it leaves at the end of its start day. The early price line leaves after its last day. Spellebration 2027 and the spring 2026 AI class are entered. |
| Stories (blog posts) | Title, date, subtitle, a one-line summary, an optional photo, and the story. All 39 stories from your blog are here, each at its old address. A story is Markdown. Before it is published its HTML is rebuilt from a short list of allowed elements, so a pasted script, form, or embed is dropped, and a link to a host that is not in `src/lib/link-hosts.json` stops the build with a sentence that names the story. |
| Staff | Name, role, and order. 14 people are entered. |
| Class schedules, session dates, and test dates | GED days and times for Durango and Cortez. ESL days and times for each center, kept apart for the English page and the Spanish page because your two pages disagree (see "Suggested edits"). The childcare line, the winter closure lines, the session dates for the academic calendar, and the Pearson VUE test days. A test day leaves the page after it passes. |
| Home page | Both program labels and lines, the band heading and sentence, the three questions and answers, the student story (picked from your published stories), and the support block. |
| Donate page and gift amounts | The page heading, the opening paragraph, and the "How Your Support Helps" amounts. The $725 citizenship line also shows in the Citizenship section on the ESL page. |
| Contact details, hours, and links | Both phone numbers, the Durango address and directions, hours for each center, the people to contact, the outside links, and the social links. |
| Board of directors | Names and offices. |
| Sponsors and supporters | The five groups of names on the Sponsorship page. |

Page text that is not in that table lives in the `.astro` files under `src/pages/`. Each file is plain HTML with a short header. Change the words, commit, and the site rebuilds.

Links an editor can set are checked at build time (`src/lib/links.ts`). A map link must go to Google Maps, a partner link to a listed partner, and so on. A link to anywhere else stops the build with a sentence that says why.

Two links are pinned to one exact address each, because they take money: the Donate button (`https://www.paypal.com/donate/?hosted_button_id=8DGWJ5NL47JX2`) and Colorado Gives (`https://www.coloradogives.org/organization/DurangoAdultEducationCenter`). The editor refuses any other value. To change one, change `pinned` in `src/lib/link-hosts.json` and the link in `src/content/settings/site.json` in the same commit, and have a second person review it.

The tutor time sheet is pinned the same way, because it collects volunteers' names and hours: it goes to your one Microsoft form and to no other form on that host. Its address is under `pinnedForms` in `link-hosts.json`.

An event or class can't link to an arbitrary form or payment page. It links to a page here, to durangoadulted.org, to a named partner, to a sign-up form listed by its exact address under `eventForms` in `link-hosts.json`, or to a cart listed exactly under `paymentPages`. Both lists are empty today (see "QuickClick" below), so a new form or cart gets a second person's review before an event can use it. The time sheet can never be used as an event's link, and an event's form can never stand in for the time sheet.

The home page's featured story is picked from a list of your published stories, never typed as an address. The build makes the link from that choice and stops if the story does not exist.

Photos are in `docs/photos/`, and `docs/photos.md` says where each one came from. `src/lib/photos.ts` holds each photo's description for screen readers. A photo without a description cannot be used, which is how the stock photos, the unverified ones, and the old banners stay off the site. Nobody is named in any description. The jail-class photos appear only in their own stories, never on the home page.

## Deploy

The demo is the Vercel project `elf-durangoadulted` (team rolln). It has no Git connection. It is deployed by hand from `sites/durangoadulted/`, with one command:

```
node scripts/release.mjs
```

The script deploys only from a clean tree whose commit is already pushed, so the deployment record always names the source it was built from. It refuses to start if any file is changed or untracked, if the commit is not on the remote branch, or if the Node version in `package.json`, the one running, and the Vercel project setting disagree (all three are Node 24). Then it runs these steps and reads the deployment record back:

```
vercel pull --yes --environment production --scope rolln   # then it deletes the .env files this wrote, and only those
vercel build --prod --scope rolln
node scripts/finalize-output.mjs
vercel deploy --prebuilt --prod --scope rolln
```

Link the folder once before the first pull: `vercel link --yes --project elf-durangoadulted --scope rolln`, run in `sites/durangoadulted/`, never in `gallery/`. `.vercel/` and every pulled `.env` file are gitignored.

`finalize-output.mjs` matters. It puts the header rules ahead of the redirects so a 301 also carries `X-Robots-Tag` and the security headers, adds the 410 route, puts the map's redirects ahead of the trailing-slash redirect so an old address typed without its slash still lands in one hop, and removes photo files no page uses.

On your own Vercel account you would import the repo, set the root directory to this folder, and add `node scripts/finalize-output.mjs` to the build command after `pnpm build`.

After each deploy:

```
curl -sI https://durangoadulted.elf.rolln.ai/ | grep -i x-robots-tag
node scripts/check-redirects.mjs https://durangoadulted.elf.rolln.ai
```

The second writes `docs/redirect-check.md`. Commit it.

Environment variables, all optional (`.env.example`):

| Variable | What it does |
| --- | --- |
| `SITE_URL` | The public address, for canonical links, the sitemap, and share images. Default is the demo address. Set to `https://durangoadulted.org` at cutover. |
| `INDEXABLE` | Set to `1` only on your own domain. It removes the noindex tag and the preview note. |
| `CMS_REPO`, `CMS_BRANCH`, `CMS_PATH_PREFIX` | The GitHub repository, branch, and folder the editor writes to. |
| `CMS_SIGN_IN` | Set to `1` to turn editor sign-in on. |
| `CMS_OAUTH_SCOPE` | Leave empty for a GitHub App, the recommended setup. Set to `public_repo` only for a classic OAuth app on a public repository. Any other value keeps sign-in off. |
| `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | Your GitHub App's values. Set them in Vercel, never in the repo. |

## Own the CMS and auth

Nothing here belongs to rolln or to Elf Days once you take it.

The editor keeps its GitHub token in the browser, so the token should reach this site's repository and nothing else.

1. **A GitHub organization of your own.** Create one for the center, or use the one you have, and copy this folder into a repository in it. Use a private repository if drafts should stay private. Every unpublished edit is a pull request, and on a public repository anyone can read it.
2. **A GitHub App owned by that organization.** In the organization's settings, under Developer settings, create a GitHub App with repository permissions for Contents (read and write) and Pull requests (read and write), and nothing else. Set its callback URL to `https://durangoadulted.org/api/callback/`. Under "Where can this GitHub App be installed?" choose "Only on this account".
3. **Install it on one repository, and have an organization owner confirm it.** Choose "Only select repositories", then the site's repository. An organization owner then opens the organization's settings, GitHub Apps, the App, and Configure, and confirms that the site's repository is the only one listed. Do this at setup and again after any change to the App's permissions or to who can edit. The site also checks at every sign-in, but that check sees only what the person signing in can reach through the App. It refuses an editor whose own token reaches another repository. It cannot see a repository the App is installed on that this editor has no access to, so it does not replace the owner's check.
4. **Settings in Vercel.** Set `CMS_REPO` to `your-org/your-repo`, `CMS_SIGN_IN=1`, and the App's client id and a client secret. Leave `CMS_OAUTH_SCOPE` empty.
5. **Who can edit** is decided by write access to the repository. Add or remove a person in GitHub and their editor access follows. Ask every editor to turn on two-factor sign-in in GitHub.
6. **Protect the publish branch.** Add a branch protection rule for `main` that requires a pull request and one approval from a second person. Then one editor writes and another publishes.
7. **Keep previews private.** In Vercel, turn on Deployment Protection for preview deployments.
8. **Test the first sign-in.** The demo has no App and no repository, so sign-in has never run against GitHub itself. On your own domain, open `/admin/`, sign in as an editor, save a draft, and check that it appears as a pull request. Then sign in with an account that has no write access and check that it cannot save.
9. **To rotate the secret,** make a new client secret in the GitHub App settings, replace it in Vercel, and redeploy.

If you cannot use a GitHub App, a classic OAuth app works for a public repository with `CMS_OAUTH_SCOPE=public_repo`. That token is wider. It can write to every public repository the signed-in account can write to. In that case give each editor a dedicated GitHub account that belongs only to your organization and has write access only to the site's repository. The wider `repo` scope is never requested and never accepted, so a private repository needs the GitHub App.

The sign-in runs only with every setting above in place. It sends GitHub a one-time state value and a PKCE challenge and checks both on the way back, refuses a token that carries more access than was asked for or that reaches any repository but this site's, and hands the token only to the editor page on your own domain. It refuses to run on `*.elf.rolln.ai` and `*.vercel.app`, and the demo's editor config points at a repository name that does not exist (`CMS_REPO_NOT_SET/durangoadulted-site`), so the demo editor can be opened and looked at but cannot write anywhere. The editor page, its settings file, and the editor's own script are public on the demo on purpose, so your staff can see what they would use. They hold nothing secret. This is a decision for the demo only, the same one made on Days 11 and 13. Before you turn real editing on, put everything under `/admin/` (the page, `config.yml`, and the files in `/admin/decap/`) behind Vercel's Deployment Protection or a firewall rule on your own domain, then check that a signed-out visitor is refused and a signed-in editor still gets in.

## Maintain the site

- Add events and classes as they are announced. Old ones leave by themselves.
- Enter each year's Pearson VUE test days and session dates when the academic calendar comes out.
- Run `pnpm outdated` and `pnpm audit` every few months. Versions are exact, so nothing changes until you choose.
- The editor (Decap CMS 3.18.0) is copied into `public/admin/decap/`, so `pnpm audit` does not cover it. Watch the Decap releases page for security fixes. After an upgrade, compare the new files with `npm pack decap-cms@<version>` and run `node scripts/check-vendor.mjs --write`.
- Everything is in Git. Every edit is a commit you can undo.

## Removing noindex at cutover

These must happen before durangoadulted.org points at this site.

1. **Copy the files.** Newsletters, policies, job postings, the ECE cohort PDFs, the strategic plans, and the academic calendar image are still served from `https://durangoadulted.org/wp-content/uploads/...`. This repository holds none of them. Copy each into `public/wp-content/uploads/` at the same path, then run `node scripts/documents.mjs`. It flips each document's row in the URL map from a redirect to `kept`, rewrites `vercel.json`, and the pages pick up the local copies by themselves. Without the copies those links break when WordPress goes away.
2. **Decide the forms** (next section). The newsletter, Spellebration, Community Education, and ECTS links all point at pages on durangoadulted.org today. Once that domain is this site, each needs a real destination.
3. **Add the academic calendar.** The calendar pages link to your calendar image. Type the session dates into the editor ("Session dates") so they show as text, which screen readers and phones can read.
4. **Set `SITE_URL=https://durangoadulted.org` and `INDEXABLE=1`** in Vercel. The `X-Robots-Tag` header already switches itself off on `durangoadulted.org` and `www.durangoadulted.org`. `INDEXABLE=1` removes the meta tag and the "About this preview" note.
5. **Point both hostnames at Vercel** and pick one as the main address in the project's domain settings. Stories link to `www.durangoadulted.org` in six places, so keep `www` working either way.
6. **Run the redirect check against the real domain:** `node scripts/check-redirects.mjs https://durangoadulted.org`.
7. **Resubmit the sitemap** at `/sitemap-index.xml` in Google Search Console.

## Forms and embeds

Nothing on the demo posts anywhere, and no form was test-submitted to the live site. The demo's security header allows a form to post only to the site itself.

| What | On the old site | On this demo | On your own domain |
| --- | --- | --- | --- |
| Class registration | In person. Two JotForm links for student registration are dead. | Register says, in your words, that registering is done in person, with both phone numbers, hours, and the four orientation videos. No form. The dead JotForms are not linked. `/hse-student-registration/` redirects to Register. | Same. Nothing to change. |
| Donate | A PayPal hosted button, plus QuickClick donation carts on the home page | One solid "Donate Now" button to the PayPal hosted button (pinned), on Donate only. Every other Donate link on the site goes to `/donate-now/`. `/donation-form/` and `/donate/` redirect there. | Same. |
| Colorado Gives | Outside link | A text link beside the Donate button (pinned). | Same. |
| QuickClick carts `ma6fy` and `wddwu` | Donation links on the home page | Not linked. Donations go through PayPal. | Your call. To use one, list its exact address under `paymentPages` in `link-hosts.json`. |
| QuickClick cart `czrg0` | An unlabeled cart link, probably the AI class | Not linked. Community Education shows the class from the editor and links to your page. | If a class sells seats through QuickClick, list the cart under `paymentPages` and put it in the class's link field. That is the one place QuickClick belongs, because it sells a seat and is not a donation. |
| Newsletter signup | A signup widget | "Subscribe on durangoadulted.org", a link to your Our Mission page, on Our Mission and Contact. Nothing is posted to your list. | Put your mailing service's hosted signup link in `links.newsletter`, or add its widget and its host to the CSP in `vercel.json`. |
| Past newsletters (22 PDFs) | PDFs in uploads | Listed on Our Mission, linking your copies. | Copy the files (cutover item 1). |
| Spellebration 2027 team form | A form on the page | The page's own words, date, place, and prices from the editor, then a link to your page. It is never offered as class registration. | Connect a form service you control and replace the link, or keep the page on a form host and link it from the event. |
| Community Education sign-up | A form on the page | The class from the editor and a link to your page. `/community-education-registration-form-2020/` answers 410. | Same choice as Spellebration. |
| ECTS registration and application forms | Google and Microsoft forms, and a public Apricot auto-login link | The page's own words and a link to your ECTS page. The Apricot auto-login address is not republished, because it signs a visitor straight into a case system. It is also removed from the crawl in `docs/crawl/`, where `[auto-login link removed]` stands in its place. The crawl did not say which form address went with which label. | Add each form's address to the ECTS page once you confirm which is which. See "Please check your Apricot link" below. |
| Tutor Time Sheet | Microsoft Forms | The same Microsoft Form, linked from Volunteer and pinned to its exact address. | Same. A new form needs its address changed under `pinnedForms` in `link-hosts.json`. |
| Orientation videos (four, on YouTube) | Embedded players | A plum box with a "Play video" button on each video page. YouTube loads only after the press, from `youtube-nocookie.com`, and the CSP allows frames from that host alone. A "Watch on YouTube" link sits under the button. | Same. |
| Academic calendar | An image | Durango and Cortez calendar pages link to your image. The dates are not typed out, because the image was not in the crawl and I did not fetch your site. | Cutover item 3. |
| Pearson VUE | Outside links | Kept on Pearson VUE Testing Center and Register. The 2026 to 2027 test days are in the editor. | Same. |
| Map | Address text | The Durango address opens a Google Maps search on Contact. No embedded map. Cortez shows no street address. | Same, plus the Cortez address once you confirm it. |
| Documents (policies, job postings, ECE PDFs, strategic plans) | PDFs and Word files in uploads | Linked from Why Study With Us, Employment, ECTS, and Our Mission, pointing at your copies. Each old file address redirects to the section that lists it. | Copy the files (cutover item 1). |
| Partners (Pueblo Community College, Colorado Northwestern Community College, studentaid.gov, Professional Staffing Services) | Outside links | Kept on BOOST and ECTS. | Same. |
| News sources in "The Sandcastle Citizen" (AP, BBC, Brookings, CFR, PBS, SCOTUSblog) | Links in the story | Kept as the author cited them. Each host is listed under `cited` in `link-hosts.json`. | Same. |
| Facebook and Instagram | Footer links | Footer links. No embeds or share widgets. | Same. |

`node scripts/check-links.mjs --hosts` prints every outside host and how many links go to it.

### Please check your Apricot link

Your ECTS page publishes a link to Apricot that signs whoever opens it into your account there, with no password. I never opened it, so I can't tell you what it shows. Please confirm with whoever manages Apricot what that link grants. If it signs into anything private (client records, case notes, or staff screens), replace it with a new link or a plain intake form and switch the old one off, because the old address has been public on your site.

The first copy of this repository's crawl held that address. It is removed from every file now, and `pnpm build` fails if an auto-login link or a session token comes back (`scripts/check-secrets.mjs`). The address is still in this repository's earlier commits, and that history has not been rewritten. Replacing the link on your side is what makes the old copies harmless.

## Old links and redirects

The map is `docs/url-map.csv`: 198 rows. 69 are `kept` at the same address (the home page, 29 inner pages, and 39 stories), 128 are `301` to one specific page, and 1 is `410`. Each row's note gives the reason. Nothing redirects to the home page.

- WordPress leftovers go to the page that holds their content: tags go to the program they describe (citizenship tags go to `/esl-durango/#citizenship`), categories, authors, the feed, and paged lists go to Stories, and the old course pages go to their program.
- Four rows are an old address written without its slash (`/contact`, for example). The platform's trailing-slash rule answers those with one 308 to the same page.
- Document rows (PDFs and Word files) redirect to the section that lists the document until the files are copied in.
- The one 410 is `/community-education-registration-form-2020/`, a six-word leftover form page from 2020.
- The redirects live in `vercel.json` `redirects`, written from the map by `pnpm redirects`. The 410 is added by `scripts/finalize-output.mjs`.
- To add one: add a row to `docs/url-map.csv`, run `pnpm redirects`, deploy, then run the check.
- The last check is in `docs/redirect-check.md`.

## Domain and search

The demo is noindexed two ways: a `noindex, nofollow` meta tag on every page, and an `X-Robots-Tag: noindex, nofollow` header on every response the site itself gives from `*.vercel.app`, `durangoadulted.elf.rolln.ai`, and any host that is not durangoadulted.org. That covers every page, file, redirect, 404, and 410. `node scripts/check-redirects.mjs` asks for all of them and fails if either word is missing from one. Every page also carries the "About this preview" note.

Three kinds of answer come from Vercel itself, before the site's own rules run, and carry less than the full header. None of them serves any page content:

- The plain `http://` address answers with a 308 redirect to `https://` and no robots header.
- A request Vercel blocks outright, the editor's source map at `/admin/decap/decap-cms.js.map`, answers 403 with `noindex` alone. The block stays.
- The sign-in wall on Vercel's team-only addresses (each deployment's own `*.vercel.app` address) answers with `noindex` alone.

Each page has its own title and description, a canonical link, and a place in the sitemap at `/sitemap-index.xml`. Every page carries EducationalOrganization structured data with the name, address, phones, and social links shown on the page. There are seven 1200 by 630 share images, each one of your photos with real faces beside the page name and both phone numbers: the default, GED, English, the Spanish page, Volunteer, Donate, and Stories. The Spanish page's card carries your own Spanish from that page ("Clases de inglés (ESL)" and "Las clases de inglés son gratuitas.") and no English sentence. Each story shares the default card, so a GED story is never shared under the citizenship photo. `node scripts/og.mjs` redraws them from `src/lib/share.json`. The favicons are the three figures from your logo (`node scripts/icons.mjs`).

## Brand rationale

- **Type.** Fraunces for headings and numbers, a soft old-style serif that reads like a railway poster without being a costume. Atkinson Hyperlegible Next for everything else, designed for readers with low vision, set at 19px on phones. Both are self-hosted with their OFL licenses in `public/fonts/`. Only the two words in the home page's first screen are italic.
- **Color.** Your logo's colors, each with one job (`src/styles/tokens.css`). Plum is text, the phone band, the footer, and every solid button. Paper is the page. Orange is the sun behind the first screen's portrait and nothing else. Lime labels the two town names on plum. Wheat is the warm band behind a student's story and the citizenship section. Teal from the logo is the valley illustration, and a deeper teal is the button hover, so white text never sits on the lighter logo teal. Orange and lime never carry white.
- **Layout.** One container and one twelve-column grid on every page. The home page's first screen is a rail poster: the graduate and her tutor cut out over the sun, the two programs on either side under their own questions, and the plum band with both phone numbers below. Inner pages keep the system: the title on paper with one photo under an arch, the slim plum band with both phones, then sections with the heading in the first five columns and the words in the next seven at one reading measure. On a wide screen a section's heading stays beside its words while they scroll past, so a heading never sits alone over empty paper. On a narrow screen it sits directly above them. A section the page's title already names has no second heading and starts in the first column. On a phone both phone numbers also sit under every inner page's title, one tap from the first screen. Every page ends with where to find both centers, except Register and Contact, which already show both in the page itself.
- **Motion.** One: on the home page a train crosses the railroad track as the track scrolls through the screen. It is CSS only, runs only where the browser supports scroll timelines and the visitor has not asked for less motion, and otherwise the train stands still. Hover adds an arrow nudge and nothing else.
- **Style board.** There is no shared `/style-board/` folder in this branch, so nothing was borrowed from one. The idea carried over from earlier Elf Days sites is "one color, one job".

## Fixed

- The first screen says classes are free and shows both phone numbers.
- GED and English are two separate choices, each under its own question. A visitor never has to read about one to find the other.
- Citizenship tutoring has its own section on the ESL page, built from sentences that were on three different pages.
- Both phone numbers are on every page, large and tappable.
- Register says plainly that registration is in person, and the dead JotForm links are gone.
- One Donate button, on one page.
- Events and early prices leave by themselves.
- Videos don't load YouTube until asked.
- Photo descriptions for screen readers on every photo.

## Suggested edits

Places where your pages disagree, read oddly, or look out of date. I kept your words as written and changed nothing below except where noted. Each one is your call.

- **Cortez address.** Your pages give three: 10 West Main Street Suite 110, 640 East Second Street, and "above StoneFish Restaurant". The site shows the Cortez phone number and "Monday to Thursday, by appointment only" with no street address. Tell me which is right and it goes in one field.
- **GED fees.** One page says each of the four tests is $43.50 and the total is $150.00. Four times $43.50 is $174.00. The site shows "$43.50" per test and no total.
- **ESL class days.** The English page says Tuesday to Thursday. The Spanish page says Monday to Thursday (Lunes to Jueves). Each page shows its own.
- **Years of service.** Our Mission said "Over the past 36 years, we have assisted thousands of people improve their lives through education." Your page also says the center was founded in 1987, which makes 39 years in 2026, so I cut the first five words and the sentence now starts "We have assisted". Employment still says "over 37 years", quoted as written. Tell me the right number and the words go back.
- **"Pierson Vue"** on Contact's Friday hours. The company is Pearson VUE. Quoted as written.
- **"high equivalency diploma"** on the GED page, probably "high school equivalency diploma". Quoted as written.
- **Sponsorship contact.** The Sponsorship page names Kirsten Chesney. The Donate page names Cathy Mewmaw. I used Cathy Mewmaw on both, because she is on the staff page. Confirm.
- **"Colorado is the only state that does not fund adult education"** and "We are not funded by the state" on Our Mission. I left this bullet out. As far as I know Colorado has funded adult education grants since 2014, and the crawl could not tell me how the center is funded today. Put it back if it still holds.
- **Crime statistics.** Get Involved has an "Education Reduces Crime" section with national figures and no source, and Our Mission has a sentence to the same effect. Both are left out. The Donate page's own line about reducing crime is kept, because it is your appeal.
- **Leftover lines in the sponsor list.** On your Sponsorship page the last list of names runs on into four lines that are not names. They are left out of the sponsor list here, and these are their words: "Some Facts About an Educated Community", "A more educated workforce reduces crime and other costs associated with incarceration.", "As an example, it is estimated that by increasing male graduation rates by 5 percentage points, overall national annual incidences of assault would be decreased by nearly 60,000; larceny by more than 37,000; motor vehicle theft by more than 31,000 and burglaries by more than 17,000.", and a heading that showed its Markdown marks, "## We Appreciate Our Business Sponors and Community Supporters" ("Sponors" is as written). The figures have no source. The build now refuses a sentence or a Markdown line in the sponsor list.
- **Strategic plans.** Our Mission still links the 2017-2019 and 2014-2016 plans. They are kept, and they are old.
- **Colorado Gives Day 2024** buttons, written in capitals on the old Donate page, are left out. The day has passed.
- **ECTS page** describes 2022 cohorts and course offerings. Kept as written.
- **"2025 GED testing schedule"** is the old link label. The page now shows the dates from the editor under "Test Schedule".
- **Spanish page.** "Registrate" needs an accent (Regístrate), "Centros de Educación Adulto" reads oddly, one question ends in "??" (shown with one), and the "CLASS TIMES" heading is in English on your page, so it is in English here.
- **Home page mission sentence.** "Its mission is to fill educational gaps by providing the skills and knowledge necessary for livable wage careers, post-secondary education and social and economic mobility." Kept as written, with your commas.
- **ESL student story.** "Ashely" appears once for Ashley, "General Practioner" for Practitioner, and "last September" has no year.
- **Small typos kept as written:** "the the next section", "Friday's" as a plural, "standout" for "stand out", "inline" for "in line", "you application", "National Retail Foundation", and "Start the playing the video again".
- **"DAECCAEC"** on one page is shown as "DAEC/CAEC".
- **Privacy policy** calls the center "DEC" and "Durango Education Center". Kept as written.
- **Old staff emails in stories:** kquach@, sbrown@, ahuckins@, and sdimarco@ may no longer be read. One story also gives an address at cortezadulted.org.
- **Videos.** I matched the four orientation videos to their pages by their YouTube titles. Please confirm each plays the right one: `/hsevideo/`, `/eslvideo/`, `/hsecortez/`, and `/eslcortez/`.
- **Dashes and capitals.** Your pages use spaced dashes and some all-capital lines. Here dashes became commas or "to", and capitals became sentence case, including "You're going to pass!" in one story and the two ECTS applicant labels. Page titles and section headings are in sentence case too ("Our caring staff", not "Our Caring Staff"), with every word kept. Program names (GED, HSE, ESL, BOOST, Pearson VUE, Spellebration), place names, and the titles of stories keep their capitals.
- **Headings that repeated the page title.** Where a section heading said the same thing as the title above it, the second one is gone: Board of Directors, Our staff, Events, both academic calendars, Spellebration, Community education, Volunteer, ECTS, and "English as a Second Language (ESL)" on the ESL page. No words under them changed.
- **Sentences that moved.** The opening paragraphs of Community education, the ESL page, and the Privacy policy now sit under the page title. The equal access paragraph on Contact sits at the end of "Durango office hours". On the ESL page the Citizenship section opens with your citizenship program line and the $725 line, and the tutoring sentence stays once, in "Building classes around your schedule", where your page has it.
- **Labels I wrote.** The headings I had written myself ("Equal access", "Orientation", "Our staff", "Privacy", and a second "Board of Directors") are removed. "Translation" and "Newsletter" are your own words from those pages. What is still mine: the home page's hidden title for screen readers ("Free GED and English classes for adults in Durango and Cortez"), "Subscribe on durangoadulted.org", "Play video", "Watch on YouTube", the "This page was removed" page, the English share-image lines, and the photo descriptions. "No high school diploma?", "Learning English?", and "Citizenship tutoring" come from the approved first screen. Change any of them.

## Judgment calls

- **Home page length.** 380 visible words with the header, the footer, and the preview note. 297 are in the page itself.
- **Phone band alignment.** In the concept the two phone numbers were centered and right-aligned in the band. Here each starts on a column line, so they line up with the text above and below on every page. On phones they stay centered side by side.
- **Inner page photos.** One photo per page, under an arch, or set wide where the photo is wide (Register and Staff). A page with no fitting photo has none. Get involved and Donate each use a photo that is not on the home page.
- **Phone numbers on a phone.** Under each inner page's title on a phone, both numbers show as plain tappable links, so a visitor never scrolls to call. The header on a phone keeps two actions, "Register for classes" and "Donate", and Volunteer is in the menu. The Spanish page shows both numbers at every width, under your own line "Llame o visite nuestra escuela para hacer una cita para registrarse."
- **The editor on the demo is public.** Anyone can open `/admin/`, its settings file, and its script on the demo, and nobody can sign in or save there. This is the same decision as on Days 11 and 13. "Own the CMS and auth" says what to do before real editing is on.
- **Stories.** Every story keeps the author's commas and wording. Photo captions and credits, "About the Author" blocks, and one stale "Save the Date" line from 2020 are left out. Subheads inside stories were WordPress level-four headings. They are now one level under the story's title, so screen readers don't skip levels.
- **"The Sandcastle Citizen"** links six news articles about immigration policy. They are the author's citations and stay inside her story. The Citizenship section itself says only what your pages say about tutoring, the $725 application cost, and who to ask.
- **FERPA link.** "To review the law HERE." had no address in the crawl, so the sentence is left out.
- **Documents and the calendar image** are linked on durangoadulted.org and were never fetched. I can't confirm each still answers.
- **Staff headshots and the Spellebration flyer** were not in the crawl's photos, so Staff is a list of names and roles, and the Spellebration page is text.
- **`/password-page-redirect/` and `/boardportal`** redirect to Board of Directors, the nearest public page.
- **`/graduation2020/`** redirects to the story "A Graduation Tale", which covers that ceremony.
- **The Spanish page** keeps the header, phone band, and footer in English, marked as English for screen readers, with an "In English" link. Your Spanish page did not translate them, and I did not write Spanish for you.
- **Forms on your own domain** stay as links until you connect a form service, so no form posts to a service nobody has set up.
- **Not done:** a Lighthouse run is reported in the build thread, not stored here. Sign-in has never run against GitHub. Nothing was sent to the center.

## Before and after

Screenshots of the previous site belong in the Elf Day hub repo, taken by the hub owner. This build's own screenshots were for checking only and are not in the repo.
