# Handoff: Rocky Mountain Raptor Program

This is a rebuild of [rmrp.org](https://www.rmrp.org/) for the Rocky Mountain Raptor Program (RMRP) in Fort Collins, Colorado. It is Day 16 of [Elf Days](https://elf.rolln.ai/), a series of sites built as gifts for Colorado nonprofits. It uses your words, your photos, and your facts, as they stood on December 16, 2026.

## What you received

- **The preview:** https://rmrp.elf.rolln.ai/. Search engines are told to stay away from it, and every page says it is a volunteer-built concept, not your official site.
- **201 pages at their old addresses:** the home page, your 125 other pages, biographies, and indexes, and your 75 posts. Another 73 old addresses lead to the page that replaced them, and 204 answer "gone" (410). `docs/url-map.csv` has all 478, each with its reason.
- **An editor** for what changes during the year: events, news, ambassadors, staff and board, every page's text, and your settings.
- **No trackers, no forms, and nothing from another site** loaded on any page.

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
| `check-secrets` | No auto-login link and no session or sign-in token in `docs/` or `src/` |
| `contrast` | Every text and interface color pair: 4.5 to 1 for text, 3 to 1 for lines and rings |
| `check-uploads` | Editors can upload images and PDFs only |
| `check-guards` | The Donate link stays pinned, forms and tickets are used by name on their own pages, outside links go only to listed hosts, a release goes only to this project, and sign-in stays off on preview hosts |
| `check-vendor` | The copied editor files match the Decap 3.18.0 release |
| `check-map` | `docs/url-map.csv`, the pages, and the redirects agree |
| `check-cms` | Every content file fits the editor's fields |
| `copy-check` | No em dash or spaced en dash anywhere, and serial commas in anything written for this site |
| `check-labels` | Every heading, link, button, and caption is in the crawl of your site, or in `docs/labels-ok.txt` with a reason |
| `check-links` | Every internal link and anchor works; every page has its own title, description, and canonical address; no form, embed, or outside file on any page |

The checks that need a browser are in `README.md`, with their last results.

## Edit content

The editor is at `/admin/`. On the preview it opens so you can look, but sign-in is off and nothing can be saved. On your own domain, with sign-in set up (next section), an edit becomes a draft, then a review, then a published page.

| In the editor | What it holds |
| --- | --- |
| **Events** | Title, start, end, place, ticket link, photo, and text. An event shows until it ends and then leaves the Events page and the home page by itself, in Fort Collins time, with no rebuild |
| **News** | Every post, with its date. `/category/news/` sorts them by year |
| **Ambassadors** | 18 current birds and 17 remembered ones: name, species, portrait, biography, photos, and whether the bird can be sponsored. Change a bird's status to "remembered" and it moves to the memorial |
| **Staff and board** | 15 staff and 4 board entries, with photo, title, order, and biography |
| **Pages** | The text of every other page |
| **Settings** | The home page's copy, the 1987 Club and SOAR amounts, the wish list, the newsletter and annual report lists, and your contact details and hours |

Change a phone number, an address, or the office hours once, in Settings. Pages write `{{hotline}}`, `{{office}}`, `{{hours}}`, `{{mailing}}`, `{{physical}}`, or `{{tax id}}` where the fact goes, and the build fills them in. One line is separate: `/raptoremergency/` says "Monday-Friday, 9am-5pm" in its own words, so change it there too.

Links an editor types are checked too. A link may go to a page here or to a host in `src/lib/link-hosts.json`. Anything else stops the build with a message that names the page. To allow a new host, add it to that file.

## Deploy

The preview is the Vercel project `elf-rmrp` (team rolln). It has no Git connection. One command, run in `sites/rmrp/`, deploys it:

```
node scripts/release.mjs
```

It deploys only a clean tree whose commit is already pushed. It refuses to start if the folder is linked to any project but the one in `scripts/release-target.json`, or if the Node versions disagree (all are Node 24). Then it pulls the project's settings, builds, runs `scripts/finalize-output.mjs`, deploys, and reads the deployment record back to confirm the project and the commit.

`finalize-output.mjs` matters. It puts the header rules first, makes a moved address take one hop with or without its trailing slash, and adds the 204 "gone" answers, which `vercel.json` cannot express.

Link the folder once before the first release: `vercel link --yes --project elf-rmrp --scope rolln`, in `sites/rmrp/`, never in `gallery/`, which belongs to another project.

After each deploy:

```
curl -sI https://rmrp.elf.rolln.ai/ | grep -i x-robots-tag
node scripts/check-redirects.mjs https://rmrp.elf.rolln.ai
```

The second writes `docs/redirect-check.md`. Commit it.

On your own Vercel account, put your project and team IDs in `scripts/release-target.json`, import the repository, set the root directory to this folder, and make the build command `pnpm build && node scripts/finalize-output.mjs`.

Settings, all optional (`.env.example`):

| Variable | What it does |
| --- | --- |
| `SITE_URL` | The public address, for canonical links, the sitemap, and share images. Set it to `https://www.rmrp.org` at cutover |
| `INDEXABLE` | `1` only on your own domain. It removes the noindex tag and the preview note |
| `CMS_REPO`, `CMS_BRANCH`, `CMS_PATH_PREFIX` | The GitHub repository, branch, and folder the editor writes to |
| `CMS_SIGN_IN` | `1` turns editor sign-in on |
| `CMS_OAUTH_SCOPE` | Empty for a GitHub App, which is the recommended setup |
| `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | Your GitHub App's values. Set them in Vercel, never in the repository |

## Own the CMS and auth

Nothing here depends on rolln or Elf Days once you take it.

1. **Copy this folder into a repository in a GitHub organization you own.** Use a private one if drafts should stay private.
2. **Create a GitHub App in that organization** with read and write access to Contents and Pull requests, and nothing else. Set its callback URL to `https://www.rmrp.org/api/callback/`, with the trailing slash. Let it be installed only on your account.
3. **Install it on that one repository,** and have an owner confirm that no other repository is listed.
4. **In Vercel,** set `CMS_REPO` to `your-org/your-repo`, `CMS_SIGN_IN` to `1`, and the App's client ID and a client secret. Leave `CMS_OAUTH_SCOPE` empty.
5. **Who can edit** is whoever can write to the repository. Ask each editor to turn on two-factor sign-in.
6. **Protect the main branch** so a second person approves each change.
7. **Put `/admin/` behind Vercel's Deployment Protection** or a firewall rule before real editing starts.
8. **Test the first sign-in.** Sign-in has never run against GitHub, because the preview has no App and no repository. Save a draft as an editor, then check that an account without write access cannot save.

Sign-in refuses to run on `*.elf.rolln.ai` and `*.vercel.app` (`/api/auth/` answers 503 there).

## Maintain the site

- Add events as they are announced. Past ones leave by themselves.
- Run `pnpm outdated` and `pnpm audit` every few months. Every version is exact, so nothing changes until you choose.
- The editor (Decap CMS 3.18.0) is copied into `public/admin/decap/`, so `pnpm audit` does not cover it. Watch its releases for security fixes. After an upgrade, run `node scripts/check-vendor.mjs --write`.
- Every edit is a commit you can undo.

## Removing noindex at cutover

Do these in order, before rmrp.org points at this site.

1. **Give the forms a new home.** This is the one that can break things. The preview sends people to your live site for Donate and for most forms, at the same addresses this site uses. Once rmrp.org is this site, those links would lead back to themselves. The next section lists each one and what it needs.
2. **Bring the files over.** Newsletters, annual reports, tax returns, and other PDFs are linked at `www.rmrp.org/wp-content/uploads/`. Upload them in the editor (they go to `public/documents/`) and change each link, or keep the old uploads folder online at another address.
3. **Set `SITE_URL=https://www.rmrp.org` and `INDEXABLE=1`** in Vercel. The `X-Robots-Tag` header already switches itself off on `rmrp.org` and `www.rmrp.org`. `INDEXABLE=1` removes the noindex tag and the "About this preview" note.
4. **Point both hostnames at Vercel,** with `www` as the main address, as it is today.
5. **Run the check:** `node scripts/check-redirects.mjs https://www.rmrp.org`.
6. **Submit `/sitemap-index.xml`** in Google Search Console.
7. **Set up editor sign-in.**

## Forms, embeds, and outside links

Nothing on the preview posts anywhere. Each form is a link to your own, named once in `src/lib/link-hosts.json` with the pages it may appear on.

| On rmrp.org | Here | At cutover |
| --- | --- | --- |
| Donation form (Virtuous), `/donate/` | The Donate button links to https://www.rmrp.org/donate/, pinned so no edit can change it | Embed the Virtuous form on `/donate/`, or pin Donate to a page Virtuous hosts |
| Donor portal (Virtuous) | A link to rmrp.givevirtuous.org | Nothing to do |
| Education program request (Gravity Forms) | A link, from `/contact-us/educational-program-information-request/`, Education, and the home page | Needs a new form |
| Case inquiry (Gravity Forms) | A link, from `/rehabilitation/case-inquiry/` and Rehabilitation | Needs a new form |
| Donated item form (Gravity Forms) | A link, from `/donateitems/` | Needs a new form |
| Legacy intention form (Gravity Forms) | A link, from `/legacy-intention-form/` | Needs a new form |
| Calendar photo contest form | A link, from its own page | Needs a new form |
| SOAR sponsorship forms, `/soar-edu/` and `/soar-rehab/` | Two buttons on `/soar-program/` that link to them | Need a new form or a Square or Virtuous page |
| December 20 program tickets, `/RMRP-Dec20` | A link | Ends by itself after the event |
| Matching gifts and volunteer incentives search tools | Links to your two pages | Need the Double the Donation tool, or a link to it |
| Support volunteer application (Google Forms) | A link | Nothing to do |
| Eggstravaganza entry (Google Forms) | A link | Nothing to do |
| Newsletter flip books (Heyzine) | A plain list of 35 PDFs by year, edited in Settings | Move the PDFs (step 2) |
| Annual report flip book (Heyzine) | A plain list of reports and tax returns, edited in Settings | Move the PDFs |
| Mailing list flip book (Heyzine) | A link to your sign-up page | Needs a sign-up form |
| Colorado Gives widget, `/donate/colorado-gives-day/` | Dropped. It was set up for 2023. The page keeps its words | Add a link to this year's page |
| Google Map, `/about/generalinformation/` | A link to the same place on Google Maps, beside the call-first instruction | Nothing to do |
| Google Tag Manager, every page | Removed. No analytics of any kind | Your choice |
| Gala tickets and gala sponsorship (OneCause) | Links | Change the address in `link-hosts.json` each year |
| Square store | Links to the store and its wish-list items | Nothing to do |
| Wish-list shops: Amazon, Home Depot, Walmart, Chewy, RodentPro, Poudre Pet and Feed Supply, Hawker's Automotive, Lowe's, USPS, Layne Labs | Links | Nothing to do |
| King Soopers and City Market rewards | Links | Nothing to do |
| Animal Help Now and the wildlife agencies | Links | Nothing to do |
| Facebook, Instagram, TikTok, YouTube, LinkedIn | Links in the footer | Nothing to do |

## Old links and redirects

`docs/url-map.csv` has 478 rows: **201 kept, 73 moved (301), and 204 gone (410)**. Nothing leads to the home page, and no redirect leads to another. The last check is in `docs/redirect-check.md`.

- **Merged pages:** the long case-inquiry address leads to `/rehabilitation/case-inquiry/`, `/about/sitemap/` to `/about/`, `/donate-item-form-online/` to `/donateitems/`, `/eggstravaganza-entry/` to `/eggstravaganza/`, the three `soar-` pages to `/soar-program/`, and `/shop/` to `/help-raptors/`.
- **Events:** `/event/rmrp-education-program/` and `/event/33rd-rmrp-gala/` lead to their places on `/events/`, because your calendar still uses both addresses for current events. The other 115 are 410: the event ended, and there is no archive.
- **Categories and tags:** post categories and tags lead to the news index or to the page on their subject. Event categories and tags, media categories, and author archives are 410.
- **`/testing-form/`** is a test page, so it is 410.
- **`/rehabilitation-partners/`** is password-protected on your site. No public copy was made, nothing in it was read, and it is 410. If partners still use it, it needs a private home before cutover.
- To move a page later, change its row to `301` with a target, run `pnpm redirects`, deploy, and run the check.

## Brand rationale

- **Idea.** The approved concept, "Under the Cottonwood," sets your volunteer and her owl, cut along their own outline, under a Colorado cottonwood. People and birds come first, and the Raptor Hotline is never out of sight.
- **Type.** Source Serif 4 Bold for headings echoes the bracketed serif in your wordmark. Its italic gives the headline's last line a turn, as the logo's tagline does. Open Sans, which you already use, sets everything else at 18px or more. Both are hosted here with their licenses.
- **Color.** Every color comes from your logo's sky and foothills: deep blue for actions and links, ink for text, warm paper, and pale lavender fields. Pink appears only on the volunteer and donate buttons that sit on blue. Sky, lilac, iris, and rose are for leaves and never carry words. Each color has one job (`src/styles/tokens.css`).
- **Layout.** One grid of twelve columns on every page. The hotline and Donate stay on screen on a phone at every scroll position. On a page about a raptor in distress, the number is the largest thing there and there is no artwork. The ambassadors are set like a field guide, by species.
- **Motion.** One idea, twice, on the home page only: a bare cottonwood bough puts out leaves as you reach it, beside the rehabilitation photo and beside the owl in care. It stands for a second chance. With reduced motion both boughs are in full leaf. Nothing else on the site moves.

## Suggested edits

These are yours to decide. Where your site says two things, this one keeps each page as you wrote it.

### Facts that disagree

| Subject | What your pages say |
| --- | --- |
| Release rate | 75% on `/about/`; 80% on `/rehabilitation/` and `/help-raptors/`; nearly 75% on `/giving-clubs/`; 74% on `/gala-sponsorship/` and `/donate/sponsorship-opportunities/` |
| Education days a year | "more than 225" on `/about/`; "200 days" on `/giving-clubs/`; "250+" on the two education internship pages |
| Your street address | 720 E. Vine Drive on most pages; 720B East Vine Drive on your contact page; "Unit B" on `/donateitems/`. This site uses 720 E. Vine Drive in Settings |
| General email | give@rmrp.org on most pages; carin@rmrp.org on `/about/our-facilities/` |
| Years of service | "40 Years" in the gala's title and artwork; "over 39 years" in its text |
| Property | 26 acres on the maintenance volunteer page; 27 acres on `/about/our-history/` |
| Volunteers | "around 100" on `/about/`; "over 150" on `/give-differently/` |
| Ambassadors | "20+" and "18+" on the two education internship pages. 18 are listed |

### Out of date

- `/open-house/` is about May 10, 2024, and calls it a Saturday. It was a Friday.
- `/donate/colorado-gives-day/` is headed 2023 and gives that year's dates. Its "Create a Fundraiser" button goes through a short link to a fundraiser template on your Colorado Gives page. The page still opens, but please check that the template is this year's. This site links to the full address.
- `/volunteer/summer-outreach-volunteer/` asks for paperwork by May 22, 2024.
- `/volunteer/gala-volunteer/` gives February 28, 2026, and "the heaviest need in February." The next gala is March 13, 2027.
- `/donate/ira-transfers/` quotes a passage that says the incentive "expired on December 31, 2014 and must be renewed by Congress." Please ask an adviser before relying on that page.
- `/jobs/` still lists the CRM position, and the staff page lists Melody Leu in it.
- Your calendar files the 34th Annual Gala under the address `/event/33rd-rmrp-gala/`.
- The "Winter 2026" newsletter and the 2025 annual report exist only as Heyzine flip books. They are not in the lists here because no PDF of either is on your site. The 2014 annual report, on Lucidpress, was left out for the same reason.
- `/education/educational-ambassadors/western-screech-owl-zia/` had a sponsorship block, though Zia is on your memorial. Zia and River are listed as remembered here, with no sponsor button.

### Spelling and typing, left as you wrote it

Nothing here was corrected. Each row is on the page now, with a fix you could make in the editor.

| Page | Your text | You may want |
| --- | --- | --- |
| `/raptoremergency/` | "They can can help you find" | "They can help" |
| `/about/` | "protect the health of of birds of prey" | "the health of birds" |
| `/about/our-history/` | "a small club focused rehabilitating"; "rehabilitate hundreds of injured raptors annually and grew" | "focused on rehabilitating"; a comma after "annually" |
| `/about/board-of-directors/jack-dudek/` | "Aurora IL"; "Naperville, IL., a" | "Aurora, IL"; "Naperville, IL, a" |
| `/about/our-staff/judy-scherpelz-board-president/` | "Awards -Distinguished"; "Australian Shepard" | "Awards: Distinguished"; "Shepherd" |
| `/rehabilitation/when-to-take-action/` | "just observe for awhile" | "for a while" |
| `/rehabilitation/how-to-handle-an-injured-raptor/` | "If it flies or run too well" | "runs too well" |
| `/rehabilitation/` | "tasks we can not accomplish" | "cannot" |
| `/rehabilitation/release/` | "Immature raptors evaluated to ensure"; "10 mile radius" | "are evaluated"; "10-mile" |
| `/rehabilitation/research/` | "red tailed" (twice) | "red-tailed" |
| `/rehabilitation/internship-opportunities/` | "Interns with also participate"; "fast paced"; "google classrooms" | "will also"; "fast-paced"; "Google Classroom" |
| `/rehabilitation/internship-opportunities/` | "his/her responsibilities" | "their responsibilities" |
| `/about/board-of-directors/` | "his or her role" (the staff page says "their role") | "their role" |
| `/volunteer/volunteering-in-the-education-and-outreach-department/` | "for the person which would like" | "who would like" |
| `/volunteer/volunteering-and-internships-in-the-rehabilitation-department/` | "volunteers which help" (`/volunteer/` says "who") | "volunteers who help" |
| `/volunteer/rehabilitation-volunteers/` | "as many volunteers’ schedule as possible" | "schedules" |
| `/volunteer/educationandoutreachvolunteer/` | "Become and Education and Outreach Volunteer" | "Become an Education" |
| `/volunteer/education-internship/`, `/volunteer/summer-outreach-volunteer/` | "Able to attend training a full day of training" (first page only); "but not limited to; behavior"; "any of the Seasonal Outreach Internship" | "attend a full day"; "not limited to: behavior"; "Internships" |
| `/volunteer/educational-presentation-internship/` | "cash managment"; "12 passenger van"; "12 or 15 passenger van" | "management"; "12-passenger"; "15-passenger" |
| `/volunteer/support-volunteer-opportunities/`, `/volunteer/` | "Although you will still get to see them during your volunteer shifts." (not a whole sentence) | Join it to the one before |
| `/volunteer/facility-maintenance-volunteer/` | "These will include but not limited to; sweeping and moping"; "26 acre property, other duties"; "a couple of hours a couple times a week"; "Time- frame" | "include, but not be limited to: sweeping and mopping"; "26-acre property, and other duties"; "a couple of times"; "Time frame" |
| `/volunteer/gala-volunteer/` | "the following is minimum expectations"; "5 -10 hours"; "letter and hand-written notes"; "Pick up/acquires items"; "The duties of this committee is" | "are"; "5-10"; "letters"; "acquire"; "are" |
| `/education/` | "when you fill our our appearance request form" | "fill out our" |
| `/education/student-presentations/` | "aid in raptors lives"; "within two weeks, your patience" | "raptors’ lives"; two sentences |
| `/donate/other-ways-to-help/` | "an injured raptors"; "Do you usual shopping"; "Coin jars a great way"; "bailing twine" (twice, under the heading "Baling Twine Recycling") | "an injured raptor"; "Do your"; "Coin jars are"; "baling twine" |
| `/community-rewards/` | "and the choose to enroll" | "and then choose" |
| `/donateitems/` | "may appeal to wide selection"; "jewelry- and of course, artwork- are"; "call us- we’d love" | "a wide selection"; commas; a period |
| `/donate/colorado-gives-day/` | "a complementary behind-the-scenes tour" | "complimentary" |
| `/legacy-intention-form/` | "All information provided below" (the form is on another page here) | "All information provided" |
| `/gala-sponsorship/` | "NOCOs premier events" | "NOCO’s" |
| `/gala-and-auction/freedom-flight-award/` | "who have semonstrated" | "demonstrated" |
| `/giving-clubs/`, `/donate/the-aerie-society/` | "(pronounced “eye-ree)” is" | "(pronounced “eye-ree”)" |
| `/jobs/` | "this role ensures and you ensure our data is clean" | "this role ensures our data" |
| `/soar-program/` and each ambassador's page | "Digital sponosorship certificate" | "sponsorship" |
| Memorial, Swainson's Hawk (female) | "near Waldon, CO"; "and a had a head tilt"; "She feed them"; "absolute reverance" | "Walden"; "and had"; "She would feed them" or "She fed them"; "reverence" |
| Rough-legged Hawk | "interactive, gentile" | "gentle" |
| Eowyn | "such a an amazing honor" | "such an amazing honor" |
| Collin | "give this this youngster" | "give this youngster" |
| Romeo | "any of our staff or volunteers his enclosure" | A word is missing |
| Memorial, Golden Eagle (old male) | "He as always an apex predator" | "He was always" |
| Old posts | "eagles and vulture that occur"; "he was been returned"; "15thAnnual"; "*UPDATE-AMKE14-091UPDATE*" | Posts are dated, so these can stay |
| One page address | `/eggstavaganza-archive/` is missing an "r" | It is kept because the address is public |

### Addresses to check

- **lisa@rmrp.org** takes the front desk and maintenance volunteer applications, as you published it. Lisa Winta is also named on the gala volunteer page. No Lisa is on `/about/our-staff/`, so please make sure someone reads that mailbox. The support volunteer page gives give@rmrp.org for the same two jobs.
- One post from 2013 linked Lisa's address as lisa@**rmpr**.org. The words show the right address, and the link now goes to it.

### Text that was changed

Only dashes. This project uses no em dashes or spaced en dashes, so `docs/copy-changes.md` lists each place where one became other punctuation. Headings that you typed in capitals are in heading case. `docs/words-ok.txt` lists the few lines that had to differ, such as "click HERE" links and a search tool that stays on rmrp.org, each with its reason. `docs/old-links.md` lists the dead links taken out of old posts. `pnpm build` compares the rest with rmrp.org word for word and stops on a difference.

### Missing

- 38 pictures in old posts already answer 404 on rmrp.org. Those posts show without them.
- Some staff have no published photo, so the index shows their name alone.

## Judgment calls

- **The base is the approved concept, ported, not redesigned.** Its two boughs stayed: one beside rehabilitation and one beside the owl in care.
- **Your words were left alone,** slips included. The list is above, so you can decide.
- **Sharon Green's comment** on a blog post is not used, since it was a comment and not a testimonial.
- **The child with the coin jar** is not named, and the photo is described without saying who they are.
- **A newsletter list instead of a flip book** works on a phone and with a screen reader, and an editor can keep it up.
- **Old posts keep their dates and their words.** Dead links came out and the words stayed.
- **The browser title of a post carries its date,** because some titles come back every year.
- **The two search tools** for matching gifts and volunteer incentives are links, because they are third-party forms.

## Before and after

| | rmrp.org, December 16, 2026 | This site |
| --- | --- | --- |
| Raptor Hotline on a phone | Two screens down, in pale lavender | On screen at every scroll position of every page |
| Donate in the header | No | Yes, on every page |
| Trackers | Google Tag Manager | None |
| Embeds | Heyzine, Google Maps, Colorado Gives | None |
