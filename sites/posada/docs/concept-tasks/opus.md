Elf Days, Day 26: one homepage concept for Posada (Pueblo, Colorado). Your concept key is `opus` and you are Claude Opus 5.6.

## Context

Elf Days (repo rolln-ai/elf) rebuilds one Colorado nonprofit's website a day, for free. Today four models each design one homepage concept for the same nonprofit, working in parallel from the same shared brief. Haydn picks one, and it gets built out. Your job is one strong, original, working homepage prototype. Work alone: no subagents, no questions. Make sensible calls and write them down in your README.

Posada is a 501(c)(3) nonprofit at 501 Belmont Ave in Pueblo, founded in February 1987. It "provides safe housing and person-centered services to the unhoused in Pueblo," above all young adults (18 to 24) and families: the Elko Family Shelter, Norman House for young adults, Rapid Rehousing, Permanent Supportive Housing, case management, and eight affordable housing communities it owns across Pueblo County (Rio Sacramento, Sunset Senior Housing, Hudson Homes for Heroes, and more). It also holds the Petra McCulley Memorial Take Care Fair and Picnic, a free day in the park with haircuts, food, immunizations, and legal help; its photos include a memorial dove release.

You are in your own git worktree of the repo, started from branch `t3/day-26-posada`. Use the repo root as your working directory. Node is managed with fnm (`eval "$(fnm env)" && fnm use`), and the repo uses pnpm (`pnpm install --frozen-lockfile` gives you `playwright` and `sharp` in the root `node_modules`).

## Read first, in this order

1. `sites/posada/docs/brief.md`: the shared brief. Mission (section 1), headline options in Posada's own words (section 2), audiences and top actions (section 3), every fact you may use with its source (section 4), contacts (section 5), brand colors, contrast, and type (section 6), what's broken on the current site (section 7), and forms and links (section 8).
2. `sites/posada/docs/photos.md`: the photo inventory. Read "Handle with care" and "Left out on purpose" before you place a single photo. Only files in `sites/posada/docs/photos/` (and `photos/brand/`) may be used.
3. `BUILD_STANDARD.md`, above all "No AI-slop design" (including "Banned patterns," "Required instead," and "Checks every design review runs") and "Writing rules."
4. `docs/LESSONS_LEARNED.md`: the "Day 8," "Day 18," "Day 22," "Day 23," "Day 24," and "Day 25" sections.
5. `docs/science-led-design.md` (skim; rule 1 is "lead with people," rule 2 is the concrete impact of one gift).
6. The crawl when you need exact words: `sites/posada/docs/crawl/body/*.md` (visible text by page) and `sites/posada/docs/crawl/fulltext/*.txt` (whole pages, including text hidden in tabs and flip cards, such as the housing communities and staff bios).
7. Don't crawl `posadapueblo.org`: everything you need is local. Links in your prototype may point to `https://www.posadapueblo.org/...` or Colorado Gives; just don't fetch them.
8. Look at the before screenshots in `src/content/days/posada/captures/` so you know what you are replacing.

## What to make

Invent ONE original concept of your own: a big idea tied to Posada, plus type, palette, layout, and motion that grow from that idea. Find it in the crawl and the photos, not in a generic template. It must not reuse earlier days' concepts. Every Elf Day site must look and feel different. In particular, don't copy Day 8 (Full Circle of Lake County): its hero zoom, word light-up, stacking color cards, drifting photo rows, and parallax were right for that org, not a kit to reuse.

Haydn's taste, from Days 17 to 25: one bold idea, committed at real scale, in solid color fields and big type. A stack of motifs reads as "messy and ai sloppy"; a timid, neutral, hairline editorial layout reads as "plain and boring." Check the first scroll below the hero, not only the first screen, and don't drop a bright full-bleed photo band right under a dark hero. Size display headlines with both width AND viewport height (`clamp()` with a `vh` term) so that on 1440×900 and 1280×720 laptops the first screen shows both the headline and the lead photo clearly, and no heading breaks inside a word.

**Obvious moves to avoid.** Several models get this same brief. For a housing and homelessness nonprofit, the clichés are:

- house outlines, roof shapes, keys, keyholes, doors, welcome mats, or "home" built from blocks, and animating Posada's house, heart, and hand mark (show the logo cleanly)
- Posada's own three-step "A Path Toward Stability & Independence" (Immediate Support, Stability Planning, Long-Term Housing) as numbered steps, a path, a road, stairs, or a journey line
- a stat strip or animated counter of the 2025 impact numbers, and a 1987 to 2026 timeline
- three equal cards for Programs, Services, and Housing (the current site's structure), or eight equal cards for the housing communities
- the monarch butterflies from the mural as a "transformation" motif, doves as decoration (the dove release is a memorial; see `photos.md`), the Sunset Motel sign as kitsch, sunrise or "brighter future" gradients, and hands of any kind
- cardboard, handwritten signs, tents, or any image of homelessness as hardship; Posada shows people at a fair, staff, families, and well-kept homes, and so should you
- the Spanish meaning of "posada," Las Posadas, nativity, or any holiday decoration (the concept must work in July)
- the split hero: headline in a left column and one photo in a right column (or mirrored). Follow your assigned first-screen structure below.
- uniform rounded corners on every photo and card (the current site's look)

**Stay off what earlier days already did.** Don't reuse Day 7's crew tee, name tag, or pennant; Day 8's hero zoom, word light-up, stacking color cards, or drifting rows; Day 9's and Day 14's split frames and slashes; Day 10's mosaic tiles; Day 11's doors and thresholds; Day 12's stones and painted edges; Day 13's clock and weekday timetable; Day 15's signboard and round seals; Day 16's perches, leaves, and color strata bands; Day 17's color strokes and stage; Day 18's ribbon hem and herringbone brick; Day 19's thirds and sunflowers; Day 20's cutouts lifted over edges and grayscale-to-color photos; Day 21's belay rope, phone receiver, and corner anchors; Day 22's slanted plus or question-to-exclamation marks; Day 23's timber post-and-beam frame, survey eyepiece, and foundry slabs; Day 24's five high-five strokes, centered portrait between flanks, and panorama stepping onto paper; or Day 25's to-go box lid, vegetable prints rising from soil, menu with dotted leaders, and garden-to-window walk.

**The strongest story is everyone's, so treat it differently.** Executive Director Jolene Hausman began her career at Posada more than 20 years ago and has come back to lead it, and LaTanya Yarbrough has been "a cornerstone of Posada" for more than 26 years. If you use either, give it one quiet line or a small block lower on the page, never the hero and never a quote (the site has none from either of them). Don't put staff headshots on the homepage.

**Your assignments.** To keep the concepts visually distinct from the first pixel:

- **Lead photo:** your first screen leads with **`fair-smiling-pair.jpg` (2400×1600: a man in a brown polo and a smiling woman in a red Take Care Fair shirt, under summer trees)** (from `sites/posada/docs/photos/`). Use other photos below the first screen, but not another key's lead photo (`fair-dove-in-flight.jpg`, `family-winter-coats-subaru.jpg`, `fair-haircut-young-barber.jpg`, `fair-pointing-the-way.jpg`) on your first screen.
- **Headline:** **"Posada provides safe housing and person-centered services to the unhoused in Pueblo"** (brief section 2). You may set it in capitals, sentence case, or title case, and break it across lines, but don't change its words or silently fix its punctuation (list any slip as a suggested edit in your README).
- **Display face:** **Lato (Black 900 for display, at poster scale): Posada's own text face, pushed big**, from Google Fonts. Pick your own readable text face to pair with it (never Inter and never system fonts only; Posada's own text face is Lato) and argue for both in your README.
- **First-screen color:** your first screen is a solid field of **Terracotta `#C27B5D` (near-black `#1E1E1E` text at 4.99:1; a cream `#FAF3E9` primary button with Posada-green `#00563F` text: cream on terracotta is 3.03:1 for the button edge, while green and rust buttons fall under 3:1 on terracotta)** (brief section 6). The rest of the palette is yours, inside Posada's brand palette.
- **First-screen structure:** Photo leads: the photo fills the full width of the first screen down to a solid terracotta band across its lower part, and the headline sits on that band, never on the photo. On phones the photo comes first and the band with the headline below it.

**Top actions.** A donor ready to give, a prospective volunteer, and a young adult or parent who needs housing help must all find their path on the first screen of desktop and phone, without opening a menu:

- **Donate** is the one solid primary button in the header, pointing to `https://www.coloradogives.org/organization/Posada`.
- **Get help:** a plain, visible line near the top, for example "Need Housing Support? Call 719-545-8776" (`tel:7195458776`). Posada's own heading is "Need Housing Support or Want to Learn More?" Office: 501 Belmont Ave, Pueblo, CO 81004, Monday to Friday, 9 a.m. to 1 p.m. (footer hours).
- **Volunteer** is a clear text link or outline control at the top, pointing to `https://www.posadapueblo.org/get-involved`.
- No dated events on the homepage. The Take Care Fair may appear as what Posada does, with its own description, but without a date.

Body text at least 18 px on phones and 19 to 20 px on desktop, generous line height, tap targets at least 48 px, no thin light-gray text, no tiny all-caps, and no motion that moves text someone is trying to read.

Lead with people, with dignity. Some of the people in Posada's photos may be its guests. Never set text over a face, never name anyone (Posada names no one in these photos), never caption a photo with a role or circumstance Posada doesn't give, and never put a quote beside a photo of someone who didn't say it. The site has no participant testimonials; don't invent any.

Build a working static homepage prototype (HTML, CSS, and a little JS, no framework and no build step) in `sites/posada/concepts/opus/`, with `index.html` as the entry and every asset inside that folder. Copy the photos you use into `sites/posada/concepts/opus/assets/`, resized and compressed to WebP or JPEG at 1800 to 2000 px max for wide photos, so the whole folder stays under about 6 MB. Load fonts from Google Fonts (or self-host them in the folder). No other outside scripts, no analytics, no trackers, no embedded forms, maps, or videos. Add `<meta name="robots" content="noindex, nofollow">`. Use relative URLs only, so the page works from any sub-path.

It must:

- work at 1440, 1280, 1024, 768, and 390 px wide with zero horizontal scroll (`document.documentElement.scrollWidth <= innerWidth`)
- show Donate, Get help, and Volunteer at the top on desktop and phone without opening a menu
- meet WCAG AA contrast for every text and UI pair. Per brief section 6: **never** white text on terracotta `#C27B5D` or slate `#7A94A4`, and never terracotta or slate as text on cream. Have visible focus states, logical headings (one `h1`), alt text on every image, `lang="en"`, and full keyboard access.
- follow the principles Haydn approved on Day 8, expressed in this concept's own way:
  - the headline says what Posada does (your assigned option)
  - Posada's own photography carries the page; on phones, no text over faces (show the photo cleanly, with copy below on a solid brand color)
  - one or two purposeful CSS scroll-driven motions (`animation-timeline: view()` or `scroll()`) invented for Posada's content, gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with a complete static fallback. Put `animation-timeline` in its own declaration after the `animation` shorthand, use `overflow: clip` (never `overflow: hidden`) on ancestors of `view()` animations, and check mid-scroll states so nothing looks broken on load at 1440×900 or 1440×1110.
  - one solid primary button per block plus one or two text links
  - about 450 words or fewer of visible homepage text (not counting footer contact details), clear in five seconds
  - Posada's own brand colors (brief section 6) and your assigned display face, with a short list of role tokens and verified contrast ratios in your README
- use Posada's own words or plain 1 to 3 word labels for section headings (no invented marketing slogans). Real headings from Posada's site: "Our Mission", "Programs", "Services", "Housing", "Our Communities", "Elko Family Shelter", "Norman Transitional Housing", "Rapid Rehousing", "Comprehensive Case Management", "Community Events", "You Don't Have to Navigate This Alone", "More than housing, a path forward", "Get Involved", "Ways to Donate", "Your Time and Skills Make a Difference", "Need Housing Support or Want to Learn More?", "Who We Are", "Our History".
- keep every section aligned to one shared container and 12-column grid at 1440, 1024, 768, and 390, with no stair-stepped edges, slim gaps, or half-empty columns (Days 10, 13, and 14)
- avoid all AI slop: no stat strips (put any number inside a sentence), no invented numbers, no stock photos, no fake quotes, no uppercase letter-spaced eyebrow labels over every section, no numbered 01 to 04 circles, no rows of equal-width text cards, no carousels or marquees, no paired pill buttons in every section, no gradients or glassmorphism, no emoji or checkmark bullets, and no ledes in quote marks
- include a small, quiet footer note, "A volunteer-built concept for Posada, not their official site.", linking to `https://elf.rolln.ai/`

## House rules

- Never invent copy, stats, quotes, names, prices, hours, or dates. Use only Posada's own words and facts from `brief.md` and `crawl/`.
- Always use Oxford commas. Never use em dashes (or spaced en dashes in their place) in anything you write: page text, alt text, README, commit messages. Verbatim Posada quotes keep their own punctuation (many contain em dashes; you may quote them as written or choose a quote without one).
- Don't silently fix Posada's typos; list them in your README under suggested edits if you show them.
- Use only photos from `sites/posada/docs/photos/` (and `photos/brand/`).
- No outreach of any kind. No merging, no PRs, no deploys, no hub changes, and don't edit anything outside `sites/posada/concepts/opus/`.

## Deliverables in `sites/posada/concepts/opus/`

1. `index.html` plus its CSS, JS (if any), and `assets/`.
2. `README.md`: the big idea in two sentences, then type, palette (role tokens and checked WCAG contrast pairs), layout and grid, motion (and reduced-motion behavior), what it would do on inner pages (Programs, Services, Housing and its eight communities, About Us and History, Our Team, Annual Reports, Get Involved, Donate, Contact), photos used, and any judgment calls or suggested edits.
3. `concept.json`: `{"key":"opus","model":"Claude Opus 5.6","title":"<short concept name>","idea":"<one sentence>"}`
4. PNG screenshots in `screens/`: `desktop-first.png` (1440×900 viewport), `desktop-full.png` (1440 wide, full page), `mobile-first.png` (390×844, deviceScaleFactor 2), and `mobile-full.png` (390 wide, full page). For full-page shots, emulate `reducedMotion: 'reduce'`, scroll top to bottom so lazy images load, then return to the top before shooting. Save your script as `screens/shoot.mjs` and run it in the foreground with a timeout (for example `timeout 180 node ...`); never background it. Commit your work BEFORE shooting so nothing is lost, then inspect your own screenshots (also check 1440×900, 1280×720, and 390×844) and fix anything off before committing the screenshots.

## Finish

Commit only `sites/posada/concepts/opus/` on a new branch `t3/day-26-posada-concept-opus` and push it to origin (`git push -u origin t3/day-26-posada-concept-opus`). End your final message with the branch name, the commit SHA, the list of files, the concept title and one-line idea, and anything you couldn't finish. A finished, polished homepage beats an ambitious half-built one.
