# Pull Up a Chair

The assigned photo shows parents around a Parent Café table, so this concept treats that table as the place where The Matthews House does its work. Every program below the hero takes another seat at the same shared grid, with the same column lines, the same rounded table edge, and one clear action, because the site says nobody has to figure it out alone.

## First screen and top actions

The solid button is **Donate**, in deep navy in the header and in orange with dark text inside dark panels. A December donor needs one unmistakable action, and a solid fill carries that job in every block. **Get help** is a bordered pill in the header that jumps to The Landing panel, and on a phone the number itself stays fixed in a bottom dock at every scroll position, so a person in crisis never has to open a menu or scroll back. **Volunteer** is a text link, as briefed. The crisis panel uses olive with dark text, a large tap-to-call number, and the words "Free. Confidential. Available right now," so it reads as a person picking up, not as an alarm. It includes "Please call for an updated shelter schedule."

The headline is the assigned option 5, cut at their dash: "Meeting you where you are, helping you stabilize, and supporting you as you build what comes next." The lead photo is the assigned `parent-cafe-table.jpg`, shown first with the copy below it on solid deep navy, so no text ever sits over a face.

## Type

Fraunces (600 and 700) for display, Public Sans for text, both from Google Fonts. Fraunces is a soft, warm serif with real character in its curves, so it keeps the spirit of their Georgia headings and their book-serif wordmark without looking like a default. Public Sans is plain, sturdy, and highly legible at 18 to 20 px, which matters for a parent reading on a phone at night. Body text is 19 px on desktop and 18 px on phones, with 1.65 line height and a measure near 68 characters.

## Palette, role tokens, and contrast

- `--paper` `#F2EEDC`: page ground.
- `--paper2` `#FBF8F0`: header, footer, and the small side panel.
- `--ink` `#152C3F`: dark panels, headings, borders, and the solid Donate button.
- `--navy` `#324D62`: the quote band and button hover.
- `--olive` `#B4B500`: fill only, for the crisis panel, the headline underline, and the phone call button. It always carries dark text.
- `--orange` `#F25C05`: fill only, for Donate inside dark panels and the phone dock. It always carries `#121212` text.
- `--ink2` `#121212`: body text on light grounds and text on olive and orange fills.
- Sage `#688773` and yellow `#FACA47` are held in reserve. Sage appears in no text role here because white on sage fails, and yellow is only a hover fill with dark text.

Contrast pairs checked against brief section 6:

- White on deep navy `#152C3F`: 14.34 to 1, passes AA.
- White on navy `#324D62`: 8.85 to 1, passes AA.
- `#121212` on cream `#F2EEDC`: 16.09 to 1, passes AA.
- `#121212` on olive `#B4B500`: 8.52 to 1, passes AA.
- `#121212` on orange `#F25C05`: 5.63 to 1, passes AA for normal text.
- `#121212` on yellow `#FACA47`: 12.14 to 1, passes AA.
- Deep navy links on cream: 12.32 to 1, passes AA.

White is never set on orange, olive, sage, or yellow.

## Layout and grid

One container at 1240 px with the same side padding, and one 12-column grid for every section. The hero photo and its navy panel share the full grid width and meet with no gap, like a tabletop and its edge. Program rows alternate photo and text across the same column lines (5 and 7, then 7 and 5, then 6 and 6), so nothing stair-steps at arbitrary insets. Section heads sit on a heavy top rule in deep navy, the table edge, and each head is followed closely by its content, so no heading floats over an empty column. Photos are shown near their native size: the 1000 px lead photo fills the container width at a cropped height, the 500 px program photos sit in 5-column frames, and nothing small is stretched full-bleed. Tap targets are at least 48 px. The grid was checked at 1440, 1024, 768, and 390 px.

## Motion

One motion only. Photos settle: each image starts at 1.07 scale inside its clipped frame and eases to 1.0 as it enters the viewport, the way someone settles into a chair. It is CSS only, using `animation-timeline: view()` set in its own declaration after the `animation` shorthand, inside `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with `overflow: clip` on the frames. Text never moves, and the crisis number never moves. With reduced motion, or in a browser without scroll-driven animations, the page is complete and still.

## Words and numbers

Visible text above the footer contact block is about 410 words. Headings are the org's own: "A safe place to land," "We're Here For You," program names, "The Way We Help," "Ways to give," and "Volunteer With The Matthews House." Numbers sit in sentences, from the 2025 annual report (3,600+ people, 303 youth and young adults, 835 families, and 218 volunteers) and from the About page (121 young people in The Landing's first year). Gift levels keep their "could" wording from the end-of-year page. The tax credit line says "may qualify" and links their tax credit page. The quote "Guess what? I have a bed tonight." stands beside a made bed at The Landing, with no face, as briefed.

## Photos used

All from `sites/matthewshouse/docs/photos/`, copied into `assets/` as WebP near native width: `parent-cafe-table.jpg` (lead), `youth-band-outdoors.jpg`, `life-skills-cooking-class.jpg`, `landing-interior-006.jpg` (dining, for Housing), `landing-interior-102.jpg` (bedroom, beside the quote), and `starbucks-volunteers.jpg`. The header mark is `brand/logo-tree-icon.png`, set beside the name in Fraunces so the wordmark stays legible at header size. Nobody is named, and no photo is captioned as a client, a shelter resident, or a storyteller. Alt text follows the site's own alt text where it gave one.

## Inner pages

- **Get help and The Landing:** the olive panel becomes the page head, with the 24/7 number first, then the shelter's own list of what is here (bed, meals, showers, clothing, case management) beside the interior photos, and the map as a link.
- **Youth & Young Adult Programs:** Connect Up and Experiential Education as two large seats at the table, each with its small program photo at native size and the referral link.
- **Parent & Caregiver Programs:** Parent Café leads with the table photo again, then SafeCare, Family to Family, and navigation, each with its own referral path.
- **Housing:** Rapid Rehousing, vouchers, and navigation as plain headed sections, with the dining and bedroom photos kept people-free.
- **About Us and the story:** the 2005 and 2006 founding story in Fraunces at large size, staff head shots only where the site names them, and the logo story told with the tree icon small, never as a page motif.
- **Our Work and the annual report:** numbers stay in sentences with the year named, and the S.M. and JJ stories keep initials only, with no face beside them.
- **Volunteer:** the volunteer photo, the InitLive positions link as the one solid button, and the board form as a text link.
- **Ways to give and the tax credit:** gift "could" sentences, the Qgiv Donate button, and the tax credit with "may qualify" and their form linked, never rebuilt as a table here.
- **Business Membership:** tiers as a plain list on navy, with the hard-hat tour photo.
- **Events:** a quiet list page that can honestly say there are no upcoming events, with Parent Café series linked.
- **Blog:** Fraunces headlines, dated plainly, no stock thumbnails.
- **Contact and locations:** the footer block becomes the page, every phone a `tel:` link, and the conflicting hours resolved with staff before any are printed.

## Judgment calls and suggested edits

- The House hours conflict between the contact and shelter pages, including a "12 am" that is surely a typo, so this page prints no hours for The House and gives its phone instead. The Landing prints "Please call for an updated shelter schedule" rather than choosing between "24 hours a day, 7 days a week" and the drop-in hours.
- Suggested edits for the org, not fixed here: "Is the shelter be open 24/7?" on the shelter FAQ, "The Matthew House" on the tax credit page, and the stray "**" in the home page access sentence.
- The footer carries four locations but not drop-in hours, for the reason above. The 990 is not linked, per the Day 20 lesson.
- The end-of-year campaign name, total, and countdown are omitted, per the brief. Gift amounts are kept because a December donor needs them, with "could" intact.
