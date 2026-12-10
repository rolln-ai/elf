# Set in Grout (concept key: muse)

The homepage is one mosaic wall still being laid: black is the grout, every section is an irregular tile of brand color or the org's own photography, and scrolling presses each tile flat into the mortar. It leads with people tiling at Concrete Coyote, not the goose cutout, because the org's best argument is neighbors with their hands in the work.

## Type

- Display: "Concrete Couch Regular", the org's own hand-cut face, self-hosted from `docs/photos/brand/` as `assets/display-font.woff2`. Used only for short lines set in lowercase ("let's create together!", "join in", "the park", "the wall", and the wordmark), since uppercase C draws the winged couch and the face has no digits.
- Body and headings: Jost from Google Fonts (400, 500, 600, and 800). The live site sets its menu and body in Futura LT, a Wix-licensed face, and Jost is the close free kin named in the brief, so the page keeps the org's geometric, friendly voice without a license problem. The H1 is Jost 800 because the display face cannot carry a six-word sentence legibly at phone sizes.

## Palette

Only the org's colors, read as tile glazes on black grout: hot pink `#FF89C2`, lime `#BADA55`, cream `#FFF9F2`, butter `#FFF1CC`, charcoal `#403E3D`, and black `#000000`. Text is always black on the light glazes and cream on charcoal or black. Contrast pairs checked by computation (WCAG AA needs 4.5 for body text):

- Black on hot pink: 9.61. Black on lime: 13.25. Black on cream: 20.08. Black on butter: 18.71.
- Cream on charcoal: 10.17 (park tile, give tile, and photo captions). Cream on black: 20.08 (header, footer, and dock).
- No white text sits on pink or lime, which would fail. Focus rings are a 3 px outline plus a 6 px lime halo, visible on every ground.

## Layout

The wall is a 12-column grid with a 12 px gap, so the black page background shows through everywhere as grout. Tiles take irregular spans (5, 7, 4, 3) the way broken-tile mosaic does, so no two rows align into a card grid. The hero grouts a cream copy tile to the kids-tiling photo and a hands-in-clay detail. The fifteen "with us!" lines become individual shards with uneven corners on a lime tile. The Sam Dunlap Wall gets a full-width photo tile, then copy, the volunteer crew, and Miss June's portrait tile with her own words as the page's only quote. Each tile holds one solid button at most, plus text links. Donate is the solid button in the header and the phone dock, Volunteer and "See what's on" sit beside it as text links, and the hero's own button is Volunteer so both top actions land in the first screen. On phones every tile stacks full width, the hero photo comes first, and its copy follows on solid cream, so no text ever covers a face. Visible text totals 442 words on desktop and 440 on mobile (counted with `innerText` in `screens/shoot.mjs`).

## Motion

CSS only, behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with `animation-timeline` set in its own declaration after the shorthand. Each tile starts lifted, slightly off-square, and shadowed, then settles flat as it enters the viewport, the way a hand presses a tile into mortar. The fifteen shards settle in a loose stagger, and a 5 px pink line at the top fills with `animation-timeline: scroll()`, a fresh grout line that completes when the wall does. With reduced motion, or in a browser without scroll-driven animations, nothing moves and every tile sits flat and finished. That static state is the design, not a fallback apology. Verified in Chromium with reduced motion emulated: tiles report no animation and no transform.

## Inner pages

- Programs: each program becomes one wide tile with its photo, its own one-line description, and its day and time, in mixed spans so long-running staples (Voluntopia and Build the Coyote) can take bigger tiles. No equal card row.
- Projects: the pitch tile opens the page, past projects follow as large photo tiles with one-line captions, and the planning sheet form sits in a butter tile at the end.
- Calendar: the grout grid becomes literal, one tile per event day, with free events on cream and ticketed ones on butter, and past dates dropping out instead of lingering as "upcoming."
- Volunteer: one page that finally exists in the menu, tiled by commitment shape (Saturdays, weekday builds, and one-off festivals), each tile ending in the community@ email or its form.
- Donate: a charcoal page with the year-round form and the seasonal GIVE! campaign as two explained choices, never two mystery buttons.
- Concrete Coyote: a place page built from the stage, creek, and sign tiles at full bleed, with the address, dawn-to-dusk hours, and booking email in the first tile.

## Photos used

All from `sites/concretecouch/docs/photos/`, resized to WebP in `assets/` (folder total about 2.5 MB). Hero: `kids-tile-mosaic-under-tent-coyote.jpg` and `child-hands-clay.jpg`. Ways in: `two-builders-jigsaw-outdoors.jpg` and `kid-wheelbarrow-coyote-lot.jpg`. Park: `rocky-top-stage-band-daytime.jpg`, `shooks-run-creek-stone-bridge.jpg`, and `concrete-coyote-mosaic-sign-hoops.jpg`. Wall: `wall-of-inspiration-wide.jpg`, `volunteers-and-dog-at-mosaic-wall.jpg`, and `miss-june-portrait-tile.jpg`. Pitch: `mosaic-couch-sculpture.jpg`. No Couchella photos are used, so no photo credit is owed on this page. No person is named in any caption or alt text except Miss June, whose name is written on her own tile, and Sam Dunlap in the wall's name.

## Judgment calls

- The goose cutout is deliberately absent. It is the current homepage's hero and the obvious first move for all five concepts, and a smiling instructor with four kids sorting tiles says "build community" faster than any object. The flying couch mark stays in the header, so the brand's drawing is still present.
- The headline is option 1 from the brief, "We build community through creative projects.", in sentence case with the exclamation traded for a period so Jost can set it huge without shouting. "Let's create together!" sits above it in the display face as the invitation, per the brief's guidance.
- The mission line under the H1 is shortened to "We work with kids and community groups to create public art and build community." The full mission, including "create environments and experiences that humanize our world", belongs on an About page at this word budget.
- Only two of the seven beliefs appear in spirit: "Junk is just raw material waiting for an idea." carries the pitch tile, and the calendar intro carries the join-in tile. The other five would crowd out the calls to action.
- The "Coming up" list is a static snapshot labeled Dec 10, 2026, with four listings from the brief. In a real build it must come from the calendar feed so it cannot go stale the way the current program pages have.
- The display face draws a tight, near-round C, so "concrete couch" reads a touch like "OONCRETE" at small sizes. It is the org's own lettering and matches their current header, so it stays, but the org may want the C redrawn with a wider opening someday.
- Suggested copy edits for the org, not made silently here: "take a peak" should be "take a peek" (calendar intro), "Colorado Spring, CO" should be "Colorado Springs, CO" (program pages), "1o:00 a.m." should be "10:00 a.m." (Skill Share), "Jospeh" in a sponsor logo's alt text, and the unfinished "grant from _____" on the Juneteenth page. The first core belief's em dash sentence was not quoted, so no change was needed.

## Run it

Any static server works, from any sub-path, since every reference is relative. For example, from this folder: `python3 -m http.server 8471`, then open the printed address. Screenshots regenerate from the repo root with `node sites/concretecouch/concepts/muse/screens/shoot.mjs`, which also prints the overflow, word count, heading, and alt-text checks.
