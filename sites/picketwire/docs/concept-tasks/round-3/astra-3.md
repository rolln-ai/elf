Elf Days, Day 28, round 3: a new homepage concept for the Picketwire Players (La Junta, Colorado). Your concept key is `astra-3` and you are GPT-6.3 Astra.

## Where this stands

Picketwire is an all-volunteer community theatre in a small town on the Arkansas River. It has put on shows since 1968, owns a brick former school auditorium with 394 red seats, and asks only "willingness to work" of anyone who wants to join.

Haydn has turned down two rounds, for opposite reasons:

- **Round 1** (`concepts/{opus,fable,gpt,muse}`): "They're all starting to feel the same again." Four tidy nonprofit homepages with different paint.
- **Round 2** (`concepts/{astra-2,opus-2}`): "I like that they are so different but they are REALLY hard to use." One was a wall of giant faces, the other a wall of titles. After they were made easy to use, he still asked to "reimagine these in a new direction again."

So this one has to be **both**: a page nobody mistakes for the rest of the series, and one that anybody's grandmother can use without a hint. It also has to be **inviting**. Round 2 was built around a formal idea, and neither page made you want to spend a Friday night there. Yours should make a stranger grin, and then want to go.

You are in your own git worktree, started from `t3/day-28-picketwire`. Work alone: no subagents, no questions. Node: `eval "$(fnm env)" && fnm use`, then `pnpm install --frozen-lockfile` gives you `playwright` and `sharp`. Playwright's Chromium and WebKit are both installed.

## Look and read first

1. `src/content/days/*/captures/after-desktop-first.webp`: open at least eight. This is the series to stand apart from.
2. `sites/picketwire/concepts/*/screens/desktop-first.png`: the six pages already seen. Repeat none of them.
3. `sites/picketwire/docs/brief.md` sections 3 to 6: audiences, every fact you may use, contacts, and contrast. Ignore its rule about headlines.
4. `sites/picketwire/docs/photos.md`, including "Handle with care", and the photos themselves in `sites/picketwire/docs/photos/`.
5. `BUILD_STANDARD.md`: "Writing rules" and the banned patterns.
6. `sites/picketwire/concepts/opus-2/data.js`: 80 past shows and the list of volunteer jobs, already checked against their sources. Reuse what you need. Exact wording is in `sites/picketwire/docs/crawl/`. Don't fetch picketwireplayers.org.

## Your direction: The house on San Juan

**The page is their theatre, drawn, with the front wall off.** A big, warm, detailed illustration of the old brick auditorium at 802 San Juan Ave, opened like a dollhouse, on a La Junta evening. You see every part of it at once, with people busy inside, and each part is where you go to do something. Press a room and its lights come up, the view moves in, and that room's business opens beside it. It's the sort of picture a child would study for ten minutes, and an adult uses in ten seconds.

- **The rooms are the site.** Use only places Picketwire describes or shows: the arched brick front and the sidewalk outside (Visit), the lobby and box office (tickets and gift certificates), the 394 red seats and the balcony (See a show, and the Patrons who keep it going), the stage with a set going up (audition), the orchestra pit, the light and sound booth, the "half-block long costume house", and the "Big Red Barn" for flats, furniture, and props (the many ways to help). The brick front, the timber trusses, the red seats, the proscenium with its rounded corners, and the pit are all in the photos, so draw *their* building, not a generic theatre. Nobody has a floor plan, so call it "a drawing, not a map" and don't claim a location for a room you can't source.
- **Draw it by hand in SVG,** in layers, so that rooms light, doors open, and people move. Give it a real style with conviction: flat shapes with confident ink, cut paper, or a two or three color screen print, whichever you can carry through every inch. Detail is the pleasure. Hide things worth finding: a leg lamp on a shelf in the barn, pirate hats in the costume house, somebody asleep in row G. No stock vector people, no isometric clip art, and no generated bitmap pictures. Figures are simple, varied in age and body, and full of character. They aren't portraits of real people.
- **Small life, on press and at rest.** The pianist plays when pressed, the light board changes the stage color, a flat goes up, and the seats fold. Each is one short, funny, satisfying action. Few and well made beats many.
- **Rooms are labeled in the drawing,** in plain words you can read without zooming, so that nobody has to hunt. The menu does the same jobs for people who don't want to explore.
- **When a room opens, real photographs appear** of what truly happens there (the pianists in the pit, the men putting up the sign, a rehearsal facing the red seats, or the stage in full color), so the drawing leads to the real thing. Keep the room's content in one calm, readable panel with the lit room still in view.
- **Color:** an evening sky over brick, with warm light inside, and red seats as the brightest thing. Rich, not dark or gloomy. The page is a pleasure at noon too.
- **Type** feels at home with the drawing: sturdy, friendly, and very readable. Pick something the series hasn't used.

On a phone, don't shrink the drawing. Stack the building upright, one floor above another, so each room fills the width and is easy to tap, and plain scrolling takes you up through the house.

## Easy to use, from the start

Design this in from the first sketch. It decides whether the concept lives.

- **A menu is always on screen,** on desktop and phone, in plain words: See a show, Get involved, Become a Patron, and Visit, plus a way home. It can be any shape that suits the idea, but it must look like a menu. On a phone, all of it is reachable without opening anything.
- **Ordinary scrolling.** Scrolling only ever moves the page. No pinned scenes, no scroll-driven animation that the visitor has to work through, and no sideways scrolling on the page.
- **If it looks pressable, it is, and if it's pressable, it looks it.** Everything works by click, tap, and keyboard, with nothing available only on hover. Targets are at least 44 px. Pressing something gives an answer at once, and always leaves an obvious way back.
- **Each section has its own address** (`#shows`, `#join`, `#give`, `#visit`), so links can be shared and Back works.
- From the first screen a stranger can tell what this is. "Picketwire Players is La Junta's all-volunteer community theatre, on stage since 1968." appears there at an easy reading size.
- **Finish the job, not only the link:**
  - *See a show:* nothing is on sale, and the 2027 season is still to be announced, so say so plainly. Tickets are $18, online at https://www.picketwireplayers.org/tickets/ or by phone at 719-384-8320. Offer gift certificates (https://www.picketwireplayers.org/gift-certificates/) as something to do today.
  - *Get involved:* let people pick from Picketwire's own list of who it's "always looking for", and turn their picks into a ready email to info@picketwireplayers.org (a `mailto:` draft), or a call. "Previous theater experience not required." Also https://www.picketwireplayers.org/get-involved/.
  - *Become a Patron:* the five yearly levels, from Bronze ($20 to $49) to Platinum ($500 and up), and https://www.picketwireplayers.org/donate/.
  - *Visit:* 802 San Juan Ave, directions, show times, and wheelchair access, from `brief.md`.

## Not this again

- Headline and paragraph at left, photo in a rectangle at right
- Three task cards, rows, or columns, and a page of stacked bands that each hold a heading, a sentence, a button, and a picture
- Giant portraits, or a wall of words
- The maroon, cream, and black palette (the logo keeps its colors)
- Curtains, marquee bulbs, comedy and tragedy masks outside the logo, ticket stubs, playbills, and "Act I" labels
- Glossy 3D, gradient blobs, glass panels, and thin pale editorial layouts ("plain and boring", in Haydn's words)

## Quality floor

- Works at 1440, 1280, 1024, 768, 750, 390, and 320 px with no horizontal page scroll. Haydn reviews at about 750 px wide, so that width gets as much care as desktop. The phone version is designed, not squeezed.
- WCAG AA contrast, visible focus, one visible `h1` at a time, logical headings, alt text, `lang="en"`. With reduced motion or without JS, everything still reads and the main links still work.
- Motion answers a press or gives a little life. Nothing flashes, and nothing loops in a way that distracts from reading.
- Body text is at least 18 px. Keep it to about 450 words of visible prose.
- No text over a face. Name no one in a photo and give no one a role or a quote. Don't single out a child.
- Never invent copy, titles, dates, quotes, prices, or numbers. Oxford commas always. No em dashes or spaced en dashes in anything you write. Quotes and show titles keep their own punctuation.
- The only upcoming event you may show is the Annual Meeting & Mickie Awards, January 30, 2027 at 6:00 PM, hidden by date once it has passed.
- A small line, "A volunteer-built concept for the Picketwire Players, not their official site.", linking to https://elf.rolln.ai/. Phone, email, and address are findable.

## Build

A static page (HTML, CSS, JS, no framework, no build step) in `sites/picketwire/concepts/astra-3/`, entry `index.html`, all assets inside, relative URLs only, under about 6 MB without screenshots. CSS and JS go in their own files, with **no inline scripts** (the live site's security policy blocks them). Fonts are self-hosted in the folder or from Google Fonts. No other outside scripts, no analytics, no embeds. Add `<meta name="robots" content="noindex, nofollow">`.

Commit a working version early. Then look hard at your own screenshots, and rework it at least once.

**Then test it as a visitor.** Write `screens/use.mjs`, a Playwright script that does each of these, in both Chromium and WebKit, at 1440, 750, and 390 px, against a local server: reach all four sections from the menu and come back with Back, open and close everything that opens, pick two jobs and check the email draft, choose a Patron level, find the ticket link, the phone number, and the directions, and check for horizontal overflow, console errors, and covered or tiny targets. Do the same path once with only the keyboard. Fix what fails, and say in the README what you ran and what it found. Keep the script to about a minute by running browsers and widths side by side.

Also deliver in the folder:

- `README.md`: the idea in two sentences, how each task gets done, type and color with checked contrast, phone and reduced-motion behavior, how inner pages would follow, sources for every fact shown, test results, and judgment calls.
- `concept.json`: `{"key":"astra-3","model":"GPT-6.3 Astra","title":"<short name>","idea":"<one plain sentence>"}`
- `screens/`: `desktop-first.png` (1440×900), `desktop-full.png` (1440 wide, full page), `mobile-first.png` (390×844 at 2x), `mobile-full.png` (390 wide, full page), and three `state-*.png` at 1440×900 showing what happens when you press things. Save the script as `screens/shoot.mjs`.

Commit only that folder, on a new branch `t3/day-28-picketwire-concept-astra-3`, and push it. No PR, no merge, no deploy, no outreach, and no edits elsewhere. Commit messages follow the same writing rules. End with the branch, commit SHA, title, one-line idea, what you reworked after looking, test results, and anything unfinished.
