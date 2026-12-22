# Bikes Together: handoff

A volunteer-built concept for Bikes Together, not the organization's official site. It is live at https://bikestogether.elf.rolln.ai/ (and https://elf-bikestogether.vercel.app/), hidden from search engines. The design is Opus's "Plus" concept from Elf Day 22 (`concepts/opus/`), built out to every page of bikestogether.org.

Everything here is Bikes Together's to keep, change, or drop. If you'd like help with any of it, write to haydn@rolln.ai.

## Run it

You need Node 24 and pnpm 10.28.2 (`fnm use` reads `.node-version`).

```sh
pnpm install
pnpm dev          # http://localhost:4321
pnpm build        # every check, then the site, into .vercel/output/
```

`pnpm build` runs the checks before and after Astro builds the pages. If any check fails, the build stops and prints what failed. Each script in `scripts/` begins with a comment that says what it checks. The browser checks need a built site and Chrome. They are not part of `pnpm build`, so run them after it:

```sh
node scripts/serve.mjs &          # the built site on http://localhost:41622, with no slash at the end, like Vercel
node scripts/axe.mjs              # then any of: check-edges, check-headings, check-overflow, check-focus,
                                  # check-call, check-type, check-overlap, check-faces, check-motion,
                                  # check-modes, check-sizes, check-figures, check-lines, check-dates
```

## Edit it

Staff edit the words, dates, people, and bikes in the content editor at `/admin` (Decap CMS). Every change is a commit to the site's GitHub repository, and the site rebuilds from it. Sign-in is off until you set it up (below).

| In the editor | What it holds |
| --- | --- |
| **Settings: Contacts, the move line, hours, outside links, PDFs, and the footer** (`site.json`) | The address, phone, and email as /contact gives them; the move line and its end date; the reopening date; the hours (empty until the new shop posts them, and the reopening line shows in their place); the outside links; the four PDFs; the footer. |
| **Home page** (`home.json`) | Every word on the home page and its photo descriptions. |
| **Service your bike** (`services.json`) | Learn + Repair and professional service text, the appointment details, the tune-up packages and prices, and the à la carte list. |
| **Classes and GEM notices** (`programs.json`) | The class and GEM text and notices. |
| **Volunteer** (`volunteer.json`) | The "Applications are currently closed." notice, with a **Show it** switch, and what volunteers do. |
| **Move + campaign** (`campaign.json`) | The booklet link, the match line, the major-gifts contact, and the New Hub Club notice with its end date. |
| **Inner pages** (`pages.json`) | The words of every other page, page by page. |
| **Dates** (`src/content/dates/`) | Mechanics Classes start dates, GEM Nights, Quick Repairs at the temporary space, and drop-off days. Each has a **Shown until** stamp in Denver time. |
| **Refurbished bikes** (`src/content/bikes/`) | Name, size, category, price, photo, and a **sold** switch. |
| **People** (`src/content/people/`) | Staff and board: name, pronouns, role, photo, and email, as the staff page gives them. |
| **Jobs** (`src/content/jobs/`) | Openings, with the PDF job description. |

Things to know when editing:

- **Dated things hide on their own.** Anything with a **Shown until** stamp leaves the page in visitors' browsers when that Denver time passes, with no rebuild. The next build leaves it out of the page entirely. This covers the move line (until January 20, 2027, 11:59 pm), Quick Repairs, the drop-off weeks, class and GEM dates, and the New Hub Club notice (until December 31, 2026). When the last row of a list is gone, the list goes too, and on /move "We plan to reopen Jan 20, 2027 at the Sun Valley shop." takes its place. To see what a day will look like, add `?date=2027-01-21` to any address on the preview host. This never works on bikestogether.org.
- **Hours.** The rows are empty on purpose. The hours on the current site are the old shop's (November 1 to 21 at 1060 Osage St), and this site never shows them as the new shop's. When the Sun Valley shop posts its hours, add them as rows, and they replace the reopening line on /contact, /services, and in the footer.
- **Links are checked.** A link may go to a page on this site (written `/about`, with no slash at the end), an address at bikestogether.org, a phone number, one of the four listed PDFs, Donate (written `pinned:donate`), or a site listed in `src/lib/link-hosts.json`. Anything else stops the build with a plain message. A new outside site needs one line in that file, in a reviewed commit. A tax filing is never linked.
- **Words are checked.** Headings and labels must be Bikes Together's own words (the crawl of the old site, in `docs/crawl/`) or be listed with a reason in `docs/labels-ok.txt`. Running text is compared with the crawl in the same way (`docs/words-ok.txt`). When you write new copy, add it to the crawl folder or to these lists; the checks are there so a word can't change by accident, not to stop you writing.
- **Photos.** A new photo goes in `src/assets/photos/` (the editor puts it there). If it shows people, add the box around each face to `src/lib/faces.json` (fractions of the photo: left, top, width, height), so `check-faces.mjs` can keep the drawn pluses off faces.
- **The home page has a budget** of about 450 visible words (`scripts/words.mjs`; it is 444 now). To add a sentence, take one out.

### The refurbished bikes

A git-based editor suits a small list that changes now and then. It doesn't suit an inventory that changes daily: every sale is a commit and a rebuild, and staff would need to mark bikes sold all day. If the list needs to stay current, keep it where the shop already works. Either keep the Wix Stores gallery (or move to Shopify or Square Online) and link it from /shop, or use a shared sheet published as CSV that the page reads when it loads. For now, /shop shows the CMS list beside the shop's own line, "Inventory changes daily," with an invitation to come in for the current selection.

## Deploy it

The site is a static Astro build with two small functions (CMS sign-in). Vercel's free tier is enough.

From `sites/bikestogether/`, on a clean, pushed tree:

```sh
vercel link --yes --project elf-bikestogether --scope rolln   # once; before any vercel pull
node scripts/release.mjs
```

`release.mjs` checks the tree is clean and pushed, the folder is linked to the right project (`scripts/release-target.json`), and Node versions agree. It then pulls the project settings in a throwaway folder (no `.env` values land here), runs `vercel build --prod`, checks the output order, deploys with `vercel deploy --prebuilt --prod`, and reads the deployment record back. After a deploy:

```sh
node scripts/check-redirects.mjs https://bikestogether.elf.rolln.ai   # every row of docs/url-map.csv; writes docs/redirect-check.md
```

On your own Vercel account, change `scripts/release-target.json` to your project's IDs and `--scope` in `release.mjs` to your team.

## Own the CMS and auth

1. Move the site into a repository Bikes Together owns (for example `bikestogether/website`). The site folder works at the repository root, or set `CMS_PATH_PREFIX` to its folder.
2. Create a **GitHub App** (not a classic OAuth app) under that account:
   - Callback URL: `https://www.bikestogether.org/api/callback`
   - Repository permissions: Contents read and write, Metadata read. Nothing else.
   - Install it on that one repository only. Sign-in refuses a token that reaches any other repository.
3. In the Vercel project, set `CMS_SIGN_IN=1`, `CMS_REPO=<owner>/<name>`, `CMS_BRANCH=main`, `GITHUB_CLIENT_ID`, and `GITHUB_CLIENT_SECRET`. Keep the secret in Vercel only, never in the repository.
4. Give each editor write access to the repository. They sign in at `https://www.bikestogether.org/admin`.

Sign-in stays off on `*.elf.rolln.ai` and `*.vercel.app` whatever the settings say, and while any of those values is missing. The `/api/auth` and `/api/callback` handlers answer 503 until then.

## Cutover: going live on bikestogether.org

1. Point `www.bikestogether.org` (and the bare domain, redirecting to www) at the Vercel project. Bikes Together does this in its own DNS; nothing here has touched it.
2. Set `SITE_URL=https://www.bikestogether.org` and `INDEXABLE=1` in Vercel, then deploy. `INDEXABLE=1` removes the noindex meta tag and the "About this preview" note. The `X-Robots-Tag: noindex, nofollow` header is set by host in `routing.json`, so bikestogether.org never gets it. `*.vercel.app` and the preview host keep it.
3. Run `node scripts/check-redirects.mjs https://www.bikestogether.org`.
4. Submit `https://www.bikestogether.org/sitemap-index.xml` in Google Search Console.
5. Decide on the store (below) before the Wix site closes.

## What each form, embed, outside link, and document became

Nothing on this site posts a form or embeds another site. No analytics, no cookies, and no pop-ups.

| On bikestogether.org | Here |
| --- | --- |
| "We are moving to Sun Valley" pop-up over the home page | No pop-up. The move line, "BT is closed for moving. We plan to re-open January 20, 2027 in our new location at 2617 W Holden Pl. Move details," sits at the top of every page until the reopening, then hides by date. |
| Donate, Donate Now (Colorado Gives) | A link to https://www.coloradogives.org/organization/bikestogether from the header on every page, the home page's Sun Valley band, /donate, and /move. The address is pinned: the build stops if any Donate link goes anywhere else. |
| Newsletter form (Wix, footer) | A footer link, "sign up for our newsletter," to bikestogether.org, where the form is. At cutover, link a hosted signup form (Mailchimp, Buttondown, or the Wix one if you keep Wix for email). |
| 4-Part class gift voucher (Wix Stores product, $300, cart) | A page at its old address with the product's own words and price, and "Purchase a voucher" linking to the live Wix store page. No cart here. On your own domain you need a store decision: keep Wix Stores for checkout, or sell the voucher through Colorado Gives, Square, or Shopify, and change the one link in `src/lib/link-hosts.json` ("fixed"). |
| Mechanics class registration (Wix store items marked "Out of Stock" between sessions) | Not copied. The class dates are in the CMS, and the page says to contact molly@bikestogether.org, as the class page does. |
| Volunteer interest form (Google Form, on a hidden draft page) | Not linked. Applications are closed until after the move, and /engage-with-us says so, as the old page does. When they reopen, switch off the notice and add the form's address to `link-hosts.json`. |
| Learn + Repair appointments (phone only) | A tap-to-call link everywhere the number appears, and first in the home page's Get or fix a bike section, so the phone is one tap from the header's button. |
| Refurbished bike gallery (Wix, "Inventory changes daily") | The CMS list above, beside "Inventory changes daily." |
| The 'New Hub' Campaign Booklet, 2025 Program Impacts, 2025 Program Highlights, and the Flex Mechanic job description (PDFs) | Linked on bikestogether.org, never copied here. Their old addresses on this site redirect (301) to the org's copies. |
| Bike Streets listing (/contact) | Switched off: it gives the old address. It's in the CMS (`site.json` links) to switch back on when the listing is updated. |
| Press links (Denverite, Denver 7, CPR, YouTube) | Linked from /about, as on the old page. |
| E-bike recycling (PeopleForBikes, Call2Recycle) | Linked from /donate-a-bike, where the page names them. |
| Instagram, Facebook | Footer links. |

## Addresses

Every old address keeps working. `docs/url-map.csv` lists all 28, with a reason for each: 19 kept at their exact paths, 7 moved with one 301 (the two Wix store category pages to /mechanics-classes, the four PDFs to the org's copies, and `/about/` to `/about`), and 2 gone with a 410 (the empty blog and the hidden draft page). Nothing redirects to the home page. Wix writes addresses with no slash at the end, and so does this site; the same address with a slash added takes one hop. `/community-events` (GEM) and `/copy-of-gem-community-events` (Community Events) keep their odd names, because moving either would change what an old link means. `docs/redirect-check.md` has the latest live check.

## Suggested edits

These are on bikestogether.org now. This site keeps Bikes Together's words as written, so it shows them as they are, except where noted.

**Facts that disagree or have gone out of date**

- Three reopening dates. The pop-up and /move: "We plan to reopen Jan 20, 2027 at the Sun Valley shop." /contact: "Closed November 22, 2026 - January 20, 2027" and "Bikes Together is closed for moving Nov 22 thru the end of the year and will re-open early 2027 in our new shop!" The footer on every page: "We plan to re-open at our new location (2617 W Holden Pl) in January or February 2027; We will update as soon as we have an exact date." This site uses January 20, 2027.
- The footer on every page still lists "MARIPOSA SHOP HOURS // November 1-21, 2026" at "1060 Osage Street." This site leaves those hours off.
- Volunteers: /engage-with-us says "Our 100+ active volunteers offer over 2,500 hours of service to Bikes Together every year!" The 2025 Program Impacts sheet says "86 active volunteers contributed over 2,600 hours in all aspects of the organization." This site quotes each on its own page.
- "Our 4-part Mechanic Series" (/mechanics-classes and /engage-with-us) and "4-Part Mechanics Series" (elsewhere) name the same class two ways.
- /donate gives the mailing address as 1060 Osage St. If mail should go to 2617 W Holden Pl after the move, it needs changing. This site keeps the legal text word for word, so it still says 1060 Osage St.
- The Bike Streets listing (linked from /contact) gives the old address, 1089 Osage St.
- /mechanics-classes says sessions are "at 1060 Osage St." This site leaves the address out of that line, since the next sessions will be in Sun Valley.

**Typos and slips**

- "'As-Is' bikes are need a little love" (/shop)
- "90-day warrantee" (/shop): warranty
- "Blur Bridgestone" (/shop, a bike name)
- "15.5" Red &Black Gary Fisher Ziggurat" (/shop): "Red & Black"
- "We alo have" (/bike-parts): also
- "found it's next home" (/about): its
- "Priority is giving to minorities" (/mechanics-classes): given
- "Charlotte Aycgrigg" (a photo description on the staff page, which spells the name "Aycrigg")
- "Mariposa Bike Together" (/community-events): Bikes Together
- "Reach out to Bikes Together's Executive Director, Steph Frances. at steph@bikestogether.org." (/donate): a stray period after the name
- "Bikes Together Is a nonprofit bike shop" (/about): "is"
- "Please allow at least one month's notice is needed to plan events" (/community-events and /copy-of-gem-community-events): drop "is needed"
- The heading "Interested in a Group Booking or Custom Class" (/mechanics-classes) has an invisible character (a zero-width no-break space) between "Gr" and "oup," which can break search and screen readers. This site removes it.
- "Volunter Interest Form" and "molly@biketogether.org" (/hidden-designs-to-save)
- From the concept's list: "Learn + Repair is open to everyone, regardless of mechanical knowledge, bike type or ability to pay." has no serial comma; "at our New location at Sun Valley" capitalizes "New"; "We plan to re-open January 20, 2027 in our new location" needs a comma after 2027, and /move spells it "reopen."

`docs/copy-changes.md` lists every place this site sets the words differently from the old site, and why.

## Brand rationale

This is Opus's "Plus" concept (`concepts/opus/README.md`), built out. Bikes Together writes its work as sums: "Bike Shop + Learning Community + Social Change," "Learn + Repair," "Classes + Events," "Staff + Board." The plus is the one idea.

- **Type.** Barlow Condensed Black Italic for headings and the plus: heavy, narrow, slanted caps, like the campaign booklet's headlines. Barlow for reading, at 20 px (19 on phones), in sentence case. Barlow was drawn from highway signs and license plates, which suits a shop whose work is getting people where they need to go. Both are self-hosted.
- **Color.** Black for first screens and the footer; paper for reading; hot pink (`#FF2B93`) only for the plus and Donate, the "add" color; sky blue for getting a bike; sun yellow for the move and the new shop. Each color has one job (`scripts/contrast.mjs` holds the pairs). A deeper pink (`#E0007A`) sets the plus in headings on paper, so it reads for people with every kind of color vision (`scripts/check-modes.mjs`).
- **Layout.** Solid bands on one twelve-column grid. The concept had two weak spots, and both are fixed in its own terms. Below the first screen it alternated photo and text like a template; here each block takes its own placement on the grid (a heading across with the photo to the edge, type alone, a full-bleed photo band with rows, a photo inside the sun band), and no two blocks in a row share one. It had no phone menu; here a Menu button sits beside the logo, Get or fix a bike, and Donate. It is a `<details>`, so it works with no script, and Escape closes it and returns focus.
- **Motion.** One motion: the big slanted pink plus at a band joint draws itself as it reaches you, crossbar first, then upright. It is CSS only, and it runs only where the browser supports scroll-driven animation, motion isn't reduced, and colors aren't forced. Otherwise the plus is simply there. It appears only where the page writes "A + B," at most three to a page:
  - Home: first screen + Learn + Repair; Bike Shop + Learning Community (Classes + Events); Learning Community + Social Change (the Sun Valley band)
  - /services: the page head + Learn + Repair
  - /bike-parts: New + Used Bike Parts
  - /donate-a-bike: Donate Bikes + Bike Items
  - /learn: Classes + Events
  - /community-events: "femmes + thems" (GEM Nights)
  - /move: Move + Campaign
  - /about: Bike Shop + Learning Community; Our Story + DNA
  - /staff-board: Staff + Board

  `scripts/check-motion.mjs` holds this list and fails on any other. `scripts/check-faces.mjs` keeps every plus off words, links, and faces.
- **From the style board:** the chainring badge (favicons, footer) and the wordmark are Bikes Together's own. The concept borrowed nothing else.

## Judgment calls

- **January 20, 2027** is the reopening date everywhere, from the pop-up and /move. The other two dates are under Suggested edits.
- **No old hours.** The November hours at 1060 Osage St are not shown. Until the new hours are posted, the site says the shop reopens January 20, 2027 at 2617 W Holden Pl, with the phone and a link to /contact.
- **Get or fix a bike** in the header goes to the home page's Learn + Repair section, which opens with "Call (720) 403-8757," then the words and the Learn + Repair button. On phones the words come before the photo there, so the number is on screen when the button is pressed, at every size down to 320 px and at 200% zoom (`check-call.mjs`).
- **/shop-service** stays as the Bike Shop hub with its four links, rather than redirecting to one page. The same goes for /learn and /join-us.
- **Home page words.** To stay under about 450 visible words, the home page drops the class notices, the volunteer notice's longer text, the footer's reopening line (the move line at the top says it), the second sentence of the clinics line, and the Sun Valley photo caption. All of them are on their own pages.
- **The à la carte prices** on /services are paired with their services in the order the old page lists them; the crawl gives the two as separate columns. Please check them before cutover.
- **The volunteer notice** stays on, as the old page has it ("Applications are currently closed."). It's a switch in the editor.
- **The New Hub Club** notice is on /donate and /move until December 31, 2026, then hides by date. It never appears on the home page.
- **The Bike Streets link** and the green bike rack line on /donate-a-bike are switched off (old address and old rack). Both are in the CMS.
- **Longer lines are capped at about 75 characters**, and section headings sit closer to their words than the concept had them, so no heading floats over empty paper.
- **Phone header.** Below 441 px the header row sits 16 px from the screen edge, not on the page's column line, so the logo, Get or fix a bike, Donate, and Menu fit on one line at 360 px and up. At 320 px it wraps to two rows.
- **The staff portraits** are the people's own photos from the staff page. The scene photos the old page used as tiles for some people are left off (`docs/photos.md`).

## Maintain it

- Dependencies: Astro 7, the Vercel adapter, and Decap CMS 3.18.0, vendored in `public/admin/` (`scripts/check-vendor.mjs` keeps it matching the release). Update Astro with `pnpm up astro @astrojs/vercel` and run `pnpm build` plus the browser checks.
- The share cards (`public/og-*.jpg`) come from `node scripts/og.mjs`, and the icons from `node scripts/icons.mjs`.
- If a check fails after an edit, its message says what to change. Most are words that don't match the crawl, a link the rules don't allow, or a dated row with a bad stamp.
