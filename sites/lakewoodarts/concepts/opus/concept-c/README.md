# Concept C: Look Closely

![1440 first screen](concept-c-1440.png)

## 1. Name

**Look Closely.** The name comes from LAC's own Search and Find call: "an interactive exhibition that challenges viewers to look closely and discover hidden objects, symbols, characters, or visual surprises within each artwork."

## 2. Idea

The homepage is a search-and-find spread built from LAC's real co-op artists. Each tile is the artist's own Co-Op Gallery portrait sheet (their face next to their work), dropped at an angle on a dotted cyan field the way prints land on a table. A yellow find list sits next to the headline: a monarch butterfly (Dorothy Lessem), a glass fish (Leslie Anne Bitgood), a blue skull (Leo Sailas), a red poppy (Kristi Czajkowski), and a winged creature (Ron Isaacson). Spot one and an orange hand-drawn loop circles it, the item is crossed off, and that artist's page opens. The game introduces people before programs: you meet five members in the first ten seconds. Below the hero, "what's on" runs as the numbered answer key from the back of a search-and-find book, followed by a teal band of member portraits with Volunteer and Donate. The finds rotate monthly with the Acorn Gallery and Community Walls shows, so the homepage can't get stuck on "November at LAC" again.

## 3. Type

- **Display: Bricolage Grotesque** (Google Fonts, OFL), 800 weight, optical size 96, normal width. It has ink-trap quirks and a hand-cut warmth that suits a community gallery without turning into a novelty font. Headline 66px at 1440, 40px at 390.
- **Text: Schibsted Grotesk** (Google Fonts, OFL), 400/500/700. Sturdy and very readable at 16 to 20px, with a newspaper feel that suits event listings.
- No condensed cuts. Emphasis is a hand-drawn orange loop around "anyone" and orange underlines on links. Words are never recolored.

## 4. Palette (from the LAC logo, then pushed)

The logo JPG samples to near-black ink and a cyan of about **#15A8DE**. The orange is the Squarespace site accent (#E64D19 in site.css). The yellow comes from LAC's own Search and Find flyer.

| Token | Hex | Use |
| --- | --- | --- |
| Ink | #14161A | Text, borders, hard shadows (logo black) |
| LAC Cyan | #15A8DE | Hero field (logo cyan) |
| Cyan soft | #9FDDF3 | Answer-key numerals |
| Signal orange | #E64D19 | Find loops, Donate, link underlines |
| Orange text | #C23A0C | Strike-throughs and small orange text on paper |
| Flyer yellow | #FFD93B | Find list card, highlights |
| Paper | #FBF6EC | Page and tile ground |
| Deep teal | #335661 | People and support band |

Contrast checks (WCAG 2.x):
- Ink on Cyan 6.63:1 (AA body). White on Cyan is only 2.73:1, so white text never goes on cyan.
- Ink on Paper 16.81:1. Ink on Yellow 13.14:1. Ink on Cyan soft 12.17:1.
- Ink on Orange 4.69:1 (AA body), so Donate uses ink text. White on Orange is 3.86:1 and is not used for text.
- Paper on Teal 7.37:1. Orange text #C23A0C on Paper 4.99:1.

## 5. Motion and interaction

- **The find.** Every find target is a real `<button>` hotspot laid over the artwork quadrant of a tile, never the face. Click, tap, or Enter draws the orange loop with an SVG `stroke-dashoffset` animation (about 450ms, eased), drops a numbered pin, strikes the item on the list, and shows a small card with the artist's name, medium, and "See their page." The list counter updates in an `aria-live="polite"` region ("2 of 5 found").
- **Keyboard.** Tab walks the hotspots in list order. Each has a label like "Find: monarch butterfly in Dorothy Lessem's painting." A "Show all answers" link sits under the list for anyone who wants to skip the game.
- **Touch.** At 390 the spread becomes a two-tile strip that scrolls sideways with scroll snap. The find list collapses into chips under it. Targets are at least 44px.
- **Idle drift.** Tiles sway by about 1 degree on pointer move (parallax under 6px). The headline loop draws itself once on load.
- **prefers-reduced-motion.** No drift and no draw-on. Loops and pins appear instantly at full opacity, and the find card swaps without a transition.
- The game stays light. The navigation, Volunteer, and Donate are ordinary links that never depend on it.

## 6. Hero composition

**1440 x 900:** Header (84px, paper, 3px ink rule): real LAC logo, then See a show, Take a class, Calls for art, Join, and Visit. Volunteer (outlined) and Donate (orange) are 50px pills at the top right. The cyan hero fills the rest. Left column (590px): ink kicker "Lakewood Arts Council · since 1988," the headline, a two-line lede, and the yellow find list card tilted 1 degree. Right of 640px: five artist tiles at -4 to +3 degrees, two found and looped, Sailas bleeding off the right edge, and a round black "Search and Find, in the Acorn Gallery" sticker. A full-width ink bar at the bottom carries the gallery address, hours, and phone.

**390 x 844:** 64px header: logo, Volunteer and Donate pills (40px, both visible), and a menu button. Headline at 40px, then the lede. Then the Lessem and Bitgood tiles side by side with their loops, then the find list as chips. Faces stay clear of every loop and label at both widths.

## 7. References borrowed

- **Figma:** the headline sits beside a scattered collage of real work tiles that bleed off the page.
- **Pentagram:** tiles dropped at slight angles, like prints on a table.
- **Whitney:** heavy grotesque, hours in a hard bar, and confident primary color.
- **Teenage Engineering:** small numbered markers that make objects feel pressable.

## 8. Comps

- `concept-c-1440.png`: 1440 x 900 first screen
- `concept-c-1440-scroll.png`: 1440 full scroll (hero, answer key, people and support band)
- `concept-c-390.png`: 390 x 844 first screen
- Source: `comp.html` (static, rendered with `../scripts/shot.mjs`)

All photos are LAC's own images from lakewoodarts.org (co-op member pages). No stock and no generated people. The hours (Wed and Thu 12 to 6, Fri 12 to 9, Sat and Sun 12 to 5) come from the site's structured data, and the gallery address (6501 W. Colfax Ave) comes from /contact. Both should be confirmed with LAC before build.
