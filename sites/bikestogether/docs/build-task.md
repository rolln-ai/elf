# Day 22 build task: Bikes Together, full site

This is the brief for the build thread (`Elf Day 22: bikestogether build`). It's self-contained. Work alone, with no subagents and no questions. Make sensible calls and record them in `HANDOFF.md`.

## The decision

On Dec 22, 2026, Haydn looked at the five concepts (https://elf-bikestogether-concepts.vercel.app/). He chose Opus's concept, "Plus" (`concepts/opus/`), and said: "Build out the opus one."

Build that concept as the full site. Port it; don't redesign it. Haydn's standing feedback (Days 11 to 21, in `docs/LESSONS_LEARNED.md`) names two failure modes:

- **Layering extra motifs reads as "messy and ai sloppy."** Add no motif, ornament, eyebrow label, icon, or color band the concept doesn't already have. Nothing comes in from the other four concepts:
  - no question marks or exclamation marks as graphics (Fable);
  - no drawn hub, wheel, or exploded-parts illustration (GPT);
  - no screenprint offset or misregistered ink layers (Gemini);
  - no rounded photo frames or a sky-blue poster first screen (Muse).
  Don't add the brand's wavy lines, triangles, confetti, starbursts, or halftone plus-dot pattern either. The concept left them out on purpose: one plus, at scale, not a texture.
- **Stripping a page to plain editorial reads as "plain and boring."** Keep the concept's character at full strength:
  - the black first screen with the huge white Barlow Condensed Black Italic headline and its hot-pink pluses;
  - the one big slanted hot-pink plus at each place two bands meet, drawing itself on scroll;
  - the solid brand-color bands (black, paper, sky, sun);
  - the sun-yellow move line.

### The concept's two known weaknesses (fix these, inside its own language)

The morning report flagged them:

1. **Below the first screen it falls into a routine photo-left, text-right alternation.** Day 13's lesson: a strong first screen doesn't carry the page. Fix it with the concept's own tools, not new motifs:
   - vary scale and placement on the twelve-column grid (a full-bleed photo band, a photo that runs to the window edge from a column line, a block that is all type);
   - let the plus joints and the band colors set the rhythm;
   - use a bigger type scale for section heads and generous spacing (Day 13: body 19 to 22 px, section heads up to about 7.5rem, section padding up to 10rem).
   No two consecutive blocks on any page should share the same composition.
2. **Phones and tablets have no menu.** The concept's README says "A real build would add a menu button." Add one: a compact menu with Escape and focus return that works without JavaScript (a `<details>` disclosure or similar). The header on phones keeps the logo, Get or fix a bike, and Donate.

### What to keep from `concepts/opus/`

The source is `index.html`, `styles.css`, `README.md`, `concept.json`, `assets/` (the photos and the logos), `fonts/` (Barlow and Barlow Condensed with `OFL.txt`), and `screens/`. The README is the spec: its tables, "Inner pages," and "Judgment calls." Keep:

- **The idea.** Bikes Together writes its work as sums ("Bike Shop + Learning Community + Social Change," "Learn + Repair," "Donate Bikes + Bike Items," "Classes + Events," "Staff + Board," "Move + Campaign"). The plus is the one idea.
- **The first screen:**
  - the headline "Bike Shop + Learning Community + Social Change" with hot-pink pluses, on black, columns 1 to 6;
  - `class-mac-teaching.jpg` from column 7 to the window edge;
  - the sun-yellow move line at the foot of the text column;
  - on phones: header, the move line, the photo with no text on it, then the headline and lede on black. No text over faces at any width.
- **The header:** the white wordmark; Donate as the one solid button (hot pink, black text) to the Colorado Gives page; Get or fix a bike as the outline control; Volunteer and Donate a bike as text links on desktop; the new compact menu on phones and tablets.
- **The home sections, in the concept's order:** Learn + Repair, Get a bike, Classes + Events (Mechanics Classes, Gender Equity Mechanics, Bike Repair Clinics), Help us build a community bike hub in Sun Valley, Donate Bikes + Bike Items with Volunteering at BT, and the footer (Location, contact, and hours).
- **The system:**
  - Barlow Condensed Black Italic 900 for display and the plus glyph, Barlow Condensed Bold 700 for buttons and nav, Barlow 400 and 600 for text. Self-hosted with `OFL.txt`.
  - The seven role tokens in the README's palette table, one job each. Black text on pink, sky, and sun; white or sun on black; hot pink as a glyph on paper only at 52 px and up. Never white or yellow on pink, never white on sky or sun.
  - One twelve-column grid inside a 1360 px container plus two outer tracks. Check edges at 1440, 1280, 1024, 768, and 390.
  - Body at 19 to 20 px, line height about 1.55, one measure of about 65 to 70 characters. All running text in sentence case.

### Motion for the whole site

Exactly one motion, the concept's: each band's plus draws itself as it reaches you (crossbar first, then the upright). Nothing else moves.

- It runs only on the drawn plus marks between bands, never on a headline, photo, button, or the inline plus glyphs in headings.
- Don't put a plus at every band on every inner page. Use it where two blocks actually join (where the page itself writes "A + B," or between the two halves of a page's sum). Aim for no more than about four drawn pluses on any page, and record where each one runs.
- CSS only, behind `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. With reduced motion, no support, or forced colors, every plus is fully drawn and still.
- Put `animation-timeline` in its own, more specific rule after any shorthand (Lightning CSS folds it otherwise).
- Use `overflow: clip`, never `hidden`, around a `view()` animation.
- No load animation, button lift, smooth scroll, or hover motion beyond color.
- `scripts/check-motion.mjs` proves each plus runs and finishes, each is static under reduced motion, and nothing else on the site animates.

### Fix what the concept round left open

- **Headings, buttons, and labels come only from Bikes Together's site** (Day 15 lesson). Check every one against `docs/crawl/`. Use their words or a page's own title. List anything you keep without a source in `docs/labels-ok.txt` with a reason. "Plus" is the concept's title, not a heading on their site, so it must not appear as one.
- **The reopening date.** Use January 20, 2027, from the pop-up and /move. Quote /contact's and the footer's differing dates only on their own pages if at all, and list the conflict under "Suggested edits."
- **Old shop times and hours.** The Learn + Repair appointment times and the winter hours are the old shop's. Don't present them as the new shop's. Say the shop reopens January 20, 2027 at 2617 W Holden Pl, give the phone, and link /contact. Keep hours in the CMS so staff can post the new shop's.
- **Dated content.** Class start dates ("September 22nd & October 25th"), "Join us Nov. 20th 2026!", the New Hub Club ("in 2026"), and the closed volunteer applications are dated. Put dated rows in the CMS with dates so they hide by date with no rebuild. Don't feature the New Hub Club after December 31, 2026. Keep the volunteer-closed notice as the org wrote it, in the CMS, so staff can switch it off.
- **One count per fact.** Use the 2025 Program Impacts figures in sentences, never in a stat strip or counter. Where /engage-with-us says "100+" volunteers and "2,500 hours" and the impact sheet says 86 and 2,600 for 2025, quote each on its own page as written and list the conflict.
- **The plus glyph in prose stays "+"** wherever the org writes it. Screen readers read it as "plus"; keep that.
- **Keep the home page under about 450 visible words** (the concept has about 408; count with `scripts/words.mjs`).

## Read first

1. All of `concepts/opus/`, especially its README.
2. All of `docs/brief.md`: audiences and top tasks (section 3), facts with sources (4), contacts (5), brand (6), what's broken (7), and the inventory of forms, embeds, and outside links (8).
3. `docs/photos.md`, especially "Left out on purpose," "Uncertain," and "Names and dignity." Photos are in `docs/photos/` (49 photos), `docs/photos/refurb-bikes/` (33 bike product shots), and `docs/photos/brand/`. Each file's source URL, size, alt, and pages are in `docs/photos/_photos.json`.
4. `docs/url-map.csv`: 28 old paths. Every status is a kickoff proposal.
5. The crawl in `docs/crawl/`: 23 pages as Markdown (`page--<slug>.md`), `_index.json`, `_links.json`, and `_media.json` (110 Wix media ids). The crawl files repeat the Wix header and footer menus ("top of page," the menu list, "bottom of page"). Ignore those.
6. `BUILD_STANDARD.md` and `docs/LESSONS_LEARNED.md` at the repo root, all of both, especially Days 8 and 11 to 18.
7. `docs/science-led-design.md` at the repo root.
8. The Day 21 site, `sites/matthewshouse/` (merged to `main` in #72), the most recent finished build.
   - Read its `HANDOFF.md`, `docs/build-task.md`, `docs/design-review.md`, `docs/security-review.md`, and `docs/fix-task.md`, so you start with their fixes already in.
   - Reuse its project skeleton where it fits, but none of its look, words, or component designs:
     - Astro with exact pinned versions, static output on Vercel.
     - Decap CMS vendored under `public/admin/decap/`, with the GitHub OAuth functions switched off on demo hosts.
     - `src/lib/links.ts` and `link-hosts.json`: editor links are checked at build.
     - The build-time checks in `scripts/`: secrets, contrast, uploads, PDFs, guards, vendor, map, CMS config, copy (page text against the crawl), labels, words, paragraphs, legal text, and links.
     - The browser checks: axe, edges, headings, overflow, focus, call, type, overlap, faces, motion, dates, lines, modes, and redirects.
     - `scripts/finalize-output.mjs` with `routing.json`, `scripts/release.mjs`, `robots.txt.ts`, and the headers and CSP.
     - The owner's `pnpm build` writes the redirect and 410 routes itself, not only the release script (Day 16).
   - Day 21's guard tests use made-up addresses on real hosts. Do the same.

Use only Bikes Together's words and facts from these files.

**Images are the one exception to "don't fetch."** Inner pages may need more images than `docs/photos/` holds.
- You may download image files listed in `docs/crawl/_media.json` or `docs/photos/_photos.json`, from `https://static.wixstatic.com/media/` only.
- Make plain GET requests, one at a time, with at least a few seconds between them.
- Prefer the original file. Save it under the site's own assets, resized and converted to AVIF or WebP. Never hotlink.
- Keep each image's alt text when it's a real description. Write a plain description when the alt is empty or a file name.
- Never fetch the photos.md "Left out on purpose" list, the Google Street View tile image from the pop-up, or graphics with text baked in (flyers, the New Hub Club flyer, the booklet pages).

**Documents: link, never re-host.** The New Hub Campaign Booklet, the 2025 Program Impacts and Program Highlights sheets, and the Flex Mechanic job description stay links to the org's live copies at their `/_files/ugd/` URLs on bikestogether.org.
- Their old paths in the URL map are the org's own Wix file paths. On the demo they can't be served from bikestogether.org, so each becomes a `301` to the same file on `https://www.bikestogether.org/_files/ugd/...` (an outside host, one hop) or stays a link only. Record the choice. Never copy a PDF into `public/`.
- `check-pdfs` still runs and passes with no PDFs present.
- No tax filings of any kind. The site lists its EIN; that's the only tax detail to show.

Don't fetch pages, and don't submit anything. If anything else is missing, say so in `HANDOFF.md` rather than fetching or inventing it.

## What to build

An Astro site in `sites/bikestogether/`, next to the existing `docs/`, `concepts/`, `gallery/`, and `usage-concepts.json`, which stay as they are.

- Static output on Vercel, Node 24, and pnpm 10.28.2 (`packageManager`).
- Pin every dependency exactly and commit the lockfile.
- `gallery/` has its own `vercel.json` and `.vercel/` (linked to `elf-bikestogether-concepts`). Keep it out of the site's build and output.

### Pages and paths (28 old paths in `docs/url-map.csv`)

The map's statuses are proposals. Confirm or change each one. Every row ends as `kept`, a `301` to one specific page, or a `410` with a reason. Keep the map and the config in sync. Each redirect is one hop, and nothing redirects to the home page.

Wix serves these paths without a trailing slash (for example `/about`), and 301s the slashed form to it. Each exact old path must return 200 with no redirect, and the slashed form takes one hop at most. Mixed-case variants (`/About`) may 404 as they do today.

- **Core pages:** build each at its old path with its own words from the crawl, tightened and arranged, never invented. Start from the concept README's "Inner pages." The core pages are:
  - Home.
  - Bike shop: `/shop-service` (the hub, or a `301` to one specific page; record the choice), `/shop` (Get a bike), `/services` (Learn + Repair and professional service, with the tune-up packages and prices as the page gives them), `/bike-parts`, and `/donate-a-bike`.
  - Classes + Events: `/learn` (the hub), `/mechanics-classes`, GEM, and the Bike Repair Clinics.
  - Get involved: `/join-us` (the hub), `/engage-with-us` (Volunteer), `/donate`, `/move` (Move + Campaign), `/about` (Our Story + DNA), `/staff-board`, `/contact`, and `/work-with-us`.
- **GEM and the clinics' addresses.** Today GEM lives at `/community-events` and the clinics at `/copy-of-gem-community-events`. Either keep both at their old paths, or give GEM `/gem` and the clinics `/community-events` with one-hop 301s from the old ones (`/copy-of-gem-community-events` → `/community-events` is fine; `/community-events` can't both be kept and moved). Pick the one with no chains and no path that changes meaning for someone holding an old link. Record the choice.
- **The class gift voucher** (`/product-page/4-part-bicycle-mechanics-gift`): a page at its old path with the product's own words and price, and a link to buy it on the org's live store page. No cart. Record what it becomes on their own domain (they'd need a store decision).
- **Store categories** `/category/classes` and `/category/alumni-classes` 301 to `/mechanics-classes`.
- **`/blog` and `/hidden-designs-to-save`** are `410` with reasons (an empty blog, and a hidden draft page).
- **Refurbished bikes.** `/shop` lists "Available Refurb Bikes" with each bike's name and size. Put them in the CMS as a collection (photo from `docs/photos/refurb-bikes/`, name, size, category, price only if the crawl gives it, and a "sold" switch). Keep the page's own "Inventory changes daily" line beside it, plus "come visit us for the most up-to-date selection." Note in `HANDOFF.md` that a git CMS suits a small listing, not a daily-changing inventory, and what they'd use instead.
- **Pop-ups:** none of any kind. The moving lightbox goes away. Its words become the move line and the `/move` page.

**Phones:** Donate and Get or fix a bike stay in the header at every scroll position on every page, and the phone number is one tap away from Get or fix a bike. `scripts/check-call.mjs` scrolls every page at 390 by 844 and proves it.

### Get or fix a bike comes first

This is the core program, and the shop is closed until January 20, 2027.

- Learn + Repair keeps its own words: "At Learn + Repair you work 1:1 with a mechanic. Bring your own bike or get a bike from our 'As-Is' bike options. Pay what you can down to $0." and "Learn + Repair is open to everyone, regardless of mechanical knowledge, bike type or ability to pay."
- "Need a bike at no or low cost? Make a Learn + Repair appointment!" sits on Get a bike.
- The phone (720) 403-8757 is a `tel:` link with tabular numerals wherever it appears.
- While the shop is closed, `/move` holds the "Quick Repairs" and drop-off days as the org wrote them, in the CMS with dates so past rows hide.

### Forms and outside services (brief section 8)

On the demo hosts, nothing posts anywhere and nothing embeds a live third-party form, map, video, or feed. Link out instead, and record in `HANDOFF.md` what each one becomes on their own domain. Demo forms must never reach real lists (Day 11).

- **Donate:** every Donate button goes to https://www.coloradogives.org/organization/bikestogether. Pin the host in `link-hosts.json`.
- **Newsletter:** the Wix footer form becomes a link to the org's live site. Never post to a list.
- **Volunteer:** link `/engage-with-us`, honestly labeled while applications are closed. Never link the closed Google Form.
- **Other links out:** the class gift voucher on the org's store; Bike Streets (note its listing still shows the old shop); the press links on /about (Denverite, Denver 7, CPR, and YouTube) as links, not embeds; PeopleForBikes and Call2Recycle on `/donate-a-bike`; Instagram and Facebook.
- **No pop-ups, analytics, chat, or trackers of any kind.** Nothing from Wix's own scripts is carried over.

### Legal text (word for word)

- The EIN and the legal-name line exactly as /donate gives them.
- The address, phone, and email exactly as /contact gives them.

The copy check covers these. Fail the build if any word changes.

### Facts that conflict or date

Don't pick a side on Bikes Together's behalf. List each in `HANDOFF.md` under "Suggested edits," quoting each as written:

- the three reopening dates (pop-up and /move, /contact, and the footer)
- the footer's November hours at the old address
- volunteer counts (/engage-with-us against the 2025 impact sheet)
- "Our 4-part Mechanic Series" against "4-Part Mechanics Series"
- the typos in brief section 7 ("'As-Is' bikes are need a little love," "90-day warrantee," "We alo have," "found it's next home," "Priority is giving to minorities," "Charlotte Aycgrigg," "Mariposa Bike Together," "Blur Bridgestone"), and the concept README's list
- the Bike Streets listing at the old address
- anything else you find

### CMS (Decap, git-based)

Put in the CMS what staff change during the year:

- the home page's copy, the move line (with an end date so it hides after the reopening), and the reopening date
- hours and locations (as written), contacts, and the footer
- Learn + Repair and professional service text, the tune-up packages and prices, and the appointment details
- refurbished bikes (above)
- classes and events: Mechanics Classes start dates, GEM Night dates, and repair clinics, each with a date so they hide by date with no rebuild
- the move's "Quick Repairs" and drop-off days, with dates
- the volunteer notice (open or closed) and volunteer text
- the campaign: the booklet link, the match line, the major-gifts contact, and any dated campaign item
- staff and board (name, pronouns, role, photo, and email as the staff page gives them)
- jobs

Sign-in stays off on the demo hosts.

### Design rules that are easy to miss

**Grid and contrast**
- Every section on every page uses one container and the concept's twelve-column grid. Check edges at 1440, 1280, 1024, 768, and 390.
- Role tokens get one job per color. `scripts/contrast.mjs` declares every text and UI pair and fails the build below 4.5:1 for text or 3:1 for UI.
- Check simulated color vision, forced colors, and `prefers-contrast`.

**Readers**
- Readers are: people who need a bike or need theirs fixed on any budget (many on phones); donors (first in December, mid-campaign); bike donors; learners (classes, GEM, clinics); volunteers; job seekers.
- In five seconds they must see what Bikes Together does, that the shop reopens January 20, 2027 at 2617 W Holden Pl, how to get or fix a bike, and how to give.
- Body type is at least 18 px on phones, with nothing under 17 px. Tap targets are at least 48 px. Phone numbers use tabular numerals and `tel:` links. No thin gray text.

**Inner pages**
- Inner pages hold the home page's type scale, grid, palette, and spacing (Day 13).
- Body text keeps one measure, about 60 to 75 characters. No heading sits alone in a narrow column over empty space (Day 14).
- Give the staff page, the services price list, the refurb list, and the campaign page layouts of their own, drawn from the concept's bands and grid, not rows of equal cards.
- Sun yellow belongs to the move and the new shop (the move line, the Sun Valley campaign). Don't paint unrelated inner sections yellow.

**Faces and photos**
- Faces stay clear of text and the drawn pluses at every width. Keep a committed map of face boxes and a browser check, as Days 12 and 21 did.
- On phones, the photo comes first and the copy follows on a solid ground.
- Add a check that no overlay or drawing covers content, on the 404 page too (Day 15).
- No bright full-bleed photo band right under the dark first screen without a step between them (Day 17). The concept's paper reading block after the first screen is that step; keep it.

**Content and dignity**
- Follow `docs/photos.md`, "Names and dignity." Name people only where the site names them (the staff page, and the alt texts the org wrote). Never label anyone's gender, income, or program in alt text. Never set a quote beside a photo of someone who didn't say it.
- Treat the photos.md "Uncertain" list as out unless a page's own text explains the photo.
- The banned-pattern list in `BUILD_STANDARD.md` applies to every page. Lead with people.

**Writing**
- Use Oxford commas, and no em dashes or spaced en dashes, including in alt text, meta, and data files. Fail the build on any em dash or spaced en dash in the output.
  - The exception is the org's own verbatim text that contains one (for example the booklet's "social change–building," or GEM's "No need to sign up beforehand – just show up!"). List each kept dash in `docs/copy-check-ok.txt`, and keep the build check exact about them.
- The org's own words stay as they wrote them. `copy-check` compares page text against the crawl from the start (Day 16). Builders "fix" typos even when told not to; don't.
- Their condensed all-caps headings may be set in sentence or title case without changing a word (Day 14). List them in `docs/copy-changes.md`.
- Where their text uses " - " or " – " as a range or dash (hours, for example "12-6pm"), set it as "to," a colon, or an unspaced en dash, and list the change.

### Demo requirements

- **Noindex everywhere:** the robots meta tag on every page, and `X-Robots-Tag: noindex, nofollow` on every route and host, including redirects, 410s, and the 404.
- **"About this preview" on every page:**
  - It says this is a volunteer-built concept, not Bikes Together's official site.
  - It links the repo, `https://github.com/rolln-ai/elf/tree/t3/day-22-bikestogether/sites/bikestogether`, until the site merges to main.
  - It makes the first-person offer to help, with haydn@rolln.ai.
  - It links the series, https://elf.rolln.ai/ ("See the other Colorado nonprofit sites in this series.").
- **SEO and sharing:**
  - Unique titles and descriptions, canonical URLs, a sitemap, and `robots.txt`.
  - NGO structured data that matches the visible content.
  - Custom Open Graph images (1200x630) from the org's own photos, with no text over faces.
  - Favicons from the chainring badge.
- **Speed:** responsive images (AVIF or WebP), self-hosted fonts, and no blocking scripts. Aim for mobile Lighthouse 90+.
- **Safety:** fail the build on auto-login or session-token URLs (Day 14).

## Deploy

The Vercel project is `elf-bikestogether` (team rolln, Git-disconnected). It's attached to `https://bikestogether.elf.rolln.ai/`, with DNS and a certificate in place.

- It serves the concept gallery until your first deploy. The gallery has moved to its own project, `elf-bikestogether-concepts` (https://elf-bikestogether-concepts.vercel.app/), so your site replaces it on `elf-bikestogether`. `sites/bikestogether/gallery/.vercel/` points at `elf-bikestogether-concepts`. Don't deploy from `gallery/`.
- In `sites/bikestogether/`, run `vercel link --yes --project elf-bikestogether --scope rolln` **before** any `vercel pull`. Then run `vercel pull --yes --environment production --scope rolln`.
- Set the project's Node version to 24.x in its settings if it isn't already (it may be 26.x).
- After linking, delete any pulled `.env.local` and undo any `.gitignore` change the CLI wrote. Keep `.vercel/` and `.env*` files out of git.
- Deploy from a clean, pushed tree with the release-script pattern: `vercel build --prod`, then `vercel deploy --prebuilt --prod --scope rolln`. Run `vercel deploy` once and wait; its output can end in a JSON "next steps" block even when it worked.
- After each deploy:
  - Check that `https://bikestogether.elf.rolln.ai/` and `https://elf-bikestogether.vercel.app/` return 200 with the `X-Robots-Tag` header.
  - Run the redirect check over every map row against the live host, and commit its result as `docs/redirect-check.md`.

## Deliverables

- The site, building cleanly with every check passing (`pnpm build`), and deployed to `elf-bikestogether`.
- `HANDOFF.md`, covering:
  - how to run, edit, deploy, and maintain the site;
  - how to own the CMS and auth, and how to remove noindex at cutover;
  - the forms, embeds, outside links, documents, and the store, and what each became;
  - the suggested edits;
  - the brand rationale (type, color, layout, and motion, tied to Bikes Together), crediting Opus's concept and naming any style-board idea it borrows.
- `README.md`, `docs/redirect-check.md`, `docs/copy-changes.md`, `docs/labels-ok.txt`, `docs/copy-check-ok.txt`, and the final `docs/url-map.csv`.
- Don't write `docs/design-review.md` or `docs/security-review.md`. Separate review threads write those.
- Screenshots for your own checking go in a scratch folder, not the repo.

## House rules

- No outreach of any kind: no email, no posts, and no form submissions to the live site.
- No merging, no PRs, and no hub changes: nothing under `src/` at the repo root, and no day file.
- Don't touch bikestogether.org's domain or DNS.
- Never read, print, or pass on any token or credential.
- Run screenshots and browser checks in the foreground with a timeout, never as a background job you wait on.
- Use your own unusual port for any local server, and stop only the server you started.
- Work on a branch `t3/day-22-bikestogether-build`, started from `t3/day-22-bikestogether`. Commit as you go, and push.
- Deploy a first preview as soon as the home page and header are solid, so Haydn can look early. Then keep deploying as the inner pages land.

## Finish

End your final message with:

- the branch and the last commit SHA
- the live URLs
- the page count, and the count of each status in the URL map
- the `pnpm build` result and the redirect check result
- where each drawn plus runs
- what's in the CMS
- the forms and embeds, and what each became
- anything you couldn't finish
- the judgment calls you made
