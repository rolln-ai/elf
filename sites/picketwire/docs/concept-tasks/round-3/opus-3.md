Elf Days, Day 28, round 3: a new homepage concept for the Picketwire Players (La Junta, Colorado). Your concept key is `opus-3` and you are Claude Opus 5.6.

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

## Your direction: Curtain call

**The whole company comes out to meet you.** At the end of a show, everybody lines up at the edge of the stage. Here, people from across Picketwire's shows line up across the screen, full length, in costume, cut out of their photographs and standing on one bright, flat floor of color: the pirates, the woman in the teal gown, the man in the magenta coat, the top hat and the tricorn, three dancers in jeans, the innkeepers, the man gazing up at the leg lamp, and the two men with hammers putting up the sign. It's funny, crowded, colorful, and obviously theatre before you read a word.

- **The cut-outs already exist,** made from Picketwire's own photos: `sites/picketwire/docs/cutouts/*.webp`, transparent. Look at every one on a bright ground first. Clean up edges where you need to. `cut.swift` in that folder makes more from any photo (`swiftc -O cut.swift -o cut && ./cut <outDir> <image>...`, macOS). Some photos are cropped at the knee or the edge of the frame, so put those figures behind others or let them come up from below. Never leave a sliced-off arm or leg floating.
- **It must read as a collage, never as a real photograph** of people who never stood together. Use flat color, big differences in scale, and a visible cut edge. Keep people from one production together, and label each group with its show and year (`photos.md` says which photo is from which show; don't name a show it doesn't source).
- **Press a group and it takes its bow.** It steps forward, the others make room, and the floor changes to that show's color. A short, plain caption says what the show was and when, with a way to see the full photo, move to the next group, and go back to the line.
- **The company stays with you.** Each section has its own few people doing something with the page: leaning on it, pointing at it, or peering around it. In Get involved, the two with hammers and the pianists in the pit are the point. Pressing the menu should feel like the next group walking on.
- **Color is loud, flat, and changes.** Take it from the stage light and the costumes (teal, magenta, violet, tomato, a strong yellow), a few at a time, with one dark ink. Photos lit in pink and blue look best on a color that fights them a little.
- **Type** has some swagger and humor and is easy to read. Pick something with a voice that the series hasn't used. The first screen may have a short headline if it earns its place, in Picketwire's own words ("New faces are always welcome" is one).

On a phone, the line-up can be a crowd stacked two or three deep, or fewer people, bigger. It still has to feel like a crowd greeting you.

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

A static page (HTML, CSS, JS, no framework, no build step) in `sites/picketwire/concepts/opus-3/`, entry `index.html`, all assets inside, relative URLs only, under about 6 MB without screenshots. CSS and JS go in their own files, with **no inline scripts** (the live site's security policy blocks them). Fonts are self-hosted in the folder or from Google Fonts. No other outside scripts, no analytics, no embeds. Add `<meta name="robots" content="noindex, nofollow">`.

Commit a working version early. Then look hard at your own screenshots, and rework it at least once.

**Then test it as a visitor.** Write `screens/use.mjs`, a Playwright script that does each of these, in both Chromium and WebKit, at 1440, 750, and 390 px, against a local server: reach all four sections from the menu and come back with Back, open and close everything that opens, pick two jobs and check the email draft, choose a Patron level, find the ticket link, the phone number, and the directions, and check for horizontal overflow, console errors, and covered or tiny targets. Do the same path once with only the keyboard. Fix what fails, and say in the README what you ran and what it found. Keep the script to about a minute by running browsers and widths side by side.

Also deliver in the folder:

- `README.md`: the idea in two sentences, how each task gets done, type and color with checked contrast, phone and reduced-motion behavior, how inner pages would follow, sources for every fact shown, test results, and judgment calls.
- `concept.json`: `{"key":"opus-3","model":"Claude Opus 5.6","title":"<short name>","idea":"<one plain sentence>"}`
- `screens/`: `desktop-first.png` (1440×900), `desktop-full.png` (1440 wide, full page), `mobile-first.png` (390×844 at 2x), `mobile-full.png` (390 wide, full page), and three `state-*.png` at 1440×900 showing what happens when you press things. Save the script as `screens/shoot.mjs`.

Commit only that folder, on a new branch `t3/day-28-picketwire-concept-opus-3`, and push it. No PR, no merge, no deploy, no outreach, and no edits elsewhere. Commit messages follow the same writing rules. End with the branch, commit SHA, title, one-line idea, what you reworked after looking, test results, and anything unfinished.
