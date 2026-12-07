# Concept C: The Crew

![1440 first screen](concept-c-1440.png)

## 1. Name

**The Crew.** Loveland Youth Gardeners as a youth team with its own kit: teal crew tees, felt pennants, name-tag stickers, and poster-size type.

## 2. Pitch (quote this)

LYG's site becomes the team brand for a crew of young farmers: giant poster type, teal crew-tee colour, name-tag stickers, and their real group portraits at full size. A "pick a farm job" name tag (grow, build, cook, sell, bees, chickens) turns every visitor into a recruit and sends them straight to the real program, shift, or farm stand that fits.

## 3. Idea

The strongest thing in LYG's photo library is not a landscape or a vegetable. It is the group shot: a dozen young people in matching teal LYG tees under the orange shade sails, holding flowers and grinning at the camera. That is a team photo, so the site treats LYG like a team. The shade sails are triangles, so the identity uses triangle pennants. The farm hands out name tags, so the main interaction is a name tag: "HELLO, my job on the farm is ___", filled in by hand. Every job on the farm leads somewhere real (L.E.A.D. for teens, Green Adventures for kids, Repair to Grow for partner agencies, and volunteer shifts, the farm stand, or a CSA share for grown-ups), so the role picker is honest navigation dressed as a game. The farm motto, "It doesn't have to be perfect, it just has to be good enough", becomes the crew's slogan and gets its own poster. Everything is flat colour, thick ink outlines, and chunky pressable buttons, so it reads as fun and youth-made, while staying clean, fast, and accessible.

## 4. Type

| Role | Font | Weights | Why |
| --- | --- | --- | --- |
| Display | **Unbounded** (Google Fonts, OFL) | 700, 900 | Wide, round, and loud, like a team jersey or a skate deck. Used in all caps for headlines, job names, pennants, and labels. Wide, never condensed. |
| Text | **Figtree** (Google Fonts, OFL) | 400, 600, 800 | Friendly, very readable geometric sans for body, nav, and buttons. 800 on buttons so they read as objects. |
| Hand | **Permanent Marker** (Google Fonts, Apache 2.0) | 400 | Only for the word written on the name tag, as if in Sharpie. Never for body copy. |

Emphasis is a hand-drawn double underline under one word per headline ("run", "somewhere", "enough"). Words are never recoloured.

## 5. Palette

Drawn from the LYG logo (fists holding a carrot, a magenta coneflower, greens, and a beet, in tan, brown, and peach skin tones) and from the real teal crew tees.

| Token | Hex | Source | Use |
| --- | --- | --- | --- |
| Crew Teal | `#1DA8C9` | the LYG tees | Hero field, Volunteer button, picked state |
| Ink | `#0C2B33` | deep teal-black | Type, outlines, result panel, footer |
| Coneflower | `#C8137E` | logo flower | Donate button, name-tag header, pennant |
| Carrot | `#F26A1F` | logo carrot and the shade sails | Motto poster, Partners band |
| Beet | `#8E0F2B` | logo beet | Colorado Gives strip, giving band |
| Sprout | `#8DC63F` | logo greens | Kids band, small labels on ink |
| Name-tag White | `#FFFBF4` | sticker paper | Page ground, cards |
| Peach | `#F7DCC4` | logo skin tone | Photo backgrounds |
| Tan | `#D9AD82` / Brown `#7A4E31` | logo skin tones | Reserved for illustration and small accents |

Contrast (WCAG 2.x): Ink on Crew Teal 5.32, Ink on Name-tag White 14.45, Name-tag White on Coneflower 5.29, Name-tag White on Beet 9.03, Ink on Carrot 4.87, Ink on Sprout 7.30, Name-tag White on Ink 14.45. All body text pairs pass AA. No gradients anywhere.

## 6. Interaction and motion

**Pick a farm job (the name tag).** Six chips sit next to a big name-tag sticker in the hero: 01 Grow, 02 Build, 03 Cook, 04 Sell, 05 Bees, 06 Chickens.
- **Trigger:** click or tap a chip, or arrow keys inside the group.
- **What moves:** the handwritten word on the name tag is wiped off and re-written left to right (a 280 ms clip-path reveal on the Permanent Marker word), and the sticker settles with a small 3 degree wobble. Below the fold, the matching job tile flips to Crew Teal with a "PICKED" tag, and the "Where it leads" panel swaps its three paths with a 150 ms crossfade.
- **What it leads to (real paths only):**
  - Grow: L.E.A.D. (teens 14 to 21), Green Adventures (kids 6 to 10), Community Farm Work Days (grown-ups).
  - Build: Volunteer Groups for one-day projects, Farm Maintenance, Teach Our Youth (construction).
  - Cook: L.E.A.D. culinary studies, Green Adventures "Farm to plate", the Fall Harvest Festival.
  - Sell: L.E.A.D. market days, the Farmer's Market at JAX and the farm stand, CSA Farm Share.
  - Bees: Farm tours, field trips, Teach Our Youth (entomology).
  - Chickens: Green Adventures "Meet the flock", Farm Maintenance (caring for the chickens), Farm tours.
- **Keyboard:** the chips are a `radiogroup`; Tab enters on the current job, arrow keys move and select, the tag text is in an `aria-live="polite"` region, and the "See where it leads" link jumps to the panel. Visible focus is a 3 px Coneflower ring.
- **Touch:** chips are 48 px tall at 1440 and 46 px at 390; on the phone they become one horizontally scrolling row under the headline.
- **Reduced motion:** no wipe, wobble, or crossfade. The word and panel swap instantly.
- **Everything else:** cards and tiles lift 4 px on hover and show the same arrow row; buttons press down 2 px (the thick bottom border shrinks) on `:active`. Nothing autoplays.

The comp's `index.html` includes a working version of the chips (instant swap, keyboard arrows) for judging the feel.

## 7. Hero composition

**1440 x 900:**
- 40 px Beet strip: "Colorado Gives Day is Dec 8. Start a monthly gift and your first month is matched." with a link.
- 84 px header: the LYG fists crest (their own logo art, with its "What's happening at LYG?" lettering removed) and the name in Unbounded; nav (Programs, Visit the farm, Farm stand, Events, About); Volunteer (Crew Teal) and Donate (Coneflower) as chunky real buttons.
- Left 604 px Crew Teal panel: eyebrow "Good Enough Farm, Loveland, Colorado"; headline **"Loveland youth run this farm."** in Unbounded 900 at 62 px with a hand-drawn underline on "run"; one sentence: "Kids and teens from Loveland and Larimer County grow food, keep bees, raise chickens, and learn real job skills on our youth-led farm."; then the name tag and the six job chips.
- Right 836 px: photo p039 (the crew in teal tees under the orange shade sails), full height, every face clear. A Coneflower pennant ("LYG CREW, SINCE 1996") sits on the shade sail, well above the heads. A small caption sits on the ground at the bottom right.

**390 x 844:**
- 64 px header: crest, name, and a Menu button.
- Volunteer and Donate as two equal 48 px buttons, always in the first screen.
- A ruled row of three 46 px links: Programs, Visit the farm, Farm stand.
- Photo p039 at 390 x 258 (the whole crew, faces clear, no pennant on the phone so nothing sits near a face).
- Crew Teal panel: eyebrow, headline at 30 px, the sentence, "Pick a farm job", and the chip row; the name tag starts just below the fold.

**Further down (scroll comps):** "Every job leads somewhere." job board (six equal tiles with real photos, numbered 01 to 06, Sell shown picked) and the "Where Sell leads" panel; the Community Connections group portrait at 1440 x 700; the Carrot motto poster "It doesn't have to be perfect. It just has to be good enough." with three equal cards (Visit the farm, Farm stand, Tours and trips); "Join a crew." with four equal crew cards (L.E.A.D., Green Adventures, Repair to Grow, Volunteer); "Back the crew." giving band (Colorado Gives, PayPal, RoundUp); footer with address, office phone, and email.

## 8. References borrowed

- **Angel City FC:** all-caps poster headlines in a single heavy face, and one team colour owning each section. Taken for "Every job leads somewhere.", "Join a crew.", and "Back the crew."
- **Wrexham AFC:** crest left, team-colour buttons right, a utility strip directly under the header. Taken for the header and the Colorado Gives strip.
- **Palace Skateboards:** people at full size with almost no copy on top. Taken for the full-bleed crew portrait (no text on the photo at all).
- **Duolingo:** chunky buttons with a thick bottom edge that read as pressable, one clear primary action. Taken for every button and chip.
- **Mailchimp:** a hand-drawn underline on one word as the only emphasis, and the chip picker in its onboarding. Taken for the headline marks and the job chips.
- **Oatly (manager's pass):** sticker and label system and outlined boxes. Taken for the name-tag sticker and the ink-outlined cards.
- **teenage.engineering (manager's pass):** strict equal tiles with a numbered index. Taken for the 01 to 06 job board.
- **Walker Art Center (manager's pass):** ruled list of paths with arrows. Taken for the "Where Sell leads" panel.
- **Pentagram (manager's pass):** one flat colour field per section with type as the image. Taken for the Carrot motto poster.

## 9. Why it is different from Days 1 to 6

- **Not Day 6 (risograph):** no halftone, grain, overprint, misregistration, or paper texture. Flat digital colour, crisp ink outlines, untouched photos.
- **Not Day 5 (black and yellow, Atkinson):** the system is teal, magenta, carrot, and beet on warm white, with Unbounded and Figtree.
- **Not Day 1 or the generic charity green:** green is only a small Sprout accent. The lead colour is the crew-tee teal. No mountains, no scroll-driven scenery.
- **Not Day 2 (crimson and green):** Beet appears only in the giving band and top strip, never paired with a lead green.
- **Not Day 4 (photo-led grocery warmth):** the photos are team portraits, not produce, and the layout is a team kit (pennants, name tags, numbered jobs), not a market.
- **Not Day 3:** the main interaction is a playful role picker that ends in real programs, not a services list.

## Files

- `concept-c-1440.png`: 1440 x 900 first screen.
- `concept-c-1440-scroll.png`: full 1440 page (hero, job board, crew portrait and motto, crew cards, giving band, footer). Quantized to a 256-colour palette to keep it under 3 MB.
- `concept-c-390.png`: 390 x 844 first screen.
- `concept-c-390-scroll.png`: full 390 page.
- `index.html` and `assets/`: the static comp (LYG's own photos, resized only).
- `scripts/`: `ref-shots.mjs` (references), `prep-assets.mjs` (photo and crest prep), `shoot-comp.mjs` (comps). They need `playwright` and `sharp` resolvable.

## Notes for the build

- Market and farm stand days in the comp are the 2026 schedule from the site; confirm 2027 dates before launch.
- RoundUp has no public link on the current site; the button needs LYG's RoundUp URL.
- No names, quotes, or claims are attached to any young person. Captions describe the place only.
- No cooking photo exists on the site; the Cook tile uses the harvest-bags photo (p003). A photo of a L.E.A.D. culinary day would be a better fit.
