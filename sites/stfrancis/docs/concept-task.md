Elf Days, Day 11: one homepage concept for St. Francis Center (Denver, Colorado). Your concept key is `{KEY}` and you are {MODEL}.

## Context

Elf Days (repo rolln-ai/elf) rebuilds one Colorado nonprofit's website a day, for free. Today five models each design one homepage concept for the same nonprofit, working in parallel from the same shared brief. Haydn picks one in the morning, and it gets built out. Your job is one strong, original, working homepage prototype. Work alone: no subagents, no questions (nobody is awake), make sensible calls and write them down in your README.

St. Francis Center has been Denver's daytime refuge for people experiencing homelessness since 1983, at 2323 Curtis Street. It also runs supportive housing, street outreach, and employment services. Its own 2025 photos show guests holding the keys to their new apartments.

You are in your own git worktree of the repo, started from branch `t3/day-11-stfrancis`. Use the repo root as your working directory. Node is managed with fnm (`eval "$(fnm env)" && fnm use`), and the repo uses pnpm (`pnpm install --frozen-lockfile` gives you `playwright` and `sharp` in the root `node_modules`).

## Read first, in this order

1. `sites/stfrancis/docs/brief.md`: the shared brief. Mission, the headline options in their own words, audiences and top tasks, every fact you may use with its source, contacts, brand colors and type (read "Brand assets" closely, including the contrast notes), and what's broken on the current site.
2. `sites/stfrancis/docs/photos.md`: the photo inventory, with descriptions, credits, and a "Strongest full-bleed candidates" list. The photos are in `sites/stfrancis/docs/photos/`, and the seal, header lockup, and two reference graphics are in `photos/brand/`.
3. `BUILD_STANDARD.md`, above all "No AI-slop design" (including "Banned patterns", "Required instead", and "Checks every design review runs") and "Writing rules".
4. `docs/LESSONS_LEARNED.md`, the "Day 8" and "Day 10" sections.
5. `docs/science-led-design.md` (skim; rule 1 is "lead with people").
6. The crawl in `sites/stfrancis/docs/crawl/` when you need a page's exact words.
7. Don't fetch anything from sfcdenver.org: everything you need is local. Links in your prototype may point there; just don't load them.
8. Look at the before screenshots in `src/content/days/stfrancis/captures/` so you know what you are replacing.

## What to make

Invent ONE original concept of your own: a big idea tied to this organization (refuge and peace, "A Place of Peace" on the seal, the Day Center's doors on Curtis Street, the green house-shaped key fob, keys and new apartments, the path from the street to a home, the SFC Access Card, a seven-days-a-week place), plus type, palette, layout, and motion that grow from that idea. It must not be a template, and it must not reuse earlier days' concepts. Every Elf Day site must look and feel different. In particular, don't copy Day 8 (Full Circle of Lake County): its hero zoom, word light-up, stacking color cards, drifting photo rows, and parallax were right for that org, not a kit to reuse. You can see earlier days under `sites/` only to avoid repeating them.

Five models get this same brief tonight. On Day 9 the first five concepts converged on nearly the same hero. The obvious first move here is the key-held-up photo full screen with the mission over it. Take it only if your concept truly needs it, and say why in your README. Distinct is better than safe.

Treat the people in these photos with care. They are guests and residents experiencing homelessness, and the staff and volunteers who serve them. Show them with dignity, as the org does. Never set text over a face, never caption a guest with words they didn't say, and never make poverty the spectacle.

Build a working static homepage prototype (HTML, CSS, and a little JS, no framework and no build step) in `sites/stfrancis/concepts/{KEY}/`, with `index.html` as the entry and every asset inside that folder (copy the photos you use into `sites/stfrancis/concepts/{KEY}/assets/`, resized and compressed: about 2000 px wide at most for full-bleed, WebP or JPEG, so the folder stays under about 8 MB). Fonts: self-host them in the folder or load them from Google Fonts. No other outside scripts, no analytics, no trackers. Add `<meta name="robots" content="noindex, nofollow">`. The page must open correctly from a static server at any sub-path (use relative URLs only).

It must:

- work at 1440 px and 390 px wide with no horizontal scroll (check `document.documentElement.scrollWidth <= innerWidth` at both)
- show Donate and Get help at the top: one solid button in the header and phone dock, plus a text link for the other, and Volunteer high on the page. A person who needs help today must reach the address and today's Day Center hours in one tap.
- meet WCAG AA contrast for all text (white on the campaign teal `#38A9A3` or the orange `#E37E4A` is only about 2.9:1, so darken them for text grounds or use them for large display type and fills behind dark text), have visible focus states, logical headings (one h1), alt text on every image, and work with the keyboard
- follow the principles Haydn approved on Day 8 (imagery, scrolling, and clear calls to action), expressed in this concept's own way:
  - a headline that says what the org does in its own words (use one of the options in brief.md section 1), not its name or the motto alone
  - the org's own photography doing the heavy lifting; no text over faces on phones (show the photo first, the copy below on a solid brand color)
  - scroll-driven motion invented for this org's content, CSS-only (scroll-driven animations with `animation-timeline: view()` or `scroll()`), gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with a complete, good-looking static page without it. Note from Day 8: set `animation-timeline` in its own declaration after any `animation` shorthand, since the shorthand resets it.
  - one clear primary button per block plus one or two text links
  - a home page of about 450 words or fewer of visible text, so its purpose is clear in five seconds
  - the org's own brand colors (campaign teal `#38A9A3`, housing orange `#E37E4A`, the deep key-fob green near `#014534`, the seal's olive and black; see brief section 5) and a display face with the dignity of its classic roman wordmark or its Impact Report serif, plus a body face you justify; a neutral hairline editorial look read as "boring"
- keep content aligned to one shared grid (Haydn flagged weird alignment on Day 10): one container and one column grid for every section, so text, photos, and color patches share the same column lines at 1440, 1024, 768, and 390. No stair-stepped edges at arbitrary insets, no slim gaps where a patch meets a photo, and no half-empty boxes: size each patch to its content, and don't pair a short heading column with a tall list. Check the edges at all four widths before you finish.
- avoid AI slop: no stat strips of numbers, no invented numbers, no stock photos, no fake quotes or testimonials (the one real quote is in brief section 1), no uppercase letter-spaced eyebrow labels on every section, no numbered 01–04 circles, no rows of equal-width text cards (that includes the four services or five core values as a card row), no paired pill buttons in every section, no generic gradients or glassmorphism, no emoji or checkmark bullets, no ledes in quote marks, and no drifting marquees
- link real destinations from the brief so the prototype is clickable: Donate to `https://secure.etransfer.com/StFrancisCenter/donate.cfm`, Get help to `https://www.sfcdenver.org/need-help/`, Volunteer to `https://www.sfcdenver.org/volunteer/`, In-kind to `https://www.sfcdenver.org/donate/in-kind/`, Take a tour to `https://www.sfcdenver.org/events/sfc-tour/`, Housing to `https://www.sfcdenver.org/programs-services/housing/`
- include a small, quiet "About this preview" note in the footer: "A volunteer-built concept for St. Francis Center, not their official site." with a link to https://elf.rolln.ai/, plus the photo credit for any Marc Piscotty photo you use

## House rules

- Never invent copy, stats, quotes, names, prices, or dates. Use only the org's own words and facts from the brief and crawl. You may shorten and arrange their words; you may write short labels (button text, nav items) in plain words.
- Always use Oxford commas. Never use em dashes (and no spaced en dash in their place) in anything you write: page text, alt text, README, commit messages.
- Don't name a person in a photo (photos.md, "Names").
- Never use the two Gemini AI images or the theme's demo stock; only files from `docs/photos/`.
- No outreach of any kind (no email, no posts, no forms submitted to the live site). No merging, no PRs, no deploys, no hub changes, and don't edit anything outside `sites/stfrancis/concepts/{KEY}/`.

## Deliverables in `sites/stfrancis/concepts/{KEY}/`

1. `index.html` plus its CSS, JS, fonts, and `assets/`.
2. `README.md`: the idea in two sentences, then type, palette (with contrast pairs you checked), layout and grid, motion (and what it does with reduced motion), what it would do on inner pages (Need help, Programs, Housing, Volunteer, Donate, In-kind, Tours), the photos used, and any judgment calls or suggested edits to the org's copy.
3. `concept.json`: `{"key":"{KEY}","model":"{MODEL}","title":"<a short name for the concept>","idea":"<one sentence>"}`
4. Screenshots as PNG in `screens/`: `desktop-first.png` (1440×900 viewport), `desktop-full.png` (1440 wide, full page), `mobile-first.png` (390×844, deviceScaleFactor 2), `mobile-full.png` (390 wide, full page). For full pages, emulate `reducedMotion: 'reduce'` (scroll-pinned sections leave blank stretches otherwise), scroll top to bottom so lazy images load, then return to the top. Put the script you used in `screens/shoot.mjs` (run it from the repo root with Playwright from the root `node_modules`). Look at your own screenshots and fix what's off before you finish.

## Finish

Commit only your concept folder on a new branch `t3/day-11-stfrancis-concept-{KEY}` and push it to origin (`git push -u origin t3/day-11-stfrancis-concept-{KEY}`). End your final message with: the branch name, the commit SHA, the list of files, the concept title and one-line idea, and anything you couldn't finish. You have about two hours; a finished, polished homepage beats an ambitious half-built one.
