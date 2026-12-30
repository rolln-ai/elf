# Servicios de La Raza: design review

- **What:** an independent design red team of https://servicios.elf.rolln.ai/, measured against the concept it grew from (https://elf-servicios-concepts.vercel.app/concepts/gpt/, "Comida es vida") and Haydn's note: "Build the gpt one".
- **When:** December 30, 2026, about 1:00 PM America/Denver.
- **Who:** Claude Fable 5.2 (`claude-fable-5-2`), in Claude Code. The reviewer didn't build the site.
- **Status:** open. The "What was done about it" table is for the builder to fill in.
- **What was reviewed:** the live deployment last modified at 12:55 PM MST (19:55:25 GMT). The domain answered this machine with a 200, no checkpoint. The builder was rebuilding `.vercel/output/static` during the review, so the screenshots come from a mirror of the live site taken at 12:58 PM (36 pages, the 404, and 153 assets, saved outside the repo). The live home page and Victim Support matched the local build byte for byte before that rebuild, and the live deployment had not changed when the review ended at 1:13 PM.
- **How:** Playwright screenshots, opened and looked at. They are in `.shots/review/` (ignored by Git).
  - **Pages (37):** all 36 pages and the 404.
  - **Sizes:** every page at 1440x900, 750x1000, and 390x844, first screen and full page, in Chromium. Home, Victim Support, and Our Team again in WebKit at 750. Home, Victim Support, and Food and clothing also at 750x700 and 750x800, because Haydn reviews at about 750 wide and his window may be short. Victim Support at 844x390 (a phone on its side).
  - **Measured on every page and size:** sideways overflow (none), words in `<main>`, text sizes, the height of the header, where the first action ends, the print band's height and line count, the longest stretch without a picture, the heading outline, and empty alt text.
  - **Used:** the menu at three sizes, keyboard only on Home and Victim Support (Tab order, focus ring, and skip link), Quick Exit, JavaScript off, reduced motion, and text at 150% and 200% (root font size, browser zoom left at 100%).
  - **Motion:** the print band frozen at five scroll positions at 750 and 1440, with reduced motion, and with JavaScript off.
  - **Facts:** spot checks against the crawl in `docs/crawl/` for Our Team, Board, and the directory. A full fact check wasn't part of this pass.
- **Not tested:** a physical phone, a screen reader, Firefox, Lighthouse, and print. Nothing on serviciosdelaraza.org was opened. Outside forms and Colorado Gives were checked by address only.
- **Not reviewed:** uncommitted work in the builder's checkout. For a few minutes it held an "Impact" strip of large counts (`src/components/Impact.astro`), later removed. If it comes back, note that the brief allows one count in a sentence and says "No stat strips."

## Verdict

**Yes, with fixes. It is the concept Haydn picked, built out faithfully, and nobody could mistake it for another day.** A gold street poster, heavy Dela Gothic One lines in teal and maroon, the truck's stepped Aztec border around every photo, and one band where maroon ink pulls across teal as you scroll. The home page tells a stranger what Servicios is, puts the phone number on the first screen at every size, and lists ten services as open rows with hours and a number, which is exactly what the old site hid in an accordion. The builder's automated checks are thorough, and it shows: no sideways scroll at any size, clean focus rings, one `h1` per page, and a menu that works by keyboard and without scripts.

**It isn't finished, for four reasons:**

1. **Victim Support buries its crisis line.** The 24/7 number is the smallest thing on its own first screen, under a photo of a rally about something else, while the sticky header shows a different phone number.
2. **The print band breaks on desktop.** Long headings are squeezed into a third of the width, so the band on Partner with us is 947 px tall at 1440, taller than the screen, and two thirds empty.
3. **At 750 wide, where Haydn reviews, the poster is quieter than the concept.** The home headline is smaller than the "Get help" heading under it, and on inner pages the call or next step sits below the photo and the paragraphs.
4. **The middle of every long page is text only, and the same faces close 22 pages.** Twenty-three vetted photos, including the warmest family pictures, aren't used at all.

## What was done about it

Filled in by the builder on December 30, 2026. The findings below are the reviewer's.

| Finding | Severity | Now |
| --- | --- | --- |
| D1 | High || Fixed. The poster is text only, with the 24/7 line straight under the `h1` at `--title`. The header shows the crisis line on this page (`call="crisis"` in `Base.astro`), and the line repeats after Working Through Stages. The rally photo stays on About |
| D2 | High || Fixed. `Print.astro` sets `solo` (no paragraph: heading spans 9 columns), `long` (6 and 6), `wide` (a short title with a long paragraph: paragraph spans 8), and `quote` (sentence-length titles at `--medium`). No band is over 300 px at 1440 or 1024 |
| D3 | Medium || Fixed. `--title` is now `clamp(1.75rem, 3.2vw, 3.25rem)`, and the home headline runs to more lines below 900 px (`min(5.6vw, 2.75rem)`, then `min(8.4vw, 2.75rem)`). It leads at 1440, 750, and 390 |
| D4 | Medium || Fixed. The action row moves above the paragraphs from 900 px down, and the poster photo is cropped to 5 by 2 there. On Food and clothing at 750, the call ends near y=650 |
| D5 | Medium || Fixed. Testing has directions links for both sites, Clothing a directions link, and Career development "Register for Training," on home and All services |
| D6 | Medium || Fixed. The pills are gone. The lists use the red square bullet, in two columns from 620 px, on Victim Support and STAR |
| D7 | Medium || Fixed. Eleven Donate bands now use their own photo, from the unused set, each checked at full size for names. The handoff photo now closes 8 pages, down from 22: the health, re-entry, career, and Reports & News pages. Re-Entry leads with the truck mural, and Sexual Health is text only. Internships keeps the mural-room group, which STAR doesn't use |
| D8 | Medium || Fixed. On phones the truck sits on top, with the two neighbors from the handoff side by side under it in the same frame. The phone number moved above the lead paragraph, so it's still on the first screen |
| D9 | Medium || Fixed in part. Picture breaks on home (the distribution line), All services (the open truck), Behavioral Health (an ofrenda, objects only), and Youth (a danzante). Victim Support stays without people |
| D10 | Medium || Fixed. The home page drops the four group schedules (they're on Behavioral Health and the calendar), the Career development sentence, and the second Re-entry sentence. About 550 words, with every task kept |
| D11 | Medium || Fixed. When the header is over 16% of the window, `site.js` adds `tall-head` and the header scrolls away. `h1` breaks only inside a word that can't fit |
| D12 | Medium || Fixed. Behavioral Health's Donate band uses the handoff photo. The other two photos went in the security fix round (S3) |
| D13 | Medium || Fixed. The three-card sections on Youth and Contact read as rows, FAQs and Reports & News are one column at 46 rem, facts and goals are plain lists, and the Victim Support stages are one column with the numeral beside each step below 900 px |
| D14 | Medium || Fixed in part. The band under the heading now carries the newsletter link. A `dated` list waits for dates from Servicios; the heading is their own |
| D15 | Low || Fixed. Stand-alone links are blocks with the icon inline, so it rides the last line beside its words, and the 44 px targets still pass |
| D16 | Low || Fixed. Two portraits across on phones (Our Team is about 6,300 px at 390), the seal in the frame with no photo, and the names and titles question is in suggested edits |
| D17 | Low || Fixed. The poster text link and the home row's Quick exit are gone, and pages with the fixed button pad the footer |
| D18 | Low || Fixed. The sentence shows once at `--medium`, and the section is labeled with `aria-label` |
| D19 | Low || Fixed. Email links break only after the `@` (`<wbr>`), and the footer email spans both columns |
| D20 | Low || Fixed. The menu groups have space between them, and Who we are and Get involved stack in column two at tablet width |
| D21 | Low || Fixed. `scripts/og.mjs` makes a card for each page from its `h1` and poster photo, and Victim Support's card has the seal and the crisis line. Descriptions are 160 characters or fewer. `robots.txt` allows crawling (noindex keeps the preview out of search) and names the sitemap |
| D22 | Low || Fixed. One line in suggested edits |

## High

### D1. Victim Support buries its crisis line

- **Where:** https://servicios.elf.rolln.ai/victim-support/, first screen at every size. Shots: `.shots/review/victim-support-1440-first.png`, `sheets/s1.png`, `sheets/h800.png`, `x/victim-landscape.png`, and `x/text200-victim-support-1440.png`.
- **What's wrong:**
  - **Size.** At 750 the crisis number is 20 px, under a 32 px title and a photo 345 px tall. At 1440 it is 23 px in the right column, beside a photo 740 px wide. It is the smallest heading-face text on the screen.
  - **Position.** At 750 the number ends at y=745. In a 750x700 window it is below the fold. On a phone held sideways (844x390), and at 200% text on a laptop, the first screen is the header and the photo, with no number at all.
  - **Two numbers.** The sticky header shows 303.458.5851 the whole way down the page. A person in crisis sees the general line first, and it follows them.
  - **The photo.** It is the Capitol rally. At 1440 the signs can be read: "Keep Funding Basic Income in Denver" and "It's not politics, it's human dignity!" That is a different subject from the heading beside it (`docs/science-led-design.md`, rule 17), and the same photo already leads About.
  - **The ending.** The page closes on "Donate on Colorado Gives." The Servicios crisis line appears twice near the top and never again.
- **Why it matters:** this is the one page where the reader may have seconds. The old site got Quick Exit wrong, and this build fixed that carefully, so the number deserves the same care.
- **Fix:**
  - Drop the photo from this page's poster. `PageHead` already supports text only.
  - Put the action row straight under the `h1`, before the paragraph, at every width, and set the number at `--title`: `.crisis-page .acts .big{font-size:var(--title)}`. Keep the "24/7 Crisis Line" label above it, at `--body`.
  - Give `Base.astro` an optional `call` prop, and pass the crisis line on this page, so the header number matches.
  - Repeat the "24/7 Crisis Line" row once more after "Working Through Stages," above the closing band.
  - Keep the rally photo on About, where "since 1972" is the subject.
  - Check at 750x700, 390x844, 844x390, and 200% text that the number is on the first screen and Quick Exit doesn't cover it.

### D2. The print band squeezes long headings into a third of the width on desktop

- **Where:** every `Print` band at 900 px and wider. Worst cases at 1440:

  | Page | Band height | Heading lines |
  | --- | --- | --- |
  | [Partner with us](https://servicios.elf.rolln.ai/takeaction/) | 947 px | 13 |
  | [Victim Support](https://servicios.elf.rolln.ai/victim-support/) | 624 px | 8 |
  | [STAR](https://servicios.elf.rolln.ai/star/) | 431 px | 5 |
  | [Sexual Health](https://servicios.elf.rolln.ai/sexual-health/) | 431 px | 5 |
  | [Community Calendar](https://servicios.elf.rolln.ai/events/) | 366 px | 4 |

  Shot: `.shots/review/tiles/takeaction-1440-full-00.png`.
- **What's wrong:** `.print h2{grid-column:span 4}` holds every heading to four of twelve columns, even when the band has no paragraph and no link. "One voice raised in courage can spark a movement, but a united people, organized and relentless, can reshape the world" becomes a 13-line tower beside 900 px of empty teal. At 750 and 390 the heading spans the full width and reads well.
- **Why it matters:** the band is the site's one motion and sits right under the poster. On these pages a desktop visitor gets a full screen of one color before any content, and the ink has to travel across mostly empty space.
- **Fix:** in `Print.astro`, add a class when there is no `text`, and let the heading use the room:
  - `.print.solo h2{grid-column:1 / span 9}` (and drop the empty `<span>`).
  - With a paragraph: `.print h2{grid-column:span 6}` and `.print p{grid-column:span 6}` when the title is longer than about 30 characters, and keep 4, 5, and 3 for short titles like "Get help."
  - For the two sentence-length titles (Partner with us and Victim Support), set the band heading at `--medium` in the poster face, so a quotation doesn't shout at 58 px.
  - Recheck all 18 bands at 1440 and 1024. No band should pass about 300 px.

## Medium

### D3. The home headline isn't the biggest type on its page

- **Where:** https://servicios.elf.rolln.ai/, measured in `<main>`. Shot: `.shots/review/tiles/home-750-full-00.png`.
- **What's wrong:**

  | Width | Headline | "Get help," "Locations," "Volunteer," "Donate" |
  | --- | --- | --- |
  | 1440 | 58.2 px | 57.6 px |
  | 750 | 30.3 px | 32 px |
  | 390 | 29.6 px | 32 px |

  `--display` is `min(4.04vw, 4.04rem)`, sized to hold each line of the headline on one row. `--title` is `clamp(2rem, 4vw, 4rem)`, so the two are level from 800 px up, and below 800 px the section headings overtake the headline.
- **Why it matters:** the concept is a poster, and the poster line is the brand's whole idea. At Haydn's width it reads as a caption over the truck, and "Get help" reads as the title.
- **Fix:**
  - Below 900 px, let the headline run to three or four lines: `.home .headline{--display:min(5.6vw, 2.75rem)}` in the 56.25rem block, and `min(8.4vw, 2.75rem)` in the 38.75rem block. Check 320.
  - Step the section headings down so the `h1` always leads: `--title: clamp(1.75rem, 3.2vw, 3.25rem)` for `h2`, and keep the current value for inner-page `h1`s.
  - The first action on the home page should stay on the first screen at 750x800 and 390x844 after the change.

### D4. At 750, the call or next step sits under the photo and the paragraphs

- **Where:** every inner page with a photo, from 620 to 900 px wide. Shots: `.shots/review/sheets/s1.png`, `s5.png`, and `s8.png`.
- **What's wrong:** at this width the poster stacks as photo (345 px), breadcrumb, title, one or two paragraphs, then the action row. The first action ends at y=934 on [Food and clothing](https://servicios.elf.rolln.ai/essentials/), 870 on [Behavioral Health](https://servicios.elf.rolln.ai/behavioral-health/), 864 on [STAR](https://servicios.elf.rolln.ai/star/), and 862 on [Sexual Health](https://servicios.elf.rolln.ai/sexual-health/). In a window 800 px tall, all four are below the fold. Under 620 px the build already moves the action above the paragraph, and it works well there.
- **Why it matters:** the Day 26 concepts were turned down because it wasn't clear what to do and how. The concept's own README promised that each program "would start with its intake method." At the width Haydn uses, it starts with a photo.
- **Fix:** apply the phone rule one step wider. Move `.head-copy .acts{order:-1; border-top:0; border-bottom:3px solid; padding:0 0 .75rem}` from the 38.75rem block to the 56.25rem block, and crop the poster photo to `5 / 2` there. Check that the first action ends above y=700 at 750 on the four pages listed.

### D5. Two home rows have no next step, and a third has no directions

- **Where:** https://servicios.elf.rolln.ai/#testing, https://servicios.elf.rolln.ai/#jobs, and https://servicios.elf.rolln.ai/#clothing. The same rows are on [All services](https://servicios.elf.rolln.ai/what-we-do/). Shot: `.shots/review/tiles/home-1440-full-01.png`.
- **What's wrong:**
  - **Free HIV & STI testing** gives two addresses and no link. The third column is empty. The brief asks for "Address with a directions link."
  - **Career development** has no action at all. The brief lists three forms for it.
  - **Clothing bank** is walk-in at set hours. It has the phone number, and the street address only inside a sentence.
  - The other seven rows end in a number or a link, so these look unfinished beside them.
- **Fix:** in `directory.json`, add a `link` to each, using what is already on the site:
  - Testing: two directions links built with the existing `map()` helper, or "Get connected to services now" (the form on Sexual Health).
  - Career development: "Register for Training" (the form already on the Career Development poster).
  - Clothing: a directions link for 3131 W 14th Ave, as the Food and clothing page already has.

### D6. Lists set as pills look like buttons

- **Where:** [Victim Support](https://servicios.elf.rolln.ai/victim-support/#actions) "Supportive Actions" (11) and "Common Barriers for Seeking Help" (8), [STAR](https://servicios.elf.rolln.ai/star/), and [About](https://servicios.elf.rolln.ai/about/). Shot: `.shots/review/tiles/victim-support-750-full-01.png`.
- **What's wrong:** `.tags li` draws a 2 px rounded outline around each item. Inside a row, `.row-text ul{display:grid}` stretches each one across the column, so at 750 the page shows 11 full-width rounded bars that read as buttons or form fields. None of them does anything. They are also the only rounded shapes on a site whose real buttons are square (rule 9 the wrong way round). "Fear of retaliation or deportation" in a friendly pill is the wrong tone.
- **Why it matters:** on the one page where a wrong tap costs the most, 19 things look tappable and aren't.
- **Fix:** remove `.tags` and use the site's own list, the red square bullet. For the two long lists, set two columns from 620 px: `.row-text ul.two{grid-template-columns:1fr 1fr; column-gap:var(--space)}`.

### D7. The same two people close 22 pages, and 23 vetted photos go unused

- **Where:** the `Support` band's default photo, and the poster photos. Counted from the live HTML.
- **What's wrong:**
  - `bag-handoff-elder` is the Donate photo on 22 of 36 pages. The home page uses the wider crop of the same moment twice more. By the third page the band reads as boilerplate.
  - Six photos lead two or three pages each: the youth danza (3), the Capitol rally (2), the holiday crowd (2), four staff in yellow (2), the mural-room group (2), and 45 staff in yellow (2). The tent booth leads Sexual Health and is also the home Volunteer photo.
  - On [Sexual Health](https://servicios.elf.rolln.ai/sexual-health/), "Care without Stigma" sits under staff holding toilet paper and hygiene kits (rule 17).
  - 23 of the 46 photos in `docs/photos/` appear nowhere, including the ones `photos.md` calls the strongest: `elder-cowboy-hat-portrait`, `family-women-holidays`, `mother-and-kids-sitting`, `kids-pumpkins`, `handshake-outside`, `staff-hands-box-smiling`, and all the Día de los Muertos pictures except one.
- **Why it matters:** `docs/science-led-design.md` rule 1 asks for identifiable people with real smiles. The library has them, facing the camera, and the site mostly shows groups from a distance and one handoff.
- **Fix:** give `Support` a different photo per section, and stop sharing poster photos between sibling pages. A starting set, all unused today, chosen from the descriptions in `photos.md`. Open each at full size before using it:

  | Where | Use |
  | --- | --- |
  | Food and clothing, Donate band | `family-women-holidays` |
  | Healthy Food for Denver's Kids, Donate band | `kids-pumpkins` |
  | All services, Donate band | `mother-and-kids-sitting` |
  | About, Donate band | `raza-park-gazebo-ofrendas` |
  | Our Team and Board, Donate band | `building-santa-seal` |
  | Get involved and Internships, Donate band | `holidays-2026-handoff` |
  | Partner with us, Donate band | `handshake-outside` |
  | Gala and award pages, Donate band | `dia-danzantes-skulls` |
  | Re-Entry poster | `mural-truck-side`, leaving the 45 staff to All services |
  | Internships poster | `staff-hands-box-smiling`, leaving the mural-room group to STAR |
  | Sexual Health poster | text only, or the seal wall |
  | Health, Re-Entry, and Career Development, Donate band | the current handoff is fine there |

  Keep the rule in `photos.md`: sensitive program pages (Victim Support, Behavioral Health, Sexual Health, and Re-Entry) get staff, buildings, or objects, never a visitor's face. Zoom in on each new photo for readable names and signs before it is committed.

### D8. The phone first screen has no people

- **Where:** https://servicios.elf.rolln.ai/ under 620 px. Shot: `.shots/review/home-390-first.png`.
- **What's wrong:** `.scene div{display:none}` drops both portraits, so a phone visitor's first screen is the truck alone. Most people who need help arrive on a phone. The concept made the same choice, and the handoff does appear at the bottom of the page, 8,000 px down.
- **Why it matters:** rule 1 always applies, and the truck is a vehicle, however good the mural is.
- **Fix:** keep the truck on top and add the two crops as a second row inside the same stepped frame. Starting values: `.scene{display:grid; grid-template-columns:1fr 1fr; grid-template-rows:38vw 26vw; height:auto}`, with the truck spanning both columns. To keep the phone number on the first screen, move `.start` above the lead paragraph on phones, as the inner pages already do with `.acts`. No text goes over either face.

### D9. Long pages go thousands of pixels without a picture

- **Where:** the longest stretch of `<main>` with no image:

  | Page | 750 | 390 |
  | --- | --- | --- |
  | [Behavioral Health](https://servicios.elf.rolln.ai/behavioral-health/) | 5,547 px | 7,079 px |
  | [All services](https://servicios.elf.rolln.ai/what-we-do/) | 4,789 px | 6,387 px |
  | [Victim Support](https://servicios.elf.rolln.ai/victim-support/) | 4,447 px | 6,051 px |
  | [Youth](https://servicios.elf.rolln.ai/for-youth/) | 4,281 px | 5,919 px |
  | [Home](https://servicios.elf.rolln.ai/) | 4,096 px | 5,511 px |

- **What's wrong:** every page is a strong poster, a band, then rows of text on paper until the Donate photo. The inner pages are as alive as the home page, because they share its top. All of them go flat in the middle. The home page shows one photo frame between the header and the Volunteer band.
- **Fix:** one picture break per long page, in the stepped frame, between two rows. Suggestions from the unused set:
  - Home: a wide `distribution-line-hall` after the "Free HIV & STI testing" row.
  - Behavioral Health: staff or objects only. `healing-fest-booth` (two staff at the acupuncture table) beside "Holistic Health Nights." It also leads Health Services, so give that page the limpia tent or another staff photo.
  - Youth: `dia-danzante-close` beside "Culturally Engaged Programming."
  - All services: `mural-truck-open` between the directory and "Program areas."
  - Victim Support: no people. If anything, the seal wall, cropped to the wall.
  - A `Row` could take an optional `photo` that sits in the third column on desktop and above the text on phones.

### D10. The home page is 636 words

- **Where:** https://servicios.elf.rolln.ai/. Poster 62, directory 460, Locations 51, and Volunteer and Donate 73.
- **What's wrong:** `BUILD_STANDARD.md` counts a home page over about 450 words as a slop hit. This one passes the five-second test, and the words are a directory, not prose, so it reads better than the number suggests. The weight is in a few rows: Free support groups is 86 words, Food 61, Health coverage 43, and Career development 41. The support groups row also drops "Every" from the schedule, so "Wednesday, 6:30 PM to 8:00 PM" reads like one date.
- **Fix:** aim for about 500 without losing a task.
  - Support groups: keep "Support groups are open to all and do not require prior registration." and the Community Calendar link. The four schedules are on Behavioral Health and the calendar. Saves about 60.
  - Career development: drop the sentence that starts "Services like digital literacy," keep Money Mondays, and add the form from D5. Saves about 25.
  - Re-entry: keep the first sentence. Saves 17.
  - Food: keep the four sites. They are the task.

### D11. The sticky header takes up to 30% of the screen

- **Where:** every page. Shot: `.shots/review/sheets/text200.png`.
- **What's wrong:**

  | Case | Header | Share of screen |
  | --- | --- | --- |
  | 390x844, normal text | 120 px | 14% |
  | 844x390, normal text | 80 px | 21% |
  | 390x844, text at 200% | 254 px | 30% |
  | 750x1000, text at 200% | 240 px | 24% |

  It never scrolls away. At 200% on a phone, "Victim Supportive Services" breaks as "Supporti" and the fixed Quick Exit sits on top of the next line.
- **Why it matters:** enlarged text is common in this audience. WCAG 1.4.4 asks that text can double in size without losing content or function, and with 30% of the screen fixed, the page is read through a slot. Day 29 had the same finding at 120 px.
- **Fix:** the script already measures the header. Add one line to its observer, `document.documentElement.classList.toggle('tall-head', header.offsetHeight > innerHeight * 0.16)`, and `.tall-head header{position:static}`. The phone number stays one scroll away, and the footer repeats it. Also set `h1{overflow-wrap:break-word; hyphens:manual}` so words break only when a single word can't fit.

### D12. One more photo suggests a visitor is receiving care

- **Where:** https://servicios.elf.rolln.ai/behavioral-health/, the Donate band (`healing-night-limpia`).
- **What's wrong:** the photo is a close, recognizable woman having ear acupuncture placed. The same page lists "Acudetox (Ear Acupuncture)" among its services, three rows below substance misuse treatment. The security review's S3 raised the same concern for [Community Calendar](https://servicios.elf.rolln.ai/events/) (two recognizable men directly above "La Raza Recovery Group") and [Healthcare Access](https://servicios.elf.rolln.ai/healthcare-access/) (a recognizable person getting a vaccine). This is the third.
- **Why it matters:** the build's own rule is that photos never imply a client of a sensitive program.
- **Fix:** use the default handoff photo or `dia-ofrenda-table` in this band, and follow S3 for the other two. Bring any of the three back only if Servicios confirms consent for that use.

### D13. Equal-width text grids, and numerals on lists that aren't steps

- **Where:**
  - Three equal text columns under a gold rule: [Youth](https://servicios.elf.rolln.ai/for-youth/) "Taking action by listening to the issues impacting youth today," and [Contact us](https://servicios.elf.rolln.ai/contact-us/).
  - Two-up question cards: [FAQs](https://servicios.elf.rolln.ai/faqs/) and [Reports & News](https://servicios.elf.rolln.ai/reportsnews/).
  - Big red numerals over each cell: [#EscapeTheVape](https://servicios.elf.rolln.ai/services/behavioral-health/escape-the-vape/) "Did you know?", [Youth Leadership Program](https://servicios.elf.rolln.ai/la-raza-youth-leadership-program/) "Program Goals," and [Internships](https://servicios.elf.rolln.ai/internships/).
- **What's wrong:** these are the banned "rows of equal-width text cards," and the numerals number facts and goals that have no order. On Victim Support the same component numbers five real stages, which is right. At 750 the fifth stage sits alone in a two-column grid with a blank cell beside it.
- **Fix:**
  - Youth and Contact: use the site's own `Row` (name, text, and action), which is what every other section uses.
  - FAQs: one column at the 46 rem measure, each question an `h3` with its answer under it. Two columns of mixed heights are hard to scan.
  - Facts and goals: drop the numerals (`.stages.facts li::before, .stages.goals li::before{content:none}`) and set them as a plain list.
  - Victim Support stages: one column with the numeral beside the heading from 620 to 900 px, so nothing is orphaned.

### D14. "Upcoming Community Opportunities" has nothing dated

- **Where:** https://servicios.elf.rolln.ai/events/.
- **What's wrong:** the page says it "provides up-to-date information on free resources, workshops, and events" and heads its list "Upcoming." The list is 14 standing weekly and monthly groups and services. Nothing has a date, and no link leads to a dated calendar. A visitor looking for the next Holidays en Comunidad or Legal Resource Night date can't find it, and "Attend" is one of the brief's three reasons people come. `HANDOFF.md` says this page replaces 212 single-date event pages.
- **Fix:** keep the standing groups, which are the most useful part. Then pick one:
  - Add a `dated` list to `calendar.json` (name, date, place, and link) that hides past dates at build time, and show it first under "Upcoming Community Opportunities." Leave it empty until Servicios supplies dates.
  - Or head the standing list with their own words "Community Calendar," and move "Upcoming Community Opportunities" to the dated list when it exists.
  - Either way, put the newsletter link beside the heading, since it is the only dated source today.

## Low

### D15. Arrows drift away from wrapped link text

- **Where:** any stand-alone link whose text wraps. At 1440 there are 25 across 13 pages, such as "La Raza Youth Leadership Program" on [Youth](https://servicios.elf.rolln.ai/for-youth/). At 390 there are 31, such as both links on the [Community Calendar](https://servicios.elf.rolln.ai/events/) poster. Shot: `.shots/review/sheets/w390.png`.
- **What's wrong:** the links are `display:flex`, so when the words wrap, the text box fills the row and the arrow lands at the far right edge, a column away from its words.
- **Fix:** keep the 44 px height and let the icon ride the last line: `.go, .row-acts a, .acts a{display:inline-block; padding-block:.55em}` and `a svg{display:inline; vertical-align:-.12em; margin-left:.35em}`. Recheck the target sizes in `check-browser.mjs`.

### D16. People pages are very long on phones, and one frame is blank

- **Where:** https://servicios.elf.rolln.ai/ourstaff/ and https://servicios.elf.rolln.ai/board-of-directors/. Shot: `.shots/review/tiles/ourstaff-750-full-01.png`.
- **What's good:** these are the best inner pages. Real portraits against the office murals, each in the stepped frame, with nothing over a face.
- **What's wrong:**
  - At 390 each portrait is a full-width 350x437 block, so Our Team is 12,774 px tall for 19 people.
  - The first program director has no photo, and the placeholder is a solid gold frame that looks like a picture that failed to load.
  - Administration shows names without titles, and program directors show titles without names. That is how Servicios publishes them, so it isn't a build fault, but visitors will notice.
- **Fix:**
  - Two-up on phones: `.people{grid-template-columns:repeat(auto-fill, minmax(min(100%, 9.5rem), 1fr))}` under 620 px, with `sizes` set to `50vw`.
  - For a person with no photo, show the seal at about 96 px centered in the frame, or no frame at all.
  - Add the names and titles to `docs/suggested-edits.md` as a question for Servicios.

### D17. Quick Exit is doubled on the first screen and covers footer links

- **Where:** https://servicios.elf.rolln.ai/victim-support/ and the Victim support row on https://servicios.elf.rolln.ai/.
- **What's wrong:**
  - The poster has a "Quick Exit" text link beside the crisis number, and the fixed "Quick Exit" button sits about 200 px below it. Keyboard users meet it twice in the first four stops.
  - At 390 the fixed button covers "TikTok," "YouTube," and the series link at the bottom of the page. The menu leaves it on top on purpose, which is right.
  - On the home page, "Quick exit" appears in the middle of a directory with nothing to say what it does.
- **Fix:** drop the text link from the poster (D1 gives the number that space). Add `padding-bottom:5rem` to the footer on pages with the fixed button. On the home row, leave only the crisis number, and let the Victim Support page carry the exit. The security review's S4 covers what Back does afterward.

### D18. The closing band on Victim Support says its sentence twice

- **Where:** https://servicios.elf.rolln.ai/victim-support/, last band: the heading "Change begins with action," then "Change begins with action, lend support through volunteering, internships, or donations to help break the cycle of violence."
- **Fix:** show the sentence once, at `--medium`, and label the section with `aria-label` instead of a visible heading.

### D19. Email addresses break in the middle

- **Where:** the footer at 390 ("info@serviciosdelara" then "za.org"), and [Partner with us](https://servicios.elf.rolln.ai/takeaction/) at 1440 ("jamesg@serviciosdelaraza.or" then "g").
- **Fix:** put a `<wbr>` after the `@` and drop `overflow-wrap:anywhere` for `mailto:` links, so the address breaks at the `@` or not at all. In the footer, let the Email block span both columns.

### D20. The menu's third group touches the first at tablet width

- **Where:** the site menu from 750 to 1100 px. Shot: `.shots/review/sheets/menus.png`.
- **What's wrong:** three groups flow into two columns, so "Get involved" lands under "Community Calendar" with no space above it, and the second column is half empty.
- **Fix:** `.links{row-gap:var(--space)}`, and in the two-column block place "Who we are" and "Get involved" together in column two (`.links > div:first-child{grid-row:span 2}`).

### D21. One share picture for 36 pages, and long descriptions

- **Where:** every page's `og:image` is `/og/home.jpg`.
- **What's good:** the card itself is right: the headline, the truck in the stepped frame, the seal, and "Denver and Pueblo, Colorado." Titles are unique and specific.
- **What's wrong:** a shared link to Victim Support, the Community Calendar, or the Youth Leadership Conference previews as a food truck under "Food, clothing, and basic necessities." Nineteen descriptions run past 160 characters (up to 230) and will be cut. `robots.txt` returns 404 on the preview, and the standard lists it.
- **Fix:** have `scripts/og.mjs` make one card per section in the same layout, with that page's `h1` and poster photo. Victim Support gets the seal and the crisis line, with no photo. Trim descriptions to about 155 characters at a sentence end. Add a `robots.txt` that disallows everything on the demo host, and note the swap in `HANDOFF.md`.

### D22. Dash changes aren't in the suggested edits

- **Where:** Servicios' sentences that had an em dash now have a comma: "Ending violence is a collective effort, but it begins with a single brave action." (Victim Support), "Healing is not an individual journey, it is a shared experience" (Behavioral Health), and the STAR teams sentence.
- **What's wrong:** the comma follows the site's writing rule, and it reads fine. `docs/suggested-edits.md` lists typos and stale dates but doesn't say that punctuation was changed in their words.
- **Fix:** add one line to `docs/suggested-edits.md`: which sentences, and that only the dash changed.

## AI-slop audit

| Banned pattern | Result |
| --- | --- |
| Purple, blue, or indigo gradients and glowing blobs | None. Four flat colors, all from the seal and the truck |
| Glassmorphism | None |
| Centered hero, three icon cards, then a CTA band | None. A poster, an open directory, five places, and two photo bands |
| Emoji or checkmark bullets | None. Small red squares |
| Inter or system fonts only | None. Dela Gothic One and Rubik, both local files |
| Sparkles, stars, or floating orbs | None |
| Stock marketing words, em dashes, or invented copy | None found. "Empower" appears only inside Servicios' own sentences. Dash changes: D22 |
| shadcn or Tailwind card look | None. No shadows except Quick Exit's hard 4 px offset, and no rounded cards |
| Fake testimonials or stats | None. Two quotes, both Servicios' own, both unattributed as they publish them |
| Animation unrelated to the organization | None. One motion, ink pulled across a band with the truck border's stepped edge |
| Uppercase, letter-spaced eyebrows | None. Breadcrumbs are sentence-case links |
| Numbered 01 to 04 circles | Partly. No circles, but numerals on unordered facts and goals on three pages. Medium, D13 |
| Rows of equal-width text cards, or paired pills in every section | Present on four pages, plus pill lists on three. Medium, D13 and D6 |
| Ledes wrapped in quote marks | None |
| Wordy pages | The home page is 636 words against about 450. Medium, D10 |

**Swap test:** the gold ground, the truck, the stepped frame cut to the mural's border, the Spanish line under the headline, and the ink band could not move to another nonprofit. The row directory could move to any service agency, and it should stay, because it is the fix for what was broken. The Donate band with the same photo on 22 pages (D7), the pill lists (D6), and the equal text grids (D13) could move anywhere.

## Science-led check

| Rule | Status | Where | Note |
| --- | --- | --- | --- |
| 1. Lead with real people and genuine smiles | Partly met | Home at 620 px and up: a staff member and an elder flank the truck. Our Team and Board: portraits. Most posters: staff groups | Not met on the phone home screen (D8). The camera-facing family photos are unused (D7) |
| 2. Concrete impact of one gift | Not applied | Donate bands | Servicios publishes no per-gift figure. Don't invent one |
| 3. "Gift," not "Donate" | Not applied | Header and bands say "Donate" | Their word, and their Spanish button is "Donar." Leave it, and note it in `HANDOFF.md` as an idea for them |
| 5. Precise numbers | Partly met | Re-Entry: "Over 17,000," and their program counts on some pages | The brief allows 171,966 once in a sentence, and the home page doesn't use it. No stat strips |
| 8. Three related claims | Not met, by the brief | Home lead lists seven programs | It is the brief's required plain line. The headline itself names three: food, clothing, and basic necessities |
| 9. Rounded buttons and photo frames | Not applied, on purpose | Buttons have a 4 px radius, and frames are stepped | The stepped frame is the brand. The only round shapes are the non-clickable pills (D6), which should go |
| 11. Write as a person | Met where it applies | Footer note: "I'm happy to help refine it" | Program copy is institutional, as written by Servicios |
| 13. Statement headlines | Met | Home, and nearly every page | The LIHEAP title and the FAQ headings are Servicios' own questions |
| 15. Who it is (and isn't) for | Met | "welcomes anyone in need of support," "Adams County residents only," "emergency food only," "grades 9-12," and "Any household with a child" | Among the best in the series |
| 16. Honest cost | Met | "Most services are free or low cost," and the sliding-scale sentence | Their words |
| 17. Words match the picture | Partly met | Home: a food headline, a food truck, and "Comida es vida" | Not met on Victim Support (D1) and Sexual Health (D7) |

## Brand rationale

- **The one idea:** the food truck is the best thing Servicios owns, a yellow mural with two portraits, marigolds, "1972," a stepped Aztec border, and "Comida es vida." The site is that truck as a street poster.
- **Type:** Dela Gothic One for the poster lines, because its weight and flare are close to the truck's hand lettering and the seal's caps, and Rubik for everything people read. Swap test: the pairing alone could move. Set in teal and maroon on truck gold, beside the truck, it couldn't. It only fails where the headline stops being the biggest thing (D3).
- **Color:** gold `#FFC62C` from the truck and tent, deep teal `#034548` and maroon `#931A1D` from the seal's lettering, and warm paper. No tints and no gradients. Every pairing is at least 5.56:1. Swap test: passes. These are the colors in their own photos, so the photos and the page agree.
- **Layout:** a poster on gold at the top of every page, then a directory in three columns (name, what and when, and the one thing to do). Swap test: the poster passes. The directory is generic on purpose, and it is the most useful thing on the site.
- **Imagery:** every photo sits in a frame cut to the mural's stepped border, the same shape the ink takes as it moves. Swap test: passes, and it is the detail people will remember. Faces are never under text. The weak point is repetition (D7).
- **Motion:** one. As the band enters, maroon pulls across teal with a stepped leading edge, then a gold rule follows from the other side, like a second color on a screen print. It is tied to scroll, readable at every frame, and finished at once with reduced motion, without scripts, and where scroll timelines aren't supported. Swap test: the edge is theirs. Nothing else on the site moves, which is right.
- **Style board:** this checkout has no `style-board/` folder on this branch or on `origin/main`, only the per-day entries under four earlier sites. The closest idea is entry 02, "The name on the building" (`sites/westsidecares/docs/style-board-entry.md`): take the organization's own painted lettering as the design. Here it is the name on the truck. The build's docs don't name a borrowing, so the builder should confirm this one or say none was used.

## Accessibility notes

- **Contrast:** computed from the four colors. Teal on gold 6.86, maroon on gold 5.56, paper on maroon 8.30, gold on maroon 5.56 (the band heading after the ink), gold on teal 6.86, paper on teal 10.25, and maroon on paper 8.30. All pass AA for body text. The band's text was readable at all five frozen frames, including the frames where a line crosses both colors.
- **Keyboard:** a working skip link, a sensible order (seal, phone, Español, Get help, Volunteer, Donate, menu, then the page), a 3 px ring with a paper halo on gold and a gold ring on teal, and Escape closes the menu and returns focus to its button. On Victim Support, Quick Exit is the first stop after the header, which is right. It then repeats (D17).
- **Headings:** one `h1` on every page and no skipped levels.
- **Alt text:** descriptive on every content photo. Portraits use empty alt with the name in the caption, which is correct. The alt on the home Donate photo ("The two people from either side of the truck photo, together at a holiday distribution") is a nice touch.
- **Language:** Spanish lines carry `lang="es"`.
- **Reduced motion and no scripts:** the band shows the finished print. Without scripts the menu still opens (all 24 links), and Quick Exit is a plain link to Google.
- **Text at 200%:** no sideways scroll at any size. The sticky header is the problem (D11).
- **Forced colors:** the CSS handles it. Not tested here.
- **Open:** D6 (false affordance), D11, D15, and D19.

## Motion and aliveness

The site feels custom and alive at the top of every page: gold, heavy type, a real photo in a shape nobody else has, and one band that prints itself. It doesn't feel noisy, and it loads nothing to do it. Below the band, every page becomes the same quiet list until the Donate photo. D7 and D9 are the fixes for that: more of their people, in the frame, in the middle of the long pages. Don't add a second motion.

## What's good, and shouldn't change

- **The first screen.** The headline is their own sentence, with their own Spanish under it, and the phone number is on the first screen at 1440, 750, and 390.
- **The stepped frame,** and the ink edge that matches it.
- **The open directory.** Hours, addresses, "Adams County residents only," and "Las citas se hacen por teléfono" are on the home page, not behind a click.
- **Quick Exit.** Fixed, always on top, replaces the page in history, and works without scripts. The old one opened a news article.
- **The crisis lines** (9-1-1 and Colorado Crisis Services) as a plain line after each directory, never as decoration.
- **The portraits** on Our Team and Board.
- **Honesty.** "Call for hours" where no hours are published, the broken counters left out, and typos kept and listed.
- **The header.** Phone, Español, Get help, Volunteer, and one solid Donate, with the current section underlined.
- **The share card,** as the home page's card.

## Remaining / deferred

- **Español** opens Servicios' current Spanish site, so a Spanish reader's first tap leaves the new design. That follows the rule against writing new Spanish, and it is the right call for a demo. It needs a line in `HANDOFF.md` as the first thing to solve with Servicios before any cutover.
- **Photo consent** for the three photos in D12 and S3 is a question only Servicios can answer.
- **Not checked here:** a physical phone, a screen reader, Firefox, and Lighthouse.
