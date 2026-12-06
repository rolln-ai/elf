# Concept D: Open Studio

![1440 first screen](concept-d-1440.png)

## 1. Name

**Open Studio.** It's named after LAC's longest-running habit: "Every Friday from 12 pm to 3 pm a group of artists get together in the LAC classroom to work on art."

## 2. Idea

The homepage is a sheet of drafting paper taped to a worktable, and visitors can draw on it. A floating tool dock at the bottom holds a brush, an eraser, and three paint pots in LAC cyan, orange, and yellow. The same dock holds the four main paths as chunky keys: See a show, Take a class, Calls for art, and Become a member. Real LAC photos are taped to the sheet: Robyn Cochran-Ragland at her easel, Barb Tobiska at a studio table, and two kids at the Kids Creation Station. The page says "make something" and then lets you do it, which is the org's whole case in one gesture. Below the sheet, a teal Friday Open Studio panel quotes LAC's own invitation, a numbered Teenage-Engineering-style grid of six program keys covers what's on, and a membership strip lists the real tiers. D is a stronger toy than C and a weaker introduction to people, which is the trade-off between the two.

## 3. Type

- **Display: Shrikhand** (Google Fonts, OFL), a heavy upright italic with a sign-painter swing. It reads hand-made and joyful without being a script. Headline 62px at 1440, 38px at 390. It's used only at 26px and up.
- **Text: Hanken Grotesk** (Google Fonts, OFL), 400 to 800. A clean, open grotesque that keeps the toy UI legible at 12 to 20px.
- No condensed cuts. Emphasis is a yellow marker stroke under "make something," drawn like a highlighter pass. Words are never recolored.

## 4. Palette (from the LAC logo, then pushed)

| Token | Hex | Use |
| --- | --- | --- |
| Ink | #14161A | Type, dock, cursor (logo black) |
| LAC Cyan | #15A8DE | Paint pot, "See a show" key, module (logo cyan) |
| Signal orange | #E64D19 | Paint pot, Donate, "Calls for art" (site accent) |
| Flyer yellow | #FFD93B | Paint pot, Volunteer, tape, marker emphasis |
| Deep teal | #335661 | Friday Open Studio panel |
| Sheet | #FFFFFF with #D9E6EC 32px grid | Canvas |
| Table | #E8E1D2 | Page ground around the sheet |

Contrast checks (WCAG 2.x):
- Ink on Sheet about 18:1, ink on Table 15.8:1 (body copy lives here).
- Ink on Yellow 13.14:1, Ink on Cyan 6.63:1, Ink on Orange 4.69:1. Every dock key and module uses ink text, so all pass AA for body size.
- White on Teal about 7.9:1. White on Ink (the "how to draw" pill) about 18:1.
- White on Cyan (2.73:1) and white on Orange (3.86:1) are not used for text.

## 5. Motion and interaction

- **Drawing.** A `<canvas>` sits under the copy and photos. Pointer Events give mouse, pen, and touch one code path, and strokes are smoothed with a short spline and pressure where available. Strokes fade over about 30 seconds so the sheet never gets messy. Marks are local only: nothing is uploaded or saved, and no names or data are collected.
- **Seed marks.** On load, three or four strokes draw themselves in (a cyan swoosh, a yellow ribbon, an ink squiggle), as if someone was just here. A small "You" cursor tag follows the pointer.
- **Keyboard.** The brush is a toggle button in the dock (`aria-pressed`). With it on, arrow keys move a visible brush dot and Space paints. Esc exits. Swatches are radio buttons. Paths are plain links, first in tab order after the header, so keyboard users never get stuck in the toy.
- **Touch.** At 390 the dock becomes a thumb bar: tools on top and four path keys below, each at least 44px. Drawing only starts after the brush is tapped on. Until then the sheet scrolls normally, so the page never traps a swipe.
- **prefers-reduced-motion.** No draw-on, no fade, and no cursor trail. Seed marks render as finished static strokes, and drawing still works on request.
- Screen readers get the sheet as a labeled region ("Open studio sheet. Draw anywhere.") with the canvas `aria-hidden`.

## 6. Hero composition

**1440 x 900:** Header on the table color: real LAC logo, then Shows, Classes, Calls for art, Membership, and Visit. Volunteer (yellow) and Donate (orange) are 52px keycap buttons with V and D shortcut hints. The sheet (inset 24px, slight lift) holds the copy at left (eyebrow, headline, lede, black "how to draw" pill) and three taped photos at right, with paint strokes only in empty paper. The dock floats bottom center: brush, eraser, three pots, then the four path keys.

**390 x 844:** 64px header with logo, Volunteer, Donate, and menu, all visible. The sheet fills the width. Headline at 38px, then the lede, then a taped Robyn photo at right with seed strokes at left. The dock is pinned at the bottom with tools and the four paths.

## 7. References borrowed

- **tldraw:** the page is the canvas, with a single floating dock that turns into a bottom thumb bar on phones.
- **Poolsuite:** a toy OS dock of chunky labeled keys that are still plain links.
- **Arc:** people's own marks used as the page's texture.
- **Teenage Engineering:** keycap buttons and the numbered modular program grid.
- **Cooper Hewitt:** saturated color-block modules with orange action words.

## 8. Comps

- `concept-d-1440.png`: 1440 x 900 first screen
- `concept-d-1440-scroll.png`: 1440 full scroll (sheet, Friday Open Studio, program grid, membership)
- `concept-d-390.png`: 390 x 844 first screen
- Source: `comp.html` (static, rendered with `../scripts/shot.mjs`)

All photos are LAC's own (About, Membership, and Get Involved pages). Membership prices ($25, $40, $60, and $100) and the Friday Open Studio fees and quote are from lakewoodarts.org.
