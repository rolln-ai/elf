# Independent design review: Pueblo Cooperative Care Center

Dec 4, 2026. Reviewer thread (Claude Fable 5.2), separate from the builder. Reviewed the live demo at https://cooperativecare.elf.rolln.ai/ on branch `t3/day-04-cooperativecare` at `9a938a8`, at 1440x900 and 390x844. Pages: [home](https://cooperativecare.elf.rolln.ai/), [/get-help/](https://cooperativecare.elf.rolln.ai/get-help/), [/give/](https://cooperativecare.elf.rolln.ai/give/), [/stories/](https://cooperativecare.elf.rolln.ai/stories/), [/about/](https://cooperativecare.elf.rolln.ai/about/), [/volunteer/](https://cooperativecare.elf.rolln.ai/volunteer/).

## Verdict

**Needs fixes before Haydn sees it.** The base is sound. The slab type, PCCC's own navy and aqua, and the hours sign are specific to this org, and the site has no gradients, glass, emoji, or pills. But it fails four of Haydn's Day 3 checks as built: the Colorado Gives Day angle is one line of 14px fine print, the stories index looks broken, the impact section is not big, and most cards are clickable only on their button. Items 1 to 6 below should be fixed first. None needs a redesign.

## How I checked

Screenshots are Playwright captures of the live site in an isolated context, device scale 1, saved in [review/](review/). Each page has `-first.jpg` (first screen) and `-full.jpg` (full page) at both widths. I used Playwright because the T3 preview tools cannot save a full-page capture. Measurements below (pixel positions, image sizes, hover changes) come from scripts run against the live DOM, not from the builder's notes. I did not open the Days 1 to 3 sites, so the "variety vs Days 1 to 3" check rests on the art direction doc and is not verified here.

## What holds up

- First screen on desktop ([home-desktop-first.jpg](review/home-desktop-first.jpg)). People, a sentence PCCC wrote, both CTAs in the header and the hero, and the hours, address, and phone without scrolling.
- The give section is a full-width field of PCCC's aqua with a working amount picker ([give-desktop-first.jpg](review/give-desktop-first.jpg)). It is the one section with real weight.
- Slop audit, measured: no gradients, no backdrop blur, no shadows, no emoji or arrow glyphs, one 6px radius, two typefaces, three weights. No eyebrows. No console errors, no horizontal overflow, every image has alt text, `noindex, nofollow` is set on all six pages.
- The video is click-to-load on youtube-nocookie and plays at 686x384.
- Focus rings are visible (3px navy, 3px offset). Motion is two first-paint eases and a rule that draws once. Nothing is tied to scroll.

## Issues, ranked

### 1. Colorado Gives Day is fine print, four days out

Colorado Gives Day is Tuesday Dec 8. The only mention on the whole site is "Colorado Gives Day is Tuesday, December 8." at 14px, in the grey note under the give button. It appears once on home at y=5517 of 9208 and once on /give/. See the give card in [home-desktop-full.jpg](review/home-desktop-full.jpg) and [give-desktop-first.jpg](review/give-desktop-first.jpg). The match ("New monthly gifts are matched up to $100") is the strongest reason to give this week and it sits mid-card at body size.

Fix:
- Put one dated line in the give card above the amount picker, at heading size in Besley. Suggested: "Colorado Gives Day is Tuesday, December 8. New monthly gifts are matched up to $100." Both facts are already confirmed in the build.
- Repeat it as the lede of the /give/ hero, replacing "Your support and contributions will enable us to meet our goals and improve conditions."
- Add the date to the home hero's Give button area as one plain line under the two buttons. No countdown, no banner.
- Keep the existing auto-hide after Dec 8.

### 2. The stories index reads as broken, and dates the org to 2019

[stories-desktop-full.jpg](review/stories-desktop-full.jpg), [stories-mobile-full.jpg](review/stories-mobile-full.jpg).

- 23 of 29 rows show a blank 200px square with "June 2019" in the corner. At a glance they are images that failed to load. Two tile colours (bordered ice, unbordered kraft) alternate with no rule a visitor could read.
- The first row a visitor sees is a blank tile.
- Every story is from 2018 or 2019, and each row prints the date twice. A donor reads that as an org that stopped posting seven years ago.
- Row titles are 46px. On a 29-row index that is shouting. On mobile they are 32px in a 224px column and break to five or six lines ("Rocky Mountain Realty Brings Easter Blessings").
- Five excerpts are cut mid-word with no ellipsis: "...toilet paper for distributio", "...worship service at Pueblo Coo", "...from the United States", "...personal hygiene suppl", "...starting in December, 2".

Fix:
- Sort the six photo stories to the top and show them as the existing three-up photo cards. List the 23 others below as a compact text list with no tile: date, title at 22px, one-line excerpt, button. A text row with no media is honest. A blank square is not.
- Rename the page heading from "Stories." to something that owns the age, for example "Stories from 2018 and 2019.", and drop the per-row full date in favour of the month and year once.
- Truncate excerpts at a word boundary and add an ellipsis, or use the first full sentence.
- Row titles to 26px desktop, 22px mobile.

### 3. Home story cards are blurry and misaligned

Bottom of [home-desktop-full.jpg](review/home-desktop-full.jpg). The three source photos are 200px wide (200x150, 200x266, 200x131) and are shown at 384x256, nearly double. They are visibly soft at 1x and worse on a retina screen. The cards also do not share a baseline. The dates sit at y=7483, 7497, and 7470, and the "Read the story" buttons at 7666, 7652, and 7680. Haydn's rule is shared edges and aligned buttons.

Fix:
- Make each card a column flex with the button pushed to the bottom (`margin-top: auto`) and the text block starting at the top. Remove whatever is centring the text block in its grid cell.
- Do not upscale. Either show the photos at 200px beside the text (the stories-page row layout), or cap the image at its natural width on a kraft mat so the card keeps its size.

### 4. The hero photo cuts a child's face off at the nose

[home-desktop-first.jpg](review/home-desktop-first.jpg), [home-mobile-first.jpg](review/home-mobile-first.jpg). The girl on the left is cropped above her mouth. It is the first face on the site. The file is 726px wide, so it is also soft.

Fix, in order of preference:
- Crop her out. Set the frame to the right two thirds of the file so it shows the centre girl, the boy with the box, and the girl in purple, all with whole heads. On desktop that means a narrower portrait frame with `object-position` near `85% 0`. On mobile, where the frame is 390x330, check that the centre girl's head still clears the top edge.
- If the crop leaves too little picture, swap the hero for the "Building a safer community" volunteer photo or the girl with the grocery sack, both of which have whole faces, and move this photo to a smaller slot.
- Still ask PCCC for the original.

### 5. The impact section is tidy, not big

[home-desktop-full.jpg](review/home-desktop-full.jpg), second screen. 53,975 is the headline number and it sits inside a 46px sentence on a white ground. The three lead figures are 88px, which is good, but the four below drop to 39px and the right half of the section beside the quote is empty. On mobile the three lead figures stack into 400px of rules and whitespace. This is the section Haydn asked to be confident, and it is the quietest block on the page.

There is also a line-break bug in the quote. It wraps as "more than a number" then "—it represents", with the dash stranded at the start of a line.

Fix:
- Set the section on navy `#155475` or the deep ink with white type, so it is the darkest block on the page.
- Pull 53,975 out of the sentence and set it alone at 140 to 160px desktop, 72px mobile, with "services to our community in 2025" as its label. Keep PCCC's sentence as the heading if wanted, without the number.
- Three lead figures in one row at 88px on desktop, and a single three-column row at about 34px on mobile instead of three stacked blocks.
- Put the waiting-room photo or the group photo in the empty right half beside the quote.
- Fix the dash with a non-breaking join (`number&#8288;—&#8288;it`) or keep PCCC's punctuation but wrap "number—it" in a `white-space: nowrap` span.

### 6. Cards are clickable only on the button

Measured on home. On the three doors, the photo and the title are not links and the card has `cursor: auto`. On story rows, the tile and the title are not links. On the eight service rows there is no button at all, only an underlined text link ("Food (Grocery Sacks): how to get it"), and the thumbnail is not a link. Text-link hover is a 1px to 2px underline change, which is hard to see.

Fix:
- Make the whole card the hit area for doors and story rows. Stretch the button's link over the card with a `::after` overlay so there is still one link per card for screen readers. Add a card hover: the 2px border goes aqua or the card lifts 2px with the button.
- Service rows on home get a real `.btn--plain` button, "How to get it", with the service name in a visually hidden span. Link the thumbnail too.
- Give text links a colour change on hover as well as the thicker underline.

### 7. Get help and Give open without a person

[get-help-desktop-first.jpg](review/get-help-desktop-first.jpg). The hero is text plus the hours card. Under the card is an empty area roughly 486x300. The page a person in need lands on has no face until the video, 2000px down.

[give-desktop-first.jpg](review/give-desktop-first.jpg). Text, three numbers, and a form. The only photo on the page is in the last section.

Fix:
- Get help: put the girl with the grocery sack or the waiting-room photo under the hours card in the right column, same width as the card.
- Give: move the mother-and-daughter photo (currently the last section) up beside the h1, or set it as a strip above the card on mobile. Note that file is 425px wide and is shown at 486px, so cap it at 425.

### 8. The header scrolls away, and the phone page is 17 screens long

The header is `position: relative` at both widths. Home is 9,208px on desktop and 14,882px at 390. After the first screen there is no Get help or Give button until the give section, and on a phone that is about eleven screens down.

Fix:
- Desktop: make the header sticky. It is 86px tall with a rule, which is fine as is.
- Phone: make only the Get help / Give a gift row sticky (about 60px), not the logo row.
- Shorten the phone page. The services list is the main cost: eight rows with a 120x60 thumbnail beside a 214px text column run about 4,000px ([home-mobile-full.jpg](review/home-mobile-full.jpg)). On phones, stack the thumbnail full width above the text at 16:9, cut the description to two lines, and let the button carry people to /get-help/.

### 9. Dead right columns and one repeated section shape

Nearly every section is a heading at x=120 that stops at about 60% width, with nothing to its right. Examples: the services heading, "We make a difference" and the kraft history block on home; "Pueblo Cooperative Care Center makes every effort..." on Get help; the roles heading on Volunteer. Sections are separated by the same 2px navy rule and alternate between three pale grounds, so the page has one rhythm from top to bottom.

Specific cases:
- About, history block ([about-desktop-full.jpg](review/about-desktop-full.jpg)). The group photo is 384px wide and floats in the right column level with the second paragraph, with empty kraft above and below it. Put it full width above the text as on home, or top-align it with the heading at column width.
- Home, history block on phones. The 66-person group photo shrinks to 350x124 and no face is readable. Give it a 4:3 crop on phones.
- Get help, "other help". A whole paragraph is set as a six-line 46px h2. Set a short heading ("Other help in Pueblo County.") and make PCCC's sentence the body.
- Volunteer ([volunteer-desktop-full.jpg](review/volunteer-desktop-full.jpg)). Eleven text-only roles in two columns with an orphan in the last row and no call to action after the list. Add "Call 719-543-7484" and "Email us" buttons under the list, and fill the orphan cell with them.
- About, impact. A fifth figure (6,902) sits alone in the last row. Use a three-plus-two layout or span it.

### 10. The video is half width and framed as a program description

[home-desktop-full.jpg](review/home-desktop-full.jpg), third screen. The poster is 690px wide, which is decent. But the heading beside it is "Nutrition On Wheels (NOW)." followed by eligibility text and a phone button, so a donor reads it as a service listing and skips it. The play button is a small white box in the corner. The video is not on /give/, where a client speaking in her own kitchen would do the most work.

Fix:
- Enlarge the play control to a 72px navy square centred on the poster, keep the "Play the video" label.
- Add the video to /give/ between the hero and the impact figures.
- On home, put the client's own words as the heading if PCCC has a quote from the video they approve. If not, keep the heading and move the eligibility paragraph to /get-help/ only.

### 11. Give card copy and behaviour

- "It is the amount we suggest." reads oddly. Suggested: "$50 a month is $600 over a year. Most monthly donors choose $50." only if PCCC can confirm it. Otherwise "Suggested amount." as a small label on the $50 button.
- With "One time" selected the card still says "New monthly gifts are matched up to $100 on Colorado Gives." directly above a button that says "Give $100". Hide the match line for one-time gifts, or reword to "Switch to monthly and your gift is matched up to $100."
- The button says "Give $50 monthly" but the link carries no amount (known open item). The label promises something the next page does not do. Change the label to "Continue to Colorado Gives" and show the choice above it as a summary line ("You chose $50 monthly. Enter the same on Colorado Gives.").
- The button opens Colorado Gives in the same tab. That is fine, but say so in the summary line.

### 12. Smaller items

- Story pages ([detail-story-page-desktop.jpg](review/detail-story-page-desktop.jpg)). "Blueprint To End Hunger" has no image, the five goals run together as one paragraph ("community.GOAL 2:"), and "EndTheHunger.org" is not a link. The right 45% of the page is empty.
- Hygiene Essentials thumbnail is a product shot on white, on a white page, so it has no edge. Put it on an ice or kraft mat.
- Footer links, phone links, and inline links are 22px tall on phones. Give them 44px of tap height with padding.
- "Give food, clothing or hygiene supplies" wraps to two lines inside its button at 390. Shorten to "Give food or supplies" on phones.
- Get help body text says "We recommended that you explore...". That is PCCC's typo. Flag it for PCCC, do not silently fix.
- On desktop the sign overlaps the hero photo and covers the left girl's hand and bag. It works, but after the crop in item 4 check it still lands on clothing and not a face.
- The preview bar, header, and footer are fine. The mobile menu is fine ([detail-mobile-menu.jpg](review/detail-mobile-menu.jpg)), 51px rows.

## The 16-point slop list

| Item | Result |
| --- | --- |
| Gradients, glass, blobs, sparkles, emoji | None. Measured, not eyeballed. |
| Centred hero over three icon cards | Partial. The hero is a left-set split, but it sits directly over three equal cards. The photos keep it out of template territory. |
| Pills and capsules | None. One 6px radius. |
| Arrows or glyphs on every row | None. |
| Eyebrow kickers | None. |
| Tone-on-tone cards | The 23 ice and kraft story tiles (item 2). Otherwise no. |
| One weight doing everything | No. 400, 600 and 700 across a slab and a sans. |
| Nested containers | No. |
| Dead columns | Yes, throughout (items 7 and 9). |
| Generic template sections | Partly. The sign, the aqua give field, and the hours block are specific. Services, stories, roles, and history all share one "heading left, list below" shape. |

## Haydn's Day 3 checks

| Check | Result |
| --- | --- |
| CTA in header and hero | Pass on first screen. Fails after scrolling because the header is not sticky (item 8). |
| Every card clearly clickable, button, and hover | Fail. Buttons exist on doors and stories, but only the button is a link, and service rows have text links (item 6). |
| Consistent grid alignment | Mostly pass. The left edge at 120px holds everywhere and door buttons align. Home story cards fail (item 3). |
| Every media row has an image or branded tile | Technically pass, but the blank tiles look broken (item 2). |
| Big, confident impact section | Fail (item 5). |
| Purposeful motion | Pass. |
| Video prominent | Partial (item 10). |
| Colorado Gives Day angle | Fail (item 1). |
| Lead with people | Pass on home, About, and Volunteer. Fail on Get help and Give (item 7). |
| Variety vs Days 1 to 3 | Not verified in this review. |
| "Well organized non-profit I should help" | Organized, yes. The "I should help" part is weak until items 1, 5, and 10 land. |

## Small, safe fix list

Not implemented. Each is a CSS or copy change with no content risk.

1. Story cards on home: column flex, button at the bottom, text block top-aligned.
2. Excerpt truncation at a word boundary with an ellipsis.
3. Stories row title size 46px to 26px, and 32px to 22px on phones.
4. `white-space: nowrap` on "number—it" in the impact quote.
5. Sticky header on desktop, sticky CTA row on phones.
6. Whole-card link overlay and card hover on doors and story rows.
7. Hide the match line when "One time" is selected.
8. Hero `object-position` and frame width so the cut-off girl is out of frame.
9. Get help "other help" block: short h2, PCCC's sentence as body text.
10. About history photo: top-align with the heading or go full width.
11. 44px tap height on footer and inline links at phone width.
12. Shorter label for the goods button at 390.
13. Link "EndTheHunger.org" and break the five goals into a list on the Blueprint story.
14. Kraft or ice mat behind the Hygiene Essentials thumbnail.

Needs a decision from the manager or Haydn before building: the Colorado Gives Day treatment (item 1), the stories index split (item 2), the dark impact section (item 5), the hero photo swap if the crop is too tight (item 4), and the give button relabel (item 11).
