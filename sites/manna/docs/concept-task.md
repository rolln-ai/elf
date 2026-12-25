Elf Days, Day 25: one homepage concept for Manna, the Durango Soup Kitchen (Durango, Colorado). Your concept key is `{KEY}` and you are {MODEL}.

## Context

Elf Days (repo rolln-ai/elf) rebuilds one Colorado nonprofit's website a day, for free. Today several models each design one homepage concept for the same nonprofit, working in parallel from the same shared brief. Haydn picks one, and it gets built out. Your job is one strong, original, working homepage prototype. Work alone: no subagents, no questions. Make sensible calls and write them down in your README.

Manna is a 501(c)(3) nonprofit (EIN 84-1004473) at 1100 Avenida Del Sol in Durango, serving La Plata County in Southwest Colorado. Founded in 1985, it runs a Community Kitchen whose take-out window and community fridge give free meals to "anyone who needs food," "no questions asked," plus a free-choice Food Market, a barrier-free Resource Center (SNAP, ID, housing, job, and prescription help, showers, mail), a free 5-week Culinary Program, one of the few on-site soup kitchen gardens in the country, a weekend Backpack Program for schoolkids, housing programs, and WAGEES reentry support. Its tagline is "Growing Opportunities. Feeding Community."

You are in your own git worktree of the repo, started from branch `t3/day-25-manna`. Use the repo root as your working directory. Node is managed with fnm if present (`eval "$(fnm env)" && fnm use`, or `node` directly), and the repo uses pnpm (`pnpm install --frozen-lockfile` gives you `playwright` and `sharp` in the root `node_modules`).

## Read first, in this order

1. `sites/manna/docs/brief.md`: the shared brief. Mission (section 1), headline options in Manna's own words (section 2), audiences and top tasks (section 3), every fact you may use with its source (section 4), contacts (section 5), brand colors, contrast, and type (section 6), what's broken on the current site (section 7), and forms and links (section 8).
2. `sites/manna/docs/photos.md`: the photo inventory. Read "Handle with care" and "Left out on purpose" before you place a single photo. Only files in `sites/manna/docs/photos/` (and `photos/brand/`) may be used.
3. `BUILD_STANDARD.md`, above all "No AI-slop design" (including "Banned patterns," "Required instead," and "Checks every design review runs") and "Writing rules."
4. `docs/LESSONS_LEARNED.md`: the "Day 8," "Day 10," "Day 15," "Day 18," "Day 22," "Day 23," and "Day 24" sections.
5. `docs/science-led-design.md` (skim; rule 1 is "lead with people," rule 2 is the concrete impact of one gift).
6. The crawl in `sites/manna/docs/crawl/body/` when you need exact words from a page (`home.md`, `our-story.md`, `take-out-meals.md`, `community-kitchen.md`, `resource-center.md`, `garden.md`, `culinary-program.md`, `donate.md`, `volunteer.md`, `housing.md`).
7. Don't crawl `mannasoupkitchen.org`: everything you need is local. Links in your prototype may point to `https://www.mannasoupkitchen.org/...` or Donorbox; just don't fetch them.
8. Look at the before screenshots in `src/content/days/manna/captures/` so you know what you are replacing.

## What to make

Invent ONE original concept of your own: a big idea tied to Manna, plus type, palette, layout, and motion that grow from that idea. Find it in the crawl and the photos, not in a generic template. It must not reuse earlier days' concepts. Every Elf Day site must look and feel different. In particular, don't copy Day 8 (Full Circle of Lake County): its hero zoom, word light-up, stacking color cards, drifting photo rows, and parallax were right for that org, not a kit to reuse.

Haydn's taste, from Days 17 to 24: one bold idea, committed at real scale, in solid color fields and big type. A stack of motifs reads as "messy and ai sloppy"; a timid, neutral, hairline editorial layout reads as "plain and boring." Check the first scroll below the hero, not only the first screen, and don't drop a bright full-bleed photo band right under a dark hero. Size display headlines with both width AND viewport height (`clamp()` with a `vh` term) so that on 1440×900 and 1280×720 laptops the first screen shows both the headline and the lead photo clearly, and no heading breaks inside a word.

**Obvious moves to avoid.** Several models get this same brief. For a soup kitchen, the clichés to avoid are:

- steaming soup bowls, ladles, pots, spoons, or cutlery illustrations, and a row of Manna's circular program icons
- chalkboard menus, kraft-paper or cardboard textures, gingham, recipe cards, or handwritten "script" fonts
- hearts and hands clip art, or animating the heart and bowl in Manna's logo (show the logo cleanly; animating it is the obvious move)
- bread or "manna from heaven" falling or raining down the page, wheat stalks, or religious imagery
- holiday decoration (snow, ornaments, the Christmas Brunch flyer). The concept must work in July.
- a stat strip or animated counter ("450 volunteers / 10,000 hours / 2,147 pounds / since 1985"), and a 1985 to 2026 timeline
- 3 or 4 equal program cards ("Take-Out Meals / Food Market / Resource Center / Culinary") or an icon strip of services
- the "nobody cares" origin story as a homepage hook or motif (it belongs on Our Story, told quietly)
- the split hero: headline in a left column and one photo in a right column (or mirrored). Follow your assigned first-screen structure below.
- uniform rounded corners on every photo and card (the current site's look)

**Stay off what earlier days already did.** Don't reuse Day 7's crew tee, name tag, or pennant; Day 8's hero zoom, word light-up, stacking color cards, or drifting rows; Day 9's and Day 14's split frames and slashes; Day 10's mosaic tiles; Day 11's doors and thresholds; Day 12's stones and painted edges; Day 13's clock and weekday timetable; Day 15's signboard and round seals; Day 16's perches, leaves, and color strata bands; Day 17's color strokes and stage; Day 18's ribbon hem and herringbone brick; Day 19's thirds and sunflowers; Day 20's cutouts lifted over edges and grayscale-to-color photos; Day 21's belay rope, phone receiver, and corner anchors; Day 22's slanted plus or question-to-exclamation marks; Day 23's timber post-and-beam frame, survey eyepiece, and foundry slabs; or Day 24's five high-five strokes, centered portrait between flanks, and panorama stepping onto paper.

**Your assignments.** To keep the concepts visually distinct from the first pixel:

- **Lead photo:** your first screen leads with **{PHOTO}** (from `sites/manna/docs/photos/`). Use other photos below the first screen, but not another key's lead photo ({OTHER_PHOTOS}) on your first screen.
- **Headline:** **{HEADLINE}** (brief section 2). You may set it in capitals, sentence case, or title case, and break it across lines, but don't change its words or silently fix its punctuation (list any slip as a suggested edit in your README).
- **Display face:** **{FONT}**, from Google Fonts. Pick your own readable text face to pair with it (never Inter and never system fonts only) and argue for both in your README.
- **First-screen color:** your first screen is a solid field of **{GROUND}** (brief section 6). The rest of the palette is yours, inside Manna's brand palette.
- **First-screen structure:** {LAYOUT}

**Top actions.** A donor ready to give, a prospective volunteer, and a neighbor who needs a meal today must all find their path on the first screen of desktop and phone, without opening a menu:

- **Donate** is the one solid primary button in the header, pointing to `https://www.mannasoupkitchen.org/donate`.
- **Volunteer** is the clear second action in the header (outline control or strong text link), pointing to `https://www.mannasoupkitchen.org/volunteer`. New volunteer enrollments are paused until Manna finishes moving to new software, so don't promise instant sign-up; the link is enough.
- **Get food today:** a plain, visible line near the top: "Take-out window: Monday to Friday, 9am to 1pm" (or equivalent wording from brief section 4), linking to `https://www.mannasoupkitchen.org/take-out-meals`, with `1100 Avenida Del Sol, Durango, CO` and `(970) 385-5095` (`tel:9703855095`). Resource Center hours and help belong in the first scroll.
- No dated events (Christmas Brunch, plant sale dates, culinary session dates) on the homepage.

Body text at least 18 px on phones and 19 to 20 px on desktop, generous line height, tap targets at least 48 px, no thin light-gray text, no tiny all-caps, and no motion that moves text someone is trying to read.

Lead with people, with dignity. Many of Manna's neighbors are going through hard times. Never set text over a face, never name anyone (Manna names no one in these photos), never caption a photo with a role or circumstance Manna doesn't give, and never put a quote beside a photo of someone who didn't say it. The site has no participant testimonials; don't invent any. Treat `neighbor-with-dog.jpg` exactly as `photos.md` says.

Build a working static homepage prototype (HTML, CSS, and a little JS, no framework and no build step) in `sites/manna/concepts/{KEY}/`, with `index.html` as the entry and every asset inside that folder. Copy the photos you use into `sites/manna/concepts/{KEY}/assets/`, resized and compressed to WebP or JPEG at 1800 to 2000 px max for wide photos, so the whole folder stays under about 6 MB. Load fonts from Google Fonts (or self-host them in the folder). No other outside scripts, no analytics, no trackers, no embedded forms, maps, or videos. Add `<meta name="robots" content="noindex, nofollow">`. Use relative URLs only, so the page works from any sub-path.

It must:

- work at 1440, 1280, 1024, 768, and 390 px wide with zero horizontal scroll (`document.documentElement.scrollWidth <= innerWidth`)
- show Donate and Volunteer at the top on desktop and phone without opening a menu, plus the take-out window line
- meet WCAG AA contrast for every text and UI pair. Per brief section 6: **never** white text on manna-orange `#FA9D1C`, and never manna-olive `#85891A` for body text on cream or white. Orange buttons carry ink `#1F1A17` or deep-crimson `#5E0A27` text. Have visible focus states, logical headings (one `h1`), alt text on every image, `lang="en"`, and full keyboard access.
- follow the principles Haydn approved on Day 8, expressed in this concept's own way:
  - the headline says what Manna does (your assigned option)
  - Manna's own photography carries the page; on phones, no text over faces (show the photo cleanly, with copy below on a solid brand color)
  - one or two purposeful CSS scroll-driven motions (`animation-timeline: view()` or `scroll()`) invented for Manna's content, gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with a complete static fallback. Put `animation-timeline` in its own declaration after the `animation` shorthand, use `overflow: clip` (never `overflow: hidden`) on ancestors of `view()` animations, and check mid-scroll states so nothing looks broken on load at 1440×900 or 1440×1110.
  - one solid primary button per block plus one or two text links
  - about 450 words or fewer of visible homepage text (not counting footer contact details), clear in five seconds
  - Manna's own brand colors (brief section 6) and your assigned display face, with a short list of role tokens and verified contrast ratios in your README
- use Manna's own words or plain 1 to 3 word labels for section headings (Day 15 lesson: no invented marketing slogans). Real headings from Manna's site: "Take-Out Meals", "Community Fridge", "Food Market", "Resource Center", "Access Resources", "Community Kitchen", "Culinary Program", "Manna's Garden", "Housing", "Backpack Program", "Volunteer", "Donate", "Your contribution can change lives.", "What does my donation do?", "Our Story".
- keep every section aligned to one shared container and 12-column grid at 1440, 1024, 768, and 390, with no stair-stepped edges, slim gaps, or half-empty columns (Days 10, 13, and 14)
- avoid all AI slop: no stat strips (put any number inside a sentence), no invented numbers, no stock photos, no fake quotes, no uppercase letter-spaced eyebrow labels over every section, no numbered 01 to 04 circles, no rows of equal-width text cards, no carousels or marquees, no paired pill buttons in every section, no gradients or glassmorphism, no emoji or checkmark bullets, and no ledes in quote marks
- include a small, quiet footer note, "A volunteer-built concept for Manna, not their official site.", linking to `https://elf.rolln.ai/`

## House rules

- Never invent copy, stats, quotes, names, prices, hours, or dates. Use only Manna's own words and facts from `brief.md` and `crawl/`.
- Always use Oxford commas. Never use em dashes (or spaced en dashes in their place) in anything you write: page text, alt text, README, commit messages. Verbatim Manna quotes keep their own punctuation.
- Don't silently fix Manna's typos; list them in your README under suggested edits if you show them.
- Use only photos from `sites/manna/docs/photos/` (and `photos/brand/`).
- No outreach of any kind. No merging, no PRs, no deploys, no hub changes, and don't edit anything outside `sites/manna/concepts/{KEY}/`.

## Deliverables in `sites/manna/concepts/{KEY}/`

1. `index.html` plus its CSS, JS (if any), and `assets/`.
2. `README.md`: the big idea in two sentences, then type, palette (role tokens and checked WCAG contrast pairs), layout and grid, motion (and reduced-motion behavior), what it would do on inner pages (Take-Out Meals, Resource Center and Food Market, Community Kitchen and Backpack Program, Culinary Program, Garden, Housing and WAGEES, Volunteer, Donate, Our Story, Events, Contact), photos used, and any judgment calls or suggested edits.
3. `concept.json`: `{"key":"{KEY}","model":"{MODEL}","title":"<short concept name>","idea":"<one sentence>"}`
4. PNG screenshots in `screens/`: `desktop-first.png` (1440×900 viewport), `desktop-full.png` (1440 wide, full page), `mobile-first.png` (390×844, deviceScaleFactor 2), and `mobile-full.png` (390 wide, full page). For full-page shots, emulate `reducedMotion: 'reduce'`, scroll top to bottom so lazy images load, then return to the top before shooting. Save your script as `screens/shoot.mjs` and run it in the foreground with a timeout (for example `timeout 180 node ...`). Commit your work BEFORE shooting so nothing is lost, then inspect your own screenshots (also check 1440×900, 1280×720, and 390×844) and fix anything off before committing the screenshots.

## Finish

Commit only `sites/manna/concepts/{KEY}/` on a new branch `t3/day-25-manna-concept-{KEY}` and push it to origin (`git push -u origin t3/day-25-manna-concept-{KEY}`). End your final message with the branch name, the commit SHA, the list of files, the concept title and one-line idea, and anything you couldn't finish. A finished, polished homepage beats an ambitious half-built one.
