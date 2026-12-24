Elf Days, Day 24: one homepage concept for Colorado Therapeutic Riding Center (Longmont, Colorado). Your concept key is `{KEY}` and you are {MODEL}.

## Context

Elf Days (repo rolln-ai/elf) rebuilds one Colorado nonprofit's website a day, for free. Today multiple models each design one homepage concept for the same nonprofit, working in parallel from the same shared brief. Haydn picks one in the morning, and it gets built out. Your job is one strong, original, working homepage prototype. Work alone: no subagents, no questions, make sensible calls and write them down in your README.

Colorado Therapeutic Riding Center (CTRC) is a 501(c)(3) nonprofit (EIN 84-0837670) on a 39-acre farm at 11968 Mineral Road in Longmont, Colorado (Boulder County). Founded in 1980, it is Colorado's oldest therapeutic riding center and one of the largest in the nation, holding PATH Intl. Premier Accredited Center status since 1982. CTRC serves children (as young as 2.5) and adults (into their 90s) with disabilities through Therapeutic Horsemanship, Equine Assisted Therapy (physical, occupational, and speech therapy on horseback), and Equine Assisted Mental Health. Lesson fees cover less than 30% of lesson costs, so fundraising and more than 1,000 volunteers a year keep lessons accessible. CTRC also operates a Global Federation of Animal Sanctuaries (GFAS) accredited Retired Horse Sanctuary on its 39-acre property so every therapy horse has a lifelong home.

You are in your own git worktree of the repo, started from branch `t3/day-24-ctrc`. Use the repo root as your working directory. Node is managed with fnm if present (`eval "$(fnm env)" && fnm use` if available, or `node` directly), and the repo uses pnpm (`pnpm install --frozen-lockfile` gives you `playwright` and `sharp` in the root `node_modules`).

## Read first, in this order

1. `sites/ctrc/docs/brief.md`: the shared brief. Mission (section 1), headline options in their own words (section 2), audiences and top tasks (section 3), every fact you may use with its source (section 4), contacts (section 5), brand colors, contrast, and type (section 6), what is broken on the current site (section 7), and the forms/links inventory (section 8).
2. `sites/ctrc/docs/photos.md`: the photo inventory. Read "Left out on purpose" before you place a single photo. Only files in `sites/ctrc/docs/photos/` (and `photos/brand/`) may be used.
3. `BUILD_STANDARD.md`, above all "No AI-slop design" (including "Banned patterns," "Required instead," and "Checks every design review runs") and "Writing rules."
4. `docs/LESSONS_LEARNED.md`: the "Day 8," "Day 10," "Day 11," "Day 13," "Day 14," "Day 15," "Day 18," "Day 22," and "Day 23" sections.
5. `docs/science-led-design.md` (skim; rule 1 is "lead with people," rule 2 is concrete impact of one gift, rule 3 is "gift" framing where appropriate).
6. The crawl in `sites/ctrc/docs/crawl/` when you need exact words from a page (`page--home.md`, `page--about.md`, `page--therapeuticriding.md`, `page--hippotherapy.md`, `page--become--a--volunteer.md`, `page--becomeasupporter.md`, `page--meettheherd.md`, `page--retired--horse--sanctuary.md`, `page--horsehero.md`, and the 2026 rider/volunteer stories).
7. Do not crawl `ctrcinc.org`: everything you need is local. Links in your prototype may point to `https://ctrcinc.org/...` or NeonCRM/JotForm; just do not fetch them.
8. Look at the before screenshots in `src/content/days/ctrc/captures/` so you know what you are replacing.

## What to make

Invent ONE original concept of your own: a big idea tied to CTRC, plus type, palette, layout, and motion that grow from that idea. Find it in the crawl and the photos, not in a generic template. It must not reuse earlier days' concepts. Every Elf Day site must look and feel different. In particular, do not copy Day 8 (Full Circle of Lake County): its hero zoom, word light-up, stacking color cards, drifting photo rows, and parallax were right for that org, not a kit to reuse.

Haydn's taste, from Days 17, 18, 22, and 23: one bold idea, committed at real scale, in solid color fields and big type. A stack of motifs reads as "messy and ai sloppy"; a timid neutral hairline editorial layout reads as "plain and boring." Check the first scroll below the hero, not only the first screen, and do not drop a bright full-bleed photo band right under a dark hero. Size display headlines with both width AND viewport height (`clamp()` with a `vh` term) so on 1440×900 and 1280×720 laptops the first screen shows both the headline and the lead photo clearly, and no single heading breaks inside a word.

**Obvious moves to avoid.** Multiple models get this same brief tonight. For a therapeutic riding center, the obvious clichés to avoid are:

- horseshoes, hoofprints, cowboy boots, lassos, ropes, saddle stitching, wooden barn-plank textures, or western saloon wood-type posters
- galloping horse silhouettes running across the page on scroll, or animating the horse inside the CTRC logo (showing the logo cleanly is fine; animating it is the obvious move)
- "Paint the Pony" pastel watercolor splatters or brushstroke backgrounds (that is what is broken on the current site!)
- a 4-column icon strip ("Volunteer / Ride With Us / Work With Us / Give") or 3 equal-width program cards ("Therapeutic Riding / Hippotherapy / Mental Health")
- an animated stats counter ("1000 Volunteers / 15 Employees / 25 Horses / 700 Donors") or any stat strip of big numbers
- a timeline from 1980 to 2026
- a sponsor logo carousel or "Colt Jolt" coffee promo banner
- the split hero: headline in a left column and one photo in a right column (or mirrored). Follow your assigned first-screen structure below.
- uniform rounded corners (`rounded-2xl`) on every photo and card

**Stay off what earlier days already did.** Do not reuse Day 7's crew tee/name tag/pennant; Day 8's hero zoom/word light-up/stacking color cards/drifting rows; Day 9's and Day 14's split frames and slashes; Day 10's mosaic tiles; Day 11's doors and thresholds; Day 12's stones and painted edges; Day 13's clock and weekday timetable; Day 15's signboard and round seals; Day 16's perches, leaves, and color strata bands; Day 17's color strokes and stage; Day 18's ribbon hem and herringbone brick; Day 19's thirds and sunflowers; Day 20's cutouts lifted over edges and grayscale-to-color photos; Day 21's belay rope, phone receiver, and corner anchors; Day 22's slanted plus or question-to-exclamation marks; or Day 23's timber post-and-beam frame.

**Your assignments.** To keep the concepts visually distinct from the first pixel:

- **Lead photo:** your first screen leads with **{PHOTO}** (from `sites/ctrc/docs/photos/`). Use other photos below the first screen, but not another key's lead photo ({OTHER_PHOTOS}) on your first screen. `herd-pasture-wide.jpg` is nobody's first-screen photo and may be used lower down.
- **Headline:** **{HEADLINE}** (brief section 2). You may set it in caps, sentence case, or title case, and break it across lines, but do not change its words or silently fix its punctuation (list any slip as a suggested edit in your README).
- **Display face:** **{FONT}**, from Google Fonts. Pick your own readable text face to pair with it (for example Source Sans 3, Atkinson Hyperlegible Next, Plus Jakarta Sans, or Public Sans; never Inter and never system fonts only), and argue for both in your README.
- **First-screen color:** your first screen is a solid field of **{GROUND}** (brief section 6). The rest of the palette is yours to use, staying inside CTRC's brand palette.
- **First-screen structure:** {LAYOUT}

**Top actions.** A donor ready to give, a prospective volunteer, and a parent looking for therapeutic riding must all find their path on the first screen of desktop and phone without opening a menu:

- **Give a gift** (or **Donate**) is the one solid primary button in the header, pointing to `https://coloradotherapeuticridingcenter.app.neoncrm.com/forms/donate`.
- **Volunteer** is the clear second action in the header (outline control or strong text link), pointing to `https://ctrcinc.org/become-a-volunteer/`.
- **Ride with us** (`https://ctrcinc.org/rider/`) is clearly reachable in the nav and prominent in the first scroll.
- **Where and phone in one plain line near the top:** `11968 Mineral Road, Longmont, CO` and `(303) 652-9131` (`tel:3036529131`). No dated training sessions or past fundraiser dates on the homepage.

Body text at least 18 px on phones and 19 to 20 px on desktop, generous line height, tap targets at least 48 px, no thin light-gray text, no tiny all-caps, and no motion that moves text someone is trying to read.

Lead with people, with care. Never set text over a face, never name anyone CTRC does not name (`photos.md`), never caption a photo with a role CTRC does not give, and never put a quote beside a photo of someone who did not say it. If you use Zachary's, Sarah's, Pat's, or Keldon's real story/quote from `brief.md`, pair it ONLY with that exact person's photo!

Build a working static homepage prototype (HTML, CSS, and a little JS, no framework and no build step) in `sites/ctrc/concepts/{KEY}/`, with `index.html` as the entry and every asset inside that folder (copy the photos you use into `sites/ctrc/concepts/{KEY}/assets/`, resized and compressed to WebP or JPEG at 1800 to 2000 px max width for wide photos so the whole folder stays under about 6 MB). Load fonts from Google Fonts (or self-host in the folder). No other outside scripts, no analytics, no trackers, no embedded forms, no embedded maps, and no embedded videos. Add `<meta name="robots" content="noindex, nofollow">`. Use relative URLs only so the page works from any sub-path.

It must:

- work at 1440 px, 1280 px, 1024 px, 768 px, and 390 px wide with zero horizontal scroll (`document.documentElement.scrollWidth <= innerWidth`)
- show Donate/Give a gift and Volunteer at the top on desktop and phone without opening a menu
- meet WCAG AA contrast for every single text and UI pair (remember brief section 6: **NEVER** white text on sky-blue `#6EC1E4` or meadow-green `#A0CE4E`, and **NEVER** meadow-green `#A0CE4E` text on white! Sky-blue and meadow-green buttons MUST use dark ink `#1D252C` or deep-blue `#0A3650` text!), have visible focus states, logical headings (one `h1`), alt text on every image, `lang="en"`, and full keyboard accessibility
- follow the principles Haydn approved on Day 8, expressed in this concept's own way:
  - headline says what CTRC does (your assigned option)
  - CTRC's own photography carries the page; on phones, no text over faces (show the photo cleanly, copy below on a solid brand color)
  - one or two purposeful CSS scroll-driven motions (`animation-timeline: view()` or `scroll()`) invented for CTRC's content, gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with a complete static fallback. Put `animation-timeline` in its own declaration after `animation` shorthand, use `overflow: clip` (never `overflow: hidden`) on ancestors of `view()` animations, and check mid-scroll states so nothing looks broken on load at 1440×900 or 1440×1110.
  - one solid primary button per block plus one or two text links
  - about 450 words or fewer of visible homepage text (excluding footer contact details), clear in five seconds
  - CTRC's own brand colors (`#105378`, `#0A3650`, `#6EC1E4`, `#E3F2FA`, `#A0CE4E`, `#4A6E14`, `#FAF9F5`, `#1D252C`, `#FFFFFF`) and your assigned display face, with a short list of role tokens and verified contrast ratios in your README
- use CTRC's own words or plain 1 to 3 word labels for section headings (Day 15 lesson: no invented marketing slogans!). Good real headings from CTRC: "Therapeutic Horsemanship", "Equine Assisted Therapy", "Equine Assisted Mental Health", "Become a Participant", "Become a Volunteer", "Our Herd", "Retired Horse Sanctuary", "Be a Horse Hero", "Here's what your gift can do", "Stories from the Saddle", "Sarah's Happy Place", "Zachary Finds His Light Again", "Pat Found Hope on Horseback", "Keldon's Path to Empowerment", "Contact".
- keep every section aligned to one shared container and 12-column grid at 1440, 1024, 768, and 390, with no stair-stepped edges, no slim gaps, and no half-empty columns (Days 10, 13, 14 lessons)
- avoid all AI slop: no stat strips (put any number inside a sentence), no invented numbers, no stock photos, no fake quotes, no uppercase letter-spaced eyebrow labels over every section, no numbered 01 to 04 circles, no rows of equal-width text cards, no carousels or marquees, no paired pill buttons in every section, no gradients or glassmorphism, no emoji or checkmark bullets, and no ledes in quote marks
- include a small, quiet footer note: "A volunteer-built concept for Colorado Therapeutic Riding Center, not their official site." linking to `https://elf.rolln.ai/`

## House rules

- Never invent copy, stats, quotes, names, prices, hours, or dates. Use only CTRC's own words and facts from `brief.md` and `crawl/`.
- Always use Oxford commas. Never use em dashes (or spaced en dashes in their place) in anything you write: page text, alt text, README, commit messages. Verbatim CTRC quotes keep their own punctuation.
- Do not silently fix CTRC's typos; list them in your README under suggested edits if shown.
- Use only photos from `sites/ctrc/docs/photos/` (and `photos/brand/`).
- No outreach of any kind. No merging, no PRs, no deploys, no hub changes, and do not edit anything outside `sites/ctrc/concepts/{KEY}/`.

## Deliverables in `sites/ctrc/concepts/{KEY}/`

1. `index.html` plus its CSS, JS (if any), and `assets/`.
2. `README.md`: the big idea in two sentences, then type, palette (role tokens and checked WCAG contrast pairs), layout and grid, motion (and reduced-motion behavior), what it would do on inner pages (Programs, Become a Participant, Volunteer, Meet the Herd, Retired Horse Sanctuary, Be a Horse Hero, Donate, Stories, About/History, Contact), photos used, and any judgment calls or suggested edits.
3. `concept.json`: `{"key":"{KEY}","model":"{MODEL}","title":"<short concept name>","idea":"<one sentence>"}`
4. Screenshots as PNG in `screens/`: `desktop-first.png` (1440×900 viewport), `desktop-full.png` (1440 wide, full page), `mobile-first.png` (390×844, deviceScaleFactor 2), `mobile-full.png` (390 wide, full page). For full-page screenshots, emulate `reducedMotion: 'reduce'`, scroll top to bottom so lazy images load, then return to top before shooting. Save your screenshot script in `screens/shoot.mjs` and run it in the foreground with a timeout (e.g. `timeout 180 node ...`). Commit your work BEFORE shooting so nothing can be lost, then inspect your own screenshots (including checking 1440×900, 1280×720, and 390×844) and fix anything off before committing screenshots!

## Finish

Commit only `sites/ctrc/concepts/{KEY}/` on a new branch `t3/day-24-ctrc-concept-{KEY}` and push it to origin (`git push -u origin t3/day-24-ctrc-concept-{KEY}`). End your final message with: the branch name, the commit SHA, the list of files, the concept title and one-line idea, and anything you could not finish. A finished, polished homepage beats an ambitious half-built one.
