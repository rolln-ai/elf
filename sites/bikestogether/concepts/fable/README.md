# A Space to Ask Questions

Day 22 concept `fable` (Claude Fable 5.2) for Bikes Together, Denver's nonprofit community bike shop.

## The idea

Bikes Together's mission says "We are a space to ask questions," its lead photo catches a class member mid-question with an open hand, and its own site keeps asking its visitors questions and answering them with an exclamation point ("Need a bike at no or low cost? Make a Learn + Repair appointment!"). So the page is built from the shop's own questions at poster scale, one per solid color field, each with a giant question mark that straightens into an exclamation mark as the answer scrolls into reach.

It is one device, used the same way all the way down: a mark two columns wide, a question in the shop's words, the answer in the shop's words, one button, and one photo. The promise (the assigned headline) comes first and is not a question. The two asks at the end (the New Hub campaign and "We can't (and don't want to) do it without you!") carry a plain exclamation mark. The footer is the shop's last question, "Have more questions?"

Why it is not one of the obvious moves: there are no wheels, gears, routes, maps, moving trucks, garage doors, price tags, tool walls, squiggles, confetti, stat strips, numbered steps, or "Build. Learn. Ride." columns. I used none of the brand's Memphis graphics. The logo appears twice, still.

## Type

- **Display: Sofia Sans Extra Condensed, Black Italic 900** (assigned), in caps at 0.9 line height, as the stand-in for the brand's Gotham XNarrow Black Italic. It has the same heavy, narrow, forward-leaning voice, and it stays readable in a 30-word headline because its counters are open. The giant marks are drawn to match it: a 100-unit stroke on a 296 by 700 box, slanted 9 degrees.
- **Text: Sofia Sans** (variable, 400 to 800), the regular-width sibling. The brand sets display and text in one family (Gotham XNarrow Black Italic over Gotham XNarrow Medium and Book), so I kept that: one family, two widths. Sofia Sans has plain, open letterforms and clear numerals, which matters on a page where the most important text is a phone number, "$0," and a date. Running text is always sentence case, because long paragraphs in condensed caps are part of what is hard to read on the current site.
- Sizes: body 18 px on phones, 19 px from 768, and 20 to 22 px on desktop, at 1.55 line height. Display runs from 44 px on phones to 90 px (headline) and 104 px (questions) at 1440. Both fonts are self-hosted in `fonts/` (SIL Open Font License, from Google Fonts).

## Palette

Only the brand's colors: sun yellow `#FFF05C`, hot pink `#FF2B93`, sky blue `#00B2E4`, black, white, and the booklet's paper `#FAFAF8`. The first screen is a solid field of sun yellow (assigned).

Role tokens (set per field in `styles.css`, so one color has one job in each field):

| Token | Job |
| --- | --- |
| `--ground` | the section's solid field |
| `--type` | all text, links, outline buttons, and focus rings |
| `--mark` | the giant ? or ! (decoration, hidden from screen readers) |
| `--btn` and `--btn-type` | the one solid button and its label |

Text and UI pairs used, with WCAG contrast:

| Pair | Where | Ratio |
| --- | --- | --- |
| Black on sun yellow | header, first screen, New Hub | 17.9:1 |
| Black on hot pink | Learn + Repair, Donate Bikes, Volunteer | 6.0:1 |
| Black on sky blue | Get a bike | 8.5:1 |
| Black on paper | Mechanics Classes | 20.1:1 |
| White on black | GEM, footer | 21:1 |
| Sun yellow on black | every solid button's label on light fields | 17.9:1 |
| Black on sun yellow | the solid button on black fields | 17.9:1 |
| Black outline on sun yellow | outline buttons and focus rings (UI) | 17.9:1 |

The marks are graphics, not text: sun on pink 3.0:1, pink on sun 3.0:1, pink on paper 3.4:1, black on sky 8.5:1, and sun on black 17.9:1. Yellow on pink is the brand's signature pair, and here it carries only the mark, never words or a button. No meaning depends on color alone: every question ends in its own typed question mark.

## Layout and grid

One container (1296 px at most, with a side margin of 16 to 72 px) and one column grid for every section: 4 columns on phones and 12 from 768 px, with a 16 to 24 px gutter.

- **Header** (sticky at every width): logo, five text links, the phone number, and Donate. Below 1100 px the text links give way to an outline "Get or fix a bike" control beside Donate, and on phones the header is the logo and those two controls (the phone number is one tap down, under the headline).
- **First screen** (1200 px and up): the headline takes columns 1 to 7, and the photo takes columns 8 to 12 and runs off the right edge of the screen, uncropped at 3:2 so the whole circle of people stays in. The mission sentence and the get-or-fix links sit under the photo on the same column line. Below 1200 px the photo comes first, edge to edge, and the headline and copy follow on solid yellow, so no text ever sits on the photo.
- **Each question**: the mark in columns 1 and 2, the question in columns 3 to 12, the answer in columns 3 to 7 (about 60 characters), and the photo in columns 8 to 12, running off the right edge. Below 1100 px the photo and answer stack in columns 3 to 12. On phones the mark takes column 1, the question columns 2 to 4, and the photo runs edge to edge.
- **Donate Bikes + Bike Items and Volunteer**: two blocks of six columns each, the only place two things sit side by side.
- **Sizing**: every field is sized by its content, with 72 to 144 px above and below. I checked edges and overflow at 1440, 1280, 1024, 768, and 390 (`document.documentElement.scrollWidth <= innerWidth` at each).

**The one solid button** in the header is Donate (black with sun yellow type), because December giving and the New Hub campaign are the page's one money ask. It links to the Colorado Gives page. Every block below has one solid button of its own and one or two text links. Getting or fixing a bike is an outline control and text links (Learn + Repair to /services, Get a bike to /shop, and the phone as a `tel:` link). Volunteer and Donate a bike are text links.

## Motion

One motion, CSS only: **a question gets its answer.** Each question's mark is an SVG path. While the question travels from the upper third of the screen to its top edge, the hook of the ? unbends into the bar of an ! (the CSS `d` property on a named view timeline). By then the reader is in the answer, which in the shop's own copy ends in an exclamation point. It is the shop's "Question? Answer!" habit, drawn once and repeated.

- It moves only the mark. No text, photo, or button moves.
- It is gated behind `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. The timeline is set in its own, more specific rule after the `animation` shorthand, and sections use `overflow-x: clip`, not `hidden`.
- With reduced motion, or in a browser without scroll timelines, every question keeps a plain ? and the two asks keep their !. The page is complete without it. The footer's mark is always still, because a page's last section cannot scroll far enough to finish a motion.

There is no JavaScript.

## Inner pages

The same grid, fields, and marks, with each page opening on its own question or heading from the shop's site:

- **Learn + Repair and service** (pink): "Need a bike at no or low cost?", then how appointments work as plain rows (when sign-up opens, the phone number, and appointment length, once the new shop's times are posted). "Not sure what service you need?" opens Professional Bike Mechanic Service, with the tune-up packages as a real table and "we aren't here to upsell or maximize profit" as its lead.
- **Get a bike** (sky): "Want to see what we have in stock and find a bike for you?" over the refurbished bikes in a photo grid from the shop's own inventory feed, then 'As-Is' bikes with the sidewalk photo.
- **Bike parts** (paper): the bins "organized by bike anatomy," with the shop interior photo.
- **Donate a bike** (pink): what they accept, the e-bike rule with its recycling links, and where to drop off.
- **Mechanics Classes** (paper): "What will I learn?", the four classes as a plain list, scholarships, and "Interested in a Group Booking or Custom Class for a team, club, or other community group?" Emily's quote can lead here (another concept has it on the home page tonight).
- **GEM** (black): "But wait, what does that mean?", GEM Night, and the 2027 dates when they are posted.
- **Bike Repair Clinics** (sky): "Want to schedule a bike repair clinic at a community event?" with Molly's email as the button.
- **Volunteer** (pink): "Learn what you can, share what you know!" with a still !, what volunteers do, and the closed-until-2027 notice at the top until the form reopens.
- **Donate and the New Hub campaign** (sun): the campaign's case from the booklet as text, the $2 match, other ways to give, and the booklet link. "We can't (and don't want to) do it without you!" keeps its !.
- **Our Story and staff** (paper and black): the history as short dated paragraphs with the scrapbook photos, the 2025 Program Impacts numbers each in a sentence, and staff portraits with names, roles, and pronouns as the staff page gives them.
- **Work with us** (sky): "We're Hiring!" and the job description link.
- **Contact and the new shop** (black): "Have more questions?", the new address, a link to a map, hours once posted, and the reopening date in one place.

## Photos used

All from `sites/bikestogether/docs/photos/`, resized and saved as WebP in `assets/`.

| File | Where | Source photo |
| --- | --- | --- |
| `class-circle-in-shop.webp` (1600 px, and an 800 px copy) | first screen (assigned lead) | `class-circle-in-shop.jpg` |
| `mechanic-through-spokes.webp` | Learn + Repair | `mechanic-through-spokes.jpg` (on /services) |
| `refurbished-bike-turquoise.webp` | Get a bike | `refurb-bikes/15-turquoise-electra-loft.jpg` (no model name or price shown) |
| `class-student-at-stand.webp` | Mechanics Classes | `class-student-at-stand.jpg` (on /mechanics-classes) |
| `gem-red-beanie-wheel.webp` | GEM | `gem-red-beanie-wheel.jpg` (on the GEM page) |
| `two-women-thumbs-up.webp` | Donate Bikes + Bike Items | `two-women-thumbs-up.jpg` (on /donate-a-bike) |
| `volunteer-with-wheel.webp` | Volunteer | `volunteer-with-wheel.jpg` (on /join-us) |
| `sun-valley-shop.webp` | New Hub | `sun-valley-shop.jpg`, at or under its own 952 px |
| `logo-badge-black.png`, `logo-badge-white.png` | header, footer | `brand/` (360 px wide) |

No other key's lead photo is used anywhere. No photo has text on it, nobody is named, and no caption labels anyone. The photo beside "Need a bike at no or low cost?" is a mechanic at work, on purpose, so the question never reads as a label on a customer. The GEM photo is the one the site itself uses on its GEM page, and its alt text gives no gender.

## Words

About 450 words of visible text at 1440 (449 by my count, without the footer's contact block). Every heading is the shop's own: its headline, its questions (/shop, /mechanics-classes, /community-events), "Donate Bikes + Bike Items" (/donate-a-bike), "Learn what you can, share what you know!" (/engage-with-us), "Help us build a community bike hub in Sun Valley" (/move), and "Location, contact, and hours." No quote is used (assigned).

Numbers shown, each in a sentence: "down to $0" (/services), "(4x bigger)" (/about), and "we match it with $2 of internally-generated revenue" (/donate). The only date is the January 20, 2027 reopening.

## Judgment calls

- **The assigned lead photo carries the idea,** so no substitute was needed: the person with the open hand is asking a question.
- **Headline in caps, with natural line breaks.** I did not size or color any word differently from the rest, so nothing in their sentence is emphasized that they did not emphasize.
- **"Gender Equity Mechanics. But wait, what does that mean?"** joins their page heading and their own next question into one heading, in their order. "By and for folks marginalized by bike culture due to their gender" follows as the first line of the answer, as on their page.
- **The move line** is cut from the pop-up: "BT IS CLOSED FOR MOVING" became "Closed for moving." and the next sentence is theirs, ending at "2617 W Holden Pl." Its link uses their heading "We are moving!"
- **Answers are arranged, not rewritten.** In Mechanics Classes I put "All skill levels are welcome - no prior mechanical experience necessary!" ahead of the sentence it follows on their page. "Applications are currently closed." is their all-caps line in sentence case.
- **"Come visit us" while the shop is closed.** Two answers use their sentences that invite a visit ("or come visit us for the most up-to-date selection" and "Come visit us in the shop or email"). The reopening line is at the top of every screen and again in the footer, but the shop may want different wording until January 20.
- **No appointment times.** The site's Learn + Repair times are the old shop's, so the page gives the phone number and links /services.
- **Classes and volunteering say they are closed,** in the shop's words, and link the pages that say so. The closed Google Form is not linked.
- **"Stay in the loop"** links to the shop's home page, where the newsletter form is. No form is embedded.
- **Labels I wrote** (plain words only): the nav items, "Get or fix a bike," "Call," "GEM Night," "Contact us," "Get involved," and "Skip to the main content."
- **The mid-way shape of the mark** (between ? and !) is a hook that is still unbending. It shows only while scrolling.

## Suggested edits to the shop's copy (shown as written, not fixed)

- Headline: "who needs or wants a bike, gets a reliable one" has a comma between the subject and its verb. /about's version of the goal also says "a safe, reliable one."
- Mission sentence: "a bike - no matter what your budget - and" uses spaced hyphens. The same in "All skill levels are welcome - no prior mechanical experience necessary!" (In Sofia Sans the hyphen is wide, so these read like dashes. They are the shop's own hyphens.)
- "re-open" on the pop-up and /contact, "reopen" on /move.
- Three reopening dates: January 20, 2027 (pop-up and /move), "Closed November 22, 2026 - January 20, 2027" (/contact), and "January or February 2027" (footer). This page uses January 20, 2027.
- "Stay tuned for GEM dates for 2027 at our New location at Sun Valley!": capital N in "New," and "at Sun Valley" may want "in."
- No serial comma in "Every bike, used part and used accessory" and "two spirit and gender-non-conforming folks."
- "We have wrapped up our classes for the year, please check back" is two sentences joined by a comma.
- "501(c)3" on /donate is usually written "501(c)(3)," as /about has it.
- Not shown here, but in the sentences I cut around: "'As-Is' bikes are need a little love" and "90-day warrantee" (/shop).

## Checks run

- No horizontal scroll at 1440, 1280, 1024, 768, and 390.
- One h1, then h2 for each question and ask, then h3 in the footer. Every image has alt text. `lang="en"`. Skip link, visible focus rings in the field's text color, and no control under 48 px tall.
- Motion sampled at 1440 and 390: the path is a ? until the question nears the upper third of the screen, and an ! after it.
- Screenshots: `screens/shoot.mjs`, run from the repo root with `timeout 180 node sites/bikestogether/concepts/fable/screens/shoot.mjs`.

## Not done

- No automated axe run or contrast script; the ratios above are from the brief's table and my own arithmetic.
- Not tested in Safari or Firefox. Both fall back to the still page if they lack scroll timelines or the CSS `d` property.
