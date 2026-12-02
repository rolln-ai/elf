# Design review: Elf Day hub

- Reviewer thread: `Elf Day: hub design review`
- Preview URL: https://elf-day-hub.vercel.app (build `3243112` on `t3/elf-day-advent-hub`)
- Reviewed at: 2026-11-30, about 5:45 pm (America/Denver). The AI-slop audit was added the same evening, after re-checking the live preview. The deployment hadn't changed (same `Base.DxsvtCfQ.css`).
- Status: fixes applied by the build thread on 2026-11-30 (commit after `de72508` on `t3/elf-day-advent-hub`, deployed to https://elf-day-hub.vercel.app). All high findings are fixed. D12 has one deferred step (a real-device check), explained below.

## Scope

I reviewed visuals and brand fit, UX (including mobile), calls to action, accessibility, motion, how titles, headings, and share imagery show up in the design, and an AI-slop audit against "No AI-slop design" in `BUILD_STANDARD.md`. I looked at the running preview first and read the code second.

Pages reviewed on the preview:

- Home: https://elf-day-hub.vercel.app/
- WeeCycle, day 1 (building state): https://elf-day-hub.vercel.app/days/weecycle/
- Share cards: https://elf-day-hub.vercel.app/og/home.png and https://elf-day-hub.vercel.app/og/days/weecycle.png
- 404: https://elf-day-hub.vercel.app/nope/

The preview has no published day, so the main calls to action ("See this rebuild" and "Open the repo"), the before/after slider, the token tally, and the "lid off" parcel never render there. To review them I built `3243112` locally with a throwaway fixture: WeeCycle set to `published` with fake URLs and token numbers, plus a `building` day 2 with a long name ("Denver Rescue Mission Family Services"). Nothing from the fixture is committed. Screenshots from the fixture start with `fx-`.

Methods: the T3 preview at 1280×800 and 375×740, Playwright (Chromium) at 320, 360, 390, 414, 768, 1280, and 1440 widths, `prefers-reduced-motion: reduce`, a faked clock for December 1, keyboard tab order, 200% text size, a click-through to check the cross-document view transition, and Lighthouse 12.8.2 (mobile, simulated throttling, two runs per page). Evidence screenshots are in [`docs/design-review-evidence/`](design-review-evidence/).

## Verdict

The wall is the real thing. CSS parcels in six papers, swinging gift tags, plank shelves, a candle holding the empty Monday slot, and a published parcel with its lid off and the new site peeking out. It feels custom and it fits a Denver December. The parcel-to-day-page morph is the same kind of idea. The performance work is also real (see the Lighthouse check below).

Almost everything around the wall is generic. The first screen of the home page is a dark indigo gradient with radial glows, a glowing headline, falling particles and sparkles, a left-aligned hero stack, and a stats row. No parcel, shelf, or workshop object appears on it at any width I tested. The day page leads with a dark gradient card with a corner glow and a soft shadow, the default dark SaaS card. "How a gift is made" is a four-card feature grid. Under the new standard these are AI-slop hits. Three of them are high because they define the page (AS1 to AS3).

On launch day a phone visitor lands on three zeros and has to scroll a screen and a half to reach the one gift that exists (D1). The nonprofit's name breaks mid-word on the most common phone width (D2). D1, D2, and AS1 to AS3 should block the December 1 ship. Most of the fix is to bring the wall's materials (kraft, ribbon, tags, wood, the lit shelf) up into the hero and the day page, and to drop the stock night-sky look. That is a reskin of three areas, not a redesign.

## Lighthouse check

The builder's numbers hold. Mobile, two runs each, against the preview:

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Home](https://elf-day-hub.vercel.app/) | 100 / 100 | 100 / 100 | 100 / 100 | 66 / 66 | 1.4 s | 0 | 0 ms |
| [WeeCycle](https://elf-day-hub.vercel.app/days/weecycle/) | 100 / 100 | 100 / 100 | 100 / 100 | 69 / 69 | 1.5 to 1.6 s | 0 | 0 ms |

The only failing SEO audit on either page is `is-crawlable`. That comes from the `X-Robots-Tag: noindex, nofollow` header that `vercel.json` adds on `*.vercel.app` hosts, which is intended. The meta robots tag on the hub says `index, follow`, so `elf.rolln.ai` should score 100 once the domain is attached. Page weight is 110 KiB (home) and 147 KiB (day page). The day page LCP element is the before screenshot.

An accessibility score of 100 does not mean the page is accessible. It missed D2, D4, D8, and D10 below.

## Findings

`D` IDs are from the first pass. `AS` IDs are from the AI-slop audit. Rows are grouped by severity.

| ID | Severity | Area | Finding | Recommendation | Resolution |
| --- | --- | --- | --- | --- | --- |
| D1 | High | UX, CTAs | **On launch day the home page buries the only gift and leads with zeros.** At 390×844 the wall starts at y=1044 and door 1 at y=1235, about a screen and a half down ([m-home-fold](design-review-evidence/m-home-fold.jpg)). Nothing in the hero links to any day. The hero's largest data is three odometers reading `0`, `0`, and `$0.00`. They have nothing to roll, so the signature motion never plays. WeeCycle stays `building` for most of December 1, so everyone arriving from the launch post sees this state. The lede also runs eight lines at 390px. | Add a data-driven "Today on the wall" card to the hero, built from the latest non-`upcoming` day: date, org name, status, and one button. While building, the button goes to the day page ("Peek in the workshop" or similar). Once published, show "See this rebuild" and "Open the repo" there. Draw the card as the parcel on its shelf, not as another rounded panel (see AS1). Hide the tally until `published >= 1` and keep the existing one-line note in its place. Cut the lede to two sentences on small screens, or move the second half under the wall heading. | **Fixed.** The hero now shows the newest open day as a parcel on a windowsill with a paper gift tag: date, org name, status, and one button ("Peek in the workshop" while building; "See this rebuild" and "Open the gift" once published). At 390×844 the parcel and button sit at y≈620–730, inside the first screen. The tally is hidden until `published >= 1`. The lede is cut to one sentence on phones. |
| D2 | High | Brand fit, typography | **Org names break mid-word.** The wall label reads "WeeCyc / le" at 390px, both now and with the December 1 "Today" badge ([m-wall](design-review-evidence/m-wall.jpg), [m-wall-dec1](design-review-evidence/m-wall-dec1.jpg)). The day page H1 reads "WeeCycl / e" at 320px ([day-320](design-review-evidence/day-320.jpg)). A longer name gets cut to "Denver Rescu…" on mobile ([fx-m-wall](design-review-evidence/fx-m-wall.jpg)). The causes are `overflow-wrap: anywhere` plus a two-line clamp on `.label-name` in `src/components/Door.astro`, and `overflow-wrap: anywhere` on `.card h1` at a 3.6rem minimum in `src/pages/days/[slug].astro`. A gift tag that misspells the recipient's name is the wrong first impression, and most of the remaining 30 names will be longer than WeeCycle. | Use `overflow-wrap: normal` (with `hyphens: manual` if needed) so words never split. Let the shelf label grow past its cell (for example `max-width: 1.8 * var(--cell)`, centered) or allow three lines before clamping, and never clamp a name below its first full word. For the H1, cap the size by viewport (for example `font-size: min(var(--step-5), 16vw)`) so a single long word fits at 320px. Test with the longest name on the shortlist. | **Fixed.** Shelf labels use `overflow-wrap: normal`, `text-wrap: balance`, no clamp, and may grow to 1.45× the cell. The day page H1 uses `font-size: min(var(--step-5), 15vw)` with `overflow-wrap: normal`. The schema also rejects `<`/`>` in names. |
| AS1 | High | AI slop: color, layout | **The home page's first screen is a generic indigo night-sky hero.** At 1440×900 ([slop-d-fold](design-review-evidence/slop-d-fold.jpg)) the first screen is a navy gradient with two indigo radial glows (`#26346a` at 75% 10% and `#1b2654` at 10% 30% in `Sky.astro`), a 40px warm glow behind the H1 (`text-shadow` in `index.astro`), a haloed moon, and a left-aligned stack of eyebrow, headline, subhead, paragraph, two pill buttons, and a stats row. The wall starts at y=1018, so no parcel, ribbon, tag, or shelf is visible. The Front Range ridges are the one Denver-specific shape. They take the bottom 181px on desktop and sit entirely below the fold on a 390×844 phone (ridges start at y=925). Remove the moon and the ridges and this screen could open any dark-mode AI product. This defines the page, so it is high. | Put the workshop on the first screen. The D1 "today" parcel on a stretch of real shelf is the natural anchor. Lead with the wall's own materials: wood, kraft, paper, ribbon, and candlelight. Drop both indigo radial glows and the H1 `text-shadow`. If the night sky stays, make it one flat deep night color and draw the Front Range larger and higher so it reads as Denver, or frame the sky as the view out of the workshop window. Replace the eyebrow/headline/stats stack with a layout that reads as a calendar or a shop sign, not a SaaS hero. | **Fixed.** Indigo radial glows, H1 glow, moon, and stats row are gone. The first screen is a walnut plank wall with a kraft shop sign hung on twine (Fraunces lettering), and today's parcel on a windowsill in front of an arched workshop window. The window frames a flat night sky over the Front Range, drawn larger and with snow on the peaks. Night appears only through the window. |
| AS2 | High | AI slop: color, cards | **The day page leads with the default dark SaaS card.** The page's main element is an 18px-radius card filled with an indigo `linear-gradient(160deg, …)`, a candle-colored radial glow in the top-right corner, a 1px white ring at 7% opacity, and a `0 40px 80px` soft shadow, sitting on another `#26346a` radial glow ([slop-d-day](design-review-evidence/slop-d-day.jpg)). Only the paper date tag and WeeCycle's quoted headline say anything about this project. In the building state the right half of the card is empty. Even the parcel-to-card morph ends on this panel ([vt-120](design-review-evidence/vt-120.jpg)), so the wrapped gift turns into a generic card. | Make the day page header the opened gift. One option: the header takes that day's wrapping paper (the article already carries `data-paper`), with the name on a large paper gift tag (the same tag shape as the shelf, tied with the day's ribbon color). The status and calls to action go on the tag, not in a dark panel. Remove the gradient fill, corner glow, ring, and large shadow. The ledger with its dashed rules already reads like a receipt and can stay. | **Fixed.** The day page header is the day's own wrapping paper (`data-paper`) tied with its ribbon and a large bow. The name, date, quote, status, and calls to action sit on a large notched paper gift tag. The gradient card, corner glow, ring, and big shadow are removed, and the parcel morph lands on the tag. |
| AS3 | High | AI slop: motion, sparkles | **The hero runs a looping particle field with sparkles.** `Sky.astro` animates 30 falling elements across the whole hero, forever. Twenty are white dots. Ten are "paper" scraps, and five of those are gold four-point sparkle stars (`clip-path` star on `.flake.paper:nth-child(6n)`). Two star layers twinkle on top. A particle field is banned by name, and falling snow and sparkles could move onto any holiday site unchanged. The same `<Sky>` runs on the 404 page. It also causes D7 (debris over reading text) and most of D8 (endless motion). It defines the first screen, so it is high. | Remove the falling sparkles and paper scraps. If you want snow for a Denver December, it has to come from the scene. For example, a short dusting that settles on the shelf edges and the parcels' snow caps (they already have one), then stops. Keep it out of the text column. Keep the star layers static or cut them to a few. | **Fixed.** `Sky.astro` and `snow.css` are deleted: no falling flakes, paper scraps, gold sparkles, or twinkling star layers anywhere, including the 404. The window shows six still stars. |
| D3 | Medium | UX, mobile | **On mobile the three door states look nearly the same, and the one live door doesn't look tappable.** The container query hides `.label-state` below 33rem, so phones get no status text. Wrapped parcels differ from the building one only by `brightness(0.72)` and a faint glow. The building jiggle runs for about 4% of a 4.8 s cycle. The intro copy promises "lit" and "glowing, rattling" parcels, but at phone size I couldn't pick out door 1 as the live one without reading its label ([m-wall](design-review-evidence/m-wall.jpg)). | Keep a short status on mobile, either a one-word chip ("Open", "Workshop") or a mark on the tag. Push wrapped parcels further back (lower saturation and brightness, no glow at all) so open ones stand out. Give open doors a visible affordance, such as an arrow on the tag or a pool of candlelight on the shelf under them. | **Fixed.** Phones keep a one-word status ("Workshop" / "Open") on the shelf label. Wrapped parcels drop to `saturate(.45) brightness(.55)` with no glow, and every open parcel gets a pool of candlelight on the plank under it. |
| D4 | Medium | Layout, mobile | **The day page date tag covers the kicker.** At 390px the "1 DEC" tag hides the end of "DAY 1 · TUESDAY, DECEMBER 1" ([m-day-fold](design-review-evidence/m-day-fold.jpg)). At 1280px with 200% text it covers half of the wrapped kicker ([text200-1280-day](design-review-evidence/text200-1280-day.jpg)). The card's `padding-right: clamp(1.5rem, 12vw, 9rem)` is about 47px at 390px, and the tag is wider than that. | Below about 40rem, put the tag in normal flow above the kicker, or give the kicker line its own right padding at least as wide as the tag (about 6.5rem). Check again at 200% text. If AS2 moves the name onto a gift tag, this goes away. | **Fixed by AS2.** The separate date tag is gone; the date is the first line on the gift tag. |
| D5 | Medium | Motion, polish | **The kraft "unwrap" leaves slivers on the day page.** After the 900 ms tear, brown wedges stay visible at the left and right edges of the header at 390px and 320px ([m-day-fold](design-review-evidence/m-day-fold.jpg), [day-320](design-review-evidence/day-320.jpg)). The 4° rotation keeps a corner inside the header's clip. It reads as a rendering bug. On desktop the paper sits behind the card, so the tear is mostly hidden. | End the keyframes at ±120% translate, or fade to `opacity: 0` with `visibility: hidden` on the last frame. Under AS2, the tear can open the header's own wrapping paper instead of playing behind a dark card. | **Fixed.** The kraft tear overlay is removed. Arrival is a single tag swing on the gift tag. |
| D6 | Medium | CTAs | **The status pill looks like the primary button.** In the published state, "Unwrapped Dec 1" uses the same candle fill and pill shape as "See this rebuild" directly below it ([fx-m-day](design-review-evidence/fx-m-day.jpg)). That puts two candle-colored pills in a row and only one of them is a link. | Keep the candle fill for the primary call to action only. Show the status as outlined or plain text, or write it on the gift tag (AS2). | **Fixed.** Status is plain bold text with a small candle flame, not a pill. Candle fill is only on the primary button; secondary buttons on paper are ink outlines. |
| D7 | Medium | Visuals, legibility | **Particles and the moon land on reading text.** The AS3 particle field crosses the kicker, H1, lede, buttons, and tally. A cranberry square about 14px wide falls through the lede ([m-home-fold](design-review-evidence/m-home-fold.jpg)). At 390px the moon sits on top of "COLORADO" in the kicker ([fx-m-hero](design-review-evidence/fx-m-hero.jpg)). The 404 page has the same debris over its text. | Fixing AS3 fixes most of this. Move the moon right and down so it clears the kicker at every width, or drop it as part of AS1. | **Fixed by AS3/AS1.** No particles or moon over text. |
| D8 | Medium | Accessibility (WCAG 2.2.2) | **Decorative animation loops forever and has no pause control.** With normal motion settings, 40 animations run on home after load and never stop: `fall` ×20, `fall-paper` ×10, `twinkle` ×2, `rise` ×4, `candle`, `flicker`, and `jiggle`. The day page adds `rustle` and `pulse`. Reduced motion is handled well (zero running animations under `reduce`, checked on both pages). But 2.2.2 (Level A) asks for a way to pause motion that starts automatically, lasts more than 5 s, and plays alongside other content, and it doesn't depend on the OS setting. | Removing the particle field (AS3) takes out 30 of the 40. For the rest, make the loops finite: a few cycles of the building parcel's jiggle and sparks, then rest, and the same for the candle. Low-amplitude opacity flicker can stay. Another option is a small "Pause motion" toggle in the header. | **Fixed.** All decorative loops are finite: the building lid jiggles 3 cycles, sparks rise 5 times, the building glow flickers 6 times, the wall candle flickers 8 times. No `infinite` animations remain in `src/`. Reduced motion still disables all of it. |
| D9 | Medium | Share imagery | **Share card URLs don't change when a day's status changes.** https://elf-day-hub.vercel.app/og/days/weecycle.png currently says "In the workshop now". It is served with `max-age=3600, stale-while-revalidate=86400`, and X, Slack, iMessage, and LinkedIn cache card images by URL for days. A day link shared or previewed on the morning of December 1 will keep showing "In the workshop now" after WeeCycle is unwrapped. The card itself looks good: correct size (1200×630), custom art, legible name ([home card](https://elf-day-hub.vercel.app/og/home.png)). | Put the status, or a short hash of the day's data, in the card path, for example `/og/days/weecycle-published.png` or `weecycle.png?v=<hash>`, and emit that URL in `og:image` and `twitter:image`. If AS1 changes the hero look, redraw the home card to match. | **Fixed.** Share-card file names carry an 8-character hash of the card's data (`/og/home-<hash>.png`, `/og/days/<slug>-<hash>.png`, see `ogKey` in `src/lib/days.ts`), so a status change produces a new URL. Both cards were redrawn to match the workshop look. |
| D10 | Medium | Accessibility, mobile | **The header nav doesn't wrap.** At 390px with 200% text (iOS Larger Text), "Repo" is pushed past the right edge. `body { overflow-x: clip }` then makes it unreachable. Strict WCAG 1.4.10 passes: no overflow at 320 CSS px (400% zoom) or at 1280 with 200% text. But real phone users with large text lose the repo link, and it is one of the hub's two calls to action. | Allow `flex-wrap: wrap` on the nav list, or below a breakpoint shorten the nav to a single "Repo" link plus the brand. | **Fixed.** The header bar and nav list wrap (`flex-wrap: wrap`), so "Hub source" stays reachable at large text sizes. |
| D11 | Medium | CTAs | **The "Repo" calls to action lead to a repo without the hub.** The nav "Repo", the footer "Hub source on GitHub", and the "build standard" link all go to https://github.com/rolln-ai/elf. Its `main` (`2eedf17`) has only the standard, templates, and thread instructions. The hub code in `3243112` is unpushed. On a published day page the header "Repo" also sits next to the day's "Open the repo" and points somewhere different. | Push the hub before `elf.rolln.ai` goes live. On day pages, rename the header link to "Hub source" so it can't be mistaken for the rebuild's repo. | **Fixed.** The hub source is pushed to `rolln-ai/elf` on branch `t3/elf-day-advent-hub`, and the header link is renamed "Hub source" on every page so it can't be confused with a rebuild's "Open the repo". The links still point at `main` and will show the hub once the branch is merged. |
| D12 | Medium | Interaction, mobile | **The before/after slider's touch behavior is unverified.** I tested it only on the local fixture. In Chromium touch emulation, a vertical swipe that started on the image scrolled the page (good) but also jumped the slider to 18. A synthetic horizontal drag didn't move it. Synthetic gestures don't prove much, but the setup is risky: the native `<input type=range>` is `opacity: 0` and covers the whole image. iOS Safari drags only from the native thumb, which is invisible here and not exactly under the drawn handle. | Before publishing WeeCycle, test a published fixture on a real iPhone and a real Android phone. If either fails, drive the value from `pointerdown`/`pointermove` on `.ba-stage` with `touch-action: pan-y`, and keep the range input for keyboard and screen readers. | **Partly fixed; real-device check deferred.** The stage now drives the seam from `pointerdown`/`pointermove` with `touch-action: pan-y`, and the range input stays for keyboard and screen readers (it no longer intercepts pointer events). Since then, the slider runs on real captures (`scripts/capture.mjs`), and it gained a desktop/phone switch and AVIF images. With a local published fixture in Chromium, a synthetic touch drag moved the seam (value 30) and the phone panel switched correctly. Still deferred: a drag check on a real iPhone and a real Android phone. It needs WeeCycle's after set, which waits for its final preview. |
| AS4 | Medium | AI slop: layout, cards | **"How a gift is made" is a stock feature-card grid.** It shows four identical cards (14px radius, `#fffaf0` fill, soft `0 14px 30px` shadow) in an auto-fit grid, each with a colored number badge in a double ring, a bold title, and a paragraph ([slop-d-how](design-review-evidence/slop-d-how.jpg)). The torn-paper top edge and the ±0.6° tilt are nice, but the structure is the "how it works 1-2-3-4" row from a starter template. | Show the process as the workshop's own artifacts instead, for example one long shipping label or packing slip with four numbered lines, or four tags hung from one length of twine. Keep the copy as is. | **Fixed.** "How a gift is made" is one packing slip on kraft paper: a perforated top edge, a ruled header, and four numbered lines (`01`–`04`) separated by dashed rules. Copy is unchanged. |
| AS5 | Medium | AI slop: sparkles, bullets | **Stars and sparkles stand in for meaning in small places.** "What changed" on published day pages uses `✦` as its list marker (`.changes li::marker`). The primary hero button "Open the wall" carries a ★ icon. The brand mark is a generic five-point star that spins 72° on hover. None of these come from the workshop or gift idea, and the file already has a gift bow symbol (`#i-bow`) that would. | Use plain markers, or a small tag or twine mark, for "What changed". Drop the star from the button, or use a parcel or tag glyph. Consider the bow, or a gift tag with "Elf Day" written on it, as the brand mark. | **Fixed.** "What changed" uses plain square markers in cranberry. The ★ is gone from the hero (the button itself was replaced in D1). The brand mark is the ribbon bow (`#i-bow`), which tilts on hover. The star symbol is deleted from the sprite. |
| AS7 | Medium | AI slop: motion | **The parcels arrive with a generic fade-up.** Each door runs `arrive` (opacity 0 and 26px rise, scroll-driven) as it enters the viewport. That is the most common scroll effect on generated sites, and it says nothing about shelves or gifts. The cross-document root transition is also a generic fade-and-rise, but the shared parcel-to-card morph is specific and should stay. The "In the workshop now" pill's pulsing dot is the stock "live" indicator. | Make the arrival physical: parcels drop onto the plank and settle with the existing spring easing, or are set down left to right like someone stocking a shelf. Keep the morph. Replace the pulsing dot with a tiny candle flame or remove it. | **Fixed.** Parcels are set down on the plank: a short drop, a squash on landing, and a settle, staggered by column like someone stocking the shelf (scroll-driven, off under reduced motion). The root page transition is a plain crossfade, and only the tag morph carries motion. The pulsing dot is replaced with a still candle flame. |
| D13 | Low | UX | **In the building state, the before screenshot is mostly covered.** The kraft wrap covers the right 45% and the "BEFORE" chip covers WeeCycle's logo ([m-day-before](design-review-evidence/m-day-before.jpg)). The before image is the evidence of what's being fixed. The H2, the chip, and the caption also all say "Before". | Use a smaller wrap, such as a corner fold or a tag beside the image, and move the chip to the bottom-left. Drop one of the three "Before" labels. | **Fixed.** The kraft half-wrap is replaced by a small paper tag ("The after is still on the workbench.") pinned bottom-right, and the solo "Before" chip is removed, so the H2 is the only "Before" label. Chips on the slider sit bottom-left and bottom-right in sentence case. |
| D14 | Low | IA | **The day page pager is lopsided when there's no next day.** It shows a single right-aligned card with an empty left column, and it repeats "Back to the wall" from the top of the page. The mono label wraps to "Back to the / wall →" at 390px ([m-day-before](design-review-evidence/m-day-before.jpg)). | Make the single card full width, or show a teaser for the next day ("December 2, still wrapped") that links back to the wall. Avoid another rounded dark card (AS2). | **Fixed.** Pager items are paper shipping labels in an auto-fit grid, so a single item spans the full width. With no next day it reads "December 2 is still wrapped · See the whole wall". |
| D15 | Low | Accessibility | **FAQ questions are `<h3>` inside `<summary>`.** `summary` has a button role, and VoiceOver and NVDA flatten headings inside it, so heading navigation skips the four questions. | Keep the visual style and drop the heading element, or accept this knowingly. The `FAQPage` JSON-LD isn't affected. | **Fixed.** FAQ questions are styled `<span>`s inside `<summary>`, with no heading element. |
| D16 | Low | SEO/AEO | **The home H1's text runs together.** Its `textContent` is "Elf Day31 Denver nonprofit websites, rebuilt as gifts" because the two spans have no whitespace between them. The accessible name is fine because the spans are block-level, but text extractors and some AI crawlers read "Day31". | Add a visually hidden ": " (or a plain space) between `.h1-main` and `.h1-sub`. | **Fixed.** A visually hidden ": " sits between the two H1 spans. |
| D17 | Low | Share imagery | **The share card details don't match.** The home `og:image:alt` describes "a wall of wrapped parcels on wooden shelves ... one for each day of December", but the card shows three parcels on one shelf ([home card](https://elf-day-hub.vercel.app/og/home.png)). The 404 alt has the same problem. The card wordmark uses standard Fraunces 800, not the soft, wonky display cut used on the page, so the card and the page are visibly different lettering. A 22% black band at the base of each card parcel looks muddy. | Rewrite both alts to describe the card as drawn. If satori can't load the variable cut, subset a static SOFT=100 instance for the card. Lighten or remove the base band. | **Fixed.** Alt text for both cards describes what is drawn. Cards use static SOFT 100 / WONK 1 instances of the page's display cut (`src/assets/og/`), and the muddy base band is lightened to a thin 12% strip. |
| D18 | Low | Accessibility | **The skip link peeks in at large text sizes.** With 200% text it shows as a yellow bar across the top of the page, because `top: -4rem` no longer clears its doubled height ([text200-1280-day](design-review-evidence/text200-1280-day.jpg)). | Hide it with `translate: 0 -150%` (or `top: -100vh`) and show it on `:focus`. | **Fixed.** The skip link hides with `translate: 0 -200%` plus `visibility: hidden` until focused. |
| D19 | Low | Robustness | **Decorative layers extend past the viewport.** Flakes and `.glow` spans overflow by 7 to 21px at every width I tested (`scrollWidth` 401 at 390). `body { overflow-x: clip }` hides this today, but it will turn into a sideways scroll if anyone changes that rule. | Add `overflow: clip` to `.wall-wrap` and `.sky`, or inset the glow, so the page doesn't depend on the body rule. | **Fixed.** `.wall-wrap` and `.hero` use `overflow-x: clip`, and the windows use `overflow: clip`. The particle layer is gone. |
| D20 | Low | Content | **The tally note on launch day.** "The tally starts when the first gift is unwrapped on December 1" will still show on the evening of December 1 if WeeCycle hasn't published, and by then the wording reads as a missed deadline. | Fold this into D1. Show the line only when `published === 0`, and word it without a date ("The tally starts when the first gift is unwrapped."). | **Fixed.** The note shows only while nothing is published and reads "The token tally starts when the first gift is unwrapped." |
| D21 | Low | Motion | **The parcel-to-card morph works but is muddy mid-flight.** Correction to the first pass, which said this transition didn't exist. `src/styles/gift-names.css` gives each open parcel and its day page card a shared `view-transition-name`, and clicking door 1 in Chromium runs a real view transition. Mid-transition, a blown-up raster of the polka-dot parcel shows through the incoming card, and the kraft tear plays on both sides at once ([vt-120](design-review-evidence/vt-120.jpg)). | Keep the morph. It is the most specific motion on the site. Name the parcel's tag (or the lid) rather than the whole parcel so a small thing flies instead of a stretched bitmap, and land it on the day page's gift tag (AS2). Delay the kraft tear until the morph finishes. | **Fixed.** The view-transition name moved from the whole parcel to its small number tag, and it lands on the day page's gift tag. No kraft tear plays during the morph. |
| AS6 | Low | AI slop: typography | **Tracked uppercase mono eyebrows are used as the default label style.** Home has 11 of them: the hero kicker, the three tally labels, and seven weekday labels. The day page adds the "DAY 1 · TUESDAY, DECEMBER 1" kicker, the meter labels, and the before/after chips. Letter-spaced mono caps above every block are a stock pattern on generated landing pages. The type system as a whole passes (see the audit below), so this is low. | Keep mono for numbers, where it reads as a tally counter. For labels, write them the way the workshop would: on tags, stamped on kraft, or as plain sentence-case text. Keep the weekday row, which reads as a calendar. | **Fixed.** Uppercase tracked mono eyebrows are now sentence-case bold labels (hero, tally, meters, day kicker, slider chips, "Today" badge). Mono stays for numbers. The weekday row stays as a calendar. |

## AI-slop audit

Checked against the live preview at https://elf-day-hub.vercel.app on 2026-11-30, plus the local published-state fixture.

| Banned pattern | Verdict | Where | Finding |
| --- | --- | --- | --- |
| Generic purple, blue, or indigo gradients and glowing blobs | Hit | Home hero sky (two indigo radial glows, glowing H1), day page header and card (indigo gradient, corner glow) | AS1 (high), AS2 (high) |
| Glassmorphism as the default layout | Pass | No `backdrop-filter` anywhere. The only blur is 0.4px on snowflakes, and nothing is a translucent stacked panel. | None |
| Stock landing skeleton (centered hero, three icon feature cards, CTA band) | Partial hit | The hero is left-aligned and the second section is the custom wall, so the page isn't the full skeleton. "How a gift is made" is the feature-card row, and the hero stack is the stock SaaS hero. | AS4 (medium), AS1 |
| Emoji or checkmark bullet lists | Hit | `✦` list marker on "What changed" (published day pages) | AS5 (medium) |
| Inter, or system fonts only, with no typographic point of view | Pass | Fraunces display cut (subset, opsz 144, WONK 1, SOFT 100), Atkinson Hyperlegible Next for body, Atkinson Hyperlegible Mono for numbers. The eyebrow labels are a smaller generic habit. | AS6 (low) |
| Gratuitous sparkles or stars, floating-orb backgrounds | Hit | Falling gold four-point sparkles and twinkling star layers in the hero; ★ in the primary button; star brand mark; indigo radial glows read as orbs. The lit-parcel glows come from candlelight on the shelf and pass. | AS3 (high), AS5 (medium), AS1 |
| Stock marketing copy, em-dash-heavy prose, invented copy | Pass | No banned words in `src/` and no em dashes in rendered copy. Hub copy is rolln's own and factual. Nonprofit text is WeeCycle's own headline, quoted with a source link. One small consistency issue: the H1 says "Denver" and the lede says "Denver-area". | None |
| Default shadcn/Tailwind looks | Hit | Day page header card (18px radius, white ring, big soft shadow), the four step cards, and the day pager cards. Buttons have a custom pressed edge and pass. | AS2 (high), AS4 (medium) |
| Fake testimonials or stats, abstract 3D | Pass | Numbers come from each build's `usage.json`, and the zero state is honest (its presentation is D1). No testimonials, no 3D. | None |
| Animation unrelated to the organization | Hit | Hero particle field, the parcels' fade-up arrival, the root fade-and-rise page transition, and the pulsing "live" dot. Specific motion that passes: odometer roll, tag swing, lid pop and jiggle, candle, rustling wrap, sparks from the workbench, and the parcel-to-card morph. | AS3 (high), AS7 (medium) |

## Brand rationale

The standard asks each build to record a brand-specific rationale. The build thread hasn't written one, so this is the reviewer's version, built from what is on the page and from the brief in `thread-instructions/hub.md`. The build thread should adopt it or replace it with its own when it applies the fixes, and keep it in this section.

**Identity and audience.** Elf Day is a small Denver workshop that wraps one gift a day in December: a rebuilt website for a local nonprofit. The page is a calendar of those gifts. People arrive from Haydn's X post and from the nonprofits themselves, so readers include nonprofit staff and boards on phones, Denver tech and civic people, and anyone checking what AI-assisted builds cost. The materials of this workshop are kraft paper, ribbon, gift tags with punched holes, a wooden shelf, candlelight, a tally counter, a packing slip, and the Front Range outside the window at night. Every visual choice should come from that list.

**Type.**
- Fraunces in its soft, wonky display cut sets names and headlines, because it looks like hand-lettering on a gift tag or a painted shop sign. It passes the swap test only at display sizes with SOFT and WONK turned on. At small sizes, or in the standard cut used on the share card (D17), it is just another warm serif.
- Atkinson Hyperlegible Next sets body text because many readers are nonprofit staff reading on phones, and the face was designed by the Braille Institute for legibility. That is a reason, though not a brand-specific one, and it is fine for body text.
- Atkinson Hyperlegible Mono sets numbers because the token tally should read like a mechanical counter or a receipt. It passes in the odometers and the ledger. Used for every label, it turns into the generic eyebrow (AS6).

**Color.**
- Kraft, cranberry, pine, gold, paper, ink, and candle are wrapping paper, ribbon, and candlelight. They pass the swap test, and the wall proves they work.
- The navy and indigo "night" palette with radial glows fails. It is the default dark AI hero. Night should be an accent, the Front Range at night through the workshop window, not the dominant field of every page.
- The "How a gift is made" section shows the page can live on paper. The fixes for AS1 and AS2 should make the workshop materials dominant and keep night as an accent.

**Layout.**
- The wall passes strongly. It is a seven-column December calendar of shelves that starts on Tuesday, with a candle holding Monday the 30th. Nobody could move it to another site.
- The home hero (eyebrow, headline, paragraph, two buttons, stats row) fails. So do the four-card steps grid and the dark rounded day card.
- Each of those should be drawn as an object from the workshop:
  - Today's parcel on its shelf for the hero.
  - A packing slip or tags on twine for the steps.
  - The opened gift for the day page: wrapping, tag, contents (before/after), and receipt (the ledger).

**Illustration and imagery.** CSS-drawn parcels in six papers, bows, tags, planks, a candle, and the real before and after screenshots of each nonprofit's site. These pass. The moon, star field, and falling sparkles are stock night-sky decoration and fail.

**Motion.** Motion should be something a gift or a workshop does: a tag swings, a lid pops, a parcel rattles while it's being made, a counter rolls up real numbers, wrapping tears open, a parcel flies off the shelf into its page. Those pass. Snowfall, sparkles, fade-ups, and pulsing dots fail.

## Accessibility notes

Checked and passing:

- **Contrast.** Every text pair I measured passes AA. Body text in frost-dim on night-1 is 8.2:1. Kicker text on the brightest hero glow is 5.4:1. Cranberry "In the workshop" on the label paper is 5.9:1. Ink on the candle button is 10.4:1. Paper on the quiet button is 10.8:1. The lowest pair is paper on the kraft-deep step number at 4.3:1, which passes as large bold text. Recheck contrast after the AS1 and AS2 recolor.
- **Keyboard.** Tab order on home runs skip link, brand, nav, rolln, the two hero buttons, door 1, the build standard link, then the four FAQ toggles. That order is logical. Wrapped doors aren't focusable, which is correct. Every focus ring is a 3px candle outline and clearly visible, including the inset ring on door 1 ([focus-door-m](design-review-evidence/focus-door-m.jpg)).
- **Headings.** Home has one H1, then H2 for the wall, How a gift is made, and Questions, with H3 for steps and FAQ items. The building-state day page has H1 (org) and H2 (Before). The published state adds H2s for "What it took" and "What changed". No levels are skipped.
- **Screen reader text.** Each door link has a full label ("December 1: WeeCycle. In the workshop now.") and "Today." is prepended on the day. Odometer digit strips are `aria-hidden`, with the value in visually hidden text. The before screenshot has a descriptive alt. Decorative SVG is hidden.
- **Reduced motion.** Under `prefers-reduced-motion: reduce`, zero animations were running on home and on the day page. View transitions and smooth scrolling are also off. The global 0.001 ms override plus per-component rules covers it.
- **Zoom and reflow.** No content overflow at 320 CSS px (400% zoom) or at 1280 with 200% text, apart from the layout collision in D4. D10 covers phone-size large text.
- **Targets.** Every control is at least 44px tall except three inline text links (build standard and the two pricing links), which are exempt under 2.5.8.

Open accessibility items: D8 (pause for looping motion), D10 (nav at large text), D15 (FAQ headings), D18 (skip link), and the D12 slider check on real devices.

## Motion and aliveness

The motion on and around the wall is custom and earned. The tag swing on hover, the lid pop on the building parcel, the lid-off-and-peek on a published parcel ([hover-door1](design-review-evidence/hover-door1.jpg), [fx-m-wall](design-review-evidence/fx-m-wall.jpg)), the odometer wheels rolling up real token counts ([fx-m-tally](design-review-evidence/fx-m-tally.jpg)), and the parcel flying into its day page all belong to this project. They use CSS transforms and opacity only and cost nothing measurable: TBT is 0 ms and CLS is 0.

The hero is where it falls apart. A particle field of snow and sparkles over an indigo glow (AS3, AS1) is the first and longest-running motion a visitor sees, and it is the one piece that could sit on any holiday site. The parcels' fade-up arrival (AS7) is the other generic piece. On launch day the odometers have nothing to roll (D1), so right now the motion people will remember is the snow.

Quiet the hero, make the shelf the first thing that moves, and tidy the morph (D21). The site's best motion is already built, mostly below the fold.

## Brand rationale (adopted by the build thread)

The build thread adopts the reviewer's rationale above and applies it as follows:

- **Type.** Fraunces is set only at display sizes, always with SOFT and WONK on, and is used for the shop sign, gift tags, names, and headings. The share cards now use static instances of that same cut. Atkinson Hyperlegible Next is the reading face. Atkinson Hyperlegible Mono is kept for numbers only: the odometer, the ledger, and the slip's line numbers.
- **Color.** One warm walnut surface (`--wall-1`) with a faint paper grain, plus kraft, paper, ink, cranberry, pine, gold, and candle. Night (`--night`, two ridge blues) appears only inside the workshop window. The shelves under the parcels are the only wood; since the Dec 1 refinement pass, the page has no wall planks behind it. No gradients or glows are used for decoration. The only light effects are candle pools under open parcels and the candle in the Monday slot.
- **Layout.** Every block is a workshop object: the shop sign, today's parcel on the windowsill with its tag, the shelf wall, the packing slip, the opened gift (wrapping, tag, contents, receipt), and shipping labels for the pager.
- **Illustration.** CSS parcels in six papers, the bow, tags, planks, the candle, and the arched window over the Front Range. Real screenshots are the only photography.
- **Motion.** Things a gift or a shelf does: a parcel set down on a plank, a tag swinging, a lid rattling a few times while the gift is being made, a lid off once it's unwrapped, an odometer rolling up real numbers, and the number tag flying into the day page's gift tag. There is no ambient motion that runs forever.

Swap test: each of these is tied to wrapping and shelving gifts in a December workshop that looks out on the Front Range. None would carry over unchanged to a SaaS site or another nonprofit.

## AI-slop re-check after fixes (build thread)

This is the build thread checking its own work, not an independent re-audit. A fresh reviewer pass is welcome before the domain goes live.

| Banned pattern | After fixes |
| --- | --- |
| Indigo gradients, glowing blobs | Pass. No radial glows or gradient fields. Night is a flat color inside the window frame. |
| Glassmorphism | Pass (unchanged). |
| Stock landing skeleton | Pass. Shop sign plus windowsill scene, then the shelf wall, packing slip, and questions. |
| Emoji or checkmark bullets | Pass. Square markers. |
| No typographic point of view | Pass. The eyebrow habit (AS6) is removed. |
| Sparkles, stars, orbs | Pass. No falling sparkles, star layers, star button, or star logo. Six still stars sit in the window. |
| Stock marketing copy | Pass (unchanged). No new nonprofit copy. |
| Default card looks | Pass. The dark rounded cards (day header, steps, pager) are replaced by paper objects. |
| Fake stats, abstract 3D | Pass (unchanged). |
| Unrelated animation | Pass. The particle field, fade-up, root fade-rise, and pulsing dot are removed. Every loop is finite. |

## Refinement pass (Dec 1, 2026)

**Trigger.** Haydn, on the live homepage at https://elf.rolln.ai: "I mostly like this, but there is a small feel of AI slop to it, maybe it's the background? … I do like the presents and things though."

**Reviewer.** This is a critic pass inside the build thread (the fallback `BUILD_STANDARD.md` allows), on Claude Opus 5.5. No separate review thread was started. `docs/science-led-design.md` doesn't exist in the repo yet, so this pass doesn't apply it.

### Critique of the live page before the pass

| ID | Severity | Finding | Resolution |
| --- | --- | --- | --- |
| R1 | Medium (AI-slop: decoration on a system used everywhere) | Even, full-bleed vertical plank stripes (a dark seam every 148 px and alternating light boards) sat behind every section. They were the strongest generated-site cue: a repeated texture that carried no information and competed with the shelves and parcels. | **Fixed.** One warm walnut surface (`#1e140d`) with a faint 180 px SVG fractal-noise grain at 4.5% alpha. The shelves under the parcels are now the only wood. |
| R2 | Medium | Loud type scale. Section heads ran up to 80 px ("The workshop wall", "Questions") and the hero sign to 152 px, so every block shouted. | **Fixed.** `--step-4` went from 2.6–5rem to 2.1–3.5rem (56 px at 1440), and `--step-5` from 3.6–9.5rem to 3.25–7rem. Section intros are capped at 58ch. |
| R3 | Medium | Stacked gimmicks: the sign had a dot texture, tilt, an inner bevel and a 24 px drop shadow; the full-bleed dotted kraft band behind the packing slip added a second texture; the tags had heavy shadows. | **Fixed.** The sign is a plain kraft gradient with a 0.6° tilt and a soft shadow. The kraft band is gone, so the slip sits on the surface. The today tag and slip have lighter shadows and less rotation. The twine, the punched tag holes, and the perforated slip edge stay. |
| R4 | Low | Over-rounded pill buttons with a 6 px 3D edge and a 24 px drop shadow read as a starter-kit button. | **Fixed.** Corners are 8 px, with a flat inset highlight and a 1 px shadow. Hover changes the color slightly instead of lifting the button. This applies site-wide. |
| R5 | Low | Uneven vertical rhythm between sections, plus an extra gap under the last shelf. | **Fixed.** Every section uses one rhythm (4–6.5rem) with hairline dividers, and the gap under the last shelf shrank from 3rem to 2rem. |
| R6 | Low (accessibility) | The sign's small date line was 4.5:1 on kraft: a pass, but with no margin. | **Fixed.** It's darkened to 5.7:1. |

**Kept, as Haydn asked:** the parcels and their six papers, the shelves, the candle, the window over the Front Range, the gift tags, the packing slip, and the warm workshop idea. The parcel-to-tag morph and the slider are untouched. After the pass, the slider still passes all 30 real-input checks on elf.rolln.ai.

### Checks after the pass (live, elf.rolln.ai, deployment `dpl_EDCdV1iAPS9VcbARBTvevZc5kuUk`)

- Contrast on the new surface, including the lightest grain pixel: paper text 13.7:1, body text 12.2:1, small notes 7.7:1, candle links 10.3:1, ink on the candle button 10.4:1, and the sign's date line 5.7:1. All pass AA.
- Mobile Lighthouse on https://elf.rolln.ai/: Performance 100, Accessibility 100, Best Practices 100, SEO 100. LCP 1.4 s, CLS 0.
- `pnpm check:links https://elf.rolln.ai`: 54 URLs, all 200, no redirects.
- AI-slop re-check for the patterns this pass touched. Repeated decorative background: pass, now a single surface. Stacked texture and shadow gimmicks: pass. Generic pill buttons: pass. The other rows of the earlier audit are unchanged.

Screenshots of the live page, taken before and after at 1440 and 390 wide, are in [`design-review-evidence/refine/`](design-review-evidence/refine/): `before-*` and `after-*`, each as the first screen and the full page.

## v4: inside the workshop (Dec 1, 2026)

**Trigger.** Haydn on v3: "Go with your recommendation, then continue to make it feel a little more modern. And the space under the brown line is weird. Can we also work in an 'elf on the shelf' and a tree and make it feel like I'm inside the workshop with it."

### What changed (built on v3's lamplit direction, not a revert)

- **The three approved v3 fixes.**
  - The plain wainscot strip is gone: the plaster wall now runs down to a baseboard.
  - The lamp on phones is larger (92 px shade) and centered over the sign.
  - The today tag gives "On the workbench now" and the date their own lines, so the date (`white-space: nowrap`) never breaks mid-phrase.
- **Under the brown line.** The ledge is a wall shelf. Below it, a short stretch of lower wall in the ledge's shadow meets a 12 px baseboard and an oak floor drawn in CSS perspective, with board seams converging under the lamp. The floor is lit where the lamp falls and fades into the wall section, which lost its hairline so the hero ends on the floor, not on a band.
- **Immersion.** The room now has layers:
  - The back wall and window.
  - The ledge layer: the parcel, tag, polaroid, and elf.
  - The floor.
  - A foreground Christmas tree, cropped by the screen edge the way a near object is, with two presents underneath.

  On scroll, the tree drifts 48 px faster than the wall (CSS scroll-driven animation, off under reduced motion and where unsupported).
- **The shelf elf** (`src/components/ShelfElf.astro`). An original drawing: pine-green felt suit and hat, a mustard pom-pom, a cream-and-mustard knit scarf, cranberry mittens, striped stockings, curled boots, and a simple front-facing face. It deliberately avoids the trademarked Elf on the Shelf design (no red suit with white collar, no matching face, no side-glance). On desktop it sits on the ledge left of the window with its legs over the edge; on phones it sits on the hanging sign's corner.
- **The tree** (`src/components/WorkshopTree.astro`). Geometric tiers in two pine greens with crisp underside shading and a lamp-side highlight, a brass paper-star topper, five baubles, and 21 warm string lights that twinkle six times and settle (finite, per D8). It stands on a wooden crate. Inline SVG, no images.
- **More modern.**
  - A 12-column grid: the sign and text in 1–5, the elf's spot in 6, the window scene in 7–11, and the tree in 12 plus the margin.
  - Crisp contact shadows on the elf and tree.
  - A tighter lede measure (44ch).
  - Kept from v3: flat buttons, the type scale, and AA contrast.
- **Frost UI.** Not used here. It's React plus `motion`, and none of its components is a scene element; the slider already borrows its glass ring.

### Critic review: v4 vs live v3

| | v3 live (lamplit) | v4 (inside the workshop) |
| --- | --- | --- |
| Under the ledge | A plain wainscot strip and an empty band | Lower wall, baseboard, and a lit perspective floor with the tree and presents on it |
| Immersion | One composed wall, seen flat | Wall, ledge, floor, and a foreground tree, with scroll parallax |
| Elf and tree | None | An original shelf elf on the ledge (desktop) or sign (phone), and a lit tree |
| Tag date | Breaks as "Tuesday, / December 1" at 1440 | Status and date on their own lines; the date never breaks |
| Phone lamp | Small, off to the side | Larger, centered over the sign |
| Clutter risk | Low | Higher (more objects), but placed at distinct depths around clear text space |

**Verdict.** At both 1440 and 390, v4 is clearly better than v3:
- It fixes everything Haydn called out (the space under the line, immersion, the elf and tree) and the three approved fixes.
- Performance and accessibility hold: Lighthouse 100/100/100 locally, CLS 0, TBT 0 ms, and the slider passes 30/30.

**Shipped to production** as deployment `dpl_8RgAbVyx2jDbyDqDUEoLqe3tj746` (commit `bd6960c`). Live on elf.rolln.ai: HTTPS 200, the elf, tree, and floor are in the served page, mobile Lighthouse is 100/100/100/100 (LCP 1.4 s, CLS 0), the slider passes 30/30, and all 59 URLs return 200. `elf-day-hub.vercel.app` still serves 200 with no redirect (hold in force).

**Remaining risks.**
- The busier scene could tip into clutter if more objects are added later; hold the line at what's here.
- The floor's fade into the wall section leaves a faint transition at very large screens.
- On phones the tree sits beside the lede, below the first screen.

**Screenshots** (in [`design-review-evidence/refine3/`](design-review-evidence/refine3/), each at 1440 and 390 wide, first screen and full page):

- `v3-live-*`: live v3, before this pass
- `v4-new-*`: this pass

## Second refinement pass: the lamplit workshop (Dec 1, 2026)

**Trigger.** Haydn on the flat-walnut version (v2): "that seems in some ways worse." His earlier note still stands: there was "a small feel of AI slop to it — maybe it's the background … I do like the presents and things though."

**What v2 got wrong.** Removing the plank stripes took away the slop cue, but also every sense of material, light, and place. The hero's sign and window floated in an empty dark field and didn't live in the same room. Putting the WeeCycle photo inside the today tag made the tag cramped. The fix for slop is specific art direction, not less texture.

### Directions considered

1. **Lamplit workshop (picked).** One room at night. A single pendant lamp hangs between the sign and the window, and its warm pool of light falls on a dark plaster wall that fades to a vignette at the edges. One oak ledge spans the hero and is both the window sill and the cap rail of a plain wainscot panel, used once, with no boards. Every shadow falls straight down from the lamp. The people photo leaves the tag and becomes a polaroid pinned by the window. References: Aesop's store interiors (one warm material, controlled light, quiet walls), Liberty's and Fortnum & Mason's holiday windows (each a single composed scene with one focal light), and Kinfolk's editorial pages (restraint that reads as intentional, not empty).
2. **Daytime kraft workshop.** A light kraft-and-paper page with ink type and a snowy daytime Front Range in the window. It would invert the site's palette and lose the December evening, and the parcel papers are tuned for a dark wall, so it's a bigger and riskier change than a refinement.
3. **Shop display window.** The hero as a storefront window seen from the street at night, with the sign as the fascia. It's specific, but it puts the viewer outside the workshop and fights the wall of shelves below, which is the inside of the room.

**Why 1.** It answers exactly what got worse: light and material give the dark field a place, and the shared ledge, single light, and consistent shadows make the hero one scene. It keeps the presents, parcels, tags, window, and the v2 improvements, and adds only one material and one light source. Nothing repeats full-bleed.

### What changed

- **Hero as one room.** There's a pendant lamp (cord, brass shade, bulb). The `.room` layers are a warm light pool centered on the lamp and a vignette. One oak ledge runs the full width on desktop, and the window sits on it as its sill. On phones the scene carries its own full-bleed ledge. Below the ledge on desktop is a plain wainscot panel with two moulding lines that fades into the page. The parcel and the today tag stand on the ledge in front of the window's lower edge, and the sign hangs on twine from the wall. Shadows on the sign, window, parcel, polaroid, and ledge all fall straight down.
- **Composition.** Desktop is a two-column room (sign and text on the left, window on the right), bottom-aligned to the shared ledge, with less dead space. The phone order is sign, scene, then text, so "Peek in the workshop" stays on the first screen.
- **People without crowding.** The WeeCycle photo moved out of the today tag into a pinned polaroid by the window, captioned with the org's name and credited for screen readers. The day page does the same: the photo is pinned to the wrapping paper beside the gift tag, not inside it. The tags are clean again.
- **The room continues down the page.** The wall, packing-slip, and Questions sections get the same lamp: a soft warm pool from above and a side-to-side falloff only, so no seams form between sections. No new objects.
- **Kept from v2.** Smaller headings, the section rhythm, AA contrast, and flat 8 px buttons.

### Critic review: v1 original, v2 live, v3 this pass

| | v1: original (plank stripes) | v2: live flat walnut | v3: lamplit workshop |
| --- | --- | --- | --- |
| Background and place | Material, but from full-bleed repeating stripes, the slop cue | No slop cue, but empty: no material, light, or place | One light and one material, placed: a room |
| Hero composition | The sign and window float separately | Same floating, more visible on a flat field | One scene: shared lamp, one ledge, straight-down shadows |
| Leading with people | No people | The photo cramps the tag | A polaroid by the window, tag clean |
| Type and buttons | Loud headings, 3D pills | Quieter, flat | Same as v2 |
| Lower sections | Stripes, kraft band | Flat dark field | Same layout, lit consistently |

**Verdict.** v3 is clearly better than v2: it fixes the emptiness, the composition, and the cramped tag while keeping v2's gains. It's clearly better than v1: it brings back material and warmth without the repeating stripes, and adds a composed scene v1 never had. **It ships to production** as deployment `dpl_3R42thNdtF3kS363osfEyh5eYDxs` (commit `79c9308`). Live on elf.rolln.ai: HTTPS 200; the lamp, ledge, and polaroid are in the served HTML, and the window, parcel, and ledge share one baseline (717 px at 1440×900). The slider passes 30/30 real-input checks, all 59 URLs return 200, and mobile Lighthouse is 100/100/100/100 (LCP 1.5 s, CLS 0).

Remaining risks, honestly stated:
- The wainscot band is quiet and could read as a plain strip to some eyes.
- The lamp is small at phone widths.
- The lower sections are improved but still mostly dark field with lighting. A future pass could give the packing slip a bench to sit on.

**Checks.**
- Contrast at the brightest lamp-lit wall pixel behind the hero text: body text 10.8:1, small notes 6.9:1, links 9.1:1.
- The sign's date line is 5.7:1, and the other text pairs are unchanged from v2.

**Screenshots** (in [`design-review-evidence/refine2/`](design-review-evidence/refine2/), each at 1440 and 390 wide, first screen and full page):

- `v1-original-*`: before the first pass
- `v2-live-*`: the flat walnut version
- `v3-new-*`: this pass, taken live on elf.rolln.ai after deploy

## Science-led check (Dec 1, 2026)

Against [docs/science-led-design.md](science-led-design.md), now a standing input for this hub and every day (see "Science-led design" in `BUILD_STANDARD.md`). This is a build-thread check on Claude Opus 5.5, done after the slider fix was finished and live.

| Rule | Status on the hub | Where | Note |
| --- | --- | --- | --- |
| 1. Lead with real people and genuine smiles | **Met (changed; moved in the second pass)** | Home: a pinned polaroid by the window. Day page: a polaroid on the wrapping paper. | The newest open day's own photo of the people it serves leads the scene, beside the tag rather than inside it. WeeCycle uses its hero photo (`baby-and-mom.jpg` from the rebuild, WeeCycle's own photo, with WeeCycle's alt text "A smiling baby held by a parent at a WeeCycle event"). It's a new optional `people` field in each day file. On phones it replaces the today tag's note, so the button stays on the first screen. |
| 3. "Gift," not "Donate" | Met | Everywhere | The hub frames every rebuild as a gift and asks for no donations. Each nonprofit's own buttons are that day's concern. |
| 5. Precise numbers | Met | Hero, tally, day receipt | "31 Denver nonprofit websites" and exact token counts and dollar figures, all from `usage.json`. No rounded slogans. |
| 8. Three related claims | Not applicable | "How a gift is made" | Four process steps, not persuasive claims. They describe the build standard, and I left them as they are. |
| 9. Rounded buttons and photo frames | Met | Buttons, people photos, slider frames | Buttons have 8 px corners (rounded, without the generic full pill the refinement pass removed). People photos use 10–12 px corners, and the slider stage 14 px (22 px on the phone frame). |
| 13. Statement headlines | Met | Section heads | "The workshop wall", "How a gift is made", "Questions". The four FAQ items are questions because they're an FAQ (and back the `FAQPage` data), not headlines. |
| 15. Who it is (and isn't) for | Not applicable on the hub | — | Eligibility belongs on each nonprofit's site. |
| 17. Words match the picture | Met | Day tag, slider captions | The photo of a parent and baby sits beside WeeCycle's own line "Connecting wee ones to baby essentials". The slider captions name the site and date shown in each capture, and its alt text describes what the capture shows (see the desktop full-page deviation note in `captures.json`). |
| 2, 4, 6, 7, 10, 11, 12, 14, 16, 18 | Not applicable to the hub | — | These cover asks, thank-yous, eligibility, and service copy on a nonprofit's own site. They apply to each day's site and its own review. |

Deferred: nothing. No statistics, stories, or quotes were added; the photo and its alt text are WeeCycle's own.

## Fixes made

All findings in the table above were addressed in the fix round on 2026-11-30. The main files changed are `src/pages/index.astro` (hero scene, packing slip, FAQ), `src/pages/days/[slug].astro` (gift-wrap header, tag, receipt, labels), `src/components/Door.astro` (labels, candlelight, finite loops, set-down arrival, tag morph), `src/components/WorkshopWindow.astro` (new; replaces `Sky.astro`), `src/components/BeforeAfter.astro` (pointer drag, pending tag), `src/styles/global.css` (workshop palette, shared papers, paper tag, skip link), and `src/lib/og.ts` with `src/pages/og/[...path].png.ts` (redrawn, versioned cards).

Checks after the fixes, on https://elf-day-hub.vercel.app:

- Mobile Lighthouse: Home 100/100/100, SEO 66. WeeCycle 100/100/100, SEO 69. LCP 1.4 s / 1.5 s, CLS 0, TBT 0 ms. SEO is held down only by the intended `X-Robots-Tag` on `*.vercel.app`.
- Screenshots at 390×844 and 1440×900. Home: today's parcel, tag, and button are above the fold on the phone. Day page: wrapping-paper header and gift tag, no mid-word breaks, no horizontal overflow (`scrollWidth` 390 at 390).
- `pnpm check:links https://elf-day-hub.vercel.app`: 20 URLs, all 200, no redirects (see `docs/redirect-check.md`).

## Remaining / deferred

- **D12 slider.** Haydn reported on Dec 1 that the live slider didn't drag. Two root causes: the seam position (`--pos`) was written on the `<figure>` while `.ba-stage` set its own `--pos: 50%`, so the seam never moved on screen; and the screenshots were draggable images, so a mouse press started a native image drag that cancelled the pointer. Fixed with `--pos` on the stage, `draggable="false"` images that ignore pointer events, pointer capture, click-to-jump, keyboard via a native range, and `touch-action: none` on the track and handle. Verified with real mouse and touch input in Chrome (Playwright) at 1440×900 and 390×844 on elf.rolln.ai. A check on physical iPhone and Android phones is still worth doing. Before WeeCycle flips to `published`, open its day page on a real iPhone and a real Android phone and drag the seam. Vertical swipes should still scroll.
- A fresh independent design pass is recommended once WeeCycle is published, because the published state (lid off, slider, receipt) was only checked with a local fixture.

## Hero rebalance and illustration pass (Dec 1, 2026)

Haydn's note: the right side of the hero sat too far down next to the left, so the first screen looked bottom-heavy. He also asked for better illustrations. Build pass on Claude Opus 5.5. This refines the existing lamplit-workshop direction and doesn't start a new one, so no new reference scan was run.

**Cause.** On desktop the hero grid used `align-items: end`, and the window scene had a fixed height (`clamp(300px, 30vw, 410px)`) while spanning both rows. The scene was pinned to the ledge, so every line added to the left column pushed its top lower. The Front Range copy change in `c166306` made the lede one line longer, and at 1440 the window's arch ended up about 230 px below the top of the sign.

**Layout and copy**

- Both columns now hang from one line. The window's arch starts level with the top of the sign board (`margin-top` matches the sign's twine offset). The scene stretches to the full height of the grid, and the window grows to fill it (`flex: 1`, at least 400 px). Its height now follows the left column instead of fighting it.
- The lede is trimmed from five lines to four at 1440: "Colorado" is dropped, because the sign already says it, and the second sentence is shorter. There are no em dashes and no new claims.
- Spacing: the row gap is `clamp(1.5rem, 2.5vw, 2.25rem)`, and the copy has more padding above the ledge, so the left column breathes and doesn't crowd the ledge.
- Phones: below 56rem the lamp hangs at 40%, in the gap between the logo and the nav. It no longer runs through the "The wall" or "How it works" links. Below 22rem the nav wraps under the logo, so the lamp is hidden there, as the tree already is. The phone crossbar sits higher (34%), so the peaks stay below it.

**Illustrations** (all hand-built inline SVG; decorative and `aria-hidden`)

- **Window and night sky** (`WorkshopWindow.astro`): a tall 600×640 view, anchored to the bottom. It has a graded sky that warms toward the horizon from the town lights, a waxing crescent moon with faint earthshine, craters, and a halo, and 46 stars in four sizes. Four of the brightest stars breathe slowly for eight cycles, then stop. Three ridge layers fade into haze, with snowfields. The foothills have a fringe of pines, and the plains at the foot of the range carry warm town lights: the Front Range at night, specific to this series. Frost creeps up from the pane corners. The glass has an inner frame shadow, a warm smudge where the lamp is reflected, and one faint sheen. The frame is an oak casing with grain, brightest on the side facing the lamp, and the mullions are shaded.
- **Shelf elf** (`ShelfElf.astro`): felt texture (a shared `#felt` pattern in `Sprite.astro`, so the two elves on a page never duplicate ids), dashed stitching on the hat cuff, hem, sleeve cuffs, and scarf, pointed ears, an auburn fringe, brows, eyes with catchlights, a nose, freckles, a pointed hem, a belt with a brass buckle, cream cuffs, and mittens with thumbs. The scarf is ribbed and fringed, the pom-pom fuzzy, and the boots curled with soles. The legs swing four times, then the elf settles.
- **Tree** (`WorkshopTree.astro`): four tiers of drooping, scalloped boughs with ragged sides and needle strokes. Each tier casts a shadow on the one below, and the boughs are lit warm on the lamp side. It carries eleven glass baubles with caps, hooks, specular highlights, and a warm reflection, a garland of bulbs whose light pools on the floor, and a faceted brass star with a halo. The plank crate stand has nail heads.
- **Gifts under the tree**: three boxes drawn with top and side faces. A cranberry felt box carries a cream ribbon and a shaded bow with tails. A kraft-paper box is tied with red-and-white baker's twine and a pine sprig with berries. A small pine felt box has a mustard ribbon and stitching.
- **Lamp** (in `index.astro`): a pine enamel dome with a brass cap and rim, its lit inner surface visible, a layered bulb glow, and a soft cone of light that fades in at the shade and out before the ledge. The sign carries a matching highlight on its lamp-facing corner, as does the window frame. The lamp sways three times, then hangs still.
- Every animation is finite and sits inside `prefers-reduced-motion: no-preference`.
- Weight: the three components use root-prefixed global styles, so Astro doesn't stamp a scope attribute on every SVG node. The home HTML is 20.0 KB gzipped (live was 10.6 KB).

**AI-slop audit** (against every banned pattern in `BUILD_STANDARD.md`)

| Pattern | Result |
| --- | --- |
| Purple, blue, or indigo generator gradients; glowing blobs | Pass. The only blue is the night seen through the window, a real place (the Front Range) with ridges, moon, and town lights. Every glow has a visible source: lamp, bulbs, moon, or star. |
| Glassmorphism | Pass. The "glass" is literal window glass. No backdrop blur and no translucent cards. |
| Stock skeleton (centered hero, three icon cards, CTA band) | Pass. Unchanged: a sign and a window scene on one ledge. |
| Emoji or checkmark bullets | Pass. None. |
| Inter or system fonts | Pass. Fraunces and Atkinson Hyperlegible, unchanged. |
| Gratuitous sparkles or stars, floating orbs | Pass, checked closely. The stars are plain dots inside the window's sky, in four sizes, with no sparkle glyphs. Four of them breathe slowly eight times, then stop. The tree star is a tree topper. No orbs. |
| Stock marketing copy, em-dash prose | Pass. The copy was only trimmed: no new claims, no em dashes. |
| Template looks (uniform `rounded-2xl` cards, card grids) | Pass. None added. |
| Fake testimonials or stats; abstract 3D | Pass. None. The polaroid is still WeeCycle's own photo. |
| Motion unrelated to the organization | Pass. Each motion belongs to an object in the room: the elf swings its legs, the lamp sways once someone brushes past, the bulbs and stars twinkle. All are finite and off under reduced motion. |
| Swap test | Pass. The Front Range skyline with the plains' town lights, the kraft shop sign, and the felt elf are specific to a Colorado holiday series. They wouldn't move unnoticed to a SaaS site. |

**Checks**

- Screenshots at 1440, 1280, 1100, 960, 900, 700, 600, 390, and 320, inspected for overlaps, clipping, and alignment. The sign and window tops line up at every two-column width. Nothing clips, and there's no horizontal overflow. Evidence is in [`evidence/hub-rebalance/`](evidence/hub-rebalance/): `before-*` (live elf.rolln.ai), `main-1440` (local build of main, identical to live), `after-*`, and `detail-*` (2× crops of the elf, tree, window, and lamp).
- Lighthouse 12 on the built hub, served locally with compression: desktop 100/100/100/100 on two runs; mobile 99 then 100 for performance (LCP 1.7–1.9 s, CLS 0) and 100 for accessibility, best practices, and SEO.

## Phone hero, v2 (Dec 1, 2026)

Haydn's note on the live hero: "mobile maybe needs a slightly different layout with less art. I'm loving desktop now though." Build pass on Claude Opus 5.5. It is phone-only: all 118 new lines sit in one `@media (max-width: 34rem)` block at the end of `src/pages/index.astro`. No existing rule or markup changed.

**On phones (≤544 px)**

- Order: the kraft sign, the short lede and wall link, then the workbench tag with its button, then a small arched window on the oak ledge that closes the room.
- The day's polaroid of WeeCycle's people is pinned to the tag's corner, so people and the CTA share the first screen.
- Removed on phones: the lamp and cord (they crowded the nav), the elf on the sign, the tree, and the parcel. The room keeps a softer ambient wash, so there's no glow without a source.
- The window becomes a narrow arch with one mullion and corner frost. It still shows the Front Range ridges and the plains' town lights.
- Under 22rem the nav wraps below the logo, so the sign hangs lower and its twine clears the links.

**Unchanged:** desktop and tablet are pixel-identical to the live build at 1440, 960, and 700 (0 differing pixels each).

**AI-slop audit:** pass. The phone layout is the kraft sign, a paper tag with a pinned polaroid, and an oak ledge with a Front Range window. It is not a generic card stack: there are no rounded SaaS cards, gradients, or icon rows, and no new copy. No motion was added. The existing finite animations still stop under `prefers-reduced-motion`.

**Checks**

- Screenshots at 320, 390, and 430 show no nav collisions, clipping, or art crowding the text. Tablet and desktop were checked by pixel diff against live.
- Mobile Lighthouse, local build served with compression: 100/100/100/100 on two runs (LCP 1.7 s, CLS 0).
- Evidence: `evidence/hub-rebalance/mobile-v2-*`, `mobile-v1-live-390.png`, `after-1440-v2.png`, `live-1440-before-v2.png`, `tablet-v2-*`.

### Phone hero, v3 (Dec 1, 2026)

Haydn on v2: "The window seems off. And the tag feels a little off balance."

- **Window:** dropped on phones. The small arch below the card floated alone, its bottom was cropped at the fold, and its frosty base read as noise. The phone hero now ends on the full-width oak ledge, the same ledge the desktop scene stands on. The window remains on tablet and desktop.
- **Tag:** centered in the column (up to 22rem), with even padding and its kicker, date, name, and button centered. The polaroid now sits above the tag on the same centerline, nudged slightly right and tilted 3°, and its pin and lower edge overlap the tag's top. The space is shared evenly, with no dead room on the right.
- **Desktop and tablet:** still byte-identical to live elf.rolln.ai at 1440, 960, and 700, and to `after-1440-v2.png`. Every change is inside the `max-width: 34rem` block.
- **AI-slop check:** pass. Fewer elements than v2, and all of them handmade objects from the room: a kraft sign, a paper tag, a pinned polaroid, and an oak ledge. No new copy, no motion, and no generic cards.
- **Mobile Lighthouse** (local, compressed): 100/100/100/100 on two runs.
- **Evidence:** `evidence/hub-rebalance/mobile-v3-390.png`, `mobile-v3-320.png`, `mobile-v3-430.png`, `after-1440-v3.png`.
- **Live (Dec 1, 2026)** after PR #9 shipped (production deploy `dpl_DDB82NXez1foyKnb9BCgVcK8SQmu`):
  - `live-mobile-v3-390.png` is byte-identical to `mobile-v3-390.png`.
  - `live-1440-after-pr9.png` is byte-identical to the pre-merge live desktop and to `after-1440-v3.png`. 960 and 700 are unchanged too.
  - The Umami script is present, with `data-domains="elf.rolln.ai"`.
  - Live Lighthouse: 100/100/100/100 on mobile (LCP 1.5 s) and on desktop (LCP 0.5 s).
