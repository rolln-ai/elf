# Handoff: El Sistema Colorado

This is a rebuild of [elsistemacolorado.org](https://www.elsistemacolorado.org/) for El Sistema Colorado (ESC) in Denver. It is Day 17 of [Elf Days](https://elf.rolln.ai/), a series of sites built as gifts for Colorado nonprofits. It uses your words, your photos, and your facts, as they stood on December 17, 2026.

## What you received

- **The preview:** https://elsistema.elf.rolln.ai/. Search engines are told to stay away from it, and every page says it is a volunteer-built concept, not your official site.
- **37 pages:** 32 at their old addresses, and 5 at clear new ones. Your board commitment PDF is at its old address too. Another 13 old addresses lead to the page that replaced them, and 230 answer "gone" (410). `docs/url-map.csv` has all 281, each with its reason.
- **An editor** for what changes during the year: events, staff, faculty, board, every page's text and photos, the four Google Forms, newsletters, annual reports, and your contact details.
- **No trackers, no pop-ups, no forms, and nothing loaded from another site.**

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
| `check-secrets` | No auto-login link, sign-in token, or key in `docs/` or `src/`, and no link to a file of yours on Google Drive, Docs, or Sheets |
| `contrast` | Every color pair on every ground: 4.5 to 1 for words, 3 to 1 for buttons, lines, and rings |
| `check-uploads` | Editors can upload images only, and `public/s/` holds PDFs only |
| `check-guards` | The link rules, the Donate button, the seven links that can't be moved, the text formatter, and editor sign-in, tested with hostile input |
| `check-vendor` | The editor's files are the published Decap CMS 3.18.0, byte for byte |
| `check-map` | The URL map, the pages, and the redirects agree |
| `check-words` | Every line of text against the saved copy of your old site |
| `strokes --check` | Both drawings of the 300 strokes hold exactly 300 |
| `check-cms` | The editor has a field for everything in the content |
| `copy-check` | No em dash, spaced en dash, or hyphen set as a dash, and Oxford commas |
| `check-labels` | Every heading, link, and button is in your words, or is listed with a reason |
| `check-links` | Every link, anchor, and outside address on every built page, and the seven fixed links each on its own page |

## Edit content

The editor is at `/admin`. On the preview it opens so you can look, but sign-in is off and nothing can be saved. On your own domain, with sign-in set up ("Own the CMS and auth"), an edit becomes a draft, then a review, then a published page.

| In the editor | What it holds |
| --- | --- |
| **Events** | Title, start, end, place, address, photos, and text. An event leaves the Calendar and the home page by itself when it ends, Denver time, with no rebuild. If it has a page of its own, it then joins the past events |
| **Staff, faculty, and board** | 4 staff, 10 faculty, and 6 board entries, with photo, title, order, and bio |
| **Pages** | The home page, After School Music and its seven ensembles, Early Childhood Music, Summer Programs, partners, partner preschools, stories, giving circles, and every other page |
| **Contact details, forms, newsletters, and reports** | Phones, email, address, hours, the four Google Forms, social links, newsletters, and annual reports |

- **A phone number or an address** changes once, in Contact details. Pages write `{{programs}}`, `{{development}}`, `{{email}}`, `{{ein}}`, or `{{address}}` where the fact goes.
- **A form** is written by its name: `form:interest`, `form:interes`, `form:families`, or `form:preschools`. Change its address once in Contact details, and every button follows. The build accepts only Google Forms there.
- **Donate** is pinned to one address in `src/lib/link-hosts.json`. An editor can't point it somewhere else, and a swap stops the build. Change it in a reviewed commit, in that file and in `src/content/settings/site.json`.
- **Seven links can't be moved in the editor,** because a wrong one would send an applicant or a donor to the wrong place: the volunteer, instrument, contact, and board forms, the board commitment PDF, your Colorado Gives page, and your Zeffy page. The editor changes only their words. Each address is in `src/lib/link-hosts.json`, under `fixed`, with the page it belongs on, and the build stops if that page loses it. Change one in a reviewed commit.
- **Any other outside link** must be on a host listed in `src/lib/link-hosts.json`. The message names the page and the address.
- **The 300 strokes** are a drawing, not a counter. If the sentence changes to another number, change the count in `tools/strokes.mjs` too, and run it.

## Deploy

The preview is the Vercel project `elf-elsistema` (team rolln). It has no Git connection. One command, run in `sites/elsistema/`, deploys it:

```
node scripts/release.mjs
```

It deploys only a clean tree whose commit is already pushed. It refuses to start if the folder is linked to any project but the one in `scripts/release-target.json`, or if the Node versions disagree. Then it builds, deploys, and reads the deployment record back to confirm the project and the commit.

The headers and redirects are in `routing.json`, not `vercel.json`. `pnpm build` writes them into the finished output itself: headers first, then the redirects, then the 230 "gone" answers. Keep new ones out of `vercel.json`, because Vercel would put them ahead of these.

Link the folder once before the first release: `vercel link --yes --project elf-elsistema --scope rolln`, in `sites/elsistema/`, never in `gallery/`, which belongs to another project.

After each deploy:

```
curl -sI https://elsistema.elf.rolln.ai/ | grep -i x-robots-tag
node scripts/check-redirects.mjs https://elsistema.elf.rolln.ai
```

The second writes `docs/redirect-check.md`. Commit it.

On your own Vercel account, put your project and team IDs in `scripts/release-target.json`, import the repository, set the root directory to this folder, and leave the build command as it is.

Settings, all optional (`.env.example`):

| Variable | What it does |
| --- | --- |
| `SITE_URL` | The public address, for canonical links, the sitemap, and share images. Set it to `https://www.elsistemacolorado.org` at cutover |
| `INDEXABLE` | `1` only on your own domain. It removes the noindex tag and the "About this preview" note |
| `CMS_REPO`, `CMS_BRANCH`, `CMS_PATH_PREFIX` | The GitHub repository, branch, and folder the editor writes to |
| `CMS_SIGN_IN` | `1` turns editor sign-in on |
| `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | Your GitHub App's values. Set them in Vercel, never in the repository |

## Own the CMS and auth

Nothing here depends on rolln or Elf Days once you take it.

1. **Copy this folder into a repository in a GitHub organization you own.** Use a private one if drafts should stay private.
2. **Create a GitHub App in that organization** with read and write access to Contents and Pull requests, and nothing else. Set its callback URL to exactly `https://www.elsistemacolorado.org/api/callback`, with no slash at the end. A classic OAuth app does not work here, on purpose: its token could reach every public repository an editor can write to.
3. **Install it on that one repository.** The site refuses an editor whose sign-in reaches any other.
4. **In Vercel,** set `CMS_REPO` to `your-org/your-repo`, `CMS_SIGN_IN` to `1`, and the App's client ID and a client secret.
5. **Who can edit** is whoever can write to the repository. Ask each editor to turn on two-factor sign-in, and protect the main branch so a second person approves each change.
6. **Protect the editor's pages on your own domain before real editing starts.** Cover `/admin` and everything under it with a firewall rule, or a Vercel plan whose protection covers production domains. Then check that a signed-out visitor is refused.
7. **Keep previews private.** Turn on Deployment Protection for preview deployments, since each draft can get an address of its own.
8. **Test the first sign-in.** Sign-in has never run against GitHub, because the preview has no App and no repository. It was tested only against a stand-in.

Sign-in refuses to run on `*.elf.rolln.ai` and `*.vercel.app`.

## Maintain the site

- Add events as they are set. Past ones leave by themselves. On December 17, 2026, your calendar had dates through August 13, 2027.
- Confirm the number of students each year (first under "Out of date" below).
- Run `pnpm outdated` and `pnpm audit` every few months. Every version is exact, so nothing changes until you choose. Decap CMS is copied into `public/admin/decap/`, so `pnpm audit` does not cover it.
- Share images are drawn by `node scripts/og.mjs`, and the icons by `node scripts/icons.mjs`.

## Removing noindex at cutover

Do these in order, before elsistemacolorado.org points at this site.

1. **Give the four Squarespace forms a new home.** This is the one that can break things. The preview sends people to your live site for the volunteer, instrument, contact, and board forms. Once your domain is this site, three of those links would lead back to the page they are on. The next section says what each needs.
2. **Set `SITE_URL=https://www.elsistemacolorado.org` and `INDEXABLE=1`** in Vercel. The `X-Robots-Tag` header switches itself off on your domain.
3. **Take `check-words` and `check-labels` out of `pnpm build`** in `package.json`. They hold each page to what your site said on December 17, 2026, so they would stop your own new words.
4. **Point both hostnames at Vercel,** with `www` as the main address, as it is today.
5. **Run the check:** `node scripts/check-redirects.mjs https://www.elsistemacolorado.org`.
6. **Submit `/sitemap-index.xml`** in Google Search Console.
7. **Set up editor sign-in,** with `/admin` protected first.

### What the preview does differently, on purpose

- **The editor's shell is public.** Anyone can open `/admin` on the preview, with its settings file and its script, so you can look. Sign-in is off, both sign-in addresses answer 503, and nothing can be saved. This is an exception for the demo only. On your own domain, protect `/admin`, `/admin/`, and everything under them first (step 6 of "Own the CMS and auth"), then check that a signed-out visitor is refused and an editor gets in.
- **Every answer from this site carries `noindex, nofollow`.** Two answers come from Vercel before the site is reached, and neither serves a page:
  - A plain `http://` address answers with a 308 to `https://`, with no robots header. The page it leads to has both words.
  - The editor's source map, `/admin/decap/decap-cms.js.map`, is blocked. It answers 403 with `noindex` alone. Keep the block.
- **A single deployment's own long address** (`elf-elsistema-...-rolln.vercel.app`) shows Vercel's team sign-in. That is Vercel's page, not this site's.

### Board files

- **Check who can open your board's files.** Your site still has a page, `/esc-board-portal-copy`, that links to finance files on Google. Check the sharing settings of each file there, and take the page down if nobody uses it. The files were never opened for this project. Here that address answers "gone" (410).
- **In this repository,** the saved copy of that page no longer has the links, and the build stops if one comes back. They are still in earlier commits of the Day 17 branches, whose history was not rewritten. The merge to main will be squashed, so main never gets them.

## Forms, embeds, and outside links

Nothing on the preview posts anywhere, and nothing from another site is embedded.

| On elsistemacolorado.org | Here | At cutover |
| --- | --- | --- |
| Zeffy annual giving form | Every Donate button, pinned | Nothing to do |
| Zeffy organization page (your header's DONATE) | A text link on `/giving-circles` | Nothing to do |
| Colorado Gives | A text link on `/cgd` | Nothing to do |
| Zeffy newsletter sign-up | A link in the footer | Nothing to do |
| After-school interest, English and Spanish (Google Forms) | Links on the home page and After School Music, the Spanish one marked as Spanish | Fix the Spanish address (first suggested edit) |
| Family class registration and preschool partner interest (Google Forms) | Links on the home page and Early Childhood Music | Nothing to do |
| Volunteer application (Squarespace), `/volunteer` | The page's words, and a link to your live form | A form you own (Google Forms works), then its address in `src/lib/link-hosts.json`, under `fixed` |
| Instrument donation (Squarespace), `/donate` | The same | The same. The form asks for the value of each item |
| Contact form (Squarespace), `/contact-us` | One Contact page at `/contact-esc`, with a link to your live form | The same, or drop the link and keep the phones and email |
| Board application (Squarespace), `/board-application` | The same | The same |
| YouTube videos (home page, Early Childhood Music, Social Media) | Links with the video's name | Nothing to do |
| Telemundo appearance, `/media-1-1` | A link on Social Media | Nothing to do |
| Annual reports (FlipHTML5) | One list at `/annual-reports` | Nothing to do |
| Newsletters (Zeffy) | One list at `/newsletters` | Nothing to do |
| `/s/ESC-Annual-Board-Commitment.pdf` | The same file at the same address | Nothing to do |
| Partner logo carousel | Partner names in a list that stands still | Nothing to do |
| Colorado Gives Day pop-up | Gone | |
| Store and the 2025 gala sponsorships | Gone (410). The kinds of sponsorship you still list are on `/giving-circles` | |

## Old links and redirects

`docs/url-map.csv` has every old address. Change it there, then run `pnpm redirects`. The build stops if the map, the pages, and the redirects disagree.

- **Clear addresses.** Community Partners was at `/new-page`, Partner Preschools at `/new-page-1`, and Faculty at `/teachers-1`.
- **New pages.** `/what-we-do` holds the mission, vision, history, and El Sistema story from your home page. `/giving-circles` holds its full list of giving levels.
- **Events.** Five are still to come. Eight past ones keep their pages because they have words or photos worth keeping. The rest were a date and a title, and answer "gone".
- **Menu folders** such as `/programs` go to the page they used to open.

## Brand rationale

Haydn chose a blend: "build Fable's concept with Opus's instrument stage." After seeing it, he found the jump from Fable's first screen into the full-width rehearsal photo "harsh and strange," and asked for GPT's first screen "but without the multicolor" burst. Then he missed "the fun background illustration behind the girl," so the burst came back behind her, and only behind her. Last, he found everything below the first screen "AI sloppy." Fable and GPT each redesigned it, the two were blended on Fable's base, and GPT critiqued the blend before it shipped. The briefs, both versions, the blend, and the critique are in `docs/home-redesign/`.

**From GPT's concept, "Concert Tees":** the first screen only. Your own cutout of a young violinist (from your Colorado Gives Day page) stands on the black of the shirt at the right, cut off by the section's foot, with the headline, the Kindergarten to Grade 12 line, and both interest forms beside her. Behind her is the shirt's burst, ring on ring from teal to gold to crimson, drawn in Fable's dabs (`src/drawings/burst-player.svg`). It is sized so its outer ring ends on the column line beside the words, and it runs off the right edge and the top. On a phone she comes first, inside the burst, and the words follow on the same black. The headline is GPT's cut of your meta description: "Free after school string orchestra in Denver."

**From Fable's concept, "Three Hundred Strokes":** the site's system. The page is the black T-shirt your students wear, and the burst of hand-painted strokes around its violin is the site's one mark. On the home page it becomes exactly 300 strokes, one for each student in "We currently serve over 300 students," set as rows of concert-hall seats over a photo of your orchestra.

**The home page below the first screen** follows the questions a family or a donor brings, in order:
1. **Is it real?** Your orchestra on its dark stage, the 300 seats facing it, and "We currently serve over 300 students from all across Denver every week."
2. **What can my child do?** After School Music with its hours, the ensembles growing in size from Prelude to Chamber Groups, and Early Childhood Music with the three paper-violin boys.
3. **When?** Upcoming events.
4. **How can I help?** "Donate Instruments," with the four instruments standing on the crimson of giving. Then Make a Difference, and a short close: "You don't have to be musical!" with "Craft Paper Violins for our Youngest Students."

**From Opus's concept, "Bigger Than They Are":** the instrument stage only. The violin, viola, cello, and bass a child can choose stand side by side at their true relative sizes, one drawing unit to a centimeter. A bass is three times as tall as a violin, and no sentence shows that as fast.

- **Type.** Poppins, the family in your logo and on your site. 800 for headings, 600 for actions and facts, and 400 for reading. Your site sets body text at 300, which is hard to read, so that weight isn't used.
- **Color.** The logo's own: black, indigo, gold, teal, and crimson, plus white. Each ground sets the same seven jobs, so a color always means one thing. Crimson is for giving. Gold is the button on black. Indigo is for headings on white. Your site's mint isn't used, because it sits too close to the logo's teal.
- **The instruments on black.** Indigo is only 2.52 to 1 against black, so a bass in its own color would vanish. Every instrument has a white edge, neck, and pegs, as your logo does on your shirts.
- **Layout.** One container and one twelve-column grid on every page. Most pages split at column 8. Staff, faculty, and board stand on one floor line, as the instruments do.
- **Motion.** Two, both tied to the scroll, and no words ever move. The 300 strokes light one by one from the inner ring out. The instruments stand up, violin first and bass last, away from the words. With reduced motion, everything is already lit and standing.
- **Style-board idea.** No style board was available, so none was borrowed.

## Suggested edits

Your words are here as you wrote them. These are for you to decide.

**First: the Spanish interest form.** Its link is a Google Forms `/edit` address, which can open the form's editor or a permissions page instead of the form. In Google Forms, press Send, copy the link, and paste it in Contact details. This is the first thing a Spanish-speaking parent presses.

### Facts that disagree

- **Donate.** Your site had three destinations: the header went to Zeffy's organization page, the buttons to the annual giving form, and the pop-up to Colorado Gives. Here every Donate button goes to the annual giving form. Confirm that is the one you want.
- **What a year costs.** On `/cgd`, $300 is "the full yearly tuition for one after-school student", and $5,000 is "one year of classes for one after-school student".
- **Partner preschools.** `/new-page-1` lists four. `/partners` lists five, with Early Excellence Program. This site uses the four.
- **The board.** The text says "a Board Chair and Vice Chair". The list has a Vice President.
- **Early childhood contact.** `/early-childhood-music` names Katie Burns, and its older copy names Jamie Wolf. This site uses Katie Burns.
- **The summer festival** is "International Summer Strings Festival" in its heading and "Summer String Festival" in its first sentence.
- **Office hours** are Monday to Thursday, and Friday by appointment only. The program runs Monday to Friday.

### Out of date

- **"In 2026, we currently serve over 300 students."** The home page here says "We currently serve over 300 students". Confirm the number each year. The full line is on `/what-we-do`.
- **Colorado Gives Day.** "Donation matches are LIVE through December 8th, 2026!", this year's goal, and the $25,000 match are left out of `/cgd`, with last year's $67k total. Your lasting words stay.
- **The 26%, 16%, and 3% line** about government grants, also on `/cgd`, names 2024, 2025, and 2026. Update it next year.
- **Accelerando** and the 2024-25 mentorship lines are dated. Check that they still run.

### Spelling and typing, left as you wrote it

- "Yo Yo Ma" on the film's title and "Yo-Yo Ma" elsewhere. The second is usual.
- "after school," "after-school," "afterschool," "After School," and "Afterschool". Pick one.
- "Free and low cost". Usually "low-cost" before a noun.
- "giving Monthly". The capital isn't needed.
- "3-18" and "3–18".
- "Masters Degree" and "Bachelors degree". Usually "master's degree" and "bachelor's degree".
- "A Sample family home sheet".
- "postions" for "positions", on `/staff`.
- "D’Adarrio Foundation" in one list on `/donors-and-partners`, and "D'Addario Foundation" in another. The second is the foundation's own spelling.

### Text that was changed

`docs/copy-changes.md` lists every change: dashes set as other punctuation, ranges written with "to", and three typing slips, such as the stray "es here" after Jacob Kaminski's bio.

### Missing

- **The volunteer packet.** The page says to download it, and the saved copy has no link. That sentence is left out.
- **Larger photos** of some staff and faculty. Ingrid Larragoity-Martin's is 500 pixels wide.

## Judgment calls

**The concept**

- **The first screen is GPT's, with the burst behind the violinist only.** Haydn asked for it on Dec 17, 2026, after seeing Fable's, and then asked for the burst back behind her. It still stands still. The six kids in ESC shirts and the full-width rehearsal photo under them are no longer on the home page. The violinist cutout is your own, cropped at the hem so another person's head at the bottom of the file doesn't show.
- **The home page below the first screen was redesigned on Dec 17, 2026,** after Haydn found it "AI sloppy." It dropped the colored bands, the boxed photos with copy beside them, the repeated form buttons, the Red Rocks film row (still linked from Social Media), the Deloitte volunteer photo, and the 80% attendance line (still on After School Music). The giving circles are one size, so $10 counts as much as $250.
- **The burst is not on After School Music,** which the brief allowed, because the stage opens that page. It is on Early Childhood Music and the 404 page. On the home page the strokes appear once more, as the 300 seats.
- **The stage is in three places:** the home page, After School Music, and Instrument Donation. On the home page it sits low, just before giving, with "Donate Instruments" and the line from your own home page, "We are looking to add violins, violas, cellos and double basses for our ever-growing string orchestra program." Haydn asked for it "way down the page."

**Words**

- **The history on `/what-we-do`** is only what could be read from your panels. The history and the `/cgd` giving amounts are pictures on your site, so please read those two pages closely.
- **Labels with no source** on your site, such as "Enroll", are in `docs/labels-ok.txt` with a reason for each.
- **One survey answer names a child.** It is left out. No child is named here except Luna and Anthony, beside their own photos and words, as on your Stories page.
- **Katie Burns's staff bio** ran some words together in the saved copy ("StringsPrograms"), where its lines broke. The spaces are back. Please read it once.
- **Quotes stand alone,** never beside a photo of someone else.
- **Photo descriptions are new.** One photo is filed as an outdoor rehearsal but shows students with boxed lunches, so its description says that.

**Pages**

- **12 of 67 concert photos** from the Boettcher Hall gallery are on that concert's page.
- **Past events** lost their ticket links and dated ticket lines.
- **`/home`** answers with the home page, because it is a live address on your site. It names `/` as the main one.
- **`/resonance`** and the gala store are gone (410). Both were for past events.
- **The PDF** was downloaded once from your site on December 17, 2026.
- **Faculty are in a new order.** The four conductors come first, then everyone else as you had them. The order is a number in the editor, so it's yours to change.
- **The Calendar with nothing on it** shows one line of ours and your newsletter sign-up.
- **The home page** has about 370 visible words, counting the roughly 60 in the preview note. The old one had 945.
