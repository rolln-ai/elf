# Day 15 build task: La Puente, full site

This is the brief for the build thread (`Elf Day: lapuente build`). It is self-contained. Work alone: no subagents, no questions. Make sensible calls and write them down in `HANDOFF.md`.

## The decision

On Dec 15, 2026, Haydn asked to "build Neon's concept with GPT's animations and illustrations." That makes this a blend, like Day 11:

- **The base is the `gemini` concept (Gemini 4 Neon), "The Welcome Sign":** `concepts/gemini/`. Keep its structure, type, palette, and content order:
  - The first screen: two uncovered photos (the food-box handoff and the woman in the pink cap by the "Welcome to La Puente Home" sign) above the dark-brown "porch signboard." The signboard holds the headline "Shelter, food, and the support that rebuilds lives.", the 24/7 Shelter line, and the gold "Call 719-589-5909" button.
  - The "Get help today" rows, each stamped with La Puente's own round program seal.
  - The Community Shelter Guest's Spanish quote, standing alone with no portrait beside it.
  - "See the Need, Meet the Need," and "Beyond emergency help" with the program directory.
  - The pesto "Your gift meets an immediate need" band, the smoky "Serve alongside your neighbors" band, the date-gated event strip, and the brown footer.
  - Bitter for display, Work Sans for body and UI (both self-hosted with their OFL texts), and its role tokens and contrast table.
- **The animations and illustrations come from the `gpt` concept (GPT-6.3 Astra), "Valley Grown":** `concepts/gpt/`. Take these and nothing else from it:
  - **Illustrations:** the original San Luis Valley drawing (`assets/valley.svg`: the snowy ridge, the purple ranges, the gold and green furrows, and the yucca), the gold sun, the flowering stems and wreath around a round photo, the cut-out harvest crew on the truck (`assets/harvest.webp`) standing in the valley, the grain on the printing stock (`assets/paper.svg`), and the sprig ornament (`assets/sprig.svg`). Use the sprig sparingly. It must never become an eyebrow over every section (banned in BUILD_STANDARD).
  - **Animations:** the sun sinking behind the fields as you scroll toward the 24/7 line, and the two flowering stems growing as the volunteer invitation comes into view. Both are CSS scroll timelines. Text, photos, and controls stay still. With reduced motion or no timeline support, the sun stays up and the stems are fully grown.
- **Drop Gemini's own three motions** (the panorama aperture, the horizon-rule draw, and the seal rotate). Haydn asked for GPT's motion, and the standing rule is one or two motions that mean something, not motion everywhere.
- **Don't take GPT's** layout, Fraunces type, accordion directory, headline, or staff-cut-out hero. Gemini's first screen, which leads with the people La Puente serves, stays.

### Where GPT's pieces go in Gemini's page (a starting point; improve it if something reads better)

- **The valley and the sun join the first screen.** The illustrated valley runs as the ground the porch signboard and photos stand on, with the gold sun behind the ridge. As the visitor scrolls from the first screen toward "Get help today," the sun sinks behind the fields (GPT's motion, moved to Gemini's hero). The photos stay uncovered: no illustration or text over a face, at every width. On phones, photo first, then the signboard on solid brown, then the valley.
- **"See the Need, Meet the Need"** keeps Gemini's real Blanca Peak photo (real photography carries the page). Don't swap it for the drawing.
- **The volunteer band** puts a round photo inside GPT's gold wreath, with the two stems that grow as it enters view. Use the VEGI Grow Dome photo, as GPT did (`vegi-greenhouse-kale.jpg`), or the AmeriCorps photo if the wreath reads better around it. Keep Gemini's words and buttons.
- **The close above the footer** is GPT's harvest crew on the truck, standing in the valley drawing. It sits with the gift band or just above the footer, whichever balances better.
- **The paper grain** goes on the linen ground, never behind small text where it costs contrast, and it's removed in forced colors.

Write down which part came from which concept in `HANDOFF.md` ("Brand rationale"), and carry the same system (signboard, seals, valley drawing, grid, and type scale) to every inner page. Day 13's lesson applies: a strong first screen doesn't carry the rest of the site. Inner pages need the home page's type scale, grid, and spacing, with one body measure of about 60 to 75 characters.

## Read first

1. `sites/lapuente/concepts/gemini/` (`index.html`, `styles.css`, `script.js`, `README.md`, `assets/`) and `sites/lapuente/concepts/gpt/` (`index.html`, `site.css`, `README.md`, `assets/`). Port them. Don't redesign them.
2. `sites/lapuente/docs/brief.md` (all of it: facts with sources, contacts, brand, what's broken, and the inventory in section 8), `docs/photos.md` (with its "Names and dignity" rules), the photos in `docs/photos/` and the logos and seals in `docs/photos/brand/`, `docs/url-map.csv`, and the crawl in `docs/crawl/` (every page as Markdown, the six-decade timeline, plus `_index.json`, `_images.json`, and `_links.json`). Use only these words and facts. Don't fetch lapuentehome.org; everything you need is local. If something is truly missing, say so in `HANDOFF.md` rather than fetching or inventing.
3. `BUILD_STANDARD.md` (all of it) and `docs/LESSONS_LEARNED.md` (all of it, especially Days 8, 10, 11, 12, 13, and 14).
4. `docs/science-led-design.md`.
5. The Day 14 site, `sites/durangoadulted/`, is the most recent finished build. Reuse its project skeleton where it fits:
   - Astro with pinned exact versions.
   - Decap CMS vendored under `public/admin/decap/`, with the GitHub OAuth functions switched off on demo hosts.
   - `src/lib/links.ts` and `link-hosts.json` (editor links checked at build, Donate pinned).
   - The build-time checks in `scripts/`: secrets, contrast, uploads, guards, vendor, map, CMS config, copy, links, redirects, overflow, focus, motion, dates, axe, edges, headings, and words.
   - `scripts/release.mjs`, `robots.txt.ts`, and the `vercel.json` headers and CSP.
   - Read its `HANDOFF.md`, `docs/design-review.md`, and `docs/security-review.md` so you start with its fixes already in.
   - Don't copy any of its look, words, or component designs.

## What to build

An Astro site in `sites/lapuente/`, next to the existing `docs/`, `concepts/`, and `gallery/`, which stay as they are. Static output, Vercel, Node 24, pnpm 10.28.2 (`packageManager`), every dependency pinned exactly, and a committed lockfile.

### Pages and paths

`docs/url-map.csv` lists the 38 sitemap paths, all `kept`. Build every one at its old path with its own words from the crawl, tightened and arranged, never invented.

- Webflow serves these paths with no trailing slash, so the new site answers each exact old path with 200 and no redirect. Pick the Astro and Vercel settings that do that, and make sure the trailing-slash form isn't a chain either.
- If you merge two pages (for example the thin `/volunteer-and-careers` landing page), the old path gets one 301 to the specific page that replaces it, never to the home page. Record it in the map with a reason.
- Keep the map and the config in sync, with one hop and no chains.
- The event pages (`/event/...`) stay at their paths. Past events say they've passed, in the CMS, by date. They aren't deleted.
- `/about-us/who-we-are` carries the six-decade timeline in reading order, as text, not tabs that hide content.

Header: the concept's nav (Get help, Programs, Volunteer, Our story), the Shelter phone, and the solid red Donate. On phones, Get help and Donate stay visible in the header, and every page has a large tappable Shelter phone number.

The **Get help** page (Gemini's plan: "Get help by need") is new and comes only from program-page words. It groups the urgent needs (a bed or a meal, food, rent and utilities, street outreach) with each phone, address, hours, and eligibility as the program pages state them. Give it a path that doesn't collide with an old one (for example `/get-help`), and link it from the header and the first screen.

The **Food Bank** page lists every pantry town and its schedule from the crawl, as a plain readable list ahead of any map.

### Forms and outside services (brief section 8)

On the demo hosts, nothing posts anywhere and nothing embeds a live third-party form. Link out to La Puente's own page or form instead. Record in `HANDOFF.md` what each one becomes on their own domain. The Day 11 lesson: demo forms must never reach real lists.

- **Donate:** `/donate` keeps its words, the tax-credit facts, and Gemini's gift band. The one solid Donate button links out to the LGL donation form. Use the exact LGL form URL from `_links.json` or the crawl, pinned in `link-hosts.json`. If only an embed script is recorded, link to the live `https://www.lapuentehome.org/donate` and say so. Colorado Gives is a text link. The event pages' LGL gift-fund forms are text links too.
- **JotForm** (Book a Tour, Presentations, the AmeriCorps application, Apply to another host site, and the newsletter), **Webflow forms** (Crisis Prevention request for assistance, Voice of La Puente), and **Google Forms** (the volunteer application, Christmas Party volunteer interest, and Thanksgiving meal interest) become clear links to the org's own form. The Crisis Prevention request must still be easy to find from the Get help page.
- **The newsletter PDFs on Google Drive** become a plain list on Voice of La Puente, managed in the CMS.
- **Amazon wish lists, Indeed jobs, City Market, the tax-credit pages, CDHS eligibility, social accounts, and the RAD YouTube video** stay outside links, each listed in `HANDOFF.md`. Use a click-to-load facade on `youtube-nocookie.com` for the video, and set the CSP to match.

### Facts that conflict

Don't pick a side on the org's behalf. List each in `HANDOFF.md` under "Suggested edits":

- The Alamosa Food Bank's "M-F: 12am - 4pm" (header) against "Monday–Friday, 12pm–4pm" (pantry list). Show the pantry list's wording.
- The ReThreads hours, which differ between the top box and the FAQ. Show both as the page does, or the one the page leads with, and list the conflict.
- The typos in brief section 7, item 8. Quote as written where verbatim, and list them.

### CMS (Decap, git-based)

Put in the CMS what staff change during the year:
- events, which hide or mark as past by date automatically with no rebuild, as Day 14 does
- program hours, phones, and addresses
- the pantry schedule
- the home page's copy
- the gift amounts
- the newsletter list
- leadership and staff contacts
- the event strip

Sign-in stays off on the demo hosts.

### Design rules that are easy to miss

**Grid and contrast**
- One container and one twelve-column grid for every section on every page, with edges checked at 1440, 1280, 1024, 768, and 390. No lonely headings over empty space.
- Role tokens. `scripts/contrast.mjs` declares every text and UI pair and fails the build below 4.5:1 for text or 3:1 for UI.
- Gold carries brown text only. Pesto text bands use the dark pesto `#525825`.
- Check simulated color vision, forced colors, and `prefers-contrast`.

**Readers**
- People in crisis, on phones, sometimes reading in Spanish. Body type is at least 18 px on phones, tap targets at least 48 px, and phone numbers use tabular numerals and are `tel:` links.
- No thin gray text, no tiny caps, and no meaning carried by color alone.

**Motion**
- Only GPT's two (the sun and the stems), CSS only, behind `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`.
- Put `animation-timeline` in its own more specific rule after any shorthand (Lightning CSS folds it otherwise).
- Use `overflow: clip`, never `hidden`, around a `view()` animation.
- `scripts/check-motion.mjs` proves both reach their end and stay still with reduced motion.

**Content and dignity**
- The banned-pattern list in `BUILD_STANDARD.md` applies to every page.
- The home page stays under about 450 visible words.
- Follow `docs/photos.md`, "Names and dignity": no names on photos, no quote beside a portrait, no text or illustration over faces, encampment photos off the home page, and never the photos it lists as excluded.
- The anonymous client quotes stay attributed by role only, as the site does.

**Writing**
- Oxford commas, and no em dashes or spaced en dashes.
- La Puente's own words stay as they wrote them. Suggested corrections go in `HANDOFF.md` under "Suggested edits."
- One live-site line, "Compassion isn't just a value here ...", has an em dash in it. Cut around it or don't use it.

### Demo requirements

- **Noindex everywhere:** the robots meta tag on every page, and `X-Robots-Tag: noindex, nofollow` on every route and host.
- **"About this preview" on every page:**
  - It says this is a volunteer-built concept, not the official site.
  - The repo link: `https://github.com/rolln-ai/elf/tree/t3/day-15-lapuente/sites/lapuente` until it merges to main.
  - The first-person offer to help, with haydn@rolln.ai.
  - The series link to https://elf.rolln.ai/ ("See the other Colorado nonprofit sites in this series.").
- **SEO and sharing:**
  - Unique titles and descriptions, canonical URLs, a sitemap, and `robots.txt`.
  - Organization structured data (NGO) that matches the visible content.
  - Custom Open Graph images (1200x630) from the org's own photos, with real faces and no text over them.
  - Favicons from the logo's house.
- **Speed:** responsive images (AVIF/WebP), self-hosted fonts, and no blocking scripts. Aim for mobile Lighthouse 90+.
- **No analytics or trackers** of any kind.

## Deploy

The Vercel project is `elf-lapuente` (team rolln, Git-disconnected). It's already attached to `https://lapuente.elf.rolln.ai/`, with DNS and a certificate in place.

- It currently serves the concept gallery. The gallery has moved to its own project (`elf-lapuente-concepts`, https://elf-lapuente-concepts.vercel.app/), so your site replaces it on `elf-lapuente`.
- `sites/lapuente/gallery/.vercel/` now points at `elf-lapuente-concepts`. Don't deploy from `gallery/`.
- In `sites/lapuente/`, run `vercel link --yes --project elf-lapuente --scope rolln` **before** any `vercel pull` (Day 12 lesson).
- Deploy with the release-script pattern (`vercel build --prod`, then `vercel deploy --prebuilt --prod`) from a clean, pushed tree.
- Keep `.vercel/` and any pulled `.env` files gitignored and never committed.
- After each deploy:
  - Check that both `https://lapuente.elf.rolln.ai/` and `https://elf-lapuente.vercel.app/` return 200 with the `X-Robots-Tag` header.
  - Run the redirect check against the live host, and commit its result as `docs/redirect-check.md`.

## Deliverables

- The site, building cleanly with every check passing (`pnpm build`), deployed to `elf-lapuente`.
- `HANDOFF.md`, covering:
  - how to run, edit, deploy, and maintain the site
  - how to own the CMS and auth
  - how to remove noindex at cutover
  - the forms, embeds, and outside links, and what each became
  - suggested edits
  - the brand rationale: type, color, layout, and motion, which part came from which concept, and the style-board idea it borrows, if any
- `README.md`, `docs/redirect-check.md`, and an updated `docs/url-map.csv`.
- Don't write `docs/design-review.md` or `docs/security-review.md`. Separate review threads write those later.
- Screenshots for your own checking go in a scratch folder, not the repo.

## House rules

- No outreach of any kind: no email, no posts, and no form submissions to the live site.
- No merging, no PRs, and no hub changes: nothing under `src/` at the repo root, and no day file. Don't touch lapuentehome.org's domain or DNS.
- Run screenshots and browser checks in the foreground with a timeout, never as a background job you wait on.
- Work on a branch `t3/day-15-lapuente-build` started from `t3/day-15-lapuente`. Commit as you go, and push.
- Deploy a first preview as soon as the home page and header are solid, so Haydn can look early. Then keep deploying as the inner pages land.

## Finish

End your final message with:
- the branch and last commit SHA
- the live URLs
- every page path and its status
- the `pnpm build` result and the redirect check result
- what's in the CMS
- the forms and embeds, and what each became
- anything you couldn't finish
- the judgment calls you made
