# Day 18 build task: Mt. Carmel Wellness & Community Center, full site

This is the brief for the build thread (`Elf Day: mtcarmel build`). It's self-contained. Work alone, with no subagents and no questions. Make sensible calls and record them in `HANDOFF.md`.

## The decision

On Dec 18, 2026, Haydn saw the concept round and asked for one page that takes the best of all five. After three passes he said "Lets go back to using the gpt one as the base." The result is `concepts/blend/`, "The Ribbon Hem, completed." It is GPT's concept, unchanged, with the content the other four concepts covered added in GPT's own styles. Then he asked: "build the full site from this one."

Build that concept as the full site. Port it, and don't redesign it. Haydn turned down two other directions on the way here, and both failures are worth knowing (the memory and `concepts/blend/README.md` record them):

- **Layering motifs from several concepts read as "messy and ai sloppy."** Add no motif, ornament, or label the blend doesn't already have.
- **Stripping the page to plain editorial read as "plain and boring."** Keep the dancers, the striped hem, the navy calendar with gold dates, and the gold gift section at full strength on every page that uses them.

### What to keep from `concepts/blend/`

The source is `index.html`, `style.css`, `home.js`, `README.md`, `assets/`, `tools/check.mjs`, and `screens/`. GPT's original is in `concepts/gpt/`, and its README has the palette table, grid, motion notes, and an inner-page plan ("Extending the idea"). Keep:

- **The idea:** the striped hems of Mt. Carmel's folklórico dancers sweep into the class calendar and come back as a gift ribbon around the Legacy Bricks in Emily's Garden.
- **The first screen:**
  - the cut-out dancers and ribbon loops around the headline on wide screens
  - the dancers above the headline on phones
  - the headline from the home page's own words
  - the gold phone link as the one button under the headline
- **The header:** the logo, Classes and events as the solid button, and Donate beside it at every width, plus the menu.
- **The classes section:**
  - the navy field with gold dates
  - the weekly strip (Zumba, Qi Gong, Yoga)
  - the dated rows that open for details and hide after their end time
- **The directory:** Visit, Gardens and venues, and Health services, each with its own address and phone link, under the campus aerial.
- **The history:** 1907, 2006, and 2007 on ruled rows with the roof photo.
- **The gift section:**
  - "Your contribution will be put to good use right here at home." with Donate
  - Legacy Bricks at $150 and $175
  - the garden and brick photos wrapped in the ribbon
  - the Enterprise Zone line
- **The footer:** the Classes, Giving, and Venues numbers beside the logo.
- **The system:**
  - Jost (self-hosted, with its license) as the stand-in for Futura PT.
  - The palette tokens and contrast table in `concepts/gpt/README.md`: paper, ink, navy, white, leaf, gold, mint, grass, and poppy, one job each.
  - The twelve-column grid capped at 81rem.
  - Body copy at 18 to 20 px.

### Motion for the whole site

Haydn's standing preference is one meaningful scroll-tied motion per idea, cleaned up, and never everywhere. The site has exactly two, both GPT's:

1. **The hem sweep:** the striped hem bends as the calendar enters view.
2. **The ribbon wrap:** the ribbon curls around the garden and brick photos.

Rules for both:

- Each motion is CSS only, behind `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`.
- Put `animation-timeline` in its own, more specific rule after any shorthand, because Lightning CSS folds it otherwise.
- Use `overflow: clip`, never `hidden`, around a `view()` animation.
- No load animation, no button lift, no smooth scroll, and no hover motion beyond color.
- Use the hem on the home page, the Event Calendar, and Wellness Programs. Use the ribbon on the home page, Ways to Support, and Emily's Garden. Nowhere else, so it stays rare.
- `scripts/check-motion.mjs` must prove three things:
  - both motions reach their finished curve
  - both show finished under reduced motion
  - nothing else on the site animates

### Fix what the concept round left open

- **Headings and labels come only from Mt. Carmel's site** (Day 15 lesson). Check every heading, button, and label in the blend against the crawl:
  - "Classes and events" and "Gardens and venues" are the concept's own words.
  - The weekly strip's aria-label "Every week" is the concept's own words too.
  - Use Mt. Carmel's words or a page's own title wherever the crawl has one.
  - List anything you keep without a source in `docs/labels-ok.txt`, with a reason.
- **The dancer cut-outs.** The opening scene clips one photo, `folklorico-dancers.jpg`, into two traced shapes.
  - Haydn hasn't approved changing who is in a photo (Day 17). Check that no clip cuts a person out or cuts through a child's face.
  - If one does, widen the clip so each person is whole, and record the check in `HANDOFF.md`.
  - No child is ever named.
- **The phone numbers conflict, so store the number with each event.**
  - Contact and the event pages say to register at (719) 845-4838.
  - The Zumba and Qi Gong event pages name Sam McDonald at (719) 845-4873.
  - Each event in the CMS carries its own registration phone, taken from its own page, with 845-4838 as the default.
  - The footer's (719) 845-4877 is Ashley DiPaola's line (giving, sponsorship, and catering). Label it that way. Don't make it the main number.
  - List the conflict under "Suggested edits."
- **Keep the home page under about 450 visible words.** The blend is about 390.

## Read first

1. All of `concepts/blend/` and `concepts/gpt/README.md`. Read the other four concepts' READMEs only when you need the source of something the blend took from them (the blend's README names each one).
2. `docs/brief.md`, all of it:
   - facts with sources, contacts, and brand
   - what's broken (section 7)
   - the forms, embeds, and outside links inventory (section 8)
3. `docs/photos.md`, especially "Read this first" and "Names and dignity."
4. The photos in `docs/photos/` and the logos in `docs/photos/brand/`.
5. `docs/url-map.csv`: 4,119 old paths, each with a proposed status.
6. The crawl in `docs/crawl/`:
   - 157 pages as Markdown: the home page, 36 non-event pages, and the 120 most recently changed events
   - `_index.json`, `_images.json`, `_links.json`, and `_sitemap.json`
   - The page footer isn't in the Markdown. Brief sections 1 and 5 quote it.
7. `BUILD_STANDARD.md` and `docs/LESSONS_LEARNED.md` at the repo root, all of both, especially Days 8 and 11 to 17.
8. `docs/science-led-design.md` at the repo root.
9. The Day 17 site, `sites/elsistema/`, the most recent finished build (merged to `main` in #63). Read its `HANDOFF.md`, `docs/build-task.md`, `docs/design-review.md`, `docs/security-review.md`, and `docs/fix-task.md`, so you start with their fixes already in. Reuse its project skeleton where it fits, but none of its look, words, or component designs:
   - Astro with exact pinned versions.
   - Decap CMS vendored under `public/admin/decap/`, with the GitHub OAuth functions switched off on demo hosts.
   - `src/lib/links.ts` and `link-hosts.json`: editor links are checked at build, and Donate is pinned.
   - The build-time checks in `scripts/`:
     - secrets, contrast, uploads, guards, and vendor
     - map, CMS config, and copy (page text against the crawl)
     - labels, words, and links
   - The browser checks:
     - axe, edges, headings, overflow, and focus
     - call (here, Donate and the registration phone in reach)
     - right, type, overlap, motion, dates, and redirects
   - `scripts/finalize-output.mjs` with `routing.json`, `scripts/release.mjs`, `robots.txt.ts`, and the headers and CSP.
   - The owner's `pnpm build` writes the redirect and 410 routes itself, not only the release script (Day 16 lesson).

Use only Mt. Carmel's words and facts from these files.

**Images are one exception to "don't fetch."** Team, venue, garden, history, and catering pages may need more photos than the 65 in `docs/photos/`. You may download image files that `docs/crawl/_images.json` lists, from `https://images.squarespace-cdn.com/` only.
- Use plain GET requests, a few at a time. Add `?format=1500w` or `?format=2500w` for a usable size.
- Save them under the site's own assets, resized and converted to AVIF or WebP. Never hotlink.
- Keep each image's alt text from `_images.json`, or write a plain description when Mt. Carmel has none.
- Never fetch anything on the photos.md "Left out on purpose" list: flyers, stock, the campaign placeholder photos, the Unsplash flowers, the stock wedding couple, sponsor logos, QR codes, and board headshots.

**Documents are the other exception.** The 21 PDFs under `/s/` in the map are Mt. Carmel's own documents:
- the Beacon newsletters
- the Sister Blandina brochure and support levels
- the EPA and Holy Trinity grant files
Serve each at its same path. Fetch each once with a plain GET from `https://www.mtcarmelcenter.org/s/<name>.pdf`, and record that in `HANDOFF.md`. If one is over 25 MB, link it out instead and say why.

Don't fetch pages, and don't submit anything. If anything else is missing, say so in `HANDOFF.md` rather than fetching or inventing it.

## What to build

An Astro site in `sites/mtcarmel/`, next to the existing `docs/`, `concepts/`, `gallery/`, `scripts/`, and `usage-concepts.json`, which stay as they are. Use static output on Vercel, Node 24, and pnpm 10.28.2 (`packageManager`). Pin every dependency exactly and commit the lockfile. The existing `sites/mtcarmel/scripts/` holds the crawl and photo scripts; keep them, and put the new checks beside them.

### Pages and paths (4,119 old paths in `docs/url-map.csv`)

The map's statuses are proposals from the crawl: 155 `kept`, 3,963 `410`, and 1 `301`. Confirm or change each one. Every row ends as `kept`, a `301` to one specific page, or a `410` with a reason. Keep the map and the config in sync. Each redirect is one hop with no chains, and nothing redirects to the home page except `/home`, which is a duplicate of it.

Squarespace serves these paths with no trailing slash, for example `/about-us`. Each exact old path must return 200 with no redirect. Pick the Astro and Vercel output settings that do that, as Day 17 did. The slashed form takes one hop at most.

- **The home page and every real page:** build each one at its old path with its own words from the crawl, tightened and arranged, never invented. Start from GPT's "Extending the idea" table in `concepts/gpt/README.md`. The pages are:
  - Wellness Programs and the Event Calendar
  - About Us, Our Team, Contact, and Newsletter
  - Physical Health and Dental Health
  - Event Spaces and its venues: the Chapel, Ziccardi Hall, Legacy Hall, the Garden Room (`/garden-hall`), the Mezzanine, the Dining Room, the Outdoor Stage, and Emily's Garden
  - Weddings, Memorial Services, and Catering
  - Sister Blandina Gardens and Sister Blandina Wellness Gardens
  - Ways to Support and Sponsorship Opportunities
  - Food Boxes, Photo Album, the two grant pages, and Thank You
- **Wellness Programs is broken today:** it's 18 flyers with the text baked in. Rebuild it as real text from the event pages in the crawl, one entry per program, with its days, times, room, instructor, cost, and registration phone. Use no flyer images.
- **The two Sister Blandina pages** overlap. `/sister-blandina-gardens` is the visit page (address, season, hours, walks). `/sister-blandina-wellness-gardens` is the story and the need. Keep both at their paths, and link each to the other. Merge them only if one has nothing of its own, and write the call down.
- **Food Boxes** last changed in 2021, and the brief says it may be stale. Keep the page at its path with its own words, leave it out of the main menu, and list it under "Suggested edits" so Mt. Carmel can confirm or retire it.
- **Thank You** is a form landing page. Keep it at its path with its words, out of the menu and the sitemap.
- **Leftovers:**
  - `/campaign-1` to `/campaign-4` (Latin placeholder and stock photos) are 410, each with its reason.
  - `/raffle` (empty, 2021) is 410.
  - `/sister-blandina-grand-opening-event` (July 2021) is 410, or a 301 to `/sister-blandina-gardens` if its photos land there.
- **The 4,061 `/event-calendar/...` pages** are a Squarespace events collection.
  - Events still to come go in the CMS. They show on the Event Calendar, on Wellness Programs where they're a weekly class, and on the home page.
  - Each upcoming event the crawl holds keeps its exact old path as its own page, even the random-slug ones. Many are repeats of one weekly class, so give them one shared layout fed by the CMS.
  - Each event page hides or marks itself ended after its date, with no rebuild, as Days 14 to 17 do. Test with the browser clock moved forward.
  - Past events are 410 ("event ended; no archive"), as Day 16 did.
  - Never send them all to the calendar or the home page.
  - The collection index, `/event-calendar`, stays the Calendar at its old path.
- **PDFs** under `/s/` stay at their paths (see "Documents" above). The Newsletter page lists the Beacon issues by date, newest first, managed in the CMS.

**Phones:** Donate and the registration phone (719) 845-4838 stay in reach at every scroll position. The calendar is never more than one tap from the home page.

### Forms and outside services (brief section 8)

On the demo hosts, nothing posts anywhere and nothing embeds a live third-party form. Link out to Mt. Carmel's own page or form instead, and record in `HANDOFF.md` what each one becomes on their own domain. Demo forms must never reach real lists (Day 11).

- **Donate:** one destination for every Donate button, the DonorSnap form, pinned in `link-hosts.json`. The live site hides it (brief section 7); list that change.
- **Legacy Bricks** link out to thatsmybrick.com.
- **The Squarespace contact forms** ("Have a Question?", "Ask us.") become `tel:` and `mailto:` links to the right person, plus a link to Mt. Carmel's live Contact page.
- **The newsletter signup** becomes a link to Mt. Carmel's live Newsletter page.
- **The sponsorship "Ready to give?" form** becomes a link to the live page and to Ashley DiPaola's line and email.
- **Google Map embeds** become plain address links to Google Maps.
- **Salud** links out to saludclinic.org/trinidad. Keep its numbers apart from Mt. Carmel's own, as the blend does, so nobody calls the clinic to register for Zumba.
- **The WeddingRule badge** is dropped. The Google Form RSVP for the 2021 grand opening is gone.
- **Facebook** is a footer link.
- **No pop-ups, analytics, or trackers** of any kind.

### Facts that conflict or date

Don't pick a side on Mt. Carmel's behalf. List each in `HANDOFF.md` under "Suggested edits," quoting each as written where the text is verbatim:

- the main phone, (719) 845-4838 on Contact against (719) 845-4877 in the footer
- the class registration number, 845-4838 against Sam McDonald's 845-4873 on Zumba and Qi Gong
- the broken phone link `tel:+171984548755`
- the Salud partnership year: 2017 on About, 2018 on two other pages
- the garden's hours, which differ between the home page and the Gardens page
- "CLOSED November - April" and the home page's stale "As of July 2024 ... will be open" and "Noraml Hours"
- the bell tower notice ("now underway," with no year)
- the Food Boxes page (2021)
- "Veteran's Paint & Social"
- the serial comma missing after "youth" in the headline line, which the blend's README already flags
- the typos the blend and GPT READMEs noted

Leave out the "Edmund Burke" quote and the Latin placeholder copy entirely (brief section 4, "Don't use").

### CMS (Decap, git-based)

Put in the CMS what staff change during the year:

- events, with each one's dates, end time, room, cost, instructor, and registration phone; they hide by date automatically with no rebuild
- the weekly classes and their notes, such as "Starts again January 4," which hide after their date
- the home page's copy
- program pages
- venues, with capacity and booking contact
- the gardens' season, hours, and closure notice
- staff, with photos, titles, phones, and emails
- giving: brick prices, sponsorship levels and benefits, and the tax-credit lines
- the Beacon newsletter issues
- contacts and office hours

Sign-in stays off on the demo hosts.

### Design rules that are easy to miss

**Grid and contrast**
- Use one container and one twelve-column grid for every section on every page: the blend's. Check edges at 1440, 1280, 1024, 768, and 390.
- Use role tokens with one job per color. `scripts/contrast.mjs` declares every text and UI pair and fails the build below 4.5:1 for text or 3:1 for UI.
- Gold and mint never carry white text. Grass and poppy are decorative only, as GPT's table says.
- Check simulated color vision, forced colors, and `prefers-contrast`.

**Readers**
- Many readers are older Trinidad and Las Animas County residents on phones. Others are caregivers, veterans, families with young kids, donors, and couples planning an event.
- Body type is at least 18 px on phones, and no text is under 17 px anywhere. Tap targets are at least 48 px.
- Phone numbers use tabular numerals and `tel:` links.
- No thin gray text.

**Inner pages**
- Inner pages hold the home page's type scale, grid, palette, and spacing (Day 13).
- Body text has one measure of about 60 to 75 characters. No heading sits alone in a narrow column over empty space (Day 14).
- Staff entries are open on the page, not behind accordions.
- Give Our Team, Event Spaces, and Sponsorship Opportunities a layout of their own, drawn from the calendar and the hem, not rows of equal cards.
- Sponsorship levels go in a real table with a stacked view on phones, as GPT's plan says.

**Faces and art**
- Faces stay clear of text, the hem, and the ribbon at every width.
- On phones, the photo comes first and the copy follows on a solid ground.
- Add a check that no drawing (the hem, the ribbon, or the dancer trim) covers content, on the 404 page too (Day 15).

**Content and dignity**
- Follow `docs/photos.md`, "Names and dignity":
  - No child is ever named.
  - Don't name the woman in the red dress.
  - Staff are named only with their own headshots and titles.
  - Jay Cimino's memorial stays separate from the staff list.
- Never set a quote beside a photo of someone else. The catering testimonials stay on Catering, with no photo beside them.
- The banned-pattern list in `BUILD_STANDARD.md` applies to every page.
- Lead with people where the archive allows, and say in `HANDOFF.md` where it can't, as `docs/photos.md` explains.

**Writing**
- Use Oxford commas, and no em dashes or spaced en dashes, including in alt text, meta, and data files.
- Fail the build on any em dash or spaced en dash in the output (the copy check).
- Mt. Carmel's own words stay as they wrote them. `copy-check` compares page text against the crawl from the start (Day 16).
- Where Mt. Carmel's text uses " - " or " – " as a dash (for example "CLOSED November - April"), set it as "to," a colon, or two lines, and list the change.
- Squarespace headings in all caps ("FINALLY, A PLACE FOR MIND, BODY AND SPIRIT.") may be set in sentence case without changing a word, as Day 14 did. List them in `docs/copy-changes.md`.

### Demo requirements

- **Noindex everywhere:** the robots meta tag on every page, and `X-Robots-Tag: noindex, nofollow` on every route and host.
- **"About this preview" on every page:**
  - It says this is a volunteer-built concept, not Mt. Carmel Wellness & Community Center's official site.
  - The repo link, `https://github.com/rolln-ai/elf/tree/t3/day-18-mtcarmel/sites/mtcarmel`, until the site merges to main.
  - The first-person offer to help, with haydn@rolln.ai.
  - The series link to https://elf.rolln.ai/ ("See the other Colorado nonprofit sites in this series.").
- **SEO and sharing:**
  - Unique titles and descriptions, canonical URLs, a sitemap, and `robots.txt`.
  - NGO structured data that matches the visible content.
  - Custom Open Graph images (1200x630) from Mt. Carmel's own photos, with no text over faces.
  - Favicons from the logo's star.
- **Speed:** responsive images (AVIF/WebP), self-hosted fonts, and no blocking scripts. Aim for mobile Lighthouse 90+.
- **Safety:** fail the build on auto-login or session-token URLs (Day 14).

## Deploy

The Vercel project is `elf-mtcarmel` (team rolln, Git-disconnected, Node 26.x in settings). It's already attached to `https://mtcarmel.elf.rolln.ai/`, with DNS and a certificate in place.

- It still serves the concept gallery. The gallery has moved to its own project, `elf-mtcarmel-concepts` (https://elf-mtcarmel-concepts.vercel.app/), so your site replaces it on `elf-mtcarmel`.
- `sites/mtcarmel/gallery/.vercel/` points at `elf-mtcarmel-concepts`. Don't deploy from `gallery/`.
- In `sites/mtcarmel/`, run `vercel link --yes --project elf-mtcarmel --scope rolln` **before** any `vercel pull`. Then run `vercel pull --yes --environment production --scope rolln` (Days 12 and 15). Set the project's Node version to match `engines` if the build asks for it.
- Delete any pulled `.env.local` after the build. Keep `.vercel/` and any `.env` files gitignored, never committed.
- Deploy with the release-script pattern from a clean, pushed tree: `vercel build --prod`, then `vercel deploy --prebuilt --prod --scope rolln`.
- After each deploy:
  - Check that both `https://mtcarmel.elf.rolln.ai/` and `https://elf-mtcarmel.vercel.app/` return 200 with the `X-Robots-Tag` header.
  - Run the redirect check over every row against the live host, and commit its result as `docs/redirect-check.md`. With 4,119 rows, keep the requests gentle (a few at a time).

## Deliverables

- The site, building cleanly with every check passing (`pnpm build`), and deployed to `elf-mtcarmel`.
- `HANDOFF.md`, covering:
  - how to run, edit, deploy, and maintain the site
  - how to own the CMS and auth
  - how to remove noindex at cutover
  - the forms, embeds, and outside links, and what each became
  - the suggested edits
  - the brand rationale: type, color, layout, and motion, tied to Mt. Carmel, crediting GPT's concept and the blend's additions, and the style-board idea it borrows, if any
- `README.md`, `docs/redirect-check.md`, `docs/copy-changes.md`, and the final `docs/url-map.csv`.
- Don't write `docs/design-review.md` or `docs/security-review.md`. Separate review threads write those later.
- Put screenshots for your own checking in a scratch folder, not the repo.

## House rules

- No outreach of any kind: no email, no posts, and no form submissions to the live site.
- No merging, no PRs, and no hub changes: nothing under `src/` at the repo root, and no day file.
- Don't touch mtcarmelcenter.org's domain or DNS.
- Run screenshots and browser checks in the foreground with a timeout, never as a background job you wait on.
- Use your own unusual port for any local server, and stop only the server you started.
- Work on a branch `t3/day-18-mtcarmel-build`, started from `t3/day-18-mtcarmel`. Commit as you go, and push.
- Deploy a first preview as soon as the home page and header are solid, so Haydn can look early. Then keep deploying as the inner pages land.

## Finish

End your final message with:

- the branch and last commit SHA
- the live URLs
- the page count, with the count of each status in the URL map
- the `pnpm build` result and the redirect check result
- what's in the CMS
- the forms and embeds, and what each became
- anything you couldn't finish
- the judgment calls you made
