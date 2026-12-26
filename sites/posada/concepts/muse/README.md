# Point the Way

A homepage concept for Posada in Pueblo, Colorado. Concept key: `muse`. Model: Muse Wonder Full 1.0.

## The idea

Posada helps people find the right help in person, at an office, at a shelter, and at tables in a park, so this page works like a printed fair program that points each visitor to housing, case management, and ways to give. The lead photograph shows that work directly, and every section below it keeps the same plain job: name the help, say who it is for, and give one clear next step.

The program idea comes from Posada's own Petra McCulley Memorial Take Care Fair and Picnic, a free day with haircuts, food, immunizations, legal support, and family activities, and from case management that helps people set goals, get identification, and reach benefits. It uses no house shapes, no numbered steps, no timeline, and no journey line. The pointing stays in the photograph and in short directional rules under headings, never in a drawn path.

## Type

- **Display: Schibsted Grotesk, Black 900** (assigned). It is a compact, newsy grotesk that sets tight and large without turning soft. Headlines use `clamp()` with both width and height terms, for example `clamp(2.35rem, 3.4vw + 1.9vh, 4.3rem)` for the hero, so the headline and the lead photo both fit on 1440 by 900 and 1280 by 720 laptops. Headings keep `overflow-wrap: normal`, so no word breaks in the middle.
- **Text: Lato, 400, 700, and 900.** Lato is Posada's own text face, so keeping it holds a thread to the current site while the display face changes the voice. It stays warm and legible at 19px on desktop and 18px on phones, with a 1.6 line height. The pairing works because Schibsted carries the shout and Lato carries the sentence, and neither one tries to do both jobs.
- Both faces load from Google Fonts. If fonts fail, the fallbacks are Helvetica Neue, Arial, and sans-serif, and the layout still holds.

## Palette

Posada's brand colors only, each with one job.

| Token | Hex | Job |
| --- | --- | --- |
| `--slate` | `#7A94A4` | First-screen field, header ground, and hero panel ground |
| `--near-black` | `#1E1E1E` | Text on slate and on terracotta |
| `--green` | `#00563F` | Mission ground, footer ground, headings on cream, and the call button |
| `--rust` | `#8B3E26` | Donate text, direction rules, and the Ways to Donate ground |
| `--terracotta` | `#C27B5D` | Housing ground only, always with near-black text |
| `--cream` | `#FAF3E9` | Page ground, logo chip ground, and text on green and on rust |
| `--ink` | `#2B2B2B` | Body text on cream |
| `--white` | `#FFFFFF` | Header Donate button ground |

Checked contrast pairs (WCAG ratio, computed from the hex values):

- Near-black on slate: 5.24 to 1 (header text, nav, and hero text)
- Rust on white: 7.46 to 1 (header Donate button text)
- White button edge on slate: 3.18 to 1 (button boundary only, passes the 3 to 1 UI minimum)
- Cream on green: 7.93 to 1 (mission text and footer text)
- White on green: 8.74 to 1 (call button text)
- Ink on cream: 12.85 to 1 (body text)
- Green on cream: 7.93 to 1 (section headings, program names, and text links)
- Near-black on terracotta: 4.99 to 1 (housing text)
- Cream on rust: 6.77 to 1 (Ways to Donate text)
- Rust on cream: 6.77 to 1 (Ways to Donate button text and direction rules)

White text never sits on slate or on terracotta, and slate and terracotta never set small text on cream. Buttons are fully rounded pills, while photos and panels stay square, so the page never gets one radius on everything.

## Layout and grid

One container (`1240px` maximum) and one 12-column grid hold every section at desktop, tablet, and phone widths. Nothing sits on its own inset.

- **Header on slate.** The color logo sits on a cream chip so its tagline stays legible. The help line, Volunteer, and Donate sit at the top without a menu on desktop and on phones. Page links wrap in a plain row below, with 48px targets.
- **Hero, overlap structure (assigned).** The lead photo spans the full container. A solid slate panel with a rust top edge overlaps the photo's lower edge on the right, away from faces, and holds the headline and one supporting sentence. On phones the photo comes first and the slate panel sits below it, so no text covers a face.
- **Our Mission on green.** The heading sits beside its text on wide screens and above it on narrow screens.
- **Programs as a directory.** Four full-width rows with thick green rules, program names in display type, and one short description each. No equal cards and no numbers.
- **Services and Community Events.** Case management text beside a haircut photo, then the fair name, its own description, and a wide grill photo. The fair carries no date.
- **Housing on terracotta.** Three unequal photos (apartments, a renovated kitchen, and a senior lawn), then Our Communities as a two-column text list framed by two rules. No eight-card grid.
- **Ways to Donate on rust.** One Donate button, one tax credit sentence, volunteer skills in prose, and a staff group photo.
- **Who We Are and help close.** A quiet two-sentence block low on the page, then the housing support heading with one call button.

Visible homepage text is 449 words, not counting the skip link and footer contact details. Every number sits inside a sentence. Section headings use Posada's own words.

## Motion

Two CSS scroll-driven motions, both invented for this program idea and both static by default.

1. **Canopy lift.** Each photo below the hero starts covered by a solid brand-color sheet that slides up as the photo enters the screen, like lifting a tent flap to see who is at the table. It uses `animation-timeline: view()` with an entry range, in its own declaration after the `animation` shorthand. Ancestors use `overflow: clip`, never `overflow: hidden`. Mid-scroll, the photo is simply part covered and part shown, so no state looks broken.
2. **Direction rule.** The thick rust rule under each section heading grows from the left as the heading enters, echoing the pointing arm in the lead photo without drawing a path. Mid-scroll it is a shorter rule, never a stray shape.

Both motions sit inside `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`. With reduced motion, or without timeline support, covers stay hidden, rules stay full width, and the page is complete and still. No motion moves text that someone is trying to read. The hero has no scroll motion at all.

## Inner pages

The same container, grid, type scale, and color jobs carry every inner page. Each page keeps Donate, the call line, and Volunteer at the top, opens with its Posada heading in Schibsted at the same scale, and holds body text to a readable measure.

- **Programs.** The homepage directory becomes four full entries with room for eligibility, referrals, and shelter features from Posada's own text. Elko, Norman House, Rapid Rehousing, and Permanent Supportive Housing each keep a name, a short overview, and plain lists, with no flip cards.
- **Services.** Case management keeps its four helps as readable text, and each community event gets its name, its own description, and one photo. Past event dates stay off, and current dates, once Posada confirms them, sit in the entry as text.
- **Housing and its communities.** The four kinds of housing become four text sections, and each community becomes a directory entry with its photo, its unit count, its year, and its upgrade notes as prose. Castle Royal 65 to 71 and 73 to 79 stay as two entries with one shared history, written once.
- **About Us and History.** Mission, vision, approach, and history keep Posada's words in the split-head layout. Years read as paragraph leads, never as a drawn timeline.
- **Our Team.** Staff and board entries pair each portrait with its name, its role, and its bio as text, mapped from the current page order. No headshots appear on the homepage.
- **Annual Reports.** A plain year list linking to Posada's own PDF files, with no re-hosting until each file has been read in full.
- **Get Involved.** Donation items become four readable lists (cleaning supplies, household items, personal care items, and pantry items), volunteer skills stay in prose, and the tax credit keeps its dollar thresholds, its contact, and its state link together.
- **Donate.** One Colorado Gives button, the Combined Federal Campaign line, donation questions with the phone number, and the tax credit summary. No embedded form on the concept host.
- **Contact.** Address, phone, and hours come before any form, and the form links or posts only on Posada's own domain in a full build.

## Photos used

All photos come from `sites/posada/docs/photos/`. Copies in `assets/` are WebP at quality 82, 1900px maximum for wide photos, with small source files kept at native size. The whole concept folder stays near 1.3 MB before screenshots. Nobody is named, no caption assigns a role, and no text sits over a face.

| Asset | Source file | Where it sits |
| --- | --- | --- |
| `fair-pointing-the-way.webp` | `fair-pointing-the-way.jpg` | Hero (assigned lead photo) |
| `fair-haircut-under-trees.webp` | `fair-haircut-under-trees.jpg` | Comprehensive Case Management |
| `fair-grill-crew.webp` | `fair-grill-crew.jpg` | Community Events |
| `rio-sacramento-apartments.webp` | `rio-sacramento-apartments.jpg` | Housing |
| `renovated-kitchen.webp` | `renovated-kitchen.jpg` | Housing |
| `sunset-senior-lawn-gazebo.webp` | `sunset-senior-lawn-gazebo.jpg` | Housing |
| `staff-group-holding-bowls.webp` | `staff-group-holding-bowls.jpg` | Ways to Donate |
| `logo-horizontal-color.png` | `brand/logo-horizontal-color.png` | Header, trimmed and shown on cream |

Alt text describes only what each photo shows. The memorial dove photos, children's close portraits, and other keys' lead photos do not appear.

## Judgment calls

- **Program descriptions read as directory lines.** To hold the homepage near 450 words, each program keeps its defining facts in one tightened sentence built from Posada's own phrases. Full overviews belong on the Programs page.
- **Castle Royal reads as one homepage line.** The brief counts eight communities because Castle Royal has two buildings. The homepage lists seven names with "Two buildings (2021)" so the repeated live-site text never shows twice. Inner pages split the two addresses.
- **The logo file was trimmed.** The source PNG carries large transparent padding, so the copy trims that padding and sits on a cream chip. The mark itself is untouched and never animated.
- **The staff photo was cropped 5 percent on each edge.** The source file has a rounded-corner mask baked in. The crop removes the dark corners and changes nothing else.
- **Body ink is slightly darker than the sampled brand ink.** The CSS uses `#2B2B2B` in place of `#3A3A3A` for extra contrast headroom on cream. Every other color matches the brief exactly.
- **Navigation wraps instead of hiding behind a menu button.** Six short links fit at every width, so keyboard order matches visual order and no drawer state can trap focus.

## Suggested edits for Posada

Nothing below was silently fixed in quoted text.

- Office hours conflict: the footer says Monday to Friday, 9 a.m. to 1 p.m., while the Donate page says 8 a.m. to 4 p.m. for donation questions. This concept uses the footer hours.
- The Get Involved page calls the credit the "Colorado unhoused Contribution Income Tax Credit." The state's name is the Homeless Contribution Tax Credit. This concept says "tax credit" in plain words and links to Colorado DOLA.
- The live impact line "1,1970 nights of hotel stays" looks malformed, so this concept leaves it out and uses the shelter sentence instead.
- "Pathways toward a independent tomorrow" on About Us likely wants "an independent tomorrow." The line does not appear here.

## Checks

- Widths checked in Chromium at 1440, 1280, 1024, 768, and 390: `document.documentElement.scrollWidth` equals `innerWidth` at each width, with no horizontal scroll.
- Donate, the call link, and Volunteer all sit inside the first viewport at desktop and phone sizes, with no menu to open.
- One `h1`, logical heading order, `lang="en"`, alt text on every image, visible focus outlines, and 48px minimum targets for buttons and navigation links.
- Screenshots in `screens/` come from `screens/shoot.mjs`. Full-page shots emulate reduced motion, scroll top to bottom so lazy images load, and return to the top before shooting.
- Run locally with any static server from this folder, for example `python3 -m http.server 4173`, then open the local address. All URLs are relative, so the page works from any sub-path.
