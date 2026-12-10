# Set by Hand (opus concept, Concrete Couch, Elf Days Day 10)

**The idea.** Concrete Couch builds walls with its neighbors one tile at a time, so this homepage is laid the same way: photos sit in panels with the stair-stepped edges of the Sam Dunlap Wall of Inspiration, the org's own hand-cut letters act as tiles, and everything moves in tile-sized steps. Its centerpiece takes belief 3 literally: "Junk is just raw material waiting for an idea," and as you scroll, a gray heap of 32 loose tiles flies up, takes on color, and sets itself into the mosaic couch.

Open `index.html` from any static server (all URLs are relative). Screens are in `screens/`, and `screens/shoot.mjs` regenerates them from the repo root (`node sites/concretecouch/concepts/opus/screens/shoot.mjs`).

## Why not the goose on pink

The current home page leads with the goose cutout on a pink gradient, and other models will likely reach for it too. I left the goose out. This concept is about people making things, and `science-led-design.md` rule 1 says lead with people, so the first screen is the strongest people photo in the set: a young woman smiling at the camera while four kids sort stones for a mosaic under the Coyote tent. The pink stays (it's their color), but as a solid field the photo steps into, not a gradient.

## Type

- **Display: "Concrete Couch Regular"**, the org's own Calligraphr font, self-hosted in `fonts/`. Every glyph is a solid block with the letter cut out, so each letter is already a tile, and that's the root of the concept. The block takes the CSS `color` and the letter shows the ground through it. On the black "grout" section each word gets its own tile color (pink, cream, lime, and butter), and the black letters read clearly at 9.6:1 or better. Used only for short lines: the wordmark, "let's create together!", "so many ways to be part of the couch!", the junk belief, "pitch us a project!", "see what's on", and "always". It's always lowercase, because uppercase C draws the flying couch, and never with digits (the font has none).
- **Body and headlines: Jost** (Google Fonts; 400, 500, 600, and 800). Their live site sets the menu and body in Futura LT, and Jost is its closest free kin, so the voice stays theirs. At 800 the h1 reads like a hand-painted sign beside the cut-paper letters. WeeCycle already used Bricolage Grotesque, and I didn't want to repeat it.

## Palette and contrast

Brand colors only: hot pink `#FF89C2`, lime `#BADA55`, cream `#FFF9F2`, butter `#FFF1CC`, charcoal `#403E3D`, and black. Each section is one color, the way the wall's panels are: pink hero, lime "ways in," black junk section (black is the grout), butter wall, cream calendar, pink give, and charcoal footer.

Contrast pairs I checked (WCAG ratio, AA needs 4.5 for body text):

| Text on ground | Ratio | Where |
| --- | --- | --- |
| black on pink | 9.6 | hero, pitch block, give, dock button |
| black on lime | 13.2 | ways section, lime button |
| black on cream / butter | 20.1 / 18.7 | headings, word tiles |
| charcoal on cream / butter | 10.2 / 9.5 | body text |
| charcoal on pink | 4.9 | inherited text links in the hero |
| cream on black | 20.1 | buttons, junk section, dock |
| pink / lime / butter on black | 9.6 / 13.2 / 18.7 | cut-letter tiles, "Volunteer with us!" tile |
| cream on charcoal | 10.2 | footer |
| lime on charcoal | 6.7 | footer focus ring |

Cream on pink (2.1) is not used for text anywhere. Focus rings are 3 px solid, black on light grounds and lime on black and charcoal.

## Layout

- **Header:** the flying couch mark plus "concretecouch.org" in the cut face (as on their site), five nav items, a Volunteer text link, and one solid Donate button. Below it is a row of tiles ("the courses"). On phones the header is the mark plus a Menu button, and a black dock at the bottom holds Volunteer, What's on, and a solid pink Donate.
- **Hero:** on desktop, pink copy on the left and the photo on the right, its left edge stair-stepped like a wall panel with a black grout line and three loose tiles in the notches. On phones the photo comes first with a stepped bottom edge, then the copy on solid pink, so no text sits over a face. The h1 is "We build community through creative projects." with "let's create together!" above it as the invitation (brief options 1 and 3). One button (Volunteer on a Saturday) plus "See what's on" and "Donate."
- **Ways in (lime):** the fifteen "with us!" lines from their home page, set once each as small word tiles of mixed colors and slight tilts (the live site has each one twice, as a list item and a heading). Next to them are two photos (teaching at the mosaic wall, and two builders with a jigsaw). One button, Join Voluntopia, plus Build the Coyote and All programs.
- **Junk (black):** the pinned scroll scene (see Motion). One button, See our projects, plus the Public Art Archive.
- **The wall (butter):** the volunteers in front of the finished Wall of Inspiration, three sentences from its page, Miss June's tile with her own words (the only quote the brief allows, set beside her tile), and a pink stepped block: "pitch us a project!" with their list and "We offer a FREE initial planning meeting."
- **See what's on (cream):** four upcoming listings from the Dec 10 calendar as dated black tiles, with Las Posadas (the next big community day) in pink. Labeled "As listed on December 10, 2026." Next to them is the Rocky Top Main Stage. One button, See the full calendar.
- **Give (pink):** volunteers on the scaffold, their own donation heading and sentence, Donate, and the GIVE! campaign link.
- **Footer (charcoal):** the Concrete Coyote tile sign, the address with "dawn to dusk," phone, email, nav, social, the 501(c)3 line, and the "About this preview" note.

About 410 words of visible text in the header and main content, and about 475 with the footer. Nothing is a row of equal cards, nothing is numbered, there's no stat strip, and no eyebrow labels sit over sections.

## Motion

Everything moves in tile-sized steps (`steps()` timing), like setting tiles by hand rather than gliding. All of it is CSS scroll-driven animation, gated behind `@supports (animation-timeline: view())` inside `@media (prefers-reduced-motion: no-preference)`, with `animation-timeline` set in its own, more specific rule (`html .x`) after the `animation` shorthand.

1. **The courses:** the tile row under the header lays one tile per step as you read down the page (`scroll(root)`, `steps(48)`).
2. **Photos laid course by course:** each panel photo builds up from the bottom in seven courses as it enters the view (a registered `--laid` custom property drives a mask, `steps(7)`). Its colored offset shadow grows with it.
3. **Loose tiles:** the three loose tiles beside the hero photo straighten into their notches as the hero scrolls away.
4. **Word tiles:** each "with us!" tile drops and presses flat in three steps as it enters.
5. **Junk to idea:** the black section is 260vh tall with a sticky inner frame. The mosaic couch photo is cut into 32 tiles on a black grout grid. At the start they sit in a gray, tumbled heap below the frame. As you scroll they fly up one at a time, bottom course first like a wall, pick up their color, and set into place, until the couch is whole with grout lines showing. Headline and copy sit above the flying tiles, so text is never covered.

**With reduced motion, or in a browser without scroll timelines,** none of it runs: the section is normal height, the couch is assembled, every photo is fully laid, and the tile row is complete. The full static page is in the reduced-motion check (it looks finished, not broken). Button hover and press (a tile pushed into the wall) only transition under `no-preference`.

## Inner pages, in the same system

- **Programs:** each program is one wall panel: its photo in a stepped frame, its day and time as a black date tile (from the program's own page, never stale "Upcoming Dates"), its one-line description, and an RSVP button. Panels are grouped by place (at Concrete Coyote, at the Manitou Art Center, and around town) in mixed sizes, not a card grid.
- **Projects:** the Wall of Inspiration, Focus on the Creek, and the Ivywild Bear proposal as long stories, each opening with its own pile-to-picture scene from one of its photos. "Pitch us a project" and the planning sheet sit at the top and bottom.
- **Calendar:** a full list of date tiles grouped by week, with filters for "at Concrete Coyote," "free," and "all-ages," and RSVP links into Wix Events until a replacement is chosen.
- **Volunteer** (new; today there is no Volunteer page in the menu): Voluntopia (Saturdays), Build the Coyote (Tuesdays and Thursdays), Creative Builders Academy, Couchella volunteers, internships for ages 16 and older, and Artist in Residency, each with who it's for and how to start. It also says how community service hours work, once the org writes that down.
- **Donate:** the two paths explained side by side (a gift through the Wix form any time, or through GIVE! during the campaign), the $50, $100, $200, and $1,000 amounts, and the sentence on what gifts pay for.
- **Concrete Coyote:** a map-like page for the park: the Rocky Top Main Stage, Shooks Run under the stone bridge, the trails, and the buildings in progress, with "any time between Dawn and Dusk," the address, and booking by email.

## Photos used (all from `docs/photos/`, resized to WebP in `assets/`)

| File | Where |
| --- | --- |
| kids-tile-mosaic-under-tent-coyote (2000 and 900 wide) | hero |
| teacher-and-kids-at-mosaic-wall | ways in |
| two-builders-jigsaw-outdoors | ways in |
| mosaic-couch-sculpture | junk scene (cut into 32 tiles by CSS) |
| volunteers-and-dog-at-mosaic-wall | the wall |
| miss-june-portrait-tile | the wall, with her own words |
| rocky-top-stage-band-daytime | see what's on |
| volunteers-on-scaffold-at-wall | give |
| concrete-coyote-mosaic-sign-hoops | footer |

Also in `assets/`: `flying-couch.svg` (the brand mark, with Wix's `preserveAspectRatio="none"` removed so it keeps its shape). No Couchella photos are used, so no Captain Spacedog credit is needed. No one in a photo is named except Miss June, whose name is written on her own tile.

## Judgment calls

- **Mission as the lede:** I set the mission as "Concrete Couch works with kids and community groups to create public art, to build community, and to create environments and experiences that humanize our world." That changes only "To work" to "Concrete Couch works" and drops the site's trailing ellipsis.
- **Volunteer leads the hero, Donate leads the header.** The header and dock carry the one solid Donate button (the safest top action, per the brief). The hero's button is Volunteer on a Saturday, because the hero photo is people making things and the next step it invites is to come make something.
- **Las Posadas without "Bring your friends, family, and a dish to share"** to keep the list short. The calendar link carries the details.
- **Word tiles aren't links.** The fifteen "with us!" lines are their words, set as tiles. Fifteen links would bury the one real action, so the block has a single button plus two text links.
- **"Now is ALWAYS the best time"** is set as "Now is always the best time," with "always" in the cut face to keep their emphasis.
- **No sponsor logos** on the home page, and no marquee. A Supporters page should list them in a static grid.

## Suggested edits to the org's copy (not silently fixed)

- Core belief 1 has an em dash right after "It's what holds us together." I didn't use that belief. If they want it on the site: "It's what holds us together. But the places where community happens are disappearing."
- The donation sentence lacks an Oxford comma: "classes, workshops, camps, activities and other programs." I quoted it as written. Suggest "activities, and other programs."
- From the brief: "take a peak" (calendar intro, read "take a peek"), "Colorado Spring, CO" (program pages), "1o:00 a.m." (Skill Share), "Jospeh" (a sponsor logo's alt text), and "grant from _____" (Juneteenth page).
- "/projects" mixes "Pitch us a Project!" and "Pitch us a project"; pick one case.

## Checks run

- No horizontal scroll at 1440 and 390 (`scrollWidth` equals `innerWidth` at both), one h1, and alt text on every image (from `shoot.mjs`).
- Keyboard: skip link, brand, Menu (toggles `aria-expanded`, Escape closes), then hero actions in order. The dock comes right after the header in the DOM, so its Donate is reachable early.
- Reduced motion: page renders complete and static, and the junk section collapses to normal height.
- No outside scripts, no analytics. The only network request is Google Fonts for Jost, and the robots meta is `noindex, nofollow`.
