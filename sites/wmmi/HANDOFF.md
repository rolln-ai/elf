# Western Museum of Mining & Industry: handoff

A volunteer-built concept for the Western Museum of Mining & Industry (WMMI), not the museum's official site. It is live at https://wmmi.elf.rolln.ai/ (and https://elf-wmmi.vercel.app/), hidden from search engines. The design is Opus's "Post & Beam" concept from Elf Day 23 (`concepts/opus/`), with Marcellus SC, set big, from Fable's concept (`concepts/fable/`), built out to every page of wmmi.org.

Everything here is the museum's to keep, change, or drop. If you'd like help with any of it, write to haydn@rolln.ai.

## Run it

You need Node 24 and pnpm 10.28.2 (`fnm use 24`).

```sh
pnpm install
pnpm dev          # http://localhost:4321
pnpm build        # every check, then the site, into .vercel/output/
```

`pnpm build` runs the checks before and after Astro builds the pages. If any check fails, the build stops and prints what failed. Each script in `scripts/` begins with a comment that says what it checks. The browser checks need a built site and Chrome. They are not part of `pnpm build`, so run them after it:

```sh
node scripts/serve.mjs 41623 &    # the built site on http://localhost:41623, .html pages and folders as Vercel serves them
pnpm check:browser                # all of them: check-first-screen, check-motion, check-figures, check-sizes,
                                  # check-faces, check-overlap, check-dates, check-edges, check-overflow,
                                  # check-type, check-focus, check-call, check-modes, check-headings,
                                  # check-lines, and axe
node scripts/check-escape.mjs --browser   # builds a throwaway copy with hostile CMS entries, then runs
                                          # check-dates on it (a second build)
node scripts/check-swaps.mjs              # builds a throwaway copy with swapped link destinations; each must fail
```

Each browser check takes the address as its first argument (`node scripts/check-dates.mjs http://localhost:47391`), so you can serve on any port.

## Edit it

Staff edit the words, dates, exhibits, people, and links in the content editor at `/admin` (Decap CMS). Every change is a commit to the site's GitHub repository, and the site rebuilds from it. Sign-in is off until you set it up (below).

| In the editor | What it holds |
| --- | --- |
| **Dates** (`src/content/events/`, 49 now) | Holiday hours rows, closures, STEAM Camps, Homeschool Days, the Lecture Series, Super Saturdays, the Pumpkin Patch, and special events. Each has a date (and an optional last day), a time, its words, and a booking link chosen from the list in Settings. |
| **Exhibits and campus** (`src/content/exhibits/`, 14) | Each indoor exhibit and campus machine on Outdoor Exhibits & Historic Campus: name, words, photo, photo description, and order. |
| **Board of Trustees and Team** (`src/content/people/`, 11) | Name, role, emails (at wmmi.org), portrait, the paragraphs about them, and their fun fact, as the Team page gives them. |
| **Media and Press links** (`src/content/news/`, 8) | Each outlet's story: title, words, link, and order. The outlet's own photos are never hosted here. |
| **Settings: Address, phone, hours, outside links, and the footer** (`site.json`) | The name, address, and phone as the footer gives them, the regular hours (the hours line on every page), the booking and outside links (tickets, donation, membership, the Reynolds House tour, Homeschool Days, STEAM Camp, lectures, the newsletter, the catalogue, and social), and the footer. |
| **Home page** (`home.json`) | Every word on the home page and its photo descriptions. |
| **Plan your visit** (`visit.json`) | The admission table and its note, the special considerations, the tours (with the Reynolds House), and the location. |
| **Get involved** (`involved.json`) | Donations, the four membership levels and prices, the six volunteer areas, Legacy Gifts, and sponsors. |
| **Inner pages** (`pages.json`) | The words of every other page, page by page: education programs, prices, and inquiry links, research, rentals, weddings, and the rest. |

Things to know when editing:

- **Dated rows hide on their own.** Each date leaves the page in visitors' browsers after 11:59 pm on its last day, Denver time, with no rebuild. The next build leaves it out entirely. When the last row of a list is gone, its month heading and the list go too, and the museum's own line, "Events are updated regularly. Please check back or feel free to call 719-488-0880," takes its place. Holiday Hours (on Plan Your Visit and Hours, Tours & Location, and the link beside the hours line on every page) go with their last row, with no line in their place. News & Events shows the next 10. To see what a day will look like, add `?date=2027-01-21` to any address on the preview host. This never works on wmmi.org.
- **Links are checked.** A link may go to a page on this site (written as its address, like `/education/school-trips.html` or `/plan-your-visit/`), an address at wmmi.org, the museum's phone, one of the FareHarbor items listed in `src/lib/link-hosts.json`, or a site listed there. Anything else stops the build with a plain message. A new outside site needs one line in that file, in a reviewed commit. The Bloomerang hosted form is refused (its address carries a key), and so is any `file:` address.
- **Donate always goes to the Donate page.** Every Donate button goes to `/get-involved/donations.html`, which puts the FareHarbor donation item (169719) first. The build stops if a Donate link goes anywhere else.
- **Words are checked.** Headings and labels must be the museum's own words (the crawl of wmmi.org, in `docs/crawl/`) or be listed with a reason in `docs/labels-ok.txt`. Running text is compared with the crawl the same way (`docs/words-ok.txt`). When you write new copy, add it to these lists; the checks are there so a word can't change by accident, not to stop you writing. At cutover you can take `check-words` and `check-labels` out of `pnpm build` in `package.json`.
- **Photos go in one folder,** `src/assets/photos/` (written `/photos/name.webp`). `scripts/check-uploads.mjs` opens every file: it must be a JPEG, PNG, WebP, or AVIF whose contents match its name, at most 12 MB and 200 to 6,000 px a side, with no EXIF, IPTC, or XMP metadata (export the photo again without metadata if the build stops on it). If a photo shows people, add the box around each face to `src/lib/faces.json` (fractions of the photo: left, top, width, height), so `check-faces.mjs` can keep words and timber off faces.
- **Photo descriptions** say what the photo shows. They never guess a person's age, gender, or role (`scripts/check-alt.mjs`), and they name no one, except the team portraits, which are described by the name beside them.
- **The home page has a budget** of about 450 visible words (`scripts/words.mjs`; it is 436 now). To add a sentence, take one out.
- **The legal lines are fixed.** The museum's name, address, and phone in the footer, and the Legacy Gifts bequest language, must stay word for word (`scripts/check-legal.mjs`).

## Deploy it

The site is a static Astro build with two small functions (CMS sign-in). Vercel's free tier is enough.

From `sites/wmmi/`, on a clean, pushed tree:

```sh
vercel link --yes --project elf-wmmi --scope rolln   # once; before any vercel pull
vercel pull --yes --environment production --scope rolln
rm -f .env.local                                     # keep .vercel/ and .env* out of git
vercel build --prod
vercel deploy --prebuilt --prod --scope rolln
```

`node scripts/release.mjs` does the same with more guards: it checks the tree is clean and pushed, the folder is linked to the project in `scripts/release-target.json`, and Node versions agree, then pulls settings in a throwaway folder, builds, deploys, and reads the deployment back. After a deploy:

```sh
node scripts/check-redirects.mjs https://wmmi.elf.rolln.ai   # every row of docs/url-map.csv; writes docs/redirect-check.md
```

On your own Vercel account, change `scripts/release-target.json` to your project's IDs and `--scope` to your team. Never deploy from `gallery/`: it is the concept gallery, linked to its own project.

## Own the CMS and auth

1. Move the site into a repository the museum owns (for example `wmmi/website`). The site folder works at the repository root, or set `CMS_PATH_PREFIX` to its folder.
   Make it a **private** repository. The editor saves each draft as a branch and a pull request (Decap's editorial workflow), so in a public repository every draft, and every photo uploaded to one, is public the moment it is saved.
2. Create a **GitHub App** (not a classic OAuth app) under that account:
   - Callback URL: `https://wmmi.org/api/callback`
   - Repository permissions: Contents read and write, Pull requests read and write (drafts are pull requests), Metadata read. Nothing else.
   - Install it on that one repository only. Sign-in refuses a token that reaches any other repository.
3. In the Vercel project, set `CMS_SIGN_IN=1`, `CMS_REPO=<owner>/<name>`, `CMS_BRANCH=main`, `GITHUB_CLIENT_ID`, and `GITHUB_CLIENT_SECRET`. Keep the secret in Vercel only, never in the repository. Leave `CMS_OAUTH_SCOPE` empty: a classic OAuth scope switches sign-in off.
4. Protect the repository before anyone edits:
   - Require **two-factor sign-in** for everyone in the GitHub organization.
   - Protect `main` with a branch rule: changes only through a pull request, with **one approving review** from someone other than its author, and no force pushes or deletions.
   - Decide **who publishes**. Editors write and save drafts; one or two named staff review and publish (in the editor, "Publish" merges the draft's pull request).
5. Decide **who releases**. The Vercel project here is not connected to Git: a merge to `main` changes nothing live until someone deploys (above). At cutover, either name that person, or connect the project to the repository in Vercel (Settings, then Git, production branch `main`) so each merge deploys itself. Then the build checks are the gate.
6. Before staff start, try the whole path once with a test repository: sign in, save a draft, review it, publish it, and see it live.

Editors sign in at `https://wmmi.org/admin`. Sign-in stays off on `*.elf.rolln.ai` and `*.vercel.app` whatever the settings say, and while any of those values is missing. The `/api/auth` and `/api/callback` handlers answer 503 until then.

## Cutover: removing noindex and going live on wmmi.org

Two decisions come first, because Firespring's site goes away with the domain:

- **The live forms.** These are Firespring forms on wmmi.org, and each is linked from this site's page at the same address (`pages.json`; the list is also in `link-hosts.json`, `wmmiPages`). Before the domain moves, give each a new home (a hosted form service, or FareHarbor where it already takes bookings) and change its link:
  - Contact: the Contact button on `/contact.html` (`pages.json`, `contact.buttons`)
  - Volunteer interest, in two places on `/get-involved/volunteer.html`, both from the one setting (`pages.json`, `volunteer.buttons`): the "Interested in Volunteering?" button in the page head, and the same button in the Apply bay at the foot of the page. Change the setting once and both follow; the cutover check counts each.
  - Field trip inquiry: `/education/tour-inquiry-form.html` (`form-tour`)
  - Docent Led Out-Reach inquiry: `/education/outreach.html` (`form-outreach`)
  - Outreach Kit inquiry: `/education/outreach-kit-inquiry-form.html` (`form-kit`)
  - Pumpkin Patch field trip inquiry: `/education/pumpkin-patch-field-trips-inquiry-form.html` (`form-patch`)
  - The board application: the Application Form section of `/who-we-are/board-members.html` (`board`)
  - The pumpkin patch survey: `/pumpkin-patch-survey/` (`survey`)
- **The archive finding aids.** Archives, Guides, Collections & Listings links 21 collection files at `https://wmmi.org/file_download/inline/...`. Those files live on Firespring. Download each, review it, host the ones you approve, and change the links.
- **A cutover build refuses both (security review S7).** With `INDEXABLE=1`, the build stops at the first form still linking its own wmmi.org page or file still on the departing host (`src/lib/links.ts`, `contentWhy`), and `scripts/check-links.mjs` in the same mode lists every one (30 today: 9 form links and 21 finding aids). `node scripts/check-swaps.mjs` proves both. So the cutover deploy cannot go out until every item above has its new home.

Then:

1. Point `wmmi.org` (and `www`, redirecting to it) at the Vercel project. The museum does this in its own DNS; nothing here has touched it.
2. Set `SITE_URL=https://wmmi.org` and `INDEXABLE=1` in Vercel, then deploy. `INDEXABLE=1` removes the noindex meta tag and the "About this preview" note. The `X-Robots-Tag: noindex, nofollow` header is set by host in `routing.json`, so wmmi.org never gets it, while `*.vercel.app` and the preview host keep it.
3. Run `node scripts/check-redirects.mjs https://wmmi.org`. It fails any redirect that points at its own address.
4. Submit `https://wmmi.org/sitemap-index.xml` in Google Search Console.

Two edge responses come from Vercel, not from this site, and do not carry the site's headers (security review S10; Day 22 had the same):

- **The HTTP upgrade.** `http://` on any host answers Vercel's 308 to `https://` with no `X-Robots-Tag`. It holds no page, and the https page it points to carries the header on the preview hosts.
- **Blocked source maps.** `/admin/decap/decap-cms.js.map` answers 403 with `X-Robots-Tag: noindex` only (not `nofollow`), from the rule in `routing.json` that keeps the map unserved. It exposes no map.

Every response the site itself makes on the preview hosts carries both directives, `noindex, nofollow`. After cutover neither edge response matters to search: wmmi.org drops the header on purpose.

## What each form, embed, outside link, and booking item became

On the preview hosts nothing posts a form, and nothing embeds another site: no booking widget, map, video, or feed. No analytics, no cookies, no chat, and no pop-ups. Nothing from Firespring's scripts is carried over.

| On wmmi.org | Here |
| --- | --- |
| Museum Tickets (FareHarbor item 77485, "Purchase Tickets") | A link to the item from the header on every page, at every scroll position, and from Plan Your Visit, Hours, Tours & Location, and Tickets. No FareHarbor script or lightbox. |
| Donate (three paths: the Donate button, FareHarbor item 169719, and a Bloomerang hosted form) | Every Donate button goes to the Donate page, which puts FareHarbor item 169719 first. The Bloomerang form is never linked: its address carries a key. |
| Membership (FareHarbor item 77488) | "Become a Member" links to the item, from Membership and the Get Involved hub. |

Each booking and sign-up action is pinned to its one destination in `src/lib/link-hosts.json`, `pins` (security review S2 and S3): tickets 77485, donation 169719, membership 77488, the Reynolds House tour 477325, Homeschool Days 116855, the Winter Break STEAM Camp 582770, the lectures 213075, the Pumpkin Patch 489803, the newsletter one Emma list, and the catalogue and social links their one address or host. The editor's settings must match their pins or the build stops; page words reach them only as `site:<key>`; an event row books only through its own kind's item; and `scripts/check-links.mjs` holds every rendered label to its pin. `node scripts/check-swaps.mjs` swaps each one on a throwaway build and proves it fails. Changing a pin is a reviewed code change, not an edit.
| The Reynolds House tour (FareHarbor item 477325) | "Farmhouse Tour: Reserve your space" links to the item, from the tours on Plan Your Visit, Hours, Tours & Location, and Tickets, the home page's campus bay, and the Farmhouse Tours row on Outdoor Exhibits & Historic Campus. It has no page of its own on wmmi.org, so it has none here. |
| Homeschool Days (116855), STEAM Camp (582770), and the Lecture Series (213075) | Each dated row links to its FareHarbor item. The STEAM Camp item is the Winter Break camp's: "Winter Break STEAM Camp" is the STEAM page's solid button near the top and sits beside the December 2026 rows only, and both go when the last of those rows ends. The summer, Thanksgiving, and winter 2027 camps have no booking link until the museum posts one (design review D11). |
| Pumpkin Patch tickets (489803) | "Select Your Tickets" on the Miners Pumpkin Patch page. |
| Newsletter (the Emma signup form in the footer) | A link to https://signup.e2ma.net/signup/1986604/1923180, from the footer and the Mailing List page. Nothing posts to a list. |
| Contact form | Contact gives the address, phone, and department emails, and links to the live form on wmmi.org. |
| Volunteer interest form | "Interested in Volunteering?" links to the live page on wmmi.org. |
| Tour, Out-Reach, Outreach Kit, and Pumpkin Patch field trip inquiry forms | Each has its page here, with its own words, linking to the live form on wmmi.org. |
| Board application | Board Members links to the live page on wmmi.org. |
| Pumpkin patch survey (`/pumpkin-patch-survey/`) | A page with its words, linking to the live survey on wmmi.org. |
| The library catalogue (LibraryWorld) | Linked from Library at its own address (`http://opac.libraryworld.com/`, which offers no https). |
| PPLD Regional History & Genealogy | Linked from its page. |
| Machine Videos (YouTube) | Each video is a link out to YouTube, never an embed. |
| Media and Press stories | Each is a link to the outlet's story. Their photos are not hosted here. |
| eMembership apps (Apple and Google stores) | Linked from Membership. |
| Map | "Map" links to the Google Maps address the site uses. No embedded map. |
| Facebook, Instagram, X, LinkedIn | Footer links. |
| Rentals (Reynolds Ranch Rentals) | Linked from Rental Facilities and Weddings. |
| The gift shop's "View Downloadable PDF" (a `file:///C:/Users/...` address) | Left off: it points to a file on a staff computer. The crawl no longer keeps the address, and `scripts/lib/private-links.mjs` flags any local drive or profile path, in any scheme (security review S5). |
| In-Reach Details' "HERE" downloads | Not linked: the files weren't in the crawl to review. |
| Archive finding aids (`/file_download/inline/...` PDFs) | Linked on wmmi.org, never copied here (see Cutover). |
| The private volunteer calendar (`/education/education-volunteer.html`) | 410, "private page, not rebuilt." Nothing from it is shown, quoted, or rebuilt, and it is out of the sitemap. The crawl in `docs/crawl/` keeps only its routing record, and `scripts/check-guards.mjs` fails the build if any inventory keeps more (security review S1; see "The private page in git history" below). |

## Addresses

Every old address keeps working. `docs/url-map.csv` lists all 79, with a reason for each: 48 kept at their exact paths, 18 moved with one 301, and 13 gone with a 410. Nothing redirects to the home page. WMMI's site writes pages with `.html` and section folders with a slash at the end (`/plan-your-visit/`), and so does this one: each kept address answers 200 at its exact path, with no redirect. `docs/redirect-check.md` has the latest live check.

- **Home:** `/` and `/welcome.html` are both kept, with the same page; the canonical address is `/`.
- **Calendar event addresses** (`/plan-your-visit/calendar-of-events.html/event/...`): upcoming ones 301 to the calendar, where each is a dated row. Past ones are 410. When an upcoming event passes, change its row in the map to 410 and run `node scripts/redirects.mjs`.
- **`/title/...` sub-paths** under Weddings and Resources 301 to their section on the parent page.
- **Moved:** `/education/education.html` to `/education/`, `/news-events/events-wmmi.html` to the calendar, and `/news-events/birthday-parties.html` to Rental Facilities (the live page has no words of its own).
- **Gone:** Western Saloon Night (it advertises 2024), the Winter STEAM Camp event address that already 404s, the ten sponsor "articles" (generic holiday and wellness posts the platform publishes, not WMMI's writing), and the private volunteer page.

## Suggested edits

These are on wmmi.org now. This site keeps the museum's words as written, so it shows them as they are, except where `docs/copy-changes.md` says otherwise.

**Facts that disagree or have gone out of date**

- **Three mission statements.** The home page: "The Western Museum of Mining and Industry (WMMI) is committed to preserving and interpreting the rich mining history of Colorado and the American West." STEAM Camps: "The mission of the WMMI is to educate the public about the history and continuing contributions of mining, ranching and other supporting industries in the American West." Donations: "in its mission of educating the public about the important history of mining and industry as it pertains to the Great American West" and "our mission of educating the public about the history and continuing contributions of mining in the American West through its collection, restoration, and exhibition of artifacts related to mining and its support industries."
- **Two Executive Directors.** Team lists "Grant Dewey Executive Director museum.manager@wmmi.org" and "Colton Manchester Executive Director director@wmmi.org" ("appointed Executive Director in 2026"). Financials says "please contact our Executive Director, Grant Dewey," and the Tribune story on Media and Press is "Mining museum names new executive director." This site shows both as the Team page does.
- **Admission ages.** Plan Your Visit and Hours, Tours & Location: "Free Children ages 3 and under - with paid Adult." Tickets: "Free - Children under 3 with paid adult." Each page here keeps its own wording (Tickets has its own row text, `visit.json`, `admission.under3.ticketsWho`), so a 3-year-old is free on one page and not clearly so on the other, as on wmmi.org. The museum should pick one.
- **Three donation paths.** The Donate button, FareHarbor's donation item, and a Bloomerang hosted form. This site sends every Donate to the Donate page with FareHarbor first, and never links Bloomerang.
- **"Out-Reach," "Outreach," and "Outreaches."** In-Reach Details says "In-Reach and Out-Reach activities"; the program page is "Docent Led Out-Reach Programs" at `/education/outreaches.html`; the kits are "Outreach Kits"; the inquiry page is `/education/outreach.html`. This site keeps each page's own naming.
- **Hours on one page.** The regular hours, "open Monday – Saturday, 9am – 4pm," appear only in Featured Exhibits' text, and Hours, Tours & Location gives no hours. This site shows them on the hours line on every page and on Hours, Tours & Location.
- **Western Saloon Night** still advertises "Western Saloon Night 2024" and "Saturday, August 3rd." This site retires the page (410).
- **The sitemap lists addresses that 404:** ten sponsor articles and one Winter STEAM Camp event.
- **The calendar's year.** Event rows are labeled 2026, but their weekdays are 2027's. This site enters them as 2027.
- **The gift shop's PDF** links to `file:///C:/Users/GiftShop/...` on a staff computer.
- **Doubled links** on Resources: `http://https//www.cde.state.co.us/`, `http://https//billnye.com/home-demos`, and others. This site links the real addresses.
- **Email mismatches.** Donations says "contact our Museum Curator, Jaime Gorell at 719-488-0880 or curator@wmmi.org," but the link opens rsauers@wmmi.org. The sponsorship contact is museum.manager@wmmi.org, and event pages give info@wmmi.org; neither is on the Contact page's list.
- **"PPLD Region History & Genealogy"** heads a page whose own text, and every link to it, says "Regional."

**Typos and slips**

- "the WWMI will follow any current health guidelines" (STEAM Camps): WMMI
- "it's large red flywheel" (the Corliss engine's photo description): its
- "Plus, se have a large selection of Rocks, Gems, and Minerals" (Rock N' Gift Shop): we
- "Smithsonian Institute" (Team and Resources): Smithsonian Institution
- "Why Must We Mine??" (Outdoor Exhibits): one question mark
- "Al la carte mornings" (STEAM Camp): À la carte
- "Jaime Gorell" (Donations), where Team spells it "Gorrell"
- "Jeff served as the Director or Public Affairs" (Team): of
- "Our lessons and activities are able to applied to truly any grade level" (Homeschool Days): be applied
- "through guided-tours or a self-directed experience" (School Trips): guided tours
- "Our "Keep what you Find" panning troughs" (Outdoor Exhibits): "Keep What You Find"
- "the 12,200 square foot exhibit hall" and "our beautiful 27 acre campus" (home): 12,200-square-foot, 27-acre
- "The Gazette- Western Museum of Mining & Industry celebrates new safer entrance" (Media and Press): a stray hyphen after "Gazette"
- Missing serial commas in several of the museum's lists, including the home page headline: "interactive exhibits, knowledgeable and entertaining docents, Gold Panning and more." This site keeps the headline as written; `docs/copy-changes.md` lists the commas it added elsewhere.

## Brand rationale

This is Opus's "Post & Beam" concept (`concepts/opus/README.md`), built out, with Fable's Marcellus SC (`concepts/fable/README.md`) as its only display face.

- **The frame (from Opus).** WMMI's machines run under the heavy timber frame of the machine hall; the trusses, posts, and knee braces fill the museum's own photos. So every page is that frame: two posts run the length of the page on the grid's outer lines, every section is one bay under its own beam, and two short knee braces tie each beam to its posts. Each bay sits on a solid ground, and photos sit inside the bays, never as a bright band under the dark first screen.
- **Type (Marcellus SC from Fable, set big).** Marcellus SC is the closest face to the logo's flared small-caps wordmark, so the headings are set the way the logo is. As Fable set its phrase heads, each big heading's size comes from the grid's width divided by its longest word, so the longest word fills the grid and no word ever breaks, a hyphenated word included. Two caps (`src/lib/fit.ts`, design review D1 and D3): a head that sets in one or two lines at 1440 keeps the 13rem cap (208 px), and one that takes three or more steps down to 7.5rem (120 px), as does every head over working content (the admission table, Special Considerations, Hours, event lists, forms, and the price and membership lists). A page title is big only when it sets in one line, and holds its line breaks from 700 px up. Pages of one kind open at one cap: the four inquiry forms, and the Get Involved pages. No big head runs past twelve words; a sentence the museum set as a head is now a lede under a short head of the museum's own words. The home page's bay heads stay big; they are the blend. The home headline is sized to the screen's height as well as its width, so a child's face in the lead photo is in the first screen on a 1280 by 720 laptop. Archivo is the text face, at 18 px on phones and 20 px on desktop, on one measure of about 70 characters, with one lede size at each width (21 px, and 22 px from 1100 px up) and notes and lists at the body size (design review D19); its roots are the American grotesques of the late 1800s, the years of the 1895 Corliss engine. Both are self-hosted.
- **Color.** Only the museum's own colors: logo black for the first screen and footer, cream, maroon, white, and deep maroon for the bays in turn, and the timber (copper on light grounds, cream on dark). Each bay sets its own roles (text, accent, timber, action, focus), so each color has one job. `scripts/contrast.mjs` holds every pair and fails the build under 4.5:1 for text or 3:1 for UI, and `scripts/check-modes.mjs` checks simulated color vision, forced colors, and more contrast.
- **Layout.** One frame and one twelve-column grid on every page (`scripts/check-edges.mjs`). The home page leads with the headline across the grid, then the lead photo on columns 1 to 8 with its words on 9 to 12. Inner pages open with their title in big Marcellus on black, then bays of their own: the admission table, one bay per machine on the campus page, the education programs, the membership levels, the team (one bay per person), and the rental spaces. Under 1100 px everything stacks in source order: a bay's head first, then each photo above its own words (D8). Menu shows at every width (D9): right after the badge on phones, and right after the four links on desktop, so all seven sections, Contact, and the phone are one tap away everywhere. It is a `<details>`, so it works with no script, and Escape closes it and returns focus to Menu. No equal tile grids: Rentals is six ruled rows with its two strongest photos larger, and Volunteer is a plain list of the six areas beside one photo of the grounds crew.
- **Motion.** One motion, from Opus: as you walk under a bay, its beam slides across from the left post and its two knee braces set into the corners, left then right. It is CSS on a view timeline, with no script, and it runs only where the browser supports scroll-driven animation, motion isn't reduced, and colors aren't forced. Otherwise every beam is simply in place. The first screen's beam is always in place. It runs in at most four bays a page, never the first screen or the footer:
  - `/` and `/welcome.html`: exhibits, education, campus, support
  - `/contact.html`: emails, visit
  - `/education/`: field-trips, in-reach, out-reach
  - Homeschool Days: curriculum, dates
  - In-Reach Details: docent-led, details, teacher-led
  - Out-Reach (outreaches): docent-led, outreach-kits
  - Patch Field Trips: small-groups
  - School Trips: tour
  - STEAM Camps: dear-camper (the letter and its four policy parts, one bay), camp-options
  - Tour Inquiry: before-you-arrive
  - `/get-involved/`: membership, volunteer, legacy-gifts
  - Donations: donate-financially, sponsor
  - Legacy Gifts: what-is-a-bequest
  - Membership: levels, heritage
  - Volunteer: areas, apply
  - `/news-events/`: upcoming, more
  - Miners Pumpkin Patch: dates
  - Monthly Lecture: lectures
  - Rental Facilities: hay-barn, spaces, ask
  - Weddings: food-and-beverages, audio-visual-and-wifi
  - `/plan-your-visit/`: hours, admission, special-considerations
  - Hours, Tours & Location: hours, location, tours
  - Calendar: events
  - Featured Exhibits: display
  - Outdoor Exhibits & Historic Campus: indoor, whats-mined-is-yours, panning-for-gold
  - Rock N' Gift Shop: books, visit-the-shop
  - Tickets: admission, tours, special-considerations
  - Archives: rules, finding-aids
  - Library: collections, digital-library
  - Machine Videos: videos
  - Notes for Researchers: mines, miners, your-local-library
  - Resources: its three resource pages
  - `/who-we-are/`: vision
  - Board Members: trustees, apply
  - Mission & History: vision, history
  - Team: the first three people
  - Media and Press: articles
  - Sponsors: organizations

  The other pages (the four inquiry forms, Mailing List, Farm Stand, the pumpkin patch survey, `/research/`, PPLD, and Financials) have no moving bay. `scripts/check-motion.mjs` checks every page and prints this list.
- **From the style board:** the cog badge (favicons, footer) is the museum's own. The concept borrowed nothing else.

## Judgment calls

- **Home:** `/` and `/welcome.html` both stay, with one canonical (`/`), so neither old link takes a hop.
- **The headline** is option 5, "Our rich, western history comes to life with interactive exhibits, knowledgeable and entertaining docents, Gold Panning and more." Its size follows the screen's height as well as its width (design review D2), and the lead photo is recropped (`docent-kids-hall-crop`, from `scripts/photos.mjs`) so the children's faces sit in its top third. `scripts/check-first-screen.mjs` prints, and requires a child's face whole in view at the first three:
  - 1440 by 900: 72.5 px in 4 lines, 60% of the lead photo showing, 1 of 2 children's faces in view
  - 1366 by 768: 53.4 px in 3 lines, 62% showing, 1 face in view
  - 1280 by 720: 46.4 px in 3 lines, 62% showing, 1 face in view
  - 1440 by 1110: 90 px in 5 lines, 71% showing, both faces in view, and the words beside the photo whole
- **Calendar events:** upcoming event addresses 301 to the calendar rather than each getting a page, because the calendar's rows carry everything the event pages say. Past ones are 410.
- **Calendar year:** the rows are entered as 2027, matching their weekdays (Suggested edits).
- **Birthday Parties** 301s to Rental Facilities: the live page has no words of its own to rebuild.
- **Western Saloon Night** is 410 rather than a past event: it advertises 2024, and there is nothing current to show.
- **The pumpkin patch survey** stays as a page that links to the live survey, at its old address.
- **The Reynolds House tour** has no page of its own on wmmi.org, so its text and booking link stay where the site has them (tours on Plan Your Visit, Hours, Tours & Location, and Tickets, and the Farmhouse Tours row on the campus page).
- **Two caps by line count** (D1, D3) replace the old five-word rule; see Brand rationale. On every inner page at 1440 by 900 the title's bottom edge is at y=560 or higher and the lede and first action are whole in the first screen. At 1280 by 720 the title rule holds, and a line of the lede and the top of the head's button must show: a whole lede and a whole button beside a photo do not fit there without shrinking the museum's words or the title below 7.5rem, so the check asks for a start, not the whole (`scripts/check-first-screen.mjs`).
- **Plan Your Visit at 1440 by 900:** the hours start at y=638, the admission table at y=1961 (2.2 screens; the check allows up to 1980, "about two screens"), and Purchase Tickets at y=2051. The head photo came off the page and the holiday list became one compact list to get there; the last 160 px would mean shrinking the hours or the museum's text.
- **Five ledes split at their first sentence** (Membership, Archives, PPLD, Research, and Out-Reach Programs) so the button follows the first sentence and shares the first screen with the title; Notes for Researchers sets its three long paragraphs in two columns from 1100 px up for the same reason. `docs/copy-changes.md` lists them.
- **Under 3 on Tickets** has its own row, "Children under 3 with paid adult" (D5); the other pages keep "Children ages 3 and under, with paid Adult." The conflict stays in Suggested edits for the museum.
- **Booking links come from each event's kind** (D11, S2). Only the Winter Break STEAM Camp has a posted booking item, so only its rows and the STEAM page's button carry it.
- **Share cards** name the part of the site in their cream band (D20): Plan Your Visit, Education, Exhibits and Historic Campus, Get Involved, Events & Venue Rentals, Featured Exhibit, and Research. The default card keeps the logo alone, since the logo names the museum. Eight cards, not one per page, so a new page needs no new image.
- **One title suffix** (D20): a title's old suffix after " | " gives way to "| Western Museum of Mining & Industry", once.
- **Education compositions** (D22): Homeschool Days takes its own photo (the surveying group), and the /education/ head takes the buoyancy photo the education share card uses, so no photo shows twice on the page. On the home page the education photo moved to the right.
- **The footer** shows only the menu group headings on the home page (its word budget) and on phones on every page (D20), where Menu holds the full list; inner pages from 700 px up show the full menus.
- **Holidays** appear in Holiday Hours only, not again as calendar rows.
- **The in-reach photo** (a child with minerals) uses Fable's copy, with the handwritten first-name tag blurred the same way.
- **New photos.** Nine of the museum's own photos were fetched from its uploads on `cdn.firespring.com`, one at a time: the Blacksmith Shop, the Ore House, the outdoor event space, and six team portraits.
- **Team portraits** show at their own shape, at most 300 px wide (the files are 350 to 400 px), and `scripts/check-sizes.mjs` measures the drawn width on the page (D15).
- **One measure.** Running text is held to about 70 characters a line everywhere (`scripts/check-headings.mjs` fails a line over 80), and every heading has its words right under it.
- **Phone header.** Below 440 px the header sits 12 px from the screen edge (8 px below 360), not on the column line, so the badge, Donate, Museum Tickets, and Menu fit on one row down to 320 px at 17 px type, each at least 48 px tall. Below 400 px "Museum Tickets" takes two lines inside its button.
- **Inline links.** Links inside sentences stay inline, so they never push lines apart; phone and email links get a 48 px tap area from padding that doesn't move the text. A link that ends its sentence after a comma or colon as the sentence's only action ("...for the museum, WMMI Museum Tickets.") goes on its own line with a full 48 px tap area (`src/lib/text.ts`, D18).
- **Media and Press links** must go to a host in `link-hosts.json`, like every other link, and an outlet link off that list stops the build (`scripts/check-escape.mjs` proves it).
- **`scripts/lib/private-links.mjs`** is Day 22's version, a superset of the earlier ones, plus Day 23's share and widget parameters by name (Instagram's `stkn`, `igsh`, `si`, the reCAPTCHA frame's `bft` and `cb`) and local drive or profile paths inside any scheme (security review S4 and S5).
- **Dependencies (S6).** `pnpm-workspace.yaml` moves SVGO from css-select 6 to css-select 7, which brings domutils 4.1.2 in place of 3.2.2. SVGO imports only `is`, `selectAll`, and `selectOne`, and `scripts/check-svgo.mjs` (in the build) proves selectors still match. A frozen install and `pnpm audit` report no known vulnerabilities, and the full build passes. Keep SVG out of editor uploads all the same (`scripts/check-uploads.mjs` refuses it).
- **Prices (S9)** are dollar amounts ("$14", "$12.50") or "Free"; anything else stops the build (`src/lib/prices.ts`), and the editor's price fields carry the same pattern.
- **Calls (S8).** Every call to the museum fills from the one phone setting, and `scripts/check-calls.mjs` checks each by its place: the footer and the menu on every page, Contact, the visit bays, and every `{phone}` in the museum's words, one for one. It proves itself first by taking a single call out of a page.
- **The release record (S11).** Vercel leaves `gitDirty` out of a prebuilt deploy's record, so `scripts/release.mjs` reports the remote flag as "unknown" when it is absent and keeps the local clean-tree result beside it, in `.vercel/release.json` and in its output.

### The private page in git history

The first crawl of wmmi.org (commit `c03b3626`) kept the private volunteer calendar's text, links, and form details, and that commit is in the pushed site, build, and concept branches. Commit `90be9fd4` removed them from `docs/crawl/` and taught both crawl passes to skip the page and anything under it; the Day 23 guard (`scripts/lib/private-crawl.mjs`, run by `scripts/check-guards.mjs`) now fails the build if any inventory keeps more than the routing record. The history was not rewritten, as the brief asked: the branch will be squash-merged, so `main` never carries the old commit. Haydn decides whether to delete or rewrite the pushed day branches that still hold it.

## Maintain it

- Dependencies: Astro 7, the Vercel adapter, and Decap CMS, vendored in `public/admin/` (`scripts/check-vendor.mjs` keeps it matching the release). Update Astro with `pnpm up astro @astrojs/vercel` and run `pnpm build` plus the browser checks.
- The share cards (`public/og-*.jpg`) come from `node scripts/og.mjs` (it uses Chrome to set the band's name in Marcellus SC), and the icons from `node scripts/icons.mjs`.
- After a change to `src/lib/links.ts`, `src/lib/link-hosts.json`, or the content schema, run `node scripts/check-swaps.mjs`: it builds a throwaway copy two dozen times with swapped, missing, and malformed destinations, and a cutover build, and each must fail.
- If a check fails after an edit, its message says what to change. Most are words that don't match the crawl, a link the rules don't allow, or a dated row with a bad date.
