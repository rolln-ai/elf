# Design review: Posada (Day 26)

Reviewed on the live preview, https://posada.elf.rolln.ai/, in Chromium at 1440x900, 1280x720, 758x900, 390x844, and 320x640. Captures were taken from the deploy of `a204d29f`. The site was redeployed during the review, so every finding below was checked again on the live site on 2026-12-26. Evidence sits under `/tmp/posada-design-review/` on the build machine, not in the repo.

## Verdict

**Approved, with three fixes to make before the handoff email: F1, F2, and F3.** There are no high findings.

All three visitors can finish their task. Someone who needs housing sees "Need housing support? Call 719-545-8776" on the first screen of the home page, and a Call button on the first screen of Get Help, Programs, Services, and Contact at every width. A donor reaches Colorado Gives from "Give online" on the home page and from the first button on /donate/, and /donate/ answers the towel question with four item lists and a number to call. A volunteer's "Offer your time" opens the message form with Volunteering already chosen. Every inner page opens the same way (heading, one sentence, one solid button, and text links), so nobody has to learn a page twice.

It does not read as AI-made. It reads as Posada because the photos are theirs and the drawings come from their patio. Three places still read as unfinished: /events/ says two opposite things, the /services/ photo cuts a man's face in half, and /our-team/ at 758 px is a 6,400 px column with the right half empty.

## Brand rationale

- **Type.** DM Serif Display with Red Hat Text, roman for Posada and italic for the people it serves ("individuals and families"). Posada's own faces are Playfair Display and Lato, and they remain the fallbacks. The pair came with the approved concept. It is the least Posada-specific choice on the site, and the handoff should say it is a deliberate change from their faces.
- **Color.** Posada's green `#00563F` and rust `#8B3E26` on cream, taken from their logo and site. The terracotta of their wordmark fails contrast as text and is kept off type. Green carries headings, rust carries one band per page, and marigold appears only in the pen underline and the drawings, never as text. Lowest measured text contrast is 5.24:1.
- **Layout.** One head pattern on every inner page: the task first, then a photo that straddles cream and the next color band. Below it, ruled rows instead of cards. Housing and Contact use a drawing where there is no honest photo.
- **Motion.** One idea, a shared patio, drawn from Posada's photo `patio-garden-umbrella.jpg`: chairs pull up, a watering can tips, two mugs meet, a door opens. Each drawing is tied to the scroll and finishes while fully in view. Photo rows close ranks on tablet and desktop. The headline underline draws once on load. With reduced motion, everything is shown finished and still.
- **Swap test.** Put another nonprofit's name in the header and the layout, type, and palette would survive. The patio drawings, the "We walk alongside" line, and the photos would not. That is enough to pass, and it is honest to say the frame is portable while the content is not.
- No `style-board/` directory exists in this checkout, so no idea here is credited to one.

## Findings

Each row was verified on the live site. Widths are CSS pixels.

| # | Severity | Page and width | What's wrong | Fix |
|---|---|---|---|---|
| F1 | Medium | [/events/](https://posada.elf.rolln.ai/events/), all widths | The head says "No events at the moment." Directly under it the green band says "Join Us" and "Join us for these events in Pueblo," then lists five events with no dates in present-tense wording ("Free coats will be distributed", "this winter"). A visitor with a free Saturday can't tell whether anything is on. | Give the page one message. Keep "No events at the moment" and the Facebook button together in the head as the answer to "when." Retitle the band with a neutral label (for example "Posada's Community Events"), remove the sentence "Join us for these events in Pueblo," and keep "Ask about an event." Record the new label in `suggested-edits.md`, and add the Winter Coat line ("this winter", "while supplies last") to "Please confirm these first." |
| F2 | Medium | [/services/](https://posada.elf.rolln.ai/services/), all five widths | The lead photo (`fair-signup-table-shower-trailer`, focal point 50% 40%) cuts a man's face in half at the top-left edge. His hand is cut at the lower left. Nobody in the frame faces the camera. | Crop the source about 7 percent in from the left so the frame starts to the right of his face, then confirm the white-haired man beside him stays whole at all five widths. If one crop can't hold both, use another fair photo from `docs/photos/`. Add this photo's face boxes to the browser check. |
| F3 | Medium | [/our-team/](https://posada.elf.rolln.ai/our-team/), 758 (also 1440) | Seventeen people in single rows about 230 px tall with a 148 px portrait. The right half of each row is empty, and the page runs 6,428 px at 758, longer than on a phone (5,504 px at 390). | From 700 px up, set the list in two columns with portraits near 120 px and the bio opening under its own entry. Keep the phone layout as it is. |
| F4 | Low | [/contact/#message](https://posada.elf.rolln.ai/contact/#message), all widths | The form never says what happens after sending. The note under the button ends at the word "call." with no number: "To reach Posada now, call." | Add Posada's own line above the fields: "Fill out the form below and we'll respond promptly." End the note with the number as a phone link: "To reach Posada now, call 719-545-8776." |
| F5 | Low | [/programs/](https://posada.elf.rolln.ai/programs/) and [/services/](https://posada.elf.rolln.ai/services/), all widths | The Call button in the head has no office hours beside it. Get Help and Contact show "Monday to Friday, 9 a.m. to 1 p.m." under the same button. | Add the same hours line under the head's Call button on both pages. |
| F6 | Low | [Home](https://posada.elf.rolln.ai/), events list, all widths | The list calls the event "Take Care Fair and Picnic." Posada's name for it is "Petra McCulley Memorial Take Care Fair and Picnic." It is a memorial, and the short form drops the person it honors. | Use the full name in the list. |
| F7 | Low | [Home](https://posada.elf.rolln.ai/), [/housing/](https://posada.elf.rolln.ai/housing/), and [/donate/](https://posada.elf.rolln.ai/donate/) | Three lines are not Posada's and are not in `suggested-edits.md`: the count in "Posada owns and operates seven affordable housing communities" (Posada lists them but never gives a number), the sentence "Please don't send it through this website." after the Social Security number line, and the home list name in F6. | Record the first two in `suggested-edits.md`, with "seven" under "Please confirm these first." Also move the About "Currently" rewrite ("for 12 families, housing for 7 unhoused youth") to that same list, because it changes what Posada's sentence says. |
| F8 | Low | [/services/](https://posada.elf.rolln.ai/services/), 758 and 1440 | Below the green band the page is six heading-and-bullet sections with no image for about 3,000 px at 758. It reads as a document. | Place one of Posada's fair or office photos, or one patio drawing, about halfway down. |
| F9 | Low | [/get-help/](https://posada.elf.rolln.ai/get-help/), [/donate/](https://posada.elf.rolln.ai/donate/), and [/annual-reports/](https://posada.elf.rolln.ai/annual-reports/), all widths | Where a ruled list ends the page on cream, its closing heavy rule and the footer's opening heavy rule sit about 60 px apart and read as a doubled line. | Drop the list's closing rule when the list is the last thing before the footer. |
| F10 | Low | [/contact/](https://posada.elf.rolln.ai/contact/), 1440x900 | The coffee drawing is fully in view on load but only partly drawn (41 percent on the first deploy, 68 percent after the redeploy). It finishes after about 90 px of scroll. | When a drawing is fully in view at load, show it finished. |
| F11 | Low | Header, all pages and widths | The logo's tagline, "Empowering Lives, Strengthening Community.", is about 5 px tall at the 220 px header size and can't be read. | Use the mark and wordmark without the tagline in the header and keep the full logo in the footer, or record that the logo is shown as supplied. |
| F12 | Low | [/get-involved/](https://posada.elf.rolln.ai/get-involved/), all widths | The only words under a photo of two people's faces are "Petra McCulley Memorial Take Care Fair and Picnic." A reader could take one of them to be the person named. | Caption it "At the Petra McCulley Memorial Take Care Fair and Picnic" only if Posada confirms that is where it was taken, or leave it and add the question to `suggested-edits.md`. |
| F13 | Low | [/annual-reports/](https://posada.elf.rolln.ai/annual-reports/), all widths | The head button "Read the 2025 report (PDF)" and the first row of the list directly below it open the same file. | Keep the button and start the list at 2024, or keep both and accept the repeat. |

### Noted, no fix asked

- **Menu at 758, 390, and 320.** The open panel's links come before the header's Call, Donate, and Menu buttons in tab order, and the page behind is not inert. Enter, Escape, and focus return all work.
- **200 percent zoom of 1280x720 (640x360).** The sticky header takes 80 of 360 px, and the home page's first Call button lands just below the fold. At 720x450 it is in view.
- **/housing/.** Hudson Homes and Robert Myscofski have no photo, so their left column is empty. Already in `suggested-edits.md`.
- **Photo sharpness.** On the first deploy the Villa Andrea photo was stretched 1.63 times at 1440. After the redeploy no photo on /housing/, /programs/, /services/, or /get-help/ is shown larger than its file at 1440, 758, or 390. Fixed, not a finding.
- **Phone header.** Donate and Menu only, with the number inside the menu. This is the approved masthead.
- **After-hours help.** Posada's site says nothing about what to do when the office is closed, so neither does this one. A question for Posada, not a build defect.
- **Links to posadapueblo.org.** The six annual report PDFs and the director's video will break at cutover. `HANDOFF.md` covers it.
- **Privacy policy.** Posada's text says the site uses Google Analytics, and this preview does not. `HANDOFF.md` covers it.

## Copy against Posada's words

Checked every sentence of the live text, with the team bios opened, against `docs/crawl/`.

- No em dashes, no spaced en dashes, and no missing Oxford commas on the live site.
- Every fact traces to Posada's pages: the tax credit terms, the Bessemer registry, unit counts and dates, the history, the 2025 numbers, the event descriptions, and all 17 team names and titles.
- Changes of meaning or additions: F6 and F7 above, plus items already in `suggested-edits.md` ("an independent tomorrow", the tax credit's name, "Ask when and where to bring them", the "Currently" rewrite, new button and heading labels).
- The builder wrote the short ledes and row summaries (for example the events lede, "Haircuts, food, winter coats, school supplies, and neighborhood connection."). Each is assembled from Posada's nouns and claims nothing new.
- Nobody in a photo is named or given a role outside /our-team/. Alt text describes only what can be seen. The dove and memorial photos are not used. The fair's description is Posada's own wording, and nothing on the fair photos moves except the row closing ranks.
- All 17 portraits on /our-team/ match the names on Posada's own team page. Posada lists the board first, and the rebuild lists staff first.

## AI-slop audit

| Pattern | Found? |
|---|---|
| Gradients, glass, glow, or blurred blobs | No |
| Eyebrow labels, numbered circles, or emoji bullets | No |
| Card grids or three-up feature boxes | No, ruled rows throughout |
| Stat counters | No, numbers sit inside sentences |
| Marquee or carousel | No |
| Split hero | No |
| Decoration with no source in the organization | No, the drawings come from Posada's patio photo |
| Accent marks recoloring type | No, the underline is a separate stroke |
| More than one caption per photo | No |
| Dead gaps | Yes, /our-team/ at 758 (F3) |
| Cut faces | Yes, /services/ (F2) |
| Document feel | Yes, lower half of /services/ (F8) |

## Science-led check

Only what I measured.

| Check | Result |
|---|---|
| Text contrast, all pairs on 8 pages | Pass, 5.24:1 at the lowest (32 px pale type on rust), 6.14 to 10.32 elsewhere |
| axe-core, WCAG 2.0, 2.1, and 2.2 A and AA, 15 pages at 1440, 758, and 390 | Pass, 0 violations |
| Focus ring on cream, green, and rust | Pass, 3 px solid with 3 px offset, 6.77:1 or better |
| Reflow at 320 px and 200 percent zoom | Pass, no sideways scroll on any page |
| Reduced motion | Pass, 0 animations and 0 transitions, drawings shown finished |
| Body text size | 18 px |
| One primary action per first screen | Pass on every inner page |
| Rounded corners (rule 9) | Not applied. Square corners came with the approved concept. |

## What I checked

- **Status and meta.** 15 pages at 5 sizes. All return 200 except the 404 page (404, "Page Not Found") and /play-around (410, "This Page Is Gone"). Every page carries `noindex, nofollow`. No console errors beyond those two expected lines.
- **First screens.** All 15 pages at all 5 sizes.
- **Full pages.** 1440, 758, 390, and 320, scrolled first so lazy photos load.
- **Task click-through.** Housing, donor, and volunteer paths from the home page and from each inner page, including the phone, map, Colorado Gives, tax credit, and email links.
- **Motion.** 10 pages at 5 sizes. Every drawing reaches 100 percent while fully in view, 60 to 310 px of scroll after it is fully visible. Photo rows finish in view and rest inside the margins.
- **Keyboard.** Tab order on home, the skip link, the menu at 758, 390, and 320 (Enter, Escape, focus return), backward tabbing under the sticky header, and the team bios.
- **Form.** Topic presets from four buttons, empty submit, and a filled submit. Nothing is sent, and the status line says so.
- **Crops.** Lead photos on eight pages at all five widths.
- **Team portraits.** One visit to Posada's own team page, compared side by side.

## What I didn't check

- Safari, Firefox, and physical phones. Everything here is Chromium with viewport emulation.
- A screen reader pass.
- Full pages at 1280x720 (first screens and crops only).
- The annual report PDFs, the video, and other posadapueblo.org links, because of the two-visit limit. One visit was used.
- Where the Colorado Gives, Walmart registry, state tax credit, and Facebook links land. I read the addresses only.
- The production form backend. The preview sends nothing.
- The share image itself (alt text only).
- Source code beyond the docs. This review is of the rendered site.
- Line length, tap target size beyond axe's rule, and page weight.

## Evidence

On the build machine, under `/tmp/posada-design-review/`:

- F1: `shots/fs-758-events.jpg`, `sheets/tile-758-events-0.jpg`
- F2: `shots/recheck-758-services.jpg`, `sheets/crop-services.jpg`
- F3: `sheets/tile-758-our-team-0.jpg`, `sheets/tile-758-our-team-1.jpg`
- F4: `shots/form-758-arrive.jpg`, `shots/form-758-sent.jpg`
- F5: `shots/fs-758-programs.jpg`, `shots/fs-758-services.jpg`
- Menu, zoom, and focus: `sheets/menu.jpg`, `sheets/zoom.jpg`, `sheets/focus.jpg`
- Team match: `sheets/team-posada-sheet.jpg`
- Data: `report.json`, `motion.json`, `a11y.log`, `copy-notfound.txt`, `copy-style.txt`

## Fixes made after this review

Added December 26, 2026, by the build thread. Each was checked at 1440, 758, and 390 px.

| Finding | Status |
| --- | --- |
| F1 | Fixed. "No events at the moment" and the Facebook button are together in the head, the band is titled "About the Events," and the invitation is gone. The coat giveaway wording is on the confirm list. |
| F2 | Fixed with another photo. The two men's faces overlap at the edge, so no crop kept both whole. |
| F3 | Fixed. Two people to a row wherever the column has room, with 120 px portraits. The page is about 1,400 px shorter at 758. |
| F4 | Fixed. Posada's own line is above the fields, and the note ends with the phone number as a link. |
| F5 | Fixed on both pages. |
| F6 | Fixed. The home list uses the event's full name. |
| F7 | Fixed. All three are in `suggested-edits.md`. |
| F8 | Fixed. A photo of food being prepared at the fair sits beside "Access to Basic Needs." |
| F9 | Fixed. A list that ends a page leaves the closing rule to the footer. |
| F10 | Fixed. The Contact drawing plays once on load and finishes without a scroll. The browser check covers it. |
| F11 | Kept as Posada supplied it, and noted in `HANDOFF.md` with a request for a version without the tagline. |
| F12 | Captions now start with "At the," so no one in a photo reads as the person named. The question is on the confirm list. |
| F13 | Fixed. The button opens 2025, and the list starts at 2024. |
