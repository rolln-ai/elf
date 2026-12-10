# Set by hand (concept `fable`, Claude Fable 5.2)

**The idea.** Concrete Couch's belief that "Junk is just raw material waiting for an idea" becomes the way the page behaves: it is a tiled wall that gets built while you scroll. Every display letter is a tile cut from their own hand-made face, a pile of loose shards assembles into their mosaic couch, and each of their fifteen invitations slides over and straightens beside the words "with us!".

Open `index.html` from any static server (all URLs are relative, and the screenshot script serves it from a sub-path to prove it). No framework, no build step, no outside requests.

## Why not the goose on pink

The current home page leads with the goose cutout on a pink gradient, and the brief warned that five concepts would likely land there. This one leads with people instead (the smile and the kids sorting stones for a mosaic), on a charcoal "grout" ground with the brand colors used as tiles. The goose isn't on the page at all.

## Type

- **Display: "Concrete Couch Regular"** (the org's own Calligraphr face, self-hosted from `docs/photos/brand/`). Each glyph is already a block with the letter knocked out, so each letter is treated as one tile: a little script (`tiles.js`) wraps every letter, gives it a small resting tilt, and lets it take a brand color. It is used only for short lines: the headline, "junk", "with us!", "concrete coyote", "what's on", and "let's create together!". The text is typed in normal case and set with `text-transform: lowercase`, because a capital C in this face draws the winged couch. The face has no digits, so dates and the address are in the body face.
- **Body: Bricolage Grotesque** (variable, self-hosted, one 77 KB file). The name means building with whatever is at hand, which is the org's third belief, and its notched, slightly lumpy letters look cut by hand next to the block tiles without competing with them. It replaces the Wix-licensed Futura and gives the long statements ("Junk is just raw material...") an 800 weight with real character. Sora, the site's other heading face, read too sleek beside the tiles.

## Palette and contrast

Only the org's colors: hot pink `#FF89C2`, lime `#BADA55`, cream `#FFF9F2`, butter `#FFF1CC`, charcoal `#403E3D`, and near-black `#111010` for type. Charcoal is the grout: the first and last sections are charcoal walls with colored tiles on them, and the sections between are solid cream, pink, lime, and butter patches.

| Pair | Ratio | Where |
| --- | --- | --- |
| cream on charcoal | 10.17 | header links, headline tiles, closing caption |
| pink on charcoal | 4.87 | headline tiles ("community"), Donate button ground in the header |
| lime on charcoal | 6.71 | headline tiles ("creative") |
| butter on charcoal | 9.47 | headline tiles ("projects.") |
| black on pink | 8.69 | hero patch, the fifteen ways, Donate button text in the header and dock |
| black on lime | 11.98 | park section, "since 2003" tile |
| black on cream | 18.17 | junk section |
| black on butter | 16.92 | what's on |
| cream on black | 18.17 | solid buttons, footer |

No white text on pink or lime anywhere. On light grounds the letter tiles are always black, because a pink tile on cream would fail.

## Layout

- **Stepped patches, not stripes.** The Sam Dunlap Wall of Inspiration is made of interlocking, stair-edged patches of tile. The page borrows that: the hero photo is an L-shaped patch with the pink mission patch set into its top right corner and a lime tile in its bottom left, the park photo has a notch that the real "Concrete Coyote" tile sign sits in, and each section climbs into the one above it with a two-step edge.
- **First screen (desktop):** headline tiles top left, pink patch with the mission and the three actions top right, the lead photo under both. **First screen (phone):** photo first with nothing over it, then the headline on charcoal, then the pink patch, with Donate, Volunteer, and What's on in the dock.
- **One solid button per block:** Donate (hero, header, dock, close), Pitch us a project, See all programs, Volunteer at the park, See the full calendar. Everything else is a text link.
- **Order:** what they do, the junk belief and the project pitch, the fifteen ways, the park and volunteering, what's on this week, the Wall of Inspiration and the ask.
- About 330 visible words.

## Motion (CSS only, scroll-driven)

All of it sits in one block at the end of `styles.css`, inside `@media (prefers-reduced-motion: no-preference)` and `@supports ((animation-timeline: view()) and (timeline-scope: --x))`. Every `animation-timeline` is declared in its own `html ...` rule after the `animation` shorthand.

1. **Pressed tiles.** Display letters in the lower sections arrive loose (tilted, lifted, with a shadow) and get pressed flat as they enter, a few at a time, like the hands pressing tiles in the org's photos. The date chips in "What's on" do the same. Buttons tilt like a loose tile on hover and press in on click.
2. **The pile becomes the couch.** The junk section pins for about one screen. The org's mosaic couch photo is cut into 18 irregular shards (`shards.css`, generated by `tools/shards.mjs`) that start heaped in a pile and travel to their places, ending as the whole couch with grout lines.
3. **Fifteen ways.** "with us!" and a photo stay pinned while the org's fifteen lines scroll by. The line passing the middle slides over, straightens, and goes bold, so it reads "Build the park with us!". The photo changes at Perform, Explore nature, Cook, and Fundraise so the picture matches the words. Each new photo is laid over the last like a tile (a hard edge, never a crossfade), so only one is ever fully showing.
4. **Dawn to dusk.** The park photo is lit pink as it arrives and amber as it leaves, and is clear while it is on screen, after the org's line "any time between Dawn and Dusk".

**With reduced motion, or in a browser without scroll timelines (Firefox today):** nothing pins and nothing moves. Every tile is set, the couch is whole, the five "ways" photos sit in a grid above the fifteen lines in columns with "with us!" beneath them, and the park photo has no tint. `screens/desktop-full.png` and `mobile-full.png` show exactly this state.

`tiles.js` is the only script (about 40 lines). Without it the display lines render as plain one-color display type, and the page is otherwise identical.

## Inner pages

- **Programs:** the fifteen "with us!" lines become the index. Each program gets a patch in one brand color with its day and time as tilted date chips, one photo, and one button to RSVP. Past dates never show.
- **Projects:** "Pitch us a project" at the top with the free planning meeting, then a wall of past projects as stepped photo patches, each captioned (the current gallery has none). The Wall of Inspiration and Focus on the Creek get their own pages with the shard treatment on one detail photo each.
- **Calendar:** the "What's on" list, full length, grouped by week, with the chips carrying dates and a filter for free, all-ages, and at the park.
- **Volunteer:** a real menu item at last. Voluntopia (Saturdays) and Build the Coyote (Tuesdays and Thursdays) side by side as two patches, then community service hours, internships, and Couchella volunteering as text links.
- **Donate:** one page that explains the two paths in a sentence each (the Wix form for one time, monthly, or yearly gifts, and the GIVE! campaign), over the photo of volunteers at the finished wall.
- **Concrete Coyote:** the park page keeps the dawn to dusk light, adds a map, the address, the Rocky Top stage, Shooks Run, and how to book the park.

## Photos used (all from `docs/photos/`, resized by `tools/photos.mjs`)

| Asset | Source | Where |
| --- | --- | --- |
| `hero-kids-mosaic-*.webp` | kids-tile-mosaic-under-tent-coyote.jpg | hero |
| `mosaic-couch.webp` | mosaic-couch-sculpture.jpg | the pile and the couch |
| `ways-teach.webp` | teacher-and-kids-at-mosaic-wall.jpg | Make sculptures, Take classes, Build the park |
| `ways-stage.webp` | rocky-top-stage-band-daytime.jpg | Perform, Party, Teach, Dance |
| `ways-nature.webp` | field-trip-kids-backpacks-coyote.jpg | Explore nature, Volunteer |
| `ways-skills.webp` | skill-share-table.jpg | Cook, Eat, Share skills |
| `ways-build.webp` | two-builders-jigsaw-outdoors.jpg | Fundraise, Build buildings, Create trails |
| `park-wheelbarrow-*.webp` | kid-wheelbarrow-coyote-lot.jpg | park |
| `park-sign.webp` | concrete-coyote-mosaic-sign-hoops.jpg | park (the real tile sign) |
| `wall-volunteers.webp` | volunteers-and-dog-at-mosaic-wall.jpg | close |
| `flying-couch.svg` | brand/flying-couch.svg | header and footer |

No Couchella photos are used, so no Captain Spacedog Productions credit is needed on this page. No one is named in a photo. The stage photo is from `/live-music`, not Couchella. Assets and fonts total about 2.9 MB.

## Judgment calls

- **Donate is the solid button** in the header, dock, hero, and close. Volunteer is the text link beside it, and "See what's on" is the second link in the hero and the dock.
- **"Donate," not "Gift."** The science brief prefers "Gift," but the task named the button Donate and the org's own menu says Donate. It is a one-word swap if Haydn wants it.
- **Square tiles, small radius on buttons only.** The science brief asks for rounded buttons and photo frames. Buttons are rounded (12 px). Photos keep square corners because they are tiles in a wall, and the stepped patches need them.
- **Headline:** option 1 from the brief, every word kept, set in sentence case in the markup.
- **The mission line keeps the org's trailing ellipsis** as written.
- **The fifteen ways are not links,** because only some have a clear page today. The section has one button to all programs.
- **The "What's on" list is static** and labeled "From the calendar on Dec 10, 2026." A built site would read the calendar and hide past dates.
- **Screenshots:** a full-page capture can't show scroll-driven states (the browser renders it at scroll position zero), so the two full-page PNGs are taken with reduced motion on, which is the settled page. The `*-motion-*.jpg` frames in `screens/` show the motion mid-scroll. The PNGs are saved with a 256-color palette to keep the folder small. For the full-page captures the phone dock is placed at the end of the page instead of floating over the middle.
- **Mid-width layout (820 to about 1000 px)** works and has no overflow, but the pinned "ways" row is tight there; a build should give tablets their own arrangement.

## Suggested edits to the org's copy (not made silently)

- Mission: end with a period instead of "…".
- "FREE initial planning meeting": shown in their capitals; sentence case would read calmer.
- "the almost 8 acre Coyote Park": shown shortened from the Programs page sentence (the clause about Shooks Run was cut for length). Consider "almost 8-acre".
- "Dawn and Dusk": their capitals kept.
- "Serving the Pikes Peak Region since 2003": shortened from the 501(c)3 line, with "since" lowercased.
- From the brief, for the full build: "take a peak," "Colorado Spring, CO," "1o:00 a.m.," and "grant from _____".

## Not done

- No automated axe run (checked by hand: one h1, ordered h2s, alt text on every image, visible focus rings, AA pairs above).
- Tested in Chromium only. Safari and Firefox should get the motion or the static page by the `@supports` gate, but neither was opened.

## Files

`index.html`, `styles.css`, `shards.css`, `tiles.js`, `fonts/`, `assets/`, `tools/photos.mjs`, `tools/shards.mjs`, `screens/shoot.mjs`, `screens/*.png`, `screens/*-motion-*.jpg`, `concept.json`, and this README. Re-create the screenshots from the repo root with `node sites/concretecouch/concepts/fable/screens/shoot.mjs`.
