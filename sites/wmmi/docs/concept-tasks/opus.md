Elf Days, Day 23: one homepage concept for the Western Museum of Mining & Industry (Colorado Springs, Colorado). Your concept key is `opus` and you are Claude Opus 5.5.

## Context

Elf Days (repo rolln-ai/elf) rebuilds one Colorado nonprofit's website a day, for free. Today five models each design one homepage concept for the same nonprofit, working in parallel from the same shared brief. Haydn picks one in the morning, and it gets built out. Your job is one strong, original, working homepage prototype. Work alone: no subagents, no questions (nobody is awake), make sensible calls and write them down in your README.

The Western Museum of Mining & Industry (WMMI) is a 501(c)(3) museum and 27-acre historic campus at the north edge of Colorado Springs, "committed to preserving and interpreting the rich mining history of Colorado and the American West." "Open since 1970, WMMI proudly features working machinery, a model mining drift and gold panning stations in the 12,200 square foot exhibit hall, plus historic buildings and machinery on our beautiful 27 acre campus." Its machines run: the 1895 Corliss Steam Engine, 35 tons, is "fully operational," and the Yellow Jacket II stamp mill is one of only 13 such mills in the United States. Docents lead school tours (over 5,000 Colorado school children in 2024), and families come for gold panning ("Keep what you Find"), the glowing fluorescent minerals, STEAM Camp, Homeschool Days, the Reynolds House, monthly lectures, and the October pumpkin patch. It is open Monday to Saturday, 9am to 4pm, at 225 North Gate Blvd.

You are in your own git worktree of the repo, started from branch `t3/day-23-wmmi`. Use the repo root as your working directory. Node is managed with fnm (`eval "$(fnm env)" && fnm use`), and the repo uses pnpm (`pnpm install --frozen-lockfile` gives you `playwright` and `sharp` in the root `node_modules`).

## Read first, in this order

1. `sites/wmmi/docs/brief.md`: the shared brief. Mission (section 1), headline options in their own words (section 2), audiences and top tasks (section 3), every fact you may use with its source (section 4), contacts (section 5), brand colors, type, and contrast (section 6), what's broken on the current site (section 7), and the forms and links inventory (section 8).
2. `sites/wmmi/docs/photos.md`: the photo inventory. Read "Left out on purpose" before you place a single photo. Only files in `sites/wmmi/docs/photos/` may be used. The logo is in `photos/brand/`.
3. `BUILD_STANDARD.md`, above all "No AI-slop design" (including "Banned patterns," "Required instead," and "Checks every design review runs") and "Writing rules."
4. `docs/LESSONS_LEARNED.md`: the "Day 8," "Day 10," "Day 11," "Day 13," "Day 14," "Day 15," "Day 18," and "Day 22" sections.
5. `docs/science-led-design.md` (skim; rule 1 is "lead with people").
6. The crawl in `sites/wmmi/docs/crawl/` when you need a page's exact words. `page--home.md` is the home page; `full-text/page--*.txt` holds every page's whole text, including what the site hides in lightboxes. Useful pages: `page--plan-your-visit--outdoor-exhibits-and-historic-campus`, `page--plan-your-visit--exhibits`, `page--plan-your-visit` (admission), `page--get-involved--donations`, `page--get-involved--membership`, `page--get-involved--volunteer`, `page--education--school-trips`, `page--education--in-reach-details`, `page--education--outreaches`, `page--education--steam-camps`, `page--education--homeschool-days`, `page--who-we-are--mission-history`, `page--who-we-are--board-members`, `page--research`, and `page--news-events--rental-facilities`.
7. Don't crawl wmmi.org: everything you need is local. Links in your prototype may point there; just don't load them.
8. Look at the before screenshots in `src/content/days/wmmi/captures/` so you know what you are replacing.

## What to make

Invent ONE original concept of your own: a big idea tied to this museum, plus type, palette, layout, and motion that grow from that idea. Find it in the crawl and the photos, not in a list. It must not be a template, and it must not reuse earlier days' concepts. Every Elf Day site must look and feel different. In particular, don't copy Day 8 (Full Circle of Lake County): its hero zoom, word light-up, stacking color cards, drifting photo rows, and parallax were right for that org, not a kit to reuse.

Haydn's taste, from Day 18: one bold idea, committed at real scale, in solid color fields and big type. A stack of motifs read as "messy and ai sloppy"; a timid paper layout read as "plain and boring." From Day 17: check the first scroll below the hero, not only the first screen, and don't drop a bright full-bleed photo band right under a dark hero.

**Obvious moves to avoid.** Five models get this same brief tonight. On Days 12 and 19 to 22, most of the five locked onto the same idea, the most "designable" thing in the brief. For a mining and machinery museum, the obvious moves are:

- gears, cogs, flywheels, or governors that spin or turn on scroll, or pistons that pump (the logo is a cog; showing the logo is fine, animating it is the obvious move)
- scrolling "down the shaft": a mine cage or elevator, a depth gauge in feet, a headframe, or sections as levels underground; and rock strata or core-sample layers (Day 16 already did strata bands)
- a mine cart or ore car rolling on rails across the page, or a track that links sections
- a headlamp, carbide lamp, or flashlight cone that reveals content in the dark; or a "lights off" blacklight mode that makes the page glow like the fluorescent minerals
- gold: glitter, nuggets, a swirling gold pan, "Eureka!", or a Pikes Peak or Bust wagon
- steam or smoke puffs, pressure-gauge needles that sweep, or stamp-mill stamps that pound
- crossed picks and shovels as bullets or icons, dynamite, or old-west wood-type posters, wanted posters, saloon signs, parchment, sepia or aged-paper filters, and "Est. 1970" badges
- blueprints, patent drawings, or a technical-drawing grid as the page's look
- a timeline from 1895 or 1970, or a stats wall or counters that animate (1970, 27 acres, 12,200 square feet, 35 tons, 50 states, 45 countries, 5,000 children)
- "Visit. Learn. Support." or any three-chapter split as three columns or three cards
- the split hero: headline in a left column and one photo in a right column (or mirrored). Your first-screen structure is assigned below.
- rounded photo frames on every photo (three of Day 22's five did this)

If your first idea is one of those, take your second, or say in your README exactly why yours is different. Distinct is better than safe.

**Stay off what earlier days already did.** Day 7 (Loveland Youth Gardeners) used a crew tee, name tag, pennant, and season sheet. Also stay off Day 9's and Day 14's pairs, split frames, slashes, and side-by-side seams; Day 10's mosaic tiles; Day 11's doors, thresholds, and keys; Day 12's stones and painted edges; Day 13's clock, weekday menu grid, and "one day at" timelines; Day 15's street walk, signboard, round seals, and pen-drawn ground line; Day 16's perches, cottonwood leaves, color strata bands, and widening rooms; Day 17's burst of color strokes and instrument stage; Day 18's ribbon hem, herringbone brick, and lamplight; Day 19's thirds, sunflowers, and weather print; Day 20's cutouts lifted over the frame edge, held-out gestures, ledger rules, a tagline set one word per color band, and monumental type between rules with photos that turn from gray to color; Day 21's belay rope pulled taut, edge-to-edge photo rows that step together, a phone receiver, solid corner anchors under photos, and a shared table with chairs; and Day 22's big slanted plus that draws itself, giant question marks that turn into exclamation marks, an exploded hub diagram, four-ink screenprint registration, and a sky-blue question poster. You can see earlier days under `sites/` only to avoid repeating them.

**Your assignments.** To keep five concepts from opening on the same picture, line, face, color, and layout, each key gets its own:

- **Lead photo:** your first screen leads with **docent-kids-machine-hall.jpg (1200×825: show it at or below its own size)** (from `photos/`). Use other photos anywhere below, but not another key's lead photo (`inreach-girl-minerals.jpg`, `homeschool-surveying-campus.jpg`, `kids-gold-panning-trough.jpg`, `steam-camp-glass.jpg`) on your first screen. `corliss-engine-hall.jpg`, the museum's signature view, is nobody's first-screen photo; anyone may use it lower down. If your photo truly can't carry your idea, say why in your README and use the closest alternative that isn't assigned to another key.
- **Headline:** **"Our rich, western history comes to life with interactive exhibits, knowledgeable and entertaining docents, Gold Panning and more." (option 5)** (brief section 2). You may set it in caps, sentence case, or title case, and break it across lines, but don't change its words or fix its punctuation (list any slip as a suggested edit).
- **Display face:** **Unbounded, Black or ExtraBold (800 to 900): the live site's own display face, pushed heavier**, from Google Fonts. Pick your own text face to pair with it (DM Sans is the live site's text face and is allowed; not Inter, and not system fonts only), and argue for both in your README.
- **First-screen color:** your first screen is a solid field of **logo black #231F20** (brief section 6). The rest of the palette is yours to use, but keep the brand's own colors.
- **First-screen structure:** Type leads: the headline runs the full container width at real scale, and the photo sits on the grid below or inside it, never beside it as a column.
- **Line:** none: the museum's most quotable line, "If it can't be grown, it must be mined.", belongs to another key; don't use it.

**Top actions.** A family deciding whether to visit this week, a teacher booking a field trip, and a December donor must all find their way on the first screen of a phone without opening a menu:

- **Museum Tickets** is the one solid button in the header, to https://fareharbor.com/wmmi/items/77485/.
- **Donate** is a clear second action in the header (an outline control or a strong text link), to https://wmmi.org/get-involved/donations.html.
- **Hours and where it is, in one plain line near the top:** open Monday to Saturday, 9am to 4pm, at 225 North Gate Blvd, Colorado Springs, linking to https://wmmi.org/plan-your-visit/. No holiday hours and no dated events.
- **Volunteer**, **Become a Member**, and **Field trips** are text links lower on the page (https://wmmi.org/get-involved/volunteer.html, https://wmmi.org/get-involved/membership.html, https://wmmi.org/education/school-trips.html).

Body text at least 18 px on phones and 19 to 20 px on desktop, generous line height, tap targets at least 48 px, no thin light-gray text, no tiny caps, and no motion that moves the thing someone is trying to read.

Lead with people, with care. Never set text over a face, never name anyone the site doesn't name (photos.md), never caption a photo with a role the site doesn't give, and never put a quote beside a photo of someone who didn't say it. The site has no testimonials: use none.

Build a working static homepage prototype (HTML, CSS, and a little JS, no framework and no build step) in `sites/wmmi/concepts/opus/`, with `index.html` as the entry and every asset inside that folder (copy the photos you use into `sites/wmmi/concepts/opus/assets/`, resized and compressed: about 2000 px wide at most for full-bleed, WebP or JPEG, so the folder stays under about 8 MB). Several people photos are 1000 to 1500 px wide: don't stretch a small photo across 1440 px and call it full-bleed. Fonts: self-host them in the folder or load them from Google Fonts. No other outside scripts, no analytics, no trackers, no embedded forms, no embedded maps, and no embedded videos. Add `<meta name="robots" content="noindex, nofollow">`. The page must open correctly from a static server at any sub-path (use relative URLs only).

It must:

- work at 1440 px and 390 px wide with no horizontal scroll (check `document.documentElement.scrollWidth <= innerWidth` at both)
- show the top actions at the top as described above. On a phone, put them in the header or a slim dock. Say in your README which control is the one solid button and why.
- meet WCAG AA contrast for all text (brief section 6: white or cream on maroon, deep maroon, copper, or black; maroon, copper, or ink on white or cream; **never** maroon or copper on black), have visible focus states, logical headings (one h1), alt text on every image, `lang="en"`, and work with the keyboard
- follow the principles Haydn approved on Day 8 (imagery, scrolling, and clear calls to action), expressed in this concept's own way:
  - a headline that says what WMMI does in its own words (your assigned option), not its name, its vision, or a slogan like "Get in on the action!"
  - the museum's own photography doing the heavy lifting; no text over faces on phones (show the photo first, the copy below on a solid brand color)
  - scroll-driven motion invented for this museum's content, CSS-only (scroll-driven animations with `animation-timeline: view()` or `scroll()`), gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with a complete, good-looking static page without it. Notes from Days 8 and 11: set `animation-timeline` in its own declaration after any `animation` shorthand, since the shorthand resets it; and use `overflow: clip`, not `overflow: hidden`, on any ancestor of a `view()` animation, or the timeline freezes. From Day 22: check a scroll-drawn shape's in-between states, not just its start and end, and look at the first screen at 1440 by 1110 as well as 1440 by 900. Keep one or two motions that mean something; motion everywhere reads as slop, and it must never move text while someone reads it.
  - one clear primary button per block plus one or two text links
  - a home page of about 450 words or fewer of visible text (the footer's contact block doesn't count), so its purpose is clear in five seconds
  - the museum's own brand colors (maroon `#7D0C00`, deep maroon `#4A0700`, logo maroon `#5E0000`, copper `#7D4500`, cream `#E9E3B8`, logo black `#231F20`, ink `#222222`, white) and your assigned display face. A neutral hairline editorial look read as "boring."
  - give the palette a short list of role tokens so one color has one job, and declare the text and UI pairs you use with their contrast in your README (Day 11 lesson)
- use WMMI's own words for section headings too (Day 15 lesson: a concept's invented headings were filed as high). Take headings from the brief and crawl ("Plan your visit," "Become a Member," "Volunteer," "Farmhouse Tours," "Stamp Mill," "Panning for Gold!," "Walk Through Mine Drift," "Fluorescent Minerals Exhibit," "What's Mined is Yours," "Field Trips & School Tours," "STEAM Camp," "Homeschool Days," "You can make a difference!," "Visit the unique WMMI Library," "Our History"), exhibit and program names, or plain labels of a word or two ("Donate," "Visit," "Hours"). No slogans of your own.
- keep content aligned to one shared grid (Haydn flagged weird alignment on Day 10): one container and one column grid for every section, so text, photos, and color patches share the same column lines at 1440, 1024, 768, and 390. No stair-stepped edges at arbitrary insets, no slim gaps where a patch meets a photo, and no half-empty boxes: size each patch to its content, and don't pair a short heading column with a tall list. Check the edges at all four widths before you finish.
- hold the whole page to the first screen's scale (Day 13: "as you scroll down it feels compact and sloppy"): generous section spacing, big section heads, one measure for body text (about 60 to 75 characters), and photos placed on the grid, not dropped wherever they fit. A heading never sits alone over a tall empty column (Day 14).
- avoid AI slop: no stat strips of numbers (if you use a number, put it in a sentence and cite the page in your README), no invented numbers, no stock photos, no fake quotes or testimonials, no uppercase letter-spaced eyebrow labels on every section, no numbered 01–04 circles or steps, no rows of equal-width text cards, no carousels, no partner-logo walls or marquees, no paired pill buttons in every section, no generic gradients or glassmorphism, no emoji or checkmark bullets, and no ledes in quote marks
- link real destinations from brief sections 3, 5, and 8 so the prototype is clickable. Show no dated event and no holiday hours.
- include a small, quiet "About this preview" note in the footer: "A volunteer-built concept for the Western Museum of Mining & Industry, not their official site." with a link to https://elf.rolln.ai/

## House rules

- Never invent copy, stats, quotes, names, prices, hours, or dates. Use only the museum's own words and facts from the brief and crawl. You may shorten and arrange their words; you may write short labels (button text, nav items) in plain words.
- Always use Oxford commas. Never use em dashes (and no spaced en dash in their place) in anything you write: page text, alt text, README, commit messages. WMMI's own quoted words keep their own punctuation.
- Don't fix their typos silently; list them in your README as suggested edits if you show that text.
- Use only files from `sites/wmmi/docs/photos/` (and `photos/brand/`).
- No outreach of any kind (no email, no posts, no forms submitted to the live site). No merging, no PRs, no deploys, no hub changes, and don't edit anything outside `sites/wmmi/concepts/opus/`.

## Deliverables in `sites/wmmi/concepts/opus/`

1. `index.html` plus its CSS, JS, fonts, and `assets/`.
2. `README.md`: the idea in two sentences, then type, palette (role tokens and the contrast pairs you checked), layout and grid, motion (and what it does with reduced motion), what it would do on inner pages (Plan your visit and tickets, Exhibits and campus, the Reynolds House, Education: field trips, in-reach, out-reach and kits, STEAM Camp, and Homeschool Days, Events, lectures, and rentals, Research library, Donate, Membership, Volunteer, Legacy gifts, Mission and history, Team, and Contact), the photos used, and any judgment calls or suggested edits to the museum's copy.
3. `concept.json`: `{"key":"opus","model":"Claude Opus 5.5","title":"<a short name for the concept>","idea":"<one sentence>"}`
4. Screenshots as PNG in `screens/`: `desktop-first.png` (1440×900 viewport), `desktop-full.png` (1440 wide, full page), `mobile-first.png` (390×844, deviceScaleFactor 2), `mobile-full.png` (390 wide, full page). For full pages, emulate `reducedMotion: 'reduce'` (scroll-pinned sections leave blank stretches otherwise), scroll top to bottom so lazy images load, then return to the top. Put the script you used in `screens/shoot.mjs` (run it from the repo root with Playwright from the root `node_modules`). Run it in the foreground with a timeout (for example `timeout 180 node …`), never in the background, and commit your work before you shoot, so a hung browser can't lose it. Look at your own screenshots and fix what's off before you finish.

## Finish

Commit only your concept folder on a new branch `t3/day-23-wmmi-concept-opus` and push it to origin (`git push -u origin t3/day-23-wmmi-concept-opus`). End your final message with: the branch name, the commit SHA, the list of files, the concept title and one-line idea, and anything you couldn't finish. You have about two hours; a finished, polished homepage beats an ambitious half-built one.
