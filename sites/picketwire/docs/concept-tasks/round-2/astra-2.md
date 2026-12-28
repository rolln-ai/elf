Elf Days, Day 28, round 2: a completely different homepage concept for the Picketwire Players (La Junta, Colorado). Your concept key is `astra-2` and you are GPT-6.3 Astra.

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

## Your direction: The same chair

**The page is one chair, and the town takes turns in it.** Picketwire photographed 14 of its cast and crew in the same oxblood leather chair against the same white brick wall, framed the same way (`portrait-leather-chair-01.jpg` to `-14.jpg`, 1120×1400). Line them up precisely, and scrolling becomes a flipbook: the chair stays put, and the person in it changes.

- **The portrait is the page, not a picture on it.** It holds still at the full height of the viewport and as wide as its resolution honestly allows, running off the edges, with no frame, margin, corner radius, or colored panel behind it. If one portrait can't fill a wide screen, solve that with people (two or three of them, side by side, changing at different moments, or the white brick continuing), never with a block of solid color holding text.
- **Register the images.** Align every portrait on the same points (eye line and chair back) with per-image offsets, so that the cut from one person to the next is startling. Use hard cuts, not fades or slides. The visitor's scroll drives them, forward and back. A finger dragging on a phone should feel like riffling a deck.
- **Words are small, few, and quietly placed,** in the white brick or beside a shoulder, never over a face. They change slower than the people do, so that nothing reads as a caption, quote, or role for whoever is in the chair. Two or three sizes of type in total, none of them a display headline.
- **The page asks one question: what would you do here?** The three tasks and Picketwire's own list of who it's "always looking for" (directors, sewers, carpenters, lighting technicians, and the rest, in `brief.md` section 3) answer it. The tasks stay within reach the whole way down, in a form that isn't a header bar.
- **Then break it, once.** At a single moment the still chair gives way to the loudest thing in the archive: a production photo filling the entire viewport (`stage-ballroom-teal-gown.jpg`, `stage-three-holding-hands-ensemble.jpg`, or `stage-three-dancers-blue-light.jpg` at its real size), then back. Ordinary people, then that. The contrast is the argument for joining. Don't suggest that any sitter is in the stage photo.
- **Color comes from the photographs:** oxblood leather, white brick, dark wood, and their shirts. Add no field colors.

It ends in an invitation to take a turn, using Picketwire's own words: "New faces are always welcome." There's no photo of the chair empty, so don't fake one. Preload carefully so that the cuts never flash blank, and keep phones to a sensible total download. Check that no portrait shows a readable name.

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

A static page (HTML, CSS, JS, no framework, no build step) in `sites/picketwire/concepts/astra-2/`, entry `index.html`, all assets inside, relative URLs only, under about 6 MB without screenshots. Fonts self-hosted in the folder or from Google Fonts. Keep CSS and JS in their own files. No other outside scripts, no analytics, no embeds. Add `<meta name="robots" content="noindex, nofollow">`.

Commit a working version early. Then shoot, look at your own screenshots hard, and rework it at least once: ask what in the picture still looks like an ordinary site, and remove it. Check mid-scroll and mid-interaction states, not only the first screen.

Also deliver in the folder:

- `README.md`: the idea in two sentences, how each task gets done, type and color with checked contrast, how it behaves on phones and with reduced motion, how inner pages would follow from it, sources for every fact and title shown, and judgment calls.
- `concept.json`: `{"key":"astra-2","model":"GPT-6.3 Astra","title":"<short name>","idea":"<one plain sentence>"}`
- `screens/`: `desktop-first.png` (1440×900), `desktop-full.png` (1440 wide, full page), `mobile-first.png` (390×844 at 2x), `mobile-full.png` (390 wide, full page), and two or three `state-*.png` at 1440×900 showing the page mid-scroll or mid-interaction, because a still first screen won't explain this one. Save the script as `screens/shoot.mjs` and run it in the foreground with a timeout.

Commit only that folder, on a new branch `t3/day-28-picketwire-concept-astra-2`, and push it. No PR, no merge, no deploy, no outreach, and no edits elsewhere. Commit messages follow the same writing rules. End with the branch, commit SHA, title, one-line idea, what you reworked after looking, and anything unfinished.
