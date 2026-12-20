# Handoff: Greccio Housing

This is a rebuild of [greccio.org](https://www.greccio.org/) for Greccio Housing in Colorado Springs. It is Day 19 of [Elf Days](https://elf.rolln.ai/), a series of sites built as gifts for Colorado nonprofits. It uses your words, your photos, and your facts as they stood on December 19, 2026.

## What you received

- **The preview:** https://greccio.elf.rolln.ai/. Search engines are told to stay away from it, and every page says it is a volunteer-built concept, not your official site.
- **101 pages, every one at its old Wix address:**
  - the home page and 16 other pages;
  - Properties and all 27 property pages;
  - the Newsfeed, its two category pages, and all 56 posts.
- **Your 7 financial PDFs** (two annual reports and five audits), at their old `/_files/ugd/` addresses.
- **Every old address has an answer.** Six answer "gone" (410): the untouched Meet the Team template, the past luncheon's event page, and four Wix member profiles. `docs/url-map.csv` has all 114 rows, each with its reason.
- **Resident newsletters you can read.** The 2026 issues (March, April, May, June, and August) have a word-for-word text version under the images. Every issue's images are served here, in readable slices.
- **An editor** for what changes during the year:
  - properties and their income tables;
  - posts and newsletters;
  - events;
  - resident resources;
  - volunteer opportunities;
  - the home page;
  - giving, reports, and audits;
  - your contact details.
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
| `contrast` | Every color pair on every ground: 4.5 to 1 for words, 3 to 1 for buttons and the focus ring. White never goes on sky |
| `check-uploads` | Editors can upload images only, and `public/_files/` holds PDFs only |
| `check-guards` | 586 hostile cases against the link rules, the text formatter, editor sign-in (against a stand-in for GitHub), the release script, and the PDF header rule. Donate, the resident portal, the three live-page links, and the three outside forms can't be swapped, changed, or dropped, and a mail link reaches one greccio.org mailbox with at most a subject |
| `check-vendor` | The editor's files are the published Decap CMS, byte for byte |
| `check-map` | The URL map, the pages, and the routes agree, with no address listed twice |
| `check-words` | Every line of text against the saved copy of your old site (`docs/crawl/`) |
| `copy-check` | No em dash, spaced en dash, or hyphen set as a dash, and Oxford commas |
| `check-legal` | The Colorado anti-discrimination notice and the Notice of Right to Effective Communication on every page, the screening notice on Village at Solid Rock, and the habitability text, each word for word |
| `check-labels` | Every heading, link, and button is in your words, or is listed with a reason in `docs/labels-ok.txt` |
| `check-links` | Every link on every built page. Every Donate link goes to Colorado Gives, and every Pay rent, Maintenance, Make a payment, and Request maintenance link to the one AppFolio address, with each page holding its own. Each live-page link and outside form is on its own page only, at its exact address. No Give Lively link. Every email link is one greccio.org mailbox with at most a subject. Every phone number is a `tel:` link |
| `check-cms` | The editor has a field for everything in the content |

These run against a served copy (`pnpm serve` in another terminal) in Chrome, through Playwright:

| Check | What it guards | Last result |
| --- | --- | --- |
| `check:motion` | Rain runs on the home page only and snow on Home and What We Do only. Both follow the scroll, and both stand still with reduced motion. Nothing else on any page moves | 272 checks pass on 101 pages |
| `check:faces` | The face in the home page's portrait is clear of text, rain, snow, and the drawing at six widths and four scroll positions | 2,518 points pass |
| `check:dates` | An event leaves `/event-list` when it ends, Colorado Springs time, with no rebuild, and the empty line takes its place. The phone menu works by keyboard and with no script | 25 checks pass |
| `check:call` | The office call and Donate are on screen at every scroll stop. Pay rent and Maintenance are on the first screen of every page | 7,419 stops on 102 pages at 6 widths pass |
| `check:type` | No text under 17 pixels on a phone, and no number or phone number broken across two lines | 6,649 numbers on 102 pages at 5 widths pass |
| `check:headings` | Headings sit with their own words, one h1 per page, no skipped levels, and no line over 88 characters | 3,228 headings at 6 widths pass |
| `check:overflow` | Nothing runs off the page, also with WCAG text spacing | 101 pages at 5 widths pass |
| `check:edges` | Everything lines up on the ten-column grid | 8,705 items pass |
| `check:overlap` | No drawing or photo makes text hard to read, the 404 page included | 33,052 lines at 6 widths pass |
| `check:focus` | Every link and button shows the focus ring, is on screen when the keyboard reaches it, and is at least 48 pixels tall. A newsletter page taller than the screen can't show whole, so its middle must be clear | 9,954 stops on 102 pages pass |
| `check:modes` | Text still reads at AA with protanopia, deuteranopia, tritanopia, and no color. In forced colors, buttons keep borders and icons follow the system colors. With more contrast, buttons and lines darken | 186 text pairs, 13 pages at 390 and 1440 pass |
| `check:axe` | axe-core accessibility rules | 0 problems on 102 pages at 390 and 1440 pixels |
| `check:lines` | A link inside a sentence stays a word in the line, an arrow stays beside its last word, no heading sits inside a list, and each 2021-2022 giving level on Ways to Give lists exactly the names your site lists under it | 1,985 links in sentences, 1,400 arrow links, and 20 level checks pass at 5 widths |
| `check:redirects` | Every old address answers as the map says, live | 114 of 114 rows pass, with no chains, all 228 answers carry `noindex, nofollow`, and all 7 PDFs get one sandboxed policy (`docs/redirect-check.md`) |

Lighthouse 12.8.2, mobile, on the live preview, December 19, 2026:

- **Pages:** the home page, Properties, Kittyhawk, What We Do, and the August 2026 newsletter.
- **Scores:** 99 to 100 for performance, and 100 for accessibility and for best practices.
- **SEO:** 69, only because of `is-crawlable`. The preview asks search engines not to index it, on purpose.

## Edit content

The editor is at `/admin`. On the preview it opens so you can look, but sign-in is off and nothing can be saved. On your own domain, with sign-in set up (see "Own the CMS and auth"), an edit becomes a draft, then a review, then a published page.

| In the editor | What it holds |
| --- | --- |
| **Properties** (27) | Name, area (Colorado Springs, Teller County, or Seniors 62+), photo, town and address, banner lines, unit sizes, the income tables exactly as you give them, amenities, office phone and email, the interest-list or leasing link, and the page text |
| **Newsfeed posts and newsletters** (56) | Title, date, category, text, photos, the newsletter images in order, a word-for-word transcript, and any files |
| **Events** (1) | Title, start and end in Colorado Springs time, place, a link, and text. An event leaves `/event-list` by itself when it ends, with no rebuild. When none are left, the page says "There are no upcoming events right now." |
| **Resident resources** (12) | Each program on What We Do, in its group (Stabilization Services, or Enrichment Program & Services) |
| **Volunteer opportunities** (6) | Community Gardens, Grab-n-Go Libraries, Clerical Help, No-Cost Food Pantry, Painting Projects, and Adopt A Family |
| **Pages** (6) | About, Our Story, Ways to Give, GPR Properties, Greccio Commercial, and the Sunrise at Shiloh Mesa announcement page |
| **Contact details, home page, and giving** | Your phones, email, address, mission, office hours, the 504 coordinator, the property office contacts, the home page's words, every page heading, the Enterprise Zone lines, and the reports and audits by year |

Some things to know:

- **A phone number or an address** changes once, in Contact details. Pages write `{{office}}` or `{{address}}` where the fact goes.
- **Office hours** is empty, because greccio.org does not list them. Fill it in, and the footer shows it.
- **Donate and the resident portal** are pinned in `src/lib/link-hosts.json`: Donate to your Colorado Gives page, and Pay rent and Maintenance to https://account.appfolio.com/resident/sign-in, path and all. In a page, write `pinned:donate` or `pinned:residents`. An editor can't point either somewhere else, and a swap, a changed path, or a missing link stops the build. Change them in a reviewed commit.
- **Three links can't be moved in the editor:**
  - your live home page, which has the newsletter sign-up;
  - your live Volunteer page, which has the application;
  - your live Habitability Request page.

  Each address is in `src/lib/link-hosts.json`, under `fixed`, with the one page it belongs on.
- **The three outside forms** (the Bentley Commons questionnaire, the Adopt-A-Family sign-up, and the Cool Science registration) are pinned to their exact saved addresses, each on its own page, under `forms`. Another form address stops the build.
- **An email link** is one address at greccio.org, with at most a subject. A second address, a copy, or any other part stops the build.
- **Any other outside link** must be on a host listed in `src/lib/link-hosts.json`. The build message names the page and the address.
- **A new newsletter** goes in Newsfeed posts. Add its images in order, then type its words into Transcript. See "Maintain the site."

## Deploy

The preview is the Vercel project `elf-greccio` (team rolln). It has no Git connection. One command, run in `sites/greccio/`, deploys it:

```
node scripts/release.mjs
```

It deploys only a clean tree whose commit is already pushed. It refuses to start if:

- the folder is linked to any project but the one in `scripts/release-target.json`;
- the Node versions disagree.

Then it builds, deploys, and reads the deployment record back to confirm the project and the commit.

The headers and routes are in `routing.json`, not `vercel.json`. `pnpm build` writes them into the finished output: headers first, then the six "gone" answers. Keep new rules out of `vercel.json`, because Vercel would put them ahead of these.

Link the folder once before the first release: `vercel link --yes --project elf-greccio --scope rolln`, in `sites/greccio/`. Never link `gallery/`, which belongs to the concepts project. Delete any `.env.local` that `vercel pull` writes once the build is done.

After each deploy:

```
curl -sI https://greccio.elf.rolln.ai/ | grep -i x-robots-tag
node scripts/check-redirects.mjs https://greccio.elf.rolln.ai
```

The second asks for every old address, with a short pause between each, and writes `docs/redirect-check.md`. Commit it.

On your own Vercel account:

1. Put your project and team IDs in `scripts/release-target.json`.
2. Import the repository and set the root directory to this folder.
3. Leave the build command as it is.

Settings, all optional (`.env.example`):

| Variable | What it does |
| --- | --- |
| `SITE_URL` | The public address, for canonical links, the sitemap, and share images. Set it to `https://www.greccio.org` at cutover |
| `INDEXABLE` | `1` only on your own domain. It removes the noindex tag and the "About this preview" note |
| `CMS_REPO`, `CMS_BRANCH`, `CMS_PATH_PREFIX` | The GitHub repository, branch, and folder the editor writes to |
| `CMS_SIGN_IN` | `1` turns editor sign-in on |
| `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | Your GitHub App's values. Set them in Vercel, never in the repository |

## Own the CMS and auth

Nothing here depends on rolln or Elf Days once you take it.

1. **Copy this folder into a repository in a GitHub organization you own.** Use a private one if drafts should stay private.
2. **Create a GitHub App in that organization** with read and write access to Contents and Pull requests, and nothing else. Set its callback URL to exactly `https://www.greccio.org/api/callback`, with no slash at the end. A classic OAuth app does not work here, on purpose: its token could reach every public repository an editor can write to.
3. **Install it on that one repository.** The site refuses an editor whose sign-in reaches any other.
4. **In Vercel,** set:
   - `CMS_REPO` to `your-org/your-repo`;
   - `CMS_SIGN_IN` to `1`;
   - the App's client ID and a client secret.
5. **Who can edit** is whoever can write to the repository. Ask each editor to turn on two-factor sign-in. Protect the main branch so a second person approves each change.
6. **Protect the editor's pages on your own domain before real editing starts.** Cover `/admin` and everything under it with a firewall rule, or with a Vercel plan whose protection covers production domains. Then check that a signed-out visitor is refused.
7. **Keep previews private.** Turn on Deployment Protection for preview deployments, since each draft can get an address of its own.
8. **Test the first sign-in.** Sign-in has never run against GitHub, because the preview has no App and no repository.

Sign-in refuses to run on `*.elf.rolln.ai` and `*.vercel.app`. Until `CMS_REPO` is set, the editor points at a placeholder, `CMS_REPO_NOT_SET/greccio-site`.

## Maintain the site

- **Add events as they are set.** Past ones leave by themselves. On December 19, 2026, the only event (the Teller County luncheon, August 13) had passed, so `/event-list` shows its empty line.
- **Add each resident newsletter** when it comes out. Put its images in `src/assets/newsletters/` and list them in the post's newsletter pages, in order. Then type its words into Transcript, word for word. The page marks the transcript as the preview's, in one line. The 2026 transcripts were checked twice, on December 19, 2026: once by eye against the images, and once word by word against a machine reading (tesseract), with every difference settled by looking at the image again.
- **Older issues still need text.** These 37 posts show images only: the newsletters from 2023 through 2025, the June 2023 newsletter, Neighborhood News, the 2021-2022 annual report post, and the press release on the nonprofit partners' expansion. A screen reader gets only "Part 1 of 4 of the …, as an image." Each image now opens full size, so a phone reader can zoom, but transcribing them is the best accessibility gain left (see "Suggested edits").
- Run `pnpm outdated` and `pnpm audit` every few months. Every version is exact, so nothing changes until you choose. Decap CMS is copied into `public/admin/decap/`, so `pnpm audit` does not cover it.
- Share images are drawn by `node scripts/og.mjs`: the default card, a card for each property from its own head photo (Jet Wing Flats' marked "Rendering"), and a building for Greccio Commercial and GPR Properties. Run it again when a property's photo changes. The icons, from the GH monogram, are drawn by `node scripts/icons.mjs`.

## Removing noindex at cutover

Do these in order, before greccio.org points at this site.

1. **Give the Wix forms a new home.** This is the one that can break things. The preview sends people to your live site for the newsletter sign-up and the volunteer application. Once your domain is this site, those links would lead back to the page they are on. The next section says what each needs.
2. **Set `SITE_URL=https://www.greccio.org` and `INDEXABLE=1`** in Vercel. The `X-Robots-Tag` header switches itself off on your domain.
3. **Take `check-words` and `check-labels` out of `pnpm build`** in `package.json`. They hold each page to what your site said on December 19, 2026, so they would stop your own new words. Keep `check-legal`.
4. **Point both hostnames at Vercel,** with `www` as the main address, as it is today, and the bare domain sending visitors to it in one step.
5. **Run the check:** `node scripts/check-redirects.mjs https://www.greccio.org`.
6. **Submit `/sitemap-index.xml`** in Google Search Console.
7. **Set up editor sign-in,** with `/admin` protected first.

### What the preview does differently, on purpose

- **The editor's shell is public.** Anyone can open `/admin` on the preview, with its settings file and its script, so you can look. Sign-in is off, both sign-in addresses answer 503, and nothing can be saved.
- **Every answer from this site carries `noindex, nofollow`,** including the 404, the 410s, and the redirect that takes a slash off an address.
- **`?date=2027-03-14`** on a preview address shows the site as it will look on that day, so you can watch an event leave. It does nothing on your own domain.
- **A single deployment's own long address** (`elf-greccio-...-rolln.vercel.app`) shows Vercel's team sign-in. That is Vercel's page, not this site's.
- **Two answers come from Vercel's edge, not from this site,** and carry less than `noindex, nofollow`: the 308 that sends `http://` to `https://` has no robots header, and the 403 for the editor script's source map (`/admin/decap/decap-cms.js.map`, kept out of the output) has `noindex` only. Neither serves a page.
- **Volunteer Opportunities says** "The volunteer application is on Greccio Housing’s own site. This preview does not collect it." Remove that line at launch, when the application has a home you own.

## Forms, embeds, and outside links

Nothing on the preview posts anywhere, and nothing from another site is embedded.

| On greccio.org | Here | At cutover |
| --- | --- | --- |
| Donate (header, Financial Donations) | Every Donate link goes to https://www.coloradogives.org/organization/Greccio, pinned. It is in the header at every width and every scroll position | Nothing to do |
| Give Lively "DONATE HERE" (two 2023 newsletters) | Not linked. Those Donate links go to Colorado Gives too | Decide which platform is current (see "Suggested edits") |
| Newsletter sign-up (Wix form, footer) | "Join our newsletter" in the footer links to your live home page | A sign-up you own, then its address in `src/lib/link-hosts.json`, under `fixed` |
| Volunteer application (Wix form) | "Submit Application on greccio.org" links to your live Volunteer page. The page says the preview does not collect it | The same: a form you own, or an email link. Then remove the preview's line |
| AppFolio, pay rent and maintenance | "Pay rent" and "Maintenance" in the resident bar on every page, in the phone menu, and "Make a payment" and "Request maintenance" in the footer, all to https://account.appfolio.com/resident/sign-in, pinned to that exact address | Nothing to do |
| Habitability Request | The page whole, in English and Spanish, with the Warranty of Habitability list word for word through (XVI) and (c), and "Habitability Request Form on greccio.org" to your live page, which has the form | A form you own, then its address in `src/lib/link-hosts.json`, under `fixed` |
| Waitlist | "Waitlist inquiry," the same `mailto:info@greccio.org?subject=WAITLIST INQUIRY` | Nothing to do |
| Property interest lists (Jet Wing Flats, Sunrise, Village at Solid Rock) | The same `mailto:` and `tel:` links. Jet Wing Flats' "Join Today," which linked to its own page, now opens the interest-list email | Nothing to do |
| Bentley Commons leasing (Google Form) | The same link, on Bentley Commons Leasing, pinned to its exact address. It is an outside form | Confirm the form is yours and still open |
| Adopt-A-Family sign-up (forms.gle, November newsletter) | The same link, in the post, pinned to its exact address. It is an outside form | Confirm the form is yours. Remove it when the season is over |
| Cool Science registration (Google Form, March newsletter) | The same link, in the post, pinned to its exact address. It is an outside form | Confirm the form is yours, and close it if the event has passed |
| Annual reports and audits | Two annual reports and five audits are PDFs here, at their old addresses. Three reports stay on issuu, as links | Nothing to do |
| State of the City video (MP4 on video.wixstatic.com) | A link, marked "(video)." Not embedded | Nothing to do |
| Rocky Mountain PBS feature | An outside link | Nothing to do |
| GPR Properties drone footage (Wix videos) | A link to your live GPR page | Upload the videos somewhere you own, or drop the line |
| Events (Wix events) | A dated list from the editor that hides each event when it ends | Nothing to do |
| Careers (Indeed) and social (Facebook, Instagram, LinkedIn, YouTube) | Footer links | Nothing to do |
| Jet Wing Flats pop-up | None. Jet Wing Flats has its place in Properties and its own page | Nothing to do |
| Analytics | None added | Add your own if you want them |

### The PDFs

Each was downloaded once from your site with a plain request and is served byte for byte at its old address:

| File | Address | Size | SHA-256 |
| --- | --- | --- | --- |
| 2022-2023 Annual Report | `/_files/ugd/f9df9e_61a87262f9274c4eb7965c86cc15ceed.pdf` | 16.9 MB | `4e5d3d7fe663746a134971a374e0867fdc194e5ff3749cf6083388c6d0eb62e1` |
| 2021-2022 Annual Report | `/_files/ugd/f9df9e_a993f3f53fa54f65a560f34966c73452.pdf` | 28 MB | `2b9c7fafdbe0add69364b6379f0dd5de844a2438f32b1e07ca6f96249f6622df` |
| 2025 Audit | `/_files/ugd/f9df9e_deca99786c0841f4b06928cc1f6e2d71.pdf` | 1.6 MB | `7944ee504e0b46242ea73dd49bc172835c5115eacb84c2ff34221db448cec18e` |
| 2024 Audit | `/_files/ugd/f9df9e_7a2ded9b46404c3ba76ec01add050e3e.pdf` | 2.2 MB | `75d1f790d5168e84601ae5e2585e89fc3c05c32ed5e4ddae4ba938e133b1e928` |
| 2023 Audit | `/_files/ugd/f9df9e_e71e56f380ac444496f970eb7bc480b0.pdf` | 0.9 MB | `62416f1b3b44e5c495c2c9d694285054c34a293fde94de03920fb08b7573e407` |
| 2022 Audit | `/_files/ugd/f9df9e_4f7367cfe837459ba4f23d6aced9540a.pdf` | 0.8 MB | `448fc0348d85c6a6418fc73104220e7e573a37e32702440745e9476a85d647ec` |
| 2021 Audit | `/_files/ugd/f9df9e_490f0ae506254e908d72005e83af21f4.pdf` | 0.7 MB | `e86eb374ca05953cc89fcd3f6f23744a00a9df70b8e7def3e751791a16f7754d` |

The 2024 audit is a scan, without searchable text, and its label says so.

## Old links and redirects

`docs/url-map.csv` has every old address. Change it there. The build stops if the map, the pages, and the routes disagree.

- **Every kept page is at its old address,** with no redirect. Wix writes addresses with no slash at the end, and so does this site. An address typed with a slash takes one redirect to the right one.
- **`/sunriseatshilohmesa` is kept, not redirected.** It is not a copy of `/sunrise-at-shiloh-mesa`. It holds the groundbreaking announcement and its timeline of updates, while the other is the leasing page.
- **Gone (410):**
  - `/meet-the-team`, the untouched Wix template;
  - `/event-details/teller-county-building-firm-foundations-luncheon`, an ended event with no archive;
  - four `/profile/...` Wix member pages.
- **Wix slugs kept as they are:** `/copy-of-teller-county`, `/post/manage-your-blog-from-your-live-site`, `/post/march-newsletter-1`, and `/post/october-newsletter-1`. See "Suggested edits."

## Brand rationale

Haydn looked at seven concepts on December 19, 2026 and chose GPT's round-two concept, "Rain, Sun, or Snow" (`concepts/gpt-alt/`): "build this out fully." This site is that concept, ported to every page. Nothing from the other concepts was added.

**The idea.** Your What We Do page says the maintenance team answers the call "in rain, sun, or snow." So the first screen is a Colorado neighborhood print, drawn from the blue siding at Uintah Park and the brick at Woodbine, around the woman smiling on the front walk. She is cut out of her photo along a hand-traced path, with a paper edge. The same spruces come back in snow beside the maintenance links. The cut paper, the spruce branches, the ink hatching, and the warm sun take their cues from your seasonal resident newsletters. The woman is not named and is never called a resident.

**Type.** Barlow Condensed 700 for headings stands in for the Myriad Pro Bold Condensed your site uses. Its narrow forms keep "affordable housing" together on a phone. Source Sans 3 for text is a humanist sans close to Myriad, with open shapes that read well in numbers, addresses, and phone numbers. Both are self-hosted with their SIL licenses. Body text is 18 to 20 pixels with a measure of about 62 characters, and nothing on a phone is under 17.

**Color.** Six role tokens, each with one job, all from your Wix theme and logo:

- ink, #003A50 (words, the focus ring);
- action, #305F7E (buttons);
- paper, #FFFFFF (the ground);
- sky, #AFD3E9 (the weather scenes and page heads);
- frost, #EAF5FB (resident information);
- print, #58A8D8 (the logo's blue, in the drawings and the quote rule).

Your theme's orange and the newsletters' gold warm the sun and the autumn trees, inside the drawings only. White never sits on sky, and every pair is checked in the build.

**Layout.** One wrapper and a ten-column grid, at most 1,264 pixels wide, on every page. Property rows sit on subgrid, so names, towns, and sizes line up down the directory. Page heads use the sky field. The drawn neighborhood comes back on two inner heads only, Properties and What We Do, so it stays the home page's moment. Photos elsewhere get the paper cut edge.

**Motion.** Two, both tied to the scroll, both CSS only, and nothing else moves:

- **Rain.** On the home page, diagonal rain crosses the drawn apartment fronts as the sunny first screen scrolls away.
- **Snow.** Snow drifts across the Teller County photo as the maintenance links come into view, on the home page and in What We Do's Property Maintenance section.

With reduced motion, or in a browser without scroll timelines, the scene is sunny and the snow is still. The face, the words, the links, and the photos never move.

## Suggested edits

Your words are here as you wrote them. These are for you to decide.

### Numbers that disagree

- **Residents per year:**
  - "nearly 1,000 residents per year" (home);
  - "nearly 1,500 residents per year" (What We Do);
  - "1,350+ residents" (Financial Donations);
  - "800 residents" (North Weber).
- **Properties:**
  - "25+ communities" (What We Do);
  - "over 25 multi-family properties" (Properties);
  - "27 affordable housing communities" (Financial Donations);
  - "600+ apartments at over 2 dozen properties" (Our Story);
  - "513 apartments … across 23 properties" (North Weber);
  - "29 properties and 844 affordable housing units" (the Sunrise at Shiloh Mesa announcement).

  This site keeps each page's own words and uses one figure per sentence, with no stat strip. Pick one count and use it everywhere.
- **"2021-2022 CONTRIBUTIONS"** heads the giving breakdown on Ways to Give. If newer figures exist, update it.
- **"The Impact of Your Giving"** on Financial Information is a 2022 picture of text ($25, $100, and $1,000 gifts). It is not used here. Confirm the amounts before you use it again.

### Out of date or confusing

- **Colorado Gives or Give Lively.** Two 2023 newsletters link to Give Lively, and everything else goes to Colorado Gives. This site sends every Donate link to Colorado Gives. Confirm that is current, and close the Give Lively page if it is not.
- **RentCafe.** The Habitability Request page names RentCafe.com as the tenant portal. Every other resident link goes to AppFolio, and your August 2026 newsletter says "WE'RE SWITCHING FROM RENTCAFE TO APPFOLIO!" The habitability text is kept word for word here. Update it to AppFolio on your side.
- **Sunrise at Shiloh Mesa** was listed twice in the old menu (Properties and Greccio Commercial), with two pages: the leasing page and the groundbreaking announcement. Both are kept. Consider merging them.
- **Meet the Team** is an untouched Wix template (Don Francis, Founder & CEO; info@mysite.com; 123-456-7890), and it is in your sitemap. It answers "gone" here. Take it down on Wix too.
- **The winter photo** on Home and What We Do comes from the Teller County post. It is described plainly, with no place named. Confirm where it was taken.
- **Valley View Place** is listed in "Woodland Springs, CO 80863" on Greccio Commercial. The Teller County post says Woodland Park.
- **Teller County's office phone** is 719-578-0030 on the live page, which is your fax number. This site shows your main line there. Confirm the right number.
- **Bentley Commons Leasing's** search description says "Explore Bentley Commons at 1015 East Pikes Peak Avenue," your office address. The property is at 2715 Bentley Point. The "first full month FREE" offer says "ENDING SOON." Confirm it is still on.
- **The Atrium's** "Qualifying Incomes" table has a dash and no amount for each household. The table is left out here, since there is nothing to show. Add the amounts, or drop the heading on Wix.
- **The Kittyhawk email** is set in capitals, CENTRAL@GRECCIO.ORG. It is lower case here.
- **The Habitability Request page:** the Warranty of Habitability list jumps from item (IV) to (VII), then runs (VIII), (IX), (X), (XIII), (XV), and (XVI). This site shows it word for word, gaps included, from one fresh copy of your page (December 19, 2026). Check that the list is complete.
- **Older newsletters as text.** 37 issues are images only. Each image opens full size here, but a screen reader can't read them. Transcribe them, newest first, as the 2026 issues were.
- **QR codes in the newsletter images.** 25 newsletter images hold QR codes with Facebook click IDs (22 to Sunnyside Market and 3 to Silver Key), and 13 use `http://` short links (12 through bit.ly and one through qrs.ly). The images are yours and are unchanged here. For new issues, use direct `https://` links with no click ID, and scan each code before you publish. Replacement artwork for the old issues is your call.
- **Audit PDF properties.** The 2022 audit's Title property names a different foundation. The 2023 audit's title says 2022, and it and the 2025 audit carry internal workpaper labels and "In Process." The 2024 scan names the office scan queue and device model. Ask the auditor for public copies with accurate titles and no internal properties. The files here are byte for byte your originals until then.
- **Social Security digits on a check.** The Enterprise Zone section on Financial Donations asks donors to write the last four digits of their Social Security number on a check. Anyone who handles the check can see them. Confirm the current process, and offer a private way to give that number if it is still needed. This site collects nothing.

### Wix leftovers

- **Slugs:**
  - `/copy-of-teller-county` is your Teller County page. Consider `/teller-county`, with a 301 from the old address.
  - `/post/manage-your-blog-from-your-live-site` holds the Adopt-A-Family 2021 spotlight. Consider a clearer slug, with a 301.
  - `/post/march-newsletter-1` and `/post/october-newsletter-1` are second copies of their month's address. The two October posts share a title, so here each page title adds its year (2022 and 2023).
- **Volunteer Opportunities:**
  - The large words over each photo don't always match the card beside it: "Leasing Help" sits over Clerical Help.
  - The page repeats every opportunity's name as two headings.
  - A placeholder heading, "Name, Title," sits over Gordon's quote. Here his words are a quote set off with his name, "Gordon, Volunteer."

### Spelling and typing, left as you wrote it

- "REQUEST MAINTAINANCE" in the footer. Here it is the link "Request maintenance," spelled right, since it is a label, not your sentence.
- "El Paso Country Enterprise Zone" and "multiples the value" on Financial Donations.
- "maintaining a sounds and sustainable operation" and "Claudia did more that start a nonprofit" on Our Story.
- "Addtl. Partners" on What We Do.
- Gordon's quote on Volunteer has no opening quotation mark. Here it is set as a quote, with no marks added.
- Your newsletters print the address "Resident Resources@greccio.org," with a space. The transcripts keep it as printed. The address probably has no space.

### Text that was changed

`docs/copy-changes.md` lists every change: dashes set as other punctuation, ranges written with "to," capitals set in sentence case, tracking links removed, and a few joined lines.

## Judgment calls

**The concept**

- **The phone logo.** At 390 pixels the logo is 81 pixels wide, as in the concept. The heart is already hidden there, and "See if you qualify" takes the room the logo would need. At 376 pixels and below, where the call becomes the phone symbol, the logo grows to 109. Your name is in the footer and in every page title.
- **The phone header.** The concept used 16-pixel type in the header on phones. The series floor is 17. At 17 pixels, "See if you qualify" no longer fits beside the logo below 376 pixels. So the phone symbol, with the same accessible name, takes over at 376 pixels and below, not the concept's 352. At 352 pixels and below, the resident bar wraps to two lines.
- **Section headings stay in view.** On long pages, such as Our Story, GPR Properties, and Greccio Commercial, each section heading sits in its own column beside the words on wide screens. It stays in view as the words scroll by, so no heading sits alone over empty space.
- **Events.** With no event to come, `/event-list` puts its empty line right under the page title, not in an empty band below it.
- **M & O Properties 1 to 4** have names and nothing else on greccio.org. They are a plain list under "M & O Properties," not four headings over nothing.

**Words**

- **Transcripts.** Staff and partner names in the 2026 newsletters, such as Doug Yamaguchi and Cristal Hubbard, stay as printed, because a transcript is word for word.
- **Labels with no source** on your site, such as "Skip to content," "Read it on issuu," and "Open the PDF," are in `docs/labels-ok.txt` with a reason for each.
- **The home page** has 325 visible words in the page itself: 308 in the main part and 17 in the header. The line under the headline now starts with your "We own and manage over 25 multi-family properties across El Paso & Teller Counties." The concept had 305 in the main part. The footer adds 259 more, most of it the two legal notices that must stay word for word, and the preview note.

**Pages, files, and checks**

- **Five partner logos were downloaded by mistake** while fetching post images: the Colorado Gives Day badge, Trimountain, Pikes Peak United Way, a Donate Now badge, and your logo with its tagline. The brief said not to fetch partner logos. All five were deleted before anything was committed, and `scripts/fetch-images.mjs` now skips them.
- **The URL map** began with 108 proposed rows. It ends with 114: 108 kept (101 pages and 7 PDFs) and 6 gone. Greccio's sitemap listed `/blog` twice, and it is one row here.
- **New checks.** `check-faces` makes sure the drawing, the rain, and the header never cover the portrait's face. `check-modes` covers simulated color vision, forced colors, and more contrast. `check-lines` keeps links in sentences as words and the giving levels true to your page. `check-guards` brings the Day 18 site's hostile tests here; its Legacy Brick tests have no counterpart on your site, and the resident portal stands in their place.
- **Section casing.** The home page's section headings are in sentence case ("Resident resources," "Property maintenance," "How you can help"). What We Do keeps your "Property Maintenance."
- **Phones were emulated** in desktop Chrome at 320, 360, 375, 390, and 414 pixels. No physical phone was used.
