# Post & Beam (Day 23, WMMI, concept `opus`)

WMMI's working machines run under the heavy timber frame of their machine hall: the trusses, posts, and knee braces fill the lead photo of a guide with a school group and the museum's signature Corliss view. So the page is built as that frame: two posts run the length of the page on the grid's outer lines, every section is one bay under its own beam and braces, and each beam slides into place as you walk under it.

Open `index.html` from any static server (all URLs are relative). Screens are in `screens/`, made with `screens/shoot.mjs`.

## Why this idea, and why it isn't one of the obvious moves

The obvious moves for a mining museum (gears, the shaft and cage, ore carts, headlamps, gold, steam, stamps, blueprints, timelines, stat walls) are all about what the machines do. This concept is about the building they stand in, which no other part of the brief points at. The frame is in the museum's own photos: the docent photo is mostly timber trusses overhead, and the Corliss photo puts a big Y-braced post right in front of the flywheel. It also gives Haydn's Day 10 alignment note a visible form: the posts stand on the same outer column lines in every section, so a crooked edge would show at once.

It doesn't reuse earlier days: no doors or thresholds (Day 11), no seams or slashes between pairs (Days 9 and 14), no ledger rules (Day 20), no strata bands (Day 16), and no frames lifted over a photo's edge. The braces are short diagonals tucked into the corners where a beam meets a post, the way timber framers build them. They aren't page dividers.

## Type

- **Unbounded 800 and 900** (assigned): the live site's own display face, pushed to its heaviest. It's wide and flat-footed, like a sawn timber section, so the headline sits under the hero beam like a long, heavy load. Headings set in sentence case exactly as the museum writes them. `overflow-wrap: normal` keeps the big words whole.
- **Archivo 400, 500, and 600** for text and buttons. It draws on the American grotesques of the late 1800s, the same years as the 1895 Corliss engine and the hall's machines. It's narrower and quieter than Unbounded, so long museum sentences stay easy to read beside it. Body text is 18 px on phones and 20 px on desktop, at a 1.55 line height, with a measure of about 34em (60 to 70 characters).
- Both load from Google Fonts. I didn't use DM Sans, because Archivo's industrial roots fit the hall better, and I avoided Inter as the brief asks.

## Palette: role tokens and checked pairs

Only the brand's own colors. Each bay sets six roles, so each color has one job in that bay:

| Bay ground | `--fg` text | `--accent` (h3, links) | `--timber` (posts, beam, braces) | `--action` button / label | `--focus` |
| --- | --- | --- | --- | --- | --- |
| logo black `#231F20` (hero, footer) | cream | white | cream | maroon with cream border / white | cream |
| cream `#E9E3B8` (exhibits) | ink `#222` | maroon | copper | maroon / white | maroon |
| maroon `#7D0C00` (education) | white | cream | cream | cream / maroon | cream |
| white (campus) | ink | maroon | copper | maroon / white | maroon |
| deep maroon `#4A0700` (support) | white | cream | cream | cream / deep maroon | cream |

Contrast pairs I computed (WCAG 2): cream on logo black 12.5:1, white on logo black 16.3:1, white on maroon 10.9:1, ink on cream 12.2:1, maroon on cream 8.4:1, cream on maroon 8.4:1, ink on white 15.9:1, maroon on white 10.9:1, white on deep maroon 15.9:1, cream on deep maroon 12.2:1, deep maroon on cream 12.2:1. Timber and borders (non-text UI, 3:1 needed): cream on logo black 12.5:1, copper on cream 5.9:1, copper on white 7.7:1, cream on maroon 8.4:1. Maroon or copper never sits on black as text, and the maroon ticket button on black has a 2 px cream border, as brief section 6 asks. In forced colors the frame turns into system lines and the braces drop out.

## Layout and grid

- One frame for every section: `min(1440px, 100%)` wide, with the posts at a fixed edge inset, then a fixed gap, then one 12-column grid (24 px gutters at 1440). The header and hours line use the same padding, so the logo, headline, photos, and text all start on the same left column line at 1440, 1024, 768, and 390. Beams overhang the posts to the frame's edge, as tie beams do.
- Each section is one bay, and each bay sits on its own solid ground: black, cream, maroon, white, deep maroon, then black for the footer. The bright photo bands sit inside solid bays, never full bleed right under the dark hero (Day 17).
- First screen (assigned "type leads"): the headline runs the full content width at up to 68 px in Unbounded 900. The lead photo sits below it on columns 1 to 8, at 824 px, under its own 1200 px. Its text block sits on columns 9 to 12, beside the photo and not beside the headline. On phones the photo comes first and the copy sits below it on black, with no text over any face.
- Below 1100 px every block takes the full row, with text held to columns 1 to 9 and its measure. The exhibit list splits into two columns of the grid at tablet widths.
- About 380 words of visible text, not counting the footer.

## Motion

One motion: as you scroll into each bay, its beam slides across from the left post to the right (`scaleX` from the left), then the left brace and the right brace are set into the corners (each scales from its own joint). It's CSS only, on a named `view-timeline` per section, gated behind `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. `animation-timeline` comes in its own declaration after the shorthand, and nothing above it uses `overflow: hidden` (the body uses `overflow-x: clip`). It moves only the timber, never text or photos. The beam is fully set by the time the section's top reaches the middle of the screen, before its heading is being read. I checked the in-between states at 1440 by 900 (a beam halfway across from its post, with a brace half set, reads as a frame being put up, not as a stray slab). The hero's beam is always fully set, so first-screen shots and X cards never catch it mid-motion. With reduced motion, or in a browser without scroll timelines, every beam and brace is simply in place.

## Top actions

- **Museum Tickets** is the one solid button, maroon with a cream border, in the sticky header on every width (FareHarbor item 77485). Most people coming to the site are planning a visit, and that's where the brief puts it.
- **Donate** is a cream outline button beside it, so a December donor finds it on a phone's first screen without a menu.
- The hours and address sit in one plain line above the header, linked to Plan your visit, with no holiday hours or dated events.
- "Plan your visit" and "Field Trips & School Tours" are text links in the hero block. Field trips get the solid button in the Education bay. Become a Member and Volunteer are text links in the support bay.
- On phones the header holds only the logo, Donate, and Museum Tickets. The four nav links show from 1100 px up. A full build would add a menu button for phones on inner pages.

## Inner pages

The frame carries over: every page is a run of bays on the same grid, and the first bay of each page carries its h1 under a black-ground beam.

- **Plan your visit and tickets:** the hours, the address with the museum's map link, and admission as a plain table (the brief's prices), with "booking fees are included in the final price," the accessibility and hearing-protection notes, and the FareHarbor button. This finally puts the hours and the address on the page people look for them.
- **Exhibits and campus:** one bay per exhibit, indoor then outdoor, each with its photo and the museum's own paragraph, so nothing hides in a lightbox any more. The Corliss engine gets a full-width bay.
- **The Reynolds House:** its own page, with the house and dining room photos, the 30-minute tour text, and the FareHarbor booking button.
- **Education:** field trips (the three tour parts as headed text blocks, not numbered circles), in-reach lessons, out-reach and kits with their prices, STEAM Camp, and Homeschool Days. Each has one inquiry button linking out to its form, and dated sessions come from a feed that hides past dates.
- **Events, lectures, and rentals:** the monthly lecture ($5, free for members), Super Saturdays, the pumpkin patch in season, and a rentals page listing the library, theater, machinery hall, Hay Barn, and campus. Weddings and birthday parties sit under it.
- **Research library:** the over 8,000 publications, member checkout, the collections, and the catalogue link.
- **Donate:** the FareHarbor donation button at the top of the page (not below sponsorship text), then artifact donations with the curator's contact.
- **Membership:** the four 2026 levels as a plain list with what all of them include, and the join button.
- **Volunteer:** the six areas as headed blocks, the age and interview note, and the interest form link.
- **Legacy gifts:** the bequest language set as copyable text.
- **Mission and history:** one mission statement (the museum chooses which), the history out of its lightboxes, and the board.
- **Team:** names and roles once the museum settles the Executive Director listing.
- **Contact:** the address, phone, the department emails from brief section 5, and the contact form link.

## Photos used (all from `docs/photos/`, resized to WebP in `assets/`)

- `docent-kids-machine-hall.jpg` (lead, shown at 824 px wide, under its own 1200 px). The alt calls the person in the flat cap "a guide," because the site doesn't caption the photo; photos.md and the volunteer page suggest a docent, but I didn't caption a role.
- `corliss-engine-hall.jpg` (exhibits, full content width, from the 2400 px original at 2000 px).
- `fluorescent-mineral-room.jpg`, `steam-camp-buoyancy.jpg` (cropped inside the site's painted white edge; alt from the site's own), `stamp-mill-tramway.jpg`, `reynolds-house.jpg`, and `grounds-crew-chainsaws.jpg` (shown at 612 px, under its own 1008 px).
- Logo: `brand/logo-footer.png`, the round cog badge, which reads on black. The stacked logo's black wordmark would vanish on the black header. The cog is never animated.
- No other key's lead photo appears anywhere on this page.

## Judgment calls

- **Education heading:** the buoyancy photo is from STEAM Camp, not a field trip, so the bay's h2 is the plain label "Education," and "Field Trips & School Tours" is its h3, with STEAM Camp and Homeschool Days as links.
- **"Students will have…":** shortened from "During this portion of the tour, students will have the opportunity to see a fully operational, 35-ton Corliss Steam Engine in action!" (school trips page). I capitalized the first word.
- **Numbers:** 1970, 12,200 square feet, and 27 acres appear only inside the museum's own home-page sentence (https://wmmi.org/). 35 tons appears inside the school-trips sentence (https://wmmi.org/education/school-trips.html). There's no stat strip.
- **Sentences shortened** from the museum's paragraphs (Panning for Gold!, Farmhouse Tours, Volunteer, and Become a Member), keeping their words and order.
- Not used: the quote "If it can't be grown, it must be mined." (another key's line), staff names, holiday hours, dated events, and the Bloomerang form.
- Hours: the exhibits page writes them with spaced en dashes. This page says "Monday to Saturday, 9am to 4pm," following the house rule against spaced en dashes.

## Suggested edits to the museum's copy (shown as written on this page)

- Headline: add a serial comma before "and more" ("Gold Panning, and more"). "Our rich, western history" doesn't need its comma, and "Gold Panning" is capitalized mid-sentence.
- "working machinery, a model mining drift and gold panning stations": add a serial comma before "and gold panning stations." In the same sentence, "12,200 square foot exhibit hall" and "27 acre campus" would usually take hyphens ("12,200-square-foot," "27-acre").
- "a Downie Steam Pump, Orr & Sembower Steam Engine and Edison Dynamo": add a serial comma before "and Edison Dynamo."
- "the loud, cramped and difficult work space": add a serial comma before "and difficult."
- "guided-tours": no hyphen is needed ("guided tours").
- "Support Western Museum of Mining and Industry in its mission": consider "Support the Western Museum…"
- The site also has the brief's list (section 7, item 12): "WWMI," "it's large red flywheel," "se have," "Smithsonian Institute," and "Why Must We Mine??" None of those show on this page.

## Files

`index.html`, `styles.css`, `assets/` (seven WebP photos and the logo PNG), `concept.json`, this README, and `screens/` (`shoot.mjs` and four PNGs). No JavaScript is needed: the page has no interactive parts beyond links.
