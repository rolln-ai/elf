Elf Days, Day 30: one homepage concept for Servicios de La Raza (Denver and Pueblo, Colorado). Your concept key is `gemini` and you are Gemini 4 Neon.

## Context

Elf Days (repo rolln-ai/elf) rebuilds one Colorado nonprofit's website a day, for free. Five models each design one homepage for the same nonprofit, in parallel. Haydn picks one, and it gets built out. Your job is one strong, original, working homepage prototype. Work alone: no subagents, no questions. Make sensible calls and write them down.

Servicios de La Raza was founded in 1972 by "a dozen advocates for Denver's Latino communities." It is a bilingual human services nonprofit: food and clothing banks, counseling, health coverage enrollment, free HIV testing, a 24/7 victim support line, re-entry help that starts before release, job training, and youth programs, from offices in Denver, Commerce City, and Pueblo. "Most services are free- or available at a low cost." Its photo library is excellent and full of its own people. Its current homepage hides all of that behind a slogan, three counters stuck at "0," and an accordion.

You are in your own git worktree, started from `t3/day-30-servicios`. Node: `eval "$(fnm env)" && fnm use 24.22.1`, then `pnpm install --frozen-lockfile` at the repo root gives you `playwright` and `sharp`. Chrome works with `channel: 'chrome'`, and Playwright's WebKit is installed.

## Read and look first

1. `sites/servicios/docs/brief.md`: every fact and quote you may use, the visitor tasks with their real links, phones, and hours, the colors with checked contrast, and their own Spanish lines.
2. `sites/servicios/docs/photos.md`, then **open the images themselves** in `sites/servicios/docs/photos/` and `sites/servicios/docs/brand/`.
3. `BUILD_STANDARD.md`: "No AI-slop design" (including "Banned patterns" and "Required instead") and "Writing rules." `docs/LESSONS_LEARNED.md`: "Day 8," "Day 26," "Day 28," and "Day 29."
4. At least eight of `src/content/days/*/captures/after-desktop-first.webp` and `src/content/days/servicios/captures/before-*.webp`. That is the series you must stand apart from, and the page you are replacing.

Everything you need is local. Don't fetch the live site. Your links may point to it.

## What Haydn has asked for on earlier days

- **Clear purpose first.** On Day 26: "These all feel kind of AI sloppish with a lack of clarity of what the user should do, how, and get it done." A stranger, often on a phone and often more at home in Spanish, must be able to say what Servicios does and do the first thing from the first screen.
- **Different kinds of page.** On Day 28: "They're all starting to feel the same again." Five paint jobs on one skeleton is a failed round. Your kind of page is set below. Keep it.
- **Easy to use.** Then: "I like that they are so different but they are REALLY hard to use." Click through everything before you finish.
- **Not slop.** On the Day 28 winner: "not enough spacing, too many fonts/sizes/etc." So: **at most two typefaces (one is better), four type sizes plus one display size, one spacing scale, about four colors besides the photos, and generous space**, set from the first line of CSS.
- **The Day 8 principles, in your own way:** a headline that says what the org does in its own words; the org's own photography doing the heavy lifting; one scroll-driven motion invented for this org's content, CSS-only, behind `prefers-reduced-motion`; one solid button per block plus text links; about 450 words of visible prose; and the org's own brand colors. A neutral, hairline editorial look reads as "boring."

## Your direction: This week at Servicios

**Kind of page: a week you can act on.** Much of what Servicios offers happens at set times: the clothing bank (Monday 10 to 11:30 AM; Tuesday and Wednesday 2 to 3:30 PM), walk-in HIV and STI testing (Denver Wednesdays 1 to 5 PM; Pueblo Mondays 1 to 5 PM), Youth Thrive (Wednesdays 4:30 to 6 PM, dinner provided), the Wednesday support group, the Thursday men's circle in Pueblo, the Talking Circle on the first Monday, Money Mondays on the second Monday, and the Ventanilla de Salud on weekdays from 9 AM to 1 PM. The page's core is this week: seven days, each listing what is open, where, and the one action. A few lines of JS mark **today** in Denver time, and the page works without JS too. Services with no set time (food by appointment, counseling intake, enrollment, re-entry, victim support) sit beside the week as "Call any weekday" rows with the phone number.

- **Lead photo: `family-women-holidays`** (a mother and four daughters at a holiday distribution) **or `mother-and-kids-sitting`**. Choose by looking.
- **Headline: "Culturally responsive, essential human services and opportunities."** (their mission, from /about/), with the plain line right under it so nobody has to decode it.
- **Ground:** sky `#60C0E0` from the seal's ring as the main field, with deep teal `#034548` ink (5.2 on sky) and maroon for today. Check every pair.
- **Type:** one condensed grotesk family, used at a couple of widths and weights. Suggestions: Barlow Condensed with Barlow, Saira Condensed with Saira, or Encode Sans Condensed.
- **Signature motion seed:** today rises. As the week scrolls into view, the days settle into place one after another and today's column grows taller than the rest. With reduced motion the week is simply there, with today marked.
- Never invent a date. Repeating weekly items can show on every matching weekday. Monthly items say "first Monday" or "second Monday" as the brief does.
- **Run every script in the foreground with a `timeout`, and commit before taking screenshots.** On Day 14 a backgrounded screenshot script hung for two hours and nothing was committed.

This is a starting point with a firm core: keep the kind of page, the lead photo, the headline line, and the ground color. The signature motion, the type within the suggestions, and everything else are yours to improve. If you find a better motion idea that comes from this org's own content, use it and say why.

## The page has to do its job

- **First screen at 1440x900, 1280x720, 750x900, and 390x844:** the headline (your assigned line from brief section 2), the plain line from brief section 2 at an easy reading size, and the three things people come to do, each with a plain name and one action:
  - **Get help:** the main number `303.458.5851` as a `tel:` link, plus a link down to the help section.
  - **Donate:** the one solid button, to https://www.coloradogives.org/organization/serviciosdelaraza
  - **Volunteer:** a text link to https://forms.gle/yDJASqVmic8hmTnm8
- **Header, always reachable:** the seal (`brand/servicios-logo.png`, no larger than about 240 CSS px), Get help, Volunteer, **Donate** (the one solid button), and **Español** linking to https://serviciosdelaraza.org/es/ . On a phone, Donate and the phone number are visible without opening anything.
- **Help, done properly:** the real services, each with what it is in their words, how it works (call, walk in, or a form), when and where if the brief gives it, and one action. At least: food and clothing (appointments by phone; the clothing bank hours), counseling (call for intake; sliding scale and Medicaid), health coverage enrollment, free walk-in HIV and STI testing (days, hours, and places), victim support (the 24/7 line `303.953.5930`), re-entry, jobs, and youth (Youth Thrive, Wednesdays). Never invent hours. Where the brief has none, say "Call for hours."
- **Safety:** the victim support line appears plainly, with a "Quick exit" link (to https://www.google.com/) beside it. Also give the crisis lines from brief section 3 (911; Colorado Crisis Services, 1-844-493-8255 or text TALK to 38255) in the help section or footer, as plain text, never as decoration.
- **Places:** the five offices from brief section 5, with addresses as map links and phones as `tel:` links.
- **Volunteer and Donate** sections: the real facts from the brief, then one button each.
- Sections with their own address: `#help`, `#donate`, `#volunteer`, `#places`, plus any of your own. Links can be shared and Back works.
- Ordinary scrolling. Scrolling only ever moves the page: no pinned scenes that trap the scroll, no scroll-jacking, and no sideways page scroll.
- If it looks pressable, it is. If it's pressable, it looks it. Nothing is available only on hover. Targets are at least 44 px.

## The motion, done properly

- One signature scroll-driven motion, invented for this org's content. CSS scroll-driven animations (`animation-timeline: view()` or `scroll()`) inside `@supports`, with a static final state as the default. A little JS may watch for in-view as a fallback. No animation libraries.
- With `prefers-reduced-motion: reduce`, or without JS, or in a browser without scroll timelines, everything shows in its final state from the start.
- Text is readable at every frame. No text over a face at any width, and on phones the photo comes first with the copy below it on a solid brand color.
- No layout shift, no word broken in the middle at 390 or 750, and no clipped ascenders or descenders. Check on load, after a resize, after a small scroll, and halfway through.
- If a hover or press plays motion, moving away must never replay an entrance or make anything vanish.

## Not this

- Headline at left and one photo in a rectangle at right (the split hero). A centered headline over a photo. Stacked bands that each hold a heading, a sentence, a button, and a picture. Three equal cards. An accordion of services, which is what they have now.
- Day 8's hero zoom, word light-up, stacking color cards, drifting photo rows, and parallax. Day 29's letters cut from wood. Day 28's curtain call.
- Fiesta pastiche: fake papel picado, sombreros, cactus clip art, sugar skulls you drew, serapes as backgrounds, or "south of the border" type. Their own photos already carry Día de los Muertos, the truck mural, and the tent. Don't draw new murals, and don't trace theirs.
- Stat strips (their counters are part of what's broken), numbered circles, uppercase eyebrow labels, gradients, glass, soft-shadow cards, emoji, rows of equal-width text cards, paired pill buttons in every section, and thin pale "editorial" layouts.
- Fonts other days leaned on: Inter, Lato (theirs, but generic), Fraunces, Bricolage Grotesque, Unbounded, Archivo, Jost, Montserrat, Poppins, Anton, Bebas Neue, Playfair Display, DM Serif, Alegreya, Young Serif, Bitter, and any script.

## Quality floor

- No horizontal page scroll at 1440, 1280, 1024, 768, 750, 390, and 320. Haydn reviews at about 750 px wide, so give that width as much care as desktop. The phone version is designed, not squeezed.
- **One shared grid:** one container, the same column lines for text, photos, and color patches at 1440, 1024, 768, and 390. Edges line up. No half-empty boxes and no slim leftover gaps. (Haydn flagged "weird alignment" on Day 10.)
- WCAG AA contrast (white on their marigold `#E18227` fails, so don't use it), visible focus, one `h1`, logical headings, alt text, `lang="en"`, and `lang="es"` on any Spanish line.
- Body text 18 px or more. About 450 words of visible prose on the home page, not counting addresses, hours, and phone numbers.
- Never invent copy, facts, dates, quotes, prices, names, or numbers. Plain labels and instructions of your own are fine ("Call for an appointment," "Walk in," "Directions"). Never write new Spanish: use only the lines in brief section 2. Oxford commas always. No em dashes or spaced en dashes in anything you write. Quotes keep their own punctuation.
- A small footer line, "A volunteer-built concept for Servicios de La Raza, not their official site.", linking to https://elf.rolln.ai/, plus the main phone, email, and "Photos: Servicios de La Raza."

## Build and test

A static page (HTML, CSS, JS, no framework, no build step) in `sites/servicios/concepts/gemini/`, entry `index.html`, with every asset inside it, relative URLs only, and under about 5 MB without screenshots. Copy and resize only the photos you use (WebP, at most 1600 px wide, with a 800 px version for phones via `srcset`). CSS and JS in their own files, **no inline scripts or inline event handlers** (the live site's security policy blocks them). Self-host the font in the folder as WOFF2 with its license, or use Google Fonts. No other outside scripts, analytics, or embeds. Add `<meta name="robots" content="noindex, nofollow">`.

1. **Commit a working version early**, before any screenshots.
2. Look hard at your own screenshots at 1440x900, 1280x720, 1024, 750x900, and 390x844, plus three frames through the signature motion. Rework it at least once. Ask: would Haydn call this samey, slop, or hard to use? Can a stranger tell what to do, and do it, from the first screen?
3. Test as a visitor. `screens/use.mjs` is a Playwright script, run against a local static server in Chromium **and** WebKit at 1440, 750, and 390: reach every section from the header and come back with Back; find the main phone, the victim support line and Quick exit, the clothing bank hours, the testing hours, the donate link, and the volunteer link; do the same path once by keyboard; check reduced motion; and check for overflow, console errors, and covered or tiny targets. Fix what fails. **Run every script in the foreground with a timeout (for example `timeout 120 node screens/use.mjs`). Never background a script and wait on it.**

Also in the folder:

- `README.md`: the idea in two sentences; then type, palette with checked contrast, the signature motion, phone and reduced-motion behavior, what inner pages would do, photos used, test results, and judgment calls.
- `concept.json`: `{"key":"gemini","model":"Gemini 4 Neon","title":"<short name>","idea":"<one plain sentence>","seeItMove":"<one sentence: where to look and what to do>"}`
- `screens/`: `desktop-first.png` (1440x900), `desktop-full.png` (1440 wide, full page, reduced motion), `mobile-first.png` (390x844 at 2x), `mobile-full.png` (390 wide, full page, reduced motion), `tablet-first.png` (750x900), and `motion-1.png` to `motion-3.png` (1440x900, through the signature motion). Save the script as `screens/shoot.mjs`.

Commit only `sites/servicios/concepts/gemini/`, on a new branch `t3/day-30-servicios-concept-gemini`, and push it to origin. No PR, no merge, no deploy, no outreach of any kind, no hub changes, and no edits elsewhere. End your final message with the branch, commit SHA, title, one-line idea, what you reworked after looking, test results, and anything unfinished. A finished, polished page beats an ambitious half-built one.
