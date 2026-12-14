# Side by Side

## The idea

The page opens like the book in the logo, with words and photos sitting side by side across a stitched center seam, because here every student learns with a teacher or tutor right beside them. Each section is one open spread on that seam, and the two towns close the page the same way, Durango on one side and Cortez on the other.

The logo's three figures hold their arms open like the pages of a book, and the org's own photos keep showing the same arrangement: a graduate arm in arm with her tutor, a tutor leaning in beside a student at a laptop, and students and teachers at the same long tables. The concept takes that arrangement literally instead of decorating a template with it. It is not notebook paper, a chalkboard, a path of steps, or a spelling bee, and it borrows no motion or layout from Days 8 to 13.

## Type

- Display: Figtree (Google Fonts), a warm humanist sans with the same open, rounded letterforms as the logo wordmark, set at weight 800 and 900. It carries the headline, section heads, buttons, and phone numbers.
- Body: Atkinson Hyperlegible (Google Fonts), chosen for readers of English as a second language. Its letterforms keep apart the shapes new readers mix up (for example l, 1, and I), and it stays clear at large sizes on older phones. Body text is 20 px on desktop and 18 px on phones, with 1.65 line height and a measure of about 65 characters.
- Headline (the org's own home page lines, joined): "Study for the GED exam to earn your diploma. Improve your English language skills with our caring teachers." It says both core programs in the first screen because a visitor should not have to choose a door before learning that classes are free.

## Palette

Role tokens, so one color has one job:

| Token | Value | Job |
| --- | --- | --- |
| `--paper` | `#FFFDF8` | Page ground |
| `--plum` | `#4A2048` | Ink, headings, the solid Register button, the Donate panel, and the footer |
| `--teal` | `#00819C` | Secondary solid buttons (GED classes, English classes) |
| `--teal-text` | `#006B82` | Text links and attributions (a darker step of the brand teal for small text) |
| `--orange` | `#EE7C29` | Photo rules, focus outlines, and the Donate button fill |
| `--lime` | `#A0CE4E` | Header rule, Donate figures on plum, and the closing photo rule |
| `--olive` | `#8C952D` | The stitched seam only (a large decorative mark, never text) |
| `--wash-plum`, `--wash-teal` | `#F3EAF6`, `#E8F4F2` | Alternating section grounds |

Contrast pairs used, checked with a local script against WCAG AA (4.5:1 text, 3:1 large and UI):

- Plum `#4A2048` on paper: 12.98:1. White on plum: 13.2:1.
- White on teal `#00819C` (buttons, bold 17 px and up): 4.55:1. Passes AA, and button text is large and bold.
- Teal-text `#006B82` on paper: 6.03:1, and on white: 6.13:1.
- Plum on orange `#EE7C29` (Donate button): 4.74:1. Plum on lime `#A0CE4E`: 7.18:1.
- Plum on wash-plum: 11.26:1. Plum on wash-teal: 11.72:1.
- Lime figures on plum in the Donate panel are large display numerals (inherited ratio about 7:1 against plum at that size and weight), and all panel body text is white on plum at 13.2:1.
- Orange and lime never carry white or small text, per brief section 6. Olive never carries text.

Focus states are a 3 px orange outline on light grounds and lime on plum grounds, always visible on `:focus-visible`. The CSS also keeps a forced-colors fallback for buttons and the seam.

## Layout and grid

- One container (1240 px max, 24 px side padding, and 20 px on phones) and one 12-column grid (`repeat(12, minmax(0, 1fr))`, 24 px gutters) for every section, including the header content, the program list, the Donate panel, the two towns, and the footer. Photos, text, and color panels all end on the same column lines at 1440, 1024, 768, and 390.
- A spread places its photo in columns 1 to 6 and its text in columns 7 to 12, or the reverse. The stitched seam (a 4 px dashed olive rule) sits in the gutter between columns 6 and 7. There are no offset patches and no half-empty boxes: photo columns use fixed aspect ratios with focal points, and text columns are vertically centered to their own content.
- Section spacing is `clamp(4rem, 8vw, 6.5rem)` throughout, with section heads at up to 2.7 rem, so the middle and end of the page keep the first screen's scale (the Day 13 lesson).
- At 900 px and below, spreads stack with the photo first and the copy below it on the section ground. No text ever sits over a photo, so no face carries type at any width.
- The program list (BOOST, citizenship, Community Education, and Pearson VUE) is a ruled list on the same grid, with each name in columns 1 to 5 and its line in columns 6 to 12. It is deliberately not a row of equal cards, which is what the current site does.
- The sticky header holds one solid plum button, Register for classes, with Donate as a text link beside it. On phones the same row stays in the sticky header, Register first, with Donate and En español as text links beside it. Register is the solid button because most visitors are students, and Donate still appears at the top, in its own panel, and in the footer. Volunteer is the fourth block on the page, after the two class blocks.
- Both phone numbers are large tappable links in the hero and again, larger, in the two town panels. Tap targets are at least 48 px.
- Visible words in `<main>`: 447, counted from the rendered page.

## Motion

One motion, invented for this idea: as a spread enters the screen, its photo opens from the seam, the way the logo's pages open. A photo left of the seam reveals from its right edge, and a photo right of the seam reveals from its left edge, so every picture unfolds out of the center fold. Only photos move. Words never shift while someone reads them.

- CSS only, with `animation-timeline: view()` set in its own declaration after the animation longhands, and `overflow: clip` (never `hidden`) on `html` and `body` so the timeline cannot freeze.
- Everything sits behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`. With reduced motion, or in a browser without scroll-driven animations, the page is complete and static, with every photo fully shown. The full-page screenshots were taken that way.
- The only JavaScript is a 17-line mobile menu toggle with `aria-expanded`. The page works without it, apart from opening that menu.

## Inner pages

The full build keeps the same container, grid, seam, type, and header on every page, and holds inner pages to the home page's scale.

- Register: one spread per town (photo of the room, then how to register in person, orientation, and the two assessments), with the phone number as the primary button's companion text link. No form until the org replaces the dead JotForms.
- GED/HSE: text left, a graduate portrait right, with the four subjects, class times for both towns, exam fees with the corrected total, and scholarship lines as a ruled list on the grid, not tiles.
- ESL and the Spanish page: mirror pages on the same spread, English left and Spanish right in spirit, each with its own class times labeled in both languages and a persistent language link in the header. Spanish copy comes from the org's own Spanish page, reviewed by a Spanish speaker before launch.
- BOOST and Community Education: program-list pages that reuse the home page's ruled rows at full scale, with one photo spread each from the org's own files.
- Volunteer: the tutor spread at full size, the volunteer's own caption and quote kept together, and one solid button to the volunteer contact.
- Donate: the plum panel becomes the page ground, with the full "How Your Support Helps" list and one payment path, once the org picks one of its three tools.
- Stories: the blog index as a list of spreads, one named story and its own photo per row, so a quote and a face always belong to the same person.
- About and Staff: the mission as a short statement block, then the 2025 team photo full width on the grid, with headshots listed in ruled rows.
- Contact: the two town panels at full size, with the Cortez address added back once the org confirms which of its two addresses is right.

## Photos used

All from `sites/durangoadulted/docs/photos/`, copied into `assets/` as WebP (quality 78), 764 KB total for the folder before screenshots. No stock files, no unverified file, and no jail-classroom photos.

- `graduate-in-cap-with-tutor.jpg` (hero): a graduate arm in arm with her volunteer tutor. The side-by-side idea in one frame, and the clearest faces for a phone first screen. Cropped by aspect ratio with the focal point on their faces.
- `graduate-trevor-diploma.jpg` (GED): shown with Trevor Gallegos's own words from his own story, attributed as the org does.
- `esl-classroom-flags-teacher.jpg` (ESL): the real room, with woven textiles over the whiteboard of pronunciation pairs. Used at column width, not stretched full-bleed.
- `volunteer-tutor-with-ged-student.jpg` (Volunteer): small (715 px), so it stays at its natural column size, with Jacob Coellen's quote and the org's own caption naming both sitters.
- `taqueria-food-truck-owners.jpg` (story): Yolanda Flores with her food truck, with her own words and her name.
- `new-citizens-with-certificates.jpg` (Donate): a wide band at 21:9 with the focal point kept on the group, copy below it on plum.
- `esl-students-outdoors-cheering.jpg` (closing): at container width, which its 1205 px width supports without softness.

The logo mark (`assets/logo-mark.svg`) is redrawn as SVG from the org's PNG, keeping its shapes and colors, because the supplied rasters are too small for a crisp header. The wordmark beside it is live text in Figtree.

## Judgment calls and suggested edits

- Register is the solid header button and Donate is the text link, for the reason above. Both phone numbers sit in the hero because registration is in person and by phone.
- The hero headline joins the home page's first two lines. It names both free programs instead of asking a visitor to pick one first.
- The GED heading reads "Earn your high school equivalency diploma," assembled from the org's own term "high school equivalency (HSE) diplomas." The live GED page says "high equivalency diploma," which the org may want to correct everywhere.
- Quotes are shortened only by cutting whole sentences, and each named quote sits with that person's own photo (Trevor, Jacob, and Yolanda). Catalina Martinez's and Pamela Fortune's quotes were left out rather than set beside a group photo that could be mistaken for them.
- Cortez gets a phone number and no street address, because the site gives two different Cortez addresses. The org should confirm one.
- Donate figures are the donate page's own ($50, $100, and $160). The GED page's exam math ($43.50 four times, shown as $150.00) does not add up, and the $160 figure should be reconciled with it.
- Class times follow the English pages (Tuesday to Thursday). The Spanish page says Monday to Thursday, and the org should confirm the days before launch.
- The footer mission keeps the org's punctuation from `/our-mission/`, including its missing serial comma, because it is presented as their statement. The home page's run-on version was not used.
- Spellebration appears once, as a text link in the Donate panel with its January 29 date, and never as a registration button, which is the current site's most harmful mix-up.
- Suggested additions for the real build, not invented here: a working registration request form to replace the two dead JotForms, one donate tool instead of three, and alt text on the org's own site photos.
