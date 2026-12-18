# Handoff: Mt. Carmel Wellness & Community Center

This is a rebuild of [mtcarmelcenter.org](https://www.mtcarmelcenter.org/) for Mt. Carmel Wellness & Community Center in Trinidad, Colorado. It is Day 18 of [Elf Days](https://elf.rolln.ai/), a series of sites built as gifts for Colorado nonprofits. It uses your words, your photos, and your facts as they stood on December 18, 2026.

## What you received

- **The preview:** https://mtcarmel.elf.rolln.ai/. Search engines are told to stay away from it, and every page says it is a volunteer-built concept, not your official site.
- **143 pages, every one at its old address:** the home page, 29 others, and 113 class and event pages.
- **Your 21 PDFs,** at their old `/s/` addresses: 15 Beacon issues, the Sister Blandina brochure and support levels, and four EPA grant files.
- **Every other old address has an answer.** `/home` leads to the home page. The other 3,954 answer "gone" (410): past events, the four placeholder campaign pages, the empty raffle page, and the 2021 grand opening. `docs/url-map.csv` has all 4,119, each with its reason.
- **An editor** for what changes during the year: classes and events, programs, your team and trustees, every page's text and photos, the newsletter list, the giving section, and your contact details.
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

| Check | What it guards |
| --- | --- |
| `check-secrets` | No auto-login link, sign-in token, or key in `docs/` or `src/` |
| `contrast` | Every color pair on every ground: 4.5 to 1 for words, 3 to 1 for buttons, lines, and rings, in normal and high-contrast modes |
| `check-uploads` | Editors can upload images only, and `public/s/` holds PDFs only |
| `check-guards` | The link rules, the Donate button, the three links that can't be moved, the text formatter, and editor sign-in, tested with hostile input |
| `check-vendor` | The editor's files are the published Decap CMS 3.18.0, byte for byte |
| `check-map` | The URL map, the pages, and the redirects agree |
| `check-words` | Every line of text against the saved copy of your old site |
| `check-cms` | The editor has a field for everything in the content |
| `copy-check` | No em dash, spaced en dash, or hyphen set as a dash, and Oxford commas |
| `check-labels` | Every heading, link, and button is in your words, or is listed with a reason |
| `check-links` | Every link, anchor, and outside address on every built page, and the three fixed links each on its own page |

These run against a served copy (`pnpm serve` in another terminal) in Chrome, through Playwright:

| Check | What it guards | Last result |
| --- | --- | --- |
| `check:motion` | The hem sweep and the ribbon wrap run only on their pages, follow the scroll, end on their finished shape, and stand finished with reduced motion. Nothing else moves | 414 checks pass |
| `check:dates` | Classes leave the calendar, the home page, and Wellness Programs after their last date, with no rebuild. The menu works by keyboard and with no script | 473 checks on 110 events pass |
| `check:call` | The 4838 line and Donate are on screen at every scroll stop | 5,978 stops on 144 pages at 6 widths pass |
| `check:type` | No text under 17 pixels | 9,360 measurements pass |
| `check:headings` | Headings sit with their own content | 1,572 headings pass |
| `check:overflow` | Nothing runs off the page | 143 pages at 5 widths pass |
| `check:edges` | Everything lines up on the 12-column grid | 13,570 items pass |
| `check:overlap` | No drawing or text covers other text, the 404 page included | 22,813 lines pass |
| `check:focus` | Every link and button is visible when the keyboard reaches it | 7,393 stops pass |
| `check:axe` | axe-core accessibility rules | 0 problems on 144 pages at 390 and 1440 pixels |
| `check:redirects` | Every old address answers as the map says | see `docs/redirect-check.md` |

## Edit content

The editor is at `/admin`. On the preview it opens so you can look, but sign-in is off and nothing can be saved. On your own domain, with sign-in set up ("Own the CMS and auth"), an edit becomes a draft, then a review, then a published page.

| In the editor | What it holds |
| --- | --- |
| **Events** | 113 classes and events, from December 18, 2026 to June 30, 2027: title, program, start, end, room, instructor, cost, phone, and text. Each leaves the calendar, the home page, and Wellness Programs by itself when it ends, Trinidad time, with no rebuild. Its page then says it has ended |
| **Programs** | 14 programs, such as Zumba, Qi Gong, Mat Pilates, and the Ziccardi Strings. Each holds the words, schedule, room, instructor, and cost that its events share. "Weekly" puts it in the Every week strip |
| **People** | 18 entries for Our Team: staff, managers, trustees, and the founder, with photo, title, order, and bio |
| **Pages** | The home page, About Us, Event Spaces and each venue, Weddings, Memorial Services, Catering, Physical and Dental Health, Ways to Support, Sponsorship, the gardens, and every other page |
| **Contact details** | Address, office hours, the mission, the four contacts (classes, giving, venues, and downtown), Salud's phones, and the gardens' hours |
| **Giving** | Legacy Bricks ($150, or $175 with a logo), the Enterprise Zone line, and the sponsorship levels |
| **Newsletters** | The Beacon, 29 issues, newest first. Add a new one at the top with its month and its link |

- **An event's phone** is 719-845-4838 unless you enter another. Leave it empty for the main line.
- **A phone number or an address** changes once, in Contact details. Pages write `{{register}}`, `{{office}}`, `{{giving}}`, `{{venues}}`, `{{downtown}}`, or `{{address}}` where the fact goes, and `{{brick}}` or `{{brickLogo}}` for the brick prices.
- **Donate** is pinned to your DonorSnap form in `src/lib/link-hosts.json`. An editor can't point it somewhere else, and a swap stops the build. Change it in a reviewed commit.
- **Three links can't be moved in the editor:** your live Contact, Newsletter, and Sponsorship pages, where your forms are. The editor changes only their words. Each address is in `src/lib/link-hosts.json`, under `fixed`. Change one in a reviewed commit.
- **Any other outside link** must be on a host listed in `src/lib/link-hosts.json`. The message names the page and the address.

## Deploy

The preview is the Vercel project `elf-mtcarmel` (team rolln). It has no Git connection. One command, run in `sites/mtcarmel/`, deploys it:

```
node scripts/release.mjs
```

It deploys only a clean tree whose commit is already pushed. It refuses to start if the folder is linked to any project but the one in `scripts/release-target.json`, or if the Node versions disagree. Then it builds, deploys, and reads the deployment record back to confirm the project and the commit.

The headers and redirects are in `routing.json`, not `vercel.json`. `pnpm build` writes them into the finished output: headers first, then the redirect, then the 3,954 "gone" answers in 66 routes. Vercel refuses a route longer than 4,096 characters, so `scripts/lib/csv.mjs` splits them. Keep new rules out of `vercel.json`, because Vercel would put them ahead of these.

Link the folder once before the first release: `vercel link --yes --project elf-mtcarmel --scope rolln`, in `sites/mtcarmel/`, never in `gallery/`, which belongs to another project. Delete any `.env.local` that `vercel pull` writes once the build is done.

After each deploy:

```
curl -sI https://mtcarmel.elf.rolln.ai/ | grep -i x-robots-tag
node scripts/check-redirects.mjs https://mtcarmel.elf.rolln.ai
```

The second asks for every old address, about 8,000 requests with a short pause between each, and writes `docs/redirect-check.md`. Commit it.

On your own Vercel account, put your project and team IDs in `scripts/release-target.json`, import the repository, set the root directory to this folder, and leave the build command as it is.

Settings, all optional (`.env.example`):

| Variable | What it does |
| --- | --- |
| `SITE_URL` | The public address, for canonical links, the sitemap, and share images. Set it to `https://www.mtcarmelcenter.org` at cutover |
| `INDEXABLE` | `1` only on your own domain. It removes the noindex tag and the "About this preview" note |
| `CMS_REPO`, `CMS_BRANCH`, `CMS_PATH_PREFIX` | The GitHub repository, branch, and folder the editor writes to |
| `CMS_SIGN_IN` | `1` turns editor sign-in on |
| `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | Your GitHub App's values. Set them in Vercel, never in the repository |

## Own the CMS and auth

Nothing here depends on rolln or Elf Days once you take it.

1. **Copy this folder into a repository in a GitHub organization you own.** Use a private one if drafts should stay private.
2. **Create a GitHub App in that organization** with read and write access to Contents and Pull requests, and nothing else. Set its callback URL to exactly `https://www.mtcarmelcenter.org/api/callback`, with no slash at the end. A classic OAuth app does not work here, on purpose: its token could reach every public repository an editor can write to.
3. **Install it on that one repository.** The site refuses an editor whose sign-in reaches any other.
4. **In Vercel,** set `CMS_REPO` to `your-org/your-repo`, `CMS_SIGN_IN` to `1`, and the App's client ID and a client secret.
5. **Who can edit** is whoever can write to the repository. Ask each editor to turn on two-factor sign-in, and protect the main branch so a second person approves each change.
6. **Protect the editor's pages on your own domain before real editing starts.** Cover `/admin` and everything under it with a firewall rule, or a Vercel plan whose protection covers production domains. Then check that a signed-out visitor is refused.
7. **Keep previews private.** Turn on Deployment Protection for preview deployments, since each draft can get an address of its own.
8. **Test the first sign-in.** Sign-in has never run against GitHub, because the preview has no App and no repository. It was tested only against a stand-in.

Sign-in refuses to run on `*.elf.rolln.ai` and `*.vercel.app`.

## Maintain the site

- **Add classes as they are set.** Past ones leave by themselves. On December 18, 2026, the calendar had dates through June 30, 2027. If every listed date passes, the calendar says one line: "Visit the Event Calendar on mtcarmelcenter.org for upcoming events."
- **Add each Beacon** in Newsletters when it comes out.
- Run `pnpm outdated` and `pnpm audit` every few months. Every version is exact, so nothing changes until you choose. Decap CMS is copied into `public/admin/decap/`, so `pnpm audit` does not cover it.
- Share images are drawn by `node scripts/og.mjs`, and the icons, from the star in your logo, by `node scripts/icons.mjs`.

## Removing noindex at cutover

Do these in order, before mtcarmelcenter.org points at this site.

1. **Give the Squarespace forms a new home.** This is the one that can break things. The preview sends people to your live site for the contact form, the newsletter sign-up, and the sponsorship form. Once your domain is this site, those links would lead back to the page they are on. The next section says what each needs.
2. **Set `SITE_URL=https://www.mtcarmelcenter.org` and `INDEXABLE=1`** in Vercel. The `X-Robots-Tag` header switches itself off on your domain.
3. **Take `check-words` and `check-labels` out of `pnpm build`** in `package.json`. They hold each page to what your site said on December 18, 2026, so they would stop your own new words.
4. **Point both hostnames at Vercel,** with `www` as the main address, as it is today, and the bare domain sending visitors to it in one step.
5. **Run the check:** `node scripts/check-redirects.mjs https://www.mtcarmelcenter.org`.
6. **Submit `/sitemap-index.xml`** in Google Search Console.
7. **Set up editor sign-in,** with `/admin` protected first.

### What the preview does differently, on purpose

- **The editor's shell is public.** Anyone can open `/admin` on the preview, with its settings file and its script, so you can look. Sign-in is off, both sign-in addresses answer 503, and nothing can be saved. On your own domain, protect `/admin` first (step 6 of "Own the CMS and auth").
- **Every answer from this site carries `noindex, nofollow`.** A plain `http://` address answers with a 308 to `https://` from Vercel, with no robots header, and the page it leads to has both.
- **`?date=2027-01-21`** on a preview address shows the site as it will look on that day, so you can watch classes leave. It does nothing on your own domain.
- **The editor's source map is blocked.** `/admin/decap/decap-cms.js.map` answers 403 with `X-Robots-Tag: noindex` only, from Vercel's own block, and no map is served. Every page and file this site serves carries both `noindex, nofollow`.
- **A single deployment's own long address** (`elf-mtcarmel-...-rolln.vercel.app`) shows Vercel's team sign-in. That is Vercel's page, not this site's.

## Forms, embeds, and outside links

Nothing on the preview posts anywhere, and nothing from another site is embedded.

| On mtcarmelcenter.org | Here | At cutover |
| --- | --- | --- |
| DonorSnap donation form (About, Ways to Support) | Every Donate button, pinned, in the header at every width and in the gold gift section | Nothing to do |
| Contact forms ("Have a Question?", "Ask us.") on Home and Contact | Contact's office phone and email as links, and a link to your live Contact page | A form you own, then its address in `src/lib/link-hosts.json`, under `fixed`. Or drop the link and keep the phone and email |
| Newsletter sign-up (Newsletter, About) | A link to your live Newsletter page | The same: a sign-up you own, or a mailto: link |
| Sponsorship "Ready to give?" form | A link to your live Sponsorship page, beside Ashley DiPaola's phone and email | The same |
| Google Map (About, Contact) | The address as a link to Google Maps | Nothing to do |
| Legacy Bricks store (thatsmybrick.com) | Four links (the gift section on Home and Emily's Garden, and two on Ways to Support), all to the one address `https://www.thatsmybrick.com/mtchwcc/`, pinned in `src/lib/link-hosts.json`. The build stops if any of the four is missing, changed, or points anywhere else | If the store's address changes, change it there |
| Beacon issues: 15 PDFs on your site, 13 on a SharePoint, and one in a personal OneDrive | One list at `/newsletter`, newest first. The PDFs are at their old addresses. The December 2025 issue is listed as available from your live Newsletter page, since its only link is in a personal OneDrive | Upload the December 2025 issue with the others, then give it that address in Settings |
| Salud clinic site (Physical and Dental Health) | A link out | Nothing to do |
| Sister Blandina brochure and support levels | The same PDFs at the same addresses | Nothing to do |
| Veterans Service Center | A link out, now `https://` | Nothing to do |
| GoTo Meeting link and dial-in for the 2022 EPA open house (`/epa-grant-application`) | Dropped, since the meeting is over. The notice, its date, and its PDFs are kept. The saved copy of your page in `docs/crawl/` has the link and access code redacted too, and the build refuses meeting links and dial-in codes | |
| WeddingRule badge (Weddings) | Dropped | |
| Google Form RSVP for the 2021 grand opening | Gone with its page (410) | |
| Facebook | A link in the footer | Nothing to do |
| No analytics | None added | Add your own if you want them |

## Old links and redirects

`docs/url-map.csv` has every old address. Change it there, then run `pnpm redirects`. The build stops if the map, the pages, and the redirects disagree.

- **Every kept page is at its old address,** with no redirect. The one redirect is `/home` to `/`.
- **Out of the menu, still live:** Food Boxes (last changed 2021), Thank You (also out of the sitemap, in case a live form still lands there), the 2021 gardens expansion page, and the 2022 EPA grant notice.
- **Events.** 113 kept. Your sitemap lists 4,061 event pages. The 120 most recently changed were read, and 9 more come from the home page's listing, with only their title, date, and time. The rest answer "gone".
- **The four `/campaign-` pages,** `/raffle`, and `/sister-blandina-grand-opening-event` answer "gone".

## Brand rationale

Haydn's path to this design is in `concepts/blend/README.md`. First, every concept's motifs were layered into one page, and he found it messy. Then it was stripped to plain editorial, and he found it "plain and boring." One new color idea was not chosen. Then he said: "Lets go back to using the gpt one as the base," and "build the full site from this one."

**From GPT's concept, "The Ribbon Hem":** the whole system.

- **The idea.** The striped hems of your folklórico dancers sweep into the class calendar, and come back as a gift ribbon around the Legacy Bricks. The first screen clips one photo of your dancers into two traced shapes, with ribbon loops around the headline on wide screens and the dancers above it on phones.
- **Type.** Jost, a free face close to the Futura PT your site uses, self-hosted. Adobe Fonts can't be self-hosted. Body text is 18 to 20 pixels, and nothing is under 17.
- **Color.** Each color has one job. Paper (#FFF8E9) is the ground and ink (#081B33) is the words. Navy (#2C3691) holds the calendar, with gold (#F8C683) dates, and gold is also the register button and the gift section. Leaf (#3B7645) is for labels on paper, with mint (#78C987) and grass (#4CA15E) on navy. Poppy (#ED1C24) is a stripe in the hem only, never words. Every pair is checked in the build.
- **Layout.** One 12-column grid, at most 81rem wide, on every page.
- **Motion.** Two, both tied to the scroll, both CSS only, and no words ever move. The hem sweeps into its finished shape on the home page, the Event Calendar, and Wellness Programs. The ribbon wraps the gift on the home page, Ways to Support, and Emily's Garden. With reduced motion, or in a browser without scroll timelines, each stands finished.

**Added from the other concepts:** the Every week strip (Opus and Fable), the extra calendar rows (Opus, Gemini, and Muse), the home directory's Event venues column (Fable), the 1907, 2006, and 2007 history with the roof photo (Gemini and Fable), the gift heading (Fable), the Enterprise Zone line (Gemini), and the footer phones (Gemini). Each is set in GPT's own styles.

- **The header** has the logo, the classes line ("Classes (719) 845-4838"), Donate, a calendar button, and the menu. On phones, a dock at the foot of the screen holds the same classes line and Donate, so Donate is on screen at every width.
- **The footer** gives each of its three phones a job: classes (4838, Carla Segotta), giving, sponsorship, and catering (4877, Ashley DiPaola), and venues (4875, Noreen Perri). The downtown gardens' line (4873) is on the home page and the garden pages.

## Suggested edits

Your words are here as you wrote them. These are for you to decide.

### Phones that dial the wrong number

- **Legacy Hall's** phone link dials `+171984548755`, one digit too many. Here it dials (719) 845-4875.
- **The Chapel's** shows (719) 845-4875 but dials 4877. Here it dials 4875, the number shown.
- **Contact and the Dining Room** dial without the country code. Both work on most phones. Here they have it.
- **Poultry Basics** says to call 719-845-48732. Here it uses the main line, 4838. Please confirm.
- **Your footer** gives (719) 845-4877 as the main number. Contact and the home page give 4838. Here, 4838 is for classes and registration, and 4877 is Ashley DiPaola's line for giving, sponsorship, and catering.

### Facts that disagree

- **Salud.** About Us says the partnership began in 2017. Physical Health and the 2021 gardens page say 2018. This site keeps each page's own words.
- **Terrance McWilliams** is "Terrance" in his heading and "Terrence" in his bio.
- **Marcia Mitchell** is on Our Team twice, with the same bio. She is here once, as Comptroller.
- **Gary J. Fentiman** has no title on Our Team. He is listed with the trustees.
- **The Ziccardi Strings** have two identical listings on January 20, 2027. Both are kept at their old addresses, with "(listing 1)" and "(listing 2)" in their page titles so the two can be told apart. Delete one if it is a duplicate.

### Out of date

- **Food Boxes** was last changed in 2021. It is out of the menu here. Confirm the program still runs, or let the page go.
- **The December 2025 Beacon** links to a file in a staff member's personal OneDrive, not a shared link like the other issues, and its address shows the account and folder names. This site leaves that link out and says the issue is on your live Newsletter page. Upload it with the others, and take the OneDrive link off your page.
- **"Happy Holidays!"** fills December 21 to 26. If the center is closed December 27 to 31 too, those days had no page among the ones read. Add them in Events.
- **About 530 events** in your sitemap changed during 2026 but were not among the pages read. They answer "gone" here. If any of them is still to come, add it in Events.
- **The 2022 EPA notice** is kept, without the meeting link and dial-in for its November 2022 open house. Take the page down if it is finished.
- **The 2022 meeting's access code** is still on your EPA page. If that GoTo meeting or its code is still in use, retire it.

### Privacy in your files

- **13 Beacon issues** link to a SharePoint shared file. Confirm each is meant to be public to anyone with the link, and read-only.
- **Your PDFs** carry Windows profile paths (local usernames and temporary file names) in their alternative text and notes: 23 in eleven Beacon issues and the Holy Trinity cleanup alternatives report. This site serves your PDFs byte for byte as your site does (their SHA-256 hashes are in `docs/pdf-fetch-log.txt`). Re-export them without those paths, and this site will take the new files at the same addresses.
- **The Beacon PDFs** hold 30 links to a Constant Contact editor page, and the August 2022 issue has a mailing redirect through `r20.rs6.net`. Remove the editor links and the redirect from the public copies, and check future issues for them.
- **The Enterprise Zone paragraph** on Ways to Support asks donors to write the last four digits of their Social Security number, or their EIN, in the memo line of a check, where anyone who handles the check can read it. Confirm that is still the process, and consider a private way to give it. This site keeps your words as written.

### Spelling and typing, left as you wrote it

- "Emily’ Decorative Plants" on Emily's Garden. Probably "Emily’s".
- "Noraml Hours of Operation" in the old home page's gardens notice. It is not on this site.
- "ADMINSTRATIVE ASSISTANT" on Our Team. Probably "Administrative". It is set here in sentence case, spelled as you spell it.
- "advertising for mt. Carmel" in the Platinum sponsorship benefit. Probably "Mt. Carmel".
- "Visit The Event Calendar" on Sister Blandina Gardens. Probably "the".
- "for seniors, youth and everyone in between" on the home page. This one was changed here: the line has an Oxford comma, "youth, and everyone", which came with the approved design.

### Text that was changed

`docs/copy-changes.md` lists every change: dashes set as other punctuation, ranges written with "to", capitals set in sentence case, and a few joined lines.

## Judgment calls

**The concept**

- **The hem's resting shape.** The hem now holds its finished shape in the page itself, and the sweep animates into it. Readers without motion see it finished, as the brief asks.
- **The gift section** appears on the home page, Ways to Support, and Emily's Garden, the three pages where the ribbon wraps. On Ways to Support it leaves out its own "Ways to support" link.
- **Long pages,** such as About Us and Sponsorship, set each section heading in a column of its own beside the words on wide screens, where it stays in view.
- **The dancer clips.** Checked on December 18, 2026, at 1440 and 390 pixels with reduced motion. No clip cuts through anyone's face. On phones a sliver of a third dancer's skirt shows at the left edge, with no face. The dancers stay unnamed.

**Words**

- **Labels with no source** on your site, such as "Every week" and "Gardens and venues", are in `docs/labels-ok.txt` with a reason for each.
- **Twins get a number.** Two events with the same title and start would share a page title, so each title gets its listing number.
- **The home page** has 491 visible words, counting the roughly 65 in the preview note, so about 425 without it.

**Pages and checks**

- **The 9 events from the home page's listing** are kept with only their title, date, and time, because their own pages were not read.
- **The 21 PDFs** were each downloaded once from your site on December 18, 2026, as logged in `docs/pdf-fetch-log.txt`.
- **Day 17's column-split check** (`check-right`) was dropped. It enforced El Sistema's review rule, which this design does not use.
- **Color vision.** The home page and Sponsorship were checked in forced colors, deuteranopia, protanopia, and achromatopsia, and with high contrast. All read clearly. No meaning depends on color alone.
- **Lighthouse,** mobile, on a local build: 99 to 100 for performance, 100 for accessibility, and 100 for best practices on the home page, Event Calendar, Our Team, Ways to Support, and an event page. SEO scores 69 only because the preview asks not to be indexed.
- **Phones were emulated** in desktop Chrome at 320 and 390 pixels. No physical phone was used.
