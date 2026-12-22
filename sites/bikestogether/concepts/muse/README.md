# A Space to Ask Questions

Bikes Together says, "We are a space to ask questions," and the assigned lead photo shows exactly that, because one mechanic teaches one student face to face with a hand raised mid-explanation. This concept sets that moment at poster scale on a solid sky-blue field, and it lets each block below answer one plain need in the organization's own words.

## The idea, in detail

The page is a lesson in public, not a machine. It avoids wheels, gears, routes, moving boxes, price tags, and counters, because those are the obvious moves for a bike shop and because the organization's core act is a person asking and a person showing. The raised hand in the lead photo is the only motif, and it is a photograph, not a drawn symbol, so it never repeats as decoration. The brand's wavy lines, triangles, squiggles, and starbursts are deliberately left out, because the photo and the display type already carry the brand at real scale, and scattered Memphis shapes would compete with the hand. The only brand graphic is the organization's own chainring badge in the header.

## Type

- **Display:** Pathway Extreme at its narrowest booked width for this instance, wdth 75, Black Italic 900, self-hosted from Google Fonts as a single TrueType file under the SIL Open Font License. It stands in for Gotham XNarrow Black Italic, because it shares the same heavy weight, tight width, and forward slant, and because it keeps the poster voice of the campaign booklet. Headings are set in caps by CSS only, so the words themselves stay unchanged.
- **Text:** Atkinson Hyperlegible, regular, bold, and italic, self-hosted from Google Fonts under the SIL Open Font License. Its letterforms are drawn to stay distinct at small sizes and in poor light, which suits a shop that serves every budget, every reading level, and every phone. It is quiet where Pathway Extreme is loud, so running text reads as plain speech next to a shouted headline. It is not Inter, and it is not a system font.
- Body text is 20 px on desktop and 18 px on phones, with 1.55 line height and a measure near 38 rem. Running text is set in sentence case, because long condensed caps are part of what is broken on the current site.

## Palette

Role tokens live in `styles.css` under `:root`, so one color has one job.

| Token | Value | Job |
| --- | --- | --- |
| `--ground-first` | sky blue `#00B2E4` | first screen and sticky header |
| `--paper` | `#FAFAF8` | Learn + Repair and classes grounds |
| `--ground-sun` | sun yellow `#FFF05C` | Get a bike ground and the move line |
| `--ground-quote` | hot pink `#FF2B93` | quote ground only |
| `--ground-close` | black `#000000` | Sun Valley and footer ground |
| `--text-on-bright` | black | all text on sky, sun, pink, and paper |
| `--action-bg` and `--action-fg` | black and sun yellow | the one solid button style on light grounds |
| `--action-on-dark-bg` and `--action-on-dark-fg` | sun yellow and black | the one solid button style on black |
| `--link-on-paper` | deep magenta `#B00D5D` | text links on paper only |
| `--magenta` | `#B00D5D` | solid button hover ground, with white text |

Contrast pairs checked with the WCAG relative luminance formula, and matched against brief section 6:

| Pair | Ratio |
| --- | --- |
| black on sky blue | 8.5:1 |
| black on sun yellow | 17.9:1 |
| black on hot pink | 6.0:1 |
| black on warm paper | 20.1:1 |
| sun yellow on black | 17.9:1 |
| white on black | 21.0:1 |
| sky blue on black | 8.5:1 |
| deep magenta on warm paper | 6.6:1 |
| white on deep magenta | 6.9:1 |

No white text sits on sky, sun, or pink, and no yellow text sits on pink. Focus is a 3 px black outline with a sun yellow outer ring, so the ring stays visible on light grounds and on black.

## Top actions

**Donate is the one solid button in the header,** set in black with sun yellow text, because it is December, because the New Hub campaign is live, and because one solid shape at the top gives a donor a single clear target. **Get or fix a bike** is an outline control beside it, so the person who needs help finds an equal sized target without a second solid button competing on the same screen. On phones the header becomes a two row dock, with Donate beside the brand, and Get or fix a bike and a `tel:` link on the second row, so both paths work with no menu. Donate a bike and Volunteer are text links in the desktop header and in the body and footer. The move line sits in the page flow in a sun yellow box at the top of the hero, and it covers nothing.

## Layout and grid

Every section uses one wrapper, `width: min(77.5rem, calc(100% - 3rem))`, and one twelve column grid with a 1.5 rem gutter. The hero puts copy in columns 1 to 7 and the portrait photo in columns 8 to 12. Learn + Repair and Get a bike use 6 and 6. Mechanics Classes uses a 6 column text stack beside a 6 column photo stack, so the tall text and the tall photos balance. Sun Valley uses 7 and 5, with the volunteer block under the photo in the same 5 column stack, so no column ends half empty. Under 56 rem, the grid becomes one column inside the same wrapper, so every edge still lands on the same two lines. Section color is the full bleed ground of the section itself, never a floating patch, and each block holds one solid button plus one or two text links. The grid and the edges were checked at 1440, 1024, 768, and 390, with `document.documentElement.scrollWidth <= innerWidth` true at all four widths.

Visible text is 448 words when the footer's contact block is excluded, measured from rendered `innerText`. The quote stands alone on pink with no photo in its section, because no photo shows the person who said it.

## Motion

There is one motion, called `photo-open`. Each below fold photo starts with a CSS `clip-path` inset of 7% and 5%, and the inset eases to zero as the photo enters the viewport, so the frame opens to the full picture as the reader arrives, the way a learner leans in and then sees the whole bike. It is CSS only, it uses `animation-timeline: view()` with `animation-range: entry 0% entry 75%`, and `animation-timeline` is declared after the `animation` shorthand so the shorthand cannot reset it. It runs only inside `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`. With reduced motion, all animation is set to `none`, and the page is complete and still. The hero photo never moves, because a zooming hero belongs to Day 8, and no text ever moves. The only JavaScript adds a shadow under the sticky header after 8 px of scroll, and the page works in full without it.

## Photos used

All photos come from `sites/bikestogether/docs/photos/`, and the copies in `assets/` are resized WebP files. No other key's assigned lead photo appears anywhere on this page.

| File in `assets/` | Original | Placement and note |
| --- | --- | --- |
| `instructor-with-student.webp` | `instructor-with-student.jpg`, 1365 by 2048 | Lead photo. Portrait on desktop at 4:5, and a 3:2 crop on phones and tablets so the headline enters the first screen. Caption is the site's own alt text with "II" cut. Nobody is named. |
| `people-repairing-bike.webp` | `people-repairing-bike.jpg`, 1024 by 768 | Learn + Repair, because it shows two people working on one bike together. Shown near 608 px wide on desktop, under its natural width. |
| `two-women-thumbs-up.webp` | `two-women-thumbs-up.jpg`, 1024 by 768 | Get a bike, because it shows happy people with a bike in the shop. Caption is the site's alt text. |
| `class-student-at-stand.webp` | `class-student-at-stand.jpg`, 2048 by 1365 | Mechanics Classes. Caption is the site's alt text. |
| `gem-red-beanie-wheel.webp` | `gem-red-beanie-wheel.jpg`, 1024 by 768 | Beside Gender Equity Mechanics, because the site uses it on the GEM page. The alt text says "a person," because nobody's gender is labeled here. |
| `sun-valley-shop.webp` | `sun-valley-shop.jpg`, 952 by 390 | Next up: Sun Valley, shown at about 503 px wide, under its natural width. The building's painted rays appear only inside this factual photo, and the concept does not use them as a motif. |
| `logo-badge-black.png` | `brand/logo-badge-black.png` | Header badge at about 54 px wide, inside a sun yellow chip, because the badge's pill interior is transparent and needs a light ground to read. |
| `logo-wordmark-white.png` | `brand/logo-wordmark-white.png` | Footer wordmark on black at 176 px wide. |

No small photo is stretched across the desktop width, and no text sits over any face at any width. On phones, each photo comes before or after its copy on a solid ground, never under it.

## What this would do on inner pages

The same sky header, grid, type, and button system carries to every inner page, so a visitor keeps one set of column lines and one solid button style. Each inner page would open with the program name in Pathway Extreme on a solid brand ground, one real photo of that program, and the page's one action.

- **Learn + Repair and service:** sky opening with a 1:1 repair photo, the pay what you can line at headline size, the phone number as the solid action, and the appointment facts and professional service assessment in plain paragraphs on paper.
- **Get a bike:** sun yellow opening with people and a bike, the donated bicycle line first, then the refurbished and 'As-Is' explanations as paired text and photo rows on the shared grid, with a link to the live inventory and no prices shown.
- **Bike parts:** paper ground with the used parts bins photo at grid width, the self-serve explanation in short paragraphs, and a visit block with the new address and phone.
- **Donate a bike:** paper ground with the thumbs up photo moved here at full size, the accepted and not accepted lists in the organization's words, and a clear note that electric bicycles, batteries, and motors cannot be accepted.
- **Mechanics Classes:** sky opening with a class photo, class facts in short grouped paragraphs, the scholarship line kept visible, and the gift voucher as the solid action while new dates are pending.
- **Gender Equity Mechanics:** hot pink opening with black text, the red beanie photo at grid width, the "by and for" definition first, and the 2027 dates note until new nights are posted.
- **Bike Repair Clinics:** paper ground with a clinic photo at its own size, the free 10-minute tune-up line first, and the booking email as the action.
- **Volunteer:** paper ground, "Learn what you can, share what you know!" as the headline, the closed applications note stated plainly near the top, and a link back once applications reopen.
- **Donate and the New Hub campaign:** black opening with a sun yellow solid button to Colorado Gives, the matching revenue and $300,000 facts in sentences, the campaign booklet linked as a PDF, and staff contact for major gifts, with no thermometer and no tiers on the page.
- **Our Story and staff:** paper ground with the class circle photo at grid width, the history in chronological paragraphs, and named staff only where the staff page pairs a photo with a name and pronouns.
- **Work with us:** the same paper treatment as Volunteer, with the opening and its PDF linked, and no invented job copy.
- **Contact and the new shop:** sky opening, the Sun Valley photo at its own size, the address, phone, and email as large tap targets, the reopening line first, and hours added only when the organization posts them.

## Numbers, and where they come from

Numbers appear only inside sentences, and each one is the organization's own.

- "Pay what you can down to $0" comes from the services page, quoted in brief section 3.
- "free 10-minute bicycle tune-up" comes from the Bike Repair Clinics page, quoted in brief section 3.
- "raises an additional $300,000" comes from the New Hub Campaign Booklet, quoted in brief section 4.
- January 20, 2027 comes from the home page notice and the move page, as brief section 5 directs.

## Science led check

Lead with people is met on the first screen and in every program block. The headline is a statement, the words match the photo beside them, buttons and photo frames are rounded, and the no cost offer says "$0" in the organization's own words. The gift framing rule is deferred, because the task requires the label "Donate," because the button goes to Colorado Gives, and because relabeling the organization's own action would invent copy. No statistic, story, or quote was invented to satisfy a rule.

## Judgment calls

- Every sentence of body copy is the organization's own words, shortened only by cutting words, except short plain labels such as button text, "About the move," "Campaign booklet (PDF)," and the reopening line at the top, which states the brief's facts in plain words as the task requires.
- The support line under the headline ends at "community," because the rest of that sentence repeats the headline and would push the actions below the first screen.
- The Learn + Repair paragraph begins "Open to everyone," cut from "Learn + Repair is open to everyone," because the heading already names the program.
- The Get a bike paragraph cuts "fully," cuts "all," and cuts "need a little love, but," because the original reads "'As-Is' bikes are need a little love," and printing a broken sentence would help nobody. The original wording is listed below as a suggested edit, so the change is on the record rather than silent.
- The class paragraph ends at "early 2027," cut from "early 2027 for new class dates," and the clinic paragraph cuts "basic," both to keep the page near 450 words.
- The campaign sentence, "A once in a generation opportunity, possible when Bikes Together raises an additional $300,000," is cut and capitalized from the booklet line in brief section 4.
- The volunteer note is set in sentence case and ends at "early 2027," cut from the site's capped announcement, because running text in caps is part of what this concept fixes.
- No hours are shown, because the new shop's hours are not posted, and inventing them would break the house rules. The footer links to the contact page instead.
- The sticky header stays sky blue on every section, so Donate and Get or fix a bike remain available at every scroll position, and so the shop's color, not a new neutral bar, does the wayfinding.
- The footer carries "Our Story," "Donate," and "Work with us," plus Instagram and Facebook, because job seeking and press are footer level tasks, and the home page budget belongs to bikes, repairs, classes, and giving.

## Suggested edits for Bikes Together

These are the organization's own words as printed, listed so the organization can decide. The page keeps each one as written where it appears, except the 'As-Is' line noted above.

- The assigned headline reads "Affordable transportation, safe bikes and maintenance skills for all who need them." Suggested edit: add a serial comma, so it reads "safe bikes, and maintenance skills."
- The Learn + Repair sentence reads "regardless of mechanical knowledge, bike type or ability to pay." Suggested edit: add a serial comma before "or."
- The Shop Visitor quote reads "an inclusive, inexpensive and welcoming place." Suggested edit: add a serial comma before "and." The quote is printed verbatim on this page.
- The shop page reads "'As-Is' bikes are need a little love." Suggested edit: "need" may be a stray word, or the sentence may want "are in need of a little love."
- The GEM line reads "at our New location at Sun Valley." Suggested edit: lower case "new," unless New is part of a name.
- Three pages give three reopening accounts, because the home page notice and the move page say January 20, 2027, the contact page says closed through January 20, 2027, and the footer says "January or February 2027" with November hours at the old address. Suggested edit: keep one date everywhere, and retire the November hours block.

## Checks run

- Playwright at 1440, 1024, 768, and 390: no horizontal scroll, one `h1`, logical heading order, every image has alt text, and no console errors.
- Keyboard tab order starts with the skip link, the brand, the header links, Get or fix a bike, and Donate, and the focused element shows the 3 px outline with its outer ring.
- With `prefers-reduced-motion: reduce`, the computed animation name on photos is `none`, and the static page is complete. With motion allowed, the computed animation timeline is `view()`.
- The page was served from a sub-path, `/concepts/muse/`, and the page, stylesheet, lead photo, and display font all returned 200, because every URL in the page is relative.
- The concept folder holds no outside scripts, no analytics, no trackers, no embedded forms, no maps, and no videos. Fonts are self-hosted, and the page carries the `noindex, nofollow` robots meta tag.


