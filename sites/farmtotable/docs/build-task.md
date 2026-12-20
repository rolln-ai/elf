# Day 20 build task: Colorado Farm to Table, full site

This is the brief for the build thread (`Elf Day: farmtotable build`). It's self-contained. Work alone, with no subagents and no questions. Make sensible calls and record them in `HANDOFF.md`.

## The decision

On Dec 20, 2026, Haydn looked at the eight concepts (https://elf-farmtotable-concepts.vercel.app/). He chose GPT's round-two concept, "The Harvest Print" (`concepts/gpt-alt/`), and said: "Go with the harvest print, built it out fully."

Build that concept as the full site. Port it; don't redesign it. Haydn's standing feedback (Days 11 to 18, in `docs/LESSONS_LEARNED.md`, plus Day 19's `sites/greccio/`) names two failure modes:

- **Layering extra motifs reads as "messy and ai sloppy."** Add no motif, ornament, eyebrow label, icon, or color band the concept doesn't already have. Nothing comes in from the other seven concepts: no giant "Grow More." chapters (that's Opus's "More"), no word-sized photos in headlines (that's Fable's), no cutouts, no ledger rules, and no hearts.
- **Stripping a page to plain editorial reads as "plain and boring."** Keep the poster at full strength wherever the concept's language belongs: corn-yellow stock, monumental Anton capitals running the full width of a photograph, Red Dirt for the tractor, ink for volunteering, and the halftone printing pass.

### What to keep from `concepts/gpt-alt/`

The source is `index.html`, `print.css`, `menu.js`, `README.md`, `concept.json`, `assets/` (fonts with their OFL licenses, photos, seal), and `screens/` (with `shoot.mjs`). The README is the spec. Keep:

- **The idea:** CFTT's own page title, "Growing Healthy Food for Coloradans in Need," fills a corn-yellow poster in two lines of monumental type, with the whole width of the Salida broccoli harvest between them. Farther down, a halftone impression gives way to full color on the old red tractor and the crew's trays of seedlings.
- **The first screen:**
  - The poster: "GROWING HEALTHY FOOD," then the full-width harvest photo (`broccoli-harvest-snowy-peak.jpg`), then "FOR COLORADANS IN NEED."
  - The one-sentence intro, with the "A tractor for T.J." text link and the "Watch video" link to CFTT's own YouTube video (a link, never an embed).
  - On phones, the harvest first and the type below it. No text over faces at any width.
- **The header:**
  - The seal and the name.
  - About, Our impact, Partners, and Contact.
  - Volunteer as the text link and Donate as the one solid button.
  - The compact menu from `menu.js`, with Escape and focus return.
- **The sections, in the concept's order and styles:**
  - The tractor appeal on Red Dirt, with the photo and the halftone pass.
  - Our impact on paper.
  - How to volunteer on ink, with the corn title and the transplanter photo.
  - The closing tagline "Grow More. Give More. Feed More." on corn, above the footer.
- **The system:**
  - Anton for the poster display, Wix Madefor Display for the name, navigation, questions, and actions, and Wix Madefor Text for prose. All self-hosted with their SIL OFL licenses, as the concept ships them.
  - The five role tokens and contrast table in the README: corn, ink, paper, dirt, and action. One job each. Yellow and orange never carry white type.
  - The concept's twelve-column grid in one container: 1,560 px maximum, 4vw outer margins with an 18 px minimum, and 16 to 32 px gutters. Story rows are six columns of photo and five of copy.
  - Body copy at 18 px on phones and 19 to 20 px on desktop, with a 65ch measure.

### Motion for the whole site

Haydn wants one meaningful scroll-tied motion per idea, cleaned up and never everywhere (memory: motion cleaned up, not everywhere). The site has exactly the concept's one, and nothing else moves:

- **The second printing pass:** a five-pixel dot pattern over a monochrome copy of the same crop recedes from the bottom up as the photo comes into view, so the color "prints" in. Use it only on the tractor photo and the transplanter photo on the home page. Inner pages may use it on at most two more photos: one on the tractor campaign page and one on the volunteer page. Nowhere else.

Rules:

- CSS only, behind `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. With reduced motion, no support, or forced colors, readers get the finished color photo.
- Put `animation-timeline` in its own, more specific rule after any shorthand, because Lightning CSS folds it otherwise.
- Use `overflow: clip`, never `hidden`, around a `view()` animation.
- Both layers stay registered. The wheels, workers, faces, and type never move. Add no load animation, button lift, smooth scroll, or hover motion beyond color.
- `scripts/check-motion.mjs` proves three things:
  - each printing pass runs and ends fully in color;
  - each shows full color under reduced motion;
  - nothing else on the site animates.

### Where the poster goes

The corn poster with the split Anton headline is the home page's opening. Inner pages use the concept's quieter language:

- an Anton page title on corn, paper, dirt, or ink;
- one wide photo from CFTT's own archive;
- the six-and-five story rows;
- the corn tagline band before the footer.

The split headline around a photo may come back on at most two inner page heads (suggest Volunteer and the tractor campaign) so it stays the home page's moment. Don't invent a new device per page.

### Fix what the concept round left open

- **Headings, buttons, and labels come only from CFTT's site** (Day 15 lesson).
  - Check every one in the concept against `docs/crawl/`.
  - The concept's intro sentence ("Colorado Farm to Table grows vegetables in Salida and donates all its produce to food banks throughout Colorado.") combines two pages' wording. Replace it with one sentence CFTT wrote, cut but never reworded: brief section 2, option 2, shortened, is the safest.
  - Use CFTT's words or a page's own title wherever the crawl has one.
  - List anything you keep without a source in `docs/labels-ok.txt`, with a reason.
- **Donate goes two ways, as the concept has it.** Every "Donate" button goes to general giving, https://www.coloradogives.org/donate/ColoradoFarmtoTable. The tractor appeal's own button goes to the campaign, https://www.coloradogives.org/story/0w7lze. Pin both in `link-hosts.json`. Colorado Gives Day has passed, so drop "boosted by a $1M+ Incentive Fund" and every other expired match line. Keep the campaign's goal and T.J.'s reasons.
- **The tractor's model.** T.J.'s letter says "Massey 856." The tractor in `farmer-on-old-red-tractor.jpg` is badged International (Farmall). Keep "Massey 856" where it appears inside T.J.'s letter, word for word. Don't put a model number in any caption, alt text, or heading near that photo. List the mismatch under "Suggested edits." The man on the tractor stays unnamed.
- **The yellow-squash photo** (`volunteer-holding-yellow-squash.jpg`) is not used anywhere on the site: its T-shirt slogan reads at any size.
- **One count per fact.** Numbers disagree from page to page (brief section 4). Use the newest figure with its own page's words, in sentences, never in a stat strip. That means nine counties, 24 partners, about 100 volunteers, and 98,999 pounds in 2025. List each conflict.
- **Keep the home page under about 450 visible words** (the concept has about 300; count it with `scripts/words.mjs`).

## Read first

1. All of `concepts/gpt-alt/`, especially its README: the tables, "Extending the design," and the verification notes.
2. All of `docs/brief.md`:
   - facts with sources (section 4) and contacts (section 5);
   - brand (section 6) and what's broken (section 7);
   - the inventory of forms, embeds, and outside links (section 8);
   - pages (section 9).
3. `docs/photos.md`, especially "Names and dignity." The photos are in `docs/photos/` and `docs/photos/brand/`.
4. `docs/url-map.csv`: 132 old paths, every row proposed as `kept` at kickoff.
5. The crawl in `docs/crawl/`:
   - 133 pages as Markdown (`index.md` is the home page; posts are `post__<slug>.md`);
   - `_index.json`, `_images.json` (every image with size, alt, and page), `_links.json`, and `_sitemap.json`.
6. `BUILD_STANDARD.md` and `docs/LESSONS_LEARNED.md` at the repo root, all of both, especially Days 8 and 11 to 18.
7. `docs/science-led-design.md` at the repo root.
8. The Day 19 site, `sites/greccio/` (merged to `main` in #68), the most recent finished build.
   - Read its `HANDOFF.md`, `docs/build-task.md`, `docs/design-review.md`, `docs/security-review.md`, and `docs/fix-task.md`, so you start with their fixes already in.
   - Reuse its project skeleton where it fits, but none of its look, words, or component designs:
     - Astro with exact pinned versions, static output on Vercel.
     - Decap CMS vendored under `public/admin/decap/`, with the GitHub OAuth functions switched off on demo hosts.
     - `src/lib/links.ts` and `link-hosts.json`: editor links are checked at build.
     - The build-time checks in `scripts/`: secrets, contrast, uploads, guards, vendor, map, CMS config, copy (page text against the crawl), labels, words, and links.
     - The browser checks: axe, edges, headings, overflow, focus, call (here, Donate and Volunteer in reach), type, overlap, motion, dates, and redirects.
     - `scripts/finalize-output.mjs` with `routing.json`, `scripts/release.mjs`, `robots.txt.ts`, and the headers and CSP.
     - The owner's `pnpm build` writes the redirect and 410 routes itself, not only the release script (Day 16).

Use only CFTT's words and facts from these files.

**Images are one exception to "don't fetch."** Posts, the team page, partner pages, and Earth to Table need more images than the 53 in `docs/photos/`.
- You may download image files listed in `docs/crawl/_images.json` or `docs/photos/_photos.json`, from `https://static.wixstatic.com/media/` only.
- Make plain GET requests, a few at a time. Use the original, or `/v1/fit/w_2400,h_2400,q_90/`, for a usable size.
- Save them under the site's own assets, resized and converted to AVIF or WebP. Never hotlink.
- Keep each image's alt text from `_images.json` when it's a real description. Write a plain description when CFTT's alt is a file name.
- Never fetch the photos.md "Left out on purpose" list: Unsplash and Wix library stock, and photos with words baked in that the inventory sets aside. Partner logos may be fetched only for a partners page that already shows them.

**Documents are the other exception.** The annual-report PDFs (2022, 2023, and 2024), the Form 990 PDFs on /about, and the board application PDF may each be fetched once with a plain GET. Serve each at its same `/_files/ugd/...` path, or link out if a path can't be kept. Record each in `HANDOFF.md` with its SHA-256.

Don't fetch pages, and don't submit anything. If anything else is missing, say so in `HANDOFF.md` rather than fetching or inventing it.

## What to build

An Astro site in `sites/farmtotable/`, next to the existing `docs/`, `scripts/` (the kickoff's crawl and photo scripts: keep them, and put the site's scripts beside them), `concepts/`, `gallery/`, and `usage-concepts.json`, which stay as they are.

- Static output on Vercel, Node 24, and pnpm 10.28.2 (`packageManager`).
- Pin every dependency exactly and commit the lockfile.
- `gallery/` has its own `vercel.json` and `.vercel/` (linked to `elf-farmtotable-concepts`). Keep it out of the site's build and output.

### Pages and paths (132 old paths in `docs/url-map.csv`)

The map's statuses are proposals. Confirm or change each one. Every row ends as `kept`, a `301` to one specific page, or a `410` with a reason. Keep the map and the config in sync. Each redirect is one hop, and nothing redirects to the home page.

Wix serves these paths with no trailing slash (for example `/about`). Each exact old path must return 200 with no redirect (Days 18 and 19 used `trailingSlash: 'never'`). The slashed form takes one hop at most.

- **Core pages:** build each at its old path with its own words from the crawl, tightened and arranged, never invented. Start from the concept README's "Extending the design" table. The core pages are:
  - Home, About (history, vision, values, awards, annual reports, and 990s), Our Team, and Our Impact (`/impact`, rebuilt as sentences, not the stat strip).
  - Volunteer (`/volunteer`), the Spanish volunteer page, and Volunteer Openings (`/current-openings`).
  - The Colorado Gives and tractor pages (`/colorado-gives-day`, `/colorado-gives-2025`, `/colorado-gives-update`, and `/new-tractor`).
  - Members and Partners (Harvest Circle), Our Partners, Donations Appreciated, Contact, Newsletter Signup, Board Application, Equipment For Sale, and the Blog.
- **The blog (`/blog`) and every `/post/...` page** keep their titles, dates, authors where shown, text, and photos.
  - Each post's text stays CFTT's. Tighten only by cutting.
  - T.J.'s tractor letter is the campaign's heart. Keep it whole.
- **Blog categories (11) and tags (7):** keep each category at its path as a filtered list. Tags either keep their path as a list, or `301` to the one category with the same posts. Write down which.
- **Profiles (4 `/profile/...` paths):** `410` (Wix member profiles), unless one holds real content.
- **The one-off newsletter pages** (`/august-19-2023`, `/june-30-2023`, `/november-28-2023`, the recipes, "Creative Corner," "For the Love of Worms," committee pages, and the like):
  - Keep each at its path, with its own words, as an article in a "Newsletter articles" archive (`/newsletter-articles` already exists).
  - A page that is empty, a Wix template, or a stub with nothing of CFTT's own is `410` with a reason.
  - Never redirect one to the home page.
- **Stale pages:**
  - `/volunteers-needed-today` (a June 2023 shift list) and `/cftt-seeks-executive-director` (a filled job): keep each at its path with a plain dated note at the top that it's from that date, or `410` with a reason. Don't rewrite them as current.
  - The same goes for `/don-329861` (a PayPal button page): link out or `410`. Never post a form.
- **Equipment for sale** (`/equipment-for-sale`, `/for-sale`, and `/items`): keep the listing as written, with its prices and contact exactly as the page gives them. List under "Suggested edits" that CFTT should confirm the items are still for sale.
- **Events:** Earth to Table 2025 (June 5, 2025) and the 2025 gleaning day are past.
  - Build an events list from the CMS that hides past events by date with no rebuild, with an honest empty state.
  - Keep the 2025 recap at its path.
  - Don't invent a 2026 date.
  - Test with the browser clock moved forward, as Days 14 to 19 did.
- **Pop-ups:** none of any kind.

**Phones:** Donate and Volunteer stay in reach at every scroll position on every page.

### Forms and outside services (brief section 8)

On the demo hosts, nothing posts anywhere and nothing embeds a live third-party form, map, video, or feed. Link out to CFTT's own page or service instead, and record in `HANDOFF.md` what each one becomes on their own domain. Demo forms must never reach real lists (Day 11).

- **Donate:**
  - General giving and the tractor campaign, as above. Pin both in `link-hosts.json`.
  - The Colorado Gives widget on `/colorado-gives-day` becomes a link.
  - Harvest Circle links to the Colorado Gives organization page, as the live site does.
  - The mailing address for checks stays as written.
- **Volunteer sign-up:** ChaffeeVolunteers.org, https://www.chaffeevolunteers.org/agency/detail/?agency_id=121250, plus the email and phone the live pages give.
- **Newsletter signup** (a Mailchimp embed) and the **contact form**, the **board application form**, and the **Instagram feed** (`/gallery`) become links to CFTT's live pages or accounts. The Google Map and Facebook Like embeds become a plain map link and a Facebook link.
- **The YouTube video** is a link, not an embed.
- **Earth to Table tickets** (ticketbud, 2025) are past. Don't link a ticket page; the recap stays.
- **Social:** Facebook and Instagram in the footer.
- **No pop-ups, analytics, or trackers** of any kind.

### Legal text (word for word)

- The footer line on every page: "Colorado Farm To Table is a 501 (c)(3) non-profit recognized by the IRS. Federal Tax ID: 20-4006105."
- The mailing address, phone, and email exactly as the footer gives them.

The copy check covers these. Fail the build if any word changes.

### Facts that conflict or date

Don't pick a side on CFTT's behalf. List each in `HANDOFF.md` under "Suggested edits," quoting each as written where the text is verbatim:

- counties: 8 (/about) against nine (30 years post)
- founding and nonprofit status: 1996 and 2006, against "Since its inception in 2005" (Chamber post)
- cumulative pounds: "more than 2.6 million" against "nearly 2.8 million"
- food insecurity: "1 in 7" against "1 in 8"
- T.J. as "the second farmer in Colorado Farm to Table's 25-year history" (/team), against the 30-year anniversary
- the /volunteer page's "Since you've already signed up..." before sign-up
- Laurie Kari named on /current-openings after her retirement
- the Massey 856 in the letter against the International badge in the photo
- the three volunteer-site names (ChaffeeVolunteers.org, Volunteers in Action, and viachaffee.org)
- the copy slips in brief section 7: "CFFT," "much-need," "to continues its mission," "8:00-110:00 a.m," "Dan Mackenben," "T.J. McDaniels," and "Para espanol haga clic aqui"
- the equipment listing's currency

### CMS (Decap, git-based)

Put in the CMS what staff change during the year:

- the home page's copy, and the tractor campaign (goal, letter link, and button destination)
- posts and newsletter articles (title, date, category, tags, author, text, and images)
- events, with dates and end times; they hide by date with no rebuild
- volunteer info: the season, shift times, what to bring, the sign-up link, and the Spanish page
- team members (name, role, photo, and bio) and the board
- distribution partners and contributors
- giving: the gift sizes as CFTT wrote them, Harvest Circle, and the mailing address
- annual reports and 990s by year
- equipment for sale
- contacts and the footer

Sign-in stays off on the demo hosts.

### Design rules that are easy to miss

**Grid and contrast**
- Every section on every page uses one container and the concept's twelve-column grid. Check edges at 1440, 1280, 1024, 768, and 390.
- Role tokens get one job per color. `scripts/contrast.mjs` declares every text and UI pair and fails the build below 4.5:1 for text or 3:1 for UI. White never goes on corn or the action orange.
- Check simulated color vision, forced colors, and `prefers-contrast`.

**Readers**
- Readers are donors (first in December), volunteers in Chaffee County and visitors, neighbors, food banks and partners, and board applicants. In five seconds they must see that CFTT grows vegetables in Salida and gives them away, and how to give or volunteer.
- Body type is at least 18 px on phones, with nothing under 17 px. Tap targets are at least 48 px. Phone numbers use tabular numerals and `tel:` links. No thin gray text.
- There is no "get help" path: CFTT serves the public through partners. Don't invent one. Where the site says where the food goes, link the partner list.

**Inner pages**
- Inner pages hold the home page's type scale, grid, palette, and spacing (Day 13).
- Body text keeps one measure, about 60 to 75 characters. No heading sits alone in a narrow column over empty space (Day 14).
- Give the blog, the team, the partners, and the impact page layouts of their own, drawn from the concept's story rows and poster type, not rows of equal cards.
- Anton stays display-only: page titles and the tagline, never body or labels.

**Faces and photos**
- Faces stay clear of text and the halftone at every width.
- On phones, the photo comes first and the copy follows on a solid ground.
- Add a check that no overlay covers content, on the 404 page too (Day 15).
- Don't put a bright full-bleed photo band right under a dark band without a step between them (Day 17 memory: no harsh hero transitions). The corn poster over the photo is the concept's own and stays.

**Content and dignity**
- Follow `docs/photos.md`, "Names and dignity":
  - Recipients are never shown or implied.
  - Name people only where CFTT names them.
  - Never set a quote beside a photo of someone else. T.J.'s quotes may sit beside T.J.'s photos.
- Laurie Kari is shown as retired, never as the current director. Kelly Church is Executive Director.
- The banned-pattern list in `BUILD_STANDARD.md` applies to every page.
- Lead with people where the archive allows.

**Writing**
- Use Oxford commas, and no em dashes or spaced en dashes, including in alt text, meta, and data files. Fail the build on any em dash or spaced en dash in the output.
  - The exceptions are CFTT's own verbatim quotes that contain one, such as the /about line "zucchini—grown exclusively for the hungry." List each kept dash in `docs/copy-check-ok.txt`, and keep the build check exact about them.
- CFTT's own words stay as they wrote them. `copy-check` compares page text against the crawl from the start (Day 16). Builders "fix" typos even when told not to; don't.
- Wix headings in all caps may be set in sentence case without changing a word (Day 14). List them in `docs/copy-changes.md`.
- Where CFTT's text uses " - " as a dash, set it as "to," a colon, or two lines, and list the change.

### Demo requirements

- **Noindex everywhere:** the robots meta tag on every page, and `X-Robots-Tag: noindex, nofollow` on every route and host, including redirects, 410s, and the 404.
- **"About this preview" on every page:**
  - It says this is a volunteer-built concept, not Colorado Farm to Table's official site.
  - It links the repo, `https://github.com/rolln-ai/elf/tree/t3/day-20-farmtotable/sites/farmtotable`, until the site merges to main.
  - It makes the first-person offer to help, with haydn@rolln.ai.
  - It links the series, https://elf.rolln.ai/ ("See the other Colorado nonprofit sites in this series.").
- **SEO and sharing:**
  - Unique titles and descriptions, canonical URLs, a sitemap, and `robots.txt`.
  - NGO structured data that matches the visible content.
  - Custom Open Graph images (1200x630) from CFTT's own photos, with no text over faces.
  - Favicons from the seal.
- **Speed:** responsive images (AVIF or WebP), self-hosted fonts, and no blocking scripts. Aim for mobile Lighthouse 90+.
- **Safety:** fail the build on auto-login or session-token URLs, and on the Wix Maps key or Mailchimp click ids the kickoff redacted (Day 14).

## Deploy

The Vercel project is `elf-farmtotable` (team rolln, Git-disconnected, Node 24.x in settings). It's attached to `https://farmtotable.elf.rolln.ai/`, with DNS and a certificate in place.

- It serves the concept gallery until your first deploy. The gallery has moved to its own project, `elf-farmtotable-concepts` (https://elf-farmtotable-concepts.vercel.app/), so your site replaces it on `elf-farmtotable`. `sites/farmtotable/gallery/.vercel/` points at `elf-farmtotable-concepts`. Don't deploy from `gallery/`.
- In `sites/farmtotable/`, run `vercel link --yes --project elf-farmtotable --scope rolln` **before** any `vercel pull`. Then run `vercel pull --yes --environment production --scope rolln`.
- After linking, delete any pulled `.env.local` and undo any `.gitignore` change the CLI wrote. Keep `.vercel/` and `.env*` files out of git.
- Deploy from a clean, pushed tree with the release-script pattern: `vercel build --prod`, then `vercel deploy --prebuilt --prod --scope rolln`.
- After each deploy:
  - Check that `https://farmtotable.elf.rolln.ai/` and `https://elf-farmtotable.vercel.app/` return 200 with the `X-Robots-Tag` header.
  - Run the redirect check over every map row against the live host, and commit its result as `docs/redirect-check.md`.

## Deliverables

- The site, building cleanly with every check passing (`pnpm build`), and deployed to `elf-farmtotable`.
- `HANDOFF.md`, covering:
  - how to run, edit, deploy, and maintain the site;
  - how to own the CMS and auth, and how to remove noindex at cutover;
  - the forms, embeds, and outside links, and what each became;
  - the suggested edits;
  - the brand rationale (type, color, layout, and motion, tied to CFTT), crediting GPT's concept and naming any style-board idea it borrows.
- `README.md`, `docs/redirect-check.md`, `docs/copy-changes.md`, `docs/labels-ok.txt`, and the final `docs/url-map.csv`.
- Don't write `docs/design-review.md` or `docs/security-review.md`. Separate review threads write those.
- Screenshots for your own checking go in a scratch folder, not the repo.

## House rules

- No outreach of any kind: no email, no posts, and no form submissions to the live site.
- No merging, no PRs, and no hub changes: nothing under `src/` at the repo root, and no day file.
- Don't touch coloradofarmtotable.org's domain or DNS.
- Run screenshots and browser checks in the foreground with a timeout, never as a background job you wait on.
- Use your own unusual port for any local server, and stop only the server you started.
- Work on a branch `t3/day-20-farmtotable-build`, started from `t3/day-20-farmtotable`. Commit as you go, and push.
- Deploy a first preview as soon as the home page and header are solid, so Haydn can look early. Then keep deploying as the inner pages land.

## Finish

End your final message with:

- the branch and the last commit SHA
- the live URLs
- the page count, and the count of each status in the URL map
- the `pnpm build` result and the redirect check result
- what's in the CMS
- the forms and embeds, and what each became
- anything you couldn't finish
- the judgment calls you made
