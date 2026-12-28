Elf Days, Day 28: one homepage concept for the Picketwire Players (La Junta, Colorado). Your concept key is `fable` and you are Claude Fable 5.2.

## Context

Elf Days (repo rolln-ai/elf) rebuilds one Colorado nonprofit's website a day, for free. Today several models each design one homepage concept for the same nonprofit, working in parallel from the same shared brief. Haydn picks one, and it gets built out. Your job is one strong, original, working homepage prototype. Work alone: no subagents, no questions. Make sensible calls and write them down in your README.

The Picketwire Players are an all-volunteer community theatre in La Junta, a small town on the Arkansas River in southeastern Colorado. They have put on shows since 1968, own a brick former school auditorium with 394 red seats, and ask only "willingness to work" of anyone who wants to join.

You are in your own git worktree of the repo, started from branch `t3/day-28-picketwire`. Use the repo root as your working directory. Node is managed with fnm (`eval "$(fnm env)" && fnm use`), and the repo uses pnpm (`pnpm install --frozen-lockfile` gives you `playwright` and `sharp` in the root `node_modules`; launch Playwright with `channel: 'chrome'`).

## Read first, in this order

1. `sites/picketwire/docs/brief.md`: the shared brief. Headline options (section 2), audiences and tasks (section 3), every fact you may use (section 4), contacts (5), brand and contrast (6), and what's broken today (7).
2. `sites/picketwire/docs/photos.md`: the photo inventory. Read "Handle with care" before you place a photo. Only files in `sites/picketwire/docs/photos/` may be used.
3. `BUILD_STANDARD.md`, above all "No AI-slop design" (including "Banned patterns," "Required instead," and "Checks every design review runs") and "Writing rules."
4. `docs/LESSONS_LEARNED.md`: the "Day 8," "Day 13," "Day 22," "Day 23," "Day 26," and "Day 27" sections.
5. `docs/science-led-design.md` (skim; rule 1 is "lead with people").
6. The crawl when you need exact words: `sites/picketwire/docs/crawl/pages/*.md` and `crawl/posts/*.md`. Don't fetch picketwireplayers.org yourself; everything you need is local. Your links may point to it.
7. Look at the before screenshots in `src/content/days/picketwire/captures/` so you know what you are replacing.

## Start from what visitors came to do

On Day 26 Haydn rejected bold-looking concepts as "AI sloppish" because "it wasn't clear what the user should do, how, and get it done." So design from the tasks first, then give them your concept's look.

**With the headline, on the first screen of desktop and phone,** show three plain choices, each with a plain name, one sentence of how it works, and one action:

1. **See a show.** Tickets are $18, online or by phone. The 2027 season is still to be announced, and you must say so here. Action → `https://www.picketwireplayers.org/tickets/`.
2. **Get on stage, or behind it.** No experience needed: call the box office, or just show up at any audition. Action → `https://www.picketwireplayers.org/get-involved/`.
3. **Become a Patron.** A yearly gift from $20 keeps the theatre open. Action → `https://www.picketwireplayers.org/donate/`.

You may word the names and sentences in your own plain way, but every fact must come from the brief. The three choices don't have to look alike, and they shouldn't be three equal cards.

**Lower on the page**, each section uses the same parts: a name, one sentence, and one action, beside real detail from the brief (for example the jobs Picketwire is "always looking for," the five Patron levels, how a night at the theatre works, or the story of the building).

Judge yourself on this before anything else: can a stranger say what this place is and what to do, and do it, from the first screen?

## What to make

Invent ONE original concept of your own: a big idea tied to Picketwire, plus type, palette, layout, and motion that grow from that idea. Find it in this theatre's own story, words, building, and photos, not in the general idea of "theatre." It must not reuse earlier days' concepts, and it must not be a template. In particular, don't copy Day 8 (Full Circle of Lake County): its hero zoom, word light-up, stacking color cards, drifting photo rows, and parallax were right for that org, not a kit to reuse.

Haydn's taste: one bold idea, committed at real scale, in solid color and big type, always in service of clear tasks. A stack of motifs reads as "messy and ai sloppy"; a timid, neutral, hairline editorial layout reads as "plain and boring." The photos here are vivid and large. Let them carry the page. Check the first scroll below the hero as hard as the first screen: on Day 13 a concept was marked down because "as you scroll down it feels compact and sloppy." Size display headlines with both width AND viewport height (`clamp()` with a `vh` term) so that 1440×900 and 1280×720 laptops show the headline, enough of the lead photo to see faces, and the three choices. No heading may break inside a word. Haydn reviews in a pane about 750 px wide, so check 750 as carefully as desktop and phone.

**Obvious moves to avoid.** Every model gets this same brief. For a theatre, the clichés are:

- red velvet curtains, drawn or photographed, opening, parting, or framing the page
- spotlight circles, light beams, vignettes, or a glow that follows the cursor or the scroll
- marquee signs with bulbs, neon, film strips, and star shapes
- comedy and tragedy masks anywhere except inside the logo itself
- ticket stubs with perforated or notched edges, "ADMIT ONE," and barcodes
- a fake playbill, program, or script page as the layout; "Act I / Act II / Intermission / Curtain call" as section names; typewriter script formatting
- wood-type, saloon, or Gatsby pastiche: distressed textures, fan ornaments, gold linework
- a seat map used as decoration
- a dark, moody page from top to bottom with small gray text
- a stat strip of productions, performances, and participants, or a 1968-to-today timeline
- the split hero: headline in one column and one photo in the other. Follow your assigned first-screen structure below.
- uniform rounded corners on every photo and card

**Stay off what earlier days already did:** a crew tee, name tag, or pennant; split frames and slashes; mosaic tiles; doors and thresholds; stones and painted edges; a clock and weekday timetable; a signboard and round seals; leaves and color strata; color strokes and Day 17's stage; a ribbon hem and herringbone brick; thirds and sunflowers; cutouts lifted over edges and grayscale-to-color photos; belay rope and phone receivers; a slanted plus or question-to-exclamation marks; timber post-and-beam frames and foundry slabs; high-five strokes and panoramas stepping onto paper; to-go box lids, vegetable prints, and dotted-leader menus; hand-drawn underlines and drawings that draw themselves on scroll; and Day 27's crosscut saw line.

**Your assignments.** To keep the concepts visually distinct from the first pixel:

- **Lead photo:** your first screen leads with **`cast-pirates-and-passengers-group.jpg`** (from `sites/picketwire/docs/photos/`). Use other photos lower down, but not another key's lead photo (`stage-three-holding-hands-ensemble.jpg`, `stage-ballroom-teal-gown.jpg`, `stage-ensemble-aprons-line.jpg`, `cast-first-rehearsal-young-company.jpg`) on your first screen. Respect each photo's real size (see `photos.md`): never upscale past about 1.25x.
- **Headline:** **option 2: "Neighbors gathering for a night of laughter and connection"** (brief section 2). Set it in capitals, sentence case, or title case and break it where you like, but don't change its words. The plain line from brief section 2 ("Picketwire Players is La Junta's all-volunteer community theatre, on stage since 1968.") sits right beside it, large enough to read first or second.
- **Display face:** **Krona One: a wide, low sans with early 20th-century poster roots, the modern cousin of the site's own Copperplate**, from Google Fonts. Pick your own readable text face to pair with it (never Inter and never system fonts only) and argue for both in your README. Show faces like these are strong flavor: use them only at large sizes, and never for sentences of body text.
- **First-screen color:** a solid field of **Picketwire red `#840000` (white type at 10.60:1, a white primary button with red text)** (brief section 6). The rest of the palette is yours, inside the brand palette plus at most one accent sampled from the stage light in your photos.
- **First-screen structure:** Photo first: a wide crop of the group (all ten faces kept) sits at the top of the container directly under the header, the headline runs full width under it, and the three choices sit under the headline on the photo's own column lines.

**Header.** The logo, "Tickets" and "Get involved" as text links, and Donate as the one solid button. All visible at 390 px without opening a menu. The only dated event allowed on the page is the Annual Meeting & Mickie Awards, January 30, 2027 at 6:00 PM. If you show it, hide it by date with a few lines of JS once it has passed.

Body text at least 18 px on phones and 19 to 20 px on desktop, generous line height, tap targets at least 48 px, no thin light-gray text, no tiny all-caps, and no motion that moves text someone is trying to read.

Lead with people, with dignity. Never set text over a face, never name anyone in a photo, never give anyone a role Picketwire doesn't give, and never put a quote beside a photo of someone who didn't say it.

Build a working static homepage prototype (HTML, CSS, and a little JS, no framework and no build step) in `sites/picketwire/concepts/fable/`, with `index.html` as the entry and every asset inside that folder. Copy the photos you use into `sites/picketwire/concepts/fable/assets/`, compressed to WebP or JPEG at the sizes you need, so the whole folder (without screenshots) stays under about 6 MB. Load fonts from Google Fonts (or self-host them in the folder). No other outside scripts, no analytics, no trackers, and no embedded forms, maps, or videos. Add `<meta name="robots" content="noindex, nofollow">`. Use relative URLs only, so the page works from any sub-path.

It must:

- work at 1440, 1280, 1024, 768, 750, and 390 px wide with zero horizontal scroll (`document.documentElement.scrollWidth <= innerWidth`)
- show the three choices on the first screen of desktop and phone
- meet WCAG AA contrast for every text and UI pair (brief section 6), with visible focus states, one `h1`, logical headings, alt text on every image, `lang="en"`, and full keyboard access
- follow the principles Haydn approved on Day 8, in this concept's own way:
  - the headline and plain line say what Picketwire does
  - Picketwire's own photography carries the page; on phones, no text over faces (show the photo cleanly, with copy on solid color)
  - one or two purposeful CSS scroll-driven motions (`animation-timeline: view()` or `scroll()`) invented for Picketwire's content, gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with a complete static fallback. Put `animation-timeline` in its own declaration after the `animation` shorthand, use `overflow: clip` (never `overflow: hidden`) on ancestors of `view()` animations, and check mid-scroll states so nothing looks broken on load at 1440×900 or 1440×1110.
  - one solid primary button per block plus one or two text links
  - about 450 words or fewer of visible homepage text (not counting footer contact details), clear in five seconds
- use Picketwire's own words or plain 1 to 3 word labels for section headings (no invented marketing slogans). Real headings and phrases from their site: "Get Involved", "Become a Patron", "Costume Shop", "Our History", "Education", "Tickets", "Gift Certificates", "Mickie Awards", "Levels of Patronage", "Auditions", "Previous theater experience not required", "willingness to work", "Let's keep the curtain rising together".
- keep every section aligned to one shared container and 12-column grid at 1440, 1024, 768, and 390, with no stair-stepped edges, slim gaps, or half-empty columns
- avoid all AI slop: no stat strips, no invented numbers, no stock photos, no fake quotes, no uppercase letter-spaced eyebrow labels over every section, no numbered 01 to 04 circles, no rows of equal-width text cards, no carousels or marquees, no paired pill buttons in every section, no gradients or glassmorphism, no emoji or checkmark bullets, and no ledes in quote marks
- include a small, quiet footer note, "A volunteer-built concept for the Picketwire Players, not their official site.", linking to `https://elf.rolln.ai/`

## House rules

- Never invent copy, stats, quotes, names, prices, hours, or dates. Use only the facts and words in `brief.md` and `crawl/`.
- Always use Oxford commas. Never use em dashes (or spaced en dashes in their place) in anything you write: page text, alt text, README, and commit messages. Verbatim Picketwire quotes keep their own punctuation.
- Don't silently fix Picketwire's typos; list them in your README under suggested edits if you show them.
- No outreach of any kind. No merging, no PRs, no deploys, no hub changes, and don't edit anything outside `sites/picketwire/concepts/fable/`.

## Deliverables in `sites/picketwire/concepts/fable/`

1. `index.html` plus its CSS, JS (if any), and `assets/`.
2. `README.md`: the big idea in two sentences, then how the three tasks work on the page, type, palette (role tokens and checked WCAG contrast pairs), layout and grid, motion (and reduced-motion behavior), what it would do on inner pages (a season page and a page per production with cast, dates, and tickets; an archive of shows since 1968; auditions; Get Involved; Become a Patron; the costume shop; seating chart and FAQ; Education; Our History and the founder; the Mickie Awards; news; and contact), photos used, and any judgment calls or suggested edits.
3. `concept.json`: `{"key":"fable","model":"Claude Fable 5.2","title":"<short concept name>","idea":"<one sentence>"}`
4. PNG screenshots in `screens/`: `desktop-first.png` (1440×900 viewport), `desktop-full.png` (1440 wide, full page), `mobile-first.png` (390×844, deviceScaleFactor 2), and `mobile-full.png` (390 wide, full page). For full-page shots, emulate `reducedMotion: 'reduce'`, scroll top to bottom so lazy images load, then return to the top before shooting. Save your script as `screens/shoot.mjs` and run it in the foreground with a timeout; never background it. Commit your work BEFORE shooting so nothing is lost, then look at your own screenshots (also check 1280×720, 1024, and 750×900) and fix anything off before committing them.

## Finish

Commit only `sites/picketwire/concepts/fable/` on a new branch `t3/day-28-picketwire-concept-fable` and push it to origin (`git push -u origin t3/day-28-picketwire-concept-fable`). End your final message with the branch name, the commit SHA, the list of files, the concept title and one-line idea, and anything you couldn't finish. A finished, polished homepage beats an ambitious half-built one.
