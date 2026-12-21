# Handoff: The Matthews House

This is a rebuild of [thematthewshouse.org](https://www.thematthewshouse.org/) for The Matthews House in Fort Collins and Loveland. It is Day 21 of [Elf Days](https://elf.rolln.ai/), a series of sites built as gifts for Colorado nonprofits. It uses your words, your photos, and your facts as they stood on December 21, 2026.

## What you received

- **The preview:** https://matthewshouse.elf.rolln.ai/ (also https://elf-matthewshouse.vercel.app/). Search engines are told to stay away from it, and every page says it is a volunteer-built concept, not your official site.
- **53 pages, every one at its old address:**
  - the home page, the youth shelter (The Landing), the four program pages, Program Referral, About Us, Our Work, the 2025 annual report, Contact, and the 404 page;
  - giving: Ways to Give, the Child Care Contribution Tax Credit, Business Membership, Volunteer, and the End-of-Year Campaign 2026;
  - the three "I want to help" pages (My Friend, My Teen/Young Adult, and My Student), and the Privacy Policy;
  - News/Blog and all 31 posts, with their text and dates;
  - Events, which lists events from the editor and hides each one when it ends.
- **Every old address has an answer.** 54 are kept, 3 redirect (301) to the page that now carries them, and 23 answer "gone" (410). `docs/url-map.csv` has all 80 rows, each with its reason.
- **The phone is always in reach.** A yellow dock at the bottom of every page, at every width, holds The Landing's number, 970-699-3886, as a call link, and Get help, which opens the help section of the shelter page with your four emergency numbers.
- **An editor** for what changes during the year (see "Edit content").
- **No trackers, no pop-ups, no chat, no forms, and nothing embedded from another site.** Google Analytics, Google Ads, the Meta pixel, and the Bloomerang tracker are not here.

## Run it locally

```
fnm use                # Node 24, from .node-version
corepack enable        # pnpm 10.28.2, from package.json
pnpm install
pnpm dev               # http://localhost:4321
pnpm build             # the checks, then the site, then more checks
node scripts/serve.mjs 41873   # serves the built site at http://localhost:41873
```

`pnpm build` stops at the first failure. Results are from December 21, 2026:

| Check | What it guards | Last result |
| --- | --- | --- |
| `check-secrets` | No auto-login link, session token, key, Mailchimp or ad click id, Facebook link wrapper, or tax filing in `docs/`, `src/`, or `public/` (security review S2 and S4) | 3,705 addresses in 312 files, none flagged |
| `contrast` | The color tokens on every ground: 4.5 to 1 for words, 3 to 1 for buttons and the focus ring. White never goes on yellow | 13 pairs pass |
| `check-uploads` | Editors can upload images only, and no PDF is served from this site | 58 photos |
| `check-pdfs` | Any PDF in `public/` must be reviewed and listed by SHA-256, and none may hold Form 990, Schedule B, or Form 8879-EO text. It tries itself on made-up filings first | No PDFs here; the self-test refuses 4 filings, an unlisted file, a moved file, and an unsigned approval |
| `check-guards` | Hostile cases against the link rules, the text formatter, editor sign-in, and the release script. Donate and the volunteer sign-up can't be swapped, changed, or dropped, and a Form 990 or other tax filing is refused wherever it is written | 484 cases pass |
| `check-vendor` | The editor's files are the published Decap CMS 3.18.0, byte for byte | 98 files |
| `check-words` | Every line of text against the saved copy of your site (`docs/crawl/`). A line that differs must be listed in `docs/words-ok.txt`, with its reason | 1,089 lines, 12 listed, 0 problems |
| `check-paragraphs` | No sentence is split into two paragraphs | 60 files, 0 problems |
| `og --check` | Share cards are present, and each post with a cover has its own card (design review D11) | 9 of 9 cards; 5 of 5 posts with a cover |
| `check-map` | The URL map, the pages, and the routes agree | 80 rows: 54 kept, 3 redirected, 23 gone |
| `check-links` | Every link on every built page. Every Donate goes to Qgiv, the open volunteer positions to InitLive, the header's Volunteer to `/volunteer/`. Every phone number is a `tel:` link. Every email link is one thematthewshouse.org mailbox. The three live-form links and three outside forms each sit on their own page. The required Donate, volunteer, and form links each sit in their own section, and taking any one away fails (security review S5). No link to an address that answers 410 | 1,728 internal links and 1,193 outside addresses on 55 pages, 67 Donate links, 18 placed and required links each caught when taken away, 0 problems |
| `copy-check` | No em dash, spaced en dash, or hyphen set as a dash, and Oxford commas. Your own sentences that keep a dash are listed in `docs/copy-check-ok.txt` | 55 pages, 0 findings |
| `check-legal` | "EIN: 20-2894339" and the office address, phone, and email, word for word on every page | 55 pages, 0 problems |
| `check-labels` | Every heading, link, and button is in your words, or listed with a reason in `docs/labels-ok.txt` | 2,598 labels, 0 problems |
| `check-cms` | The editor has a field for everything in the content, and no other organization's name is in the output | 67 files, 0 problems |
| `words` | The home page stays under 450 visible words | 443 (header 15, main 303, footer 125) |

These run against the served copy in Chrome, through Playwright. `pnpm check:browser` runs them all:

| Check | What it guards | Last result |
| --- | --- | --- |
| `check:motion` | The two motions, and nothing else: the receiver's cord on the home page's first screen, and the rotary phone's finger wheel in From Day One (home) and the /about-us/ story. Each follows the scroll to its end; with reduced motion, and in forced colors, both stand still | 142 checks pass |
| `check:call` | The shelter phone and Get help are on screen and pressable at every scroll stop on every page. Nothing fixed or sticky covers the first screen's headline, number, or schedule note, a page's title, or a page's last words. Get help opens the shelter page at its help section (design review D1) | 4,338 stops on 54 pages at 320×568, 390×844, 768×1024, 1024×768, 1280×720, 1440×900, 1920×1080, and 640×360 at 200% pass |
| `check:dates` | An event leaves `/events/` when it ends, Fort Collins time, with no rebuild, and "There are no upcoming events." takes its place. `?date=` works on the preview hosts only. The phone menu opens, closes on Escape, returns focus, and works with no script | 29 checks pass |
| `check:faces` | No text touches a photo | 362 photo views on 54 pages at 4 widths pass |
| `check:figures` | No strip of three or more big numbers | 106 page views at 1440 and 390 pass |
| `check:sizes` | No photo is drawn wider than its file | 65 pictures in 106 page views pass |
| `check:overlap` | Text reads against the real pixels behind it, with the dock and the sticky header where they really are at the top and end of each page | 27,027 lines on 54 pages at 6 widths pass |
| `check:edges` | Everything lines up on the twelve-column grid, never wider than 90rem | 5,128 items on 53 pages pass |
| `check:overflow` | Nothing runs off the page | 53 pages at 5 widths pass |
| `check:type` | No text under 17 pixels on a phone, and no phone number broken across two lines | 1,671 numbers, 21,305 pieces of text pass |
| `check:focus` | Every link and button shows the focus ring, is on screen, and is at least 48 pixels tall (links inside a sentence are exempt) | 4,163 stops on 54 pages at 390 and 1440 pass |
| `check:headings` | Headings sit with their own words, one h1 per page, no skipped levels, and no rendered line over 80 characters (design review D3) | 1,952 headings on 53 pages at 6 widths pass |
| `check:lines` | A link inside a sentence stays a word in the line, an arrow stays beside its last word, and no row of three or more equal card columns (design review D2) | 2,310 links and 670 arrows pass |
| `check:modes` | Text still reads at AA with protanopia, deuteranopia, tritanopia, and no color; forced colors keep borders and the ring; more contrast edges every button | 317 text pairs on 16 pages pass |
| `check:axe` | axe-core accessibility rules | 0 violations on 54 pages at 390 and 1440 |
| `check:redirects` | Every old address answers as the map says, live (`docs/redirect-check.md`), and on the preview both sign-in addresses answer 503 with no redirect (security review S3) | 80 of 80 rows pass on December 21, 2026, on both hosts, with no chains: 54 at their exact path, 3 one-hop 301s, and 23 410s. 55 paths without their slash take one 308. `/api/auth/` and `/api/callback/` answer 503 directly. All 141 answers carry `noindex, nofollow` |

Lighthouse 12.8.2, mobile, on the live preview, December 21, 2026:

- **Pages:** the home page, the shelter page, About Us, the end-of-year campaign, and Youth & Young Adult Programs.
- **Scores:** performance 95, 94, 96, 100, and 99; 100 for accessibility and best practices on all five.
- **SEO:** 69, only because of `is-crawlable`. The preview asks search engines not to index it, on purpose.

## Edit content

The editor is at `/admin/`. On the preview it opens so you can look, but sign-in is off and nothing can be saved. On your own domain, with sign-in set up (see "Own the CMS and auth"), an edit becomes a draft, then a review, then a published page.

| In the editor | What it holds |
| --- | --- |
| **Pages** (12) | The four program pages (each with its phone and the referral link), Our Work, Ways to Give, the tax credit page, Volunteer, the three "I want to help" pages, and the Privacy Policy. Each has a heading, a line under it, a photo and where its crop keeps its subject, links under the head, and the text |
| **Posts** (31) | Title, date, cover photo, and text |
| **Events** | Title, start and end in Fort Collins time, language, place, address, summary, and a registration link. An event leaves `/events/` by itself when it ends |
| **Team and board** (14) | Name, role, group, order, year they started, email, photo, and photo description. Board members are text only |
| **Settings** (7) | Contacts and the footer (the office, the five locations and their hours, the four emergency numbers, social links), the home page, the end-of-year campaign, the shelter page, About Us (the story and partners), Business Membership (tiers and members), and the 2025 annual report |

Some things to know:

- **The four emergency numbers** live in one place, Settings, Contacts and footer. The shelter page's Get help section, Contact, Program Referral, and the footer all read them from there. The build stops if one is missing.
- **Donate is pinned.** Every "Donate" and "Donate Now" goes to https://secure.qgiv.com/for/thematthewshouse/, and "View Our Open Volunteer Positions" to https://app.initlive.com/JE/p1iach8ozggtu0. Both are pinned in `src/lib/link-hosts.json`. In a page, write `pinned:donate` or `pinned:volunteer`. An editor can't point those words anywhere else. Change them in a reviewed commit.
- **The campaign ends on its own.** Its end date (December 31, 2026, 11:59 pm) is in Settings, End-of-year campaign. The home page's campaign link hides itself after that, with no rebuild. The gift levels stay as you wrote them. There is no "raised so far" figure and no countdown.
- **Three links go to your live pages,** because those pages hold forms this preview does not copy: the program referral form, the contact form, and the newsletter sign-up. Each address is in `src/lib/link-hosts.json`, under `fixed`, with the one page it belongs on.
- **Three outside forms** each have one page: the SafeCare referral form (Parent & Caregiver Programs), the Tax Credit Form (the tax credit page), and the board application (Volunteer).
- **An email link** is one address at thematthewshouse.org.
- **Any other outside link** must be on a host listed in `src/lib/link-hosts.json`. The build message names the page and the address.

## Deploy

The preview is the Vercel project `elf-matthewshouse` (team rolln), on Node 24. It has no Git connection. One command, run in `sites/matthewshouse/`, deploys it:

```
node scripts/release.mjs
```

It deploys only a clean tree whose commit is already pushed. It refuses to start if the folder is linked to any project but the one in `scripts/release-target.json`, or if the Node versions disagree. Then it runs `vercel build --prod` and `vercel deploy --prebuilt --prod`, and reads the deployment record back to confirm the project and the commit.

The headers and routes are in `routing.json`, not `vercel.json`. `pnpm build` writes them into the finished output: headers first, then the three redirects, then the 23 "gone" answers. Keep new rules out of `vercel.json`, because Vercel would put them ahead of these.

Link the folder once before the first release: `vercel link --yes --project elf-matthewshouse --scope rolln`, in `sites/matthewshouse/`. Never link or deploy `gallery/`, which belongs to the concepts project. The release script pulls the production settings in a throwaway folder outside the site and copies back only `.vercel/project.json`.

After each deploy:

```
curl -sI https://matthewshouse.elf.rolln.ai/ | grep -i x-robots-tag
node scripts/check-redirects.mjs https://matthewshouse.elf.rolln.ai
```

The second asks for every old address, with a short pause between each, and writes `docs/redirect-check.md`. Commit it.

On your own Vercel account:

1. Put your project and team IDs in `scripts/release-target.json`.
2. Import the repository and set the root directory to this folder.
3. Leave the build command as it is.

Settings, all optional (`.env.example`):

| Variable | What it does |
| --- | --- |
| `SITE_URL` | The public address, for canonical links, the sitemap, and share images. Set it to `https://www.thematthewshouse.org` at cutover |
| `INDEXABLE` | `1` only on your own domain. It removes the noindex tag and the "About this preview" note |
| `CMS_REPO`, `CMS_BRANCH`, `CMS_PATH_PREFIX` | The GitHub repository, branch, and folder the editor writes to |
| `CMS_SIGN_IN` | `1` turns editor sign-in on |
| `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | Your GitHub App's values. Set them in Vercel, never in the repository |

## Own the CMS and auth

Nothing here depends on rolln or Elf Days once you take it.

1. **Copy this folder into a repository in a GitHub organization you own.** Use a private one if drafts should stay private.
2. **Create a GitHub App in that organization** with read and write access to Contents and Pull requests, and nothing else. Set its callback URL to exactly `https://www.thematthewshouse.org/api/callback/`, with the slash at the end: that is the handler's own address, so GitHub reaches it with no redirect first. A classic OAuth app does not work here, on purpose: its token could reach every repository an editor can write to.
3. **Install it on that one repository.** The site refuses an editor whose sign-in reaches any other.
4. **In Vercel,** set `CMS_REPO` to `your-org/your-repo`, `CMS_SIGN_IN` to `1`, and the App's client ID and a client secret.
5. **Who can edit** is whoever can write to the repository. Ask each editor to turn on two-factor sign-in, and protect the main branch so a second person approves each change.
6. **Protect `/admin/` on your own domain** with a firewall rule or Vercel protection before real editing starts, then check that a signed-out visitor is refused.
7. **Keep previews private** with Deployment Protection.
8. **Test the first sign-in.** Sign-in has never run against GitHub, because the preview has no App and no repository.

Sign-in refuses to run on `*.elf.rolln.ai` and `*.vercel.app`.

## Removing noindex at cutover

Do these in order, before thematthewshouse.org points at this site.

1. **Give the live forms a new home.** The preview sends people to your WordPress site for the program referral form (Community Care Link), the contact form, and the newsletter sign-up. Once your domain is this site, those links would lead back to the page they are on. The next section says what each needs.
2. **Set `SITE_URL=https://www.thematthewshouse.org` and `INDEXABLE=1`** in Vercel. The `X-Robots-Tag` header switches itself off on your domain.
3. **Take `check-words` and `check-labels` out of `pnpm build`** in `package.json`. They hold each page to what your site said on December 21, 2026, so they would stop your own new words. Keep `check-legal`.
4. **Point both hostnames at Vercel,** with `www` as the main address.
5. **Run the check:** `node scripts/check-redirects.mjs https://www.thematthewshouse.org`.
6. **Submit `/sitemap-index.xml`** in Google Search Console.
7. **Set up editor sign-in,** with `/admin/` protected first.

### What the preview does differently, on purpose

- **The editor's shell is public.** Anyone can open `/admin/` on the preview. Sign-in is off, both sign-in addresses answer 503, and nothing can be saved.
- **Every answer from this site carries `noindex, nofollow`,** including the 404, the redirects, and the 410s.
- **Two answers come from Vercel's edge, not from this site,** so they don't carry both robots directives. The `http://` address answers 308 to `https://` with no robots header, and the blocked source map (`/admin/decap/decap-cms.js.map`) answers 403 with `noindex` only. Neither serves a page or a file. Every answer the site itself gives carries both (security review S6).
- **`?date=2026-12-10`** on a preview address shows the site as it would look that day, so you can watch the December Parent Café sessions appear and leave. It does nothing on your own domain.

## Forms, embeds, and outside links

Nothing on the preview posts anywhere, and nothing from another site is embedded.

| On thematthewshouse.org | Here | At cutover |
| --- | --- | --- |
| Donate (header and footer) | Every Donate goes to https://secure.qgiv.com/for/thematthewshouse/, pinned. Donate is in the header on every page | Nothing to do |
| End-of-year campaign (Qgiv, countdown, "$… raised") | The gift levels word for word and Donate Now to Qgiv. No raised figure and no countdown. The weekly stories and the flipbook are not copied | Change the end date and levels in Settings for the next campaign |
| Older Bloom (Kindful) donation page | Not linked; `check-links` refuses it | Close it if no longer used |
| Program referral (Community Care Link script) | `/program-referral/` keeps its address and links "Refer or Sign Up" to your live form. Every program page links `/program-referral/` | A referral form you own, then its address in `link-hosts.json`, under `fixed` |
| SafeCare referral (Office of Early Childhood) | "Referral Form" links out from Parent & Caregiver Programs | Nothing to do |
| Tax Credit Form (Google Form) | Links out from the tax credit page | Nothing to do |
| Board application (Google Form) | Links out from Volunteer | Nothing to do |
| Volunteer positions (InitLive) | "View Our Open Volunteer Positions" to InitLive, pinned. The header's Volunteer goes to `/volunteer/` | Nothing to do |
| Contact form (Elementor) | `/contact/` lists the five places with numbers and hours, the email, and "Message or Question" linking to your live form | A form you own, or keep the email link alone |
| "Let's Talk!" chat pop-up | Not copied | Nothing to do |
| Newsletter (Mailchimp, Elementor) | The footer's "Join our mailing list for updates & newsletters" links to your live home page, where the sign-up sits | A sign-up page you own, then its address under `fixed` |
| Giving Guide | Not linked | Put it on a page you own if you want it back |
| Form 990 (the footer's "View Our 990") | Not linked, mirrored, or served. The saved crawl keeps only the year and media id, with the note "withheld: tax filing, not linked or served" | Read the privacy notice below before you link it again |
| Google Map (shelter) | A plain link to The Landing on Google Maps | Nothing to do |
| Parent Café video (Gary Darling post) | A link to YouTube | Nothing to do |
| Online store and Work With Us (Indeed) | Footer links, as on your site | Nothing to do |
| Social | Facebook, Instagram, and YouTube in the footer | Nothing to do |
| Analytics and trackers | None | Add your own analytics if you want them |

No PDF is served from this site, and no tax filing is linked from it.

### Privacy notice for The Matthews House

thematthewshouse.org links its Form 990 filings. The footer's "View Our 990" link on every page opens a public-inspection PDF, and your media library holds the 2023 and 2025 public-inspection PDFs. (An earlier version of this handoff called the footer link a Google Drive link. The crawl shows it opening the 2025 PDF in your media library.)

Before you link either file again, open each copy and check it for:

- e-file authorization pages (Form 8879-EO);
- e-file PINs and signatures;
- contributor names and addresses (Schedule B).

The public-inspection copy of a 990 should have none of these. If either file has them, take it down and ask your preparer for a public copy. Nobody on this project opened either file, and this preview does not link to, copy, or serve them. The build stops if a tax filing's address is written anywhere in this site's files (`scripts/check-secrets.mjs`).

### Two Google files to check

Your site linked a Giving Guide on Google Drive (from Ways to Give) and a Google Sheets resource list (from the Collaborative Community page). This site's files now keep only the host of each, with the address withheld, but the full addresses are still in earlier commits of this project's history. Nobody on this project opened either file. Open each one's sharing settings in Google Drive and limit them if they are wider than you mean (security review S2).

## Old links and redirects

`docs/url-map.csv` has every old address. Change it there; the build stops if the map, the pages, and the routes disagree.

- **Every kept page is at its old address,** with the slash at the end, as WordPress writes them.
- **Redirected (301), one step each:**
  - `/my-family/` to `/parent-caregiver-programs/`. It is in your old "I Want To Help" menu but answers 404 on your site, with no words of its own;
  - `/series/parent-cafe/` and `/series/parent-cafe-genesis-project/` to `/parent-caregiver-programs/`, which describes Parent Café.
- **Gone (410):**
  - ten past event pages (`/event/...`), all dated 2026 or earlier;
  - two event series with no upcoming dates (`/series/building-brain-bosses/` and `/series/rock-garden-concert-series/`);
  - eight venue pages and one organizer page from the calendar plugin, with no content of their own;
  - `/social-links/` and `/elementor-5133/`, page-builder leftovers.

## Brand rationale

Haydn looked at the concepts on December 21, 2026 and chose GPT's "Keep in Touch" (`concepts/gpt/`), and asked for it to be built out fully. This site is that concept, ported to every page. "Keep in Touch" is the concept's name, from Jerri's own words in From Day One ("Then we could keep in touch with each other"); it never appears as a heading.

**The idea.** The story of The Matthews House starts with a phone: Jerri gave a young man $10 for phone minutes so they could keep in touch. The site's two drawings come from that. A receiver sits beside The Landing's number on the first screen, its cord running off toward the edge, and a rotary phone sits beside From Day One. A yellow dock at the bottom of every page keeps the shelter line one tap away.

**Type.** Fraunces, a soft, warm serif, carries headings and the founder's words. Atkinson Hyperlegible, made for low-vision readers, carries everything else. Both are self-hosted with their SIL Open Font Licenses (`public/fonts/`). Body text is 18 to 20 pixels with a 63ch measure, nothing on a phone is under 17 pixels, and phone numbers use tabular numerals.

**Color.** Five tokens, each with one job: navy #152C3F (headings, the first screen, the footer), body #324D62 (text), paper #FBF8F0 (the ground), cream #F2EEDC (lines and quiet grounds), and yellow #FACA47. Yellow appears only on the founder story, Donate, and the dock. White never goes on yellow, and every pair is checked in the build.

**Layout.** A twelve-column grid, at most 90rem wide, on every page. Story rows use six columns of photo and five of words. On phones the photo comes first, and no bright band sits right under a dark one.

**Motion.** Two, in CSS only, behind `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`: the receiver's cord on the home page's first screen, and the finger wheel turning in From Day One and on the /about-us/ story. With reduced motion, or in a browser without scroll timelines, the drawings simply stand still.

## Suggested edits

Your words are here as you wrote them. These are for you to decide.

### Numbers that disagree

This site uses the 2025 annual report's figures, in sentences, with no counters. Pick one count for each and use it everywhere.

- **Youth homelessness:** "1,600 youth and young adults are reported homeless" (home page) against "over 1,800 youth and young adults in Northern Colorado are homeless" (/about-us/, kept here as written).
- **Young people served:** "400+ young people are served annually" (home page) against 303 youth and young adults in the 2025 annual report.
- **Families helped:** "1,200+ families helped each year" (home page) against 835 families in the 2025 annual report.
- **The founding year:** /about-us/ says "In 2005, our founder met a young man in Old Town Fort Collins," and the post "From Day One" says "In 2004, The Matthews House didn’t exist." Each page is quoted as written; the home page uses /about-us/'s wording.
- **The tax credit threshold:** the campaign page says "All donations over $250 qualify," and the tax credit page says "qualifying monetary donations ($250 or more)." This site says your gift "may qualify" and links the tax credit page everywhere but that page. The campaign's $250 level keeps its own note, "Gifts at this level also qualify for the 50% back Colorado Child Care Contribution Tax Credit."
- **Nicole Armstrong's phone:** 970.472.0609 on Business Membership, 970.472.4293 on Ways to Give.
- **The vision statement** reads differently on Our Work and in the 2025 annual report.

### Hours

- **The House:** /contact/ says "Drop-in hours are Monday – Wednesday | 12 am – 6 pm" ("12 am" is midnight, likely meant as noon), while /shelter/ says Mondays and Wednesdays, 12 to 5 pm. Hours appear here only on /contact/, as you wrote them ("12 am" kept), with "to" in place of the dash.
- **The Landing:** /contact/ gives drop-in hours of "Sunday – Saturday | 12 – 5pm," while /shelter/ says it is open 24 hours a day, 7 days a week, and "Please call for an updated shelter schedule." The shelter page here gives the number and that sentence, not hours.

### Out of date or broken

- **`/my-family/`** is in your "I Want To Help" menu but answers 404. It redirects to Parent & Caregiver Programs here and is out of the menu.
- **Old posts' images:** about 40 images in older posts point to `wp-content/uploads/` files that now answer 404. Those posts run without them here.
- **A misspelled address:** "Experiential Education Expansion" gives andy@thematthewhouse.org (no s), which goes to someone else's domain. The sentence is cut here.
- **The hidden planned-giving widget** ("Add Your Heading Text Here," "Lorem ipsum") is in every page's HTML on your site. It is not copied.
- **Events:** the brief counted 11 past events; the sitemap has 10. All are past and answer 410.
- **The program referral page's intro** is inside the Community Care Link embed, so it could not be copied; this page opens with the home page's line about the programs.

### Spelling and typing, left as you wrote it

- "The Matthew House" for The Matthews House (the tax credit page and the Gary Darling post).
- "THM" for TMH (Jacinda Sprincz's bio).
- "Is the shelter be open 24/7?" (the shelter FAQ).
- "access to community and connection **help find tools" (home page, a stray "**"; that text is not on the new home page).
- "Northern Colorado'sYouth" (the NoCo Unify post's title).
- "Beneficaiary" and "Securites" (the hidden planned-giving widget, not copied).

### Text that was changed

`docs/copy-changes.md` lists every change: spaced dashes rewritten as a colon, a semicolon, a comma, or "to"; capitals set in sentence case; a few subheads made headings; and every cut.

## Judgment calls

**The concept**

- **Get help** is the help section of the shelter page (`/shelter/#get-help`): the four emergency numbers, then The Landing's facts, then the "I Want To Help" pages. The header's Get help and the dock both go there.
- **The shelter line has two homes (design review D1).** Below 62rem the yellow dock holds it at the bottom of the screen. From 62rem up the dock is gone and the header is sticky instead, with "Youth shelter line, 24/7" and 970-699-3886 beside Get help, in navy on paper, so nothing fixed sits over the first screen. Between 62rem and 84rem (992 to 1,343 px) the four page links fold behind the menu button, so the line, Volunteer, Get help, and Donate keep one row.
- **The label** is "Youth shelter line, 24/7," which ties 24/7 to the phone line, as /contact/ does, not to the shelter, which /shelter/ says is sometimes closed.
- **Every crisis number is one field** in Settings, Contacts (shelter voice, shelter text, youth programs, and parents and caregivers). Every label, call and text link, and repeated sentence is built from those four, and the build stops if one is missing, doubled, or out of the order your emergency menu uses. 911 is fixed in code.
- **The footer is compact:** the office, the emergency numbers, two link lists, and Follow Us, to keep the home page under 450 words (438).
- **Inner pages** use the concept's parts only (design review D2): each heading beside its words (heading in columns 1 to 4, words from column 6), six-and-five story rows with a photo, ruled rows for a section's items, and one section on cream per long page (the `band` field names it). Prose is capped at about 70 letters a line.
- **Page labels** over titles stay only where they say something the title doesn't (D14): the campaign's "The Next Stop," "Business Membership Program," "I want to help" on the three audience pages, "Services we provide" on the shelter page, and the annual report's head and section names. The others were dropped.
- **About Us** opens with its own title, "About Us," then the founder's story, then "Our team & board of directors" over the team and the board (D5).
- **Business Membership's tiers** are one table, benefits down the side and tiers across. Where a benefit differs only in its number ("2 tables of 8," "1 table of 8") it is one row, and each cell gives that tier's own words. "Included" marks the same benefit in a tier's list; it is listed in `docs/labels-ok.txt`. On phones each tier is its own list, as on your page.
- **The campaign** opens with an ambassador photo and shows Donate twice, in the head and at the foot.

**Words**

- **Your em dashes stay** inside your own sentences, each listed in `docs/copy-check-ok.txt`. Spaced en dashes and hyphens set as dashes were rewritten, each listed in `docs/copy-changes.md`.
- **Counts** appear only in sentences, from the 2025 annual report, each listed in `docs/words-ok.txt`. Our Work's national statistics and undated impact numbers are cut. The volunteer page's counters are left out, because your page renders them as 0 without JavaScript.
- **Labels with no source** on your site ("Youth shelter line, 24/7," "This page isn’t here.," "This page is gone.," and the tier table’s "Included") are in `docs/labels-ok.txt`, with a reason for each.
- **Event titles** use a colon where your calendar used a dash ("Parent Café: Spanish").

**Pages and photos**

- **Lily, Mark, and Daniel** appear as text only. Their portraits are likely stock and are not used.
- **Staff photos** are described by name only. Board members are text only.
- **Business Membership** lists members by name from the 2025 annual report, not as a logo grid.
- **Three December Parent Café sessions** are in the editor as examples, all past by December 21, 2026, so `/events/` shows "There are no upcoming events." No future date was invented.
- **Checks adapted from Day 20:** a few browser checks were written for the farm site's layout. Here they measure this site's own rules: no rendered line over 80 characters (counted letter by letter), the dock and the sticky header in the overlap check at the top and the end of each page, no row of three or more equal card columns, and headings inside a list flagged only in written copy, since gift levels, campaign stops, and post lists head each item on purpose.
- **Required links are held by page and section** (security review S5): Donate and the volunteer link in the home page's giving block, both Our Work gift links, both Tax Credit Form links, and the others in `src/lib/link-hosts.json` under `required`. The build takes each one away in turn and must notice.
- **Phones were emulated** in desktop Chrome at 320, 390, 768, and up. No physical phone was used.
