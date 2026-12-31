Elf Days, Day 31: one homepage concept for the Rio Grande Headwaters Restoration Project (Alamosa, in Colorado's San Luis Valley). Your concept key is `fable` and you are Claude Fable 5.2.

## Context

Elf Days (repo rolln-ai/elf) rebuilds one Colorado nonprofit's website a day, for free. Five models each design one homepage for the same nonprofit, in parallel. Haydn picks one, and it gets built out. Your job is one strong, original, working homepage prototype. Work alone: no subagents, no questions. Make sensible calls and write them down.

The Rio Grande Headwaters Restoration Project (RGHRP) is a small Alamosa nonprofit, governed by the Colorado Rio Grande Restoration Foundation, a 501(c)(3). Since a 2001 study of the river, it has restored the Rio Grande and its tributaries with landowners, irrigators, and local, state, and federal partners: streambanks shaped and planted with willows, old diversion dams and headgates rebuilt so fish and boats can pass, beavers moved into high meadows, and riverfront parks in Del Norte and Alamosa. Right now it is asking for help with recovery from the fall 2026 flooding. Its photo library (drone shots of restored bends, crews, volunteers planting willows, staff on the river) is excellent. Its current homepage opens on a logo and a 40-word mission sentence, the flood appeal sits in a black band, the project map is a blank white box, and nothing tells a landowner, neighbor, or donor what they can do.

You are in your own git worktree, started from `t3/day-31-riogrande`. Node: `eval "$(fnm env)" && fnm use 24.22.1`, then `pnpm install --frozen-lockfile` at the repo root gives you `playwright` and `sharp`. Chrome works with `channel: 'chrome'`, and Playwright's WebKit is installed.

## Read and look first

1. `sites/riogrande/docs/brief.md`: every fact and quote you may use, the visitor tasks with their real links, phone, and email, the colors with checked contrast, and their own Spanish lines.
2. `sites/riogrande/docs/photos.md`, then **open the images themselves** in `sites/riogrande/docs/photos/` and `sites/riogrande/docs/brand/`.
3. `BUILD_STANDARD.md`: "No AI-slop design" (including "Banned patterns" and "Required instead") and "Writing rules." `docs/LESSONS_LEARNED.md`: "Day 8," "Day 26," "Day 28," and "Day 29."
4. At least eight of `src/content/days/*/captures/after-desktop-first.webp` and `src/content/days/riogrande/captures/before-*.webp`. That is the series you must stand apart from, and the page you are replacing.

Everything you need is local. Don't fetch the live site. Your links may point to it.

## What Haydn has asked for on earlier days

- **Clear purpose first.** On Day 26: "These all feel kind of AI sloppish with a lack of clarity of what the user should do, how, and get it done." A stranger on a phone must be able to say what the RGHRP does and do the first thing from the first screen.
- **Different kinds of page.** On Day 28: "They're all starting to feel the same again." Five paint jobs on one skeleton is a failed round. Your kind of page is set below. Keep it.
- **Easy to use.** Then: "I like that they are so different but they are REALLY hard to use." Click through everything before you finish.
- **Not slop.** On the Day 28 winner: "not enough spacing, too many fonts/sizes/etc." So: **at most two typefaces (one is better), four type sizes plus one display size, one spacing scale, about four colors besides the photos, and generous space**, set from the first line of CSS.
- **The Day 8 principles, in your own way:** a headline that says what the org does in its own words; the org's own photography doing the heavy lifting; one scroll-driven motion invented for this org's content, CSS-only, behind `prefers-reduced-motion`; one solid button per block plus text links; about 450 words of visible prose; and the org's own brand colors (their blues). A neutral, hairline editorial look reads as "boring."

## Your direction: The repair record

**Kind of page: a record of repairs.** The river was damaged in specific ways, and the page shows how each kind of damage gets fixed, in their own terms: eroding banks (bank shaping, rock barbs, J hooks, willow clumps, root wads), old diversion dams and headgates (new structures that fish and boats can pass), trash in the river (the 2022 cleanup at the Alamosa NWR), and burned or worn-out watersheds (the West Fork Complex fire, beavers in wet meadows). Each repair has the problem in a line, what was done, a real project, and a photo of the work in progress. Then the flood recovery appeal, because the flood is the newest damage.

- **Lead photo: `willow-planting-excavator`** (a man sets a willow clump into the bank while an excavator's bucket hangs behind him). People and machines together is the whole idea.
- **Headline: "To restore and conserve the historical functions and vitality of the Rio Grande Basin in Colorado"** (brief section 2, line 2: the first clause of their mission).
- **Ground:** valley sand `#EFE7D8` (from their photos) with their primary blue `#005496` and dark `#00315C` for type. Blue stays the brand color.
- **Type:** one sturdy grotesk with real weight, in a few weights. Suggestions: Familjen Grotesk, Schibsted Grotesk, or Hanken Grotesk.
- **The three actions:** a "work order" panel that stays at the side on desktop (a sticky column beside the content, never covering it) and becomes a bottom bar on phones holding Donate and Call. On the first screen it shows all three actions with a name, one sentence, and one action each.
- **Signature motion seed:** each repair's photo "heals" as it crosses the screen: a clip-path wipe from the problem photo to the work photo, or the bank re-greening from bare to planted. Only pair photos that photos.md allows, and caption each photo on its own. The Alamosa Riparian Park "Before" and "2022" photos are the one real pair, from different angles. With reduced motion, show both photos side by side.

This is a starting point with a firm core: keep the kind of page, the lead photo, the headline line, the ground color, and the way the three actions are shown. The signature motion, the type within the suggestions, and everything else are yours to improve. If you find a better motion idea that comes from this org's own content, use it and say why.

## The page has to do its job

- **First screen at 1440x900, 1280x720, 750x900, and 390x844:** the headline (your assigned line from brief section 2), the plain line from brief section 2 at an easy reading size, and the three things people come to do, each with a plain name, one sentence of how, and one action:
  - **Give to flood recovery:** the one solid button, to https://www.coloradogives.org/organization/ColoradoRioGrandeRestorationFoundation
  - **Landowners: restore your streambank** (or fix a diversion, or get help with beavers): call `719.589.2230` (`tel:7195892230`) or email `Info@RioGrandeHeadwaters.org`.
  - **Volunteer:** a text link to `mailto:Info@RioGrandeHeadwaters.org` to ask about the next volunteer day. Never invent a date.
- **Header, always reachable:** the logo (`brand/rghrp-logo.png`; the waves plus a set name is fine in the header, the full lockup in the footer, and never redrawn), a link to the work, Landowners, Volunteer, and **Donate** (the one solid button). On a phone, Donate and the phone number are visible without opening anything.
- **Below the first screen, done properly:** what they do (streambanks, diversions and headgates, watershed and wildfire work, beavers and wet meadows, outreach), each in their words with a real project and a photo; the flood recovery appeal with the real ways to give (ColoradoGives, or a check to the Colorado Rio Grande Restoration Foundation, 623 4th Street, Alamosa CO 81101); landowners and irrigators, with who to contact; volunteers and the Water Leaders Course, with how to join; and the office (address as a map link, phone as `tel:`, email as `mailto:`).
- **River safety:** the Rio Grande Canal low head dam warning from brief section 3 appears plainly somewhere boaters will find it, as plain text, never as decoration.
- Sections with their own address: `#work`, `#donate`, `#landowners`, `#volunteer`, `#contact`, plus any of your own. Links can be shared and Back works.
- Ordinary scrolling. Scrolling only ever moves the page: no pinned scenes that trap the scroll, no scroll-jacking, and no sideways page scroll.
- If it looks pressable, it is. If it's pressable, it looks it. Nothing is available only on hover. Targets are at least 44 px.

## The motion, done properly

- One signature scroll-driven motion, invented for this org's content. CSS scroll-driven animations (`animation-timeline: view()` or `scroll()`) inside `@supports`, with a static final state as the default. A little JS may watch for in-view as a fallback. No animation libraries.
- With `prefers-reduced-motion: reduce`, or without JS, or in a browser without scroll timelines, everything shows in its final state from the start.
- Text is readable at every frame. No text over a face at any width, and on phones the photo comes first with the copy below it on a solid brand color.
- No layout shift, no word broken in the middle at 390 or 750, and no clipped ascenders or descenders. Check on load, after a resize, after a small scroll, and halfway through.
- If a hover or press plays motion, moving away must never replay an entrance or make anything vanish.

## Not this

- Headline at left and one photo in a rectangle at right (the split hero). A centered headline over a photo. Stacked bands that each hold a heading, a sentence, a button, and a picture. Three equal cards.
- Water clichés: wavy SVG section dividers, animated waves, ripples, droplets, bubbles, fish or bird clip art, topographic contour-line backgrounds, and blue-to-teal gradients. Don't animate, trace, or tile the logo's waves.
- A river line drawn down the page, a page organized by seasons or months, an "I am a..." chooser, and a people-and-quote page. Other models have those.
- Day 8's hero zoom, word light-up, stacking color cards, drifting photo rows, and parallax. Day 29's letters cut from wood. Day 28's curtain call. Day 30's needs list that opens row by row.
- Stat strips and big-number rows (the brief's numbers go inside sentences), numbered circles, uppercase eyebrow labels, gradients, glass, soft-shadow cards, emoji, rows of equal-width text cards, paired pill buttons in every section, and thin pale "editorial" layouts.
- Fonts other days leaned on: Inter, Open Sans (theirs, but generic), Lato, Fraunces, Bricolage Grotesque, Unbounded, Archivo, Jost, Montserrat, Poppins, Anton, Bebas Neue, Playfair Display, DM Serif, DM Sans, Alegreya, Young Serif, Bitter, Source Serif 4, Mona Sans, Piazzolla, Rubik, Public Sans, Libre Franklin, Raleway, and any script.

## Quality floor

- No horizontal page scroll at 1440, 1280, 1024, 768, 750, 390, and 320. Haydn reviews at about 750 px wide, so give that width as much care as desktop. The phone version is designed, not squeezed.
- **One shared grid:** one container, the same column lines for text, photos, and color patches at 1440, 1024, 768, and 390. Edges line up. No half-empty boxes and no slim leftover gaps. (Haydn flagged "weird alignment" on Day 10.)
- WCAG AA contrast (the logo's pale wave `#7898C8` fails as text on white), visible focus, one `h1`, logical headings, alt text, `lang="en"`, and `lang="es"` on any Spanish line.
- Body text 18 px or more. About 450 words of visible prose on the home page, not counting addresses, hours, and phone numbers.
- Never invent copy, facts, dates, quotes, prices, names, or numbers. Nothing about the flood beyond the brief's one paragraph. Plain labels and instructions of your own are fine ("Call the office," "Email us," "Directions"). Never write new Spanish. Oxford commas always. No em dashes or spaced en dashes in anything you write. Quotes keep their own punctuation.
- Never present two photos as the same place, or as before and after of one site, unless photos.md says so. Name no one in a photo except the four labeled staff headshots.
- A small footer line, "A volunteer-built concept for the Rio Grande Headwaters Restoration Project, not their official site.", linking to https://elf.rolln.ai/, plus the office address, phone, email, and "Photos: Rio Grande Headwaters Restoration Project."

## Build and test

A static page (HTML, CSS, JS, no framework, no build step) in `sites/riogrande/concepts/fable/`, entry `index.html`, with every asset inside it, relative URLs only, and under about 5 MB without screenshots. Copy and resize only the photos you use (WebP, at most 1600 px wide, with an 800 px version for phones via `srcset`). CSS and JS in their own files, **no inline scripts or inline event handlers**. Self-host the font in the folder as WOFF2 with its license, or use Google Fonts. No other outside scripts, analytics, or embeds. Add `<meta name="robots" content="noindex, nofollow">`.

1. **Commit a working version early**, before any screenshots.
2. Look hard at your own screenshots at 1440x900, 1280x720, 1024, 750x900, and 390x844, plus three frames through the signature motion. Rework it at least once. Ask: would Haydn call this samey, slop, or hard to use? Can a stranger tell what to do, and do it, from the first screen?
3. Test as a visitor. `screens/use.mjs` is a Playwright script, run against a local static server in Chromium **and** WebKit at 1440, 750, and 390: reach every section from the header and come back with Back; find the donate link, the phone number, the email, the volunteer link, the river safety warning, and the office address; do the same path once by keyboard; check reduced motion; and check for overflow, console errors, and covered or tiny targets. Fix what fails. **Run every script in the foreground with a timeout (for example `timeout 120 node screens/use.mjs`). Never background a script and wait on it.**

Also in the folder:

- `README.md`: the idea in two sentences; then type, palette with checked contrast, the signature motion, phone and reduced-motion behavior, what inner pages would do, photos used, test results, and judgment calls.
- `concept.json`: `{"key":"fable","model":"Claude Fable 5.2","title":"<short name>","idea":"<one plain sentence>","seeItMove":"<one sentence: where to look and what to do>"}`
- `screens/`: `desktop-first.png` (1440x900), `desktop-full.png` (1440 wide, full page, reduced motion), `mobile-first.png` (390x844 at 2x), `mobile-full.png` (390 wide, full page, reduced motion), `tablet-first.png` (750x900), and `motion-1.png` to `motion-3.png` (1440x900, through the signature motion). Save the script as `screens/shoot.mjs`.

Commit only `sites/riogrande/concepts/fable/`, on a new branch `t3/day-31-riogrande-concept-fable`, and push it to origin. No PR, no merge, no deploy, no outreach of any kind, no hub changes, and no edits elsewhere. End your final message with the branch, commit SHA, title, one-line idea, what you reworked after looking, test results, and anything unfinished. A finished, polished page beats an ambitious half-built one.
