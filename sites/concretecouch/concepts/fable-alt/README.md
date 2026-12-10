# Dawn to Dusk (concept key: `fable-alt`)

A second, deliberately different homepage concept for Concrete Couch, by Claude Fable 5.2.

## The idea

The homepage is a visit to Concrete Coyote Community Park, the almost 8 acre park Concrete Couch owns at 1100 S. Royer St., open any time between dawn and dusk. You arrive at the gate, a fingerpost made of the org's own "with us!" invitations points the way, and each stop on the walk (the yard, the hill, Shooks Run, around town, and the Rocky Top stage) holds the programs, projects, and ways to help that happen there, while a small sun crosses the header from dawn to dusk.

## How it differs from the five first-round concepts

- **The metaphor is a place, not a material.** Round one was five mosaic walls (tile, grout, mortar, shards). This one is wayfinding in a park: signs, a gate, a hill, a creek, shade sails, and a setting sun. Nothing assembles into a couch.
- **A different first photo.** The first screen is the wheelbarrow photo: two kids working in the Concrete Coyote lot, the painted fence that spells out the park's name, and the mountains. The instructor photo under the tent is not used anywhere.
- **No pink panel beside a photo.** The photo runs edge to edge. The headline sits below it on butter (the dawn color), with one lime sign in the org's lettering. Pink is saved for the fingerpost and the stage at the end of the day.
- **Navigation is content.** Five of the org's fifteen invitations ("Build the park with us!", "Create trails with us!", and so on) are the signs on the fingerpost, and each one jumps to its stop.
- **The buttons are planks.** Every primary button is a black arrow plank, not a pill.
- **Mosaic appears only as content:** the park's real tiled sign at the gate and the volunteers in front of the Sam Dunlap Wall of Inspiration.

## Type

- **Display: Concrete Couch Regular** (the org's hand-cut face, self-hosted from `docs/photos/brand/`). Used only for short signs: the name in the header, "open dawn to dusk", and the five place signs ("the yard", "the hill", "shooks run", "around town", "rocky top"). All are typed in lowercase (an uppercase C draws the winged couch) and none need digits or missing punctuation. The place signs are big, tilted, and part of each `h2`, so they read as signs in the park, not as small labels.
- **Text and headlines: Overpass** (variable, 400 to 900, self-hosted, SIL Open Font License). Overpass is an open redrawing of Highway Gothic, the lettering on United States road and park signs. A page built as wayfinding should be lettered like a sign, and its heavy weight holds its own next to the block capitals. It also sets this concept apart from round one, which used Jost and Bricolage Grotesque.

## Palette and contrast

Only the brand colors, arranged as a day: butter at dawn (the arrival), cream through the morning, lime on the hill, butter at the creek, hot pink at the stage, charcoal at dusk, and black for the footer.

| Pair | Ratio |
| --- | --- |
| Black on cream `#FFF9F2` | 20.08 |
| Black on butter `#FFF1CC` | 18.71 |
| Black on lime `#BADA55` | 13.25 |
| Black on hot pink `#FF89C2` | 9.61 |
| Black on white (one fingerpost plank) | 21.00 |
| White on black (buttons) | 21.00 |
| White on charcoal `#403E3D` (button hover) | 10.64 |
| Cream on charcoal (dusk block) | 10.17 |
| Cream on black (footer) | 20.08 |
| `#D9D3CC` on black (preview note) | 14.14 |
| Lime focus ring on charcoal | 6.71 |

No white text on pink or lime. Focus rings are 3 px black on light grounds and lime on dark ones.

## Layout

1. **Header.** The winged couch, the name in the display face, four links, a Volunteer text link, and a solid Donate button. Under it, a thin sky strip with the sun.
2. **The gate (first screen).** The wheelbarrow photo edge to edge, then a butter band with the `h1` ("We build community through creative projects."), the park in one sentence, a "See what's on" plank, and a Directions link. On a phone the photo comes first and all copy sits below it on butter.
3. **The fingerpost and the notice board.** The park's real sign, five arrow planks on a post, and a pinned notice with four events from the calendar (dated Dec 10, 2026) and a "Full calendar" plank.
4. **The yard.** A fence gate opens on the bus renovation; Build the Coyote, Creative Builders Academy, and one belief ("Junk is just raw material waiting for an idea.") painted on a sign.
5. **The hill.** A lime hill rises over the page; trail building and Voluntopia.
6. **Shooks Run.** The creek photo with a running water line; Citizen Science and Focus on the Creek.
7. **Around town.** Past a strip of fence, the Wall of Inspiration volunteers run off the right edge of the page; Pitch us a project.
8. **Rocky Top.** Shade sails over the stage on hot pink; live music and Couchella.
9. **Dusk.** "Ever try to build community all by yourself? Nearly impossible!" with Donate, the GIVE! campaign, and Volunteer, as a pink sun goes down.
10. **Footer.** Address, hours, phone, email, mailing list, social links, and the preview note.

Each block has one plank button and one or two text links. The phone dock holds Volunteer, What's on, and a solid Donate. The page has about 450 words of visible text.

## Motion

All of it is CSS only, driven by scroll, and each move belongs to a spot in the park:

- **The sun** in the sky strip travels from "dawn" to "dusk" with the page (`scroll(root)`).
- **The gate** to the yard: two leaves of painted fence boards slide apart to show the bus (`view()`).
- **The creek:** the wavy water line under the Shooks Run photo runs sideways as you pass.
- **The shade sails** pull tight over the Rocky Top stage as it comes into view.
- **Sunset:** the pink sun sinks behind the footer at the end of the page.
- Planks nudge toward their arrow on hover.

Everything sits inside `@media (prefers-reduced-motion: no-preference)` and `@supports (animation-timeline: view())`, with `animation-timeline` set in its own rule after the `animation` shorthand. Without it (reduced motion, or a browser without scroll-driven animations) the page is complete: the gate stands open, the sails are up, the sun sits at midday, and the sunset is half down. There is no JavaScript.

## Inner pages

- **Concrete Coyote (the park):** the walk in full. A drawn site plan with the same stops, hours, parking, and directions, what is being built now, how to book the park or a tour, and the Rocky Top stage.
- **Programs:** grouped by where they happen (the yard, the hill, the creek, the stage, and off site), each with its day and time on a plank that leads to RSVP. Past dates never show as upcoming.
- **Projects:** "around town" as a map and list: the Wall of Inspiration, Focus on the Creek, and the Ivywild Bear, with captions, the Public Art Archive link, and the planning sheet as the main button.
- **Calendar:** the notice board at full size. This week first, filters by stop and by kind, and free events marked.
- **Volunteer:** a real menu item. Voluntopia (Saturdays), Build the Coyote (Tuesdays and Thursdays), Couchella crews, internships, and community service hours, each with who to email.
- **Donate:** one page that explains the two paths (the donation form and the GIVE! campaign) before either button.

## Photos used

All from `docs/photos/`, resized to WebP in `assets/`:

| Asset | Source photo |
| --- | --- |
| `gate-wheelbarrow` | `kid-wheelbarrow-coyote-lot.jpg` (first screen) |
| `gate-sign` | `concrete-coyote-mosaic-sign-hoops.jpg` |
| `yard-bus` | `school-bus-renovation-lot.jpg` |
| `yard-wall-frame` | `raising-a-wall-frame.jpg` |
| `hill-trail` | `trail-building-rocks.jpg` |
| `hill-elm-clearing` | `elm-clearing-volunteers.jpg` |
| `creek-shooks-run` | `shooks-run-creek-stone-bridge.jpg` |
| `creek-field-trip` | `field-trip-kids-backpacks-coyote.jpg` |
| `town-creek-mural` | `creek-tunnel-mural-panels.jpg` |
| `town-wall-volunteers` | `volunteers-and-dog-at-mosaic-wall.jpg` |
| `stage-rocky-top` | `rocky-top-stage-band-daytime.jpg` |
| `stage-couchella-night` | `couchella-night-crowd-stage.jpg` (credited on the page to Captain Spacedog Productions) |
| `flying-couch.svg` | `brand/flying-couch.svg` |

No one in a photo is named. No goose cutout, no stock, and no Wix template images.

## Judgment calls

- **Donate is the solid button** in the header and dock, with Volunteer as the text link beside it. Volunteer is also the plank at the hill and a link in the dusk block.
- **"See what's on" jumps to the notice board** on the page (which links to the full calendar) so a visitor gets this week's events without leaving.
- **The stop order is a story, not a survey.** I don't know the park's real layout, so the page never claims distances or directions. "Rocky Top" and "Shooks Run" are the org's names. "The yard", "the hill", and "around town" are plain labels of mine (their own photo file is named "Top of the Hill Elm Clearing"); the org should swap in what regulars call each spot, and the Concrete Coyote page needs a real site plan from the caretaker.
- **Each `h2` joins a place sign and one of their invitations** ("the yard" plus "Build the park with us!") so the outline reads well and the sign is never a label on its own.
- **One belief only,** as a painted sign in the yard. The seven are not listed or numbered.
- **Voluntopia shows "Saturdays" with no time,** since the listings disagree (9 am to 12 pm and 10am to 1pm).
- **The phone header has no menu.** The fingerpost, dock, and footer carry navigation in this prototype; the build needs a full menu.
- **Directions** opens a Google Maps search for the address. **Mailing list** goes to the contact page, where the signup form lives.
- **Full-page screenshots use reduced motion** (the static page), since view timelines only resolve while a real viewport scrolls. The first screens are taken with motion on.

## Suggested copy edits (the org's words, for them to decide)

- Hero: the source says "the almost 8 acre open space park and performance venue it owns" (/levitt). The page says "the almost 8 acre park we own", in the first person.
- "any time between Dawn and Dusk" (/contact) is set in lowercase.
- "access to riparian ecosystem via Shooks Run" (/programs) is kept as written; "the riparian ecosystem" would read better.
- Pitch us a project: the source runs "Be it murals, mosaics, sculptures, garden beds, playgrounds, benches - pretty much anything creative that can help build community." The page shortens it and uses a colon and commas in place of the spaced hyphen.
- Voluntopia: "anything from trail maintenance to ecosystem restoration to infrastructure building and more!" is set as a comma list.
- Rocky Top: "We host a range of events from weekly jam sessions, to concerts, to multi-day music festivals." is shortened to a list after a colon.
- Coyoetry: "poetry open mic night & featured poet!" becomes "Poetry open mic."
- The status line is set in sentence case: "A Colorado Springs community based 501(c)3 nonprofit, serving the Pikes Peak Region since 2003."
- Times are written three ways on the site ("9:00 AM", "10:00 A.M.", "10am"). The page keeps each as its source has it; one format would be cleaner.
- Not used, but worth fixing on the live site: "take a peak", "Colorado Spring, CO", "1o:00 a.m.", and "grant from _____".

## Files

`index.html`, `styles.css`, `fonts/` (two WOFF2 files), `assets/` (WebP photos and the logo SVG), `concept.json`, and `screens/` (four PNGs and `shoot.mjs`). Run the screenshots from the repo root with `node sites/concretecouch/concepts/fable-alt/screens/shoot.mjs`.
