# Banded, Then Home

Every bird at the Rocky Mountain Raptor Program gets two marks: a case code written at intake (a year, a case number, and a four-letter species code) and, at the end, a metal band with a unique identifier before release within a 10 mile radius of where it was found. This page follows those marks, so each photograph carries a thin foothill-blue band with its real code (AMKE, GHOW, and 14-223 · BAEA) and the whole layout reads as one ruled ledger of second chances, from critical care to home ground.

It stays off the obvious raptor moves: no flying silhouette, no spreading wings, no feathers, no dotted flight path, no diamond-cut photos, and no pink-to-violet sky behind everything. The logo's own colors appear as flat, solid fields with one job each.

## The solid button

The one solid button in the header, and the full-width button on a phone, is the Raptor Hotline (tel:+19702220322). A person standing over an injured hawk cannot wait, and a donor can still tap the underlined Donate link beside it. Directly under the header, a lavender distress bar repeats the hotline as a tap-to-call link, adds "If possible, take a photo!", and links to "When to take action", so all three sit on the first phone screen together with Donate. The header sticks, so the hotline stays one tap away at every scroll position. Volunteer is the first full section after the hero, and Donate gets the solid lavender button inside the hero block itself.

## Type

Raleway (headings, 800) and Open Sans (body) are the org's own site faces, kept upright instead of the live site's bold italic so distressed readers get plain, steady lines. IBM Plex Mono (600) appears in exactly two places: the case and species codes under photos, and the 1987 Club amounts in the donate ledger. It reads as the stamped and engraved lettering on a case card and a leg band. The script voice stays where the org owns it, in the logo PNG. Body text is 20 px on desktop, 19 px at tablet width, and 18 px on small phones, with a 1.6 line height and a measure of about 62 to 68 characters. All buttons and links have tap targets of at least 48 px where they stand alone.

## Palette

Role tokens, one color per job, all sampled from the logo and the live site (brief section 6):

| Token | Value | Job |
| --- | --- | --- |
| `--ink` | `#1a1a1a` | Text on light fields |
| `--paper` | `#fdf6f2` | Page ground, a warm tint off the logo's pale pink |
| `--foothill` | `#005890` | Solid buttons, hero field, photo bands, and code text |
| `--foothill-deep` | `#003d66` | Footer ground and button hover |
| `--lavender` | `#be9ae2` | Distress bar and the hero Donate button, always with dark text |
| `--pink` | `#f098a0` | Events field, always with dark text |
| `--violet-rule` | `#9688c0` | Ledger rules and borders only, never text |

Text and UI pairs checked (WCAG contrast, computed):

- White on `#005890`: 7.50:1 (buttons, hero field)
- White on `#003d66`: 11.29:1 (footer)
- `#1a1a1a` on `#fdf6f2`: 16.28:1 (body text)
- `#1a1a1a` on `#be9ae2`: 7.38:1 (distress bar, hero Donate button)
- `#1a1a1a` on `#f098a0`: 8.04:1 (events field)
- `#005890` on `#fdf6f2`: 7.02:1 (text links and case codes)

The live site's header blue `#779fc6` is not used for text anywhere, since it fails under both white and, at small sizes, needs care. The violet and the pink-to-violet sky never sit behind small white type.

## Layout and grid

One container (1240 px, one inline padding) and one 12-column grid carry every section, the header, the distress bar, and the footer. The hero photo spans all 12 columns, and the headline sits below it on a solid foothill-blue field that spans the same 12 columns, so no text ever sits over a face (human or bird) at any width. Each ruled section pairs a 5-column photo (columns 1 to 5, or 8 to 12) with a 6-column text block starting on a shared column line (7 or 1), and the alternation comes from photo order, not from different insets. The donate amounts are ruled ledger rows on the same grid, not cards. The events field and the footer land acknowledgment span the full 12 columns, sized to their content, so no color patch sits half empty. Edges were checked at 1440, 1024, 768, and 390 px, with `document.documentElement.scrollWidth <= innerWidth` true at all four. Section spacing and the type scale hold from the first screen to the footer.

## Motion

One motion, and it belongs to the concept: the 12 px band under each photo draws in from the left (scaleX 0 to 1) as the photo enters the screen, the way a band closes around a leg. It is CSS-only, set with `animation-timeline: view()` in its own declaration after the shorthand, behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`. Ancestors use `overflow: clip`. The band is a separate strip, so the caption text below it never moves while anyone reads. With reduced motion, or in a browser without scroll-driven animations, every band simply sits complete and the page is fully static.

## Inner pages

- **Raptor in distress, and when to take action, how to handle, and transporting:** each opens on the same lavender distress bar with the tap-to-call hotline, then the page's own words in large, plain steps under its own headings (no numbered circles). A sticky phone header keeps the hotline visible while someone reads beside a road. The injury example photos live here, never on the home page.
- **Rehabilitation, triage, enclosures for recovery, and release:** each stage page keeps the ruled ledger, one large banded photo, and the case code habit (codes appear only where RMRP publishes them). Release leads with the band and the 10 mile sentence, the concept's home page.
- **Educational Ambassadors, and each bird's page:** the index is a ruled list of names and species in RMRP's words (not a card grid), and each bird's page opens with its banded portrait and name beside its story, with a sponsor link to SOAR.
- **Education and program requests:** program facts and fees in ledger rows, the "schedule at least 10 weeks in advance" line near the request link, and ambassador photos with children kept unnamed.
- **Donate, the 1987 Club, giving clubs, SOAR, and Watson's Wish List:** the ledger rows carry the club amounts verbatim ($10 to $100 monthly, and SOAR's $25 to $200), each row with one solid button to the org's own form or list. No donation form is embedded on a preview host.
- **Volunteer, and education and outreach, rehabilitation and research, and support tracks:** one ruled section per track with its own heading, its own real photo, and the over-18 line up front, all linking to the org's applications.
- **About and history:** the 1979 hawk and the Vine Drive building get room to breathe, with staff named only on their own bio pages and at-a-glance numbers in sentences.
- **Events and the Gala:** dated entries hide themselves after their day, as the December 20, 2026 program does here, and the Gala keeps its own script artwork.
- **Contact:** office hours, both addresses with their different jobs (mailing versus facility), and the "does not have staff present 24/7" line next to the hotline.

## Photos used

All from `sites/rmrp/docs/photos/`, copied into `assets/` and resized to WebP (1.7 MB for the assets):

- `people-heather-flint-kestrel.jpg` (hero, a staff member with an American kestrel, unnamed)
- `people-volunteer-lauren-cedar-screech-owl.jpg` (Volunteer, a volunteer with a red-phase eastern screech owl, unnamed)
- `people-rehab-wing-exam.jpg` (Rehabilitation, a wing checked on the exam table)
- `rehab-bald-eagle-hit-by-truck.jpg` (Release, case 14-223 · BAEA, the code from RMRP's own post)
- `bird-swainsons-hawk-eowyn.jpg` (Educational Ambassadors, Eowyn, named on her own page)
- `rehab-great-horned-owl-bandaged.jpg` (Donate, a great horned owl in critical care, GHOW)
- `brand/logo-dark-text.png` (header) and `brand/logo-white-text-glow-2000.png` (footer)

Species codes appear only where the brief documents them: AMKE and GHOW are RMRP's examples, and 14-223 · BAEA is verbatim from the eagle's post. No case number was invented for any photographed bird, and photos without a published code carry a plain caption instead.

## Judgment calls and suggested edits

- The home page carries fewer than 450 words of visible text. To stay there, the full distress guidance, the education day count (more than 225 days, more than 50,000 people), and the Gala line link out to their own pages instead of repeating on the home page. The land acknowledgment stays whole in the footer, as the brief asks.
- The headline is the brief's shortened option, cut from the about page by removing the lead-in only. Its wording, including "rehabilitation and research" without a serial comma, is RMRP's own and was left as written.
- Numbers come only from the about page's at-a-glance list (about 300 raptors a year, and 75% of treatable cases), in sentences. The 74 days line is verbatim from the giving clubs page.
- The December 20, 2026 event hides itself from December 21, 2026 onward through `main.js`, tested with the browser clock set to December 25.
- Suggested edits for RMRP, not made here: the site states the release rate as both 75% and 80% and education days as both 200 and more than 225, so one figure should win. "A suitable release site that is within a 10 mile radius of the location the bird was found" reads as a fragment on its own. Known live-site typos from the brief ("health of of birds of prey", "can can help", "sponosorship", and "Eggstavaganza Archive") were left untouched, since none of that copy is quoted here.
