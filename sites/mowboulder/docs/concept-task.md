Elf Days, Day 13: one homepage concept for Meals on Wheels Boulder (Boulder, Colorado). Your concept key is `{KEY}` and you are {MODEL}.

## Context

Elf Days (repo rolln-ai/elf) rebuilds one Colorado nonprofit's website a day, for free. Today five models each design one homepage concept for the same nonprofit, working in parallel from the same shared brief. Haydn picks one in the morning, and it gets built out. Your job is one strong, original, working homepage prototype. Work alone: no subagents, no questions (nobody is awake), make sensible calls and write them down in your README.

Meals on Wheels of Boulder has delivered meals in Boulder since 1969. Its mission: "to provide fresh, nutritious meals and a daily well-being check to Boulder residents regardless of age or income." Professional chefs make every meal daily in its kitchen at 3701 Canfield St.; volunteer drivers bring it to the door between 10:45 a.m. and 12:45 p.m. each weekday, with "a warm smile and a hot meal." It takes no state or federal money, so it can serve anyone, on a sliding scale. It also runs Project Homecoming (five free meals after a hospital stay), the Eat Well Café lunch counter at the West Age Well Center, and The Niche Market, a corner market whose proceeds fund the meals. Its people are older Boulder neighbors aging in their own homes, the drivers who bring meals to their doors, and the kitchen crew.

You are in your own git worktree of the repo, started from branch `t3/day-13-mowboulder`. Use the repo root as your working directory. Node is managed with fnm (`eval "$(fnm env)" && fnm use`), and the repo uses pnpm (`pnpm install --frozen-lockfile` gives you `playwright` and `sharp` in the root `node_modules`).

## Read first, in this order

1. `sites/mowboulder/docs/brief.md`: the shared brief. Mission, the headline options in their own words, audiences and top tasks, every fact you may use with its source, contacts, brand colors and type (read "Brand assets" closely, including the contrast notes), and what's broken on the current site.
2. `sites/mowboulder/docs/photos.md`: the photo inventory, with descriptions, the "Strongest full-bleed candidates" list, and the rules on names, food stock, and dignity. The photos are in `sites/mowboulder/docs/photos/`, the logo in `photos/brand/`.
3. `BUILD_STANDARD.md`, above all "No AI-slop design" (including "Banned patterns", "Required instead", and "Checks every design review runs") and "Writing rules".
4. `docs/LESSONS_LEARNED.md`, the "Day 8", "Day 10", and "Day 11" sections.
5. `docs/science-led-design.md` (skim; rule 1 is "lead with people").
6. The crawl in `sites/mowboulder/docs/crawl/` when you need a page's exact words.
7. Don't crawl mowboulder.org: everything you need is local (its robots.txt asks for 10 seconds between requests, and we already crawled it once). Links in your prototype may point there; just don't load them.
8. Look at the before screenshots in `src/content/days/mowboulder/captures/` so you know what you are replacing.

## What to make

Invent ONE original concept of your own: a big idea tied to this organization, plus type, palette, layout, and motion that grow from that idea. Material the org already owns, to start you thinking (pick your own, or find something better in the crawl): the logo's three rings (a plate, a fork whose handle loops like a road, and a small green wheel), "a daily serving of love," the 10:45 to 12:45 delivery window, the warm "hello" and the well-being check at the door, "regardless of age or income," aging in place in your own home, a chef's kitchen and a monthly menu (entrée, vegetable, salad, and dessert, in English and Spanish), "Meals on Heels" (a volunteer's walking route), Project Homecoming's "road to recovery," the patio bricks, The Niche Market's pies, quiche, and soup, and over 2.9 million meals since 1969. It must not be a template, and it must not reuse earlier days' concepts. Every Elf Day site must look and feel different. In particular, don't copy Day 8 (Full Circle of Lake County): its hero zoom, word light-up, stacking color cards, drifting photo rows, and parallax were right for that org, not a kit to reuse. Don't reuse Day 11's doors and light-under-the-door either (the doorstep is fair material here, but not as Day 11's door). You can see earlier days under `sites/` only to avoid repeating them.

Five models get this same brief tonight. On Day 12 all five concepts opened on the same headline in a split hero with a shaped photo, and three found the same idea. The obvious moves here are a delivery-route line drawn down the page on scroll, a top-down plate of food full screen, and the logo's rings spinning like wheels. If your first idea is one of those, take your second, or say in your README why yours is different. Distinct is better than safe.

**This audience is older.** Many of the people who need meals, and many of the adult children who look for them, read on a phone with aging eyes, and some call rather than click. Design for them first: body text at least 18 px on phones and 19 to 20 px on desktop, generous line height, tap targets at least 48 px, the phone number big and tappable, no thin light-gray text, no tiny caps, and no motion that moves the thing they are trying to read. Bold, warm, and plainly legible is the bar, not dainty.

Treat the people in these photos with care. Most are older adults at home, photographed by the people who bring them meals. Show them as the org does: neighbors, at home, with dignity and warmth, laughing with a driver. Never set text over a face, never name a client in a photo, never caption a person with words someone else said, and never make age or frailty the spectacle.

Build a working static homepage prototype (HTML, CSS, and a little JS, no framework and no build step) in `sites/mowboulder/concepts/{KEY}/`, with `index.html` as the entry and every asset inside that folder (copy the photos you use into `sites/mowboulder/concepts/{KEY}/assets/`, resized and compressed: about 2000 px wide at most for full-bleed, WebP or JPEG, so the folder stays under about 8 MB). Fonts: self-host them in the folder or load them from Google Fonts. No other outside scripts, no analytics, no trackers. Add `<meta name="robots" content="noindex, nofollow">`. The page must open correctly from a static server at any sub-path (use relative URLs only).

It must:

- work at 1440 px and 390 px wide with no horizontal scroll (check `document.documentElement.scrollWidth <= innerWidth` at both)
- show Donate at the top as the one solid button in the header and on a phone (header or a slim dock), with the meals path ("Get meals," to enroll) as a text link beside it, and Volunteer high on the page. Someone looking for meals for themselves or a parent must find how to start, and the phone number, in one tap.
- meet WCAG AA contrast for all text (white on brand orange `#CB4828` is 4.67:1, which passes but only just, so keep it for buttons and large type rather than long body copy; the amber `#E1941E` (2.5:1) and green `#27A12A` (3.4:1) fail under white text, so they carry charcoal text, rules, or fills; see brief section 6), have visible focus states, logical headings (one h1), alt text on every image, and work with the keyboard
- follow the principles Haydn approved on Day 8 (imagery, scrolling, and clear calls to action), expressed in this concept's own way:
  - a headline that says what the org does in its own words (use one of the options in brief.md section 2), not its name or its slogan alone
  - the org's own photography doing the heavy lifting; no text over faces on phones (show the photo first, the copy below on a solid brand color)
  - scroll-driven motion invented for this org's content, CSS-only (scroll-driven animations with `animation-timeline: view()` or `scroll()`), gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with a complete, good-looking static page without it. Notes from Days 8 and 11: set `animation-timeline` in its own declaration after any `animation` shorthand, since the shorthand resets it; and use `overflow: clip`, not `overflow: hidden`, on any ancestor of a `view()` animation, or the timeline freezes. Keep one or two motions that mean something; motion everywhere reads as slop, and for this audience it must never move text while someone reads it.
  - one clear primary button per block plus one or two text links
  - a home page of about 450 words or fewer of visible text, so its purpose is clear in five seconds
  - the org's own brand colors (orange `#CB4828`, amber `#E1941E`, green `#27A12A`, warm charcoal `#262222`, and warm taupe `#6B5D5D`; see brief section 6) and its type character (the logo's rounded humanist wordmark and the site's Heebo headings, or a more distinctive face in the same spirit that you justify), plus a body face you justify for legibility; a neutral hairline editorial look read as "boring"
  - give the palette a short list of role tokens so one color has one job, and declare the text and UI pairs you use with their contrast in your README (Day 11 lesson)
- keep content aligned to one shared grid (Haydn flagged weird alignment on Day 10): one container and one column grid for every section, so text, photos, and color patches share the same column lines at 1440, 1024, 768, and 390. No stair-stepped edges at arbitrary insets, no slim gaps where a patch meets a photo, and no half-empty boxes: size each patch to its content, and don't pair a short heading column with a tall list. Check the edges at all four widths before you finish.
- avoid AI slop: no stat strips of numbers, no invented numbers, no stock photos (the current site's food carousel photos are stock or unverified; photos.md says which are safe), no fake quotes or testimonials (real words are in brief section 4; quote exactly and attribute as the org does), no uppercase letter-spaced eyebrow labels on every section, no numbered 01–04 circles, no rows of equal-width text cards (that includes Give, Volunteer, and Meals as a three-card row, which is what the current site does), no paired pill buttons in every section, no generic gradients or glassmorphism, no emoji or checkmark bullets, no ledes in quote marks, and no drifting marquees
- link real destinations from the brief so the prototype is clickable: Donate to `https://secure.qgiv.com/for/mealsonwheelsofboulder`, Get meals to `https://mowboulder.org/meals-menus/enroll/enroll-general/`, Volunteer to `https://mowboulder.org/volunteer/`, Meal delivery to `https://mowboulder.org/meals-menus/meal-delivery/`, Menus to `https://mowboulder.org/meals-menus/menus/`, Project Homecoming to `https://mowboulder.org/meals-menus/project-homecoming/`, Eat Well Café to `https://mowboulder.org/eat-well-cafe-boulder-lunch/`, The Niche Market to `https://mowboulder.org/boulder-corner-niche-market/`, About to `https://mowboulder.org/about-us/`, Ways to give to `https://mowboulder.org/give/`, Events to `https://mowboulder.org/events/`, Contact to `https://mowboulder.org/contact/`, and the phone as `tel:+17207803380`
- include a small, quiet "About this preview" note in the footer: "A volunteer-built concept for Meals on Wheels Boulder, not their official site." with a link to https://elf.rolln.ai/

## House rules

- Never invent copy, stats, quotes, names, prices, or dates. Use only the org's own words and facts from the brief and crawl. You may shorten and arrange their words; you may write short labels (button text, nav items) in plain words.
- Always use Oxford commas. Never use em dashes (and no spaced en dash in their place) in anything you write: page text, alt text, README, commit messages.
- Don't name anyone in a photo (photos.md, "Names").
- Use only files from `docs/photos/`, and never the files photos.md lists as stock or unverified.
- No outreach of any kind (no email, no posts, no forms submitted to the live site). No merging, no PRs, no deploys, no hub changes, and don't edit anything outside `sites/mowboulder/concepts/{KEY}/`.

## Deliverables in `sites/mowboulder/concepts/{KEY}/`

1. `index.html` plus its CSS, JS, fonts, and `assets/`.
2. `README.md`: the idea in two sentences, then type, palette (role tokens and the contrast pairs you checked), layout and grid, motion (and what it does with reduced motion), what it would do on inner pages (Meal delivery and enroll, Menus, Project Homecoming, Volunteer, Give, Eat Well Café, The Niche Market, About), the photos used, and any judgment calls or suggested edits to the org's copy.
3. `concept.json`: `{"key":"{KEY}","model":"{MODEL}","title":"<a short name for the concept>","idea":"<one sentence>"}`
4. Screenshots as PNG in `screens/`: `desktop-first.png` (1440×900 viewport), `desktop-full.png` (1440 wide, full page), `mobile-first.png` (390×844, deviceScaleFactor 2), `mobile-full.png` (390 wide, full page). For full pages, emulate `reducedMotion: 'reduce'` (scroll-pinned sections leave blank stretches otherwise), scroll top to bottom so lazy images load, then return to the top. Put the script you used in `screens/shoot.mjs` (run it from the repo root with Playwright from the root `node_modules`). Look at your own screenshots and fix what's off before you finish.

## Finish

Commit only your concept folder on a new branch `t3/day-13-mowboulder-concept-{KEY}` and push it to origin (`git push -u origin t3/day-13-mowboulder-concept-{KEY}`). End your final message with: the branch name, the commit SHA, the list of files, the concept title and one-line idea, and anything you couldn't finish. You have about two hours; a finished, polished homepage beats an ambitious half-built one.
