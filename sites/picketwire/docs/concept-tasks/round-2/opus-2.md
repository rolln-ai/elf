Elf Days, Day 28, round 2: a completely different homepage concept for the Picketwire Players (La Junta, Colorado). Your concept key is `opus-2` and you are Claude Opus 5.6.

## Why there is a round 2

Four models each designed a homepage this morning. Haydn looked at them and said: "They're all starting to feel the same again, can we take a totally new direction with opus and astra?" He's right, and the brief caused it. It fixed the skeleton of the page and let the models change only the font, the color, and the photo. This brief fixes the opposite: the old skeleton is banned, and you are given a different kind of page to make.

**Success is that someone who has seen the last 27 Elf Days sites opens yours and doesn't recognize the series.** A tidy version of the usual page fails, even if it's flawless.

Picketwire is an all-volunteer community theatre in a small town on the Arkansas River. It has put on shows since 1968, owns a brick former school auditorium with 394 red seats, and asks only "willingness to work" of anyone who wants to join.

You are in your own git worktree, started from `t3/day-28-picketwire`. Work alone: no subagents, no questions. Node: `eval "$(fnm env)" && fnm use`, then `pnpm install --frozen-lockfile` gives you `playwright` and `sharp` (launch with `channel: 'chrome'`).

## Look and read first

1. `src/content/days/*/captures/after-desktop-first.webp`: open at least ten. This is the look to get away from.
2. `sites/picketwire/concepts/{opus,fable,gpt,muse}/screens/desktop-first.png`: this morning's four. Get away from these too.
3. `sites/picketwire/docs/brief.md` sections 3 to 6: the audiences, every fact you may use, contacts, and brand contrast. **Ignore its section 2 rule about headlines,** and ignore `concept-assignments.md`.
4. `sites/picketwire/docs/photos.md`, including "Handle with care". Use only files in `sites/picketwire/docs/photos/`, never more than about 1.25x their real size.
5. `BUILD_STANDARD.md`: "Writing rules" and the banned patterns. Where its layout advice pushes you back toward the usual page, this brief wins.
6. `sites/picketwire/docs/crawl/` for exact words. Don't fetch picketwireplayers.org; everything is local.

## The banned skeleton

None of these, anywhere on the page:

- a header bar with the logo at left, text links, and a Donate button at the right
- a big display headline with a supporting line under it
- a photo in a rectangle, sitting on or between fields of solid color
- the tasks as three rows, three cards, three columns, or a band of choices
- a page made of stacked full-width sections that each have a heading, a sentence, a button, and a picture
- a heavy show-poster display face (slab, fat face, Deco, Cooper) paired with a neutral grotesk
- the maroon, cream, maple, and black color-block palette. The logo keeps its colors. The page needn't match them.
- the Patron levels as a ruled table, the photo of four people rehearsing toward the red seats, and a dark footer with address columns
- the theatre clichés: curtains, spotlights, marquee bulbs, masks (outside the logo), ticket stubs, playbills, "Act I" labels, and seat maps

## Your direction: Every show

**The page is the list of what this town has put on.** No hero, no headline, no photo at rest. The first screen is filled edge to edge with show titles, running on like one long breath, from "Laura of the Shadows" in June 1968 to "Lost in the Bermuda Triangle" in November 2026. The list ends on something true and unfinished: the 2027 season is still to be announced, and it needs people. That open end is where the tasks live, and it must be on the first screen too.

- **The titles are the image.** Set them huge, tight, and continuous, wrapping across the whole viewport, so the page reads as a mass of names before it reads as information. It isn't a table, a timeline, or a tidy archive with years in a column.
- **Titles open onto the stage.** Point at, focus, or tap a title that has a sourced photo, and that production fills the entire viewport, edge to edge, no frame, with the list still readable or gone as you decide. `photos.md` says which photos belong to which show (Les Misérables, Footloose, Lost in the Bermuda Triangle, The Wisdom of Eve, and the 2022 Matilda rehearsal). Never attach a photo to a show it isn't from. Titles without a photo must not look broken or promise one. On a phone, find a way that suits a thumb and doesn't depend on hover.
- **The tasks are part of the same text,** in the same voice and size, or as a deliberate interruption of it. Navigation can be words in the run.
- **One color for the whole page,** loud and flat, taken from the stage light in the photos (the teal gown, the magenta coat, the violet and blue washes), with one ink. Not maroon, cream, tan, or black. Changing the color as titles open is fair game.
- **One typeface for everything.** A plainspoken one with real character at large sizes, not a "theatre" face. Make the setting do the work: size, tightness, line breaks, and rhythm.

Collect the titles from `docs/crawl/pages/` (history and the spring, summer, fall, and winter production pages), `docs/brief.md`, and `docs/crawl/posts/`. Use only titles you can source, list each with its source and year in the README, and don't imply the list is complete (Picketwire counts 169 productions through December 2023). Keep Picketwire's names for shows. Haydn has called hairline editorial layouts "plain and boring", so this can't be polite: it should feel like a crowd.

This is a direction, not a wireframe. Take it further than it's written here. If you find yourself adding a safe hero, a card, or a row of buttons to make it feel like a website, take it out.

## What still has to be true

Haydn rejected bold concepts on Day 26 because "it wasn't clear what the user should do, how, and get it done." New doesn't mean confusing. From the first screen, on desktop and phone, a stranger must be able to:

- tell what this is. The words "Picketwire Players is La Junta's all-volunteer community theatre, on stage since 1968." appear there, at any size that is easy to read
- find how to **see a show** ($18, online or by phone; the 2027 season is still to be announced, and nothing is on sale now, so say so). Goes to https://www.picketwireplayers.org/tickets/
- find how to **get on stage, or behind it** (no experience needed: call the box office at 719-384-8320, or just show up at any audition). Goes to https://www.picketwireplayers.org/get-involved/
- find how to **become a Patron** (a yearly gift from $20). Goes to https://www.picketwireplayers.org/donate/

How those three appear is yours to invent, inside the ban list. They should belong to the idea, not sit on top of it. Every link must look like something you can press.

Quality floor:

- Works at 1440, 1280, 1024, 768, 750, and 390 px with zero horizontal page scroll. Haydn reviews at about 750 px wide, so that width matters as much as desktop. The phone version is designed, not squeezed.
- WCAG AA contrast, visible focus, full keyboard access, one `h1`, logical headings, alt text, `lang="en"`. Anything that appears on hover also appears on focus and on tap, and nothing essential is only on hover.
- Motion follows the visitor's own scroll, pointer, or tap. No autoplay, no scroll hijacking, and nothing that changes more than twice a second by itself. With reduced motion or without JS, the whole page still reads and works.
- Body text 18 px or more on phones. At most about 350 words of visible prose (show titles don't count).
- No text over a face. Name no one in a photo and give no one a role. Never put words beside a portrait that read as that person's quote or biography.
- Never invent copy, titles, dates, quotes, prices, or numbers. Oxford commas always. No em dashes or spaced en dashes in anything you write; quotes and show titles keep their own punctuation.
- The only upcoming event you may show is the Annual Meeting & Mickie Awards, January 30, 2027 at 6:00 PM, hidden by date once it has passed.
- A small line, "A volunteer-built concept for the Picketwire Players, not their official site.", linking to https://elf.rolln.ai/. Address, phone, and email somewhere findable.

## Build

A static page (HTML, CSS, JS, no framework, no build step) in `sites/picketwire/concepts/opus-2/`, entry `index.html`, all assets inside, relative URLs only, under about 6 MB without screenshots. Fonts self-hosted in the folder or from Google Fonts. Keep CSS and JS in their own files. No other outside scripts, no analytics, no embeds. Add `<meta name="robots" content="noindex, nofollow">`.

Commit a working version early. Then shoot, look at your own screenshots hard, and rework it at least once: ask what in the picture still looks like an ordinary site, and remove it. Check mid-scroll and mid-interaction states, not only the first screen.

Also deliver in the folder:

- `README.md`: the idea in two sentences, how each task gets done, type and color with checked contrast, how it behaves on phones and with reduced motion, how inner pages would follow from it, sources for every fact and title shown, and judgment calls.
- `concept.json`: `{"key":"opus-2","model":"Claude Opus 5.6","title":"<short name>","idea":"<one plain sentence>"}`
- `screens/`: `desktop-first.png` (1440×900), `desktop-full.png` (1440 wide, full page), `mobile-first.png` (390×844 at 2x), `mobile-full.png` (390 wide, full page), and two or three `state-*.png` at 1440×900 showing the page mid-scroll or mid-interaction, because a still first screen won't explain this one. Save the script as `screens/shoot.mjs` and run it in the foreground with a timeout.

Commit only that folder, on a new branch `t3/day-28-picketwire-concept-opus-2`, and push it. No PR, no merge, no deploy, no outreach, and no edits elsewhere. Commit messages follow the same writing rules. End with the branch, commit SHA, title, one-line idea, what you reworked after looking, and anything unfinished.
