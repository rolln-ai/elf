# Day 19 build task: Greccio Housing, full site

This is the brief for the build thread (`Elf Day: greccio build`). It's self-contained. Work alone, with no subagents and no questions. Make sensible calls and record them in `HANDOFF.md`.

## The decision

On Dec 19, 2026, Haydn looked at the seven concepts (https://elf-greccio-concepts.vercel.app/) and pointed at GPT's round-two concept, "Rain, Sun, or Snow" (`concepts/gpt-alt/`), with "build this out fully."

Build that concept as the full site. Port it, and don't redesign it. Haydn's standing feedback (Days 11 to 18, in `docs/LESSONS_LEARNED.md`) says both failure modes are on record:

- **Layering extra motifs reads as "messy and ai sloppy."** Add no motif, ornament, eyebrow label, icon, or color band the concept doesn't already have. Nothing from the other six concepts comes in.
- **Stripping a page to plain editorial reads as "plain and boring."** Keep the drawn neighborhood, the paper cut edge, the sky field, and the warm sun at full strength wherever the concept's language belongs.

### What to keep from `concepts/gpt-alt/`

The source is `index.html`, `home.css`, `menu.js`, `README.md`, `concept.json`, `assets/`, and `screens/` (with `shoot.mjs`). The README's tables are the spec. Keep:

- **The idea:** Greccio's maintenance team answers the call "in rain, sun, or snow," so the first screen is a Colorado neighborhood print drawn from Uintah Park and Woodbine around the woman smiling on the front walk, and the same spruces come back in snow beside the maintenance links.
- **The first screen:** the hand-traced cut-out of `woman-smiling-outside-apartments.jpg` with its paper edge, inside the drawn apartment fronts and warm sun; the headline cut from Greccio's own home-page description; the office number as the one solid button; on phones the portrait above the copy, which sits on solid sky.
- **The header:** the full-color logo on white, the call as the solid action ("See if you qualify" on phones, the phone symbol through 352 px with the same accessible name), Donate as the text link to Colorado Gives, and the menu. Pay rent and Maintenance (AppFolio) and the habitability notice reachable without opening a menu, as the concept has them.
- **The sections, in the concept's order and styles:** properties directory (aligned subgrid rows), resident resources on frost, maintenance with the snow photo, giving with Gordon at the pantry and the Adopt-A-Family gifts, and the Notice of Right to Effective Communication.
- **The system:**
  - Barlow Condensed 700 for display and Source Sans 3 for text, self-hosted with their SIL licenses, as the concept ships them.
  - The six role tokens and contrast table in the README: ink, action, paper, sky, frost, and print, one job each. The theme orange and seasonal gold stay decorative, inside the artwork only.
  - The ten-column grid in one wrapper, max content width 1,264 px, rows on subgrid.
  - Body copy at 18 to 20 px with a 62ch measure.

### Motion for the whole site

Haydn wants one meaningful scroll-tied motion per idea, cleaned up, never everywhere (memory: motion cleaned up, not everywhere). The site has exactly the concept's two, and nothing else moves:

1. **Rain:** diagonal rain crosses the drawn apartment fronts as the sunny first screen scrolls away (root scroll timeline). Home page only.
2. **Snow:** snow drifts across the Teller County photograph as the maintenance links come into view (view timeline). Home page and What We Do (its Property Maintenance section) only.

Rules for both:

- CSS only, behind `@supports (animation-timeline: view())` (or `scroll()`) and `prefers-reduced-motion: no-preference`. With reduced motion or no support, the scene is sunny and the snow is still.
- Put `animation-timeline` in its own, more specific rule after any shorthand, because Lightning CSS folds it otherwise.
- Use `overflow: clip`, never `hidden`, around a `view()` animation.
- The face, type, links, and photographs never move. No load animation, no button lift, no smooth scroll, and no hover motion beyond color.
- `scripts/check-motion.mjs` proves: both motions run and end clear of every face and every line of text, both show their static state under reduced motion, and nothing else on the site animates.

### Where the drawn art goes

The neighborhood print and the cut-out portrait are the home page's opening. Elsewhere use the concept's quieter language: the paper cut edge on photos, the sky field for page heads, and the ink hatching only where the concept uses it. The drawn neighborhood may come back on at most two inner page heads (suggest Properties and What We Do) so it stays the home page's moment. Don't add a new illustrated scene per page.

### Fix what the concept round left open

- **Headings and labels come only from Greccio's site** (Day 15 lesson). Check every heading, button, and label in the concept against `docs/crawl/`. "See if you qualify," "Pay rent," and "Maintenance" are close to Greccio's own words ("see if you qualify today," "MAKE A PAYMENT," "REQUEST MAINTAINANCE"); the brief proposed the short forms. Use Greccio's words or a page's own title wherever the crawl has one. List anything you keep without a source in `docs/labels-ok.txt`, with a reason.
- **The cut-out.** Check that the traced path keeps the whole woman, clear of the drawing and the headline at every width (1440, 1280, 1024, 768, 390, 320). She stays unnamed and is never called a resident, and no resident's quote sits beside her.
- **The winter photo** (`valley-view-teller-county-snow.jpg`) comes from the Teller County post. Keep it, describe it plainly, and list it under "Suggested edits" so Greccio can confirm the place.
- **One portfolio count only.** The numbers disagree from page to page (brief section 4). Use one figure per sentence with its own page's words, never a stat strip, and list the conflict.
- **Gordon's quote** keeps his exact words; set it as a blockquote without adding the missing opening quote mark, and list the slip.
- **Keep the home page under about 450 visible words** (the concept is under that; count it with `scripts/words.mjs` as Day 18 did).

## Read first

1. All of `concepts/gpt-alt/`, especially its README (tables, "Extending the design," and the verification notes).
2. `docs/brief.md`, all of it: facts with sources (section 4), contacts (5), brand (6), what's broken (7), and the forms, embeds, and outside links inventory (8), plus the legal text that must survive word for word.
3. `docs/photos.md`, especially "Names and dignity," and the photos in `docs/photos/` and `docs/photos/brand/`.
4. `docs/url-map.csv`: 108 old paths, each with a proposed status (101 `kept`, 6 `410`, 1 `301`).
5. The crawl in `docs/crawl/`: 106 pages as Markdown (`index.md` is the home page), plus `habitabilityrequest.md`, `_index.json`, `_images.json` (198 images with sizes, alts, and pages), `_links.json`, and `_sitemap.json`.
6. `BUILD_STANDARD.md` and `docs/LESSONS_LEARNED.md` at the repo root, all of both, especially Days 8 and 11 to 18.
7. `docs/science-led-design.md` at the repo root.
8. The Day 18 site, `sites/mtcarmel/` (merged to `main` in #66), the most recent finished build. Read its `HANDOFF.md`, `docs/build-task.md`, `docs/design-review.md`, `docs/security-review.md`, and `docs/fix-task.md` so you start with their fixes already in. Reuse its project skeleton where it fits, but none of its look, words, or component designs:
   - Astro with exact pinned versions, static output on Vercel.
   - Decap CMS vendored under `public/admin/decap/`, with the GitHub OAuth functions switched off on demo hosts.
   - `src/lib/links.ts` and `link-hosts.json`: editor links are checked at build, and Donate is pinned to Colorado Gives.
   - The build-time checks in `scripts/`: secrets, contrast, uploads, guards, vendor, map, CMS config, copy (page text against the crawl), labels, words, and links.
   - The browser checks: axe, edges, headings, overflow, focus, call (here, the office call and Donate in reach), type, overlap, motion, dates, and redirects.
   - `scripts/finalize-output.mjs` with `routing.json`, `scripts/release.mjs`, `robots.txt.ts`, and the headers and CSP.
   - The owner's `pnpm build` writes the redirect and 410 routes itself, not only the release script (Day 16).

Use only Greccio's words and facts from these files.

**Images are one exception to "don't fetch."** Property pages, posts, and newsletters need more images than the 66 in `docs/photos/`. You may download image files that `docs/crawl/_images.json` or `docs/photos/_photos.json` lists, from `https://static.wixstatic.com/media/` only.
- Plain GET requests, a few at a time. Use `/v1/fit/w_2400,h_2400,q_90/` (or the original) for a usable size.
- Save them under the site's own assets, resized and converted to AVIF or WebP. Never hotlink.
- Keep each image's alt text from `_images.json` when it's a real description, or write a plain description when Greccio's alt is a file name.
- Never fetch the photos.md "Left out on purpose" list: the Shutterstock images, Wix library stock, and partner logos. Newsletter images are allowed only for the newsletter posts (below).

**Documents are the other exception.** The two annual-report PDFs and five audit PDFs that `/financial-information` links on greccio.org may be fetched once each with a plain GET and served at their same paths, or linked out if a path can't be kept. Record each in `HANDOFF.md` with its SHA-256. The issuu reports stay outside links.

Don't fetch pages, and don't submit anything. If anything else is missing, say so in `HANDOFF.md` rather than fetching or inventing it.

## What to build

An Astro site in `sites/greccio/`, next to the existing `docs/`, `concepts/`, `gallery/`, and `usage-concepts.json`, which stay as they are. Static output on Vercel, Node 24, and pnpm 10.28.2 (`packageManager`). Pin every dependency exactly and commit the lockfile. `gallery/` has its own `vercel.json` and `.vercel/` (linked to `elf-greccio-concepts`); keep it out of the site's build and output.

### Pages and paths (108 old paths in `docs/url-map.csv`)

The map's statuses are proposals. Confirm or change each one. Every row ends as `kept`, a `301` to one specific page, or a `410` with a reason. Keep the map and the config in sync. Each redirect is one hop, and nothing redirects to the home page.

Wix serves these paths with no trailing slash, for example `/what-we-do`. Each exact old path must return 200 with no redirect (Day 18 used `trailingSlash: 'never'`). The slashed form takes one hop at most.

- **The home page and every real page:** build each at its old path with its own words from the crawl, tightened and arranged, never invented. Start from the concept README's "Extending the design" table. The pages:
  - About, Our Story, What We Do, Volunteer Opportunities, Ways to Give, Financial Donations (Enterprise Zone), Financial Information, Greccio Commercial, GPR Properties, the Habitability Request page, and Events (`/event-list`)
  - Properties, plus every property page: Alexander Court, Arcadia, The Atrium, Bentley Commons, Bentley Commons Leasing, Bijou, Cedars, Citadel Arms, Clark Mellen, Colorado West, Enfield, Hybrook Townhomes, Jet Wing Flats, Kittyhawk, Moreno, North Weber, Pines, Plaza on Platte, The Ridge, Rocky Mountain, Santa Fe, Sunrise at Shiloh Mesa, Uintah Park, Uintah Terrace, Valley View Place, Village at Solid Rock, and Woodbine
  - `/copy-of-teller-county` is Greccio's live Teller County page (Hybrook and Valley View) at a Wix copy slug. Keep it at its path with its own title, "Affordable Housing in Teller County," and list the slug under "Suggested edits."
  - The blog (`/blog`), its two category pages, and every `/post/...` page
- **Property pages are one shared layout fed by the CMS:** the property's own photo first (with the paper edge), town and address, unit sizes, the qualifying-income table by household size exactly as the page gives it, amenities, the office or main number, and any interest-list or leasing link the page has. Where a page leaves a figure out, leave it out; don't fill gaps. Seniors-only communities say 62+ up front. Jet Wing Flats labels its rendering as a rendering and keeps the spring 2027 opening, the interest list (`mailto:jetwingflats@greccio.org`), and its own number together. Fix the live "INTEREST LIST NOW OPEN / Join Today" button that links to itself by pointing it at the interest-list email, and list the change.
- **The Properties page** replaces the 27-name menu: one aligned directory, grouped as the live site groups them (Colorado Springs, Teller County, seniors), with the waitlist email (`mailto:info@greccio.org?subject=WAITLIST INQUIRY`) and the office call first. The main menu links Properties once; it doesn't list every property.
- **Resident newsletters** are posted on the live site as huge images of text. Keep every post at its path with its title, date, and the post's own text. Show the newsletter images, fetched and served locally in readable slices with plain alt text. For the 2026 issues (March, April, May, June, and August 2026), add a verbatim transcript under the images, labeled as transcribed from the newsletter, and check each transcript twice against the image. Older issues show the images only; list them in `HANDOFF.md` as needing text. Never paraphrase a newsletter.
- **The Adopt-A-Family 2021 spotlight** lives at the Wix sample slug `/post/manage-your-blog-from-your-live-site`. Keep it at that path with its real title and list the slug.
- **Events:** the only event (Teller County luncheon, Aug 13) is past. `/event-list` stays at its path with a dated list from the CMS that hides past events with no rebuild, and an honest empty state. The old event detail is `410` ("event ended; no archive"). Test with the browser clock moved forward, as Days 14 to 18 did.
- **Leftovers:** `/meet-the-team` (untouched Wix template) and the four `/profile/...` member pages are `410` with reasons. `/sunriseatshilohmesa` is a duplicate of `/sunrise-at-shiloh-mesa`; keep the `301` unless its content differs, and write down which.
- **Pop-up:** no pop-up of any kind. Jet Wing Flats gets its place in the properties section and on its own page.

**Phones:** the office call and Donate stay in reach at every scroll position on every page. Pay rent and Maintenance are never more than one tap away for residents.

### Forms and outside services (brief section 8)

On the demo hosts, nothing posts anywhere and nothing embeds a live third-party form. Link out to Greccio's own page or service instead, and record in `HANDOFF.md` what each one becomes on their own domain. Demo forms must never reach real lists (Day 11).

- **Donate:** one destination for every Donate button, https://www.coloradogives.org/organization/Greccio, pinned in `link-hosts.json`. Give Lively (two 2023 newsletters) is not linked; list the two-platform question under "Suggested edits."
- **AppFolio** (pay rent, maintenance): https://account.appfolio.com/resident/sign-in.
- **The habitability page** keeps its full English and Spanish text and the Warranty of Habitability list word for word. Its RentCafe.com reference stays as written and goes under "Suggested edits."
- **The footer newsletter signup** and the **volunteer application** (Wix forms) become links to Greccio's live pages.
- **Waitlist and interest lists:** the same `mailto:` and `tel:` links the live pages use.
- **Bentley Commons leasing** (Google Form) and **Adopt-A-Family signup** (forms.gle, November newsletter): the same links if still on the live pages; note that they're outside forms.
- **The State of the City video** (MP4 on video.wixstatic.com) is a link, not an embed. Rocky Mountain PBS is an outside link.
- **Careers** (Indeed) and **social** (Facebook, Instagram, LinkedIn, YouTube) are footer links.
- **No pop-ups, analytics, or trackers** of any kind.

### Legal and fair-housing text (word for word)

- The Colorado anti-discrimination notice, on every page (in the footer).
- The Notice of Right to Effective Communication, with Harlan Hobson as Section 504 Coordinator, on the home page as the concept has it and on About or wherever the live site has it.
- The portable tenant screening report notice on the Village at Solid Rock page.
- The habitability page, whole.

The copy check covers these: fail the build if any word changes.

### Facts that conflict or date

Don't pick a side on Greccio's behalf. List each in `HANDOFF.md` under "Suggested edits," quoting each as written where the text is verbatim:

- residents per year: nearly 1,000 (home), nearly 1,500 (What We Do), 1,350+ (Financial Donations)
- communities: 25+ (What We Do), over 25 (Properties), 27 (Financial Donations), over 2 dozen (Our Story)
- "2021-2022 CONTRIBUTIONS" on Ways to Give
- Sunrise at Shiloh Mesa listed twice in the old menu, and its duplicate page
- RentCafe.com on the habitability page against AppFolio everywhere else
- Colorado Gives against Give Lively
- the winter photo's place
- the Wix slugs: `/copy-of-teller-county`, `/post/manage-your-blog-from-your-live-site`, `/post/march-newsletter-1`, `/post/october-newsletter-1`
- the Meet the Team template page
- the copy slips in brief section 7: "REQUEST MAINTAINANCE," "El Paso Country Enterprise Zone," "multiples the value," "maintaining a sounds and sustainable operation," "Addtl. Partners," "Claudia did more that start a nonprofit," the "Name, Title" placeholder and the missing opening quote mark on Volunteer, and the doubled program headings there
- the 2022 "Impact of Your Giving" amounts (don't use them; ask if they're current)

### CMS (Decap, git-based)

Put in the CMS what staff change during the year:

- properties: photo, town, address, unit sizes, qualifying incomes, amenities, office phone and email, interest-list link, seniors flag, opening status
- the home page's copy, and each program in Resident Resources
- events, with dates and end times; they hide by date with no rebuild
- posts and resident newsletters (title, date, category, text, images, transcript)
- giving: the Enterprise Zone lines and contact, and reports and audits by year
- volunteer roles
- contacts, office hours, and the 504 coordinator

Sign-in stays off on the demo hosts.

### Design rules that are easy to miss

**Grid and contrast**
- One container and the concept's ten-column grid for every section on every page. Check edges at 1440, 1280, 1024, 768, and 390.
- Role tokens with one job per color. `scripts/contrast.mjs` declares every text and UI pair and fails the build below 4.5:1 for text or 3:1 for UI. White never goes on sky or print.
- Check simulated color vision, forced colors, and `prefers-contrast`.

**Readers**
- Many readers are people looking for an affordable home, often on a phone and under stress, plus current residents, seniors, donors, and volunteers. In five seconds they must see that Greccio offers affordable housing in Colorado Springs and Teller County and that the first step is to call (719) 475-1422.
- Body type at least 18 px on phones, nothing under 17 px. Tap targets at least 48 px. Phone numbers use tabular numerals and `tel:` links. No thin gray text.

**Inner pages**
- Inner pages hold the home page's type scale, grid, palette, and spacing (Day 13).
- Body text has one measure of about 60 to 75 characters. No heading sits alone in a narrow column over empty space (Day 14).
- The qualifying-income tables are real tables with a stacked view on phones.
- Give Properties, What We Do, and Financial Information layouts of their own, drawn from the concept's directory rows, not rows of equal cards.

**Faces and art**
- Faces stay clear of text, rain, snow, and the drawing at every width.
- On phones, the photo comes first and the copy follows on a solid ground.
- Add a check that no drawing or weather layer covers content, on the 404 page too (Day 15).
- Don't put a bright full-bleed photo band right under the sky hero (Day 17 memory: no harsh hero transitions).

**Content and dignity**
- Follow `docs/photos.md`, "Names and dignity": only Gordon and Thea are named in photos; no child is named; never call someone in a photo a resident unless Greccio's page does; never set a quote beside a photo of someone else.
- Staff are named only where Greccio names them with their own photo (for example Kassi Haynesworth on her promotion post).
- The banned-pattern list in `BUILD_STANDARD.md` applies to every page.
- Lead with people where the archive allows, and say in `HANDOFF.md` where it can't: most property pages have building photos only, and that's fine there.

**Writing**
- Oxford commas, and no em dashes or spaced en dashes, including in alt text, meta, and data files. Fail the build on any em dash or spaced en dash in the output.
- Greccio's own words stay as they wrote them. `copy-check` compares page text against the crawl from the start (Day 16). Builders "fix" typos even when told not to; don't.
- Wix headings in all caps may be set in sentence case without changing a word (Day 14). List them in `docs/copy-changes.md`.
- Where Greccio's text uses " - " as a dash, set it as "to," a colon, or two lines, and list the change.

### Demo requirements

- **Noindex everywhere:** the robots meta tag on every page, and `X-Robots-Tag: noindex, nofollow` on every route and host, including redirects, 410s, and the 404.
- **"About this preview" on every page:**
  - It says this is a volunteer-built concept, not Greccio Housing's official site.
  - The repo link, `https://github.com/rolln-ai/elf/tree/t3/day-19-greccio/sites/greccio`, until the site merges to main.
  - The first-person offer to help, with haydn@rolln.ai.
  - The series link to https://elf.rolln.ai/ ("See the other Colorado nonprofit sites in this series.").
- **SEO and sharing:** unique titles and descriptions, canonical URLs, a sitemap, and `robots.txt`; NGO structured data that matches the visible content; custom Open Graph images (1200x630) from Greccio's own photos, with no text over faces; favicons from the GH monogram.
- **Speed:** responsive images (AVIF/WebP), self-hosted fonts, and no blocking scripts. Aim for mobile Lighthouse 90+.
- **Safety:** fail the build on auto-login or session-token URLs (Day 14).

## Deploy

The Vercel project is `elf-greccio` (team rolln, Git-disconnected, Node 26.x in settings). It's attached to `https://greccio.elf.rolln.ai/` with DNS and a certificate in place.

- It still serves the concept gallery until your first deploy. The gallery has moved to its own project, `elf-greccio-concepts` (https://elf-greccio-concepts.vercel.app/), so your site replaces it on `elf-greccio`. `sites/greccio/gallery/.vercel/` points at `elf-greccio-concepts`. Don't deploy from `gallery/`.
- In `sites/greccio/`, run `vercel link --yes --project elf-greccio --scope rolln` **before** any `vercel pull`. Then `vercel pull --yes --environment production --scope rolln`. Set the project's Node version to match `engines` (Day 18 set 24.x).
- Delete any pulled `.env.local` and any CLI-written `.gitignore` change after linking. Keep `.vercel/` and `.env*` files out of git.
- Deploy with the release-script pattern from a clean, pushed tree: `vercel build --prod`, then `vercel deploy --prebuilt --prod --scope rolln`.
- After each deploy, check that `https://greccio.elf.rolln.ai/` and `https://elf-greccio.vercel.app/` return 200 with the `X-Robots-Tag` header, run the redirect check over every map row against the live host, and commit its result as `docs/redirect-check.md`.

## Deliverables

- The site, building cleanly with every check passing (`pnpm build`), and deployed to `elf-greccio`.
- `HANDOFF.md`, covering: how to run, edit, deploy, and maintain the site; how to own the CMS and auth; how to remove noindex at cutover; the forms, embeds, and outside links, and what each became; the suggested edits; and the brand rationale (type, color, layout, and motion, tied to Greccio, crediting GPT's concept, and the style-board idea it borrows, if any).
- `README.md`, `docs/redirect-check.md`, `docs/copy-changes.md`, `docs/labels-ok.txt`, and the final `docs/url-map.csv`.
- Don't write `docs/design-review.md` or `docs/security-review.md`. Separate review threads write those.
- Screenshots for your own checking go in a scratch folder, not the repo.

## House rules

- No outreach of any kind: no email, no posts, and no form submissions to the live site.
- No merging, no PRs, and no hub changes: nothing under `src/` at the repo root, and no day file.
- Don't touch greccio.org's domain or DNS.
- Run screenshots and browser checks in the foreground with a timeout, never as a background job you wait on.
- Use your own unusual port for any local server, and stop only the server you started.
- Work on a branch `t3/day-19-greccio-build`, started from `t3/day-19-greccio`. Commit as you go, and push.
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
