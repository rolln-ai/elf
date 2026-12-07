# Concept A: The Plot

![Concept A at 1440](concept-a-1440.png)

## 1. Name

The Plot

## 2. Pitch

The homepage is a site plan of the Good Enough Farm, and every bed, coop, and gate on it is a door: the production rows open farm work days, the student beds open programs, the stand opens the produce, and the gate opens directions. It reads like a landscape architect's drawing, with the young people who run the farm standing full size right beside it.

## 3. Idea

LYG's best asset is a real place that young people built out of an abandoned BMX track, and most people have never seen it. So the site opens on the place itself, drawn the way a landscape architect would draw it: a navy sheet with East 1st Street, the Boys & Girls Club, the parking lot, the walk south across the field, and then the farm, lit up in mulch tan with its production rows, student beds, farm stand, greenhouse dome, red shade sail, chicken coop, bees, and herb circles. Four numbered tiles (Volunteer, Programs, Farm Stand, Visit the Farm) are the plan's key, and their numbers match the pins. The plan also does the job the current site does badly, which is telling a first-time visitor where to park and where to walk. Real faces stay large and separate: a tall portrait column at desktop and half the hero row on a phone. Below the fold, "Walk the farm" turns each numbered spot into an equal photo card, and "Getting here" is three ruled steps.

The drawing is a diagram. The aerial map on LYG's contact page shows the street, club, parking, and walk, but not the farm's interior, so bed positions are schematic and labeled "to confirm with LYG". The build would redraw it from a site visit or LYG's own sketch.

## 4. Type

- Display: **Bricolage Grotesque** 800 (headlines, tile labels), 700 (wordmark). Google Fonts, OFL. Wide, inky, slightly quirky at large optical sizes, so it feels drawn rather than corporate.
- Text: **Instrument Sans** 400 and 600, 700 for buttons. Google Fonts, OFL.
- Plan labels and title block: **DM Mono** 500. Google Fonts, OFL. The lettering of a drawing set.
- No condensed cuts anywhere.

## 5. Palette

Drawn from the LYG logo: the carrot, the coneflower, the greens, the beet, and the tan hands (as the mulch ground). Navy is the confident push: it turns the plan into a sheet you could pin to a wall.

| Role | Hex | Logo source |
| --- | --- | --- |
| Ink and plan sheet | `#16213D` | push color |
| Mulch, farm ground | `#EEDCC6` | tan hand |
| Production rows | `#2E7D32` on `#BFE0A8` | greens |
| Student beds | `#C22A82` on `#F7C6E1` | coneflower |
| Farm stand | `#EE6A1E` on `#FFD5B8` | carrot |
| Coop, Donate | `#9E1B32` | beet |
| Shade sail | `#C23A22` | the real red sail |
| Bees | `#F2A516` | coneflower center |
| Gate, visit | `#2B63D9` | push color |

WCAG checks (contrast ratio):
- Body `#16213D` on white: 15.9. Secondary `#2A3350` on white: 12.4. Captions `#4A5572` on white: 7.4.
- White on Donate beet `#9E1B32`: 7.9.
- Plan labels `#F5EFE6` on navy: 13.9. Legend `#C9D0E4` on navy: 10.3. Navy labels on mulch: 11.9.
- Pin numbers: white on green 5.1, on coneflower 5.3, on sail red 5.4, on blue 5.4. Navy on carrot 5.1, on honey 7.7.

## 6. Interaction and motion

- Hover or keyboard focus on a key tile lifts it (a 3px offset with a hard navy shadow) and lights its zone on the plan: the zone gets a dashed outline and every other zone drops to 28% fill. Hovering or focusing a zone does the same in reverse. The comp shows tile 1 in that state.
- The walking route from the parking lot to the gate is a dotted line that crawls toward the gate, slowly and continuously, so the eye follows "park here, walk south".
- In the build, the farm zones could scale up slightly as the plan scrolls into view, like a drawing being zoomed. Optional.
- Keyboard: tiles and plan zones are real links in reading order (tiles first, then zones 1 to 4), with a 3px blue focus ring. Each zone has a text label (for example "1. Production rows: volunteer at Community Farm Work Days").
- Touch: tiles are the primary targets (84px tall at 390). Zones on the phone plan are not small targets; tapping the plan opens a full-screen version where zones are at least 44px.
- Reduced motion: the route is a static dotted line, tiles change color and outline but do not move, and nothing animates.

## 7. Hero composition

**1440x900.** A 76px bar: logo mark and wordmark, nav (Programs, Visit the Farm, Farm Stand, Events, About), then Volunteer (outline) and Donate (beet) on the right. Below it, three columns. Left (440px): a mono kicker, the headline "Young people in Loveland run this farm." with a carrot highlight under the last line, a two-sentence lede, a drawing title block (Site, Area, Built), and the 2x2 key tiles. Center (about 460px): the navy site plan, top to bottom from E. 1st Street to the farm, with numbered pins. Right (372px): a full-height portrait of a teen in an LYG shirt giving a peace sign, with a one-line caption under it. Nothing sits on the photo.

**390x844.** A 64px bar: logo mark, Volunteer, Donate, and a menu button, all 44px tall. Kicker, a three-line headline, one sentence of lede. Then a row split about 55/45: the portrait on the left and the plan cropped to the farm on the right. Then the four key tiles in a 2x2 grid, all inside the first screen.

## 8. References borrowed

- **OLIN** (theolinstudio.com): people and the drawing share the frame at equal weight. The portrait column next to the plan.
- **teenage.engineering**: strict equal tiles with numbers as doors. The key tiles and the matching numbered pins.
- **Pentagram**: one flat color field per element. The plan as a single navy sheet.
- **Walker Art Center**: hairline rules and ruled path lists with arrows. "Getting here".
- **Kew**: a calm, fixed nav where Donate is the only filled button.

## 9. Why it is different from Days 1 to 6

- Not a warm-green charity page (Day 1 WeeCycle, Day 2 Westside CARES): the ground is white and navy, and green appears only as crop rows.
- Not photo-led warmth (Day 4 Cooperative Care): the lead image is a technical drawing, and photos sit beside it.
- Not black and yellow or a reading window (Day 5 Ensight).
- Not print craft (Day 6 Lakewood Arts): no halftone, grain, overprint, or paper texture. Flat vector fills and hairlines, the language of a site plan rather than a press sheet.
- No scroll-driven mountain (Day 1). The only motion is a dotted route that shows you where to walk.

## Files

- `index.html`: the static comp (opens from disk).
- `concept-a-1440.png` (1440x900), `concept-a-1440-scroll.png` (1440 wide, two more sections), `concept-a-390.png` (390x844), `concept-a-390-scroll.png`.
- `assets/`: crops of LYG's own photos, plus the fists mark cut from their homepage graphic.

## To confirm with LYG

- Bed, coop, hive, dome, and sail positions inside the farm (drawn as a diagram).
- Whether the volunteer pictured in the hero is happy to be the face of the homepage.
