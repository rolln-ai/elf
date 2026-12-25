# Manna design review, Day 25

## Approving review (Fable 5.2)

**Verdict: approve with fixes.** December 25, 2026, 10:00 to 10:30 MST, on the [public preview](https://manna.elf.rolln.ai/) built from commit `0ceca9f1`. No high findings. 5 medium and 10 low. Fix the five mediums before the handoff email goes out. The lows can ship as they are if each one is recorded as accepted.

This is the approving design review that [BUILD_STANDARD.md](../../../BUILD_STANDARD.md#design-and-art-direction-process-required) asks Fable 5.2 or Opus 5.5 to run. I formed my own view from the live site first, then read the earlier pass and checked its Fixes table. I reviewed and did not fix.

The first screen is the best thing here. A woman is smiling, a meal is changing hands, and the page says "Anyone who needs food is welcome." with the hours, the cost, the address, and the phone under it. That holds at all five sizes. The problems start one click in, where the inner-page photo strip is cut to the window height and the menu idea gets stretched over rows that have no price to show.

### Brand rationale judgment

The rationale passes the swap test where it counts. A soup kitchen's menu whose price column reads "no cost," "barrier-free," and "free," with dollar amounts appearing only beside what a gift buys, cannot move to another nonprofit without losing its point. The take-out window photo is Manna's own, the orange and olive come from the logo, and Baskervville is the face Manna already uses. Two parts of the build do not pass. The leader rows that end in "email," "one hour," "weekends," "thank you," and "start here" would read the same on any site, because nothing in them is a price or a status (F5). The band color behind each page title also rotates among orange, crimson, olive, and cream with no rule I can find, and the Garden page gets cream while the rationale calls olive the garden color (F13). The rationale should say what each color means or the build should assign one. There is no `style-board/` directory in this checkout, so no idea is borrowed from the shared board and none is credited to it.

### Earlier fixes, checked on the live site

Fifteen of the eighteen hold as written. Three hold only in part, and each has a new finding.

| Finding | On the live site | Evidence |
| --- | --- | --- |
| D1 | Partly holds. Home shows the full address and phone on the first screen at all five sizes. Take-Out Meals and Resource Center carry them in the page head, but both fall below the fold at 1280×720 and 320×640. See F1. | [Home 320](/private/tmp/claude-501/manna-fable/fs-320-home.jpg), [Take-Out 1280](/private/tmp/claude-501/manna-fable/fs-1280-take-out-meals.jpg) |
| D2 | Holds. All five culinary PDFs and the food drive list return 200 at their old `/s/` paths and are linked on the page. | [Culinary 1440](/private/tmp/claude-501/manna-fable/tile-1440-culinary-program-1.jpg) |
| D3 | Holds. No Christmas Brunch on Home or Events. Only the weekly meeting is listed. | [Events 1440](/private/tmp/claude-501/manna-fable/tile-1440-events-0.jpg) |
| D4 | Holds. I focused all 914 focusable elements across the 22 pages at 1440 wide. Every one gets a 3px outline at 3:1 or better against its ground. | [Ring samples](/private/tmp/claude-501/manna-fable/mont-focus.jpg), [sweep.json](/private/tmp/claude-501/manna-fable/sweep.json) |
| D5 | Holds. Linked menu rows are one anchor. Contact rows are `tel:` or `mailto:` links, and the 404 and Events numbers dial. | [Contact 390](/private/tmp/claude-501/manna-fable/tile-390-contact-0.jpg) |
| D6 | Partly holds. Past culinary sessions and the May garden sign-up are hidden. The garden heading and its "All are welcome!" intro stayed behind with nothing to act on. See F4. | [Garden 1440](/private/tmp/claude-501/manna-fable/tile-1440-garden-0.jpg) |
| D7 | Holds at 1440, 390, and 320. Enter on Menu focuses Take-Out Meals, Shift+Tab returns to Menu, and Escape returns to Menu. | [interact.json](/private/tmp/claude-501/manna-fable/interact.json), [drawer 390](/private/tmp/claude-501/manna-fable/drawer-390.jpg) |
| D8 | Holds. The home event stacks and nothing overruns at 1280 or 1440. | [Home 1440](/private/tmp/claude-501/manna-fable/tile-1440-home-1.jpg) |
| D9 | Holds. Resource Center opens on the front desk. Housing opens on the empty lounge and mural. | [First screens, 1280](/private/tmp/claude-501/manna-fable/sheet-1280-3.jpg) |
| D10 | Holds for the three pages it named. The same crop defect is still on Take-Out Meals, Community Kitchen, and Garden. See F2. | [First screens, 1280](/private/tmp/claude-501/manna-fable/sheet-1280-3.jpg) |
| D11 | Holds. The bulk-items sentence opens the business list and the video link opens YouTube. The link label is F12. | [Donate 1440](/private/tmp/claude-501/manna-fable/tile-1440-donate-0.jpg) |
| D12 | Holds. The pavilion answer links to "Community Pavilion hours and directions" and no longer restates the hours. | [copy.log](/private/tmp/claude-501/manna-fable/copy.log) |
| D13 | Holds. On phones the order is photo, History heading, history text, then the guest chef subsection. | [Culinary 390](/private/tmp/claude-501/manna-fable/tile-390-culinary-program-0.jpg) |
| D14 | Holds for what it named. Contact uses "Connect With Us," the "available" tags are gone, and the HCTC label is Manna's sentence. The Contact row labels are still written by us. See F5. | [Contact 1440](/private/tmp/claude-501/manna-fable/tile-1440-contact-0.jpg) |
| D15 | Holds. With reduced motion, no element on Home has an animation or a timed transition, and the leaders are drawn in full. | [Reduced motion](/private/tmp/claude-501/manna-fable/leader-1440-reduced.jpg) |
| D16 | Holds. Emails break at the @ and no page scrolls sideways at 320. | [Contact 390](/private/tmp/claude-501/manna-fable/tile-390-contact-0.jpg) |
| D17 | Holds. The home description is 148 characters and both image alternatives carry the hours, cost, address, and phone. | [og.jpg](/private/tmp/claude-501/manna-fable/og.jpg) |
| D18 | Holds as described. I think the result is the wrong answer. See F9. | [Donate 390](/private/tmp/claude-501/manna-fable/tile-390-donate-0.jpg) |

### New findings

Every link opens signed out. Screenshots, logs, and the scripts that made them are in [the review folder](/private/tmp/claude-501/manna-fable/).

#### F1 · Medium · Take-Out Meals and Resource Center lose the address below the fold

[Take-Out Meals](https://manna.elf.rolln.ai/take-out-meals/) and [Resource Center](https://manna.elf.rolln.ai/resource-center/), 1280×720 and 320×640. These are the two pages a neighbor lands on from a search for a meal or the market. At [1280×720](/private/tmp/claude-501/manna-fable/fs-1280-take-out-meals.jpg) the address and phone line starts at y=700 and the fold cuts the letters in half. At [320×640](/private/tmp/claude-501/manna-fable/fs-320-take-out-meals.jpg) the address starts at y=653 on Take-Out Meals and y=631 on Resource Center, so neither it nor the phone is on the first screen. The other three sizes pass. Home passes at all five, with the 1280×720 line sitting flush on the fold.

Shorten the head photo on short windows, the way the D1 fix did for the home photo, and tighten the band padding. Add 1280×720 and 320×640 to the browser check with a rule that the address and phone links end above the fold on these two pages.

#### F2 · Medium · The head photo strip cuts faces on three more pages

[Take-Out Meals](https://manna.elf.rolln.ai/take-out-meals/), [Community Kitchen](https://manna.elf.rolln.ai/community-kitchen/), and [Garden](https://manna.elf.rolln.ai/garden/), 1280×720 and 1440×900. On Take-Out Meals the top edge runs through the server's eyes at [1440](/private/tmp/claude-501/manna-fable/fs-1440-take-out-meals.jpg) and removes them at [1280](/private/tmp/claude-501/manna-fable/fs-1280-take-out-meals.jpg). [Community Kitchen](/private/tmp/claude-501/manna-fable/fs-1280-community-kitchen.jpg) shows no whole face. [Garden](/private/tmp/claude-501/manna-fable/fs-1280-garden.jpg) leaves one volunteer as a torso. The phone crops are fine.

The cause is in `.page-head__photo img`. Its height is `min(46vh, 38vw)`, which gives a 1280×331 strip, close to 4:1, from 3:2 photos. D10 moved the focal point on three pages and left the rule alone. Day 12 already taught this one. Give the strip a fixed aspect ratio with a minimum height, set a focal point for every people photo, and add the face boxes to the browser check at both laptop sizes.

#### F3 · Medium · Staff and Board lost every headshot

[Manna Staff](https://manna.elf.rolln.ai/manna-staff/) and [Board of Directors](https://manna.elf.rolln.ai/board/), all sizes. Manna's own [staff page](https://www.mannasoupkitchen.org/manna-staff) and [board page](https://www.mannasoupkitchen.org/board) show a portrait beside each person. The crawl lists 23 images on the first and 10 on the second in `crawl/_images.json`. The rebuild has [one group photo and a text directory](/private/tmp/claude-501/manna-fable/tile-1440-manna-staff-0.jpg) for staff, and the [Board page](/private/tmp/claude-501/manna-fable/tile-1440-board-0.jpg) opens on an empty Food Market with no person anywhere on it. The photo inventory says headshots are "fine for the full build's team page." HANDOFF does not record the decision to drop them.

This is the page where the science brief's first rule applies most plainly, and it is content the organization published. Bring the portraits back beside each name, with the bios still behind their disclosures. If Haydn decides to leave them out, write the reason in HANDOFF and give Board a head photo with people in it.

#### F4 · Medium · "Garden Volunteer Days are back!" with no days and no way to join

[The Manna Garden](https://manna.elf.rolln.ai/garden/#volunteer-title), all sizes. The D6 fix hid the dated sign-up rows. What is left is an [orange band](/private/tmp/claude-501/manna-fable/tile-1440-garden-0.jpg) that says volunteer days are back, that all are welcome, and what to bring. It gives no day, no time, and no link. Two clicks away, [Volunteer](https://manna.elf.rolln.ai/volunteer/) says new enrollments are paused. A visitor in December gets an invitation they cannot accept and a second page that contradicts it.

Hide the whole band on the same date as its rows, or keep it and make "email Brooke" the one action. Add the conflict to the suggested edits so Manna sees it.

#### F5 · Medium · The menu idea is used on rows that have no price

[Contact](https://manna.elf.rolln.ai/contact/#who-title), [Volunteer](https://manna.elf.rolln.ai/volunteer/), [Community Kitchen](https://manna.elf.rolln.ai/community-kitchen/), and the [404](https://manna.elf.rolln.ai/manna-fable-missing/), all sizes. The concept is that a leader ends where a price would be, in Manna's words. That works for "no cost," "barrier-free," "free," "FULL," "paused," the market's weekly limits, and the hours table. It does not work when the right side is a word we made up to fill the slot. [Contact](/private/tmp/claude-501/manna-fable/tile-1440-contact-0.jpg) ends two rows in "email." [Volunteer](/private/tmp/claude-501/manna-fable/tile-1440-volunteer-0.jpg) ends rows in "email" and "one hour." Community Kitchen ends the Backpack Program in "weekends." The [404](/private/tmp/claude-501/manna-fable/tile-1440-404-0.jpg) ends Donate in "thank you" and Home in "start here."

The Contact row labels are also ours. Manna's Contact page has two headings, "Contact" and "Connect With Us." "Kitchen and food donations," "Giving, tours, and volunteering," and "Programs and operations" were written for this build and set in the display face. The directory itself is a real improvement over the original page and should stay.

Keep leaders for a cost, a status, an hour, or a number. Rows that only have an email become a plain label with the address. Use Manna's team names from the staff page for the Contact labels, or set them in the text face so they read as navigation. On the 404, drop the two invented words.

#### F6 · Low · Leaders sit half-drawn on some first screens

The [404](https://manna.elf.rolln.ai/manna-fable-missing/) at [1280×720](/private/tmp/claude-501/manna-fable/fs-1280-404.jpg) and [390×844](/private/tmp/claude-501/manna-fable/fs-390-404.jpg), and [Resource Center](https://manna.elf.rolln.ai/resource-center/) at [768×1024](/private/tmp/claude-501/manna-fable/fs-768-resource-center.jpg). The scroll range is `cover 8%` to `cover 40%`, so a row in the lower half of the window is partly drawn until the page moves. On load the 404 shows one leader stopped halfway and the next row with a blank gap. The hours table on a tablet does the same. Mid-scroll the effect is good, and [this frame](/private/tmp/claude-501/manna-fable/leader-1440-2.jpg) shows it working. Day 22 covered the same trap. Draw leaders in full when they are inside the window at load, or end the range lower so a row completes soon after it enters.

#### F7 · Low · Long text bands run 90 characters wide beside an empty third

19 text bands on 13 pages at 1440 and 1280, listed in [sweep.json](/private/tmp/claude-501/manna-fable/sweep.json). The worst are [Legacy Circle](/private/tmp/claude-501/manna-fable/tile-1440-legacy-giving-0.jpg), where one crimson band is 1,109px tall, and [Our Story](/private/tmp/claude-501/manna-fable/tile-1440-our-story-0.jpg) at 1,142px. Body text spans 8 of 12 columns, about 855px and 90 characters a line, and the last 4 columns hold 430 to 600px of flat color. Take-Out Meals, Housing, and Donate already solve this with an aside in those columns. Do the same on Legacy with the contact block, and on Our Story with the mission or a photo. Otherwise narrow the measure to about 70 characters.

#### F8 · Low · Culinary downloads and merch

[Culinary Program](https://manna.elf.rolln.ai/culinary-program/), 1440 and 1280. Three large headings each sit over [one small PDF link](/private/tmp/claude-501/manna-fable/tile-1440-culinary-program-1.jpg) with 600px blank beside them. "Culinary Events This Year!" opens the 2026 file on December 25. Under "Culinary Merch!" the solid button says "Donate Now" and the shop is the text link. Set the three downloads as one short list under a single heading, hide the events file by date like the sessions, and make the shop the button under the merch heading.

#### F9 · Low · Gift dots lead to nothing on narrow screens

[Home](https://manna.elf.rolln.ai/#give-title) and [Donate](https://manna.elf.rolln.ai/donate/#gifts-title) at 768, 390, and 320. Below 860px each amount is followed by [dots that run to the right edge and stop](/private/tmp/claude-501/manna-fable/tile-390-donate-0.jpg), with the outcome on the next line. A leader has to arrive somewhere. At 768 there is room for the desktop row. On phones, drop the dots and let the amount sit over its sentence.

#### F10 · Low · At 200% zoom the first screen is a header and a photo

All pages, 1280×720 at 200%, which is 640×360 in CSS pixels. Nothing scrolls sideways on the eight pages I checked. On [Home](/private/tmp/claude-501/manna-fable/zoom-home.jpg) the headline starts at y=423. On [inner pages](/private/tmp/claude-501/manna-fable/zoom-take-out-meals.jpg) the title starts at y=550, a screen and a half down, because the photo switches to a 3:2 block under 860px. Cap the photo height against the window on short, wide viewports.

#### F11 · Low · Supporters is one logo per row at 320

[Our Supporters](https://manna.elf.rolln.ai/our-supporters/), 320×640. The page is [9,230px tall](/private/tmp/claude-501/manna-fable/tile-320-our-supporters-0.jpg), over 14 screens, against 5,148px at 390. Two columns fit at 320.

#### F12 · Low · Two Donate links do not say where they go

[Donate](https://manna.elf.rolln.ai/donate/#gifts-title), all sizes. "Colorado Gives / Marissa Hunt / 92.9" is Manna's caption, but as a [bare link beside the Donate button](/private/tmp/claude-501/manna-fable/tile-1440-donate-0.jpg) nobody can tell it is a video. Add "Watch on YouTube" in the text face. Further down, two links both read "Amazon Wishlist" and open different lists. That is Manna's wording, so add it to the suggested edits.

#### F13 · Low · Page-head colors have no rule

All inner pages. The title band is orange on Take-Out Meals, Culinary, Resilience, Our Story, Supporters, and Thank You. It is crimson on Resource Center, Housing, Donate, Events, and Board. It is olive on Community Kitchen, WAGEES, Volunteer, Careers, and Staff. It is cream on Garden, Legacy, Contact, Community Expectations, and the 404. Staff and Board sit side by side in the menu and get different colors. See [the 1280 sheet](/private/tmp/claude-501/manna-fable/sheet-1280-3.jpg). Day 11 asked that one color have one job. Assign the bands by family, for example orange for food, crimson for help, olive for growing and volunteering, and cream for about pages, then write the rule into the rationale.

#### F14 · Low · Phone header focus

All pages at 390 and 320. Focus runs logo, Volunteer, Donate, then back up to Menu. That order puts Menu next to the drawer it opens, which is what the D7 fix needed, and I would keep it. The Menu ring's lower edge is [covered by the Donate button](/private/tmp/claude-501/manna-fable/crop-menu-focus-390.jpg). Add a few pixels between the rows or raise the button's stacking order while it has focus.

#### F15 · Low · Hours and phone are only at the top and bottom on phones

All pages at 390 and 320. The header scrolls away, and Home is 7,384px tall at 390. Day 15 put a call link at every scroll position for a shelter. Manna's first screen already answers when and where, so I am not asking for a dock. Decide it on purpose and record the choice.

### Checks I ran

Chromium through Playwright, signed out, with each response cached after its first fetch so the preview saw one request per asset. The drawer lists 19 inner pages and Home. Thank You makes 21 content pages, and `/manna-fable-missing/` returned the branded 404 with status 404. All 22 layouts were captured at 1440×900, 1280×720, 768×1024, 390×844, and 320×640. Phone and tablet sizes are emulated, not physical devices. No forms, payments, calls, or emails were sent.

- **First screens.** [1280](/private/tmp/claude-501/manna-fable/sheet-1280-3.jpg), [768](/private/tmp/claude-501/manna-fable/sheet-768-6.jpg), [390](/private/tmp/claude-501/manna-fable/sheet-390-8.jpg), and [320](/private/tmp/claude-501/manna-fable/sheet-320-8.jpg) contact sheets. Full pages are the `tile-<width>-<page>-<n>.jpg` files in the folder.
- **Overflow and structure.** No horizontal scroll in any of the 110 runs. Each page has one H1 and no skipped heading level. Every page answers with the noindex header and the robots meta tag.
- **Axe.** axe-core 4.14.1 reported zero violations and zero incomplete checks in all 110 runs. Results are in [capture.json](/private/tmp/claude-501/manna-fable/capture.json).
- **Keyboard.** The skip link is the first stop. The drawer opens on Enter, closes on Escape, and returns focus to Menu. It is an inline disclosure with groups for Services, Programs, Get Involved, and About Us, so it traps nothing and stays open if you tab past its last link. That is acceptable for a disclosure. See the [desktop drawer](/private/tmp/claude-501/manna-fable/drawer-1440.jpg).
- **Zoom and spacing.** 200% zoom is F10. With WCAG text spacing applied at 390, Home, Resource Center, Contact, and Donate still fit the width.
- **Reduced motion and forced colors.** Covered under D15. In forced colors the leaders become dotted borders and buttons get an outline, per the CSS. I did not test a real Windows contrast theme.
- **Motion.** One motion, the leaders, on 10 of Home's 11 leader rows. The hero leader is static. Samples at five scroll positions are `leader-1440-*.jpg` and `leader-390-*.jpg`.
- **Share image.** [og.jpg](/private/tmp/claude-501/manna-fable/og.jpg) is 1200×630, shows both faces and the meal, and keeps the type on solid orange. Titles and descriptions are unique on all 21 pages. Descriptions run 141 to 159 characters.
- **Copy.** I compared every rendered line with all 21 crawl bodies. The log is [copy.log](/private/tmp/claude-501/manna-fable/copy.log). Garden, Our Story, Careers, Supporters, Community Expectations, and Thank You match the crawl line for line. Elsewhere the differences are reformatted hours, button labels, the disclosure labels on Staff and Board, and the Contact labels in F5. I found no invented story, statistic, or quote. Manna's slips are kept, including "a month of weekend of meals" and the missing serial comma in "love, hope and compassion."
- **Writing rules.** No em dash and no spaced en dash in page text that we wrote. The spaced hyphens that remain are Manna's own. They are in the House Bill number, the legal name, and "the root cause - poverty" on Our Story. Alt text describes what is in the frame and names no one.

### AI-slop audit

| Banned pattern | Result |
| --- | --- |
| Purple or blue gradients, glowing blobs | Pass. Flat brand color. The only gradient draws the leader dots. |
| Glass panels | Pass. No blur and no translucent panels. |
| Centered hero, three icon cards, CTA band | Pass. Photo, statement, hours, then the menu. |
| Emoji or checkmark bullets | Pass. |
| Inter or system type only | Pass. Baskervville and Nunito, body 19px, section heads 56px. |
| Sparkles, stars, orbs | Pass. |
| Stock marketing copy, dash-heavy prose | Pass for the organization's text. "Empower" on Culinary and Donate is Manna's. The labels in F5 are ours. |
| Template cards and shadows | Pass. No shadows. The sponsor logos sit on plain white tiles, which is a static grid, as required. |
| Fake testimonials or stats, abstract 3D | Pass. The two block quotes, on Resilience and Legacy Circle, are Manna's. |
| Animation unrelated to the organization | Pass. The only scroll motion is the menu leader. The 150ms button lift is generic and harmless. |
| Uppercase tracked eyebrows | Pass. The stylesheet has no `text-transform` and no positive tracking above 0.01em. |
| Numbered circles or rings | Pass. |
| Equal-width text cards, paired pills in every section | Pass. Staff and Board are name-and-role lists in a column grid, not cards. Each block has one solid button and a text link. |
| Ledes in quote marks | Pass. |
| Wordy home | Pass. 324 words in main. The footer brings the page to 480. The purpose is clear before any scrolling. |

Other required checks. No marquees. No stacked or overlapping captions. Every garden history step has its own heading. The phone first screen has room. Balance is F7 and F8. No accent recolors type.

### Science-led check

| Rule | Assessment |
| --- | --- |
| 1. Lead with people | Met on Home and the share card. Weakened by the crops in F2. Not met on Staff and Board (F3). Housing opens on an empty lounge by the D9 decision, Our Story on bread, Thank You on serving trays, and Legacy and Resilience on aerials. |
| 2. Concrete gift impact | Met with Manna's six amounts. |
| 3. Gift, not Donate | Not applied. The brief fixes the header label as Donate. Legacy uses gift language. |
| 4. Public sharing | Not applied. Manna publishes no share invitation after a gift, and none was invented. |
| 5. Precise numbers | Met. "Over 2,147 pounds," 3,500 people, 450 volunteers, and the weekly limits, each inside a sentence or a row. |
| 6. Specific social proof | Met. Named funders and sponsors. No participant stories exist and none were written. |
| 7. Names | Not applicable. The site collects nothing. |
| 8. Three related claims | Met on the first screen with welcome, when, and no cost. |
| 9. Rounded buttons and frames | Partial. Buttons have an 8px radius. Photos are square-edged by concept. |
| 10. Handwritten thanks | Outside the site. |
| 11. "I," not "we" | Not applied. The page text is Manna's institutional voice, and the footer note about the preview is written in the third person. |
| 12. Thanks after friction | Partial. The 404 offers the address, phone, and four ways on. The paused volunteer notice gives an email. F4 is friction with no remedy. |
| 13. Statement headlines | Met for the lead. The question headings are Manna's own. |
| 14. Mid-level gift | Not applicable. The amounts are a list, not a selector. |
| 15. Who it is and is not for | Met. WAGEES states referral only, Rapid Rehousing reads FULL, and Resource Center says no proof is required. |
| 16. Honest cost | Met. "No cost" is the main claim of the site, and the tax credit terms are stated in full. |
| 17. Words match the picture | Met on Home and the card, where the headline about food sits beside a meal changing hands. Not met where the photo has no people (rule 1). |
| 18. Name the gap | Met once, with "No one should have to face recovery alone" on Events. |

### Fixes (builder, after the Fable review)

All five mediums are fixed. Nine of the ten lows are fixed. F15 is a recorded decision. Checks after the fixes: `pnpm build` passes (contrast, copy-check, destinations), and `scripts/check-browser.mjs` passes on 22 routes at 5 sizes with 0 overflow and 0 axe violations. It now also asserts that the address and phone end above the fold on Home, Take-Out Meals, and Resource Center at every size.

| Finding | Status | What changed |
| --- | --- | --- |
| F1 (medium) | Fixed | On pages with the `where` line (Take-Out Meals, Resource Center), the title band comes first and the photo follows it, so the title, hours row, address, and phone open the page. The browser check enforces this at all five sizes, including 1280×720 and 320×640. |
| F2 (medium) | Fixed | The head photo is now a 5:2 strip with a minimum height, capped at 64% of the window, replacing `min(46vh, 38vw)`. At 1280 wide it is about 2.8:1, not 3.9:1. Community Kitchen and Garden have higher focal points. On Take-Out Meals the photo now sits below the band (F1) at the same crop as Home. |
| F3 (medium) | Fixed | 21 staff and 8 board portraits, the ones Manna publishes, are saved as 320×400 WebP in `public/images/people/` and placed beside each name, with bios still behind disclosures. Board's head photo is now the greenhouse group of volunteers and staff. Emails break at the @ beside the portrait. |
| F4 (medium) | Fixed | The whole Garden volunteer-days band is seasonal. It is left out of the build after October 31, 2026 and hidden in the browser by `data-until`. The conflict with Volunteer's "enrollments paused" is in the suggested edits. `check-destinations` allows the two garden sign-up URLs to be absent out of season. |
| F5 (medium) | Fixed | Leaders now run only to a cost, status, hour, or number. "email", "one hour", "weekends", "thank you", and "start here" are gone, and those rows are plain linked labels. Contact labels are Manna's own program and title names: Community Kitchen, Kitchen Volunteers, Resource Center, Housing, Culinary Program, Garden, Finance & Engagement, and Programs & Operations. |
| F6 (low) | Fixed | `leaders.js` draws any leader already on screen at load in full. Only rows below the first screen dot out as they arrive. |
| F7 (low) | Fixed in part | `.prose` is capped at 36em, about 70 characters. Text bands that do not use `.prose` keep their measure. |
| F8 (low) | Fixed | The three culinary downloads are one list of Manna's own headings as PDF links. The 2026 events file leaves the page after December 31, 2026. Under "Culinary Merch!" the shop is the button and Donate Now is the text link. |
| F9 (low) | Fixed | Tablets (641 to 860px) keep the desktop gift row. Phones drop the dots and set the amount over its sentence. |
| F10 (low) | Fixed | The 64% window cap on the head photo applies at every width, so at 200% zoom the inner-page title starts higher on the first screen. |
| F11 (low) | Fixed | Supporter logo tiles have a 130px minimum, so 320 wide shows two columns. |
| F12 (low) | Fixed | The video link reads "Watch on YouTube: Colorado Gives / Marissa Hunt / 92.9". The two "Amazon Wishlist" links are in the suggested edits. |
| F13 (low) | Fixed | Bands follow the menu groups: orange for Services, olive for Programs, deep crimson for Get Involved, and cream for About Us, the 404, gone, and thank-you pages. The rule is in `PageHead.astro` and HANDOFF. |
| F14 (low) | Fixed | The Menu button rises above the phone Donate row while it has focus, so its ring is not covered. |
| F15 (low) | Decided | No sticky call bar. The first screen answers when and where, and the footer repeats it. Recorded in HANDOFF under "Maintain it". |

## Earlier pass (Codex, supporting)

**Open · December 25, 2026 · 09:50 to 09:56 MST · 4 high, 10 medium, and 4 low.** On the [public preview](https://manna.elf.rolln.ai/), a neighbor sees the meal handoff, welcome, hours, address, and phone at 390×844. At 320×640 the address disappears below the fold. Direct arrivals on Take-Out Meals have to scroll several screens for directions. Five working Culinary PDFs return 404, the Christmas delivery offer has no next step, and keyboard focus nearly vanishes on Donate.

This is a supporting Codex review. The [build standard](../../../BUILD_STANDARD.md#design-and-art-direction-process-required) reserves visual approval for Fable 5.2 or Opus 5.5. Findings describe the deployment captured at review time. The build thread has separate local changes for D7 and D16 to retest.

## Brand rationale

Drafted here from the [approved blend](../concepts/blend/README.md), [brief](brief.md), and [CSS](../src/styles/manna.css). There was no separate full-site rationale. No shared style board was present in this checkout, so I attribute no choices to it.

- **Type and color.** Manna already uses Baskervville. The broad, bold type reads like a printed menu next to the serif wordmark. Nunito keeps the rounded quality of Tondo and gives times and phone numbers a calmer voice. The logo’s orange leaf and olive bowl carry into the welcome and garden. Deep crimson keeps large type readable against orange.
- **Layout and photography.** The [original phone screen](/private/tmp/claude-501/manna-design/before-mobile.jpg) put a logo and event promotion over an empty market. The [new screen](/private/tmp/claude-501/manna-design/home-390.jpg) shows the actual exchange at the window and gives the words their own solid field. The food, help, and giving sections share a grid. No illustration has to explain the work.
- **Motion and swap test.** The strongest choice is the reversal of the price column. A meal ends in “no cost,” the center in “barrier-free,” and the course in “free.” A dollar figure appears on Home only when the reader sees what it buys for someone else. Dots lead the eye from one half to the other. Swapping in another nonprofit would break that relationship. The plain drawer, directory, and disclosures can travel because their job is finding information. Repeated “available” labels and unrelated page photos weaken the idea (D9 and D14).

## Findings

All links open signed out. Local screenshots and logs are under [the review folder](/private/tmp/claude-501/manna-design/). Each recommendation describes the intended retest.

### D1 · High · Put meal hours and directions together on entry

[Home](https://manna.elf.rolln.ai/) at [320×640](/private/tmp/claude-501/manna-design/home-320.jpg) shows the window hours, then only the tops of the address letters. Address text runs from y=631 to 684 and the phone ends at 721. The other four sizes pass on Home. [Take-Out Meals](https://manna.elf.rolln.ai/take-out-meals/) shows hours [at 390](/private/tmp/claude-501/manna-design/take-out-meals-390.jpg), but the address starts at y=2,160 and Directions at 2,218. At 320, [Directions](/private/tmp/claude-501/manna-design/find-320.jpg) starts at 2,455. At 1440 it starts at 1,990. [Resource Center](https://manna.elf.rolln.ai/resource-center/) puts Directions at y=1,767 on the larger phone. [Food Market](https://manna.elf.rolln.ai/resource-center/#food-market) jumps past the timetable and [refers back to it](/private/tmp/claude-501/manna-design/market-390.jpg). Other inner pages depend on Menu or the footer for meal details.

Use a compact, shared window-hours line with linked address and phone on inner pages, as the brief requires. On short phones, reduce photo height and vertical padding, keep faces in view, and let the address fit a line. Put market hours or a direct hours link at the anchor. Verify the complete address and call link before scrolling at 320.

### D2 · High · Restore five missing Culinary resources

[Culinary Program](https://manna.elf.rolln.ai/culinary-program/), all widths. On the [original](https://www.mannasoupkitchen.org/culinary-program), five image links lead to working PDFs. The [student](/private/tmp/claude-501/manna-design/culinary-contact-390.jpg) and [guest-chef](/private/tmp/claude-501/manna-design/culinary-chef-390.jpg) sections omit them. All five return HTML 404 on the preview ([response checks](/private/tmp/claude-501/manna-design/extras.log), [kitchen rental at 390](/private/tmp/claude-501/manna-design/pdf-missing-390.jpg)). None is in the [URL map](url-map.csv).

| Original, HTTP 200 | Preview, HTTP 404 |
| --- | --- |
| [Student overview](https://www.mannasoupkitchen.org/s/Cul-Website-Version-One-Pager.pdf) | [Student overview](https://manna.elf.rolln.ai/s/Cul-Website-Version-One-Pager.pdf) |
| [Guest chef](https://www.mannasoupkitchen.org/s/guest-chef-blurb.pdf) | [Guest chef](https://manna.elf.rolln.ai/s/guest-chef-blurb.pdf) |
| [Kitchen rental](https://www.mannasoupkitchen.org/s/DO-YOU-NEED-A-KITCHEN.pdf) | [Kitchen rental](https://manna.elf.rolln.ai/s/DO-YOU-NEED-A-KITCHEN.pdf) |
| [2026 events](https://www.mannasoupkitchen.org/s/2026-Events-7eb8.pdf) | [2026 events](https://manna.elf.rolln.ai/s/2026-Events-7eb8.pdf) |
| [FAQ](https://www.mannasoupkitchen.org/s/culinary-faqs.pdf) | [FAQ](https://manna.elf.rolln.ai/s/culinary-faqs.pdf) |

Preserve the five paths, add descriptive links near the matching content, label the dated file as an archive, and include them in the redirect test. The original also has a native video and an inquiry form. Inventory the video and give it a verified link. Keep the manager’s email as the documented inquiry alternative.

### D3 · High · Resolve Christmas delivery and start time before promoting brunch

[Events](https://manna.elf.rolln.ai/events/) and [Home](https://manna.elf.rolln.ai/), all widths. The [390px listing](/private/tmp/claude-501/manna-design/crop-events-390.jpg) offers home delivery, followed by the menu and an unrelated pavilion section. There is no sign-up, delivery contact, or deadline. The [original event prose](crawl/body/events.md) mentions a sign-up but the original button led back to Events. The [live calendar](https://www.mannasoupkitchen.org/events) showed 11am to 1pm while the [home pickup announcement](crawl/body/home.md) says 9am to 1pm. The preview applies 9am to the entire event.

Keep the supported pickup time attached to pickup. Omit the delivery offer until a verified route and cutoff are available, or supply that route. Verify the on-campus time separately. Hide the expired promotion when service ends. The existing [December 26 simulation](/private/tmp/claude-501/manna-design/follow.log) correctly hid both dated rows.

### D4 · High · Give primary actions a visible keyboard focus ring

All pages and widths. On [Home](https://manna.elf.rolln.ai/), Tab to [header Donate](/private/tmp/claude-501/manna-design/focus-donate-1440.jpg). The white ring on cream measures **1.08:1**. On [Donate](https://manna.elf.rolln.ai/donate/), activate Skip, then Tab to the [Donorbox button](/private/tmp/claude-501/manna-design/focus-give-390.jpg). Ink against deep crimson measures **1.27:1**. The offset outline inherits the button text color and sits on the surrounding field. The orange current-page line on cream is also only 1.97:1.

Use a contrasting outline chosen for the field, or a two-color ring with one light and one dark edge. Darken the current-page underline. Check at least 3:1 against the adjacent surface on every band, including the header.

### D5 · Medium · Make the visible destination tappable

[Contact](https://manna.elf.rolln.ai/contact/), [Home](https://manna.elf.rolln.ai/), [Resource Center](https://manna.elf.rolln.ai/resource-center/), [Garden](https://manna.elf.rolln.ai/garden/), and [404](https://manna.elf.rolln.ai/404/), especially 320 and 390. Tapping [970-828-0155](/private/tmp/claude-501/manna-design/phone-390.jpg) hit a plain span. The unmarked label above it initiates the call. [VOMO](/private/tmp/claude-501/manna-design/days-390.jpg) has the same problem. On [Home](/private/tmp/claude-501/manna-design/service-390.jpg), service links look like static rows. Only Housing links out among six visually identical [assistance rows](/private/tmp/claude-501/manna-design/housing-link-390.jpg). The [404](/private/tmp/claude-501/manna-design/manna-review-missing-390.jpg) explicitly invites a call using plain text.

Make each linked label, leader, and value a single anchor. Keep any separate email outside it. Underline actionable labels at rest, keep static rows plain, and use telephone links for the recovery number and the [Events contact](https://manna.elf.rolln.ai/events/). Verify by tapping the value itself.

### D6 · Medium · Retire stale registration prompts

[Culinary Program](https://manna.elf.rolln.ai/culinary-program/) and [Garden](https://manna.elf.rolln.ai/garden/), all widths. All three [2026 sessions](/private/tmp/claude-501/manna-design/crop-culinary-program-390.jpg) end by October 2, yet each prominently says “open enrollment.” The [crawl](crawl/body/culinary-program.md) describes a type of session. On December 25 those labels read as current availability. The manager email starts at y=2,739 at 390. [Garden registration](/private/tmp/claude-501/manna-design/days-390.jpg) promotes May starts with no year and a Thursday “morning” ending at 11 PM, exactly as [published](crawl/body/garden.md).

Hide expired sessions and seasonal registration blocks by date, put the existing contact option near the title, and confirm the next dates and Thursday end time before restoring them. Do not silently change PM to AM.

### D7 · Medium · Return from the first drawer link to Menu

[Home header](https://manna.elf.rolln.ai/), 320×640 and 390×844. Enter on Menu focuses [Take-Out Meals](/private/tmp/claude-501/manna-design/drawer-320.jpg). Shift+Tab goes to [Donate](/private/tmp/claude-501/manna-design/backtab-320.jpg), skipping the trigger. Escape restores Menu. At 768 and above both return paths work. See the [phone key sequence](/private/tmp/claude-501/manna-design/keys-320.json).

Keep the trigger adjacent to the drawer in focus order. Retest forward and reverse navigation through both action links and the drawer after the local header change. Preserve visible focus and Escape.

### D8 · Medium · Keep event times inside the home grid

[Home](https://manna.elf.rolln.ai/#news-title), 1440×900, 1280×720, and an extra 1024×768 check. [At 1280](/private/tmp/claude-501/manna-design/crop-home-1280.jpg) “Weekly All-Recovery Meeting” wraps over four lines while Christmas time exceeds the column by 44px. At 1440 the overrun is 35px. [At 1024](/private/tmp/claude-501/manna-design/events-overflow-1024.jpg) the page becomes 1,062px wide and both times clip. The recurring meeting alone still overruns.

Use the stacked menu treatment based on the event column’s width. Let the title take the first line and align the time with the dots below. Check with and without the seasonal event.

### D9 · Medium · Avoid implying a housing need from a front-desk photo

[Housing](https://manna.elf.rolln.ai/housing/), all sizes. The [390px opening](/private/tmp/claude-501/manna-design/housing-390.jpg) puts a recognizable woman filling in a form immediately above text about eviction and homelessness. The [photo inventory](photos.md) supports a Resource Center interaction only. Meanwhile [Resource Center](https://manna.elf.rolln.ai/resource-center/) opens on [empty seating](/private/tmp/claude-501/manna-design/resource-center-390.jpg).

Move the interaction to Resource Center. Use a verified housing image or a neutral exterior for Housing. Avoid associating a person with a sensitive service without source support.

### D10 · Medium · Keep faces in the laptop crops

[Volunteer](https://manna.elf.rolln.ai/volunteer/), [Culinary](https://manna.elf.rolln.ai/culinary-program/), and [Careers](https://manna.elf.rolln.ai/careers/), 1280×720 and 1440×900. The top edge cuts through the [standing volunteer’s eyes](/private/tmp/claude-501/manna-design/volunteer-1280.jpg), leaves [half the center student’s face](/private/tmp/claude-501/manna-design/culinary-program-1280.jpg), and clips [several staff heads](/private/tmp/claude-501/manna-design/careers-1280.jpg). The phone frames show more of the scene.

Raise the focal point per image or use a wider source crop at desktop ratios. Verify both desktop heights with eyes and smiles intact and keep the existing phone crops.

### D11 · Medium · Restore the bulk wishlist and the giving video

[Donate](https://manna.elf.rolln.ai/donate/), all sizes. Expand What to Donate. The [bulk-items link](/private/tmp/claude-501/manna-design/wishlist-390.jpg) goes to the [general list](https://www.amazon.com/hz/wishlist/ls/3CTU08L8HQD31). In the [original](https://www.mannasoupkitchen.org/donate), this exact sentence links to the [business list](https://www.amazon.com/hz/wishlist/ls/2C2ED5Z2NSRFG/ref=hz_ls_biz_ex). Both lists still appear farther down. The original also has a [YouTube video](https://www.youtube.com/watch?v=jgk1edDZi-4) missing from the [preview](/private/tmp/claude-501/manna-design/donate-390-full.jpg).

Bind the bulk link to the business list and test both links in context. Add a plain video link using Manna’s “Colorado Gives / Marissa Hunt / 92.9” caption. Update the handoff’s missing-URL note.

### D12 · Medium · Resolve conflicting pavilion hours

[Community Kitchen](https://manna.elf.rolln.ai/community-kitchen/#take-out) and [Take-Out Meals](https://manna.elf.rolln.ai/take-out-meals/), all sizes. Expand [“Where can I eat my take-out meal?”](/private/tmp/claude-501/manna-design/pavilion-faq-390.jpg). It gives the pavilion the window’s 9am opening. The [meal timetable](/private/tmp/claude-501/manna-design/pavilion-hours-390.jpg) gives 8am. Both versions occur in Manna’s crawl.

Use the explicit [pavilion schedule](crawl/body/take-out-meals.md) in one shared place, link to it from the FAQ, and record the discrepancy for Manna. Keep the accurate dining guidance without repeating the disputed comparison.

### D13 · Medium · Keep guest-chef instructions with their heading

[Culinary Program](https://manna.elf.rolln.ai/culinary-program/#history-title), 768, 390, and 320. In the [phone screenshot](/private/tmp/claude-501/manna-design/culinary-chef-390.jpg), the dessert photo is followed by the guest-chef H3 and email, then the History H2. Heading navigation and document order put History first. A reader sees a subsection before its parent.

Remove the positive order on the history copy at the stacking breakpoint, or make the guest-chef invitation its own section. Check that the photo, H2, history, and H3 appear in reading order.

### D14 · Medium · Keep newly written headings and availability claims out of Manna’s voice

[Contact](https://manna.elf.rolln.ai/contact/#who-title), [Home](https://manna.elf.rolln.ai/), [Resource Center](https://manna.elf.rolln.ai/resource-center/), and [Donate](https://manna.elf.rolln.ai/donate/#financial-title), all widths. [“Who to contact”](/private/tmp/claude-501/manna-design/phone-390.jpg) and [“Follow Manna”](/private/tmp/claude-501/manna-design/follow-390.jpg) are new section headings. The [source](crawl/body/contact.md) has “Contact” and “Connect With Us.” [“Same hours as the Food Market”](/private/tmp/claude-501/manna-design/service-390.jpg) reverses the source wording. Six [“available” tags](/private/tmp/claude-501/manna-design/housing-link-390.jpg) turn service descriptions into apparent status reports, including Housing while Rapid Rehousing is full. “Credit card fees and the HCTC” is a composed disclosure label.

Reuse the published headings, list the actual hours, and let the assistance descriptions stand without a repeated availability verdict. Use existing fee wording for the summary or document it as navigation text. Keep functional UI distinct from program copy.

### D15 · Low · Respect reduced motion on controls

[All headers](https://manna.elf.rolln.ai/), all widths. With reduced motion enabled, [Menu still rotates and fades](/private/tmp/claude-501/manna-design/transition-390.jpg) over 200ms. Buttons retain a 150ms hover lift. The leaders correctly stop. See the [transition log](/private/tmp/claude-501/manna-design/follow.log).

Gate these transitions and the lift on no motion preference. Keep the instantaneous open and closed icons.

### D16 · Low · Wrap long contact addresses cleanly

[Legacy Circle](https://manna.elf.rolln.ai/legacy-giving/#next-title) at 320 and [Contact](https://manna.elf.rolln.ai/contact/#who-title) at 390. The [director address](/private/tmp/claude-501/manna-design/estate-320.jpg) runs into the right edge, obscuring the final letter. [Two contacts](/private/tmp/claude-501/manna-design/phone-390.jpg) leave “om” and “m” alone. Axe could not resolve the former background. Ink on orange passes at 8.13:1.

Add a preferred break near the @ sign and a fallback wrap for long addresses. Retest the local wrapping change with the full domain and focus outline visible inside the gutter.

### D17 · Low · Tighten the home description and complete the share alternative

[Home](https://manna.elf.rolln.ai/) and all shared cards, all sizes. The [home metadata](/private/tmp/claude-501/manna-design/home-390.json) uses 190 characters against the brief’s 120 to 160 target. The [1200×630 image](https://manna.elf.rolln.ai/og.jpg) gives cost, hours, address, and phone, while the shared alt describes the photo and welcome only. Inner-page descriptions cannot supply those details consistently.

Keep the meal, time, and address in the first sentence and shorten the service list. Include the written access details in both image alternatives. Keep the welcome and clear faces in the artwork.

### D18 · Low · Restore the visual connection between gifts and outcomes on narrow screens

[Home](https://manna.elf.rolln.ai/#give-title) and [Donate](https://manna.elf.rolln.ai/donate/#gifts-title), 768, 390, and 320. The [desktop gift rows](/private/tmp/claude-501/manna-design/gift-mid-1440.jpg) complete the menu idea. At 860px and below the [gift leaders disappear](/private/tmp/claude-501/manna-design/gift-stack-390.jpg), while service leaders remain. The amounts are still legible.

Try a short run of dots after each amount with the outcome below, retaining the full text width. Keep the stack if a readable connection cannot be made without adding height or implying a missing price.

## Verification and copy

Reviewed the [noindexed demo](https://manna.elf.rolln.ai/) signed out in Chromium with Playwright. Responses were cached locally after first use to limit traffic. Phone and tablet sizes are emulated. No payments, form submissions, calls, or emails were made. The original site comparison used [desktop](/private/tmp/claude-501/manna-design/before-desktop.jpg) and [phone](/private/tmp/claude-501/manna-design/before-mobile.jpg) captures plus the live Culinary, Donate, and Events pages.

The [drawer](/private/tmp/claude-501/manna-design/drawer-768.jpg) contains 19 inner routes and Home. [Thank You](https://manna.elf.rolln.ai/thank-you/) completes the 21 content pages. All 21 returned 200. Both [/404](https://manna.elf.rolln.ai/404) and an [unknown route](https://manna.elf.rolln.ai/manna-review-missing/) ended on the branded HTTP 404 with four recovery links. The test set included all 22 layouts at each size.

| Viewport | First screens | Full pages in [route order](/private/tmp/claude-501/manna-design/paths.json) |
| --- | --- | --- |
| 1440×900 | [Desktop](/private/tmp/claude-501/manna-design/sheet-1440.jpg) | [1 to 11](/private/tmp/claude-501/manna-design/tall-1440-0.jpg), [12 to 22](/private/tmp/claude-501/manna-design/tall-1440-11.jpg) |
| 1280×720 | [Laptop](/private/tmp/claude-501/manna-design/sheet-1280.jpg) | [1 to 11](/private/tmp/claude-501/manna-design/tall-1280-0.jpg), [12 to 22](/private/tmp/claude-501/manna-design/tall-1280-11.jpg) |
| 768×1024 | [Tablet](/private/tmp/claude-501/manna-design/sheet-768.jpg) | [1 to 11](/private/tmp/claude-501/manna-design/tall-768-0.jpg), [12 to 22](/private/tmp/claude-501/manna-design/tall-768-11.jpg) |
| 390×844 | [Phone](/private/tmp/claude-501/manna-design/sheet-390.jpg) | [1 to 11](/private/tmp/claude-501/manna-design/tall-390-0.jpg), [12 to 22](/private/tmp/claude-501/manna-design/tall-390-11.jpg) |
| 320×640 | [Small phone](/private/tmp/claude-501/manna-design/sheet-320.jpg) | [1 to 11](/private/tmp/claude-501/manna-design/tall-320-0.jpg), [12 to 22](/private/tmp/claude-501/manna-design/tall-320-11.jpg) |

- **Accessibility.** Axe-core 4.14.1 reported zero violations in [110 default-state runs](/private/tmp/claude-501/manna-design/final.json), [44 expanded runs at 390 and 1440](/private/tmp/claude-501/manna-design/check.log), and the [open drawer at 320](/private/tmp/claude-501/manna-design/draweraxe.json). One incomplete contrast check is covered in D16. Sampled text pairs range from 6.40:1 for deep crimson on orange to 12.59:1 for cream on deep crimson. The manual focus exceptions are in D4. Skip moves past the header. Space opens [FAQs](/private/tmp/claude-501/manna-design/faq-390.jpg), [board bios](/private/tmp/claude-501/manna-design/board-390.jpg), and [staff bios](/private/tmp/claude-501/manna-design/staff-390.jpg). The preview has no local forms. Donate points to Manna’s campaign and Volunteer shows the pause with an email path for 2027.
- **Zoom and reflow.** [Actual Chromium tab zoom at 200%](/private/tmp/claude-501/manna-design/zoom.log) reduced 1280×720 to 640×360 CSS pixels. All 22 routes fit horizontally with disclosures closed and open. [Home at 200%](/private/tmp/claude-501/manna-design/home-zoom.jpg) needs vertical scrolling for the headline. D8 occurs at an intermediate width.
- **Motion.** First screens used normal motion. Full captures used reduced motion after scrolling and loading photos. The first [service leader](/private/tmp/claude-501/manna-design/motion-390-1.jpg) drew [six of 16 dots](/private/tmp/claude-501/manna-design/motion-390-2.jpg), then [all 16](/private/tmp/claude-501/manna-design/motion-390-3.jpg). Labels and values remained readable throughout. [Reduced motion](/private/tmp/claude-501/manna-design/reduced-390.jpg) shows complete leaders. Desktop gift clipping advanced from 100% through 61.1% to 0% on scroll. The [1440×1110 card window](/private/tmp/claude-501/manna-design/x-card-window.jpg) opens on the completed static hero line.
- **Search and sharing.** Each content page has a unique title and description, a matching canonical, one H1, and no skipped heading levels. OG and X titles, descriptions, images, and image alternatives agree. The custom [share image](/private/tmp/claude-501/manna-design/og.jpg) returned 200 at the declared dimensions. Every tested response for a page had both robots meta and header noindex and nofollow. All images decoded and carried alt text. Sponsor alternatives identify organizations. D9 and D10 concern context and crop.
- **Copy.** Compared rendered headings, rows, lists, body text, and expanded disclosures with all 21 [crawl bodies](crawl/body/) after normalizing punctuation and case. I checked [differences](/private/tmp/claude-501/manna-design/words.log) against the originals. The approved welcome is a shortened sentence from [Take-Out Meals](crawl/body/take-out-meals.md). The history, gift amounts, testimonials, and volunteer pause trace to Manna. I found no invented participant stories or new narrative claims beyond the status and wording issues above. The 404 explanation, the hidden Events empty state, footer demo disclosure, navigation labels, contact groupings, image descriptions, and several metadata summaries are authored text. For example, “No upcoming events are listed right now” is interface copy absent from the crawl. Keep such exceptions explicit.
- **Writing.** No em dashes or spaced en dashes surfaced in the reviewed site copy. No missing serial comma stood out in authored lists. Preserve Manna’s own exceptions, including “love, hope and compassion” in [Our Story](https://manna.elf.rolln.ai/our-story/) and the food list in [Community Kitchen](https://manna.elf.rolln.ai/community-kitchen/). The [suggested edits](suggested-edits.md) contradict one another about Board attributions. The rendered quotes use parentheses. Record that choice and the original punctuation for Manna.

## AI-slop audit

| Banned pattern | Result and evidence |
| --- | --- |
| Generic gradients or glowing blobs | Pass. Flat brand fields. The radial gradient draws individual dots only. |
| Frosted panels and default glass | Pass. Opaque bands replace the old glass. |
| Centered hero, icon trio, and CTA strip | Pass. Handoff, timetable, and real service sections. |
| Emoji or checkmark bullets | Pass. Lists and native disclosures. |
| Inter or system-only type | Pass. Baskervville and Nunito. |
| Sparkles, stars, and floating orbs | Pass. No decorative layer. |
| Stock marketing, invented copy, or dash-heavy prose | Local hit, D14. New headings and status labels. “Empower” in Culinary and the $1,000 line belongs to Manna. |
| Generic rounded cards, shadow grids, or starter chrome | Pass. Plain directories and a static sponsor grid serve lookup tasks. |
| Fake proof or abstract 3D art | Pass. Sourced figures and attributed quotes. |
| Unrelated animation | Pass for the menu. Control transitions are addressed in D15. |
| Tracked uppercase eyebrows | Pass. Sentence and title case. |
| Numbered circles or rings | Pass. Ordinary ordered steps in Legacy. |
| Equal text cards or recurring paired pills | Pass. Each main action has at most one solid treatment per block. |
| Quoted ledes | Pass. Quotations remain attributed within sections. |
| Wordy or unclear home | Pass for primary content. 323 words in main, 333 with desktop header, and 326 with phone header. The repeated 142-word footer brings all visible text to 475 and 468 respectively. The welcome and meal hours are clear immediately. |

Other required checks found consistent header clearance, visible titles for all five [garden history entries](https://manna.elf.rolln.ai/garden/#history-title), and no marquees, competing captions, crossfades, or accent marks that recolor text. Phone photos precede copy. The compressed event column, misleading image pairing, and mobile section order are covered above.

## Science-led check

| Rule | Assessment |
| --- | --- |
| 1. Lead with people | Met on [Home](https://manna.elf.rolln.ai/) and the share card. The smiling neighbor, server, and meal are visible together. Partial on inner pages. [Board](https://manna.elf.rolln.ai/board/) opens on an empty market, Resource Center on chairs, and both [Legacy](https://manna.elf.rolln.ai/legacy-giving/) and [Resilience](https://manna.elf.rolln.ai/resilience-housing-initiatives/) on campus aerials. Prefer relevant people where supported, with D9 taking priority. |
| 2. Concrete gift impact | Met. The $100 garden bed and $250 year of meals are Manna’s examples. |
| 3. Gift framing | Partial by brief. The required Donate label stays. Legacy uses gift language. |
| 4. Public sharing | Partial. Events invites sharing. [Thank You](https://manna.elf.rolln.ai/thank-you/) offers volunteering. No sourced post-gift share invitation. |
| 5. Precise figures | Met. The garden harvest keeps the year and “over 2,147 pounds.” |
| 6. Specific social proof | Met. [Supporters](https://manna.elf.rolln.ai/our-supporters/) names partners. The donor and anonymous Legacy quotes retain their attribution. |
| 7. Names | Not applicable to personalized confirmations. No personal data collected. |
| 8. Three related claims | Met. Welcome, when to come, and no cost address one need. |
| 9. Rounded controls and frames | Partial by concept. Rounded buttons and full-bleed photo edges. |
| 10. Handwritten thanks | Outside the preview. Functional type stays readable. |
| 11. Individual voice | Met in the first-person help offer. Organizational prose stays in Manna’s voice. |
| 12. Friction | Partial. 404 offers recovery and [Volunteer](https://manna.elf.rolln.ai/volunteer/) gives a contact during the pause. D5 covers calling. |
| 13. Statement headlines | Met on the lead. Questions are mainly sourced FAQs and section headings. |
| 14. Middle gift | Not applicable. No amount selector or recommendation on the preview. |
| 15. Eligibility and inclusion | Mostly met. [WAGEES](https://manna.elf.rolln.ai/wagees/) states referral limits, Housing marks Rapid Rehousing full, and Resource Center states proof requirements. See D9 and D14. |
| 16. Honest cost and renewal | Met for service pricing. Renewal choices belong to the external donor flow and were not tested. |
| 17. Words and pictures agree | Strong on Home and the card. Partial on Housing and cropped laptop headers, D9 and D10. |
| 18. State the gap | Met. “No one should have to face recovery alone” sits with the [weekly meeting](https://manna.elf.rolln.ai/events/#calendar-title). |

## Fixes

Fixed on December 25, 2026, by the build thread (Claude Opus 5.5) and a fix thread for page copy (Claude Opus 5.5), then rebuilt, checked, and redeployed. `pnpm check:browser` passes on all 22 routes at 1440, 1280, 768, 390, and 320 wide: no horizontal overflow, zero axe violations, the keyboard menu (including Shift+Tab from the first drawer link back to Menu), and date hiding.

| Finding | Status | What changed |
| --- | --- | --- |
| D1 (high) | Fixed | On short phones (640 px tall or less) the home photo drops to 2:1 and the band tightens, so the full address and the tappable phone sit on the first screen at 320×640. Take-Out Meals, Resource Center, the 404, and the retired-page notice now show the linked address and phone in the page head. The Food Market anchor states the market's hours. |
| D2 (high) | Fixed | All five culinary PDFs are re-hosted at their old `/s/` paths after a content check (public flyers; the only name is the Culinary Manager, whom Manna lists), linked beside their sections with Manna's headings, and added to `url-map.csv` as kept. The inquiry questionnaire stays an "Email the Culinary Manager" link (Squarespace forms can't move). |
| D3 (high) | Fixed | The Christmas Brunch is no longer listed: its delivery sign-up had no destination and its start time differed between Manna's pages. Next year's goes in through the CMS with its sign-up link. The date-hiding test now injects its own past event. |
| D4 (high) | Fixed | A two-tone focus ring on every element (dark line with a light halo on light grounds, the reverse on dark grounds), so it shows on cream, orange, deep crimson, and olive. The current-page underline is crimson. |
| D5 (medium) | Fixed | A menu row with a link is one anchor (label, dots, and word), with the label underlined at rest. Contact rows, VOMO rows, and the Housing Assistance row are whole-row links. Phone numbers in event text and on the 404 are `tel:` links. |
| D6 (medium) | Fixed | Past 2026 culinary sessions and the May garden registration block hide by date. The Culinary Manager email sits under the page title. "9 AM - 11 PM" stays verbatim and is in suggested edits. |
| D7 (medium) | Fixed | The Menu button now follows the phone Volunteer and Donate buttons in the DOM, so focus order runs from Menu straight into the drawer (checked by `check-browser`). |
| D8 (medium) | Fixed | The home events list stacks: title on its own line, dots and time below. No overrun at 1024, 1280, or 1440. |
| D9 (medium) | Fixed | Resource Center leads with the front-desk photo; Housing leads with the empty lounge and its "it takes a community" mural. |
| D10 (medium) | Fixed | New focal points on Culinary, Volunteer, and Careers keep faces whole at 1280×720 and 1440×900 (the seated volunteer's chin is slightly cropped at 1280). |
| D11 (medium) | Fixed | The bulk-items sentence links the business wishlist; the "Colorado Gives / Marissa Hunt / 92.9" video is a plain YouTube link. |
| D12 (medium) | Fixed | The pavilion FAQ links to the pavilion's hours on Take-Out Meals instead of restating them; the 8am vs 9am conflict is in suggested edits. |
| D13 (medium) | Fixed | Culinary's photo, History heading, and guest-chef subsection follow document order when stacked. |
| D14 (medium) | Fixed | Contact uses Manna's "Connect With Us"; the "available" tags are gone; the Resource Center row lists real hours; the HCTC disclosure uses Manna's own sentence and heading. |
| D15 (low) | Fixed | Button lift and Menu icon transitions are off under `prefers-reduced-motion: reduce`. |
| D16 (low) | Fixed | Emails break at the @ (`<wbr>`) with `overflow-wrap: anywhere` as a fallback; Legacy Circle no longer overflows at 320. |
| D17 (low) | Fixed | The home description is 150 characters and leads with the meal, time, and address. Both share-image alt texts now include the hours, cost, address, and phone shown on the card. |
| D18 (low) | Fixed | On narrow screens each gift keeps a run of dots after its amount, with the outcome below at full width. |

Deferred: none. The Christmas Brunch omission (D3) is a content decision for Manna, noted in `HANDOFF.md`.
