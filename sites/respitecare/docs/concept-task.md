Elf Days, Day 12: one homepage concept for Respite Care (Timnath, Colorado). Your concept key is `{KEY}` and you are {MODEL}.

## Context

Elf Days (repo rolln-ai/elf) rebuilds one Colorado nonprofit's website a day, for free. Today five models each design one homepage concept for the same nonprofit, working in parallel from the same shared brief. Haydn picks one in the morning, and it gets built out. Your job is one strong, original, working homepage prototype. Work alone: no subagents, no questions (nobody is awake), make sensible calls and write them down in your README.

Respite Care, Inc. has given Northern Colorado children with developmental disabilities (ages 6 weeks to 18) specialized, center-based care since a group of parents founded it in 1981. Care runs before and after school, evenings, weekends, and overnight, so parents can rest, work, and spend time with their other kids. Families pay on a sliding scale. In 2026 it moved into a new one-story building in Timnath, built after a $12 million community campaign. Its photos are full of joy: kids laughing in tunnels, bounce houses, and on horseback, and staff hugging them cheek to cheek.

You are in your own git worktree of the repo, started from branch `t3/day-12-respitecare`. Use the repo root as your working directory. Node is managed with fnm (`eval "$(fnm env)" && fnm use`), and the repo uses pnpm (`pnpm install --frozen-lockfile` gives you `playwright` and `sharp` in the root `node_modules`).

## Read first, in this order

1. `sites/respitecare/docs/brief.md`: the shared brief. Mission, the headline options in their own words, audiences and top tasks, every fact you may use with its source, contacts, brand colors and type (read "Brand assets" closely, including the contrast notes), and what's broken on the current site.
2. `sites/respitecare/docs/photos.md`: the photo inventory, with descriptions, the "Strongest full-bleed candidates" list, and the rules on names and dignity. The photos are in `sites/respitecare/docs/photos/`, the logos and the brush-stroke texture in `photos/brand/`.
3. `BUILD_STANDARD.md`, above all "No AI-slop design" (including "Banned patterns", "Required instead", and "Checks every design review runs") and "Writing rules".
4. `docs/LESSONS_LEARNED.md`, the "Day 8", "Day 10", and "Day 11" sections.
5. `docs/science-led-design.md` (skim; rule 1 is "lead with people").
6. The crawl in `sites/respitecare/docs/crawl/` when you need a page's exact words.
7. Don't fetch anything from respitecareinc.org: everything you need is local, and the site blocks automated browsers. Links in your prototype may point there; just don't load them.
8. Look at the before screenshots in `src/content/days/respitecare/captures/` so you know what you are replacing.

## What to make

Invent ONE original concept of your own: a big idea tied to this organization, plus type, palette, layout, and motion that grow from that idea. Material the org already owns, to start you thinking (pick your own, or find something better in the crawl): the embrace in the logo (a figure holding a red heart), "a child first," the gift of time (care around the clock, before and after school, evenings, weekends, overnights), "home away from home," the age groups named Pebbles, Rocks, and Boulders (and Caterpillars, Ladybugs, Bumblebees, and Butterflies), the dandelion seeds on the Seeds of Gratitude donor wall, Katie's Garden, Wilderness Camp and Horse Camp, the brush-stroke edges the site already uses, and the new Timnath building. It must not be a template, and it must not reuse earlier days' concepts. Every Elf Day site must look and feel different. In particular, don't copy Day 8 (Full Circle of Lake County): its hero zoom, word light-up, stacking color cards, drifting photo rows, and parallax were right for that org, not a kit to reuse. Don't reuse Day 11's doors and light-under-the-door either. You can see earlier days under `sites/` only to avoid repeating them.

Five models get this same brief tonight. On Day 9 the first five concepts converged on nearly the same hero. The obvious first move here is `girl-smiling-hands.jpg` full screen with the headline beside it, which is what the current site already does. Take it only if your concept truly needs it, and say why in your README. Distinct is better than safe.

Treat the children in these photos with care. They are kids with developmental disabilities, photographed by the people who care for them. Show them as the org does: joyful, capable, and with friends. Never set text over a face, never name a child, never caption a child with words someone else said, and never make disability the spectacle. Wheelchairs, gait trainers, and ear defenders are ordinary parts of these kids' days; don't crop them out and don't make them the subject.

Build a working static homepage prototype (HTML, CSS, and a little JS, no framework and no build step) in `sites/respitecare/concepts/{KEY}/`, with `index.html` as the entry and every asset inside that folder (copy the photos you use into `sites/respitecare/concepts/{KEY}/assets/`, resized and compressed: about 2000 px wide at most for full-bleed, WebP or JPEG, so the folder stays under about 8 MB). Fonts: self-host them in the folder or load them from Google Fonts. No other outside scripts, no analytics, no trackers. Add `<meta name="robots" content="noindex, nofollow">`. The page must open correctly from a static server at any sub-path (use relative URLs only).

It must:

- work at 1440 px and 390 px wide with no horizontal scroll (check `document.documentElement.scrollWidth <= innerWidth` at both)
- show Donate at the top as the one solid button in the header and on a phone (header or a slim dock), with the family path ("For families," to the intake page) as a text link beside it, and Volunteer high on the page. A parent who just learned their child qualifies must find how to start, and the phone number, in one tap.
- meet WCAG AA contrast for all text (white on slate blue `#7B92AC` is only 3.2:1, so use it for large type, rules, or fills behind dark text; white on crimson `#AA384C` passes at 6.2:1), have visible focus states, logical headings (one h1), alt text on every image, and work with the keyboard
- follow the principles Haydn approved on Day 8 (imagery, scrolling, and clear calls to action), expressed in this concept's own way:
  - a headline that says what the org does in its own words (use one of the options in brief.md section 2), not its name or the tagline alone
  - the org's own photography doing the heavy lifting; no text over faces on phones (show the photo first, the copy below on a solid brand color)
  - scroll-driven motion invented for this org's content, CSS-only (scroll-driven animations with `animation-timeline: view()` or `scroll()`), gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with a complete, good-looking static page without it. Notes from Days 8 and 11: set `animation-timeline` in its own declaration after any `animation` shorthand, since the shorthand resets it; and use `overflow: clip`, not `overflow: hidden`, on any ancestor of a `view()` animation, or the timeline freezes. Keep one or two motions that mean something; motion everywhere reads as slop.
  - one clear primary button per block plus one or two text links
  - a home page of about 450 words or fewer of visible text, so its purpose is clear in five seconds
  - the org's own brand colors (teal-navy `#1D495B`, heart crimson `#AA384C`, mint `#D1E6D5`, slate blue `#7B92AC`; see brief section 6) and its type character (Montserrat's light-and-bold caps play, or a close, more distinctive geometric sans you justify, with the logo's roman serif feeling somewhere), plus a body face you justify; a neutral hairline editorial look read as "boring"
  - give the palette a short list of role tokens so one color has one job, and declare the text and UI pairs you use with their contrast in your README (Day 11 lesson)
- keep content aligned to one shared grid (Haydn flagged weird alignment on Day 10): one container and one column grid for every section, so text, photos, and color patches share the same column lines at 1440, 1024, 768, and 390. No stair-stepped edges at arbitrary insets, no slim gaps where a patch meets a photo, and no half-empty boxes: size each patch to its content, and don't pair a short heading column with a tall list. Check the edges at all four widths before you finish.
- avoid AI slop: no stat strips of numbers, no invented numbers, no stock photos, no fake quotes or testimonials (real parent words are in brief section 4; quote exactly and attribute as the org does), no uppercase letter-spaced eyebrow labels on every section, no numbered 01–04 circles, no rows of equal-width text cards (that includes the three pillars, the three age groups, or the four core values as a card row), no paired pill buttons in every section, no generic gradients or glassmorphism, no emoji or checkmark bullets, no ledes in quote marks, and no drifting marquees
- link real destinations from the brief so the prototype is clickable: Donate to `https://respitecareinc.org/donatenow`, For families to `https://respitecareinc.org/new-families`, Volunteer to `https://respitecareinc.org/volunteer`, Take a tour to `https://calendly.com/respitecareinc/tours`, Specialized care to `https://respitecareinc.org/specialized-care`, Activities to `https://respitecareinc.org/activities`, Age groups to `https://respitecareinc.org/programs`, Our home to `https://respitecareinc.org/our-home`, FAQ to `https://respitecareinc.org/f-a-q`, Family portal to `https://respitecareinc.org/family-portal`, Join our team to `https://respitecareinc.org/apply`, and the phone as `tel:+19702079435`
- include a small, quiet "About this preview" note in the footer: "A volunteer-built concept for Respite Care, not their official site." with a link to https://elf.rolln.ai/

## House rules

- Never invent copy, stats, quotes, names, prices, or dates. Use only the org's own words and facts from the brief and crawl. You may shorten and arrange their words; you may write short labels (button text, nav items) in plain words.
- Always use Oxford commas. Never use em dashes (and no spaced en dash in their place) in anything you write: page text, alt text, README, commit messages.
- Don't name a child or anyone else in a photo (photos.md, "Names").
- Never use the Brizy `d03-` template stock or the watering-can photo; only files from `docs/photos/`.
- No outreach of any kind (no email, no posts, no forms submitted to the live site). No merging, no PRs, no deploys, no hub changes, and don't edit anything outside `sites/respitecare/concepts/{KEY}/`.

## Deliverables in `sites/respitecare/concepts/{KEY}/`

1. `index.html` plus its CSS, JS, fonts, and `assets/`.
2. `README.md`: the idea in two sentences, then type, palette (role tokens and the contrast pairs you checked), layout and grid, motion (and what it does with reduced motion), what it would do on inner pages (Specialized care, Age groups, Activities, Our home, For families, Volunteer, Donate, Tour), the photos used, and any judgment calls or suggested edits to the org's copy.
3. `concept.json`: `{"key":"{KEY}","model":"{MODEL}","title":"<a short name for the concept>","idea":"<one sentence>"}`
4. Screenshots as PNG in `screens/`: `desktop-first.png` (1440×900 viewport), `desktop-full.png` (1440 wide, full page), `mobile-first.png` (390×844, deviceScaleFactor 2), `mobile-full.png` (390 wide, full page). For full pages, emulate `reducedMotion: 'reduce'` (scroll-pinned sections leave blank stretches otherwise), scroll top to bottom so lazy images load, then return to the top. Put the script you used in `screens/shoot.mjs` (run it from the repo root with Playwright from the root `node_modules`). Look at your own screenshots and fix what's off before you finish.

## Finish

Commit only your concept folder on a new branch `t3/day-12-respitecare-concept-{KEY}` and push it to origin (`git push -u origin t3/day-12-respitecare-concept-{KEY}`). End your final message with: the branch name, the commit SHA, the list of files, the concept title and one-line idea, and anything you couldn't finish. You have about two hours; a finished, polished homepage beats an ambitious half-built one.
