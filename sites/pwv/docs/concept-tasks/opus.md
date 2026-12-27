Elf Days, Day 27: one homepage concept for Poudre Wilderness Volunteers (Fort Collins, Colorado). Your concept key is `opus` and you are Claude Opus 5.6.

## Context

Elf Days (repo rolln-ai/elf) rebuilds one Colorado nonprofit's website a day, for free. Today five models each design one homepage concept for the same nonprofit, working in parallel from the same shared brief. Haydn picks one, and it gets built out. Your job is one strong, original, working homepage prototype. Work alone: no subagents, no questions. Make sensible calls and write them down in your README.

Poudre Wilderness Volunteers (PWV) is a 501(c)(3) in Fort Collins with no paid staff, founded in 1995 and now 30 years old. Its 300-odd members, aged 18 to over 80, are volunteer wilderness rangers for the U.S. Forest Service's Canyon Lakes Ranger District (Arapaho and Roosevelt National Forests and Pawnee National Grassland). They patrol trails on foot and on horseback, talk with hikers about the rules and Leave No Trace, clear downed trees, rebuild bridges and trails (much of it after the 2020 Cameron Peak Fire), run public workdays, and take kids on their first mountain hikes through Kids in Nature. Recruitment for new members opens each January.

You are in your own git worktree of the repo, started from branch `t3/day-27-pwv`. Use the repo root as your working directory. Node is managed with fnm (`eval "$(fnm env)" && fnm use`), and the repo uses pnpm (`pnpm install --frozen-lockfile` gives you `playwright` and `sharp` in the root `node_modules`).

## Read first, in this order

1. `sites/pwv/docs/brief.md`: the shared brief. Mission (section 1), headline options in PWV's own words (section 2), audiences and top tasks with how each works (section 3), every fact you may use with its source (section 4), contacts (section 5), brand colors, contrast, and type (section 6), what's broken on the current site (section 7), and forms and links (section 8).
2. `sites/pwv/docs/photos.md`: the photo inventory. Read "Handle with care" and the resolution note before you place a single photo. Only files in `sites/pwv/docs/photos/` (and `photos/brand/`) may be used.
3. `BUILD_STANDARD.md`, above all "No AI-slop design" (including "Banned patterns," "Required instead," and "Checks every design review runs") and "Writing rules."
4. `docs/LESSONS_LEARNED.md`: the "Day 8," "Day 22," "Day 23," "Day 25," and "Day 26" sections.
5. `docs/science-led-design.md` (skim; rule 1 is "lead with people," rule 2 is the concrete impact of one gift).
6. The crawl when you need exact words: `sites/pwv/docs/crawl/body/*.md` (visible text by page) and `sites/pwv/docs/crawl/fulltext/*.txt`.
7. Don't crawl `pwv.org`: everything you need is local. Links in your prototype may point to `https://pwv.org/...` or Colorado Gives; just don't fetch them.
8. Look at the before screenshots in `src/content/days/pwv/captures/` so you know what you are replacing.

## Start from what visitors came to do

Yesterday (Day 26) Haydn rejected four bold-looking concepts as "AI sloppish" because "it wasn't clear what the user should do, how, and get it done." The biggest type went to slogans, and the actions were small buttons that only led to another page. What he kept was one repeated layout: a name, one sentence, and one action, beside rows of real detail. Big color-block buttons were not the fix either ("Thats not good").

So design from the tasks first, then give them your concept's look:

- **Directly under the headline, on the first screen of desktop and phone,** show three plain choices, each with a plain name, one sentence of how it works, and one action:
  1. **Become a volunteer ranger** (PWV calls it joining or becoming a member): recruitment opens each January, interviews in March and April, field training in May; members patrol at least six days a year. Action: "Put me on the list" → `https://pwv.org/contact-us/3-recruitmentvolunteering`.
  2. **Find a trail** (for hikers, riders, and families heading out): trail descriptions, maps, and regulations by area, plus conditions reported by PWV members. Action: → `https://pwv.org/trails/find-a-trail`, with a text link to trail conditions.
  3. **Donate**: PWV is 100% volunteer with no paid staff, so every dollar goes to the work. Action: → `https://www.coloradogives.org/organization/PoudreWildernessVolunteers`.
  You may word the names and sentences in your own plain way, but every fact must come from the brief.
- **Lower on the page**, each section uses the same parts: a name, one sentence, and one action, beside real detail from the brief (for example the three steps of recruitment with their months, the trail areas by name, what to bring to a public workday, or the 2025 work in a sentence).
- Judge yourself on this before anything else: can a stranger say what to do, and do it, from the first screen?

## What to make

Invent ONE original concept of your own: a big idea tied to PWV, plus type, palette, layout, and motion that grow from that idea. Find it in the crawl and the photos, not in a generic template. It must not reuse earlier days' concepts. Every Elf Day site must look and feel different. In particular, don't copy Day 8 (Full Circle of Lake County): its hero zoom, word light-up, stacking color cards, drifting photo rows, and parallax were right for that org, not a kit to reuse.

Haydn's taste, from Days 17 to 26: one bold idea, committed at real scale, in solid color fields and big type, but always in service of clear tasks. A stack of motifs reads as "messy and ai sloppy"; a timid, neutral, hairline editorial layout reads as "plain and boring." Check the first scroll below the hero, not only the first screen, and don't drop a bright full-bleed photo band right under a dark hero. Size display headlines with both width AND viewport height (`clamp()` with a `vh` term) so that on 1440×900 and 1280×720 laptops the first screen shows the headline, the lead photo, and the three choices, and no heading breaks inside a word. Haydn reviews in a pane about 750 px wide, so check 750 as carefully as desktop and phone.

**Obvious moves to avoid.** Five models get this same brief. For a trail and wilderness volunteer group, the clichés are:

- topographic contour lines, trail maps, dotted or dashed trail paths, switchbacks drawn across the page, elevation profiles, and "you are here" pins
- mountain or pine-tree silhouettes, layered parallax ridges, compass roses, ranger hats, trail blazes, carved or routed wooden trail signs, and campfire or tent icons
- the badge's own shapes (shield, peaks, sun, three pines, winding river) redrawn as decoration or used as a frame; show the badge cleanly and small
- field-notebook, journal, kraft-paper, or "National Park poster" pastiche, and any grain or texture overlay
- a stat strip or counter of the 2025 numbers (9,729 trail users, 1,001 patrols, 2,997 trees, 11.9 miles), and a 1995 to 2025 timeline
- the Cameron Peak Fire as flames, smoke, charcoal gradients, or a burned-to-green before-and-after slider
- Leave No Trace's seven principles as a list or grid, and three equal cards for Trail Patrols, Mounted Patrols, and Restoration (the current site's structure)
- the split hero: headline in a left column and one photo in a right column (or mirrored). Follow your assigned first-screen structure below.
- uniform rounded corners on every photo and card

**Stay off what earlier days already did.** Don't reuse Day 7's crew tee, name tag, or pennant; Day 8's hero zoom, word light-up, stacking color cards, or drifting rows; Day 9's and Day 14's split frames and slashes; Day 10's mosaic tiles; Day 11's doors and thresholds; Day 12's stones and painted edges; Day 13's clock and weekday timetable; Day 15's signboard and round seals; Day 16's perches, leaves, and color strata bands; Day 17's color strokes and stage; Day 18's ribbon hem and herringbone brick; Day 19's thirds and sunflowers; Day 20's cutouts lifted over edges and grayscale-to-color photos; Day 21's belay rope, phone receiver, and corner anchors; Day 22's slanted plus or question-to-exclamation marks; Day 23's timber post-and-beam frame, survey eyepiece, and foundry slabs; Day 24's five high-five strokes, centered portrait between flanks, and panorama stepping onto paper; Day 25's to-go box lid, vegetable prints rising from soil, menu with dotted leaders, and garden-to-window walk; or Day 26's hand-drawn underlines and line drawings that draw themselves on scroll.

**The strongest story is everyone's, so treat it differently.** Founder Chuck Bell met 113 wilderness visitors in one day alone in the Rawah in 1995 and decided the wilderness needed "a fairly large corps of trained volunteers." If you use it, give it one quiet line or a small block lower on the page, never the hero. Don't put the Kids in Nature children's quotes beside a photo of a child, and don't make the 30-years anniversary the concept.

**Your assignments.** To keep the concepts visually distinct from the first pixel:

- **Lead photo:** your first screen leads with **`two-riders-with-horse-wide.jpg` (2048×779: two smiling Mounted Patrol members in PWV shirts beside a bay horse, aspens behind)** (from `sites/pwv/docs/photos/`). Use other photos below the first screen, but not another key's lead photo (`restoration-team-cheering.jpg`, `patrol-rock-wall-canyon.jpg`, `kids-in-nature-stream-net.jpg`, `public-workday-digging-wide.jpg`) on your first screen. Respect each photo's real size (see `photos.md`): never upscale past about 1.25x.
- **Headline:** **option 1: "Caring for Northern Colorado Wilderness"** (brief section 2). You may set it in capitals, sentence case, or title case, and break it across lines, but don't change its words or silently fix its punctuation.
- **Display face:** **Overpass (ExtraBold 800 to Black 900 for display): a sans drawn from the U.S. highway sign alphabet, the public-lands lettering hikers read at every trailhead, set at poster scale**, from Google Fonts. Pick your own readable text face to pair with it (never Inter and never system fonts only; PWV's own text face is Trebuchet MS, a humanist sans) and argue for both in your README.
- **First-screen color:** your first screen is a solid field of **Cream `#F6EFDC` (forest-green `#174314` display type at 9.89:1, charcoal `#4D4D4F` text at 7.35:1, a solid forest-green primary button with white text)** (brief section 6). The rest of the palette is yours, inside PWV's brand palette.
- **First-screen structure:** Photo leads: the panorama fills the full width of the first screen down to a solid cream band across its lower part, and the headline and the three choices sit on that band, never on the photo. On phones the photo comes first (crop to keep both faces), then the band.

**Header.** Donate is the one solid primary button in the header (`https://www.coloradogives.org/organization/PoudreWildernessVolunteers`). "Join" (to the recruitment list) and "Find a trail" are text links beside it. All three are visible at 390 px without opening a menu. No dated events on the homepage ("Recruitment opens each January" is fine; it isn't a date).

Body text at least 18 px on phones and 19 to 20 px on desktop, generous line height, tap targets at least 48 px, no thin light-gray text, no tiny all-caps, and no motion that moves text someone is trying to read.

Lead with people, with dignity. Never set text over a face, never name anyone (PWV names no one in these photos), never caption a photo with a role or circumstance PWV doesn't give, and never put a quote beside a photo of someone who didn't say it.

Build a working static homepage prototype (HTML, CSS, and a little JS, no framework and no build step) in `sites/pwv/concepts/opus/`, with `index.html` as the entry and every asset inside that folder. Copy the photos you use into `sites/pwv/concepts/opus/assets/`, compressed to WebP or JPEG, so the whole folder stays under about 6 MB. Load fonts from Google Fonts (or self-host them in the folder). No other outside scripts, no analytics, no trackers, no embedded forms, maps, or videos. Add `<meta name="robots" content="noindex, nofollow">`. Use relative URLs only, so the page works from any sub-path.

It must:

- work at 1440, 1280, 1024, 768, 750, and 390 px wide with zero horizontal scroll (`document.documentElement.scrollWidth <= innerWidth`)
- show the three choices (join, find a trail, donate) on the first screen of desktop and phone
- meet WCAG AA contrast for every text and UI pair. Per brief section 6: **never** gold text on cream or white, and gold on charcoal, badge green, or brown only at large sizes. Have visible focus states, logical headings (one `h1`), alt text on every image, `lang="en"`, and full keyboard access.
- follow the principles Haydn approved on Day 8, expressed in this concept's own way:
  - the headline says what PWV does (your assigned option)
  - PWV's own photography carries the page; on phones, no text over faces (show the photo cleanly, with copy below on a solid brand color)
  - one or two purposeful CSS scroll-driven motions (`animation-timeline: view()` or `scroll()`) invented for PWV's content, gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with a complete static fallback. Put `animation-timeline` in its own declaration after the `animation` shorthand, use `overflow: clip` (never `overflow: hidden`) on ancestors of `view()` animations, and check mid-scroll states so nothing looks broken on load at 1440×900 or 1440×1110.
  - one solid primary button per block plus one or two text links
  - about 450 words or fewer of visible homepage text (not counting footer contact details), clear in five seconds
  - PWV's own brand colors (brief section 6) and your assigned display face, with a short list of role tokens and verified contrast ratios in your README
- use PWV's own words or plain 1 to 3 word labels for section headings (no invented marketing slogans). Real headings from PWV's site: "Trail Patrols", "Mounted Patrols", "Restoration", "Kids in Nature", "Connecting Kids to Nature", "Find a Trail", "Trail Conditions", "Get Involved", "Join Us on the Trail", "Attend a Public Workday", "Become a Member", "How to Join", "Public Workdays", "What to Expect", "What to Bring", "Why we need volunteers like you", "Your Donation Matters", "Why Your Donation Matters", "History", "US Forest Service".
- keep every section aligned to one shared container and 12-column grid at 1440, 1024, 768, and 390, with no stair-stepped edges, slim gaps, or half-empty columns (Days 10, 13, and 14)
- avoid all AI slop: no stat strips (put any number inside a sentence), no invented numbers, no stock photos, no fake quotes, no uppercase letter-spaced eyebrow labels over every section, no numbered 01 to 04 circles, no rows of equal-width text cards, no carousels or marquees, no paired pill buttons in every section, no gradients or glassmorphism, no emoji or checkmark bullets, and no ledes in quote marks
- include a small, quiet footer note, "A volunteer-built concept for Poudre Wilderness Volunteers, not their official site.", linking to `https://elf.rolln.ai/`

## House rules

- Never invent copy, stats, quotes, names, prices, hours, or dates. Use only PWV's own words and facts from `brief.md` and `crawl/`.
- Always use Oxford commas. Never use em dashes (or spaced en dashes in their place) in anything you write: page text, alt text, README, commit messages. Verbatim PWV quotes keep their own punctuation.
- Don't silently fix PWV's typos; list them in your README under suggested edits if you show them.
- Use only photos from `sites/pwv/docs/photos/` (and `photos/brand/`).
- No outreach of any kind. No merging, no PRs, no deploys, no hub changes, and don't edit anything outside `sites/pwv/concepts/opus/`.

## Deliverables in `sites/pwv/concepts/opus/`

1. `index.html` plus its CSS, JS (if any), and `assets/`.
2. `README.md`: the big idea in two sentences, then how the three tasks work on the page, type, palette (role tokens and checked WCAG contrast pairs), layout and grid, motion (and reduced-motion behavior), what it would do on inner pages (What We Do and its four programs, Get Involved, Join, Public Workdays, Trails and the Trail Finder's 63 trail descriptions, Trail Conditions, Events, Donate, About Us and History, Contact, and the members' login), photos used, and any judgment calls or suggested edits.
3. `concept.json`: `{"key":"opus","model":"Claude Opus 5.6","title":"<short concept name>","idea":"<one sentence>"}`
4. PNG screenshots in `screens/`: `desktop-first.png` (1440×900 viewport), `desktop-full.png` (1440 wide, full page), `mobile-first.png` (390×844, deviceScaleFactor 2), and `mobile-full.png` (390 wide, full page). For full-page shots, emulate `reducedMotion: 'reduce'`, scroll top to bottom so lazy images load, then return to the top before shooting. Save your script as `screens/shoot.mjs` and run it in the foreground with a timeout (for example `timeout 180 node ...`); never background it. Commit your work BEFORE shooting so nothing is lost, then inspect your own screenshots (also check 1440×900, 1280×720, 750×900, and 390×844) and fix anything off before committing the screenshots.

## Finish

Commit only `sites/pwv/concepts/opus/` on a new branch `t3/day-27-pwv-concept-opus` and push it to origin (`git push -u origin t3/day-27-pwv-concept-opus`). End your final message with the branch name, the commit SHA, the list of files, the concept title and one-line idea, and anything you couldn't finish. A finished, polished homepage beats an ambitious half-built one.
