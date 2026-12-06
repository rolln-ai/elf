# Concept B: Salon Hang

![Concept B at 1440](concept-b-1440.png)

## 1. Name

Salon Hang.

## 2. The idea

The homepage is the gallery wall. The page is painted the teal from LAC's site, a cream picture rail runs under the nav, and frames hang from it on wires at mixed sizes, the way the co-op hangs its own Community Walls. Every frame is a door. A photo of Barb Tobiska at Friday Open Studio leads to classes. A dashed empty frame that says "Your work here" leads to calls for art. A small print with a red dot leads to Donate. White wall labels carry the titles and one line each, pencil marks show where the hanger measured, and the headline is vinyl lettering stuck to the wall. Scroll and you walk into the next room, each painted a new color: the sky-blue room with the current shows, the cream classroom with class sheets taped up, and an orange closing wall. The site's sections follow LAC's real rooms, so the page reads like a visit.

## 3. Type

- **Fraunces** (Google Fonts, OFL), variable, weight 800 with the SOFT axis at 100 and WONK on, optical size up to 144. Display. A soft, heavy old-style serif that looks like cut vinyl or sign paint. Italic is used on the typographic prints. It is a wide, round face.
- **Schibsted Grotesk** (Google Fonts, OFL), 400, 500, and 700. Text and wall labels. Plain and even, like a museum label.
- **Shantell Sans** (Google Fonts, OFL). Pencil notes on the wall only, drawn by the artist Shantell Martin. Decorative and hidden from screen readers.

## 4. Palette

| Paint | Hex | Source |
| --- | --- | --- |
| Wall teal | `#335661` | the site teal, used as is |
| Cream | `#F7F1E3` | supporting, vinyl letters and mats |
| Ink | `#16252B` | the teal pushed nearly to black |
| Sky | `#3FBFEF` | the LAC letters and site blue |
| Red dot | `#E8541E` | the site's orange-red |
| Red dot fill | `#F0703C` | a lighter mix of the same paint, for whole walls |
| Mustard | `#E9B949` | supporting |
| Blush | `#F3C4AE` | supporting |
| Label white | `#FBF9F4` | supporting |
| Floor | `#CEC6B8` | supporting, the gallery's concrete floor |

Contrast, measured:

- Cream on wall teal is 7.1:1. The headline and intro use this pair.
- Ink on label white is 15:1, and the grey secondary line on labels is 8.5:1.
- Ink on sky is 7.4:1, on mustard 8.6:1, on blush 10:1, on the floor 9.3:1.
- Ink on the full red dot color is 4.3:1, which fails AA for small text. The full color is only for dots. The orange wall and orange prints use the lighter fill, where ink reads at 5.3:1.
- Pencil marks are about 3.9:1 on the wall. They are decoration, marked `aria-hidden`, and carry no information a visitor needs.

Words are never recolored. Emphasis is a sky underline, like a strip of painter's tape, under "Anyone who makes something".

## 5. Motion and interaction

**Rehang the wall.** Frames are plain links by default. Press "Rehang the wall" and they become movable. Drag a frame and it swings a few degrees on its wire, then settles with a short damped wobble when you let go. Wall labels follow their frames. "Straighten" puts everything back. The layout saves in `localStorage`, so the wall stays how the visitor left it.

**Hover and focus.** A frame tips 1 to 2 degrees as if nudged, and its label slides out 6px. The empty "Your work here" frame draws its dashed line around once.

**Scroll.** Walking between rooms slides the wall color across like a doorway passing. The floor strip acts as the map and marks the current room ("You are in: The Front Wall").

**Keyboard.** Tab order follows reading order, so every frame is reachable as a link with rehang mode off. In rehang mode a focused frame takes arrow keys to move in 16px steps, Enter to drop, and Escape to cancel. A live region announces the move, for example "Friday Open Studio moved left".

**Touch.** Rehang mode is off by default so a swipe always scrolls. When it is on, a frame lifts after a 150ms press, and a "Done" button stays pinned at the bottom.

**Reduced motion.** With `prefers-reduced-motion: reduce` frames hang straight with no swing or wobble, a dropped frame moves in one step, and room colors cut with no slide.

No text or label ever sits on a photo. Labels hang beside or under the frames, clear of every face.

## 6. Hero composition

**1440.** The logo sits on a white plaque at the top left, like the sign by a gallery door. Then five nav links, with Volunteer (outlined) and Donate (cream, with a red dot) at the right. The cream picture rail runs the full width under them. The left 40 percent of the wall holds the vinyl headline in four lines, two sentences of intro, the two rehang controls, and wall text near the floor with the address and hours. The right 60 percent is the hang, eight pieces on wires. The largest is Barb Tobiska with her painting in a wood frame, with its label. Around it hang a sky "See a show" print, two visitors arm in arm in a gold frame (membership), the dashed "Your work here" frame (calls for art), a class photo, Becki and Linda in the gallery kitchen (volunteer), a mustard "Donate" print with a red dot, and the artist at her easel (co-op artists). The floor strip closes the screen and names the rooms ahead.

**390.** Plaque logo, Volunteer, and Donate in one row above the rail. Headline at 38px, the intro, then Barb's frame at full width with its label. The rest of the hang follows as a two-column staggered grid with labels under each frame. The pencil marks, wires, and rehang controls are hidden on phones in this comp. In a build, rehang would sit behind one button.

## 7. References

Details and screenshots are in [`../refs/README.md`](../refs/README.md).

- Whitney. The uneven hang, and hours and membership at the top.
- WePresent. A soft heavy serif and a plain "who this is for" headline over framed work.
- Cooper Hewitt and MoMA. Tag-style labels and plain wall text.
- Walker. A people photo as the lead piece.
- Teenage Engineering. Every tile is a door.
- Barbican. Painting a whole room one color.
- Printed Matter and Arc. Hand marks used as texture.

## 8. Comps

- `concept-b-1440.png` (1440x900 first screen)
- `concept-b-1440-scroll.png` (1440 wide, full page with the sky room, the classroom, and the closing wall)
- `concept-b-390.png` (390x844 first screen)
- `concept-b-390-scroll.png` (390 wide, full page)
- Source: `index.html`. Reshoot with `node sites/lakewoodarts/concepts/fable/scripts/shoot-comp.mjs b` from the repo root.

## Content notes

All copy and facts come from lakewoodarts.org as read on Dec 6, 2026. The photos are LAC's own, cropped by `../scripts/prep-assets.mjs` with no other edits. Things to confirm before a build:

- The brief says established 1986. The logo and the About page both say 1988, so the comp says 1988.
- Barb Tobiska died in May 2023. LAC still shows this photo with the caption "Barb Tobiska, our founder, at Friday Open Studio", and the comp reuses that caption word for word. Ask LAC whether they want her as the lead piece.
- "Becki and Linda" in the alt text comes from the photo's file name on their site, not from a caption.
- Hours differ between two footer blocks on their site (one adds Wednesday). The comp says "Thursday to Sunday from 12 pm, Fridays until 9".
- "57 in. to center" is the standard hanging height galleries use. It is a pencil-mark decoration, not a claim about LAC.
