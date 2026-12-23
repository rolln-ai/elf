# Day 23 build task: Western Museum of Mining & Industry, full site

This is the brief for the build thread (`Elf Day 23: wmmi build`). It's self-contained. Work alone, with no subagents and no questions. Make sensible calls and record them in `HANDOFF.md`.

## The decision

On Dec 23, 2026, Haydn looked at the five concepts (https://elf-wmmi-concepts.vercel.app/). He said: "Go with Opus, add Fable's big Marcellus type."

So build Opus's concept, "Post & Beam" (`concepts/opus/`), as the full site, with one change taken from Fable's "Through" (`concepts/fable/`): **its display type.** Port Opus; don't redesign it. Haydn's standing feedback (Days 11 to 22, in `docs/LESSONS_LEARNED.md`) names two failure modes:

- **Layering extra motifs reads as "messy and ai sloppy."** Add no motif, ornament, eyebrow label, icon, or color band the concept doesn't already have. Only the type comes in from Fable. Nothing else comes in from the other four concepts:
  - from Fable: no headline phrases as links, no one-color field per phrase, no sticky portraits held across color lines, no header progress line, no centered portrait column;
  - from GPT: no survey lens or eyepiece, no circle photo crops, no "+" accordion rows, no mineral dots;
  - from Gemini: no chamfered or cut-corner photo windows, no Cinzel, no copper and maroon foundry slabs;
  - from Muse: no blur-to-focus photos, no single centered column.
  Don't add gears, cogs (beyond the logo), ore carts, headlamps, gold glitter, steam, shafts, rails, blueprints, timelines, or stat strips. The concept left them out on purpose: the building's timber frame is the one idea.
- **Stripping a page to plain editorial reads as "plain and boring."** Keep the concept's character at full strength:
  - the two timber posts standing on the grid's outer lines down the whole page;
  - every section a bay under its own beam, with knee braces in the corners where the beam meets each post;
  - the solid bay grounds (logo black, cream, maroon, white, deep maroon) and their per-bay role tokens;
  - the one beam motion (below).

### The blend: Fable's big Marcellus type on Opus's frame

- **Marcellus SC replaces Unbounded as the only display face**, everywhere Opus used Unbounded: the first-screen headline, every bay heading, inner-page h1s, the footer headings. One display face, never two. Unbounded leaves the site.
- **Set it big, Fable's way.** Fable set each phrase head across the full twelve columns, at the size where its longest word fills the grid (about one seventh of the container width, roughly 194 px at 1440). Carry that move into Opus's bays:
  - each bay's main heading (h2 on the home page, h1 and the main h2s on inner pages) runs the full content width under its beam, sized so its longest word fills the grid, at least about 7.5rem at 1440 and larger where the words are short;
  - long headings may break across lines between words, never inside a word (Day 12): `overflow-wrap: normal`, `hyphens: none`, and a check that no word spans two lines at 1440, 1280, 1024, 768, and 390;
  - one weight, no italics, no letter-spacing tricks, no color changes on single words. Fable's small capitals keep the museum's own capitals intact ("WORKING" stays in full capitals among small ones). The face renders lowercase as small capitals, so set each heading in the museum's own case and don't retype it;
  - smaller heads (h3) stay in Marcellus SC at a clear step down, or in Archivo 600 where Marcellus at that size would be weak. Pick one rule and keep it site-wide.
- **The first-screen headline** (option 5, word for word: "Our rich, western history comes to life with interactive exhibits, knowledgeable and entertaining docents, Gold Panning and more.") is set in Marcellus SC across the full content width, as Opus's "type leads" first screen does. Size it up from Opus's 68 px so the single-weight face carries at least the same weight, aiming for about 88 to 104 px at 1440, but see the photo rule below.
- **Text stays Opus's:** Archivo 400, 500, and 600 for body, buttons, and nav. Don't bring in Libre Franklin.
- **Self-host both faces** with their OFL license text: Marcellus SC (`concepts/fable/fonts/marcellus-sc-latin.woff2`) and Archivo (the concept loads it from Google Fonts; download the woff2 files and OFL text, see "Read first"). No request to Google Fonts from the site.

### The concept's known weaknesses (fix these, inside its own language)

The morning report flagged them, and the bigger type makes the first one harder:

1. **The lead photo barely shows on the first screen.** At 1440 by 900 only about 200 px of `docent-kids-machine-hall` shows under the headline, and the larger Marcellus headline will push it down further. Keep the headline first and full width, and keep the photo below it, but make the photo show at least about 40% of its height at 1440 by 900 and more at 1440 by 1110 (the X card window). Use the concept's own tools: the headline's measure and size, the hours line and header heights, the photo's crop and focal point, and moving the hero's text block beside the photo. Don't shrink the headline back to Opus's size to get there, and don't put text over the photo.
2. **Phones and tablets have no menu.** The concept's README says "A full build would add a menu button for phones on inner pages." Add one: a compact menu with Escape and focus return that works without JavaScript (a `<details>` disclosure or similar). The phone header keeps the cog logo, Donate, and Museum Tickets.
3. **Below the first screen, don't let bays fall into one routine.** Day 13's lesson: a strong first screen doesn't carry the page. Vary scale and placement on the twelve-column grid (a photo across the full content width, a photo from a column line to a post, a bay that is all type, a list beside a photo sized to its height). The big Marcellus heads and the bay grounds set the rhythm. No two consecutive bays on any page share the same composition.

### What to keep from `concepts/opus/`

The source is `index.html`, `styles.css`, `README.md`, `concept.json`, and `assets/` (the WebP photos and the cog logo). The README is the spec: its tables, "Inner pages," and "Judgment calls." Keep:

- **The idea.** WMMI's working machines run under the heavy timber frame of their machine hall. The page is that frame: two posts on the grid's outer lines, each section one bay under its beam, braces in the corners. The braces are short diagonals at the joints, never page dividers.
- **The first screen** (as above): header, the hours and address line, the headline full width, the lead photo below it on columns 1 to 8, and the hero's text block on columns 9 to 12 beside the photo. On phones: header, hours line, the photo with no text on it, then the headline and copy on black. No text over faces at any width.
- **The header:** the round cog badge (`brand/logo-footer.png`, never animated); **Museum Tickets** as the one solid button (maroon with a 2 px cream border on black) to FareHarbor item 77485; **Donate** as the cream outline button beside it; the four nav links from 1100 px up; the new compact menu below that. Sticky at every width.
- **The home bays, in the concept's order:** first screen (logo black), Indoor Exhibits at WMMI (cream), Education (maroon), WMMI Campus (white), You can make a difference! (deep maroon), and the footer (logo black).
- **The system:**
  - Archivo for text and buttons; Marcellus SC for display (above).
  - The concept README's per-bay role table, one job per color in each bay. Maroon or copper never sits on black as text. The maroon ticket button on black keeps its cream border.
  - One frame for every section: `min(1440px, 100%)` wide, posts at a fixed edge inset, then a fixed gap, then one twelve-column grid. The header and hours line share its padding. Check edges at 1440, 1280, 1024, 768, and 390.
  - Body at 18 px on phones and 20 px on desktop, line height about 1.55, one measure of about 60 to 70 characters. All running text in the museum's own case.

### Motion for the whole site

Exactly one motion, the concept's: as you scroll into a bay, its beam slides from the left post to the right (`scaleX` from the left), then the two braces set into their corners (each scales from its own joint). Nothing else moves.

- It runs only on the timber (beams and braces), never on a heading, photo, button, or the logo.
- The first screen's beam is always fully set, so first-screen shots and X cards never catch it mid-motion.
- Don't run it on every sub-block of a long inner page. Run it on the page's main bays, about four per page at most. Every other bay's beam is simply in place. Record where it runs.
- Check the in-between states at 1440 by 900 and 1440 by 1110 (Day 22): a beam partway across from its post, with a brace half set, must read as a frame going up, not a stray slab. A big Marcellus heading sits under its beam; no state of the beam or braces may touch the type.
- CSS only, behind `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. With reduced motion, no support, or forced colors, every beam and brace is in place and still (forced colors draws the frame in system lines and drops the braces, as the concept does).
- Put `animation-timeline` in its own, more specific rule after any shorthand (Lightning CSS folds it otherwise).
- Use `overflow: clip`, never `hidden`, around a `view()` animation.
- No load animation, button lift, smooth scroll, or hover motion beyond color.
- `scripts/check-motion.mjs` proves each beam runs and finishes, each is still under reduced motion, and nothing else on the site animates.

### Fix what the concept round left open

- **Headings, buttons, and labels come only from WMMI's site** (Day 15 lesson). Check every one against `docs/crawl/`. Use their words or a page's own title. List anything you keep without a source in `docs/labels-ok.txt` with a reason. "Post & Beam" and "Through" are concept titles, not headings on their site, so they must not appear as headings.
- **One mission statement.** The site gives three (home, Mission and History, and Board). Don't pick one as "the" mission on the museum's behalf. Quote each only on its own page, and list the conflict.
- **The admission age.** The Admission page (https://wmmi.org/plan-your-visit/) says children 3 and under are free with a paid adult; the Tickets page says under three. Show each page's words on its own page, and list the conflict.
- **Two Executive Directors.** The Team page lists Grant Dewey and Colton Manchester as Executive Director, a December 7, 2026 news link says "Mining museum names new executive director," and Financials names Grant Dewey. Name no staff on the home page. On Team and Financials, show the people as each page lists them (Team in the CMS so staff can fix it), and list the conflict.
- **Donation paths.** Every Donate button goes to the site's own Donate page (`/get-involved/donations.html`), which puts the FareHarbor donation button (https://fareharbor.com/wmmi/items/169719/) first, above the sponsorship and artifact text. Don't link the Bloomerang hosted form (its URL carries an API key; the crawl redacts it). Don't link the FareHarbor storefront as a third path. Record what each path becomes in `HANDOFF.md`.
- **Dated content.** Holiday hours and closures (Nov 25 to Jan 1), Winter STEAM Camp (Dec 28 to 30), Homeschool Days, lectures, Super Saturdays, the pumpkin patch (October), the farm stand, and Western Saloon Night (still advertising "Saturday, August 3rd" 2024) are dated. Put dated rows in the CMS with dates so they hide by date with no rebuild. Show the regular hours ("Monday to Saturday, 9am to 4pm") everywhere hours appear, with any current closure as a dated row beside them. The stamp mill's "opens seasonally" line stays as written.
- **Hours finally on the right page.** The regular hours and the address go on Plan your visit (`/plan-your-visit/`) and its Hours, Tours & Location page, not only on Featured Exhibits.
- **One count per fact.** Numbers go in sentences, never in a stat strip or counter. The old home page's "1970 Open Since" and "27 Acres on Campus" strip goes away; those facts live in the museum's own sentence.
- **No testimonials.** The site has none. Use none.
- **Keep the home page under about 450 visible words** (the concept has about 380; count with `scripts/words.mjs`).

## Read first

1. All of `concepts/opus/`, especially its README. Then `concepts/fable/README.md` ("Type") and `concepts/fable/styles.css` for how it sizes the phrase heads (`calc(var(--W) / 7)`).
2. All of `docs/brief.md`: audiences and top tasks (section 3), facts with sources (4), contacts (5), brand (6), what's broken (7), and the inventory of forms, embeds, and outside links (8).
3. `docs/photos.md`, especially "Left out on purpose." Photos are in `docs/photos/` (46 photos) and `docs/photos/brand/`. Each file's source URL, size, alt, and pages are in `docs/photos/_photos.json`.
4. `docs/url-map.csv`: 79 old paths. Every status is `tbd`.
5. The crawl in `docs/crawl/`: 78 pages as Markdown (`page--<slug>.md`), `full-text/` (the same pages with lightbox and accordion text un-hidden; the history lives there), `_index.json`, `_images.json`, `_links.json`, and `_sitemap.json`. The crawl files repeat the Firespring header and footer. Ignore those.
6. `BUILD_STANDARD.md` and `docs/LESSONS_LEARNED.md` at the repo root, all of both, especially Days 8 and 11 to 22.
7. `docs/science-led-design.md` at the repo root.
8. The Day 22 site, `sites/bikestogether/` (merged to `main` in #75), the most recent finished build.
   - Read its `HANDOFF.md`, `docs/build-task.md`, `docs/design-review.md`, `docs/security-review.md`, and `docs/fix-task.md`, so you start with their fixes already in.
   - Reuse its project skeleton where it fits, but none of its look, words, or component designs:
     - Astro with exact pinned versions, static output on Vercel.
     - Decap CMS vendored under `public/admin/decap/`, with the GitHub OAuth functions switched off on demo hosts.
     - `src/lib/links.ts` and `link-hosts.json`: editor links are checked at build.
     - The build-time checks in `scripts/`: secrets, contrast, uploads, PDFs, guards, vendor, map, CMS config, copy (page text against the crawl), labels, words, paragraphs, legal text, and links.
     - The browser checks: axe, edges, headings, overflow, focus, call, type, overlap, faces, motion, dates, lines, modes, first screen, and redirects.
     - `scripts/finalize-output.mjs` with `routing.json`, `scripts/release.mjs`, `robots.txt.ts`, and the headers and CSP.
     - The owner's `pnpm build` writes the redirect and 410 routes itself, not only the release script (Day 16).
   - Guard tests use made-up addresses on real hosts (Day 21). Do the same.

Use only WMMI's words and facts from these files.

**Two fetch exceptions, and only these:**

- **Images.** Inner pages may need more images than `docs/photos/` holds.
  - You may download image files listed in `docs/crawl/_images.json` or `docs/photos/_photos.json`, from `https://cdn.firespring.com/` or `https://wmmi.org/` image paths only.
  - Make plain GET requests, one at a time, with at least a few seconds between them.
  - Prefer the largest original. Save it under the site's own assets, resized and converted to AVIF or WebP. Never hotlink.
  - Keep each image's alt text when it's a real description. Write a plain description when the alt is empty or a file name.
  - Never fetch the photos.md "Left out on purpose" list: stock and clip art, news outlets' photos, the wedding photos, pictures of text (flyers, worksheets, badges, sponsor logos, gift shop products), or anything from the private volunteer page.
- **Fonts.** Download the Archivo woff2 files (400, 500, 600, latin) from Google Fonts' own CSS and font hosts, and the OFL text for Archivo and Marcellus SC from the `google/fonts` repository on GitHub. Nothing else.

**Documents: link, never re-host.** There are no PDFs to carry over. The gift shop's "View Downloadable PDF" points at a `file:///C:/Users/... (a staff profile folder)` path on a staff computer; don't link it, and list it. Financials says "We make our IRS Form 990 available for review"; keep its words, and link nothing you'd have to host. No tax filings of any kind in the repo or the output (Day 20). `check-pdfs` still runs and passes with no PDFs present.

Don't fetch pages, and don't submit anything. If anything else is missing, say so in `HANDOFF.md` rather than fetching or inventing it.

## What to build

An Astro site in `sites/wmmi/`, next to the existing `docs/`, `concepts/`, `gallery/`, and `usage-concepts.json`, which stay as they are.

- Static output on Vercel, Node 24, and pnpm 10.28.2 (`packageManager`).
- Pin every dependency exactly and commit the lockfile.
- `gallery/` has its own `vercel.json` and `.vercel/` (linked to `elf-wmmi-concepts`). Keep it out of the site's build and output.

### Pages and paths (79 old paths in `docs/url-map.csv`)

Every row ends as `kept`, a `301` to one specific page, or a `410` with a reason. Keep the map and the config in sync. Each redirect is one hop, and nothing redirects to the home page.

Firespring serves these paths with their `.html` names (for example `/plan-your-visit/exhibits.html`) and folder paths with a trailing slash (`/plan-your-visit/`). Each exact old path that is kept must return 200 with no redirect, including the `.html` name. Pick the output format and Vercel settings (`cleanUrls`, `trailingSlash`) that make that true, and prove it in the redirect check.

- **Core pages:** build each at its old path with its own words from the crawl, tightened and arranged, never invented. Start from the concept README's "Inner pages." They are:
  - Home (`/` and `/welcome.html`; pick which is kept and 301 the other, or keep both with one canonical; record it).
  - Plan your visit: `/plan-your-visit/` (hours, address, admission, the special considerations, and Museum Tickets), Hours, Tours & Location, Tickets, Featured Exhibits (`/plan-your-visit/exhibits.html`, with the fluorescent display's own text; it uses em dashes, so quote it exactly and list each kept dash), Outdoor Exhibits & Historic Campus (one bay per machine, nothing left in a lightbox), the Rock N' Gift Shop, and the calendar.
  - Education: the hub, School Trips (the three tour parts as headed text, not numbered circles), In-Reach, Out-Reach and Outreach Kits (keep each page's own naming; list the "Out-Reach," "Outreach," and "Outreaches" spread), STEAM Camps, Homeschool Days, Pumpkin Patch field trips, and each inquiry form page as a page that links out to the museum's live form.
  - News & events: the hub, Monthly Lecture, Rental Facilities (library, theater, machinery hall, Hay Barn, and campus), Weddings at the Reynolds Ranch Complex, Birthday Parties, the Miners Pumpkin Patch, and the Farm Stand at WMMI (`/news-events/farmers-market-at-wmmi.html`).
  - Research: the hub, the library (the over 8,000 publications and the catalogue link), PPLD Regional History & Genealogy, Archives, Guides, Collections & Listings, Notes for Researchers, Resources (fix the doubled `http://https//` links to the real address and list each), and Machine Videos (each video as a link out to YouTube, never an embed).
  - Get involved: the hub, Donate, Membership (the four 2026 levels as a plain list and the FareHarbor join link), Volunteer (the six areas as headed blocks and the interest form link), Legacy Gifts (the bequest language as copyable text), and the Mailing List (a link out to Emma).
  - Who we are: the hub, Mission & History (the Farrar history out of its lightboxes), Board Members (the board as listed, and the application as a link out), Team, Financials, Sponsors, and News & Notes (link out to each outlet's story; don't host their photos).
  - The Reynolds House: tour text and its FareHarbor booking link, on the page where the site has it (or a page of its own if the crawl gives it one; record the choice).
  - Contact (`/contact.html`): the address, phone, the department emails from brief section 5, and a link out to the museum's live contact form.
- **The private volunteer page** (`/education/education-volunteer.html`) is `410` with the reason "private page, not rebuilt." Never show, quote, or rebuild any of its contents, and keep it out of the sitemap.
- **Calendar event URLs** (`/plan-your-visit/calendar-of-events.html/event/...`) are dated. Past ones are `410` with a reason. Each upcoming one may stay as a CMS event with a date, at its own path, or 301 to the calendar page; pick one rule and record it.
- **The sponsors "article" URLs** (`/who-we-are/wmmisponsors.html/article/...`) are generic holiday and wellness posts the platform publishes, not WMMI's own writing, and some already 404. Make them `410` with that reason, unless the crawl shows WMMI wrote one.
- **The `/title/...` sub-paths** under Weddings and Resources 301 to their parent page's section (one hop; anchors are fine).
- **The pumpkin patch survey** (`/pumpkin-patch-survey/`) is a form: a page that links out to the museum's live survey, or `410` out of season; record the choice.
- **Western Saloon Night** still advertises 2024. Keep its path with the event shown as past (in the CMS, hidden by date), or `410`; record the choice.
- **Pop-ups:** none of any kind.

**Phones:** Museum Tickets and Donate stay in the header at every scroll position on every page, and the phone number and Plan your visit (hours and address) are one tap away from the menu. `scripts/check-call.mjs` scrolls every page at 390 by 844 and proves it.

### Planning a visit comes first

Most people coming to the site are planning a visit (brief section 3).

- In five seconds they must see what the museum is (working machinery, a mine drift, gold panning, the campus), when it's open, where it is, and how to buy tickets, and a December donor must see how to give.
- The hours line sits right under the header on every page.
- The phone (719) 488-0880 is a `tel:` link with tabular numerals wherever it appears.
- Admission is a plain table of the museum's prices, with "booking fees are included in the final price."

### Forms and outside services (brief section 8)

On the demo hosts, nothing posts anywhere and nothing embeds a live third-party form, booking widget, map, video, or feed. Link out instead, and record in `HANDOFF.md` what each one becomes on their own domain. Demo forms must never reach real lists (Day 11).

- **Tickets, membership, the Reynolds House tour, Homeschool Days, STEAM Camp, and lectures** link out to their FareHarbor items. No FareHarbor embed script or lightbox. Pin `fareharbor.com` in `link-hosts.json`.
- **Donate:** above.
- **Newsletter:** the Emma footer form becomes a link to https://signup.e2ma.net/signup/1986604/1923180. Never post to a list.
- **Contact, volunteer interest, the tour, Out-Reach, Outreach Kit, and Pumpkin Patch field trip inquiries, the board application, and the pumpkin patch survey:** links out to the museum's live pages.
- **Other links out:** the library catalogue, the eMembership apps, the map link the site uses, Facebook, Instagram, X, and LinkedIn.
- **No pop-ups, analytics, chat, or trackers of any kind.** Nothing from Firespring's own scripts is carried over.

### Legal text (word for word)

- The museum's name, address, and phone exactly as the footer gives them.
- The Legacy Gifts bequest language exactly as that page gives it.

The copy check covers these. Fail the build if any word changes.

### Facts that conflict or date

Don't pick a side on WMMI's behalf. List each in `HANDOFF.md` under "Suggested edits," quoting each as written:

- the three mission statements
- the admission age (Admission against Tickets)
- the two Executive Directors (Team, the news link, Financials)
- the three donation paths
- "Out-Reach," "Outreach," and "Outreaches"
- the hours shown only on Featured Exhibits, and the Hours, Tours & Location page without hours
- Western Saloon Night's 2024 date, and the 404ing sitemap URLs
- the gift shop's `file:///` PDF link and the doubled `http://https//` resource links
- the typos in brief section 7 ("WWMI," "it's large red flywheel," "se have a large selection," "Smithsonian Institute," "Why Must We Mine??") and both concept READMEs' lists (serial commas, "guided-tours," "Keep what you Find," the hyphenless "12,200 square foot" and "27 acre")
- anything else you find

### CMS (Decap, git-based)

Put in the CMS what staff change during the year:

- the home page's copy and the hours line, with dated closure rows that hide after their date
- hours, admission prices, and the special considerations
- exhibits and campus machines (name, photo, text)
- education programs, prices, and inquiry links
- events: lectures, Homeschool Days, STEAM Camp, Super Saturdays, the pumpkin patch, the farm stand, and rentals news, each with a date so they hide by date with no rebuild
- membership levels and prices
- volunteer areas and text
- the board, the team (name, role, photo, and email as the Team page gives them), and sponsors
- news and notes (outlet, headline, date, link)
- contacts and the footer

Sign-in stays off on the demo hosts.

### Design rules that are easy to miss

**Grid and contrast**
- Every section on every page uses one frame and the concept's twelve-column grid. Check edges at 1440, 1280, 1024, 768, and 390.
- Role tokens get one job per color in each bay. `scripts/contrast.mjs` declares every text and UI pair and fails the build below 4.5:1 for text or 3:1 for UI. Check every pair the big Marcellus heads sit on.
- Check simulated color vision, forced colors, and `prefers-contrast`.

**Readers**
- Readers are: families, visitors, and tourists (the biggest group, many on phones); December donors; members; volunteers and docents; teachers booking field trips; families looking for camps and Homeschool Days; adults coming for lectures, the Reynolds House, or research; planners renting a space.
- Body type is at least 18 px on phones, with nothing under 17 px. Tap targets are at least 48 px. Phone numbers use tabular numerals and `tel:` links. No thin gray text.

**Inner pages**
- Inner pages hold the home page's type scale, grid, palette, frame, and spacing (Day 13). The big Marcellus heads run on inner pages too; they're the site's voice, not a home page trick.
- Body text keeps one measure, about 60 to 75 characters. No heading sits alone in a narrow column over empty space (Day 14). A full-width Marcellus head followed by text on the measure is the default.
- Give the admission table, the exhibits and campus pages, the education programs, the membership levels, the team and board, and the rentals page layouts of their own, drawn from the concept's bays and grid, not rows of equal cards.

**Faces and photos**
- Faces stay clear of text, the big headings, and the timber at every width. Keep a committed map of face boxes and a browser check, as Days 12, 21, and 22 did.
- On phones, the photo comes first and the copy follows on a solid ground.
- Add a check that no overlay or drawing covers content, on the 404 page too (Day 15).
- No bright full-bleed photo band right under the dark first screen (Day 17). Opus's photos sit inside solid bays; keep them there.
- The in-reach photo of a girl with minerals has a handwritten first-name tag. Fable blurred the tag on its copy. If you use that photo, blur the tag the same way and say so in `HANDOFF.md`.

**Content and dignity**
- Follow `docs/photos.md`. The site names none of the people in its photos; name no one in alt text. Call the person in the flat cap in the lead photo "a guide," as Opus did. Never label anyone's age, gender, or role in alt text beyond what the site says. Never set a quote beside a photo of someone who didn't say it.
- The banned-pattern list in `BUILD_STANDARD.md` applies to every page. Lead with people.

**Writing**
- Use Oxford commas, and no em dashes or spaced en dashes, including in alt text, meta, and data files. Fail the build on any em dash or spaced en dash in the output.
  - The exception is the museum's own verbatim text that contains one (the fluorescent display text on Featured Exhibits, for example). List each kept dash in `docs/copy-check-ok.txt`, and keep the build check exact about them.
- The museum's own words stay as they wrote them. `copy-check` compares page text against the crawl from the start (Day 16). Builders "fix" typos even when told not to; don't.
- Where their text uses " – " or " - " as a range (hours, "Child 4 - 12"), set it as "to" or an unspaced en dash, and list the change in `docs/copy-changes.md`.

### Demo requirements

- **Noindex everywhere:** the robots meta tag on every page, and `X-Robots-Tag: noindex, nofollow` on every route and host, including redirects, 410s, and the 404.
- **"About this preview" on every page:**
  - It says this is a volunteer-built concept, not the Western Museum of Mining & Industry's official site.
  - It links the repo, `https://github.com/rolln-ai/elf/tree/t3/day-23-wmmi/sites/wmmi`, until the site merges to main.
  - It makes the first-person offer to help, with haydn@rolln.ai.
  - It links the series, https://elf.rolln.ai/ ("See the other Colorado nonprofit sites in this series.").
- **SEO and sharing:**
  - Unique titles and descriptions, canonical URLs, a sitemap, and `robots.txt`.
  - Museum structured data (or NGO) that matches the visible content, with the address, phone, and regular hours.
  - Custom Open Graph images (1200x630) from the museum's own photos, with no text over faces.
  - Favicons from the cog badge.
- **Speed:** responsive images (AVIF or WebP), self-hosted fonts, and no blocking scripts. Aim for mobile Lighthouse 90+.
- **Safety:** fail the build on auto-login, session-token, or API-key URLs (Day 14). The Bloomerang hosted-form URL is one.

## Deploy

The Vercel project is `elf-wmmi` (team rolln, Git-disconnected). It's attached to `https://wmmi.elf.rolln.ai/`, with DNS and a certificate in place.

- It serves the concept gallery until your first deploy. The gallery has moved to its own project, `elf-wmmi-concepts` (https://elf-wmmi-concepts.vercel.app/), so your site replaces it on `elf-wmmi`. `sites/wmmi/gallery/.vercel/` points at `elf-wmmi-concepts`. Don't deploy from `gallery/`.
- In `sites/wmmi/`, run `vercel link --yes --project elf-wmmi --scope rolln` **before** any `vercel pull`. Then run `vercel pull --yes --environment production --scope rolln`.
- Set the project's Node version to 24.x in its settings if it isn't already.
- After linking, delete any pulled `.env.local` and undo any `.gitignore` change the CLI wrote. Keep `.vercel/` and `.env*` files out of git.
- Deploy from a clean, pushed tree with the release-script pattern: `vercel build --prod`, then `vercel deploy --prebuilt --prod --scope rolln`. Run `vercel deploy` once and wait; its output can end in a JSON "next steps" block even when it worked.
- After each deploy:
  - Check that `https://wmmi.elf.rolln.ai/` and `https://elf-wmmi.vercel.app/` return 200 with the `X-Robots-Tag` header.
  - Run the redirect check over every map row against the live host, and commit its result as `docs/redirect-check.md`.

## Deliverables

- The site, building cleanly with every check passing (`pnpm build`), and deployed to `elf-wmmi`.
- `HANDOFF.md`, covering:
  - how to run, edit, deploy, and maintain the site;
  - how to own the CMS and auth, and how to remove noindex at cutover;
  - the forms, embeds, outside links, and booking items, and what each became;
  - the suggested edits;
  - the brand rationale (type, color, layout, and motion, tied to WMMI), crediting Opus's concept for the frame and Fable's for the Marcellus SC type, and naming any style-board idea it borrows.
- `README.md`, `docs/redirect-check.md`, `docs/copy-changes.md`, `docs/labels-ok.txt`, `docs/copy-check-ok.txt`, and the final `docs/url-map.csv`.
- Don't write `docs/design-review.md` or `docs/security-review.md`. Separate review threads write those.
- Screenshots for your own checking go in a scratch folder, not the repo.

## House rules

- No outreach of any kind: no email, no posts, and no form submissions to the live site.
- No merging, no PRs, and no hub changes: nothing under `src/` at the repo root, and no day file.
- Don't touch wmmi.org's domain or DNS.
- Never read, print, or pass on any token or credential.
- Run screenshots and browser checks in the foreground with a timeout, never as a background job you wait on.
- Use your own unusual port for any local server, and stop only the server you started.
- Work on a branch `t3/day-23-wmmi-build`, started from `t3/day-23-wmmi`. Commit as you go, and push.
- Deploy a first preview as soon as the home page and header are solid, so Haydn can look early at the blend. Then keep deploying as the inner pages land.

## Finish

End your final message with:

- the branch and the last commit SHA
- the live URLs
- the page count, and the count of each status in the URL map
- the `pnpm build` result and the redirect check result
- the first-screen numbers at 1440 by 900 and 1440 by 1110 (headline size and how much of the lead photo shows)
- where each beam motion runs
- what's in the CMS
- the forms and embeds, and what each became
- anything you couldn't finish
- the judgment calls you made
