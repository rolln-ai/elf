# Day 17 build task: El Sistema Colorado, full site

This is the brief for the build thread (`Elf Day: elsistema build`). It is self-contained. Work alone: no subagents and no questions. Make sensible calls and write them down in `HANDOFF.md`.

## The decision

On Dec 17, 2026, Haydn asked to "build Fable's concept with Opus's instrument stage." This is a blend. Name each part, and don't carry anything else across (Day 15 lesson).

### From `concepts/fable/` ("Three Hundred Strokes", Claude Fable 5.2): everything else

The base is Fable's concept. Its source is `index.html`, `styles.css`, `main.js`, `README.md`, `assets/`, `fonts/`, and `tools/strokes.mjs`, and its screenshots are in `screens/`. Port it, and don't redesign it. Keep:

- **The idea:** the page is ESC's black student T-shirt, and the shirt's burst of hand-painted strokes around the logo's violin is the site's own mark.
- **The first screen:** the kids in ESC shirts span the top, with the headline below them on black at every width, so no text touches a face. The interest form is the one solid button in the first screen's copy, with "Formulario de interés" beside it.
- **The header and phone dock:** the white logo, the compact nav, Enroll as a text link, and Donate as the one solid button (crimson), reachable at every scroll position on phones.
- **The 300 strokes:** around "We currently serve over 300 students from all across Denver every week." Exactly 300 strokes on wide screens and on phones, drawn by `tools/strokes.mjs`, which throws if the count is off. They light one at a time from the inner ring out as the section scrolls through.
- **The system:**
  - Poppins only, self-hosted with its OFL text, at weights 400, 600, and 800, never 300.
  - The ground tokens (`--ground`, `--ink`, `--head`, `--act`, `--act-ink`, `--rule`, `--focus`) and the color jobs and contrast table in Fable's README: black, white, indigo, gold, teal, and crimson. Mint isn't used.
  - The twelve-column grid with its shared split at column 8.
- **The sections, in Fable's order:** After School and Ensemble Classes on white, the 300 on black, Early Childhood Music on teal, Upcoming Events on black, Make a Difference on crimson, and Volunteering on gold.
- **Fable's inner-page plan** in its README, "Inner pages," is the starting point for the rest of the site.

### From `concepts/opus/` ("Bigger Than They Are", Claude Opus 5.5): the instrument stage only

- **The four instruments a child can choose** ("Violin, Viola, Cello, Bass"), drawn at their true relative sizes by `tools/instruments.mjs` (`assets/violin.svg`, `viola.svg`, `cello.svg`, and `bass.svg`) in the logo's style, a black neck, pegs, and scroll over one flat body color. Each has its name on the stage in text.
- **Where:** a full-bleed black stage at the foot of Fable's "The Afterschool Music Program" block on the home page, before Ensemble Classes. The program text sits in the space the small instruments leave, and the cello and bass rise beside it, as in Opus's layout. On phones the four stand side by side under the text. Fit it to Fable's grid and the column 8 split, not Opus's 1280 container.
- **The motion:** as the stage scrolls into view, each instrument stands up off the floor about its foot, violin first and bass last, on a named view timeline. They swing away from the text, so nothing crosses a paragraph, and the names never move. With reduced motion or no timeline support, they simply stand.
- **On black:** the bass's indigo body is only 2.52:1 against black, so it would vanish on Fable's ground. Give each body an edge or a lighter tint that holds at least 3:1 against black, and keep the body colors from the logo (violin crimson, viola gold, cello teal, bass indigo). Check the cello's teal against the stage too.
- **Inner pages:** the same stage component at the top of After School Music, and on the Instrument Donation page beside ESC's words about the instruments they need. Nowhere else.

**Nothing else from Opus comes across:** not its paper ground, its indigo hero patch, its cello-section hero photo, its mint, its "stage lights come up" concert photo, its gold "join" buttons, or its section order.

### Motion for the whole site

Haydn's standing preference is one meaningful scroll-tied motion per idea, cleaned up, and never everywhere. The site has exactly two:

1. **The 300 strokes light up** (Fable).
2. **The instruments stand up** (Opus).

Fable's first motion, the burst spreading outward as you scroll off the first screen, is dropped. The burst in the first screen stays as a still print. Write this call in `HANDOFF.md` so Haydn can ask for it back. Then:

- Each motion is CSS only, behind `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`.
- Put `animation-timeline` in its own more specific rule after any shorthand (Lightning CSS folds it otherwise).
- Use `overflow: clip`, never `hidden`, around a `view()` animation.
- No load animation, no button lift, no smooth scroll, and no hover motion beyond color.
- Keep the burst rare, as Fable said: the home page, After School Music, Early Childhood Music, and the 404 page.
- `scripts/check-motion.mjs` proves that all 300 strokes reach lit and all four instruments reach upright, that both show finished with reduced motion, and that nothing else on the site animates.

### Fix what the concept round found

- **Headings and labels come only from ESC's site** (Day 15 lesson). Fable wrote its own labels: "Who," "When," "Instruments," "Attendance," "Enroll," "Interested preschools," and "Watch the film."
  - Replace each with ESC's own words or the program's name wherever the crawl has one.
  - Keep Enroll only as the header link, because the brief names it as the top action for parents. List it, and any other label you can't source, in `docs/labels-ok.txt` with a reason.
- **The cutouts.** Fable removed the background from two photos. In `girl.webp` it also cut out a second child at the photo's edge.
  - Haydn hasn't approved changing who is in a photo. Don't remove any person: use the paper-violin photo whole, or cropped as a rectangle, with no one removed.
  - The background-removed kids-in-shirts hero may stay, since faces, clothes, and instruments are unchanged. Record both calls in `HANDOFF.md`.
- **"We currently serve over 300 students"** drops ESC's opening "In 2026." Keep that cut, and list it in "Suggested edits" so ESC confirms the number each year.
- **Home page under about 450 visible words.** Fable's concept is about 350, and the stage adds four names.

## Read first

1. All of `concepts/fable/` and, from `concepts/opus/`, `README.md`, the stage's markup and CSS in `index.html` and `styles.css`, `tools/instruments.mjs`, and the four SVGs.
2. `docs/brief.md`, all of it: facts with sources, contacts, brand, what's broken (section 7), and the forms and embeds inventory (section 8).
3. `docs/photos.md`, especially "Names and dignity."
4. The photos in `docs/photos/`, with the logos in `docs/photos/brand/`.
5. `docs/url-map.csv`.
6. The crawl in `docs/crawl/`: 270 pages as Markdown, plus `_index.json`, `_images.json`, `_links.json`, and `_sitemap.json`. Collapsed accordion text (the history panels and the "Click for Bio" staff bios) may be thin in the Markdown. Brief section 4 has the history panels from the raw HTML. If a bio is missing, say so in `HANDOFF.md` rather than inventing it.
7. `BUILD_STANDARD.md` and `docs/LESSONS_LEARNED.md` at the repo root, all of both, especially Days 8 and 11 to 16.
8. `docs/science-led-design.md` at the repo root.
9. The Day 16 site, `sites/rmrp/`, the most recent finished build. Read its `HANDOFF.md`, `docs/design-review.md`, `docs/security-review.md`, `docs/build-task.md`, and `docs/fix-task.md`, so you start with their fixes already in. Reuse its project skeleton where it fits, but none of its look, words, or component designs:
   - Astro with exact pinned versions.
   - Decap CMS vendored under `public/admin/decap/`, with the GitHub OAuth functions switched off on demo hosts.
   - `src/lib/links.ts` and `link-hosts.json`: editor links are checked at build, and Donate is pinned.
   - The build-time checks in `scripts/`: secrets, contrast, uploads, guards, vendor, map, CMS config, copy (page text against the crawl, Day 16), labels, words, and links.
   - The browser checks: axe, edges, headings, overflow, focus, call (here, Donate and Enroll in reach), right, type, overlap, motion, dates, and redirects.
   - `scripts/finalize-output.mjs` with `routing.json`, `scripts/release.mjs`, `robots.txt.ts`, and the headers and CSP.
   - Make the owner's `pnpm build` write the redirect and 410 routes itself, not only the release script (Day 16 lesson).

Use only ESC's words and facts from these files.

**Images are the one exception to "don't fetch."** Staff, board, faculty, stories, and program pages may need more photos than the 58 in `docs/photos/`. You may download image files that `docs/crawl/_images.json` lists, from `https://images.squarespace-cdn.com/` only:

- Plain GET requests, a few at a time. Add `?format=1500w` or `?format=2500w` for a usable size.
- Save them under the site's own assets, resized and converted to AVIF or WebP.
- Never hotlink them.
- Keep each image's alt text from `_images.json`, or write a plain description when ESC has none.
- Don't fetch pages, and don't submit anything.

If anything else is missing, say so in `HANDOFF.md` rather than fetching or inventing it.

## What to build

An Astro site in `sites/elsistema/`, next to the existing `docs/`, `concepts/`, `gallery/`, `scripts/`, and `usage-concepts.json`, which stay as they are. Static output on Vercel, Node 24, and pnpm 10.28.2 (`packageManager`). Pin every dependency exactly and commit the lockfile.

### Pages and paths (276 old paths in `docs/url-map.csv`)

Every row says `kept` today. That's a placeholder from the crawl, not a decision. Give every row a final status: `kept`, `301` to one specific page, or `410` with a reason. Keep the map and the config in sync. Each redirect is one hop with no chains, and nothing redirects to the home page.

Squarespace serves these paths with no trailing slash, for example `/after-school-music`. Each exact old path must return 200 with no redirect, so pick the Astro and Vercel output settings that do that (for example `trailingSlash: 'never'` with file output, or clean URLs). The slashed form takes one hop at most.

- **Every real page and the home page:** build each one at its old path with its own words from the crawl, tightened and arranged, never invented.
- **Leftover and unclear pages** (brief section 7):
  - `/new-page` is Community Partners, and `/new-page-1` is Partner Preschools. Give each a clear path and 301 the old one to it, or keep it at its old path if that's cleaner. Either way, write the call down.
  - `/teachers-1` is Faculty.
  - `/old-calendar` is "What's Happening at ESC."
  - Merge `/contact-us` and `/contact-esc` into one Contact page, with one 301.
  - Pages with a `-1` or `-1-1` duplicate (`/partners-1`, `/stories-1`, `/media-1`, `/media-1-1`, `/early-childhood-music-1`, and any others) each take one 301 to the page that replaces them, or a 410 if they are empty.
- **Template placeholders:** `/ta-calendar` and its five "Event One" to "Event Five" pages, and `/esc-board-portal-copy` (Squarespace's sample images and Latin filler), are 410, each with a reason.
- **The 225 `/concerts-events/...` pages** are a Squarespace events collection. About 30 are near-duplicate "Neighborhood Early Childhood Education Class" entries.
  - Events still to come go in the CMS and show on the Calendar and the home page.
  - Past events with words worth keeping (concerts, festivals, and the Red Rocks performance) may stay at their paths as a dated archive. Old events that are only a date and a title are 410 ("event ended; no archive").
  - The collection index, `/concerts-events`, stays the Calendar at its old path.
  - Never send them all to the Calendar or the home page. A 301 must go to the one page with the same content.
- **The store** (`/store` and five sponsorship products from the 2025 gala): the gala is past. Keep the sponsorship words on a page if ESC still offers them, or 410 the product pages with the reason. Nothing on the demo takes payment.
- **`/resonance`** (Eventbrite, April 26, 2024): past. Keep it as an archive page with its date, or 410 it with the reason.
- **`/cgd`** (Colorado Gives Day): its "matches are LIVE through December 8th, 2026!" line is past. Keep the page's lasting words, drop the dated claim, and list the change in "Suggested edits."
- **`/s/ESC-Annual-Board-Commitment.pdf`:** serve it at the same path. It's ESC's own document, already linked from `/board-application`. Fetch it once with a plain GET from the live site's `/s/` path, since it's a document and not a page, and record that in `HANDOFF.md`.

**Phones:** Donate and Enroll stay in reach at every scroll position (Fable's dock), and the interest form in both languages is never more than one tap from the home page.

### Forms and outside services (brief section 8)

On the demo hosts, nothing posts anywhere and nothing embeds a live third-party form. Link out to ESC's own page or form instead, and record in `HANDOFF.md` what each one becomes on ESC's own domain. Demo forms must never reach real lists (Day 11).

- **Donate:** one destination for every Donate button, the Zeffy annual giving form, pinned in `link-hosts.json`. The live site uses three (brief section 7); list that change.
  - The Zeffy org page and Colorado Gives become text links where ESC's words mention them.
  - The giving circles are a full list on Donate, with the monthly options first.
- **Instrument Donation** is its own page, not "Donate." It's the Squarespace form at `/donate`, so the old path keeps the instrument-donation page. The page links out to ESC's live form.
- **Google Forms** (after-school interest in English and in Spanish, preschool partner interest, and family class registration) become clear links.
  - Mark the Spanish link `lang="es"` and keep ESC's Spanish words.
  - The Spanish form is a Google Forms `/edit` link. Link it as given, and put the `/viewform` fix first in "Suggested edits."
- **The other Squarespace forms** (`/volunteer`, `/contact-us`, and `/board-application`) become pages with their words, and each links out to ESC's live form on the demo. In `HANDOFF.md`, say what each needs on their domain, such as a form service they own.
- **The Zeffy newsletter form** becomes a link.
- **YouTube** (the home page and `/early-childhood-music` videos, and the Red Rocks film): links with a plain label, not embeds. Use a click-to-load facade only if you keep an embed, and say why.
- **FlipHTML5 annual reports** (FY26 and 2025): plain links in one list, managed in the CMS.
- **The partner logo carousel** becomes a static, readable list (no marquee).
- **The Colorado Gives Day pop-up** is gone. No pop-ups of any kind.
- Add no analytics or trackers of any kind.

### Facts that conflict or date

Don't pick a side on ESC's behalf. List each in `HANDOFF.md` under "Suggested edits," together with the typos in Fable's and Opus's READMEs:

- "Yo Yo Ma" (verbatim on ESC's page, though usually written "Yo-Yo Ma")
- "after school," "afterschool," and "After School"
- "free and low cost"
- "giving Monthly"
- "3-18" against "3–18"
- the dated "In 2026" student count

Quote each as written where the text is verbatim.

### CMS (Decap, git-based)

Put in the CMS what staff change during the year:

- events and class dates, which hide by date automatically with no rebuild, as Days 14 to 16 do
- the home page's copy
- program pages (After School, the ensembles, Early Childhood, and Summer)
- staff, board, and faculty, with photos and bios
- partners and partner preschools
- stories
- giving circles
- the four interest and registration form links
- the annual reports and newsletter links
- contacts and hours

Sign-in stays off on the demo hosts.

### Design rules that are easy to miss

**Grid and contrast**
- One container and one twelve-column grid for every section on every page, Fable's. Check edges at 1440, 1280, 1024, 768, and 390.
- Role tokens with one job per color. `scripts/contrast.mjs` declares every text and UI pair and fails the build below 4.5:1 for text or 3:1 for UI.
- Gold and teal never carry white text. Indigo on black and crimson text on black fail, so don't use either pair for text.
- Check simulated color vision, forced colors, and `prefers-contrast`.

**Readers**
- Parents (many on phones, some reading in Spanish), donors, and volunteers.
- Body type is at least 18 px on phones, and tap targets are at least 48 px.
- Phone numbers use tabular numerals and `tel:` links.
- No thin gray text, and no Poppins 300 anywhere.

**Inner pages**
- Inner pages hold the home page's type scale, grid, palette, and spacing (Day 13).
- Body text has one measure of about 60 to 75 characters, and no heading sits alone in a narrow column over empty space (Day 14).
- Staff and faculty bios are open on the page, not behind accordions.
- Give the staff, board, faculty, and partner indexes a layout of their own drawn from the shirt and the stage, not rows of equal cards.

**Faces and art**
- Faces stay clear of text, strokes, and instruments at every width.
- On phones, the photo comes first and the copy follows on a solid ground.
- Add a check that no drawing (the burst, the 300, or the stage) covers content, on the 404 page too (Day 15).

**Content and dignity**
- Follow `docs/photos.md`, "Names and dignity." No child is named unless ESC names them with that photo (Luna and Anthony on Stories, exactly as ESC pairs them).
- Quotes are never set beside a photo of someone else.
- The banned-pattern list in `BUILD_STANDARD.md` applies to every page.

**Writing**
- Oxford commas, and no em dashes or spaced en dashes, including in alt text, meta, and data files.
- Fail the build on any em dash or spaced en dash in the output (the copy check).
- ESC's own words stay as they wrote them, and `copy-check` compares page text against the crawl from the start (Day 16).
- Where ESC's text uses " - " or " – " as a dash, set it as a colon or as two lines, and list the change.

### Demo requirements

- **Noindex everywhere:** the robots meta tag on every page, and `X-Robots-Tag: noindex, nofollow` on every route and host.
- **"About this preview" on every page:**
  - It says this is a volunteer-built concept, not El Sistema Colorado's official site.
  - The repo link, `https://github.com/rolln-ai/elf/tree/t3/day-17-elsistema/sites/elsistema`, until the site merges to main.
  - The first-person offer to help, with haydn@rolln.ai.
  - The series link to https://elf.rolln.ai/ ("See the other Colorado nonprofit sites in this series.").
- **SEO and sharing:**
  - Unique titles and descriptions, canonical URLs, a sitemap, and `robots.txt`.
  - NGO structured data that matches the visible content.
  - Custom Open Graph images (1200x630) from ESC's own photos, with kids and instruments and no text over faces.
  - Favicons from the logo.
- **Speed:** responsive images (AVIF/WebP), self-hosted fonts, and no blocking scripts. Aim for mobile Lighthouse 90+. Keep the 300 strokes' inline SVG light.
- **Safety:** fail the build on auto-login or session-token URLs (Day 14).

## Deploy

The Vercel project is `elf-elsistema` (team rolln, Git-disconnected). It's already attached to `https://elsistema.elf.rolln.ai/`, with DNS and a certificate in place.

- It still serves the old concept gallery. The gallery has moved to its own project, `elf-elsistema-concepts` (https://elf-elsistema-concepts.vercel.app/), so your site replaces it on `elf-elsistema`.
- `sites/elsistema/gallery/.vercel/` points at `elf-elsistema-concepts`. Don't deploy from `gallery/`.
- In `sites/elsistema/`, run `vercel link --yes --project elf-elsistema --scope rolln` **before** any `vercel pull`. Then run `vercel pull --yes --environment production --scope rolln` (Days 12 and 15).
- Deploy with the release-script pattern (`vercel build --prod`, then `vercel deploy --prebuilt --prod --scope rolln`) from a clean, pushed tree.
- Keep `.vercel/` and any pulled `.env` files gitignored, never committed.
- After each deploy:
  - Check that both `https://elsistema.elf.rolln.ai/` and `https://elf-elsistema.vercel.app/` return 200 with the `X-Robots-Tag` header.
  - Run the redirect check over every row against the live host, and commit its result as `docs/redirect-check.md`.

## Deliverables

- The site, building cleanly with every check passing (`pnpm build`), and deployed to `elf-elsistema`.
- `HANDOFF.md`, covering:
  - how to run, edit, deploy, and maintain the site
  - how to own the CMS and auth
  - how to remove noindex at cutover
  - the forms, embeds, and outside links, and what each became
  - the suggested edits
  - the brand rationale: type, color, layout, and motion, tied to ESC, with which part came from Fable and which from Opus, and the style-board idea it borrows, if any
- `README.md`, `docs/redirect-check.md`, and the final `docs/url-map.csv`.
- Don't write `docs/design-review.md` or `docs/security-review.md`. Separate review threads write those later.
- Screenshots for your own checking go in a scratch folder, not the repo.

## House rules

- No outreach of any kind: no email, no posts, and no form submissions to the live site.
- No merging, no PRs, and no hub changes: nothing under `src/` at the repo root, and no day file.
- Don't touch elsistemacolorado.org's domain or DNS.
- Run screenshots and browser checks in the foreground with a timeout, never as a background job you wait on.
- Work on a branch `t3/day-17-elsistema-build`, started from `t3/day-17-elsistema`. Commit as you go, and push.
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
