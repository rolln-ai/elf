Elf Days, Day 22: one homepage concept for Bikes Together (Denver, Colorado). Your concept key is `{KEY}` and you are {MODEL}.

## Context

Elf Days (repo rolln-ai/elf) rebuilds one Colorado nonprofit's website a day, for free. Today five models each design one homepage concept for the same nonprofit, working in parallel from the same shared brief. Haydn picks one in the morning, and it gets built out. Your job is one strong, original, working homepage prototype. Work alone: no subagents, no questions (nobody is awake), make sensible calls and write them down in your README.

Bikes Together is Denver's nonprofit community bike shop, "formerly The Park Hill Bike Depot." Its goal: "Every person in Denver who needs or wants a bike, gets a safe, reliable one, knows how to repair it, and has a community where they belong." Every bike it sells "start[s] their life as a donated bicycle," rebuilt by its professional mechanics; at Learn + Repair you "work 1:1 with a mechanic" and "Pay what you can down to $0"; it teaches a 4-Part Mechanics Series (in English and Spanish), runs free monthly Gender Equity Mechanics (GEM) nights, and brings free repair clinics to libraries. In 2025 it served 2,600 people. This winter it is moving "from our longtime shop at 1060 Osage St across the tracks to Sun Valley at 2617 W Holden Place," a shop four times bigger, and it is raising $300,000 for that "Community Bike Hub." The shop is closed for the move and plans to reopen January 20, 2027.

You are in your own git worktree of the repo, started from branch `t3/day-22-bikestogether`. Use the repo root as your working directory. Node is managed with fnm (`eval "$(fnm env)" && fnm use`), and the repo uses pnpm (`pnpm install --frozen-lockfile` gives you `playwright` and `sharp` in the root `node_modules`).

## Read first, in this order

1. `sites/bikestogether/docs/brief.md`: the shared brief. Mission (section 1), headline options in their own words (section 2), audiences and top tasks (section 3), every fact you may use with its source (section 4), contacts, the move, and hours (section 5), brand colors and type with contrast (section 6), what's broken on the current site (section 7), and the forms and links inventory (section 8).
2. `sites/bikestogether/docs/photos.md`: the photo inventory. Read "Left out on purpose," "Uncertain," and "Names and dignity" before you place a single photo. Only files in `sites/bikestogether/docs/photos/` may be used. The logo and brand files are in `photos/brand/`.
3. `BUILD_STANDARD.md`, above all "No AI-slop design" (including "Banned patterns," "Required instead," and "Checks every design review runs") and "Writing rules."
4. `docs/LESSONS_LEARNED.md`: the "Day 8," "Day 10," "Day 11," "Day 13," "Day 14," "Day 15," and "Day 18" sections.
5. `docs/science-led-design.md` (skim; rule 1 is "lead with people").
6. The crawl in `sites/bikestogether/docs/crawl/` when you need a page's exact words (`page--home.md` is the home page; also `page--about.md`, `page--services.md`, `page--shop.md`, `page--donate.md`, `page--donate-a-bike.md`, `page--move.md`, `page--mechanics-classes.md`, `page--community-events.md` (GEM), `page--copy-of-gem-community-events.md` (repair clinics), `page--engage-with-us.md` (volunteer), `page--bike-parts.md`, `page--contact.md`, and `page--staff-board.md`). The crawl files repeat the header and the stale footer on every page; ignore the footer's November hours.
7. Don't crawl bikestogether.org: everything you need is local. Links in your prototype may point there; just don't load them.
8. Look at the before screenshots in `src/content/days/bikestogether/captures/` so you know what you are replacing.

## What to make

Invent ONE original concept of your own: a big idea tied to this organization, plus type, palette, layout, and motion that grow from that idea. Find it in the crawl and the photos, not in a list. It must not be a template, and it must not reuse earlier days' concepts. Every Elf Day site must look and feel different. In particular, don't copy Day 8 (Full Circle of Lake County): its hero zoom, word light-up, stacking color cards, drifting photo rows, and parallax were right for that org, not a kit to reuse.

Haydn's taste, from Day 18: one bold idea, committed at real scale, in solid color fields and big type. A stack of motifs read as "messy and ai sloppy"; a timid paper layout read as "plain and boring." From Day 17: check the first scroll below the hero, not only the first screen, and don't drop a bright full-bleed photo band right under a dark hero.

**Obvious moves to avoid.** Five models get this same brief tonight. On Days 12, 19, 20, and 21, most of the five locked onto the same idea, the most "designable" thing in the brief. For a bike shop, the obvious moves are:

- wheels, spokes, chainrings, cogs, or gears that spin or turn on scroll (the logo is a chainring; showing the logo is fine, animating gears is the obvious move)
- a bike or rider that rolls across the page, a chain or tire track that links sections, or a speedometer, odometer, or progress "ride"
- a route, trail, or map line from Osage Street to Holden Place ("One Mile West," "across the tracks"), map pins, or light-rail lines
- moving boxes, a moving truck, a "we're moving" banner as the page's idea, or a countdown to January 20
- garage doors that roll up on scroll (the new shop has "large garage doors"), or the Sun Valley building's yellow and blue rays as a sunburst
- price tags, hang tags, a "refurbished" before-and-after slider, or a grid of bikes with prices
- a pegboard tool wall as the layout grid, tool silhouettes as icons, or wrenches as bullets
- the brand's three wavy lines as dividers between every section, or Memphis confetti (triangles, squiggles, starbursts, halftone dots) scattered as decoration. These are their real brand graphics: use at most one of them, once, at scale, where it means something, and say why in your README.
- a numbered "4 parts" or four-step class sequence, a stats wall, or counters that animate (2,600, 1,700, 26 tons)
- "Build. Learn. Ride." as three columns, three cards, or three chapters

If your first idea is one of those, take your second, or say in your README exactly why yours is different. Distinct is better than safe.

**Stay off what earlier days already did.** Day 7 (Loveland Youth Gardeners) used a crew tee, name tag, pennant, and season sheet. Also stay off Day 9's and Day 14's pairs, split frames, slashes, and side-by-side seams; Day 10's mosaic tiles; Day 11's doors, thresholds, and keys; Day 12's stones and painted edges; Day 13's clock, weekday menu grid, and "one day at" timelines; Day 15's street walk, signboard, round seals, and pen-drawn ground line; Day 16's perches, cottonwood leaves, color strata bands, and widening rooms; Day 17's burst of color strokes and instrument stage; Day 18's ribbon hem, herringbone brick, and lamplight; Day 19's thirds, sunflowers, and "rain, sun, or snow" weather print; Day 20's cutouts lifted over the frame edge, held-out gestures, ledger rules, a tagline set one word per color band, and monumental type between rules with photos that turn from gray to color; and Day 21's belay rope pulled taut, edge-to-edge photo rows that step together, a phone receiver, solid corner anchors under photos, and a shared table with chairs. You can see earlier days under `sites/` only to avoid repeating them.

**Your assignments.** To keep five concepts from opening on the same picture, line, face, and color, each key gets its own:

- **Lead photo:** your first screen leads with **{PHOTO}** (from `photos/`). Use other photos anywhere below, but not another key's lead photo ({OTHER_PHOTOS}) on your first screen. If yours truly can't carry your idea, say why in your README and use the closest alternative that isn't assigned to another key.
- **Headline:** **{HEADLINE}** (brief section 2). You may set it in caps, sentence case, or title case, and break it across lines, but don't change its words.
- **Display face:** **{FONT}**, from Google Fonts, as your substitute for the brand's Gotham XNarrow Black Italic (brief section 6). Pick your own text face to pair with it (not Inter, and not system fonts only), and argue for both in your README.
- **First-screen color:** your first screen is a solid field of **{GROUND}** (brief section 6). The rest of the palette is yours to use, but keep the brand's own colors.
- **Quote:** {QUOTE}

**Top actions, and the move.** A Denverite who needs a bike or needs theirs fixed, on any budget, and a donor in December must both find their way on the first screen of a phone without opening a menu:

- **Donate** is the one solid button in the header, to the Colorado Gives page (https://www.coloradogives.org/organization/bikestogether).
- A way to **get or fix a bike** (Learn + Repair, pay what you can down to $0, and Get a bike) is a clear second action, as a text link or outline control, to https://www.bikestogether.org/services and https://www.bikestogether.org/shop, with the shop's phone as a `tel:` link, (720) 403-8757.
- **The move, in one plain line, near the top:** the shop is closed for the move and plans to reopen January 20, 2027, at 2617 W Holden Pl, with a link to https://www.bikestogether.org/move. No countdown, no pop-up, no banner that covers anything.
- **Volunteer** and **Donate a bike** are text links. Volunteer applications are closed until early 2027 (brief section 3), so say so honestly or link the page that says so.

Body text at least 18 px on phones and 19 to 20 px on desktop, generous line height, tap targets at least 48 px, no thin light-gray text, no tiny caps, and no motion that moves the thing someone is trying to read. The site's own habit of long paragraphs set in condensed caps is part of what's broken: set running text in sentence case.

Lead with people, with care. Never set text over a face, never name anyone the site doesn't name (photos.md), never caption anyone as low-income or as a scholarship, court-ordered, or GEM participant unless the site does, and never put a quote beside a photo of someone who didn't say it.

Build a working static homepage prototype (HTML, CSS, and a little JS, no framework and no build step) in `sites/bikestogether/concepts/{KEY}/`, with `index.html` as the entry and every asset inside that folder (copy the photos you use into `sites/bikestogether/concepts/{KEY}/assets/`, resized and compressed: about 2000 px wide at most for full-bleed, WebP or JPEG, so the folder stays under about 8 MB). Many people photos are 1024 px wide: don't stretch a small photo across 1440 px and call it full-bleed. Fonts: self-host them in the folder or load them from Google Fonts. No other outside scripts, no analytics, no trackers, no embedded forms, no embedded maps, and no embedded videos. Add `<meta name="robots" content="noindex, nofollow">`. The page must open correctly from a static server at any sub-path (use relative URLs only).

It must:

- work at 1440 px and 390 px wide with no horizontal scroll (check `document.documentElement.scrollWidth <= innerWidth` at both)
- show the top actions at the top as described above. On a phone, put them in the header or a slim dock. Say in your README which control is the one solid button and why.
- meet WCAG AA contrast for all text (brief section 6: hot pink, sky blue, and sun yellow all carry **black** text; white only on black or deep magenta; yellow on pink only for large display type, never for body text or buttons), have visible focus states, logical headings (one h1), alt text on every image, `lang="en"`, and work with the keyboard
- follow the principles Haydn approved on Day 8 (imagery, scrolling, and clear calls to action), expressed in this concept's own way:
  - a headline that says what Bikes Together does in its own words (your assigned option), not its name, its vision, or a slogan
  - the org's own photography doing the heavy lifting; no text over faces on phones (show the photo first, the copy below on a solid brand color)
  - scroll-driven motion invented for this org's content, CSS-only (scroll-driven animations with `animation-timeline: view()` or `scroll()`), gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with a complete, good-looking static page without it. Notes from Days 8 and 11: set `animation-timeline` in its own declaration after any `animation` shorthand, since the shorthand resets it; and use `overflow: clip`, not `overflow: hidden`, on any ancestor of a `view()` animation, or the timeline freezes. Keep one or two motions that mean something; motion everywhere reads as slop, and it must never move text while someone reads it.
  - one clear primary button per block plus one or two text links
  - a home page of about 450 words or fewer of visible text (the footer's contact block doesn't count), so its purpose is clear in five seconds
  - the org's own brand colors (hot pink `#FF2B93`, sun yellow `#FFF05C`, sky blue `#00B2E4`, black, and white or the booklet's warm paper `#FAFAF8`; deep magenta `#B00D5D` if you need a dark pink that carries white text) and your assigned display face. A neutral hairline editorial look read as "boring."
  - give the palette a short list of role tokens so one color has one job, and declare the text and UI pairs you use with their contrast in your README (Day 11 lesson)
- use Bikes Together's own words for section headings too (Day 15 lesson: a concept's invented headings were filed as high). Take headings from the brief and crawl ("Learn + Repair," "Get a bike," "Bike Shop," "Donate Bikes + Bike Items," "Mechanics Classes," "Gender Equity Mechanics," "Bike Repair Clinics," "Our Story," "Next up: Sun Valley," "We are moving!," "Help us build a community bike hub in Sun Valley," "Volunteering at BT," "Learn what you can, share what you know!," "Location, contact, and hours"), program names, or plain labels of a word or two ("Donate," "Volunteer," "Visit"). No slogans of your own.
- keep content aligned to one shared grid (Haydn flagged weird alignment on Day 10): one container and one column grid for every section, so text, photos, and color patches share the same column lines at 1440, 1024, 768, and 390. No stair-stepped edges at arbitrary insets, no slim gaps where a patch meets a photo, and no half-empty boxes: size each patch to its content, and don't pair a short heading column with a tall list. Check the edges at all four widths before you finish.
- hold the whole page to the first screen's scale (Day 13: "as you scroll down it feels compact and sloppy"): generous section spacing, big section heads, one measure for body text (about 60 to 75 characters), and photos placed on the grid, not dropped wherever they fit. A heading never sits alone over a tall empty column (Day 14).
- avoid AI slop: no stat strips of numbers (if you use a number, put it in a sentence and cite the page in your README), no invented numbers, no stock photos, no fake quotes or testimonials, no uppercase letter-spaced eyebrow labels on every section, no numbered 01–04 circles or steps, no rows of equal-width text cards, no carousels, no partner-logo walls or marquees, no paired pill buttons in every section, no generic gradients or glassmorphism, no emoji or checkmark bullets, and no ledes in quote marks
- link real destinations from brief sections 3, 5, and 8 so the prototype is clickable. Show no dated event other than the January 20, 2027 reopening line.
- include a small, quiet "About this preview" note in the footer: "A volunteer-built concept for Bikes Together, not their official site." with a link to https://elf.rolln.ai/

## House rules

- Never invent copy, stats, quotes, names, prices, hours, or dates. Use only the org's own words and facts from the brief and crawl. You may shorten and arrange their words; you may write short labels (button text, nav items) in plain words.
- Always use Oxford commas. Never use em dashes (and no spaced en dash in their place) in anything you write: page text, alt text, README, commit messages. Bikes Together's own quoted words keep their own punctuation.
- Don't fix their typos silently; list them in your README as suggested edits if you show that text.
- Use only files from `sites/bikestogether/docs/photos/` (and `photos/brand/`).
- No outreach of any kind (no email, no posts, no forms submitted to the live site). No merging, no PRs, no deploys, no hub changes, and don't edit anything outside `sites/bikestogether/concepts/{KEY}/`.

## Deliverables in `sites/bikestogether/concepts/{KEY}/`

1. `index.html` plus its CSS, JS, fonts, and `assets/`.
2. `README.md`: the idea in two sentences, then type, palette (role tokens and the contrast pairs you checked), layout and grid, motion (and what it does with reduced motion), what it would do on inner pages (Learn + Repair and service, Get a bike, Bike parts, Donate a bike, Mechanics Classes, GEM, Bike Repair Clinics, Volunteer, Donate and the New Hub campaign, Our Story and staff, Work with us, and Contact and the new shop), the photos used, and any judgment calls or suggested edits to the org's copy.
3. `concept.json`: `{"key":"{KEY}","model":"{MODEL}","title":"<a short name for the concept>","idea":"<one sentence>"}`
4. Screenshots as PNG in `screens/`: `desktop-first.png` (1440×900 viewport), `desktop-full.png` (1440 wide, full page), `mobile-first.png` (390×844, deviceScaleFactor 2), `mobile-full.png` (390 wide, full page). For full pages, emulate `reducedMotion: 'reduce'` (scroll-pinned sections leave blank stretches otherwise), scroll top to bottom so lazy images load, then return to the top. Put the script you used in `screens/shoot.mjs` (run it from the repo root with Playwright from the root `node_modules`). Run it in the foreground with a timeout (for example `timeout 180 node …`), never in the background, and commit your work before you shoot, so a hung browser can't lose it. Look at your own screenshots and fix what's off before you finish.

## Finish

Commit only your concept folder on a new branch `t3/day-22-bikestogether-concept-{KEY}` and push it to origin (`git push -u origin t3/day-22-bikestogether-concept-{KEY}`). End your final message with: the branch name, the commit SHA, the list of files, the concept title and one-line idea, and anything you couldn't finish. You have about two hours; a finished, polished homepage beats an ambitious half-built one.
