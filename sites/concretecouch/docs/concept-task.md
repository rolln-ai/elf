Elf Days, Day 10: one homepage concept for Concrete Couch (Colorado Springs, Colorado). Your concept key is `{KEY}` and you are {MODEL}.

## Context

Elf Days (repo rolln-ai/elf) rebuilds one Colorado nonprofit's website a day, for free. Today five models each design one homepage concept for the same nonprofit, working in parallel from the same shared brief. Haydn picks one in the morning, and it gets built out. Your job is one strong, original, working homepage prototype. Work alone: no subagents, no questions (nobody is awake), make sensible calls and write them down in your README.

You are in your own git worktree of the repo, started from branch `t3/day-10-concretecouch`. Use the repo root as your working directory. Node is managed with fnm (`eval "$(fnm env)" && fnm use`), and the repo uses pnpm (`pnpm install --frozen-lockfile` gives you `playwright` and `sharp` in the root `node_modules`).

## Read first, in this order

1. `sites/concretecouch/docs/brief.md`: the shared brief. Mission, the headline options in their own words, audiences and top tasks, every fact you may use with its source, contacts, brand colors and type (read "Brand assets" closely: the display face has quirks), and what's broken on the current site.
2. `sites/concretecouch/docs/photos.md`: the photo inventory, with descriptions and a "Strongest full-bleed candidates" list. The photos are in `sites/concretecouch/docs/photos/`, and the logo mark and the org's own display font are in `photos/brand/`.
3. `BUILD_STANDARD.md`, above all "No AI-slop design" (including "Banned patterns", "Required instead", and "Checks every design review runs") and "Writing rules".
4. `docs/LESSONS_LEARNED.md`, the "Day 8" section (the latest day with lessons written up).
5. `docs/science-led-design.md` (skim; rule 1 is "lead with people").
6. The crawl in `sites/concretecouch/docs/crawl/` when you need a page's exact words.
7. Don't fetch anything from concretecouch.org: it sits behind a bot check, and everything you need is local. Links in your prototype may point there; just don't load them.
8. Look at the before screenshots in `src/content/days/concretecouch/captures/` so you know what you are replacing.

## What to make

Invent ONE original concept of your own: a big idea tied to this organization (its people building things together, Concrete Coyote Community Park, its mosaics and murals, "junk is just raw material waiting for an idea," its hand-cut lettering), plus type, palette, layout, and motion that grow from that idea. It must not be a template, and it must not reuse earlier days' concepts. Every Elf Day site must look and feel different. In particular, don't copy Day 8 (Full Circle of Lake County): its hero zoom, word light-up, stacking color cards, drifting photo rows, and parallax were right for that org, not a kit to reuse. You can see earlier days under `sites/` only to avoid repeating them.

Five models get this same brief tonight. On Day 9 the first five concepts converged on nearly the same hero. Take the obvious first move (for example, the goose cutout on the pink gradient, just like the current home page) only if your concept truly needs it, and say why in your README. Distinct is better than safe.

Build a working static homepage prototype (HTML, CSS, and a little JS, no framework and no build step) in `sites/concretecouch/concepts/{KEY}/`, with `index.html` as the entry and every asset inside that folder (copy the photos you use into `sites/concretecouch/concepts/{KEY}/assets/`, resized and compressed: about 2200 px wide at most for full-bleed, WebP or JPEG, so the folder stays under about 8 MB). Fonts: self-host them in the folder (copy the org's display font from `docs/photos/brand/`) or load them from Google Fonts. No other outside scripts, no analytics, no trackers. Add `<meta name="robots" content="noindex, nofollow">`. The page must open correctly from a static server at any sub-path (use relative URLs only).

It must:

- work at 1440 px and 390 px wide with no horizontal scroll (check `document.documentElement.scrollWidth <= innerWidth` at both)
- show Donate and Volunteer at the top: one solid button in the header and phone dock, plus a text link (and "See what's on" somewhere high)
- meet WCAG AA contrast for all text, have visible focus states, logical headings (one h1), alt text on every image, and work with the keyboard
- follow the principles Haydn approved on Day 8 (imagery, scrolling, and clear calls to action), expressed in this concept's own way:
  - a headline that says what the org does in its own words (use one of the options in brief.md section 1), not its name or vision
  - the org's own photography doing the heavy lifting, with real people making things; no text over faces on phones (show the photo first, the copy below on a solid brand color)
  - scroll-driven motion invented for this org's content, CSS-only (scroll-driven animations with `animation-timeline: view()` or `scroll()`), gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with a complete, good-looking static page without it. Note from Day 8: set `animation-timeline` in its own declaration after any `animation` shorthand, since the shorthand resets it.
  - one clear primary button per block plus one or two text links
  - a home page of about 450 words or fewer of visible text, so its purpose is clear in five seconds
  - the org's own brand colors (hot pink `#FF89C2`, lime `#BADA55`, cream `#FFF9F2`, butter `#FFF1CC`, charcoal `#403E3D`, black) and its own display face ("Concrete Couch Regular", in `docs/photos/brand/`), used for short display words only, plus a body face you justify; a neutral hairline editorial look read as "boring"
- avoid AI slop: no stat strips of numbers, no invented numbers, no stock photos, no fake quotes or testimonials, no uppercase letter-spaced eyebrow labels on every section, no numbered 01–04 circles (and don't number the seven beliefs), no rows of equal-width text cards, no paired pill buttons in every section, no generic gradients or glassmorphism, no emoji or checkmark bullets, no ledes in quote marks, and no drifting marquees (that includes sponsor logos)
- link real destinations from the brief (for example Donate to `https://www.concretecouch.org/donate`, Volunteer to `https://www.concretecouch.org/programs/voluntopia`, the calendar to `https://www.concretecouch.org/calendar`, Pitch us a project to `https://www.concretecouch.org/projects`) so the prototype is clickable
- include a small, quiet "About this preview" note in the footer: "A volunteer-built concept for Concrete Couch, not their official site." with a link to https://elf.rolln.ai/

## House rules

- Never invent copy, stats, quotes, names, prices, or dates. Use only the org's own words and facts from the brief and crawl. You may shorten and arrange their words; you may write short labels (button text, nav items) in plain words.
- Always use Oxford commas. Never use em dashes (and no spaced en dash in their place) in anything you write: page text, alt text, README, commit messages.
- Don't name a person in a photo unless the source names that person in that photo (see photos.md, "Names").
- Never use the Wix template or AI stock images (photos.md lists them); only files from `docs/photos/`.
- Credit Captain Spacedog Productions on any Couchella photo you use.
- No outreach of any kind (no email, no posts, no forms submitted to the live site). No merging, no PRs, no deploys, no hub changes, and don't edit anything outside `sites/concretecouch/concepts/{KEY}/`.

## Deliverables in `sites/concretecouch/concepts/{KEY}/`

1. `index.html` plus its CSS, JS, fonts, and `assets/`.
2. `README.md`: the idea in two sentences, then type, palette (with contrast pairs you checked), layout, motion (and what it does with reduced motion), what it would do on inner pages (Programs, Projects, Calendar, Volunteer, Donate, Concrete Coyote), the photos used, and any judgment calls or suggested edits to the org's copy.
3. `concept.json`: `{"key":"{KEY}","model":"{MODEL}","title":"<a short name for the concept>","idea":"<one sentence>"}`
4. Screenshots as PNG in `screens/`: `desktop-first.png` (1440×900 viewport), `desktop-full.png` (1440 wide, full page), `mobile-first.png` (390×844, deviceScaleFactor 2), `mobile-full.png` (390 wide, full page). For full pages, scroll top to bottom first so scroll-driven states settle, then return to the top. Put the script you used in `screens/shoot.mjs` (run it from the repo root with Playwright from the root `node_modules`). Look at your own screenshots and fix what's off before you finish.

## Finish

Commit only your concept folder on a new branch `t3/day-10-concretecouch-concept-{KEY}` and push it to origin (`git push -u origin t3/day-10-concretecouch-concept-{KEY}`). End your final message with: the branch name, the commit SHA, the list of files, the concept title and one-line idea, and anything you couldn't finish. You have about two hours; a finished, polished homepage beats an ambitious half-built one.
