Elf Days, Day 20: one homepage concept for Colorado Farm to Table (Salida, Colorado). Your concept key is `{KEY}` and you are {MODEL}.

## Context

Elf Days (repo rolln-ai/elf) rebuilds one Colorado nonprofit's website a day, for free. Today five models each design one homepage concept for the same nonprofit, working in parallel from the same shared brief. Haydn picks one in the morning, and it gets built out. Your job is one strong, original, working homepage prototype. Work alone: no subagents, no questions (nobody is awake), make sensible calls and write them down in your README.

Colorado Farm to Table (CFTT) is a nonprofit farm in Salida, in the Arkansas Valley under the Collegiate Peaks. Its mission: "to sustainably grow nutritious vegetables for donation to those in need of healthy food throughout Colorado." It began in 1996, when "career farmer Tony Madone Jr. planted a two-acre garden in Salida and donated every harvest to those in need," and it turned 30 this year. Today one full-time farmer, T.J. McDaniel, and about 100 volunteers grow cabbage, broccoli, and squash on a 15-acre farm on Hwy 291 and in a greenhouse in Smeltertown, picking on weekday mornings from 7:50 to 11 so the produce can go out the same day. In 2025 they gave away 98,999 pounds, free, to 24 food banks, soup kitchens, and pantries in nine counties. This December's Colorado Gives campaign asks for $50,000 for a smaller 50 hp tractor, because T.J.'s Massey 856 is 50 years old and needs another engine rebuild.

You are in your own git worktree of the repo, started from branch `t3/day-20-farmtotable`. Use the repo root as your working directory. Node is managed with fnm (`eval "$(fnm env)" && fnm use`), and the repo uses pnpm (`pnpm install --frozen-lockfile` gives you `playwright` and `sharp` in the root `node_modules`).

## Read first, in this order

1. `sites/farmtotable/docs/brief.md`: the shared brief. Mission (section 1), headline options in their own words (section 2), audiences and top tasks (section 3; note there is no "Get help" path, because the food reaches people through partner food banks), every fact you may use with its source (section 4; the numbers disagree from page to page), contacts and links (section 5), brand colors and type with contrast (section 6), what's broken on the current site (section 7), and the forms and links inventory (section 8).
2. `sites/farmtotable/docs/photos.md`: the photo inventory. Read "Names and dignity" before you place a single photo. Photos are in `sites/farmtotable/docs/photos/`, the logo in `photos/brand/`.
3. `BUILD_STANDARD.md`, above all "No AI-slop design" (including "Banned patterns," "Required instead," and "Checks every design review runs") and "Writing rules."
4. `docs/LESSONS_LEARNED.md`: the "Day 8," "Day 10," "Day 11," "Day 13," "Day 14," "Day 15," and "Day 18" sections.
5. `docs/science-led-design.md` (skim; rule 1 is "lead with people").
6. The crawl in `sites/farmtotable/docs/crawl/` when you need a page's exact words (`index.md` is the home page; also `about.md`, `volunteer.md`, `current-openings.md`, `team.md`, `impact.md`, `partners.md`, `members-and-partners.md`, `colorado-gives-day.md`, `donations-appreciated.md`, and the posts `post__cftt-celebrates-30-years-of-service.md`, `post__cftt-delivers-nearly-100000-pounds-of-fresh-produce-to-coloradans.md`, `post__t-j-needs-a-new-tractor.md`, `post__your-gift-gets-us-moving-help-tj-get-a-tractor-for-colorado-farm-to-table.md`, `post__meet-tj-mcdaniel-cftt-farm-manager-director.md`, `post__the-farm.md`, `post__residents-glean-tons-of-produce.md`, and `post__recent-planting-at-colorado-farm-to-table-promises-a-bountiful-harvest-for-families-in-need.md`).
7. Don't crawl coloradofarmtotable.org: everything you need is local. Links in your prototype may point there; just don't load them.
8. Look at the before screenshots in `src/content/days/farmtotable/captures/` so you know what you are replacing.

## What to make

Invent ONE original concept of your own: a big idea tied to this organization, plus type, palette, layout, and motion that grow from that idea. Find it in the crawl and the photos, not in a list. It must not be a template, and it must not reuse earlier days' concepts. Every Elf Day site must look and feel different. In particular, don't copy Day 8 (Full Circle of Lake County): its hero zoom, word light-up, stacking color cards, drifting photo rows, and parallax were right for that org, not a kit to reuse.

**Obvious moves to avoid.** Five models get this same brief tonight. On Day 12 and again on Day 19, most of the five locked onto the same idea, the most "designable" thing in the brief, and three led with the same photo. For a farm that gives food away, the obvious moves are:

- crop rows or furrow lines (the logo's field stripes) drawn across every section, or rows that "plant themselves" as you scroll
- the logo's sunrise and mountain triangle, or a mountain-ridge silhouette along a section edge
- a seasonal calendar or month-by-month timeline from April to October (James Oberheide's poem "The Farm" runs that way; you may quote it, but it can't be the structure)
- seed packets, a seed catalog, or a "From Seed to Plate" journey with steps
- a pounds counter, a scale, a weight readout, or 98,999 as a giant number
- a tractor-fund progress bar or thermometer
- a plate, fork and knife, or table setting ("farm to table" taken literally)
- a road map or route from the farm to food banks with pins, or a Colorado map with nine counties lit
- vegetables or plants that grow, sprout, or bloom on scroll, and hand-drawn vegetable doodles
- produce crate labels, farm-stand chalkboards, price tags, kraft paper, or burlap
- a 1996 to 2026 anniversary timeline

If your first idea is one of those, take your second, or say in your README exactly why yours is different. Distinct is better than safe.

**Stay off what earlier days already did.** Day 7 (Loveland Youth Gardeners, also growing food) used a crew tee, name tag, pennant, and season sheet. Day 15's GPT concept was a San Luis Valley produce label. Also stay off Day 9's and Day 14's pairs, split frames, slashes, and side-by-side seams; Day 10's mosaic tiles; Day 11's doors, thresholds, and keys; Day 12's stones and painted edges; Day 13's clock, weekday menu grid, and "one day at" timelines; Day 15's street walk, signboard, round seals, and pen-drawn ground line; Day 16's perches, cottonwood leaves, color strata bands, and widening rooms; Day 17's burst of color strokes and instrument stage; Day 18's ribbon hem, herringbone brick, and lamplight; and Day 19's thirds, sunflowers, and "rain, sun, or snow" weather print. You can see earlier days under `sites/` only to avoid repeating them.

**The first audience is a donor, and it's December.** Within the first screen, on a phone, a visitor should learn what CFTT does (grows vegetables to give away to food banks across Colorado, from a farm in Salida) and see Donate. Colorado Gives Day was December 8, so don't say "today" or count down; the tractor campaign page is live and the general giving page is always open (brief section 3). **Volunteers are the second audience:** one clear path to sign up (ChaffeeVolunteers.org), with what to expect (weekday mornings, April to October, no experience needed, bring gloves, a water bottle, a hat, and sunscreen) and the Spanish page. There is no "Get help" button: CFTT doesn't hand out food to the public. Don't invent one, and don't put a hunger statistic in the hero. Body text at least 18 px on phones and 19 to 20 px on desktop, generous line height, tap targets at least 48 px, no thin light-gray text, no tiny caps, and no motion that moves the thing someone is trying to read.

Lead with people. The photos are unusually good: volunteers in hats cutting cabbage and broccoli under the peaks, a red tractor and trailer, T.J. in the broccoli (photos.md). Never set text over a face, never name anyone the site doesn't name, never suggest that anyone pictured is a recipient of food, and never put a quote beside a photo of someone who didn't say it. Don't all lead with the same photo: photos.md lists several full-bleed candidates without ranking them, and five designers share it.

Build a working static homepage prototype (HTML, CSS, and a little JS, no framework and no build step) in `sites/farmtotable/concepts/{KEY}/`, with `index.html` as the entry and every asset inside that folder (copy the photos you use into `sites/farmtotable/concepts/{KEY}/assets/`, resized and compressed: about 2000 px wide at most for full-bleed, WebP or JPEG, so the folder stays under about 8 MB). Some photos are small (T.J. in the greenhouse is 640 px; several are under 800 px): don't stretch a small photo across 1440 px and call it full-bleed. Fonts: self-host them in the folder or load them from Google Fonts. No other outside scripts, no analytics, no trackers, no embedded forms, no embedded maps, and no embedded videos. Add `<meta name="robots" content="noindex, nofollow">`. The page must open correctly from a static server at any sub-path (use relative URLs only).

It must:

- work at 1440 px and 390 px wide with no horizontal scroll (check `document.documentElement.scrollWidth <= innerWidth` at both)
- show the top actions at the top: **Donate** (one solid button in the header and on a phone, in the header or a slim dock) and **Volunteer** as a text link beside it. Pick which donate URL the button uses (brief section 3) and say why in your README.
- meet WCAG AA contrast for all text (brief section 6: Blue Sky, Yellow Corn, and Green Energy fail under white text, so they carry dark text or act as fills; Green Field, Red Dirt, and the deep teal carry white), have visible focus states, logical headings (one h1), alt text on every image, `lang="en"`, and work with the keyboard
- follow the principles Haydn approved on Day 8 (imagery, scrolling, and clear calls to action), expressed in this concept's own way:
  - a headline that says what CFTT does in its own words (use one of the options in brief.md section 2, or shorten one by cutting), not its name, the tagline alone, or a slogan
  - the org's own photography doing the heavy lifting; no text over faces on phones (show the photo first, the copy below on a solid brand color)
  - scroll-driven motion invented for this org's content, CSS-only (scroll-driven animations with `animation-timeline: view()` or `scroll()`), gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with a complete, good-looking static page without it. Notes from Days 8 and 11: set `animation-timeline` in its own declaration after any `animation` shorthand, since the shorthand resets it; and use `overflow: clip`, not `overflow: hidden`, on any ancestor of a `view()` animation, or the timeline freezes. Keep one or two motions that mean something; motion everywhere reads as slop, and it must never move text while someone reads it.
  - one clear primary button per block plus one or two text links
  - a home page of about 450 words or fewer of visible text (the footer's contact block doesn't count), so its purpose is clear in five seconds
  - the org's own brand colors (the seal's seven named colors and the site's deep teal and Donate orange; brief section 6) and its display face (Wix Madefor Display, which is on Google Fonts, or a face you argue fits the seal better). A neutral hairline editorial look read as "boring."
  - give the palette a short list of role tokens so one color has one job, and declare the text and UI pairs you use with their contrast in your README (Day 11 lesson)
- use CFTT's own words for section headings too (Day 15 lesson: a concept's invented headings were filed as high). Take headings from the brief and crawl ("Our Mission," "Our History," "Get Involved," "How to Volunteer with CFTT," "Our Impact," "Our Partners," "Harvest Circle," "Make a donation," "Meet TJ McDaniel," "The Farm," "Grow More. Give More. Feed More."), program and post titles, or plain labels of a word or two ("Donate," "Volunteer," "Partners," "Our story"). No slogans of your own.
- keep content aligned to one shared grid (Haydn flagged weird alignment on Day 10): one container and one column grid for every section, so text, photos, and color patches share the same column lines at 1440, 1024, 768, and 390. No stair-stepped edges at arbitrary insets, no slim gaps where a patch meets a photo, and no half-empty boxes: size each patch to its content, and don't pair a short heading column with a tall list. Check the edges at all four widths before you finish.
- hold the whole page to the first screen's scale (Day 13: "as you scroll down it feels compact and sloppy"): generous section spacing, big section heads, one measure for body text (about 60 to 75 characters), and photos placed on the grid, not dropped wherever they fit. A heading never sits alone over a tall empty column (Day 14).
- avoid AI slop: no stat strips of numbers (if you use a number, put it in a sentence and cite the page in your README), no invented numbers, no stock photos (the Unsplash corn and Wix library tiles are already left out; add none), no fake quotes or testimonials (the quotes in brief section 4 are real; quote them verbatim with the name as the site gives it), no uppercase letter-spaced eyebrow labels on every section, no numbered 01–04 circles or steps, no rows of equal-width text cards, no carousels, no partner-logo walls or marquees, no paired pill buttons in every section, no generic gradients or glassmorphism, no emoji or checkmark bullets, and no ledes in quote marks
- link real destinations from brief sections 3 and 5 so the prototype is clickable, with the phone as a `tel:` link. Show a dated event only if you also hide it after its date with a small script (there are no 2026 event dates on the site, so you probably show none).
- include a small, quiet "About this preview" note in the footer: "A volunteer-built concept for Colorado Farm to Table, not their official site." with a link to https://elf.rolln.ai/

## House rules

- Never invent copy, stats, quotes, names, prices, hours, or dates. Use only the org's own words and facts from the brief and crawl. You may shorten and arrange their words; you may write short labels (button text, nav items) in plain words.
- Always use Oxford commas. Never use em dashes (and no spaced en dash in their place) in anything you write: page text, alt text, README, commit messages. CFTT's own quoted words keep their own punctuation.
- Don't fix CFTT's typos silently; list them in your README as suggested edits if you show that text.
- Use only files from `sites/farmtotable/docs/photos/` (and `photos/brand/`).
- No outreach of any kind (no email, no posts, no forms submitted to the live site). No merging, no PRs, no deploys, no hub changes, and don't edit anything outside `sites/farmtotable/concepts/{KEY}/`.

## Deliverables in `sites/farmtotable/concepts/{KEY}/`

1. `index.html` plus its CSS, JS, fonts, and `assets/`.
2. `README.md`: the idea in two sentences, then type, palette (role tokens and the contrast pairs you checked), layout and grid, motion (and what it does with reduced motion), what it would do on inner pages (About and Our History, Our Team, Our Impact, Volunteer and the Spanish page, Donate and the tractor campaign, Harvest Circle, Partners, Blog and newsletter, Contact and finding the farm), the photos used, and any judgment calls or suggested edits to the org's copy.
3. `concept.json`: `{"key":"{KEY}","model":"{MODEL}","title":"<a short name for the concept>","idea":"<one sentence>"}`
4. Screenshots as PNG in `screens/`: `desktop-first.png` (1440×900 viewport), `desktop-full.png` (1440 wide, full page), `mobile-first.png` (390×844, deviceScaleFactor 2), `mobile-full.png` (390 wide, full page). For full pages, emulate `reducedMotion: 'reduce'` (scroll-pinned sections leave blank stretches otherwise), scroll top to bottom so lazy images load, then return to the top. Put the script you used in `screens/shoot.mjs` (run it from the repo root with Playwright from the root `node_modules`). Run it in the foreground with a timeout, never in the background, and commit your work before you shoot, so a hung browser can't lose it. Look at your own screenshots and fix what's off before you finish.

## Finish

Commit only your concept folder on a new branch `t3/day-20-farmtotable-concept-{KEY}` and push it to origin (`git push -u origin t3/day-20-farmtotable-concept-{KEY}`). End your final message with: the branch name, the commit SHA, the list of files, the concept title and one-line idea, and anything you couldn't finish. You have about two hours; a finished, polished homepage beats an ambitious half-built one.
