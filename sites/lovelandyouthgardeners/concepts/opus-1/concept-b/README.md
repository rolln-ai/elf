# Concept B: The Stand

![Concept B at 1440](concept-b-1440.png)

## 1. Name

The Stand

## 2. Pitch

LYG gets the brand of a great little food company: beet-red signage, kraft crate labels, hang tags, a pink farm token, and a headline that talks like the kid behind the table, "Grown by Loveland teens. Sold by them, too." The youth who grow and sell the produce are the big faces, and every path (shop, volunteer, programs, visit) is a crate label you can't miss.

## 3. Idea

Most youth nonprofits ask you to feel something. LYG can ask you to buy something, and that is the point: their teens learn to run a business at the stand and the Tuesday market, and CSA shares help pay L.E.A.D. stipends. So the site is merchandised like a farm stand. The hero is a flat beet-red sign with a big friendly headline, four crate-label buttons, and a farm token sticker (the site already shouts "TOKENS! TOKENS! TOKENS!"), next to a full-height photo of a young man holding a jar of sunflowers and amaranth, with a hang tag on the photo's edge. Below, "On the stand" is a shelf of six equal product tiles (honey, eggs, vegetables, cut flowers, herbs, and CSA shares), each with a handwritten label, and "Find us" is a chalkboard of real days and places next to the market crew photo. The donation ask lives in the brand's own voice: "Buy a CSA share, pay a student."

No prices are shown, because the site does not list any. Tiles say "See stand days" instead. The herbs tile is a labeled placeholder because there is no herbs photo on the site.

## 4. Type

- Display: **Shrikhand** 400 (its only weight). Google Fonts, OFL. A heavy, slanted, sign-painter display face that reads like market signage at any size. Used for headlines, crate labels, and product names only.
- Text: **Figtree** 400, 600, and 800. Google Fonts, OFL. A round, open grotesque that stays readable at 15px.
- Hand: **Kalam** 700. Google Fonts, OFL. The marker on the price tags, the chalkboard times, and the eyebrow line. Short strings only.
- No condensed cuts anywhere.

## 5. Palette

The beet from the logo becomes the brand color. The carrot, coneflower, greens, and tan hands become the merchandising colors: promo bar, token, chalk accents, and kraft labels.

| Role | Hex | Logo source |
| --- | --- | --- |
| Beet, hero sign, Donate | `#7E1430` | beet |
| Carrot, promo bar | `#F47A1F` | carrot |
| Coneflower, token, underline | `#F45BAA` | coneflower |
| Leaf, focus ring | `#1E7A3A` | greens |
| Kraft, crate labels | `#E9C9A0` | tan hand |
| Cream page | `#FFF4E2` | peach hand, lightened |
| Ink | `#2A1212` | brown hand, darkened |
| Chalkboard | `#1F2A26` | push color |
| Chalk accent | `#FFC79E` | carrot, as chalk |

WCAG checks (contrast ratio):
- Cream `#FFF4E2` on beet: 9.5. Lede `#FBE7E0` on beet: 8.7. Kraft eyebrow on beet: 6.6.
- Ink on kraft labels: 11.2. Label hand text `#5A3A2A` on kraft: 6.4.
- Ink on cream page: 16.2. Beet headings on cream: 9.5.
- Ink on carrot promo bar: 6.4. Ink on coneflower note: 5.8.
- Chalk `#F4F1E8` on chalkboard: 13.1. Chalk accent `#FFC79E` on chalkboard: 9.8.

## 6. Interaction and motion

- The farm token turns slowly (one turn every 30 seconds) and stops while the pointer is over it. In the build it links to "Buy LYG produce", where the token rules live.
- Crate buttons lift 4px and tip 1 degree on hover or focus, like picking a crate off a stack. Shelf tiles lift with a hard ink shadow.
- In the build, the hang tag swings once (a small rotation that settles) when the hero first loads.
- Keyboard: every crate, tile, and button is a link with a 3px green focus ring. The token is decorative to screen readers except for its link label.
- Touch: crates are 66px tall at 390 and 96px at 1440. The tag and token have no tap behavior on phones.
- Reduced motion: the token is still, the tag does not swing, and hovers change only color and shadow.

## 7. Hero composition

**1440x900.** A 40px carrot promo bar for Colorado Gives Day (Dec 8, first month of a monthly gift matched). A 76px cream bar: logo mark and Shrikhand wordmark, nav (Farm Stand first, then Programs, Visit the Farm, Events, About), Volunteer (outline) and Donate (beet). Below, the hero splits about 58/42. Left: the beet sign with a handwritten eyebrow, the three-line Shrikhand headline with a pink hand-drawn underline under "teens.", a two-sentence lede, and four kraft crate buttons in a 2x2 grid. Right: a full-height photo of a young man holding a jar of sunflowers and amaranth, face in the upper third. The pink token sits on the seam between the sign and the photo, over the flowers, and a cream hang tag sits in the photo's lower right corner. Both stay clear of the face.

**390x844.** A short promo bar, then a 64px bar with the mark, Volunteer, Donate, and a menu button (all 44px). The beet sign fills the rest: eyebrow, three-line headline, one sentence of lede, the photo as a rounded card with the hang tag in its lower corner, and the four crate buttons in a 2x2 grid, all in the first screen.

## 8. References borrowed

- **Oatly**: outlined boxes, sticker badges, and a person's voice. The token and crate buttons.
- **Fishwife**: label art, and the message box beside the product rather than on it. The hang tag on the photo's edge.
- **Graza**: a grocery brand that talks plainly, plus a bright full-width bar. The Colorado Gives Day promo bar.
- **Aesop**: products photographed as objects on a shelf, one caption each. The six-up shelf.
- **Eden Project**: a big headline on a flat color band beside the photo, never over faces. The beet sign.
- **It's Nice That**: a tight index with consistent thumbnails. Every shelf crop is square.

## 9. Why it is different from Days 1 to 6

- A retail brand, not a charity page. None of Days 1 to 6 sells anything on the homepage.
- Beet red, cream, and kraft, not warm green (Days 1 and 2) and not black and yellow (Day 5).
- Flat colors and crisp outlines: no halftone, overprint, misregistration, grain, or paper texture (Day 6). The kraft is a flat tan, not a texture.
- A sign-painter display face (Shrikhand) with marker hand lettering. Day 5 used Atkinson Hyperlegible, and the Day 6 pitches used Dela Gothic One and Fraunces.
- The photo is a product-style portrait (a person with what they grew), not a documentary scene (Day 4).

## Files

- `index.html`: the static comp (opens from disk).
- `concept-b-1440.png` (1440x900), `concept-b-1440-scroll.png` (1440 wide, two more sections), `concept-b-390.png` (390x844), `concept-b-390-scroll.png`.
- `assets/`: crops of LYG's own photos, plus the fists mark cut from their homepage graphic.

## To confirm with LYG

- How farm tokens work, so the token can link to real rules.
- 2027 stand and market days. The comp uses the weekdays and hours on their site, without 2026 dates.
- A photo of herbs (placeholder in the shelf).
- Whether the young man in the hero is happy to be the face of the homepage.
