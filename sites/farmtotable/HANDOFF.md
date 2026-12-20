# Handoff: Colorado Farm to Table

This is a rebuild of [coloradofarmtotable.org](https://www.coloradofarmtotable.org/) for Colorado Farm to Table in Salida. It is Day 20 of [Elf Days](https://elf.rolln.ai/), a series of sites built as gifts for Colorado nonprofits. It uses your words, your photos, and your facts as they stood on December 20, 2026.

## What you received

- **The preview:** https://farmtotable.elf.rolln.ai/. Search engines are told to stay away from it, and every page says it is a volunteer-built concept, not your official site.
- **112 pages, 111 of them at their old Wix addresses:**
  - the home page, About, Our impact, Partners, Team, Contact, Volunteer (in English and Spanish), Colorado Gives Day, and the other pages from your menu;
  - the blog, its 11 categories, 3 of its tags, and all 32 posts;
  - the Newsletter articles archive and its 47 articles, recipes, and committee pages;
  - one new page, `/events`, which lists events from the editor and hides each one when it ends.
- **Your three annual reports** (2022, 2023, and 2024), as PDFs at their old `/_files/ugd/` addresses. The five Form 990s and the board application PDF are withheld (see "Privacy notice for CFTT" and "The PDFs").
- **Every old address has an answer.** Ten redirect (301) to the page that now carries them, and seventeen answer "gone" (410), six of them the withheld PDFs. `docs/url-map.csv` has all 142 rows, each with its reason.
- **An editor** for what changes during the year:
  - the home page and the tractor campaign;
  - posts and newsletter articles;
  - events;
  - volunteer information;
  - the team and board;
  - partners and contributors;
  - giving and annual reports;
  - equipment for sale;
  - your contact details and the footer.
- **No trackers, no pop-ups, no forms, and nothing embedded from another site.**

## Run it locally

```
fnm use                # Node 24, from .node-version
corepack enable        # pnpm 10.28.2, from package.json
pnpm install
pnpm dev               # http://localhost:4321
pnpm build             # the checks, then the site, then more checks
pnpm serve             # serves the built site at http://localhost:41162
```

`pnpm build` stops at the first failure:

| Check | What it guards | Last result |
| --- | --- | --- |
| `check-secrets` | No auto-login link, session token, Google Maps key, Mailchimp or ad click id (`mc_cid`, `mc_eid`, `fbclid`, `gclid`, and the like, also nested and encoded), or Facebook link wrapper (`l.facebook.com/l.php`) in `docs/`, `src/`, or `public/` | 6,982 addresses in 409 files, none flagged |
| `contrast` | The five color tokens and every pair on every ground: 4.5 to 1 for words, 3 to 1 for buttons and the focus ring. White never goes on corn or the action orange | 15 pairs pass |
| `check-uploads` | Editors can upload images only, and `public/_files/` holds PDFs only | 66 files |
| `check-pdfs` | Every PDF in `public/` is on `scripts/pdf-approved.json` by SHA-256 at its own path, with who reviewed its contents and what they found, and none holds Form 990, Schedule B, or Form 8879-EO text (in its bytes, its compressed streams, or its extracted text). It tries itself on made-up filings first | 3 annual reports pass; the self-test refuses 4 filings, an unlisted file, a moved file, and an unsigned approval |
| `check-guards` | Hostile cases against the link rules (including each placed body link inside the page's main content), the text formatter, editor sign-in (against a stand-in for GitHub), and the release script (its settings pull runs in a throwaway folder). Donate, the tractor campaign, Harvest Circle, and volunteer sign-up can't be swapped, changed, or dropped | 512 cases pass |
| `check-vendor` | The editor's files are the published Decap CMS 3.18.0, byte for byte | 98 files |
| `check-map` | The URL map, the pages, and the routes agree, with no address listed twice | 142 rows: 114 kept, 1 new, 10 redirected, 17 gone |
| `check-words` | Every line of text against the saved copy of your old site (`docs/crawl/`). A line that differs must be listed in `docs/words-ok.txt`, with its reason | 976 lines, 0 problems |
| `check-paragraphs` | No sentence is split into two paragraphs (a line break in your Wix text is not a paragraph). Poems and lettered steps keep their lines | 96 files, 0 problems |
| `og --check` | Every post whose cover is 1,200 pixels or wider has its own share card | 4 of 4 |
| `copy-check` | No em dash, spaced en dash, or hyphen set as a dash, and Oxford commas. Your own sentences that keep an em or en dash are listed in `docs/copy-check-ok.txt`, word for word, and each must still be on a page | 114 pages, 0 findings |
| `check-legal` | "Colorado Farm To Table is a 501 (c)(3) non-profit recognized by the IRS. Federal Tax ID: 20-4006105." and the footer's address, phone, and email, word for word on every page | 114 pages, 0 problems |
| `check-labels` | Every heading, link, and button is in your words, or is listed with a reason in `docs/labels-ok.txt` | 4,406 labels, 0 problems |
| `check-links` | Every link on every built page. Every Donate goes to general giving, every Donate Now to the tractor campaign, Harvest Circle to the organization page, and Apply Here to ChaffeeVolunteers.org. The header's Volunteer goes to `/volunteer` on every page. Each placed body link must sit in the page's main content, and removing any one of them must fail. Every email link is one coloradofarmtotable.org mailbox. Every phone number is a `tel:` link. No link to a page that answers 410 | 4,389 internal links and 1,415 outside addresses on 114 pages, 16 placed body links each caught when removed, 0 problems |
| `check-cms` | The editor has a field for everything in the content, its tab says "Colorado Farm to Table content editor," and no other organization's name is in the output | 110 files, 0 problems |
| `words` | The home page stays under 450 visible words | 420 (header 11, main 273, footer 136) |

These run against a served copy (`pnpm serve` in another terminal) in Chrome, through Playwright. `pnpm check:browser` runs them all:

| Check | What it guards | Last result |
| --- | --- | --- |
| `check:motion` | The print pass runs only on the home page's tractor and transplanting photos, never on a page head, and no photo in the top half of a first screen starts in halftone. No CSS ties a pass to page scroll (`scroll()`). It follows the photo into view and finishes, and with reduced motion or forced colors the photos are simply in color. Nothing else on any page moves | 252 checks pass |
| `check:figures` | No stat strip: no run of three or more big-number figures (32 pixels and up) with fewer than 25 words between them, on any page at 1440 and 390. It tries itself on a made-up ledger first | 224 page views pass |
| `check:sizes` | No photo is drawn wider than its file, on any page at 1440 and 390 | 224 page views pass |
| `check:faces` | No text sits over any photo's visible area, at 1440, 1024, 768, and 390, at the top and after a scroll, on every page and the 404 | 620 photo views on 113 pages pass |
| `check:overlap` | No photo or halftone makes text hard to read | 26,199 lines on 113 pages at 6 widths pass |
| `check:dates` | An event leaves `/events` when it ends, Salida time, with no rebuild, and the empty line takes its place. The phone menu opens, closes on Escape, and returns focus, and works with no script | 29 checks pass |
| `check:call` | Donate and Volunteer are on screen and pressable at every scroll stop on every page | 3,794 stops on 113 pages at 4 widths pass |
| `check:edges` | Everything lines up on the twelve-column grid, never wider than 1,560 pixels | 10,076 items on 112 pages pass |
| `check:overflow` | Nothing runs off the page, also with WCAG text spacing | 112 pages at 5 widths pass |
| `check:type` | No text under 17 pixels on a phone, and no number or phone number broken across two lines | 3,065 numbers on 113 pages pass |
| `check:focus` | Every link and button shows the focus ring, is on screen when the keyboard reaches it, and is at least 48 pixels tall | 8,573 stops pass |
| `check:headings` | Headings sit with their own words, one h1 per page, and no skipped levels | 1,374 headings pass |
| `check:lines` | A link inside a sentence stays a word in the line, an arrow stays beside its last word, and no heading sits inside a list | 2,350 links and 575 arrows pass |
| `check:modes` | Text still reads at AA with protanopia, deuteranopia, tritanopia, and no color. In forced colors, buttons keep borders. With more contrast, buttons get a solid outline and lines darken | 168 text pairs pass |
| `check:axe` | axe-core accessibility rules | 0 problems on 113 pages at 390 and 1440 pixels |
| `check:redirects` | Every old address answers as the map says, live. The five withheld Form 990 addresses must answer the firewall's 403 (see "The PDFs") | 142 of 142 rows pass on December 20, 2026, with no chains: 115 at their exact path, 10 one-hop 301s, 12 site 410s, and the 5 withheld Form 990s at the firewall's 403. All 284 of the site's own answers carry `noindex, nofollow`, and all 3 PDFs get one sandboxed policy (`docs/redirect-check.md`) |

Lighthouse 12.8.2, mobile, on the live preview, December 20, 2026, before the review fixes (not rerun since):

- **Pages:** the home page, About, Volunteer, Team, and T.J.'s tractor letter.
- **Scores:** 100 for performance, accessibility, and best practices on all five.
- **SEO:** 69, only because of `is-crawlable`. The preview asks search engines not to index it, on purpose.

## Edit content

The editor is at `/admin`. On the preview it opens so you can look, but sign-in is off and nothing can be saved. On your own domain, with sign-in set up (see "Own the CMS and auth"), an edit becomes a draft, then a review, then a published page.

| In the editor | What it holds |
| --- | --- |
| **Pages** (10) | About, Volunteer, the Spanish volunteer page, Harvest Circle (members and partners), Contact, Current openings, the board application, the Earth to Table 2025 recap, the newsletter sign-up page, and the old PayPal page. Each has a head ground (corn, paper, dirt, or ink), a photo and where its crop keeps its subject, links under the head, and the text |
| **Blog posts** (32) | Title, date, category, tags, author, cover photo and where its crop keeps its subject, and text. A cover that stands upright or is under 1,300 pixels wide is shown whole beside the title, never cut to the wide band |
| **Newsletter articles and committees** (47) | Title, date, kind (article, issue, recipe, or committee), an issue's contents in order, a dated note for an out-of-date page with where to go instead, and text |
| **Events** (2) | Title, start and end in Salida time, place, a link, and text. An event leaves `/events` by itself when it ends, with no rebuild. When none are left, the page says "No upcoming events." Both events here (Earth to Table 2025 and the 2024 gleaning day) have passed |
| **Team and board** (9) | Name, role, group (staff or board), photo, and bio |
| **Settings** (10) | Contacts and the footer, the home page's words, the tractor campaign (heading, goal, letter link, gift levels, and button), giving (the gift sizes as you wrote them, Harvest Circle, and the mailing address for checks), volunteer information (the season, shift times, what to bring, the sign-up link, and the Spanish page), the impact page, partners and contributors, annual reports by year, equipment for sale, and the blog's categories |

Some things to know:

- **A phone number, the email, or the address** changes once, in Settings, Contacts and footer.
- **Donate goes two ways.** Every "Donate" goes to general giving, https://www.coloradogives.org/donate/ColoradoFarmtoTable. The tractor appeal's "Donate Now" goes to the campaign, https://www.coloradogives.org/story/0w7lze. "Become a Member or Partner" (Harvest Circle) goes to your Colorado Gives organization page, and "Apply Here" to your ChaffeeVolunteers.org agency page. All four are pinned in `src/lib/link-hosts.json`. In a page, write `pinned:donate`, `pinned:campaign`, `pinned:organization`, or `pinned:volunteer`. An editor can't point those words anywhere else, and a swap, a changed path, or a missing link stops the build. Change them in a reviewed commit.
- **When the tractor campaign ends,** change the campaign in Settings, and the home page's second band and the Colorado Gives Day page follow. The campaign's address is pinned, so a new one needs a reviewed commit to `link-hosts.json`.
- **Three links go to your live pages,** because those pages hold forms this preview does not copy: the newsletter sign-up, the contact form, and the board application form. Each address is in `src/lib/link-hosts.json`, under `fixed`, with the one page it belongs on.
- **An email link** is one address at coloradofarmtotable.org, with at most a subject.
- **Any other outside link** must be on a host listed in `src/lib/link-hosts.json`. The build message names the page and the address.
- **The split headline** (two lines of Anton around the photo) is allowed on the Volunteer page and the tractor campaign only, so it stays the home page's moment.

## Deploy

The preview is the Vercel project `elf-farmtotable` (team rolln). It has no Git connection. One command, run in `sites/farmtotable/`, deploys it:

```
node scripts/release.mjs
```

It deploys only a clean tree whose commit is already pushed. It refuses to start if the folder is linked to any project but the one in `scripts/release-target.json`, or if the Node versions disagree. Then it runs `vercel build --prod` and `vercel deploy --prebuilt --prod`, and reads the deployment record back to confirm the project and the commit.

The headers and routes are in `routing.json`, not `vercel.json`. `pnpm build` writes them into the finished output: headers first, then the nine redirects, then the eleven "gone" answers. Keep new rules out of `vercel.json`, because Vercel would put them ahead of these.

Link the folder once before the first release: `vercel link --yes --project elf-farmtotable --scope rolln`, in `sites/farmtotable/`. Never link `gallery/`, which belongs to the concepts project (`elf-farmtotable-concepts`). The release script pulls the production settings in a throwaway folder outside the site, copies back only `.vercel/project.json`, and deletes the folder even when the pull fails. It refuses to start if a `.env` file (other than `.env.example`) is already in the site folder or `.vercel/`.

After each deploy:

```
curl -sI https://farmtotable.elf.rolln.ai/ | grep -i x-robots-tag
node scripts/check-redirects.mjs https://farmtotable.elf.rolln.ai
```

The second asks for every old address, with a short pause between each, and writes `docs/redirect-check.md`. Commit it. It asks for the five withheld Form 990 addresses with `HEAD` only and expects 403 from the Vercel firewall rule "Block Form 990 PDFs (donor and e-file data)" on project `elf-farmtotable`, which answers before the site's own 410. If one of them ever answers 200, it stops at once. Leave that rule in place on every host the site is served from, and copy it to your own Vercel project before you deploy there.

On your own Vercel account:

1. Put your project and team IDs in `scripts/release-target.json`.
2. Import the repository and set the root directory to this folder.
3. Leave the build command as it is.

Settings, all optional (`.env.example`):

| Variable | What it does |
| --- | --- |
| `SITE_URL` | The public address, for canonical links, the sitemap, and share images. Set it to `https://www.coloradofarmtotable.org` at cutover |
| `INDEXABLE` | `1` only on your own domain. It removes the noindex tag and the "About this preview" note |
| `CMS_REPO`, `CMS_BRANCH`, `CMS_PATH_PREFIX` | The GitHub repository, branch, and folder the editor writes to |
| `CMS_SIGN_IN` | `1` turns editor sign-in on |
| `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | Your GitHub App's values. Set them in Vercel, never in the repository |

## Own the CMS and auth

Nothing here depends on rolln or Elf Days once you take it.

1. **Copy this folder into a repository in a GitHub organization you own.** Use a private one if drafts should stay private.
2. **Create a GitHub App in that organization** with read and write access to Contents and Pull requests, and nothing else. Set its callback URL to exactly `https://www.coloradofarmtotable.org/api/callback`, with no slash at the end. A classic OAuth app does not work here, on purpose: its token could reach every public repository an editor can write to.
3. **Install it on that one repository.** The site refuses an editor whose sign-in reaches any other.
4. **In Vercel,** set:
   - `CMS_REPO` to `your-org/your-repo`;
   - `CMS_SIGN_IN` to `1`;
   - the App's client ID and a client secret.
5. **Who can edit** is whoever can write to the repository. Ask each editor to turn on two-factor sign-in. Protect the main branch so a second person approves each change.
6. **Protect the editor's pages on your own domain before real editing starts.** Cover `/admin` and everything under it with a firewall rule, or with a Vercel plan whose protection covers production domains. Then check that a signed-out visitor is refused.
7. **Keep previews private.** Turn on Deployment Protection for preview deployments, since each draft can get an address of its own.
8. **Test the first sign-in.** Sign-in has never run against GitHub, because the preview has no App and no repository.

Sign-in refuses to run on `*.elf.rolln.ai` and `*.vercel.app`. Until `CMS_REPO` is set, the editor points at a placeholder.

## Maintain the site

- **Add events as they are set.** Past ones leave by themselves. On December 20, 2026, both events (Earth to Table, June 5, 2025, and the 2024 gleaning day) had passed, so `/events` shows its empty line. No 2026 or 2027 date was invented.
- **Update the volunteer season** in Settings each spring. The home page and the Volunteer page read it from there.
- **New posts** go in Blog posts, with a category. A category page lists its posts by itself.
- Run `pnpm outdated` and `pnpm audit` every few months. Every version is exact, so nothing changes until you choose. Decap CMS is copied into `public/admin/decap/`, so `pnpm audit` does not cover it.
- Share images are drawn by `node scripts/og.mjs` from your own photos, over a corn band with your seal, with no text over the photo. Run it again after adding a post with a cover 1,200 pixels or wider; the build says so if you forget. The icons, from your seal, are drawn by `node scripts/icons.mjs`.

## Removing noindex at cutover

Do these in order, before coloradofarmtotable.org points at this site.

1. **Give the Wix forms a new home.** This is the one that can break things. The preview sends people to your live site for the newsletter sign-up, the contact form, and the board application. Once your domain is this site, those links would lead back to the page they are on. The next section says what each needs.
2. **Set `SITE_URL=https://www.coloradofarmtotable.org` and `INDEXABLE=1`** in Vercel. The `X-Robots-Tag` header switches itself off on your domain.
3. **Take `check-words` and `check-labels` out of `pnpm build`** in `package.json`. They hold each page to what your site said on December 20, 2026, so they would stop your own new words. Keep `check-legal`.
4. **Point both hostnames at Vercel,** with `www` as the main address, as it is today, and the bare domain sending visitors to it in one step.
5. **Run the check:** `node scripts/check-redirects.mjs https://www.coloradofarmtotable.org`.
6. **Submit `/sitemap-index.xml`** in Google Search Console.
7. **Set up editor sign-in,** with `/admin` protected first.

### What the preview does differently, on purpose

- **The editor's shell is public.** Anyone can open `/admin` on the preview, with its settings file and its script, so you can look. Sign-in is off, both sign-in addresses answer 503, and nothing can be saved.
- **Every answer from this site carries `noindex, nofollow`,** including the 404, the redirects, the 410s, and the redirect that takes a slash off an address.
- **`?date=2027-03-14`** on a preview address shows the site as it will look on that day, so you can watch an event leave. It does nothing on your own domain.
- **A single deployment's own long address** (`elf-farmtotable-...-rolln.vercel.app`) shows Vercel's team sign-in. That is Vercel's page, not this site's.
- **Two edge answers are Vercel's, not the site's, and carry less than `noindex, nofollow`:** the `http://` to `https://` upgrade (a 308 with no robots header at all) and the blocked answer for a source map address (`noindex` only). Neither serves any of the site's content, and the build writes no source maps. The five withheld Form 990 addresses also answer with the firewall's 403, which has no robots header (security review S9).

## Forms, embeds, and outside links

Nothing on the preview posts anywhere, and nothing from another site is embedded.

| On coloradofarmtotable.org | Here | At cutover |
| --- | --- | --- |
| Donate (header, menu, Colorado Gives Day) | Every Donate goes to https://www.coloradogives.org/donate/ColoradoFarmtoTable, pinned. Donate is in the header at every width and every scroll position | Nothing to do |
| Colorado Gives widget (`/colorado-gives-day`) | A Donate link to the same general giving page. The gift sizes stay as you wrote them | Nothing to do |
| The tractor campaign | "Donate Now" on the home page's tractor band and on T.J.'s letter goes to https://www.coloradogives.org/story/0w7lze, pinned. The expired match lines ($1M+ Incentive Fund, the monthly match) are gone | When the campaign ends, change it in Settings |
| Harvest Circle ("Become a Member or Partner") | Your Colorado Gives organization page, as on the live site | Nothing to do |
| PayPal button page (`/don-329861`) | Kept, with its "Click here to donate using ColoradoGives" link to general giving. The PayPal button is not copied | Close the PayPal button if it is no longer used |
| Volunteer sign-up | "Apply Here" goes to https://www.chaffeevolunteers.org/agency/detail/?agency_id=121250, pinned, with the email and phone your pages give. The header's Volunteer goes to this site's own `/volunteer` page, which holds the season, the hours, and Apply Here; `check-links` holds it there on every page | Nothing to do |
| Newsletter sign-up (Mailchimp embed) | `/newsletter-signup` links to your live sign-up page | A sign-up you own, then its address in `src/lib/link-hosts.json`, under `fixed` |
| Contact form (Wix form) | `/contact` has your mailing address, phone, email, and social links on the left, and the farm and the greenhouse, each with its own directions, on the right. "Contact form" links to your live contact page. Our Partners ends with a link to it | A form you own, or drop the button and keep the email link |
| Board application form (Wix form) | `/board-application` keeps your words about the board, and "Apply" links to your live board page. The sentence that sends completed applications to a personal mailbox and the application PDF, which says the same, are withheld (see "Suggested edits") | A form you own, sent to a role inbox |
| Instagram feed (`/gallery`) | Your Instagram account, as a link | Nothing to do |
| Google Map (contact, footer) | A plain link to the farm on Google Maps | Nothing to do |
| Facebook Like box | Facebook, as a link, in the footer | Nothing to do |
| YouTube video (home) | "Watch video" links to it on YouTube | Nothing to do |
| Earth to Table 2025 tickets (ticketbud) | Not linked. The event is past, and `/earth-to-table-2025` redirects to its recap | Nothing to do |
| Annual reports | PDFs here, at their old addresses | Nothing to do |
| Form 990s | Withheld: not linked, and the five addresses answer 403 | Replace the packets on your own site (see "Privacy notice for CFTT") |
| Events (Wix events) | A dated list from the editor that hides each event when it ends | Nothing to do |
| Social | Facebook and Instagram in the footer | Nothing to do |
| Pop-ups and analytics | None | Add your own analytics if you want them |

### The PDFs

Each annual report was downloaded once from your site with a plain request and is served byte for byte at its old address:

| File | Address | Size | SHA-256 |
| --- | --- | --- | --- |
| 2024 Annual Report | `/_files/ugd/5c9309_ffb265bba8e14e36a9116e8dfaf66daa.pdf` | 9.0 MB | `dc3b72f42017df8fe536c26309788eabdfd2702eb8ffef1d77db26a9ba0202d2` |
| 2023 Annual Report | `/_files/ugd/5c9309_4729724d3df64facafee61edc3d5d8a3.pdf` | 12 MB | `627d01a6ed2be718e5fce62664b77a8c8313399cc5f3fea573afc69e77ef207e` |
| 2022 Annual Report | `/_files/ugd/5c9309_cfaa9b3aec6b4c3b953df433add92c51.pdf` | 18 MB | `3eadd0fa794b609a81ce7a1b2690022bf76b0f351d07b22528e831e274edbe71` |

All three were read for signature pages, e-file PINs, tax forms, and donor addresses before they stayed. None has a signature page, a PIN, or any Form 990, Schedule B, or Form 8879-EO page. Donors appear by name only, as thanks, with no address or gift amount. The only address, mailbox, and phone in them are CFTT's own. The result is recorded beside each file's hash in `scripts/pdf-approved.json`, and `check-pdfs` refuses any PDF that isn't listed there or holds tax-form text.

Withheld, answering "gone" or the firewall's 403 instead:

- **The five Form 990 packets (2020 to 2024).** Each includes e-file signature authorization details, contributor names and addresses with gift amounts on Schedule B, or both. They are not linked anywhere on this site, they are not in its files or its history, and their five addresses answer 403 from a Vercel firewall rule, which comes before the site's own 410. `docs/url-map.csv` marks them "withheld: the filing includes e-file authorization and contributor details; CFTT to supply public-inspection copies." See "Privacy notice for CFTT."
- **The board application PDF** (`/_files/ugd/5c9309_0795c35dcabb4ad5b5da6673d57e86b4.pdf`) answers 410. It tells applicants to send their completed form to a personal mailbox. `/board-application` links your own board page instead.

The LEARN MORE and sponsorship PDFs linked from the Earth to Table pages were not fetched, since the event is past.

## Old links and redirects

`docs/url-map.csv` has every old address. Change it there. The build stops if the map, the pages, and the routes disagree.

- **Every kept page is at its old address,** with no redirect. Wix writes addresses with no slash at the end, and so does this site. An address typed with a slash takes one redirect to the right one.
- **Redirected (301), one step each:**
  - `/copy-of-colorado-farm-to-table-impact` to `/impact`, a Wix copy;
  - `/creative-corner-1` to `/creative-corner`, a Wix copy;
  - `/for-sale` and `/items` to `/equipment-for-sale`, Wix copies of the same listing;
  - `/earth-to-table-2025` to `/earth-to-table-2025-recap`, since the event is past;
  - `/colorado-gives-2025` to `/colorado-gives-day`, since the 2025 page was a head and one button with no words of its own;
  - four blog tags (`colorado-farm-to-table`, `colorado-gives-day`, `massey-ferguson-m-series`, and `tj-mcdaniel`) to the Colorado Gives category, which holds exactly the same two posts. The other three tags keep their own pages.
- **Gone (410):**
  - `/2024-info-brochure`, `/appreciation-brunch`, `/southwestern-corn-salad`, and `/steak-tacos-with-cabbage`, which are only pictures of a brochure, a flyer, or a recipe card;
  - `/cftt-seeks-executive-director` and `/jobopenings`, filled job postings;
  - `/general-7`, an untouched Wix template;
  - four `/profile/...` Wix member pages;
  - the five Form 990 packets and the board application PDF, withheld (see "The PDFs"). The 990 addresses answer the firewall's 403 before the site's 410 can.
- **Kept with a dated note:** `/volunteers-needed-today`, a June 2023 shift list, opens with "From June 2023. These shifts have passed, and the sign-up links are gone." under its title, followed by a link to "How to Volunteer with CFTT."

## Brand rationale

Haydn looked at eight concepts on December 20, 2026 and chose GPT's round-two concept, "The Harvest Print" (`concepts/gpt-alt/`), and asked for it to be built out fully. This site is that concept, ported to every page. Nothing from the other concepts was added.

**The idea.** Your own page title, "Growing Healthy Food for Coloradans in Need," fills a corn-yellow poster, with the whole width of the Salida broccoli harvest between its two lines. Farther down, a halftone print gives way to the color of the old red tractor and the crew at the transplanter, the way a poster comes off a press. The closing band sets your tagline, "Grow More. Give More. Feed More."

**Type.** Anton, a heavy condensed poster face, takes the job your seal's blunt capitals do: it squeezes a long name into a small space. It is display only, for page titles and the tagline. Wix Madefor Display carries the name, the navigation, questions, and buttons, and Wix Madefor Text the prose. Both are the faces your Wix site already uses. All three are self-hosted with their SIL Open Font Licenses (`public/fonts/`). Body text is 18 pixels on phones and up to 20 on wide screens, with a measure of about 56 to 65 characters, and nothing on a phone is under 17. Phone numbers use tabular numerals.

**Color.** Five role tokens, each with one job, taken from your seal and the farm:

- corn, #E69805 (the poster ground and the volunteer title);
- ink, #0D2120 (words, dark buttons, and the reverse print);
- paper, #F0E4D8 (the light ground for stories);
- dirt, #923A22 (the tractor appeal and the dark button hover);
- action, #FFB84D (button fill on dark grounds).

White never sits on corn or the action orange, and every pair is checked in the build.

**Layout.** One wrapper and a twelve-column grid, at most 1,560 pixels wide, on every page. The long photographs run the full width of the grid. Stories use six columns of photo and five of words, with one column to breathe, and the photo sits at the top of its words. Inner pages keep the home page's order: an Anton page title on corn, paper, dirt, or ink; one wide photo from your own archive; the six-and-five story rows; and the corn tagline band before the footer. A head photo that stands upright or is under 1,300 pixels wide sits whole beside the title instead, and no photo anywhere is shown wider than its file: a photo under 800 pixels takes four columns beside its words. On a wide screen, text with no photo sits on the grid's middle eight columns. The blog, the team, the partners, the gallery (even rows: a very wide photo alone, the rest in pairs of one height), and the impact page each have a layout of their own drawn from those rows and the poster type, not rows of equal cards. Board members' names stay beside their long bios as you read.

**Motion.** One, the print pass, in CSS only. A five-pixel dot pattern over a single-color copy of the photo clears from the bottom up as the photo scrolls into view, and leaves it in full color. It runs on the home page's tractor and transplanting photos only. Every page head, the Volunteer and Colorado Gives Day heads included, opens in full color, so no face is ever under the dots when a page opens. The photos and words never move. With reduced motion, in forced colors, or in a browser without scroll timelines, the photos are simply in color.

**Share cards.** Each share image is one of your photos over a band of corn with your seal, cut by `node scripts/og.mjs`, with no words over the photo. A post whose cover is 1,200 pixels or wider shares its own cover. Every tab title ends "| Colorado Farm to Table."

## Privacy notice for CFTT

**Your own site, coloradofarmtotable.org/about, links the same five Form 990 packets (2020 to 2024) that this preview withheld.** They are complete, unredacted filings. Four include the completed e-file signature authorization (Form 8879-EO), with the officer's and the preparer's PIN fields filled in, and four include Schedule B, which pairs contributors' names and mailing addresses with their gift amounts. The packets are still public on your site today.

We recommend that you:

1. **Replace the five links on your About page with public-inspection copies.** The IRS's public-disclosure rules do not require you to show contributor names or addresses on Schedule B, and Form 8879-EO is not part of the public return. Your preparer can give you copies with both left out.
2. **Ask your preparer whether the exposed PINs need any action,** such as choosing new ones for future filings.
3. **Delete the old files from your Wix media library,** not only the links, since a file's address keeps working after its link is gone.

This preview does not quote any value from the filings, and the files are not in its repository or its history.

## Suggested edits

Your words are here as you wrote them. These are for you to decide.

### Privacy and contact

- **Your Form 990s.** coloradofarmtotable.org/about links five unredacted Form 990 packets with e-file PINs and donors' names and addresses. Replace them with public-inspection copies, with no Schedule B names or addresses and no Form 8879-EO, and ask your preparer whether the exposed PINs need action. See "Privacy notice for CFTT."
- **The board application** asks applicants to return it to a person's own mailbox, in the page's words and in the PDF. This site withholds both. Choose a role inbox (like the info@ address), or a form you own, and put the application back with it.

### Numbers that disagree

This site uses the newest figure in each page's own words, in sentences, with no stat strip: nine counties, 24 partners, about 100 volunteers, and 98,999 pounds in 2025, from "CFTT Celebrates 30 Years of Service." Pick one count for each and use it everywhere.

- **Counties:** "Distribution covers 8 Colorado counties" and "24 distribution partners located in 8 counties and 3 regions" (About, and "Doing What We Do Best") against "nine counties" (the 30 years post and two others).
- **Founding and nonprofit status:** 1996 (the home page's "Since 1996" and the 30 years post) and 2006 (the 501(c)(3)), against "Since its inception in 2005" (the Chamber's Nonprofit of the Quarter article) and "since we began tracking harvest yields in 2005."
- **Pounds given over the years:** "more than 2.6 million" ("Doing What We Do Best") against "nearly 2.8 million" (Nonprofit of the Quarter).
- **Food insecurity:** "1 in 7 people in Colorado" (About) and "1 in 7 Colorado children experience hunger" (Harvest Circle) against "1 in 8 Coloradans face food insecurity" (Harvest Circle).
- **T.J.'s history:** /team calls him "the second farmer in Colorado Farm to Table’s 25-year history," while the farm celebrated 30 years in 2026.
- **Partners:** the partners page lists 25 names, and other pages say 24 partners.

### Out of date or confusing

- **Our Impact's 2024 figures.** This site tells the 2025 season in your sentences, with one pound count (98,999 pounds in 2025). The 2024 impact list (pounds donated, the gain over 2023, servings, volunteer hours, and in-kind support) is left off, since the page set it as a row of figures and its numbers don't match the newer ones. Update /impact with the figures you want to stand by.
- **A photo that didn't come across.** "Colorado Gives Update" shows a photo of Laurie Kari and Betsy Dittenber on your site. It wasn't fetched for this build, so the article runs without it. "Click here for details," which on your site points to the SDCEA's own page, is cut here, since the saved copy of your site has no address for it.
- **"Since you’ve already signed up..."** on /volunteer comes before the sign-up link. Consider moving it after.
- **Laurie Kari** retired June 2 (/laurie-kari-announces-retirement), but /current-openings still names her, with her email address. This site shows Kelly Church as Executive Director, and Laurie as retired. Update /current-openings.
- **The tractor's model.** T.J.'s letter says "our Massey 856," and "Your Gift Gets Us Moving" is tagged Massey Ferguson M Series. The tractor in the letter's photo (`farmer-on-old-red-tractor.jpg`) is badged International. The letter is kept word for word here, and no caption, alt text, or heading near the photo names a model. Confirm which tractor is pictured.
- **Three names for one volunteer site:** ChaffeeVolunteers.org, Volunteers in Action, and viachaffee.org. This site links ChaffeeVolunteers.org. Use one name.
- **The board.** The committee pages list Lisa Siegfried as Board President, and the tribute says she retired from the Board, with Allison Groom as President. The board application on your site still sends completed forms to Lisa's own mailbox (withheld here; see "Privacy and contact"). Update the committee pages and the application.
- **Equipment for sale.** The listing is kept as written, with its prices ($750, $600 with hydraulics, and $600) and contact. Confirm the items are still for sale. The prices carry no currency note; add "USD" or a dollar note if buyers outside the US might see it. Which price goes with which item is not always clear from the page.
- **Wix copies.** `/copy-of-colorado-farm-to-table-impact`, `/creative-corner-1`, `/for-sale`, and `/items` are second copies of other pages. They redirect here. Remove them on Wix too.
- **The 2024 brochure, the appreciation brunch flyer, and two recipe cards** are pages that hold only a picture of text. A screen reader can't read them. They answer "gone" here. If you want them back, type out their words.

### Spelling and typing, left as you wrote it

- "CFFT" for CFTT (/about).
- "to continues its mission" (/about).
- "8:00-110:00 a.m" ("It's Harvest Time Again").
- "Dan Mackenben" in the team heading, against "Dan Mackeben" elsewhere and in the photo's file name.
- "T.J. McDaniels" in Kelly Church's bio (/team), against "T.J. McDaniel" everywhere else.
- "Para espanol haga clic aqui" (/volunteer), missing its accents ("Para español haga clic aquí").
- "Alimenta al Hamriento" on the Spanish volunteer page ("Hambriento"). It is kept in the page's lede.
- "a v ariety" ("The Importance of Pollinators"), with a space inside "variety."
- **The Spanish volunteer page** has no Spanish words for its button, its tab, its link to the English page, or its photo descriptions, so those stay in English and are marked as English for screen readers: "Apply Here," "Spanish language volunteer information," "How to Volunteer with CFTT," and the photo descriptions. Its short title, "Ser voluntario," is cut from your own first sentence there.
- "much-need": the brief listed this slip from your site's banner, but the saved copy of your site has only "much-needed," so there was nothing to keep or fix here.

### Text that was changed

`docs/copy-changes.md` lists every change: hyphens set as dashes rewritten as "to," a colon, or two lines; capitals set in sentence case; expired match lines removed; and a few headings and lists reshaped so they read in order.

## Judgment calls

**The concept**

- **The home page order** puts the corn tagline band right under the ink volunteering band, as the concept does. The house rule is no bright full-bleed band right under a dark one. The tagline band is flat corn, not a photo, and it is the concept's own close, so it stays.
- **The intro sentence.** The concept's intro combined two pages. It is now one sentence you wrote, cut but not reworded: "Colorado Farm to Table is a volunteer-powered nonprofit farm in Salida that grows fresh produce for distribution to food banks throughout Colorado."
- **Head photos** are in full color when a page opens. The print pass belongs only to photos that scroll into view from below.
- **Split headlines** are fitted to the measure from Anton's letter widths (`src/lib/anton.ts`), both lines at one size, the size at which the longer fills the measure, so "How to Volunteer" and "with CFTT" read as one title and Apply Here sits beside the second line, on the first screen at 1440 by 900 and 1280 by 720. A page title with one long word, like "Vermicomposting101," is fitted the same way.
- **Board names stay in view** beside long bios on wide screens, so no name sits alone over empty space.

**Words**

- **Your em and en dashes are kept** inside your own sentences, such as "zucchini—grown exclusively for the hungry" (About), word for word. All 41 are listed in `docs/copy-check-ok.txt`. Hyphens used as dashes (" - ") were rewritten, and each is listed in `docs/copy-changes.md`.
- **Labels with no source** on your site, such as "Skip to content," "A tractor for T.J.," "Watch video," and "Contact form," are in `docs/labels-ok.txt`, with a reason for each.
- **Five lines are not word for word,** each listed in `docs/words-ok.txt`: the newsletter page's heading, the dated note on the June 2023 shift page, the place line of the past gleaning day, and "Nearly 100 dedicated volunteers show up consistently...," a reword (it drops "Equally vital are the" and "who") so the home page's line stands alone. Our Impact quotes the same paragraph whole.
- **Line breaks in your Wix text** became paragraph breaks in the first build, which split sentences in "Meet TJ McDaniel," "Tips for Garden Harvesting," and "The Importance of Pollinators." The lines are joined again, with no word changed, and `check-paragraphs` keeps them that way. Poems and lettered steps keep their lines.
- **The home page** has 420 visible words: 273 in the main part (with the shift hours back in the volunteering band), 11 in the header, and 136 in the footer (the legal line, the contact details, and the preview note).

**Pages and photos**

- **Events are hidden when they end,** in the browser, Salida time. The built page also leaves out events already past on the day it was built.
- **The yellow-squash photo** is not used, as the brief asked: its T-shirt slogan reads at any size. Its post, "Colorado Gives Day Is Tuesday, December 10," has no cover.
- **T.J.'s letter** opens with the old red tractor as its head photo, as the home page's appeal does. The man on it stays unnamed, and nothing near it names the tractor's model. T.J.'s own photo, crouching in the broccoli, sits beside "From T.J. McDaniel," and the letter is the blog's lead row.
- **James Oberheide's portrait** on "The Farm" is shown whole beside the title, not cut at the mouth by the wide band.
- **Volunteer Openings** opens with a volunteer walking beside the cabbage trailer, a face, not hands and boots.
- **The Harvest Circle mark** from your page sits beside the program's first section.
- **Our Team** sets the two staff names at least as large as the board's.
- **Equipment photos are not used,** and the items are named from the photos' own descriptions. The prices stay as the page gives them.
- **Committee pages** listed each member as a heading over a stock photo. Here each committee is a plain list of names, and the stock photos (one repeated on most pages) are left out.
- **Phones were emulated** in desktop Chrome at 320, 390, 768, and 900 pixels. No physical phone was used.
