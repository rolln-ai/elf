# Day 16 build task: Rocky Mountain Raptor Program, full site

This is the brief for the build thread (`Elf Day: rmrp build`). It is self-contained. Work alone: no subagents and no questions. Make sensible calls and write them down in `HANDOFF.md`.

## The decision

On Dec 16, 2026, Haydn asked to "build out the gpt one fully and get it ready for release." This is not a blend: the whole site grows from one concept.

**The base is the `gpt` concept (GPT-6.3 Astra), "Under the Cottonwood"**, in `concepts/gpt/`. Its source is `index.html`, `style.css`, `menu.js`, `README.md`, and `assets/`, and its screenshots are in `screens/`. Port it, and don't redesign it. Keep:

- **The first screen:** RMRP's own photo of a volunteer holding a screech owl under the bare cottonwood, with the subject's outline cut by an SVG clip path on the lavender field. Keep the headline "When they cannot fly, we are ready." It is cut from `/help-raptors/`, and its last clause takes the script slant. The large, labeled Raptor Hotline phone link shows the whole number, and the advice link ("When to take action") sits right under it.
- **The header:** the logo, Volunteer visible beside it, the compact nav (Rehabilitation, Education, Events, and About), the hotline, and one solid Donate. On phones, the hotline and Donate stick together, and Volunteer stays visible at the top. Nobody should have to open the menu to reach the hotline, the advice, Donate, or Volunteer.
- **The rest of the home page:** "Become a Volunteer," the wing-exam photo for Rehabilitation, the Tycho photo pair (native radio controls, one fixed frame, nothing auto-advancing), The 1987 Club, Watson's Wish List, contact, and the land acknowledgment in full.
- **The motion:** the two illustrated cottonwood branches whose leaves open from base to tip as each enters view. It's CSS only, with one view timeline per branch. The opening tree stays still. With reduced motion or no timeline support, the branches show fully leafed. That is the site's only motion. Don't add more on inner pages, and don't repeat the branch as a decoration on every page (see "Motion" below).
- **The system:** Source Serif 4 (display) and Open Sans (body and UI), self-hosted with their OFL texts; the role tokens (`--ink` `#13243c`, `--blue` `#005890`, `--paper` `#fffdf8`, `--haze` `#eee8f8`, `--pink` `#f098a0`, with `--sky`, `--lilac`, and `--iris` for artwork only); the contrast table in its README; and the twelve-track grid with its outside margins (at 1440: left edge 80, center 720, right edge 1360).

### Fix what the concept round found

The morning ranking put this concept second. It had the best people-first opening and the strongest phone hotline, but the page was short, the leaves leaned ornamental, and Giving and Events were thin. Fix those without losing what made it work:

- **Fill Giving and Events from RMRP's own words.**
  - **Home page events strip:** date-gated with a small script, like Days 14 and 15. It holds the Dec 20, 2026 education program (hidden after that date) and the 34th Annual Gala (Saturday, March 13, Lory Student Center, with the OneCause ticket link).
  - **Giving:** The 1987 Club amounts, SOAR, and the wish list, each with its own link.
  - **Limit:** the home page stays under about 450 visible words. The land acknowledgment counts, so keep the rest tight.
- **Use the whole lead sentence.** The concept cut the `/about/` sentence mid-list ("...through lifesaving raptor rescue."). Use it whole, "Since 1987, the Rocky Mountain Raptor Program (RMRP) has served the northern Colorado region through lifesaving raptor rescue, rehabilitation and research, and life-changing conservation education," or pick another full sentence from brief section 2.
- **Every heading and label comes from RMRP's own site** (Day 15 lesson). The concept made up labels such as "Tycho's photos." Its captions "The first day at RMRP" and "All grown up" are RMRP's own words from Tycho's page, so they can stay. Check every heading, label, button, and caption against the crawl. Replace anything RMRP didn't write with RMRP's words or the program's name.
- **Make the leaves mean something.** Tie the two growing branches to the second chance: one beside Rehabilitation and recovery, one beside release or Volunteer. Don't scatter them. If either reads as decoration, cut it and keep one.

### Carry the system to every inner page

Day 13's lesson applies: a strong first screen doesn't carry the rest of the site.

- Inner pages use the home page's type scale, grid, palette, and spacing.
- Body text has one measure of about 60 to 75 characters.
- No heading sits alone in a narrow column over empty space (Day 14).
- Pick up the concept README's "Inner pages" table. It plans every main destination, and it's a good starting point.

## Read first

1. All of `concepts/gpt/`.
2. `docs/brief.md`, all of it: facts with sources, contacts, brand, what's broken, and the forms and embeds list in section 5.
3. `docs/photos.md`, especially "Names and dignity."
4. The photos in `docs/photos/`, with the logos in `docs/photos/brand/`.
5. `docs/url-map.csv`.
6. The crawl in `docs/crawl/`: 211 pages as Markdown, plus `_index.json`, `_images.json`, `_links.json`, and `_sitemap.json`.
7. `BUILD_STANDARD.md` and `docs/LESSONS_LEARNED.md` at the repo root, all of both, especially Days 8 and 10 to 15.
8. `docs/science-led-design.md` at the repo root.
9. The Day 15 site, `sites/lapuente/`, the most recent finished build (and `sites/durangoadulted/`, Day 14). Reuse its project skeleton where it fits, but none of its look, words, or component designs:
   - Astro with exact pinned versions.
   - Decap CMS vendored under `public/admin/decap/`, with the GitHub OAuth functions switched off on demo hosts.
   - `src/lib/links.ts` and `link-hosts.json`: editor links are checked at build, and Donate is pinned.
   - The build-time checks in `scripts/`: secrets, contrast, uploads, guards, vendor, map, CMS config, copy, links, redirects, overflow, focus, motion, dates, axe, edges, headings, overlap, call, and words.
   - `scripts/release.mjs`, `robots.txt.ts`, and the `vercel.json` headers and CSP.
   - Read its `HANDOFF.md`, `docs/design-review.md`, and `docs/security-review.md`, so you start with their fixes already in.

Use only RMRP's words and facts from these files.

**Images are the one exception to "don't fetch."** The ambassadors, staff, history, and news pages need more photos than the 63 in `docs/photos/`. You may download image files that `docs/crawl/_images.json` lists, from `https://www.rmrp.org/wp-content/uploads/` only:

- Plain GET requests, a few at a time.
- Save them under the site's own assets, resized and converted to AVIF or WebP.
- Never hotlink them.
- Keep each image's alt text from `_images.json`, or write a plain description when RMRP has none.
- Don't fetch pages, and don't submit anything.

If anything else is missing, say so in `HANDOFF.md` rather than fetching or inventing it.

## What to build

An Astro site in `sites/rmrp/`, next to the existing `docs/`, `concepts/`, `gallery/`, and `usage-concepts.json`, which stay as they are.

- Static output on Vercel, Node 24, and pnpm 10.28.2 (`packageManager`).
- Every dependency pinned exactly, with a committed lockfile.

### Pages and paths (478 old paths in `docs/url-map.csv`, all `pending`)

Give every row a final status (`kept`, `301` to one specific page, or `410` with a reason), and keep the map and the config in sync. Each redirect is one hop with no chains, and nothing redirects to the home page.

WordPress serves these paths with a trailing slash. Build with directory format and `trailingSlash: 'always'`, so each exact old path returns 200. The slash-less form takes one hop at most.

- **The 134 pages and the home page:** build each one at its old path with its own words from the crawl, tightened and arranged, never invented.
  - Merge thin or duplicate pages only where it plainly helps the reader, with one 301 to the specific page that replaces it. Examples: the `soar-edu`, `soar-rehab`, and `soar-rehab-payment` set; `donateitems` and `donate-item-form-online`; `about/sitemap`.
  - `/testing-form/` is a test page: 410.
  - `/rehabilitation-partners/` is password-protected on the live site. Build no public copy; 410, with the reason in `HANDOFF.md`.
- **The 75 posts** (`/news/...`, `/blog/...`, `/uncategorized/...`, and any others in the map) stay at their paths as a CMS collection, with their dates, and with an index for news. Old posts are history; keep them, and show the date plainly.
- **Ambassadors:** an index by species and name, with the memorial as its own list. Each current bird has a biography page at its old path, with its own photos, its history, and its SOAR sponsorship terms. Where both photos exist, reuse the concept's first-day and adult pair. A bird whose own page says it has died goes on the memorial page, not the current list (Watson is one).
- **Staff and board:** an index, plus each person's page at its old path, with their own photo where RMRP published one.
- **The 117 event pages (`/event/...`):** these are past All-in-One Event Calendar events, and none were crawled. Mark each `410` ("event ended; no archive") unless the map shows it's current. The current events live on `/events/` in the CMS.
- **Taxonomy and author archives** (category, post tag, event category, event tag, media category, and user):
  - A news category with posts gets a filtered news index at its old path, or one 301 to the closest specific page.
  - Event tags and categories, media categories, and author archives may be 410 with a reason. Never send them to the home page.
- **Raptor in distress** (`/raptoremergency/`, with `/rehabilitation/when-to-take-action/`, `/rehabilitation/how-to-handle-an-injured-raptor/`, and `/transporting-an-injured-raptor-to-rmrp/`):
  - Start with the hotline number, then call first, then take a photo.
  - Keep "When to take action" (act against observe), Handling, and Transporting each with its own heading and direct link.
  - No artwork in urgent instructions.
  - Don't imply the building is open 24/7. "24 hours a day" is about readiness, and transport needs a call so staff can meet you.
  - Point other wildlife to Animal Help Now.
- **Contact:** keep the hotline apart from the office phone, and label the mailing and physical addresses separately ("Please do not send mail to this address"). Put the call-first instruction beside the map link.

**Phones:** every page has the large, tappable hotline in reach at every scroll position (the Day 15 lesson for a crisis audience), and Donate stays visible.

### Forms and outside services (brief section 5)

On the demo hosts, nothing posts anywhere and nothing embeds a live third-party form. Link out to RMRP's own page or form instead, and record in `HANDOFF.md` what each one becomes on their own domain. Demo forms must never reach real lists (Day 11).

- **Donate:** `/donate/` keeps its words, the EIN, and the donor privacy line. The one solid Donate button links out to RMRP's live donate page, pinned in `link-hosts.json`. Link the Virtuous donor portal and the giving clubs as text.
- **WordPress forms** (education program request, case inquiry, donated items, legacy intention, calendar photo contest) and **Google Forms** (support-volunteer application, Eggstravaganza entry) become clear links to RMRP's own page or form.
  - The education request must be easy to find from Education.
  - The case inquiry must be easy to find from Rehabilitation.
- **Heyzine flip books** (newsletter, mailing list, and annual reports) become plain lists of links, managed in the CMS.
- **The Colorado Gives widget** is stale (2023). Drop the widget, keep the page's words if they still apply, and list it in "Suggested edits."
- **Square store, OneCause gala tickets, the Google Map, the wish-list vendors (Amazon, Home Depot, Walmart, Chewy, and RodentPro), Animal Help Now, and the social accounts** stay outside links, each listed in `HANDOFF.md`.
- **Google Tag Manager** is removed. Add no analytics or trackers of any kind.

### Facts that conflict

Don't pick a side on RMRP's behalf. List each in `HANDOFF.md` under "Suggested edits," together with the typos in brief section 7. Quote them as written where the text is verbatim.

- Release rates of 75% and 80%. Where a page states its own figure, keep it. Never put a rate in a stat strip.
- Education days: more than 225 against 200.
- The 720 E. Vine Drive address against 720B.
- give@rmrp.org against carin@rmrp.org.
- The "40 Years" gala line against "over 39 years."
- The stale open house (May 2024).

### CMS (Decap, git-based)

Put in the CMS what staff change during the year:

- events, which hide by date automatically with no rebuild, as Days 14 and 15 do
- news posts
- ambassadors (current and memorial) with their photos and sponsorship tiers
- staff and board
- the home page's copy
- the 1987 Club and SOAR amounts
- the wish list
- the hotline, office, addresses, and hours
- the newsletter and annual report lists

Sign-in stays off on the demo hosts.

### Design rules that are easy to miss

**Grid and contrast**
- One container and one twelve-column grid for every section on every page. Check edges at 1440, 1280, 1024, 768, and 390.
- Role tokens, with one job per color. `scripts/contrast.mjs` declares every text and UI pair and fails the build below 4.5:1 for text or 3:1 for UI.
- Pink, sky, lilac, and iris never carry white text. Check simulated color vision, forced colors, and `prefers-contrast`.

**Readers**
- People on phones outdoors, older donors, and teachers. Body type is at least 18 px on phones, tap targets at least 48 px, and phone numbers use tabular numerals and `tel:` links.
- No thin gray text, no tiny caps, and no meaning carried by color alone.

**Motion**
- Only the cottonwood branches. CSS only, behind `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`.
- Put `animation-timeline` in its own more specific rule, after any shorthand (Lightning CSS folds it otherwise).
- Use `overflow: clip`, never `hidden`, around a `view()` animation.
- `scripts/check-motion.mjs` proves both branches reach their end, and that they show fully leafed with reduced motion.
- No load animation, no button lift, and no smooth scroll.

**Faces and art**
- Faces stay clear of text and artwork at every width. On phones, the photo comes first and the copy follows on a solid ground.
- Keep the clip-path cutouts true to the subject at every breakpoint.
- Add a check that no drawing covers content, on the 404 page too (Day 15).

**Content and dignity**
- Follow `docs/photos.md`, "Names and dignity." Use injured-bird photos with care and never as shock. Don't name a staff member as a volunteer.
- Sharon Green's blog comment is a comment, not a testimonial. Use it only as a comment, or not at all.
- The banned-pattern list in `BUILD_STANDARD.md` applies to every page. Watch especially for rows of equal cards on the ambassador and staff indexes. Give those indexes a layout of their own, drawn from the concept: for example, a species and name index set like a field guide, with the photos large.

**Writing**
- Oxford commas, and no em dashes or spaced en dashes, including in alt text, meta, and data files.
- RMRP's own words stay as they wrote them. Suggested corrections go in `HANDOFF.md`.
- Some crawl text uses " – " (for example "Triage – The First 24 Hours" and "$25 – Digital Sponsorship"). These are RMRP's words, but the rule bans spaced en dashes on the page. Set them as a colon or as two lines, and list the change in `HANDOFF.md`. Never swap in an em dash.
- Fail the build on any em dash or spaced en dash in the output (the copy check).

### Demo requirements

- **Noindex everywhere:** the robots meta tag on every page, and `X-Robots-Tag: noindex, nofollow` on every route and host.
- **"About this preview" on every page:**
  - It says this is a volunteer-built concept, not RMRP's official site.
  - The repo link, `https://github.com/rolln-ai/elf/tree/t3/day-16-rmrp/sites/rmrp`, until the site merges to main.
  - The first-person offer to help, with haydn@rolln.ai.
  - The series link to https://elf.rolln.ai/ ("See the other Colorado nonprofit sites in this series.").
- **SEO and sharing:**
  - Unique titles and descriptions, canonical URLs, a sitemap, and `robots.txt`.
  - NGO structured data that matches the visible content.
  - Custom Open Graph images (1200x630) from RMRP's own photos, with people and birds and no text over faces.
  - Favicons from the logo's diamond.
- **Speed:** responsive images (AVIF/WebP), self-hosted fonts, and no blocking scripts. Aim for mobile Lighthouse 90+.
- **Safety:** fail the build on auto-login or session-token URLs (Day 14).

## Deploy

The Vercel project is `elf-rmrp` (team rolln, Git-disconnected). It's already attached to `https://rmrp.elf.rolln.ai/`, with DNS and a certificate in place.

- It still serves the old concept gallery. The gallery has moved to its own project (`elf-rmrp-concepts`, https://elf-rmrp-concepts.vercel.app/), so your site replaces it on `elf-rmrp`.
- `sites/rmrp/gallery/.vercel/` now points at `elf-rmrp-concepts`. Don't deploy from `gallery/`.
- In `sites/rmrp/`, run `vercel link --yes --project elf-rmrp --scope rolln` **before** any `vercel pull`, then `vercel pull --yes --environment production --scope rolln` (Days 12 and 15).
- Deploy with the release-script pattern (`vercel build --prod`, then `vercel deploy --prebuilt --prod --scope rolln`) from a clean, pushed tree.
- Keep `.vercel/` and any pulled `.env` files gitignored, never committed.
- After each deploy:
  - Check that both `https://rmrp.elf.rolln.ai/` and `https://elf-rmrp.vercel.app/` return 200 with the `X-Robots-Tag` header.
  - Run the redirect check over all 478 rows against the live host, and commit its result as `docs/redirect-check.md`.

## Deliverables

- The site, building cleanly with every check passing (`pnpm build`), and deployed to `elf-rmrp`.
- `HANDOFF.md`, covering:
  - how to run, edit, deploy, and maintain the site
  - how to own the CMS and auth
  - how to remove noindex at cutover
  - the forms, embeds, and outside links, and what each became
  - the suggested edits
  - the brand rationale: type, color, layout, and motion, tied to RMRP, and the style-board idea it borrows, if any
- `README.md`, `docs/redirect-check.md`, and the final `docs/url-map.csv`.
- Don't write `docs/design-review.md` or `docs/security-review.md`. Separate review threads write those later.
- Screenshots for your own checking go in a scratch folder, not the repo.

## House rules

- No outreach of any kind: no email, no posts, and no form submissions to the live site.
- No merging, no PRs, and no hub changes: nothing under `src/` at the repo root, and no day file. Don't touch rmrp.org's domain or DNS.
- Run screenshots and browser checks in the foreground with a timeout, never as a background job you wait on.
- Work on a branch `t3/day-16-rmrp-build`, started from `t3/day-16-rmrp`. Commit as you go, and push.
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
