# Picketwire Players: design review

- **What:** an independent design red team of https://picketwire.elf.rolln.ai/, measured against the concept it came from (https://elf-picketwire-concepts.vercel.app/concepts/opus-3/) and Haydn's note: "Go with curtain call but work to unslop it -- not enough spacing, too many fonts/sizes/etc".
- **When:** December 28, 2026.
- **Who:** Claude Opus 5.6 (`claude-opus-5-6`), in Claude Code. The reviewer didn't build the site. `BUILD_STANDARD.md` names Opus 5.5 or Fable 5.2 for design review, so Haydn should know this pass ran on 5.6.
- **How:** Playwright screenshots, opened and looked at.
  - **Pages:** home, 14 other main pages including the 404, 11 show pages, and 7 news and history posts.
  - **Sizes:** main pages at 1440x900, 1280x720, 820x1180, and 390x844. Show pages and posts at 1440x900 and 390x844 only.
  - **Close-ups:** cut-outs at 2x.
  - **Used:** the cast line, jobs sign, and patron stairs in Chromium, with the jobs sign and stairs also in WebKit at phone size. Keyboard only was tried on the home page. Reduced motion was checked on the stairs only.
  - **Facts:** compared with the page text copied from Picketwire's site.
  - **Not tested:** a physical phone, a screen reader, and opening the closed details on Committees.

## Verdict

**Mostly yes. The noise is gone and the life is still there.** One typeface, a short set of sizes, clear gaps, and a visible four-item menu answer Haydn's note directly. The home page still could only belong to a theatre. It doesn't look like a generator's template.

**It isn't finished, for three reasons:**

1. **The cut-outs now carry the whole design, and some aren't good enough.** The concept's thick white outlines hid rough edges. With those gone, the first group on the home page has flat-topped heads, and the torn-looking trio in the footer is on every page.
2. **The two interactive parts trip over themselves.** A picked job shows no tick, hammers cover the words on the sign, and the patron stairs change a sentence that is often off screen.
3. **Inner pages lean toward a template.** They are calm and easy to read, but 41 of the 48 show pages have no picture of the show, and all end with the same large footer.

It also misses its best piece of news: Picketwire has said when the 2027 season will be announced.

## High

### D1. The site says "still to be announced" but not when, and gives the wrong start for the meeting

- **Where:** `/`, `/shows/`, `/visit/`, `/get-involved/`, `/awards/`, every size.
- **What's wrong:** Picketwire's December 11 post says the 59th season "will be announced follow the Mickie Awards presentation! Make sure you are in attendance to be the first to know!" It gives the evening as Social Hour at 6:00 PM, Annual Meeting at 7:00 PM, and the awards right after. The site never makes that link. The home page doesn't mention January 30 at all, and `/awards/` says "6:00 PM, with the annual meeting".
- **Why it matters:** someone looking for a show reaches a dead end, when the real answer is a date a month away.
- **Fix:**
  - `season.json`, `quiet`: "Nothing is on sale right now. The 2027 season will be announced on January 30, after the Mickie Awards." Take it down after that date.
  - Home, See a show: make "About the Mickie Awards" the text link, in place of "Look through past shows".
  - `/awards/`: "**Next: January 30, 2027.** Social hour at 6:00 PM, annual meeting at 7:00 PM, and the awards right after. The 2027 season will be announced that night."
  - `/shows/`: use the same times in "Next on the calendar".
  - `/visit/` and `/get-involved/`: "Dates for 2027 will follow the season announcement on January 30."

### D2. The footer trio is the roughest cut-out, and it's on every page

- **Where:** `.bow`, every page and size. Clearest at 1440x900.
- **What's wrong:** the middle man's white sleeves are torn into shreds, and his left trouser leg ends in a square block. A straight-edged strip of someone else hangs off the woman on the right. Two blue-lit heads seem to grow from the shoulders of the woman on the left. The band is 518 px tall at 1440, and with the footer it reaches 1,107 px, more than all the content on `/costume-shop/` (821 px) or `/shows/the-crucible/` (1,066 px).
- **Why it matters:** it's the last thing seen on every page, and it reads as a careless automatic cut-out.
- **Fix:** replace it with the cast line already cut in `docs/cutouts/stage-ensemble-aprons-line-all.webp`. Tried on the live page, it's much cleaner and looks more like a company taking a bow. Use `.bow{padding-top:var(--s5)}` and `.bow img{width:min(720px,88vw);height:auto}`. Trim the dark fringe on the man at the right first. On short pages (`/costume-shop/`, `/gift-certificates/`, the 404, and shows without photos), leave the bow out.

### D3. The first people on the home page have the tops of their heads cut off

- **Where:** Footloose group on `/` at every size, and larger on `/shows/footloose/`.
- **What's wrong:** all three heads end in the same flat line. The source photo is cropped there, so a better mask can't fix it. In a photo that's a normal crop. Against flat color it looks like a mistake.
- **Why it matters:** it's the first group in reading order under "New faces are always welcome".
- **Fix:** take Footloose out of the line and run five groups, starting with Lost in the Bermuda Triangle, which is newer, smiling, and cleanly cut. Raise `--h` from 19.2vw to about 21vw to use the room. On `/shows/footloose/`, put the uncut photo in the header with `border-radius:10px`, and remove the repeat below. Bring the group back if Picketwire has an uncropped original.

### D4. The job you just picked shows no tick

- **Where:** jobs list on `/` and `/get-involved/`. On phones it lasts until you tap elsewhere. On desktop it lasts until the pointer moves away.
- **What's wrong:** `.pick label:hover input` outranks `.pick input:checked`, so the last box turns plain yellow with no tick. Measured after a tap: `background-image: none`.
- **Why it matters:** the control looks broken at the moment someone volunteers, and people may tap again and undo it.
- **Fix:** `@media (hover:hover){.pick label:hover input:not(:checked){background:var(--yellow)}}`, replacing the current hover rule.

### D5. "Next: The Best Christmas Pageant Ever" reads as what's on next

- **Where:** the main button on all 48 show pages.
- **What's wrong:** on a theatre site, "Next:" means the next production. Here it opens another past show, sometimes from 12 years ago. It's also the one solid button in the header, though no visitor came to do it.
- **Why it matters:** it sends ticket buyers to a show that closed, on a site that already has to explain nothing is on sale.
- **Fix:** remove it from the header and keep "All past shows" as a text link. At the bottom, before the bow, add a pager in the style of the news posts: "Another past show: The Wisdom of Eve (2025)".

## Medium

### D6. The hammers cover the words on the sign

- **Where:** jobs sign on `/` and `/get-involved/`. At 820x1180 it happens before you touch anything: the hammers hit the "P" and the period in "Put me to work." At 1440x900 it happens with two picks ("backstage technicians.") and with six or more. At 390x844 the hands and tools overlap the Email button.
- **Why it matters:** this is the site's best idea, and it looks like a layout bug.
- **Fix:** `.sign{padding-inline:64px}` above 760 px. Keep the large size for "Put me to work." only, and use the existing `.many` style from the first pick, so change `picks.length > 3` to `picks.length > 0`. With 56 px of padding and body-size text, two picks cleared the hammers at 1440 and 820. On phones, stop the hands at the sign's edge by reducing the two images from 135% to 110%, and check it by eye.

### D7. On a phone, picking a job seems to do nothing

- **Where:** `/` and `/get-involved/`, 390x844.
- **What's wrong:** the sign starts 571 px below the second row of boxes, under all 21 jobs. The words change and the men hammer where nobody can see.
- **Why it matters:** the payoff is lost for phone visitors, and so is the next step.
- **Fix:** once a job is picked, show the email button as a full-width bar just above the bottom menu: "Email Picketwire about 2 jobs" (`position:fixed; inset:auto 0 calc(68px + env(safe-area-inset-bottom))`). Hide it when the sign is on screen.

### D8. The patron stairs are taller than the screen, and their result is out of view

- **Where:** `/` and `/patron/`. The home section is 932 px tall at 1440x900, where 812 px is visible under the menu.
- **What's wrong:** there's a 152 px empty gap between the button and the performer's feather. When all the steps are in view, the button and the sentence that changes are not. On a phone, her arm is cut off at the screen edge on Bronze and Platinum.
- **Why it matters:** you choose Gold and nothing useful seems to happen.
- **Fix:** `.give{padding-top:96px}`, `.stairs{--gown:clamp(200px,17vw,240px);margin-top:-40px}`, and on phones `--gown:150px` with `.climber{translate:calc((2 - var(--n))*7px)}`. Tried live, the section drops to 744 px and everything fits together. On `/patron/`, which has a longer introduction, check the fit again. Once someone picks a level, let the button say "Give $100 to $249 online". The form can't take the level, so don't imply that it will.

### D9. The Mickie Awards page seems to show Mickie

- **Where:** `/awards/`, every size.
- **What's wrong:** one woman stands beside the title "Mickie Awards" and a button reading "Meet Mickie Miller-Knight". She's a performer from Les Misérables. The same figure is also in the home line, on the stairs, on `/patron/`, on `/costume-shop/`, and on the Les Misérables page.
- **Why it matters:** visitors will reasonably take her for the founder, and she's becoming a mascot nobody chose.
- **Fix:** use a group on `/awards/`, such as `trio.webp`, or no figure. Keep her in the home line, on the stairs, and on her own show's page.

### D10. The inner pages settle into one template, and the newcomer page has no people on its first screen

- **Where:** `/get-involved/`, `/history/`, `/committees/`, `/education/`, and 41 of 48 show pages.
- **What's wrong:** title on yellow, then heading left and paragraph right, then the bow. That suits policies and contact details. It's flat for the pages meant to persuade. `/get-involved/` opens with words only, though the site has the right picture. Three show pages hold only a title, a date, and a line or two: Valentine Variety Show, The Great Gatsby, and Make Me an Instrument.
- **Why it matters:** this is the "stripped to a template" risk, and thin pages feel like dead ends.
- **Fix:**
  - `/get-involved/`: stand the four people from `docs/cutouts/rehearsal-facing-red-seats-all.webp` in the header. Move Auditions above the portraits.
  - `/history/`: move the auditorium photo up beside 1975, and add `building-front.jpg` if a second picture is needed.
  - `/education/`: move the young cast photo above Past classes.
  - Fold the three thin shows into the list on `/shows/`, unlinked, and send their old addresses to `/shows/#past`.
  - Leave Visit, Box office policies, and Committees plain. They work.

### D11. Nothing says the people in the line can be pressed

- **Where:** `/`, every size, and worst on touch screens.
- **What's wrong:** labels underline only on hover. "You / Get involved" looks like a caption, though it's the only first-screen way in apart from the menu.
- **Why it matters:** the main idea of the page goes unnoticed.
- **Fix:** always underline `.label b` (2 px, `.2em` offset), as on other links. For the blank figure, make "Get involved" the bold, underlined line, with "You" above it. At 1280 px, "The Wisdom of Eve" breaks onto two lines; add `white-space:nowrap` to that label above 1100 px.

### D12. The "You" figure looks like a bad cut-out, not an open place

- **Where:** `/`, every size.
- **What's wrong:** it's traced from the man in the rough footer cut-out, so it has mitten hands and the same square block on one leg.
- **Why it matters:** this is the invitation, and it's the least inviting shape in the row.
- **Fix:** trace the standing figure with a script, second from the right or far left, in the rehearsal cut-out. Simplify it to smooth curves. If it still looks blank, use the concept's dashed outline (`stroke:var(--ink);stroke-width:8;stroke-dasharray:22 16;fill:none`), which read clearly as "your spot".

### D13. Old posts tell people to press things that aren't there

- **Where:** at least 15 of the 150 posts. Examples: `/final-chance-to-see-footloose/` ends with a huge "Watch the video to see a preview!" and no video. `/gift-certificates-now-available/` has "Click this button" and a plain word, "Purchase". `/join-colorados-biggest-day-of-giving/`, from this month, has "Donate Online" as plain text.
- **Why it matters:** the page looks broken, and one of these is a lost gift.
- **Fix:** link "Donate Online" to the approved giving page and "Purchase" to the gift certificate page. For the rest, add one line under the date on posts older than 90 days: "This is an older post. Its dates have passed, and some forms and videos are gone." Drop instructions whose only content is a missing link, and list each one in `docs/suggested-edits.md`.
- **Related:** `/committees/` links to "What the board does, and who can run". That call closed on December 11. Add: "Nominations for 2027 to 2029 closed on December 11, 2026."

### D14. The Saddlesore City cut-out has a stray leg

- **Where:** `/shows/the-sneaky-citizens-of-saddlesore-city/`, clearest at 1440x900.
- **What's wrong:** one leg of a person behind the sign hangs below it, and the sign's frame is ragged.
- **Why it matters:** it's odd enough to be all you notice. The full photo below explains the scene perfectly.
- **Fix:** put the full photo in the header with `border-radius:10px`, and drop the repeat below.

## Low

### D15. Leftover headings in posts are far too large

- **Where:** news posts. On `/mamma-mia-set-for-second-week-of-shows/`, the byline is set at heading size, up to 56 px and as large as the title.
- **Why it matters:** it breaks the calm hierarchy everywhere else.
- **Fix:** in posts only, `.prose h2{font-size:var(--body);line-height:1.5;letter-spacing:0;font-stretch:100%}`.

### D16. Show pages repeat a picture and put photos last

- **Where:** Footloose, Lost in the Bermuda Triangle, The Wisdom of Eve, Saddlesore City, and Les Misérables.
- **What's wrong:** the same people appear cut out at the top and uncut below. The ten Les Misérables photos, the best on the site, sit under a list of 2014 news.
- **Why it matters:** past shows are for looking at.
- **Fix:** put Photos right after The story, then News. D3 and D14 remove two of the repeats. The other repeats are fine once the photo is higher.

### D17. A few trimmed quotes no longer make sense

- **Where:** `/committees/`, `/education/`.
- **What's wrong:** "Committees meet six times a year. So, choose an area..." lost the clause that "So" answered. "No classes are open right now. Our goal of this program is..." jumps from our words to theirs, with no program introduced.
- **Why it matters:** these read as slips by Picketwire, and they aren't.
- **Fix:** restore "each with specific objectives and focus" after "six times a year". On Classes, put "No classes are open right now." in its own paragraph, then start the next one: "Picketwire's classes are for \"anyone looking to get involved in the performing arts, whether it is the first time they have been in the building or a veteran of the stage.\""

## AI-slop check

No banned pattern defines a page. There are no gradients, glass, icon cards, eyebrow labels, numbered circles, invented quotes, or stock marketing lines. The home page has about 214 words in its main content. Swap test: the cast line, the jobs sign, and the stairs couldn't move to another nonprofit. The plain inner-page layout could, which is D10. The brand rationale and the science-led table that `BUILD_STANDARD.md` asks for still need to be added by the build thread.

## What works, and shouldn't be touched

- **The type.** One heavy, friendly face with a tight set of sizes. It has character without a second font.
- **The spacing.** Section gaps are generous and regular. Don't tighten anything except the patron section and the footer band.
- **The first screen's plan:** a warm headline, one plain sentence, and a row of real people on the stage edge.
- **Color:** yellow for welcome, red kept for giving, and a color of its own for each show in the line.
- **The menu,** including the phone version that stays under the thumb.
- **The jobs sign and patron stairs as ideas.** Fix how they behave, and keep them.
- **The innkeepers, the pirates, the hammering men, and the woman with the book.** These cut-outs hold up at 2x.
- **Plain, honest words** about tickets, access, and price. Apart from D1, no invented fact turned up in the pages compared.
- **Past shows by year,** which is quick to scan.
- **Keyboard and reduced motion where tested.** Focus is easy to see, arrow keys climb the stairs, and the stairs stop animating with reduced motion.

---

*Everything below was added by the build thread.*

## What was done

Every finding was worked on, on December 28, 2026. The same reviewer hasn't looked again.

| Finding | Outcome |
| --- | --- |
| D1 | Fixed. The home page, See a show, Visit, Get involved, and Mickie Awards all say the season will be announced on January 30, with the right times |
| D2 | Fixed. The footer is a whole company in a row. Short pages have none |
| D3 | Fixed. Footloose is out of the line, which now has five groups, and its page opens with the uncut photo |
| D4 | Fixed, and tested |
| D5 | Fixed. A small "Another past show" link at the bottom replaces the button |
| D6 | Fixed. The words clear the hammers at every size tested |
| D7 | Fixed. A bar with the email button appears above the phone menu |
| D8 | Fixed. The stairs, the button, and the sentence fit together, and the button names the amount |
| D9 | Fixed. A trio stands on the Mickie Awards page |
| D10 | Fixed. Get involved, History, and Classes changed as suggested, and the three thin show pages are now lines in the list. That leaves 45 show pages, most without a photo, because Picketwire published none we could use |
| D11 | Fixed. Names in the line are always underlined |
| D12 | Fixed. "You" is now traced from someone reading a script |
| D13 | Fixed. Dead instructions are removed, live ones are linked, and posts older than 90 days say so |
| D14 | Fixed. The whole photo is in the header |
| D15 | Fixed |
| D16 | Fixed. Photos come right after the story |
| D17 | Fixed |

## Brand rationale

- **The one idea.** A curtain call: the cast lines up at the front of the stage, and there's a place in the row for you. Picketwire's own words are "New faces are always welcome," and it runs on volunteers.
- **Type.** Anek Latin, one variable face, wide and heavy for headings and lighter for reading. It has the warmth of a hand-painted sign and stays clear at small sizes. Four sizes for the whole site, and the browser check fails on a fifth.
- **Color.** Stage-light yellow, paper, ink, and a curtain red for the header and for giving. Each show in the line has one color of its own.
- **Layout.** People stand on the stage edge, and the words stay out of their way. One spacing scale, with large gaps between sections.
- **The header.** The top of every page is the edge of a stage curtain: red swags with a gold hem, which pull up a little as you scroll. A follow spot marks the page you're on, and moves to the link you point at. On the home page the curtain opens once when you arrive, the company steps up, and everyone bows. It takes about three seconds, never blocks a click, doesn't replay when you come back from another page, and doesn't run with reduced motion. Point at anyone in the lineup and a spotlight comes up behind them as they step forward. *(Added December 28, 2026, after the review. The reviewer hasn't seen it.)*
- **Motion elsewhere.** People step up onto the edge of each section, and the lights come up on the production photos as you reach them.
- **Interaction.** People in the line open their shows. Picking a job changes the sign two men are hammering up. Picking a patron level walks a performer up the stairs.
- **Photos.** Only Picketwire's own productions and building. Nobody pictured is named.
- **Swap test.** The type and yellow could move to another theatre. The cast, the sign, the stairs, and the past shows couldn't.

## Science-led check

Numbers follow `docs/science-led-design.md`.

| Practice | Result |
| --- | --- |
| 1. Real people and genuine smiles | Yes, on the first screen |
| 2. What one gift does | Not met. Picketwire publishes no figure, so none was invented |
| 3. "Gift," not "Donate" | Partly. Picketwire's own "Donate" and "Become a Patron" stay |
| 4. Share support publicly | Not included |
| 5. Precise numbers | Yes: exact prices, dates, and years |
| 6. Specific proof | Partly: the list of past shows. No reviews were invented |
| 7. Names, once | Board members only. No one in a photo is named |
| 8. Three related claims | Not a pattern here. The first screen makes one |
| 9. Rounded buttons and frames | Yes |
| 10. Handwritten thanks | Not included. Picketwire would have to write one |
| 11. "I," not "we" | Only in the project note in the footer |
| 12. Thanks after friction | Not used. The missing-page message is plain |
| 13. Statement headlines | Yes |
| 14. Recommend a middle gift | Check with Picketwire before suggesting a level |
| 15. Who it's for | Yes: Get involved says what newcomers can do |
| 16. Honest about cost and renewal | Yes, where Picketwire states it |
| 17. Words and picture agree | Yes, after D9 |
| 18. Name the gap | Partly: the site says plainly that nothing is on sale, and when that changes |
