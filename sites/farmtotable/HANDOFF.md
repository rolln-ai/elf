# Handoff: Colorado Farm to Table

This is a rebuild of [coloradofarmtotable.org](https://www.coloradofarmtotable.org/) for Colorado Farm to Table in Salida. It is Day 20 of [Elf Days](https://elf.rolln.ai/), a series of sites built as gifts for Colorado nonprofits. It uses your words, your photos, and your facts as they stood on December 20, 2026.

## What you received

- **The preview:** https://farmtotable.elf.rolln.ai/. Search engines are told to stay away from it, and every page says it is a volunteer-built concept, not your official site.
- **113 pages, 112 of them at their old Wix addresses:**
  - the home page, About, Our impact, Partners, Team, Contact, Volunteer (in English and Spanish), Colorado Gives Day, and the other pages from your menu;
  - the blog, its 11 categories, 3 of its tags, and all 32 posts;
  - the Newsletter articles archive and its 47 articles, recipes, and committee pages;
  - one new page, `/events`, which lists events from the editor and hides each one when it ends.
- **Your 9 PDFs** (three annual reports, five Form 990s, and the board application), at their old `/_files/ugd/` addresses.
- **Every old address has an answer.** Nine redirect (301) to the page that now carries them, and eleven answer "gone" (410). `docs/url-map.csv` has all 142 rows, each with its reason.
- **An editor** for what changes during the year:
  - the home page and the tractor campaign;
  - posts and newsletter articles;
  - events;
  - volunteer information;
  - the team and board;
  - partners and contributors;
  - giving, annual reports, and 990s;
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
| `check-secrets` | No auto-login link, session token, Google Maps key, or Mailchimp click id (`mc_cid`, `mc_eid`) in `docs/`, `src/`, or `public/` | 6,863 addresses in 404 files, none flagged |
| `contrast` | The five color tokens and every pair on every ground: 4.5 to 1 for words, 3 to 1 for buttons and the focus ring. White never goes on corn or the action orange | 16 pairs pass |
| `check-uploads` | Editors can upload images only, and `public/_files/` holds PDFs only | 71 files |
| `check-guards` | Hostile cases against the link rules, the text formatter, editor sign-in (against a stand-in for GitHub), and the release script. Donate, the tractor campaign, Harvest Circle, and volunteer sign-up can't be swapped, changed, or dropped | 388 cases pass |
| `check-vendor` | The editor's files are the published Decap CMS 3.18.0, byte for byte | 98 files |
| `check-map` | The URL map, the pages, and the routes agree, with no address listed twice | 142 rows: 121 kept, 1 new, 9 redirected, 11 gone |
| `check-words` | Every line of text against the saved copy of your old site (`docs/crawl/`). A line that differs must be listed in `docs/words-ok.txt`, with its reason | 1,036 lines, 0 problems |
| `copy-check` | No em dash, spaced en dash, or hyphen set as a dash, and Oxford commas. Your own sentences that keep an em or en dash are listed in `docs/copy-check-ok.txt`, word for word, and each must still be on a page | 115 pages, 0 findings |
| `check-legal` | "Colorado Farm To Table is a 501 (c)(3) non-profit recognized by the IRS. Federal Tax ID: 20-4006105." and the footer's address, phone, and email, word for word on every page | 115 pages, 0 problems |
| `check-labels` | Every heading, link, and button is in your words, or is listed with a reason in `docs/labels-ok.txt` | 4,443 labels, 0 problems |
| `check-links` | Every link on every built page. Every Donate goes to general giving, every Donate Now to the tractor campaign, Harvest Circle to the organization page, and Apply Here to ChaffeeVolunteers.org. Every email link is one coloradofarmtotable.org mailbox. Every phone number is a `tel:` link. No link to a page that answers 410 | 4,381 internal links and 1,427 outside addresses on 115 pages, 0 problems |
| `check-cms` | The editor has a field for everything in the content | 111 files, 0 problems |
| `words` | The home page stays under 450 visible words | 391 (header 11, main 244, footer 136) |

These run against a served copy (`pnpm serve` in another terminal) in Chrome, through Playwright. `pnpm check:browser` runs them all:

| Check | What it guards | Last result |
| --- | --- | --- |
| `check:motion` | The print pass runs only on the home page's tractor and transplanting photos, the Colorado Gives Day head, and the Volunteer head. It follows the scroll and finishes, and with reduced motion or forced colors the photos are simply in color. Nothing else on any page moves | 286 checks pass |
| `check:faces` | No text sits over any photo's visible area, at 1440, 1024, 768, and 390, at the top and after a scroll, on every page and the 404 | 568 photo views on 114 pages pass |
| `check:overlap` | No photo or halftone makes text hard to read | 26,468 lines on 114 pages at 6 widths pass |
| `check:dates` | An event leaves `/events` when it ends, Salida time, with no rebuild, and the empty line takes its place. The phone menu opens, closes on Escape, and returns focus, and works with no script | 29 checks pass |
| `check:call` | Donate and Volunteer are on screen and pressable at every scroll stop on every page | 3,808 stops on 114 pages at 4 widths pass |
| `check:edges` | Everything lines up on the twelve-column grid, never wider than 1,560 pixels | 10,139 items on 113 pages pass |
| `check:overflow` | Nothing runs off the page, also with WCAG text spacing | 113 pages at 5 widths pass |
| `check:type` | No text under 17 pixels on a phone, and no number or phone number broken across two lines | 3,105 numbers on 114 pages pass |
| `check:focus` | Every link and button shows the focus ring, is on screen when the keyboard reaches it, and is at least 48 pixels tall | 8,638 stops pass |
| `check:headings` | Headings sit with their own words, one h1 per page, and no skipped levels | 1,374 headings pass |
| `check:lines` | A link inside a sentence stays a word in the line, an arrow stays beside its last word, and no heading sits inside a list | 2,355 links and 580 arrows pass |
| `check:modes` | Text still reads at AA with protanopia, deuteranopia, tritanopia, and no color. In forced colors, buttons keep borders. With more contrast, buttons get a solid outline and lines darken | 165 text pairs on 15 pages pass |
| `check:axe` | axe-core accessibility rules | 0 problems on 114 pages at 390 and 1440 pixels |
| `check:redirects` | Every old address answers as the map says, live | 142 of 142 rows pass, with no chains, all 293 answers carry `noindex, nofollow`, and all 9 PDFs get one sandboxed policy (`docs/redirect-check.md`) |

Lighthouse 12.8.2, mobile, on the live preview, December 20, 2026:

- **Pages:** the home page, About, Volunteer, Team, and T.J.'s tractor letter.
- **Scores:** 100 for performance, accessibility, and best practices on all five.
- **SEO:** 69, only because of `is-crawlable`. The preview asks search engines not to index it, on purpose.

## Edit content

The editor is at `/admin`. On the preview it opens so you can look, but sign-in is off and nothing can be saved. On your own domain, with sign-in set up (see "Own the CMS and auth"), an edit becomes a draft, then a review, then a published page.

| In the editor | What it holds |
| --- | --- |
| **Pages** (11) | About, Volunteer, the Spanish volunteer page, Harvest Circle (members and partners), Contact, Current openings, the board application, the Colorado Gives 2025 page, the Earth to Table 2025 recap, the newsletter sign-up page, and the old PayPal page. Each has a head ground (corn, paper, dirt, or ink), a photo, links under the head, and the text |
| **Blog posts** (32) | Title, date, category, tags, author, cover photo, and text |
| **Newsletter articles and committees** (47) | Title, date, kind (article, issue, recipe, or committee), an issue's contents in order, and text |
| **Events** (2) | Title, start and end in Salida time, place, a link, and text. An event leaves `/events` by itself when it ends, with no rebuild. When none are left, the page says "No upcoming events." Both events here (Earth to Table 2025 and the 2024 gleaning day) have passed |
| **Team and board** (9) | Name, role, group (staff or board), photo, and bio |
| **Settings** (10) | Contacts and the footer, the home page's words, the tractor campaign (heading, goal, letter link, gift levels, and button), giving (the gift sizes as you wrote them, Harvest Circle, and the mailing address for checks), volunteer information (the season, shift times, what to bring, the sign-up link, and the Spanish page), the impact page, partners and contributors, annual reports and 990s by year, equipment for sale, and the blog's categories |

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

Link the folder once before the first release: `vercel link --yes --project elf-farmtotable --scope rolln`, in `sites/farmtotable/`. Never link `gallery/`, which belongs to the concepts project (`elf-farmtotable-concepts`). Delete any `.env.local` that `vercel pull` writes.

After each deploy:

```
curl -sI https://farmtotable.elf.rolln.ai/ | grep -i x-robots-tag
node scripts/check-redirects.mjs https://farmtotable.elf.rolln.ai
```

The second asks for every old address, with a short pause between each, and writes `docs/redirect-check.md`. Commit it.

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
- Share images are drawn by `node scripts/og.mjs` from your own photos, with no text over faces. The icons, from your seal, are drawn by `node scripts/icons.mjs`.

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

## Forms, embeds, and outside links

Nothing on the preview posts anywhere, and nothing from another site is embedded.

| On coloradofarmtotable.org | Here | At cutover |
| --- | --- | --- |
| Donate (header, menu, Colorado Gives Day) | Every Donate goes to https://www.coloradogives.org/donate/ColoradoFarmtoTable, pinned. Donate is in the header at every width and every scroll position | Nothing to do |
| Colorado Gives widget (`/colorado-gives-day`) | A Donate link to the same general giving page. The gift sizes stay as you wrote them | Nothing to do |
| The tractor campaign | "Donate Now" on the home page's tractor band and on T.J.'s letter goes to https://www.coloradogives.org/story/0w7lze, pinned. The expired match lines ($1M+ Incentive Fund, the monthly match) are gone | When the campaign ends, change it in Settings |
| Harvest Circle ("Become a Member or Partner") | Your Colorado Gives organization page, as on the live site | Nothing to do |
| PayPal button page (`/don-329861`) | Kept, with its "Click here to donate using ColoradoGives" link to general giving. The PayPal button is not copied | Close the PayPal button if it is no longer used |
| Volunteer sign-up | "Apply Here" and the header's Volunteer go to https://www.chaffeevolunteers.org/agency/detail/?agency_id=121250, pinned, with the email and phone your pages give | Nothing to do |
| Newsletter sign-up (Mailchimp embed) | `/newsletter-signup` links to your live sign-up page | A sign-up you own, then its address in `src/lib/link-hosts.json`, under `fixed` |
| Contact form (Wix form) | `/contact` has your phone, email, the farm on the map, and your social links, with the mailing address in the footer. "Contact form" links to your live contact page | A form you own, or drop the button and keep the email link |
| Board application form (Wix form) | `/board-application` keeps "Download application" (the PDF, kept here) and the email, and "Apply" links to your live form page | A form you own, or the PDF and an email link |
| Instagram feed (`/gallery`) | Your Instagram account, as a link | Nothing to do |
| Google Map (contact, footer) | A plain link to the farm on Google Maps | Nothing to do |
| Facebook Like box | Facebook, as a link, in the footer | Nothing to do |
| YouTube video (home) | "Watch video" links to it on YouTube | Nothing to do |
| Earth to Table 2025 tickets (ticketbud) | Not linked. The event is past, and `/earth-to-table-2025` redirects to its recap | Nothing to do |
| Annual reports and 990s | PDFs here, at their old addresses | Nothing to do |
| Events (Wix events) | A dated list from the editor that hides each event when it ends | Nothing to do |
| Social | Facebook and Instagram in the footer | Nothing to do |
| Pop-ups and analytics | None | Add your own analytics if you want them |

### The PDFs

Each was downloaded once from your site with a plain request and is served byte for byte at its old address:

| File | Address | Size | SHA-256 |
| --- | --- | --- | --- |
| 2024 Annual Report | `/_files/ugd/5c9309_ffb265bba8e14e36a9116e8dfaf66daa.pdf` | 9.0 MB | `dc3b72f42017df8fe536c26309788eabdfd2702eb8ffef1d77db26a9ba0202d2` |
| 2023 Annual Report | `/_files/ugd/5c9309_4729724d3df64facafee61edc3d5d8a3.pdf` | 12 MB | `627d01a6ed2be718e5fce62664b77a8c8313399cc5f3fea573afc69e77ef207e` |
| 2022 Annual Report | `/_files/ugd/5c9309_cfaa9b3aec6b4c3b953df433add92c51.pdf` | 18 MB | `3eadd0fa794b609a81ce7a1b2690022bf76b0f351d07b22528e831e274edbe71` |
| 2024 Form 990 | `/_files/ugd/5c9309_4d7555dd4b5b41e79feb4c9a09b175f7.pdf` | 0.4 MB | `a20f291231275d6da035ab6864cd8340c5eb885147bb9b60254ab788f0ca7e8f` |
| 2023 Form 990 | `/_files/ugd/5c9309_6e4f6c62ce394730bf8c9bb0f64ffada.pdf` | 0.5 MB | `6bf0f8939a1d355b5d2b5d0883f94333aaa58c2d6a74ffc0e7293edc87c00403` |
| 2022 Form 990 | `/_files/ugd/5c9309_77a2878b307c4a8fb053b03823564946.pdf` | 0.4 MB | `819110366c87e5735bbe104c5256ecce1cf413cec3af013b8664c50057a11ab9` |
| 2021 Form 990 | `/_files/ugd/5c9309_9533c56b1bac4dad937e8cf7142661e9.pdf` | 0.3 MB | `f3d656c9aec0fab9b530d0839cf87b3fcc60f7c39c6995f73c2ce02504335766` |
| 2020 Form 990 | `/_files/ugd/5c9309_f80b83e477d54a7cb9047062738ae6ff.pdf` | 3.1 MB | `1fbf5107479a9c2cfaae92f5f47ff77d1f42dcdf71f32854b7c9fb8ac368387c` |
| Board application | `/_files/ugd/5c9309_0795c35dcabb4ad5b5da6673d57e86b4.pdf` | 0.1 MB | `f0891e4bb92b91e7d828e0b4181bdde36c637369ae485b27c3e36e4b1c032801` |

The LEARN MORE and sponsorship PDFs linked from the Earth to Table pages were not fetched, since the event is past.

## Old links and redirects

`docs/url-map.csv` has every old address. Change it there. The build stops if the map, the pages, and the routes disagree.

- **Every kept page is at its old address,** with no redirect. Wix writes addresses with no slash at the end, and so does this site. An address typed with a slash takes one redirect to the right one.
- **Redirected (301), one step each:**
  - `/copy-of-colorado-farm-to-table-impact` to `/impact`, a Wix copy;
  - `/creative-corner-1` to `/creative-corner`, a Wix copy;
  - `/for-sale` and `/items` to `/equipment-for-sale`, Wix copies of the same listing;
  - `/earth-to-table-2025` to `/earth-to-table-2025-recap`, since the event is past;
  - four blog tags (`colorado-farm-to-table`, `colorado-gives-day`, `massey-ferguson-m-series`, and `tj-mcdaniel`) to the Colorado Gives category, which holds exactly the same two posts. The other three tags keep their own pages.
- **Gone (410):**
  - `/2024-info-brochure`, `/appreciation-brunch`, `/southwestern-corn-salad`, and `/steak-tacos-with-cabbage`, which are only pictures of a brochure, a flyer, or a recipe card;
  - `/cftt-seeks-executive-director` and `/jobopenings`, filled job postings;
  - `/general-7`, an untouched Wix template;
  - four `/profile/...` Wix member pages.
- **Kept with a dated note:** `/volunteers-needed-today`, a June 2023 shift list, says "From June 2023. These shifts have passed, and the sign-up links are gone." at the top.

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

**Layout.** One wrapper and a twelve-column grid, at most 1,560 pixels wide, on every page. The long photographs run the full width of the grid. Stories use six columns of photo and five of words, with one column to breathe. Inner pages keep the home page's order: an Anton page title on corn, paper, dirt, or ink; one wide photo from your own archive; the six-and-five story rows; and the corn tagline band before the footer. The blog, the team, the partners, and the impact page each have a layout of their own drawn from those rows and the poster type, not rows of equal cards. Board members' names stay beside their long bios as you read.

**Motion.** One, the print pass, in CSS only. A five-pixel dot pattern over a single-color copy of the photo clears from the bottom up as the photo scrolls into view, and leaves it in full color. It runs on the home page's tractor and transplanting photos, and on the Colorado Gives Day and Volunteer heads. The photos and words never move. With reduced motion, in forced colors, or in a browser without scroll timelines, the photos are simply in color.

## Suggested edits

Your words are here as you wrote them. These are for you to decide.

### Numbers that disagree

This site uses the newest figure in each page's own words, in sentences, with no stat strip: nine counties, 24 partners, about 100 volunteers, and 98,999 pounds in 2025, from "CFTT Celebrates 30 Years of Service." Pick one count for each and use it everywhere.

- **Counties:** "Distribution covers 8 Colorado counties" and "24 distribution partners located in 8 counties and 3 regions" (About, and "Doing What We Do Best") against "nine counties" (the 30 years post and two others).
- **Founding and nonprofit status:** 1996 (the home page's "Since 1996" and the 30 years post) and 2006 (the 501(c)(3)), against "Since its inception in 2005" (the Chamber's Nonprofit of the Quarter article) and "since we began tracking harvest yields in 2005."
- **Pounds given over the years:** "more than 2.6 million" ("Doing What We Do Best") against "nearly 2.8 million" (Nonprofit of the Quarter).
- **Food insecurity:** "1 in 7 people in Colorado" (About) and "1 in 7 Colorado children experience hunger" (Harvest Circle) against "1 in 8 Coloradans face food insecurity" (Harvest Circle).
- **T.J.'s history:** /team calls him "the second farmer in Colorado Farm to Table’s 25-year history," while the farm celebrated 30 years in 2026.
- **Partners:** the partners page lists 25 names, and other pages say 24 partners.

### Out of date or confusing

- **"Since you’ve already signed up..."** on /volunteer comes before the sign-up link. Consider moving it after.
- **Laurie Kari** retired June 2 (/laurie-kari-announces-retirement), but /current-openings still names her, with her email address. This site shows Kelly Church as Executive Director, and Laurie as retired. Update /current-openings.
- **The tractor's model.** T.J.'s letter says "our Massey 856," and "Your Gift Gets Us Moving" is tagged Massey Ferguson M Series. The tractor in the letter's photo (`farmer-on-old-red-tractor.jpg`) is badged International. The letter is kept word for word here, and no caption, alt text, or heading near the photo names a model. Confirm which tractor is pictured.
- **Three names for one volunteer site:** ChaffeeVolunteers.org, Volunteers in Action, and viachaffee.org. This site links ChaffeeVolunteers.org. Use one name.
- **The board.** The committee pages list Lisa Siegfried as Board President, and the tribute says she retired from the Board, with Allison Groom as President. The board application still names Lisa's email. Update the committee pages and the application.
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
- "Alimenta al Hamriento" on the Spanish volunteer page ("Hambriento").
- "much-need": the brief listed this slip from your site's banner, but the saved copy of your site has only "much-needed," so there was nothing to keep or fix here.

### Text that was changed

`docs/copy-changes.md` lists every change: hyphens set as dashes rewritten as "to," a colon, or two lines; capitals set in sentence case; expired match lines removed; and a few headings and lists reshaped so they read in order.

## Judgment calls

**The concept**

- **The home page order** puts the corn tagline band right under the ink volunteering band, as the concept does. The house rule is no bright full-bleed band right under a dark one. The tagline band is flat corn, not a photo, and it is the concept's own close, so it stays.
- **The intro sentence.** The concept's intro combined two pages. It is now one sentence you wrote, cut but not reworded: "Colorado Farm to Table is a volunteer-powered nonprofit farm in Salida that grows fresh produce for distribution to food banks throughout Colorado."
- **Head photos** get the print pass over the first half screen of scroll, since they are on screen when the page opens.
- **Split headlines** are fitted to the measure from Anton's letter widths (`src/lib/anton.ts`), so "Volunteer" and the campaign heads never overflow on any screen. A page title with one long word, like "Vermicomposting101," is fitted the same way.
- **Board names stay in view** beside long bios on wide screens, so no name sits alone over empty space.

**Words**

- **Your em and en dashes are kept** inside your own sentences, such as "zucchini—grown exclusively for the hungry" (About), word for word. All 41 are listed in `docs/copy-check-ok.txt`. Hyphens used as dashes (" - ") were rewritten, and each is listed in `docs/copy-changes.md`.
- **Labels with no source** on your site, such as "Skip to content," "A tractor for T.J.," "Watch video," and "Contact form," are in `docs/labels-ok.txt`, with a reason for each.
- **Five lines are not word for word,** each listed in `docs/words-ok.txt`: the newsletter page's heading, the dated note on the June 2023 shift page, the place line of the past gleaning day, and "Nearly 100 dedicated volunteers show up consistently...," cut from the 30 years post so it stands alone.
- **The home page** has 391 visible words: 244 in the main part, 11 in the header, and 136 in the footer (the legal line, the contact details, and the preview note).

**Pages and photos**

- **Events are hidden when they end,** in the browser, Salida time. The built page also leaves out events already past on the day it was built.
- **The yellow-squash photo** is not used, as the brief asked: its T-shirt slogan reads at any size. Its post, "Colorado Gives Day Is Tuesday, December 10," has no cover.
- **T.J.'s letter has no cover photo.** The old red tractor is the campaign's photo on the home page, and the man on it stays unnamed.
- **Equipment photos are not used,** and the items are named from the photos' own descriptions. The prices stay as the page gives them.
- **Committee pages** listed each member as a heading over a stock photo. Here each committee is a plain list of names, and the stock photos (one repeated on most pages) are left out.
- **Phones were emulated** in desktop Chrome at 320, 390, 768, and 900 pixels. No physical phone was used.
