# Handoff: La Puente

This rebuild was made as a gift for La Puente Home, Inc. in Alamosa. It uses only the words, numbers, and photos already on lapuentehome.org. The public demo is a preview. It carries a noindex tag and header, so it does not compete with the current site in search, and it takes no forms.

## What you received

- Demo: https://lapuente.elf.rolln.ai/ (the Vercel project `elf-lapuente`, which also answers at https://elf-lapuente.vercel.app/).
- Code: https://github.com/rolln-ai/elf/tree/t3/day-15-lapuente-fixes/sites/lapuente. The preview note on every page points at `t3/day-15-lapuente`, where this build lands once it is merged.
- CMS: Decap CMS 3.18.0 at `/admin`. It edits files in the repository, so there is no database and no monthly fee.
- Auth: GitHub sign-in for editors, through two small functions at `/api/auth` and `/api/callback`. Sign-in is switched off on the demo hosts. You turn it on with your own GitHub App on your own domain.

The site is Astro 7.4.13, built to static pages, hosted on Vercel. Every dependency is pinned to an exact version in `package.json` and `pnpm-lock.yaml`. There is no analytics script, no cookie, and no tracking of any kind.

Every one of the 38 addresses in your sitemap answers at the same address here, written the same way (no trailing slash). One page is new: `/get-help`.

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
| `scripts/contrast.mjs` | Every text and UI color pair the CSS uses, in the normal palette and with "more contrast" on: 4.5:1 for text, 3:1 for lines, rings, and buttons. Gold is paired with brown text only. `node scripts/contrast.mjs --tokens` prints the table. |
| `scripts/check-uploads.mjs` | Files editors upload: images and PDFs only. |
| `scripts/check-guards.mjs` | The Donate and Colorado Gives links stay pinned. Forms, event gift funds, wish lists, and single documents are used by name, each on the pages it is listed for. A release to any Vercel project but this one is refused. CMS sign-in stays off on every preview host. |
| `scripts/check-vendor.mjs` | The 98 copied Decap files match the 3.18.0 release. |
| `scripts/check-map.mjs` | `docs/url-map.csv` and the site agree: every kept row has a page, and every page is a row. |
| `astro build` | The pages. |
| `scripts/check-cms.mjs` | Every content file matches the editor's fields. |
| `scripts/copy-check.mjs` | No em dashes or spaced en dashes, no shouting in capitals, and serial commas in anything written for this site. Your own sentences, matched against the crawl, keep the commas you gave them. |
| `scripts/check-links.mjs` | Every internal link and anchor resolves and is written without a trailing slash, no id is used twice on a page, every outside link is one `link-hosts.json` allows on that page, and no page holds a form, an embed, or a file from another host. |

Checks that need a browser run against a local copy (`pnpm build && pnpm serve`, port 41151) and use the Playwright install at the repository root. `node scripts/paths.mjs > paths.txt` lists every page for them.

| Command | What it checks | Last result |
| --- | --- | --- |
| `node scripts/check-edges.mjs http://localhost:41151 paths.txt` | Every container shares one left and right edge, and every grid item starts and ends on the twelve-column grid, at 1440, 1280, 1024, 768, and 390. | Pass, 39 pages |
| `node scripts/check-overlap.mjs http://localhost:41151 paths.txt` | No drawing covers text, a link, a photo, or a signboard, on every page and the 404 page, at six widths. | Pass, 40 pages |
| `node scripts/check-call.mjs http://localhost:41151 paths.txt` | On a phone, a call link of at least 48 by 48 px is on screen at every scroll position of every page. | Pass, 40 pages |
| `node scripts/check-labels.mjs` | Every heading, link, and button label is in the crawl of your site, or in `docs/labels-ok.txt` with a reason. | Pass |
| `node scripts/check-headings.mjs http://localhost:41151 paths.txt` | No section heading sits alone over empty space. | Pass, 600 sections |
| `node scripts/check-overflow.mjs http://localhost:41151 paths.txt` | Nothing is cut off sideways at 320, 390, and 1440. Add `--spacing` for WCAG text spacing. | Pass, both ways |
| `node scripts/check-focus.mjs http://localhost:41151 paths.txt` | Every keyboard stop shows a ring, is on screen, and is at least 48px tall. | Pass, 39 pages, also at 1024 |
| `node scripts/axe.mjs http://localhost:41151 node_modules/axe-core/axe.min.js out.json /path ...` | axe-core at 390 and 1440. | 0 violations on 40 pages |
| `node scripts/check-motion.mjs http://localhost:41151` | The sun and the two stems follow the scroll and reach their end, and nothing moves with reduced motion. The first screen shows a whole sun, clear of the signboard and the ridge, at five widths. | Pass, 18 checks |
| `node scripts/check-dates.mjs` | Each event moves from Upcoming to Past on the right day in Alamosa time, the home page strip follows, `?date=` works on preview hosts only, and the phone menu works from the keyboard. | Pass, 39 checks |
| `node scripts/words.mjs /` | Visible words on the home page. | 435 in the page itself |

## Edit content

Go to `/admin` and sign in with GitHub. Each save opens a draft. Press Publish to put it on the site. Once your repository is connected to your Vercel project, each publish rebuilds the site.

| In the editor | What it changes |
| --- | --- |
| Events | Title, start, end, the date in your own words, place, summary, who to ask, a photo, the page text, and the words on its gift-fund or ticket link. An event moves to Past Events by itself when its end passes in Alamosa time, with no rebuild, and its page says "This event has passed." The home page strip always shows the next one. Your seven event pages are entered, each at its old address. |
| Programs | For each of the nine programs: name, line under the name, email, phones (the first is the Call button), address, hours, gift amounts, the tax credit line, and photos. Programs can't be added or deleted from the editor, because each has a page and an address behind it. |
| Home page | Headline, lead, the Shelter address and meal times, the four rows under "Need services?", the quote, the story, the program list, the gift band and its amounts, the volunteer band, and the event strip's link. |
| Get help page | The heading, the seven rows, and the links into each program page. The row's heading, phone, address, and hours come from the program, so they are typed once. |
| Food pantry towns and schedules | Town, address, hours, a note, and phones, for each pantry. |
| Voice of La Puente newsletters | The list of issues, newest first, each a label and a Google Drive link. |
| Leadership directory | Name, role, and email. |
| Contact details and outside links | Phones, addresses, the Shelter line shown in every header and footer, giving and volunteer contacts, social links, the Donate link, and Colorado Gives. |

The words on the other 30 pages (program pages, About Us, AmeriCorps, Support Us, and the rest) are in `src/content/pages/`, one JSON file per page. Edit a file on GitHub, commit, and the site rebuilds. They are not in the editor because they change rarely and their shape varies page to page.

Links an editor can set are checked at build time (`src/lib/links.ts`, `src/lib/link-hosts.json`). A link to a host that is not listed stops the build with a sentence that says why.

- **Donate and Colorado Gives are pinned** to one exact address each, because they take money: `https://secure.lglforms.com/form_engine/s/XaiWLgpZUvD-0X71SkJe6A` and `https://www.coloradogives.org/organization/Lapuente`. The editor refuses any other value. To change one, change `pinned` in `link-hosts.json` and the link in `src/content/settings/site.json` in the same commit, and have a second person review it.
- **Forms, gift funds, and wish lists go by name.** `link-hosts.json` lists each one once: its exact address and the pages it belongs on. The page text says `form:volunteer`, `wishlist:vegi`, or `newsletter:latest`, never the address. To change where a form goes, change its one address there, and every copy follows. The build stops if an address is pasted into the text, or if a form, fund, or wish list turns up on a page it is not listed for.
- **An event's gift fund** is listed under the event's file name. In the editor you write only the words on the link. A new event's fund is added to `giftFunds` in code review first.
- **Newsletters and documents** must be a single file's view page on Google Drive (`https://drive.google.com/file/d/…/view`). A Google Form is refused there. The one Google Doc you link to, the Christmas Party write-up, is listed by name.
- **Emails** must be at lapuente.net, and **phones** are written like 719-589-5909. Every phone on the site is a tappable link.

Photos are in `docs/photos/`, and `docs/photos.md` says where each one came from. `src/lib/photos.ts` holds each photo's description for screen readers and where its faces are, so a crop never cuts one. Nobody is named in any description. No quote sits beside a portrait, and no words sit on a face. The encampment photos appear only on Street Outreach, small. The history photo is small, inside the timeline.

## Deploy

The demo is the Vercel project `elf-lapuente` (team rolln). It has no Git connection. It is deployed by hand from `sites/lapuente/`, with one command:

```
node scripts/release.mjs
```

The script deploys only from a clean tree whose commit is already pushed, so the deployment record names the source it was built from. It refuses to start if the folder is linked to any Vercel project or team but the one in `scripts/release-target.json`, if any file is changed or untracked, if the commit is not on the remote branch, or if the Node version in `package.json`, the one running, and the Vercel project setting disagree (all three are Node 24). Then it runs these steps and reads the deployment record back, which must name this project and this commit:

```
vercel pull --yes --environment production --scope rolln   # then it deletes the .env files this wrote, and only those
vercel build --prod --scope rolln
node scripts/finalize-output.mjs
vercel deploy --prebuilt --prod --scope rolln
```

Link the folder once before the first pull: `vercel link --yes --project elf-lapuente --scope rolln`, run in `sites/lapuente/`, never in `gallery/` (that folder belongs to the concept gallery's own project). `.vercel/` and every pulled `.env` file are gitignored.

`finalize-output.mjs` matters. It puts the header rules ahead of the redirects, so the redirect that drops a trailing slash also carries `X-Robots-Tag` and the security headers, and it removes photo files no page uses.

On your own Vercel account you would put your project and team IDs in `scripts/release-target.json`, import the repository, set the root directory to this folder, and add `node scripts/finalize-output.mjs` to the build command after `pnpm build`.

After each deploy:

```
curl -sI https://lapuente.elf.rolln.ai/ | grep -i x-robots-tag
node scripts/check-redirects.mjs https://lapuente.elf.rolln.ai
```

The second writes `docs/redirect-check.md`. Commit it.

Environment variables, all optional (`.env.example`):

| Variable | What it does |
| --- | --- |
| `SITE_URL` | The public address, for canonical links, the sitemap, and share images. Default is the demo address. Set to `https://www.lapuentehome.org` at cutover. |
| `INDEXABLE` | Set to `1` only on your own domain. It removes the noindex tag and the preview note. |
| `CMS_REPO`, `CMS_BRANCH`, `CMS_PATH_PREFIX` | The GitHub repository, branch, and folder the editor writes to. |
| `CMS_SIGN_IN` | Set to `1` to turn editor sign-in on. |
| `CMS_OAUTH_SCOPE` | Leave empty for a GitHub App, the recommended setup. Set to `public_repo` only for a classic OAuth app on a public repository. Any other value keeps sign-in off. |
| `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | Your GitHub App's values. Set them in Vercel, never in the repo. |

## Own the CMS and auth

Nothing here belongs to rolln or to Elf Days once you take it.

The editor keeps its GitHub token in the browser, so the token should reach this site's repository and nothing else.

1. **A GitHub organization of your own.** Create one for La Puente, or use the one you have, and copy this folder into a repository in it. Use a private repository if drafts should stay private. Every unpublished edit is a pull request, and on a public repository anyone can read it.
2. **A GitHub App owned by that organization.** In the organization's settings, under Developer settings, create a GitHub App with repository permissions for Contents (read and write) and Pull requests (read and write), and nothing else. Set its callback URL to `https://www.lapuentehome.org/api/callback`. Under "Where can this GitHub App be installed?" choose "Only on this account".
3. **Install it on one repository, and have an organization owner confirm it.** Choose "Only select repositories", then the site's repository. An owner then opens the App's Configure page and confirms that the site's repository is the only one listed. Do this at setup and again after any change to the App's permissions or to who can edit. The site also checks at every sign-in and refuses an editor whose token reaches another repository, but it can't see a repository that editor has no access to, so it does not replace the owner's check.
4. **Settings in Vercel.** Set `CMS_REPO` to `your-org/your-repo`, `CMS_SIGN_IN=1`, and the App's client id and a client secret. Leave `CMS_OAUTH_SCOPE` empty.
5. **Who can edit** is decided by write access to the repository. Add or remove a person in GitHub and their editor access follows. Ask every editor to turn on two-factor sign-in in GitHub.
6. **Protect the publish branch.** Add a branch protection rule for `main` that requires a pull request and one approval from a second person. Then one editor writes and another publishes.
7. **Keep previews private.** In Vercel, turn on Deployment Protection for preview deployments.
8. **Test the first sign-in.** The demo has no App and no repository, so sign-in has never run against GitHub itself. On your own domain, open `/admin`, sign in as an editor, save a draft, and check that it appears as a pull request. Then sign in with an account that has no write access and check that it cannot save.
9. **To rotate the secret,** make a new client secret in the GitHub App settings, replace it in Vercel, and redeploy.

If you cannot use a GitHub App, a classic OAuth app works for a public repository with `CMS_OAUTH_SCOPE=public_repo`. That token is wider: it can write to every public repository the signed-in account can write to. In that case give each editor a dedicated GitHub account that has write access only to the site's repository. The wider `repo` scope is never requested and never accepted, so a private repository needs the GitHub App.

The sign-in runs only with every setting above in place. It sends GitHub a one-time state value and a PKCE challenge and checks both on the way back, refuses a token that carries more access than was asked for, and hands the token only to the editor page on your own domain. It refuses to run on `*.elf.rolln.ai` and `*.vercel.app` (`/api/auth` answers 503 there), and the demo's editor config points at a repository name that does not exist, so the demo editor can be opened and looked at but cannot write anywhere. The editor page, its settings file, and its script are public on the demo on purpose, so your staff can see what they would use. They hold nothing secret. Before you turn real editing on, put all of `/admin` (the page itself, `/admin/config.yml`, and everything under `/admin/decap/`) behind Vercel's Deployment Protection or a firewall rule on your own domain, then check that a signed-out visitor is refused and a signed-in editor still gets in.

## Maintain the site

- Add events as they are announced. Old ones move to Past Events by themselves.
- Update pantry schedules, program hours, and the newsletter list in the editor as they change.
- Run `pnpm outdated` and `pnpm audit` every few months. Versions are exact, so nothing changes until you choose.
- The editor (Decap CMS 3.18.0) is copied into `public/admin/decap/`, so `pnpm audit` does not cover it. Watch the Decap releases page for security fixes. After an upgrade, compare the new files with `npm pack decap-cms@<version>` and run `node scripts/check-vendor.mjs --write`.
- Everything is in Git. Every edit is a commit you can undo.

## Removing noindex at cutover

These happen before lapuentehome.org points at this site.

1. **Replace the two links that point back at your Webflow site** (next section): the contact form and the Crisis Prevention request form. Once the domain is this site, those links would lead to themselves. Each needs a form service you control.
2. **Set `SITE_URL=https://www.lapuentehome.org` and `INDEXABLE=1`** in Vercel. The `X-Robots-Tag` header already switches itself off on `lapuentehome.org` and `www.lapuentehome.org` (`vercel.json`). `INDEXABLE=1` removes the meta tag and the "About this preview" note.
3. **Point both hostnames at Vercel** and pick `www` as the main address in the project's domain settings, since that is what your pages and search results use today.
4. **Run the redirect check against the real domain:** `node scripts/check-redirects.mjs https://www.lapuentehome.org`.
5. **Resubmit the sitemap** at `/sitemap-index.xml` in Google Search Console.
6. **Set up editor sign-in** ("Own the CMS and auth").

## Forms, embeds, and outside links

Nothing on the demo posts anywhere, and no form was test-submitted to your site or to any service. No page holds a form or a live embed from another service. The security header allows a form to post only to the site itself, and a frame only from `youtube-nocookie.com`.

| What | On lapuentehome.org | On this demo | On your own domain |
| --- | --- | --- | --- |
| Donate | A Little Green Light form set into `/donate` | One solid red "Donate" button on `/donate` that opens your Little Green Light form (pinned), with the line "The donation form opens on Little Green Light, La Puente's donor system." Every other Donate link on the site goes to `/donate`. | Same. Or set the form back into the page and add its host to the CSP in `vercel.json`. |
| Colorado Gives | Outside link | A text link beside the Donate button (pinned). | Same. |
| Event gift funds and tickets (Christmas Party, Thanksgiving Meal, Thanksgiving Box Drive, Share the Magic) | Little Green Light forms set into each event page | A text link on each event page, labeled from the page's own words: "Contribute to our gift fund", "Financially support this event", and "Individual tickets". The sentences that pointed at a form below are cut (see "Suggested edits"). | Same. |
| Contact form (`/contact-us`) | A Webflow form | The Shelter line, phone, email, and addresses, then a link: "Write to us on lapuentehome.org". | Cutover item 1. |
| Crisis Prevention "Submit A Request for Assistance" | A Webflow form | A section at `/programs/crisis-prevention#request` with the program's phone and email and a link: "Submit a request on lapuentehome.org". Get help links straight to it. | Cutover item 1. |
| Book a tour | JotForm | A link to your JotForm. | Same. |
| Request a presentation | JotForm | A link to your JotForm. | Same. |
| AmeriCorps application | JotForm | A link to your JotForm. | Same. |
| Apply to another host site | JotForm | A link to your JotForm. | Same. |
| Voice of La Puente mailing list | JotForm | A link to your JotForm. | Same. |
| Volunteer application | Google Form | A link to your Google Form, on Community Volunteers and wherever the page text mentions it. | Same. |
| Thanksgiving Meal and Christmas Party volunteer interest forms | Google Forms | Links inside each event's text, as you wrote them. | Same. |
| Voice of La Puente newsletters | Cover images linking to PDFs on Google Drive | A plain list of issues, each a link to your Drive file, managed in the editor. No cover images. | Same. |
| "Rural Action Drive" AmeriCorps video | An embedded YouTube player | A box with a "Play video" button on `/americorps`. YouTube loads only after the press, from `youtube-nocookie.com`. A "Watch on YouTube" link sits under it. | Same. |
| Legacy Fund video | A sentence inviting visitors to watch a 2021 video | Left out. The crawl held the sentence and no video address. | Add the address and the sentence comes back. |
| Food bank map | An interactive map ("Try our interactive food bank map!") | Every town, address, schedule, and phone as a plain list at the top of the Food Bank page. No map, and the sentence that introduces it is cut. | Same. A map could follow the list, with its host added to the CSP in `vercel.json`. |
| Amazon wish lists | Outside links | Text links on each program page and on In-Kind Donations. | Same. |
| Indeed job listings | Outside link | A link on La Puente Careers. | Same. |
| City Market Community Rewards | Outside link, written with `http://` | The same link with `https://`. | Same. |
| Tax credit pages (Colorado Department of Revenue, IRS, CDHS, and the Division of Housing) | Outside links | Kept as text links on Tax Credits and the program pages that cite them. | Same. |
| AmeriCorps, Serve Colorado, Sources of Strength, TCU, and colorado.com | Outside links | Kept where your pages cite them. | Same. |
| Facebook, Instagram, LinkedIn, X, and YouTube | Footer links, and Facebook pages for Milagros and Rainbow's End | Footer links, and the two Facebook links on Social Enterprises and Programs. No embeds or share widgets. | Same. |

`node scripts/check-links.mjs --hosts` prints every outside host and how many links go to it.

## Old links and redirects

The map is `docs/url-map.csv`: 39 rows. All 38 addresses from your sitemap are `kept`, and `/get-help` is `new`. Nothing redirects, and nothing lands on the home page.

- Your Webflow site writes every address without a trailing slash, and so does this one. The exact old path answers 200 with no redirect. The same path with a slash added answers one 308 to it.
- The mixed shapes stay as they are: `/volunteer-and-careers` with its children under `/volunteer-careers/`, and `/donate` at the root beside `/support-us/`.
- To move a page later: change its row in `docs/url-map.csv` to `301` with a target, run `pnpm redirects`, deploy, then run the check.
- The last check is in `docs/redirect-check.md`: 39 of 39 answer 200 at the exact path, and 38 of 38 slash forms take one hop.

## Domain and search

The demo is noindexed two ways: a `noindex, nofollow` meta tag on every page, and an `X-Robots-Tag: noindex, nofollow` header on every response this site makes on `*.vercel.app`, `lapuente.elf.rolln.ai`, and any host that is not lapuentehome.org. `node scripts/check-redirects.mjs` asks for every page, every slash form, and a made-up address, and fails if either word is missing from one. Every page also carries the "About this preview" note.

Three answers come from Vercel before the site is reached, so the site's header rules do not apply to them. None of them serves a page:

- The plain `http://` address answers with a 308 redirect to `https://` and no robots header.
- A request Vercel blocks outright, the editor's source map at `/admin/decap/decap-cms.js.map`, answers 403 with `noindex` alone. The block stays.
- A single deployment's own long address (`elf-lapuente-…-rolln.vercel.app`) answers with Vercel's team sign-in and `noindex` alone.

Each page has its own title and description, a canonical link, and a place in the sitemap at `/sitemap-index.xml`. Every page carries NGO structured data with the name, address, phone, and social links shown on the page. There are ten 1200 by 630 share images, each one of your photos with real faces and your logo in a corner clear of them: the default, Volunteer, Events, About, Support, Programs, and one each for Community Shelter, the Food Bank Network, Crisis Prevention, and Street Outreach. The favicons are the house from your logo.

## Brand rationale

- **Type.** Bitter for headings, a sturdy slab serif that reads like a painted sign. Work Sans for everything else, at 18px or more on phones. Both are self-hosted with their OFL licenses in `public/fonts/`. Both came with the approved concept.
- **Color.** Your palette, each color with one job (`src/styles/tokens.css`). Linen is the page. Brown is text, the signboard, photo frames, and the footer. Red is every Donate button, text links, and the thin marks that go with them (the underline of a phone number and the edge of a quote). On the brown and green grounds a Donate button has a light edge, because red is close to them in tone. Gold is the Call button, the other buttons on a signboard, the wreath, and the sun, and it carries brown text only. Deep pesto (`#525825`) is the gift band. Smoky purple is the volunteer band. Nothing relies on color alone: links are underlined, the gift amounts are plain rows, and a past event says so in words. The palette was checked with color-vision simulations, in forced colors, and with "more contrast" on.
- **Layout.** One container and one twelve-column grid on every page. The home page opens on a brown signboard, the way a porch sign would: the headline, the Shelter's address and meal times, the Shelter phone, and Get help. Then the four urgent programs as rows, each under its own name with its phone number, your story, the programs, the gift band, and the volunteer band. Inner pages keep the system: a signboard that is only as tall as its words, with the page's title and its one or two actions (the Shelter's number on Programs, the next event on Events, the program's seal, hours, and phone on a program page), then sections with the heading in the first columns and the words beside it at one reading measure. On a wide screen a section's heading stays beside its words while they scroll, so a heading never sits alone.
- **Motion.** Two, both on the home page, both tied to the scroll: the first screen shows the whole gold sun over the ridge, and it sinks behind the valley as that screen scrolls away, and two flowering stems grow beside the volunteer invitation. They are CSS only, run only where the browser supports scroll timelines and the visitor has not asked for less motion, and otherwise stand still.
- **Which concept gave what.** The base is the Gemini concept, "The Welcome Sign": the signboard, the linen and brown ground, Bitter and Work Sans, the help rows, the bands, and the page order. From the GPT concept came the illustration and motion only: the valley drawing, the gold sun, the flowering stems and the wreath around the round photo, the cut-out harvest crew on the truck, the paper grain, one sprig, and the two scroll motions. The Gemini concept's own three motions are gone. GPT's layout, type, accordion, headline, and staff cut-out were not used.
- **Style board.** There is no shared style-board folder in this branch, so nothing was borrowed from one. The ideas carried over from earlier Elf Days sites are "one color, one job" and "one motion that means something".

## Suggested edits

Places where your pages disagree, read oddly, or look out of date. I kept your words as written and changed nothing below except where noted. Each one is your call.

- **Alamosa Food Bank hours.** The top of the Food Bank page says "M-F: 12am - 4pm". The pantry list says "Monday–Friday, 12pm–4pm". The site shows the pantry list's wording everywhere. The first is almost certainly a typo for 12pm.
- **15 pantries.** Your pages say 15 pantries in several places. The list on the Food Bank page holds 14 towns. The site shows your "15" as written and lists the 14.
- **ReThreads hours.** The box at the top says "M-Th: 9:00am - 1:00pm" and "Sat: 10:00am-12:00pm". The answer under "When is ReThreads open?" says "Tuesday - Saturday: 10 AM–2 PM". The donations paragraph says Rainbow's End takes donations "Monday through Saturday, from 10am to 3pm". The page shows each where you have it, and Get help shows the top box.
- **"spectific"** on Donate ("You can support a spectific program"). Quoted as written.
- **"passsions"** on Support Us ("aligns with your passsions and interests"). Quoted as written.
- **"How does Crisis Prevention meed needs?"** on Crisis Prevention. Quoted as written.
- **"administrativehours"** on the Food Bank page. Quoted as written.
- **"Homecooked" and "Home-cooked"** both appear on the Shelter page. Each is shown as you wrote it.
- **"programs assist"** in your home page's search description ("La Puente's network of programs assist"). This site's home description does not use that sentence.
- **Punctuation.** Fourteen of your lines held an em dash or a spaced dash. Each became a comma, a semicolon, a colon, a period, or "to", and nothing else in the line changed. `docs/copy-changes.md` lists every one, before and after.
- **Sentences that pointed at something below.** These are cut, because the forms and covers they point at are links here: "Reach out to us using the form below." (Crisis Prevention), "Use the form below to contribute to our gift fund!" (Christmas Party), "(using the form below)" (Thanksgiving Box Drive), "Individual tickets can be purchased below!" (Share the Magic), "Click on the cover image to view a digital copy. Or sign up below to join our mailing list to receive a physical copy in your mailbox!" (Voice of La Puente), and "Try our interactive food bank map! Click on a location to find their address & contact information." (Food Bank).
- **The Legacy Fund video sentence** is left out (see the table above).
- **Working labels.** Every heading and label on the site is now in your words, except a few a visitor needs that your site has no words for: "Get help" (the new page's name), "Call Shelter" in the phone header, "Past Events", "This event has passed.", "No upcoming events are listed right now.", "Write to us on lapuentehome.org", "Submit a request on lapuentehome.org", "Play video", "Watch on YouTube", "The video plays from YouTube.", the Little Green Light line on Donate, "Page not found" and "We couldn’t find that page.", and the photo descriptions. `docs/labels-ok.txt` gives the reason for each. Seven descriptions for search engines are put together from each page's own sentences, because they are not your own description word for word: Volunteer & Careers, Programs, In-Kind Donations, Tax Credits, Legacy Fund, AmeriCorps Application, and Apply to Another Host Site.
- **Event pages.** All seven are 2026 events and six have passed. They stay at their addresses, marked past. Next year, edit each one's dates and words in the editor and it becomes upcoming again.

### Headings changed to your words

The approved concept came with headings of its own. Each is now yours, found in the crawl of your site (`docs/crawl/`). `node scripts/check-labels.mjs` finds any that are not.

| Was | Now | Where |
| --- | --- | --- |
| Get help today | Need services? | Home |
| A safe bed or hot meal | Community Shelter | Home, Get help |
| Groceries for your household; Find a Food Bank | Food Bank Network of the SLV | Home, Get help |
| Rent, utility, or heating help; Rent, utility, energy, medical, and crisis expenses | Crisis Prevention | Home, Get help |
| Supplies on the street; Survival Support | Street Outreach | Home, Get help |
| A safe place to sleep and meals | Community Shelter | Get help |
| Clothes, shoes, home-goods, and toiletries | ReThreads | Get help |
| Supportive Housing and Family Development Services | Adelante Family Resource Center | Get help |
| Summer & After School Program | PALS Children's Program | Get help |
| All 15 pantries | Find a Food Bank | Home |
| Our 44-year story | Who We Are | Home |
| Beyond emergency help | La Puente's Family of Programs | Home |
| Adelante; VEGI; Milagros and Rainbow's End | Each program's full name | Home |
| All nine programs; All programs | Our Programs | Home, Get help, footer |
| Your gift meets an immediate need | Your support changes everything | Home |
| A good place to start | Removed, with its gold mark | Home |
| Give a gift | Donate | Home |
| Serve alongside your neighbors | Join a community that serves with purpose | Home |
| Event details (the strip's link) | Learn More | Home |
| Event details (the heading) | Removed. "Questions?" now heads the contact beside the text. | Event pages |
| Get help by need | Get help | Home, footer |
| Contact and leadership | Contact Us | Footer |
| Open the application; Open the AmeriCorps application | Apply; Apply to serve with AmeriCorps | AmeriCorps |
| Open the host site application | Apply to be a Host Site Member | Host site application |
| Job Openings on Indeed | Job Openings | Careers |
| Learn more about the San Luis Valley | Learn More | Careers |
| Volunteer with La Puente | Volunteer | Program pages |
| City Market Community Rewards | City Market | Donate |
| Donate to the Thanksgiving Box Drive | Financially support this event | Thanksgiving Box Drive |

Two headings that repeated their page's title ("Legacy Fund" and "Colorado Tax Credits") and three small labels that repeated the heading above them ("HCTC", "CCTC", and "Careers") are gone.

## Judgment calls

- **Home page length.** 435 visible words in the page itself, 572 with the header, the footer, and the preview note. To get there the event strip shows a title and a date with no summary, and several rows were shortened by cutting words, never by rewriting.
- **One photo beside the signboard.** A page with a single photo sets it beside the signboard instead of as a wide strip above it, so no face is cropped. The signboard is only as tall as its words, so it is sometimes shorter than the photo. A page with two photos sets them above.
- **The history photo** of Sister Lobato sits small inside the 1980s entry of the timeline, not at the top of Who We Are.
- **The timeline** is an ordered list of decades with its text in reading order. It is not a slider.
- **Section headings stay beside their words** on wide screens, so no heading is left alone above empty space.
- **Social Enterprises has no seal** in the program list, because your site has none for it.
- **No food bank map.** Your page has an interactive map. It is not rebuilt: it would be a live embed from another service, the crawl held no address for it, and the list says everything the map did in a form a phone and a screen reader can use.
- **Get help is a new address.** It is in the URL map as `new`. Its words are your program pages' words, and each row links to the part of the program page it came from.
- **Phones on a phone.** Below 1080px the header stays in view with three buttons: Call Shelter, Get help, and Donate. On a phone the logo and the menu scroll away and the buttons stay. The Shelter number is also a large tappable link in the footer of every page.
- **Program photos.** Each program page opens on its own people, with the seal small beside its name. ReThreads and Street Outreach have fewer photos that work large, so each opens on one.
- **The editor on the demo is public, on purpose.** Days 11, 13, and 14 made the same choice. Anyone can open `/admin` on the demo, and nobody can sign in or save there. "Own the CMS and auth" says what to do before real editing is on.
- **Astro builds in server mode** because of the two sign-in functions. Every page is still a static file.
- **The Vercel project's Node setting** was changed from 26 to 24 to match `package.json` and the brief.
- **Color-vision checks** were done with simulated screenshots (deuteranopia and achromatopsia) and forced colors, reviewed by eye. They are not automated.
- **Forms on your own domain** stay as links until you connect a form service, so no form posts to a service nobody has set up.
- **Lighthouse, mobile, on the first build, before the review fixes (December 15, 2026).** Home: performance 99, accessibility 100, best practices 100. Get help and the Food Bank page: 100, 100, and 100. SEO reads 69 on all three for one reason, the noindex tag the demo must carry. It clears at cutover.
- **Not done:** sign-in has never run against GitHub, and `check-cms --browser` was not run. Nothing was sent to La Puente. No form was submitted anywhere.

## Before and after

Screenshots of the previous site belong in the Elf Days hub repo, taken by the hub owner. This build's own screenshots were for checking only and are not in the repo.
