# Roice-Hurst Humane Society: handoff

A volunteer-built rebuild of https://rhhumanesociety.org/ for Elf Days, Day 9 (Dec 9, 2026). The preview is at **https://elf-roicehurst.vercel.app/** (and at https://roicehurst.elf.rolln.ai/ once its DNS record is added) and is noindexed. It is built to drop in: every page, form, embed, and link on the old site has a home here, and every old URL answers.

- **Roice-Hurst's public contact:** info@rhhumanesociety.org, 970-434-7337, 362 28 Road, Grand Junction, CO 81501 (mail to PO Box 4040, Grand Junction, CO 81502).
- **Donate destination:** Roice-Hurst's own Neon CRM form, unchanged (`links.donate` in `site.json`). Jake's Fund goes to their Colorado Gives page, unchanged.
- **Adoptable pets:** their own Shelterluv list, framed on the Adopt page as it is on the old site.
- **Hosting offer:** Haydn has offered to host this site for Roice-Hurst for a year, free, at no cost to them. If they accept, the cutover steps below happen on this Vercel project and only the domain moves.

## What changed

- **One idea, carried through: the "&".** Roice-Hurst's mission is "Promoting bonds between pets and their people," and their staff page lists every person with a pet. So each photo of a person and a pet is split at a red seam that closes as you scroll, with a red "&" clasp where the halves meet and both names on a tag. A photo with no gap between the two (Aubrey Romero & Andy) is never cut: it stays whole and only the two names come together. The home page opens with the mission in white on navy and Killian Odom & Cypher full width below it. Their own line, "Not only find loving homes for pets, but keep them there.", arrives as two halves. The team is a roll of "Name & Pet" lines. On the home page each block has its own layout: Help hangs its programs from a photo on the center line, Adopt is one big photo that runs off the left edge, Volunteer is half photo and half teal, and Give sets its sentence across the whole band with the photo running off the right edge.
- **Meet The Team** opens with the six person and pet photos, then lists everyone as "Name & Pet". Each bio opens from its name, and `/about/staff/#<id>` opens that person's bio.
- **Inner pages use the space beside the text** on wide screens: the page's form box, a second photo, the page's own buttons on a long page, or its related links. A page with none of these is one centered column under its photo.
- **Help for pet owners comes first.** The five support programs hang on one red leash down the center of the home page, each with a line from Roice-Hurst's own description. Get help is in the header on every page.
- **Two buttons in the header and the phone dock:** Donate and Adopt. Everything else is in the menu.
- **Every page is kept, in their words:** Adopt, the seven Get help programs, Rehoming, Lost and Found, Volunteer, Foster, Donate and the five giving pages, Events, 88 news posts and stories, About, Staff, Board, Careers, Animal Care Campus, Contact, Delta, the event series pages, and the utility pages (surveys, the front desk tablet page, the direct mail gift page).
- **Events are a list in the CMS.** An event drops off the site the day after it ends, without anyone editing or redeploying. The Pop-Up Pack Walks and Pet Talks pages show their own upcoming dates from the same list.
- **Homeward Hounds is shown as "Currently unavailable"**, as their own page says, on its page and wherever it is listed.
- **Motion** runs only in browsers that support CSS scroll-driven animation, and only when the visitor has not asked for reduced motion. Everyone else gets whole photos and still text. That still page is the designed default.
- **The site sets no cookies and runs no analytics.** The only script is a short file (`public/js/site.js`, 36 lines) that hides past events, opens a staff bio linked by name, and closes the menu.

## Run it

```sh
cd sites/roicehurst
fnm use            # Node 24 (.node-version; package.json engines, the Vercel project, and the sign-in function all use 24)
pnpm install       # pnpm 10.28.2
pnpm dev           # http://localhost:4321
pnpm build         # checks uploads, runs astro build, then scripts/copy-check.mjs
node scripts/serve.mjs   # serves the build at http://localhost:47391
```

`scripts/copy-check.mjs` fails the build on an em dash anywhere, or on a list written for this site that skips the serial comma. Roice-Hurst's own sentences (from `docs/crawl/`) pass as written. Reviewed exceptions are in [docs/copy-check-ok.txt](docs/copy-check-ok.txt).

## Edit content

Decap CMS is at `/admin/`. Until Roice-Hurst connects its own repository (see [Own the CMS and auth](#own-the-cms-and-auth)), it opens with a placeholder repository and cannot save.

| In the CMS | File | What it holds |
| --- | --- | --- |
| Events | `src/content/events/*.md` | One file per event: title, start, end, place, a sentence or two, and a link. Past events hide themselves |
| News and stories | `src/content/posts/*.md` | Blog posts, press releases, and happy tails, each at its old address (`/<file name>/`) |
| Pages (six groups) | `src/content/pages/**/*.md` | Every other page, at its old address. The front matter sets the title, intro, photo or person and pet pair, buttons, the two-sided "&" block, the form box, videos, and related links. The body is the page text |
| Home page | `src/content/settings/home.json` | Every line and link on the home page, and who is in the team roll |
| Staff | `src/content/settings/staff.json` | Name, pet, role, bio, and photo |
| Board of Directors | `src/content/settings/board.json` | Name, role, and bio |
| Menus | `src/content/settings/nav.json` | Header links, the Donate button, and the menu groups |
| Contact, hours, and links | `src/content/settings/site.json` | Address, phone, hours, social links, and the address of every outside service (Shelterluv, Neon, Better Impact, ClinicHQ, Mailchimp, wish lists) |

Photos are Roice-Hurst's own, in `docs/photos/` (see [docs/photos.md](docs/photos.md) for where each came from). The person and pet crops are made by `node scripts/pairs.mjs`, which places the gap between the two at exactly half the width so the seam falls between them. Astro serves every photo as AVIF and WebP at the right size.

**Naming rule:** a pet is named only where Roice-Hurst's own site names that animal in that photo. The staff page is the source for each person and pet pair.

## Forms and embeds

Nothing was dropped. [docs/import/forms-and-embeds.md](docs/import/forms-and-embeds.md) lists every form and embed the crawl found. Here is what each became.

| Old site | Here | At cutover |
| --- | --- | --- |
| Shelterluv adoptable pets (`/adopt/`) | The same Shelterluv frame, sandboxed so it cannot move this page, with a link to open it on its own | Nothing to do |
| Neon donation form (`/donate/`) | A "Make Your Gift" button to the same Neon form | Neon only lets rhhumanesociety.org frame its forms. Once the site is on that domain, set `embedDonateForm` to `true` in `site.json` and the form shows inside the Donate page. The frame is sandboxed and could not be tested from the demo domain, so **make one real test gift** before relying on it. If Neon needs more than the sandbox allows, loosen the `sandbox` list on the frame in `src/layouts/Page.astro` |
| Neon forms on `/campus/`, `/give/`, `/holiday/`, `/snap/`, `/kittenseason/`, and the tablet page | Buttons to the same Neon forms | Nothing to do |
| Mailchimp newsletter sign-up | **Switched off on the preview.** The news page and the publications page show the "Join Our Mailing List" heading and a one-line note. There is no form in the page, and the CSP lets forms post only to this site, so the preview cannot write to Roice-Hurst's real list | **Switch on at cutover:** set `NEWSLETTER_LIVE=1` in Vercel, and add `https://rhhumanesociety.us17.list-manage.com` after `'self'` in `form-action` in `vercel.json`. Rebuild, then send one test sign-up. The form posts to the same list and fields as the old site |
| Gravity Forms: Pet Pantry, Crisis Pet Care, Spay/Neuter Assistance, Behavior Counseling Questionnaire, Dog and Cat Rehome Forms, Foster-care interest, Happy Tail Submission, Pop-Up Pack Walks Waiver, Contact, Court-Ordered Community Service, Legacy "Let Us Know", Third-Party Event Application, Animal Resource Center survey, Board of Directors application | A box with the form's own title and one button that opens that form on rhhumanesociety.org | **These 15 forms need a new home before the old WordPress site is switched off.** They cannot stay on a site that no longer exists. See [Open questions](#open-questions-for-roice-hurst) |
| Better Impact: volunteer, group, and foster applications and portals | Buttons to the same Better Impact links | Nothing to do |
| ClinicHQ vaccine clinic booking | A button to the same booking page | Nothing to do |
| Zeffy ticket forms (2027 Calendar, Pet Talks, Shelter Pet Yoga, Kids Camp) | A button to the same Zeffy page. Zeffy turned away an automated check of whether it allows framing, so these are links | Optional: frame them after checking in a browser, and add `https://www.zeffy.com` to `frame-src` in `vercel.json` |
| Google Forms (Animal Welfare Survey, contact update, Kitten Care Kiosk forms, GPS collar application) | Buttons and links to the same forms | Nothing to do |
| Rehome by Adopt-a-Pet list (`/communitypets/`) | A button to the same list | Nothing to do |
| YouTube videos (Kitten Season, Careers, Planning For Your Pets, the publications page, and one post) | The same videos from `youtube-nocookie.com`, loaded only when scrolled near, each with its real title, in a sandboxed frame | Nothing to do |
| PDFs and newsletters under `/wp-content/uploads/` | Linked where they are on rhhumanesociety.org | **Copy these files before the old site is switched off**, put them in `public/media/uploads/`, and update the links. `grep -rho "https://rhhumanesociety.org/wp-content/[^)\"]*" src/content` lists them |
| Countdown timer on `/benefit/` | Removed. The event has passed and the page says "Sold out" | Nothing to do |

## Deploy

The Vercel project is `elf-roicehurst` (team rolln). It is Git-disconnected and deployed by hand:

```sh
cd sites/roicehurst
vercel link --yes --project elf-roicehurst --scope rolln
vercel pull --yes --environment production --scope rolln   # then delete any .env* file it writes
vercel build --prod
node scripts/finalize-output.mjs        # header routes first, then the 410s, then the redirects
vercel deploy --prebuilt --prod --scope rolln
```

`finalize-output.mjs` matters. Without it, a 301 goes out without `X-Robots-Tag` or the security headers, and the 121 retired paths answer 404 instead of 410.

**Deploy only from a clean, pushed commit.** `git status --short` must print nothing before `vercel build`, so the commit Vercel records is the code it serves. Write the commit and the deployment down together, here:

| Deployed | Commit | Deployment |
| --- | --- | --- |
| 2026-12-09 | [`f65809f`](https://github.com/rolln-ai/elf/commit/f65809ffbce21248072bcc25298c0d132faf607b) | [elf-roicehurst-fbyb8tiru-rolln.vercel.app](https://elf-roicehurst-fbyb8tiru-rolln.vercel.app/) (production; serves https://roicehurst.elf.rolln.ai/ and https://elf-roicehurst.vercel.app/) |

Commits after that one change only `docs/`, this file, and the README.

- **Headers:** `vercel.json` sets `X-Robots-Tag: noindex, nofollow` on `*.vercel.app`, on `roicehurst.elf.rolln.ai`, and on any host that is not rhhumanesociety.org. It also sets HSTS, `nosniff`, frame denial, a referrer policy, a permissions policy, and a CSP. Scripts come from this site only. Frames come only from Shelterluv, YouTube (no-cookie), and Neon. Forms may post only to this site (the Mailchimp host is added back at cutover; see [Forms and embeds](#forms-and-embeds)).
- **Three answers come from Vercel's edge before these headers apply,** so they lack the full `X-Robots-Tag`. The redirect from `http://` to `https://` (308) carries none. The 403 Vercel gives for blocked file names such as `*.map`, and the sign-in redirect (302) on the team's private `*-rolln.vercel.app` addresses, carry `noindex` without `nofollow`. None has a page body to index, and each lands on an answer that does carry the full header. This is recorded here so nobody goes looking for a missing rule.
- **Pinned links.** The Shelterluv, Neon, Colorado Gives, Better Impact, ClinicHQ, and Mailchimp addresses in `site.json` must stay on their own hosts (`src/lib/site.ts`). An edit that points one elsewhere stops the build. Every link field in the CMS must start with `https://`, `http://`, `mailto:`, `tel:`, or `/`.
- **Page text is cleaned** before it is published (`src/lib/clean.ts`): scripts, frames, forms, and unsafe links typed into the CMS are dropped. The CSP is the second guard.
- **Only images and PDFs may go in `public/media/uploads/`.** The build stops on anything else.

## URLs

- [docs/url-map.csv](docs/url-map.csv): all 890 old URLs (every address in the old sitemaps, plus the short links its menus used), each with its status, its new path, and why. 151 are kept at the same address, 618 take one 301 to a specific page, and 121 answer 410.
- [docs/redirect-check.md](docs/redirect-check.md): the live check. 890 checked, 0 failures, 0 chains, 0 that return 404, and 890 of 890 carry noindex.
- **Kept:** every page and every blog post, at the same path.
- **301:** tag listings go to the page for their subject or to the post the tag was about. Past event pages go to their series page (Pack Walks, Pet Talks, Shelter Pet Yoga, Sábados en Español, and so on). Blog and event categories go to News or Events. Three old campaign pages (`/givetokittens/`, `/hito/`, `/lea/`) go to Donate. Only `/home1/`, an old copy of the home page, goes to the home page.
- **410 Gone:** tags that only named a past event, a place, or a sponsor; one-time past events; and WordPress utility pages that never held content (`/checkout/`, `/dashboard/`, `/portal/`, `/mega-menu/`, `/rh-header/`, `/breakfast/`). The reason for each is in the map.
- Rebuild after changing the map: `node scripts/url-map.mjs && node scripts/redirects.mjs`. Check a deploy with `node scripts/check-redirects.mjs <base-url>`. Check internal links in a build with `node scripts/check-links.mjs`. Check that nothing is cut off sideways, at 320, 390, and 1440 px, with `node scripts/check-overflow.mjs <base-url> <paths.txt>`. It also finds content hidden inside a clipped container, which a sideways-scroll check cannot see.

## Own the CMS and auth

`src/pages/admin/config.yml.ts` reads `CMS_REPO`, `CMS_BRANCH`, and `CMS_PATH_PREFIX`. `src/pages/api/auth.ts` and `src/pages/api/callback.ts` run the GitHub sign-in for Decap. Roice-Hurst needs its own GitHub repository (copy this folder into it; its `.gitignore` keeps `.vercel/` and `.env` files out), with `CMS_REPO`, `GITHUB_CLIENT_ID`, and `GITHUB_CLIENT_SECRET` set in Vercel. Sign-in stays off until all three are set, and it is off on the demo. [.env.example](.env.example) lists every setting by name.

**How far the editor's token reaches.** Decap keeps the GitHub token in the browser, so it should be able to do as little as possible. There are two ways to set sign-in up, and the first is the one to use:

1. **A GitHub App installed on the content repository only (recommended).** In the organization's settings, make a GitHub App with these repository permissions and nothing else: Contents, read and write; Pull requests, read and write (the CMS saves drafts as pull requests); Metadata, read. Set its callback URL to `https://<domain>/api/callback/` and install it on the one content repository. Put the App's client ID and a client secret in `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET`. The token an editor gets can then touch that one repository and nothing else, whatever other repositories the editor can reach. No code change is needed: the same two endpoints serve a GitHub App, and GitHub ignores the scope for one. Sign-in is off on the demo, so this path has not been run end to end here. Save one test edit before relying on it; option 2 is the setup Decap documents.
2. **A classic OAuth app.** Callback `https://<domain>/api/callback/`. This site asks for the `public_repo` scope and nothing wider. That scope is fixed in `src/lib/oauth.ts`, it is not a setting, and `callback.ts` refuses any token that comes back with more (such as `repo`). GitHub cannot narrow an OAuth app's token to one repository: `public_repo` lets it write to any public repository the editor can write to. So with this option, give each editor a GitHub account that has write access to this repository only. The content repository must be public for this option.

Anyone with write access to the repository can publish, so the list of editors is the list of people on the repository. To add or remove an editor, add or remove them there. To rotate the sign-in secret, make a new client secret in the GitHub App (or OAuth app) and replace `GITHUB_CLIENT_SECRET` in Vercel. Decap, Astro, and the content are open source and plain files, so the site can move to any host without a license. The demo is deliberately not pointed at the shared Elf Days repository.

## Cutover

1. Move the 15 Gravity Forms and the uploaded PDFs (see [Forms and embeds](#forms-and-embeds)). This is the one piece of real work, and it comes first.
2. Point `rhhumanesociety.org` and `www` at the Vercel project. The site sends HSTS with `includeSubDomains`, so first check that every rhhumanesociety.org subdomain serves HTTPS.
3. Set `SITE_URL=https://rhhumanesociety.org` and `INDEXABLE=1`, then rebuild. That removes the robots meta and the About this preview note, and moves the canonical links and sitemap to the real domain.
4. Set `embedDonateForm` to `true` in `site.json` so the Neon form shows inside the Donate page, and make one test gift.
5. Switch the newsletter form on: set `NEWSLETTER_LIVE=1`, add the Mailchimp host back to `form-action` in `vercel.json` (see [Forms and embeds](#forms-and-embeds)), rebuild, and send one test sign-up.
6. Change `links.oldSite` and the form links that still point at rhhumanesociety.org pages to their new homes.
7. Run `node scripts/check-redirects.mjs https://rhhumanesociety.org` and send one test entry through each form.
8. Submit `/sitemap-index.xml` in Google Search Console.

## Fixed

- **Pet Behavior button.** The old home page button went to a 404. Pet Behavior Counseling now links to `/programs/behavior/` everywhere.
- **"Non-Cash Gifts" on Ways to Support** linked to wooftrax.com. It now goes to Smart Giving (`/support/smartgiving/`).
- **Hours.** The home page, Contact, and About all give the same hours: Tuesday to Sunday, 12 to 4, closed Mondays. The old mega-menu block that said "by appointment only" is gone.
- **Alt text.** Every photo has a description (a split photo carries it once, on its first half). The old site's images mostly had none.
- **One H1 per page.** The old home page had several.
- **AmazonSmile links.** Amazon ended AmazonSmile, so the two `smile.amazon.com` wish list links now go to the same list on amazon.com.
- **Squarespace staging links.** The Veterinary Expense Resources page linked to `grasshopper-gold-e4h4.squarespace.com` for the vaccine clinic and spay/neuter pages. Both now link to those pages here.
- **Broken link text.** Five PACFA report links covered only "2020 P" of "2020 PACFA Report". Each link now covers the whole title.
- **Legacy Circle.** One sentence was two links to the same page. It is one link now.
- **Stray characters.** Two stray slashes in the Kitten Season age guide ("Their / eyes", "are / difficult") are gone.
- **Headings.** Imported posts had empty headings and skipped levels. Each page now has one H1 and steps down one level at a time.
- **Em dashes** in Roice-Hurst's copy became commas, and 41 lists gained a serial comma. No word changed. [docs/import/serial-commas.md](docs/import/serial-commas.md) lists each one.
- **Pop-Up Pack Walks schedule.** The page listed walks that had already happened. It now shows only upcoming walks, from the Events list.

## Suggested edits for Roice-Hurst

These are in their words and were left as written.

- **Volunteer, Step 4:** "Feel free to come into the shelter at your convenience between 8am-5pm any day." The shelter's posted hours are Tuesday to Sunday, 12 to 4. Which is right for volunteers?
- **Pet Talks** says "every third Wednesday of each month" and lists Wednesday, January 27, which is the fourth Wednesday. The talk's topic is missing after the date.
- **Volunteer:** "before are old enough to volunteer" is missing "they". "people who share similar interests can forge lifelong friendships" is missing "and". The page also mentions the "Furry Friends Kids Summer Camp", while the camp page calls it the Animal Welfare Kids Camp.
- **About:** "initatives" (twice), "approprate", and "services.These" (missing space). The strategic initiatives are dated 2021 to 2025.
- **Low-Cost Vaccine Clinic:** "check back at later".
- **Lost Pets:** "neighboorhood".
- **Ways to Support:** "Memorial Plaque" had no working link. It goes to Contact for now.
- **Careers:** the page says "We are hiring! Adoption & Behavior Counselor" but the crawl did not capture a link to the posting. The box links to the Careers page on the old site.
- **Kids Camp:** "please download this release form" had no link in the crawl. The sentence is kept, and the email address is now a mailto link.
- **Animal Care Campus** says "We anticipate a full opening in early summer 2026." That date has passed.
- **Supporting Pet Families Facing Food Insecurity (`/snap/`)** opens with "Beginning November 1" with no year, and `/holiday/` is the 2024 appeal. Both are kept. Retire or update them when ready.
- **Shelter Pet Yoga** lists two 2026 dates, both past.
- **Adopt:** "Please click here to complete an interest form" opened a pop-up. Here it reads "Please complete the interest form below", the one place a sentence of theirs was changed to match the page.

## Open questions (for Roice-Hurst)

1. **Where should the 15 Gravity Forms live?** They can be rebuilt as Google Forms or in Neon CRM (both already in use), or kept on a small WordPress install at a subdomain. Each form box on this site takes one link.
2. **Blog post photos were not carried over.** The 88 posts are text only. The photo addresses are in `docs/crawl/_images.json`. One post, "#HappyTail: Rocket survives parvovirus!", was mostly photos and is one sentence here.
3. **Two 2020 newsletters** on the publications page link to attachment pages on the old site that are not in its sitemap. Export them as PDFs before the old site goes away.
4. **Links that could not be placed** are in [docs/import/links-not-restored.md](docs/import/links-not-restored.md): mostly Pack Walk route maps for past walks, and links in old posts to pages that no longer exist (`/KittenLady`, `/straygrass`, `/kids-and-pets/`, `/grandvalleycatproject/`). The words stay and the dead link is left out.
5. **Sponsor logos** on the old home page are not here. If sponsors are owed a place, send the current list and it becomes a section on Corporate Support.
6. **Is `/tablet/` still used at the front desk?** It is kept, with its three buttons.

## Checks

- `pnpm build`: 153 pages; copy check 0 findings.
- `node scripts/check-links.mjs`: 8,001 internal links, 0 problems.
- `node scripts/check-redirects.mjs https://roicehurst.elf.rolln.ai`: 890 old URLs, 0 failures, 0 chains ([docs/redirect-check.md](docs/redirect-check.md)).
- All 151 pages answer 200 on the deployed site without sign-in, with `X-Robots-Tag: noindex, nofollow` and the robots meta tag.
- axe-core 4.10.3 on all 152 pages at 390 and 1440 px: 0 violations at any impact level ([docs/evidence/axe.json](docs/evidence/axe.json)).
- `node scripts/check-overflow.mjs https://roicehurst.elf.rolln.ai <paths.txt>`: all 152 pages at 320, 390, and 1440 px, nothing cut off, including inside clipped containers.
- Every page at 390 and 1440 px, with motion on: no console errors and no sideways scroll. The Shelterluv frame on Adopt sometimes logs an error of its own (a blocked call to its error tracker), which is inside their frame.
- Lighthouse 12.8.2, mobile, on the deployed home page (three runs): performance 100, accessibility 100, best practices 100, SEO 69 in all three. The only failed SEO audit is "is-crawlable", because the preview is noindexed on purpose. LCP 1.5 s (1.6 s in one run), total blocking time 0 ms, CLS 0 ([docs/evidence/lighthouse-mobile-home.json](docs/evidence/lighthouse-mobile-home.json)).
- Home page: 447 visible words at 1440 px, 445 at 390 px, header, footer, and preview note included.
- Home hero, motion on: the name pills meet after 198 px of scroll at 1440 x 900, 152 px below the sticky header ([docs/evidence/home-1440-hero-joined-motion-on.jpg](docs/evidence/home-1440-hero-joined-motion-on.jpg)).
- `pnpm audit`: no known vulnerabilities.

## Files

- `src/pages/index.astro`, `src/components/Pair.astro`: the home page and the split photo. `src/lib/photos.ts` lists the photos that are shown whole (`wholePairs`).
- `src/pages/about/staff.astro`: the photo wall and the roll of names.
- `src/lib/inline.ts`, `src/lib/clean.ts`, `src/lib/site.ts`, `src/lib/oauth.ts`: safe links, cleaned page text, pinned links, and the sign-in scope.
- `src/layouts/Page.astro`, `src/components/`: the inner page blocks (page head, the two-sided "&" block, form box, event list, videos, rows).
- `src/styles/global.css`: all styles. The scroll-driven motion is the last block.
- `scripts/`: import (`import-content.mjs`, `import-people.mjs`), photos (`pairs.mjs`, `brand.mjs`, `og.mjs`), URLs (`url-map.mjs`, `redirects.mjs`, `finalize-output.mjs`, `check-redirects.mjs`, `check-links.mjs`), and checks (`copy-check.mjs`, `check-uploads.mjs`, `check-overflow.mjs`, `axe.mjs`).
- `docs/`: the brief, the build task, the crawl, the photos, the URL map, the redirect check, the import logs, the design review, the security review, and evidence.
