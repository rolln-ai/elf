Elf Days, Day 29: one homepage concept for the Carousel of Happiness (Nederland, Colorado). Your concept key is `muse` and you are Muse Wonder Full 1.0.

## Context

Elf Days (repo rolln-ai/elf) rebuilds one Colorado nonprofit's website a day, for free. Five models each design one homepage for the same nonprofit, in parallel. Haydn picks one, and it gets built out. Your job is one strong, original, working homepage prototype. Work alone: no subagents, no questions. Make sensible calls and write them down.

A Marine came home from Vietnam with a music box and a picture in his head of a carousel in a mountain meadow. He had never carved before. He spent 26 years carving more than 50 animals for an abandoned 1910 carousel, and his town of 1,500 raised $700,000 to build it a home. Rides are $3.

You are in your own git worktree, started from `t3/day-29-carousel`. Node: `eval "$(fnm env)" && fnm use 24.22.1`, then `pnpm install --frozen-lockfile` at the repo root gives you `playwright` and `sharp`. Chrome works with `channel: 'chrome'`, and Playwright's WebKit is installed.

## Read and look first

1. `sites/carousel/docs/brief.md`: every fact and quote you may use, tasks and links, hours, colors with contrast, and which of their numbers disagree.
2. `sites/carousel/docs/photos.md`, then **open the images themselves** in `sites/carousel/docs/{cutouts,photos,drawings,brand}/`. The animals are the reason to visit.
3. `BUILD_STANDARD.md`: "No AI-slop design" and "Writing rules." `docs/LESSONS_LEARNED.md`: "Day 8," "Day 26," and "Day 28."
4. At least eight of `src/content/days/*/captures/after-desktop-first.webp`. That is the series you must stand apart from.
5. Haydn's text animation references for today, on this Mac: `/Users/hstrauss/.local/share/elf-days/inspiration/day-29-text-animation/` (`.jpg` contact sheets and `.mp4` clips, numbered 1 to 7). Yours is **5, color sweep**. These are other companies' sites: study the motion, never copy their look, and never put the files in the repo.

Everything you need is local. Don't fetch the live site. Your links may point to it.

## What Haydn asked for

- **Today's idea is type that moves.** He sent seven text animations and said "Use this as inspiration." Each concept has one signature text animation, drawn from this carousel's own words, done really well. One only: don't stack several.
- **Different kinds of page.** Yesterday: "They're all starting to feel the same again." Five paint jobs on one skeleton is a failed round.
- **Easy to use.** Then: "I like that they are so different but they are REALLY hard to use. Can you make them more interactive (clickable) and easier to navigate. Test them before you come back."
- **Not slop.** On the winner: "not enough spacing, too many fonts/sizes/etc." So: **one typeface, four type sizes (plus the one signature display word), one spacing scale, about four colors besides the photos, and generous space** from the first line of CSS.

## Your direction: Wet paint

**Kind of page: a workbench you can play at.** Scott carved every animal in bare wood, then painted it. On this page things arrive unpainted, and paint makes them come alive. The carousel really does give away coloring pages (`drawings/`), so visitors get to paint one.

**Signature motion: color runs through the words.** The headline is their own phrase, "A magical menagerie of carved basswood animals". Most of it is set in solid ink. The key words ("magical menagerie") begin as outlined, unpainted letters that are easy to read, then a sweep of paint, one color after another from the animals' own palettes, runs through them left to right and leaves them fully painted. About a second, once. The same sweep answers a press elsewhere: choose an animal, and its name paints itself in its colors.

- **The thing to do:** a paint table on the first screen. A large drawing from `drawings/` (alpaca, elephant, gorilla, pig, or zebra), a few real paint colors to choose, and pressing a part fills it. Regions come from the drawing: build simple SVG areas under the line art, 5 to 9 per animal, or use a canvas flood fill bounded by the lines. "Show me how Scott painted it" swaps in the real painted animal. Start over, choose another, and it all works by keyboard too, with each area a labeled button.
- If you can't make coloring feel good, do one animal beautifully instead of five badly.
- Ground: clean white, with thick black line as in the drawings, and blocks of the animals' real paint: rooster orange, peacock blue, dragon green, pig pink. It should look like a painter's bench, not a toy shop.
- Type: one bold face with some hand in it that isn't a comic font or a script, and is comfortable at 18 px. Look for weight and slight irregularity.
- `giraffe-in-bare-wood` and `giraffe-painted` are the same neck before and after paint. They're the story section.
- No splats, drips, brush-stroke clip art, or crayon textures.

This is a starting point with a firm core: keep the signature motion, the kind of page, and the ground color. Everything else is yours to improve.

## The page has to do its job

- On the first screen at 1440x900, 1280x720, 750x900, and 390x844, a stranger can tell what this is, whether it's open today, and what to do. The plain line from brief section 2 is there at a comfortable size.
- A menu is always on screen in plain words: Visit, Animals, Volunteer, and Donate, with Donate as the one solid button. On a phone, all four are reachable without opening anything.
- Sections with their own address: `#visit`, `#animals`, `#story`, `#volunteer`, `#donate`. Links can be shared and Back works.
- **Visit:** today's hours from brief section 3 (JS in Denver time, holiday exceptions first), the full week, $3, the address with a directions link, and the ramp and other access help.
- **Donate:** the three real gifts ($50, $100, and $500) and what each supports, then one button.
- **Volunteer:** the real roles, then one button.
- **Story:** Scott's story, short and plain. War, memorial, and disability are treated with respect. No jokes near them.
- **Animals:** at least twelve animals a visitor can open, each with its picture and its own line from brief section 5. Opening, moving to the next, and closing all work by click, tap, and keyboard.
- Ordinary scrolling. Scrolling only ever moves the page: no pinned scenes, no scroll-jacking, and no sideways page scroll.
- If it looks pressable, it is. If it's pressable, it looks it. Nothing is available only on hover. Targets are at least 44 px.

## The type motion, done properly

- Real text in the HTML. If you split letters, screen readers still get whole words (one readable copy, with the split copy `aria-hidden`).
- **The headline and actions are readable at once.** The motion starts from something legible or lasts under about 1.5 seconds. Nobody waits to read.
- Prefer CSS. A little JS may split letters, watch for in-view, or answer a press. No animation libraries.
- With `prefers-reduced-motion: reduce`, or without JS, the final state shows from the start. Nothing moves on its own for more than 5 seconds without a visible pause control.
- No layout shift, no word broken in the middle at 390 or 750, and no clipped ascenders or descenders. Check it on load, after a resize, after a small scroll, and halfway through.
- If a hover or press plays motion, moving away must never replay the entrance or make anything vanish.

## Not this

- Headline at left and one photo in a rectangle at right. A centered headline over a photo. Stacked bands that each hold a heading, a sentence, a button, and a picture. Three equal cards.
- Yesterday's winning page: a row of cut-outs standing along the bottom of a flat yellow screen.
- Day 8's hero zoom, word light-up, stacking cards, drifting rows, and parallax.
- Circus pastiche: striped tents, marquee letters, distressed wood type, gold filigree, stars, confetti, and "step right up." Also a childish crayon look. This is folk art with a serious story under it.
- Carousels in the web sense, auto-scrolling rows, stat strips, numbered circles, uppercase eyebrow labels, gradients, glass, soft-shadow cards, emoji, and thin pale "editorial" layouts ("plain and boring").
- Fonts other concepts or earlier days leaned on: Inter, Anton, Bebas Neue, Poppins, Playfair Display, Fraunces, DM Serif, Broadway or Limelight, Krona One, Marcellus, and any script.

## Quality floor

- No horizontal page scroll at 1440, 1280, 1024, 768, 750, 390, and 320. Haydn reviews at about 750 px wide, so give that width as much care as desktop. The phone version is designed, not squeezed.
- One shared container and column grid. Edges line up. No half-empty boxes and no slim gaps.
- WCAG AA contrast, visible focus, one `h1`, logical headings, alt text, `lang="en"`.
- Body text 18 px or more. About 450 words of visible prose, not counting the animal lines a visitor opens.
- No text over a face, a person's or an animal's.
- Never invent copy, facts, dates, quotes, prices, names, or numbers. Plain labels and instructions of your own are fine. Oxford commas always. No em dashes or spaced en dashes in anything you write. Quotes keep their own punctuation.
- A small footer line, "A volunteer-built concept for the Carousel of Happiness, not their official site.", linking to https://elf.rolln.ai/, plus the phone, email, address, and "Photos: Carousel of Happiness."

## Build and test

A static page (HTML, CSS, JS, no framework, no build step) in `sites/carousel/concepts/muse/`, entry `index.html`, with every asset inside, relative URLs only, and under about 5 MB without screenshots. CSS and JS in their own files, **no inline scripts or inline event handlers** (the live site's security policy blocks them). Self-host the font in the folder as WOFF2 with its license, or use Google Fonts. No other outside scripts, analytics, or embeds. Add `<meta name="robots" content="noindex, nofollow">`.

1. Commit a working version early.
2. Look hard at your own screenshots at 1440x900, 1280x720, 1024, 750x900, and 390x844, plus three frames through the signature motion. Rework it at least once. Ask: would Haydn call this samey, slop, or hard to use?
3. Test as a visitor. `screens/use.mjs` is a Playwright script, run against a local server in Chromium **and** WebKit at 1440, 750, and 390: reach every section from the menu and come back with Back; open, step through, and close an animal; find today's hours, the directions, the volunteer link, and the donate link; do the same path once by keyboard; and check for overflow, console errors, and covered or tiny targets. Fix what fails. Keep it under about a minute, in the foreground, with a timeout.

Also in the folder:

- `README.md`: the idea in two sentences; the signature motion and which reference it draws on; type, color, and checked contrast; phone and reduced-motion behavior; what inner pages would do; photos used; test results; and judgment calls.
- `concept.json`: `{"key":"muse","model":"Muse Wonder Full 1.0","title":"<short name>","idea":"<one plain sentence>","reference":"5, color sweep","seeItMove":"<one sentence: where to look and what to do>"}`
- `screens/`: `desktop-first.png` (1440x900), `desktop-full.png` (1440 wide, full page, reduced motion), `mobile-first.png` (390x844 at 2x), `mobile-full.png` (390 wide, full page, reduced motion), `tablet-first.png` (750x900), and `motion-1.png` to `motion-3.png` (1440x900, through the signature motion). Save the script as `screens/shoot.mjs`.

Commit only `sites/carousel/concepts/muse/`, on a new branch `t3/day-29-carousel-concept-muse`, and push it to origin. No PR, no merge, no deploy, no outreach, no hub changes, and no edits elsewhere. End your final message with the branch, commit SHA, title, one-line idea, what you reworked after looking, test results, and anything unfinished. A finished, polished page beats an ambitious half-built one.
