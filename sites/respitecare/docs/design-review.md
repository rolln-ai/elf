# Design review: Respite Care

- Reviewer thread: `Elf Day: respitecare design review`
- Preview URL: https://respitecare.elf.rolln.ai/ (same build at https://elf-respitecare.vercel.app/)
- Reviewed at: 2026-12-13, 3:58 PM MST (America/Denver)
- Status: open

The reviewer wrote everything in this file except the "Brand rationale" bullets, which are the builder's, copied from `HANDOFF.md`. The Resolution column is the builder's to fill in.

## Scope

Visuals and brand fit, UX (including mobile), calls to action, accessibility, motion, how titles, headings, and share imagery show up in the design, an AI-slop audit against `BUILD_STANDARD.md` ("No AI-slop design"), the science-led check, and the standing checks from Haydn's earlier rounds.

What was looked at, on the running site with Playwright (Chromium):

- All 39 `kept` paths in `docs/url-map.csv` and the 404 page, as full-page captures at 1440 and 390.
- All 39 pages measured at ten widths (1440, 1366, 1280, 1180, 1101, 1024, 900, 768, 390, and 320) for broken words, sideways scroll, edge alignment, and where the first screen ends.
- First screens of 16 pages at 1280 by 720, 1024, 768, and 320.
- `/admin/` at 1440 and 390, looked at only. It shows the Decap "Login with GitHub" screen and carries `noindex, nofollow`.
- Six 301s (`/lunch`, `/opportunity`, `/van-drive`, `/building-updates`, `/get-involved/volunteer`, and the Impact Report PDF path), each one hop to the mapped page. Two 410s (`/tester` and `/winacar`), both on a styled "This page was removed" page. An unknown path returns 404.
- `X-Robots-Tag: noindex, nofollow` on both hosts, and the robots meta tag on every page.
- Keyboard order and focus on the home page, the menu by keyboard, zoom to 200%, reduced motion, forced colors (emulated), and `scripts/contrast.mjs` (29 pairs pass).
- All seven Open Graph images.

Evidence is in [`design-review-evidence/`](design-review-evidence/).

## Summary

The home page holds up to what Haydn picked: full-bleed photos of kids in motion, the crimson band, the painted edges, and "THE GIFT OF TIME" in light and bold. Phones are the strong side of this build. At 390 every title photo shows whole faces, body text is 18 px, tap targets are 48 px, nothing scrolls sideways, and the first screen has the phone number, Donate, the headline, and "Start as a new family."

Desktop and laptop are where it fails, in two ways that Haydn has already named:

1. The painted edges cover children's faces, and short title photos cut faces at the eyes, on at least nine inner pages (D1).
2. Section headings break in the middle of a word on 17 pages (D2).

Below those, the inner pages repeat Day 10's and Day 13's failure in a quieter form: a short heading alone in a tall empty column, and one table squeezed until its times wrap to three lines (D4 and D5).

## Findings

| ID | Severity (high/med/low) | Area | Finding | Recommendation | Resolution |
| --- | --- | --- | --- | --- | --- |
| D1 | high | Imagery, painted edges | **Paint covers faces, and title photos cut faces at the eyes, on desktop and laptop.** The title photo's height is `clamp(260px, min(38vw, calc(100svh - 400px)), 540px)`, so on a 1280 by 720 laptop it is a 320 px strip, and the band's edge reaches up to 120 px into it. With portrait close-ups as sources, the result at 1280 by 720: `/colorado-gives-day` (the boy in the wheelchair is hidden under the paint), `/donate` (only the girl's eyes are left above the paint), `/apply` (both faces are cut), `/volunteer` (the toddler is hidden, only the adult shows), `/programs`, `/gift-confirmation`, and `/donatenow` (only mouths and chins are in frame, the eyes are cut off by the header), and `/boardofdirectors` (the navy edge crosses the girl cutting the ribbon). At 1440 by 900 it is milder and still wrong: paint through the boy's chin on `/colorado-gives-day`, across the staff member's chin and the child's mouth on `/apply`, across the ribbon-cutting girl's face on `/boardofdirectors`, over most of one child's head on `/hugmanawards`, and on the girl's chin and hands on `/donate`. `/programs`, `/gift-confirmation`, and `/donatenow` lose the eyes or forehead at the top. This breaks Haydn's rule that the edges never cover a face, and the rationale's own claim ("only across floor, grass, or sky, never a face"). Evidence: [1280 by 720](design-review-evidence/faces-1280x720.webp), 1440 by 900 [a](design-review-evidence/faces-1440x900-a.webp), [b](design-review-evidence/faces-1440x900-b.webp), [c](design-review-evidence/faces-1440x900-c.webp). Selector: `.page-photo img` and `.page-band > .edge`. | Treat the bottom `--edge-h` of every title photo as a no-face zone and the frame as fixed in shape. (1) Give `.page-photo img` an aspect ratio on desktop (about 2.4:1 at 1440, never under about 420 px tall) instead of tying its height to `100svh`. A taller photo is the approved look; the home hero already does this. (2) Set each `pos` so every face sits above the edge line, and check it at 1440 by 900, 1366 by 768, 1280 by 720, and 1024 by 768. (3) Where a portrait close-up can't fit a wide frame (`staff-boy-medal`, `toddler-red-heart`, `boy-laughing-bounce-house`, `day-camp-two-friends`, `wilderness-camp-trail-wheelchair`), swap in a landscape photo from `photos.md` or let the edge sit under the photo for that page. (4) Add a face-safe check to the build: a per-photo "lowest face" percentage in `src/lib/photos`, compared with the frame and the edge height at those four sizes. | |
| D2 | high | Type, layout | **Headings break in the middle of a word on 17 pages.** `body { overflow-wrap: break-word }` plus a four-column heading and bold caps up to 54 px splits any word wider than the column. At 1440: "OPPORTUNITI / ES" (`/volunteer`), "CONTRIBUTIO / N TAX CREDIT" (`/seedsofgratitude` and `/legacy-circle`). At 1366 and 1280 it spreads: "AFFORDABL / E RATES" and "SPECIALIZED" (`/specialized-care`), "VOLUNTEERS" (`/volunteer`), "WILDERNESS" (`/activities`), "PHILOSOPHY" (`/our-mission`), "SCHOOL-AGE" and "CHILDHOOD" (`/programs`), "COMMITMENT" (`/donor-privacy-policy`), "THIRD-PARTY" (`/fundraise`), "RECOGNITION" (`/legacy-circle`), and the h1 "NEWSLETTER SIGN-UP" (`/newsletter-sign-up-form`, also at 768). Between 1101 and 1180: "QUESTIONS?" (`/new-families`), "SPECIALISTS" (`/apply`), "DOCUMENTS" (`/boardofdirectors`), "ASSISTANCE" (`/family-resources`), "TOMORROW" (`/our-home`), and "COMMUNITY" (`/respite-giving-society`). At 320 three h1s break ("ENRICHMENT", "FUNDRAISER?", and "NEWSLETTER"). This is the first thing a volunteer sees under the Volunteer title, and it reads as sloppy. Evidence: [`/volunteer` at 1440](design-review-evidence/break-volunteer-1440.webp), [`/seedsofgratitude` at 1440](design-review-evidence/break-seeds-1440.webp), [`/specialized-care` at 1280](design-review-evidence/break-care-1280.webp). Selector: `.sec-h .bd`. | Set `overflow-wrap: normal` (and `hyphens: manual`) on `h1` and `h2`, then make the words fit: cap `--step-h2-bd` in the two-column layout at about 2.5rem, or give the heading five columns, or raise the stacking breakpoint from 1100 px to about 1320 px so the heading sits on top sooner. At 320, drop the h1 one step. Add a "no word spans two lines" test for `h1`, `h2`, and `.btn` to `scripts/check-overflow.mjs` at 1440, 1366, 1280, 1180, 1101, 768, and 320. | |
| D3 | med | Imagery, privacy | **A name badge is in frame on phones.** On the home page below about 768 px, the Horse Camp photo's crop (`.photo--horse`, `object-position: 47% 0%`, 4:3) includes the volunteer's clip-on badge. The name is readable in the source file (`docs/photos/horse-camp-girl-on-horse.jpg`) and close to readable on a 3x phone. At 768 and up the paint hides it. The brief says no name badges in frame. Evidence: [badge at 390](design-review-evidence/badge-390.webp) (shrunk so the name can't be read here). | Crop the phone frame above the badge, or move the mint edge up over the shirt as it is on desktop, or retouch the badge blank in the site's copy of the photo. Then look at every other photo with staff or volunteers for badges and lanyards at 390. | |
| D4 | med | Layout, legibility | **The block schedule is squeezed on desktop.** On `/scheduling` at 1440 the four day tables sit two across, each with a label column and a narrow value column, so every time wraps to three lines ("6:30 AM to / 7:30 AM, 1 / hour"). The section runs more than 2,000 px beside a heading column that is empty below "Block schedule OPTIONS." It is also the one section whose right edge runs to the container (1376) while every other section stops at the measure (1270). On a phone the same content is clear: label, then "6:30 AM to 7:30 AM, 1 hour" on one line. Evidence: [1440](design-review-evidence/scheduling-1440.webp), [390](design-review-evidence/scheduling-390.webp). Selector: `#blocks .facts--blocks`. | Give each block one row with three parts (block name, hours, and length) at the body measure, one day group under the next, or build a real table with the blocks down the side and the four day groups across. Either way no value should wrap. Keep the phone layout. | |
| D5 | med | Layout | **Short headings sit alone beside tall lists.** Day 10's lesson was "don't pair a short heading column with a tall list." At 1440, 26 sections leave more than 450 px of the four-column heading column blank under a two-line heading. The worst: `/scheduling` blocks (2,038 px), `/anastasia-abshire-memorial` (1,605), `/donate` "Questions about GIVING" (1,573), `/our-mission` "OUR STORY" (1,346), `/f-a-q` (1,298), `/legacy-circle` "Ways to leave A LEGACY GIFT" (1,253), `/family-resources` tuition (960), `/campaign` (913), and `/cathymarkley-memorial` (904). Once the heading scrolls away, the reader has a third of the screen blank on the left and loses the section's name. Evidence: [`/donate` questions](design-review-evidence/donate-questions-1440.webp), [`/donate` whole page](design-review-evidence/donate-1440.webp), [`/our-team`](design-review-evidence/our-team-1440.webp). Selector: `.sec-h` beside `.sec-body`. | For any section whose body runs past about one screen, either stack it (heading across the top, body below at the measure) or keep the heading in view with `position: sticky; top: calc(var(--header-h) + 24px)` at 1101 px and up. Sticky is the smaller change and gives the column a job. Long lists (FAQ, the timeline, and the memorial letters) read better stacked. | |
| D6 | med | UX, phone | **On a phone, the number and Donate leave the screen after the first scroll.** Below 768 px the header is `position: relative` and there is no dock. The pages are long, so on most of every page a parent can't call or give without scrolling back to the top or down to the footer. The task was "the phone number in one tap from every page." Evidence: [`/new-families` scrolled](design-review-evidence/new-families-scrolled-390.webp), [first screen](design-review-evidence/home-first-390.webp). | Make the header's second row (the number and Donate) stick to the top on phones, about 60 px tall, or add a two-item dock at the bottom ("Call" and "Donate"). Keep the logo row scrolling away so the photo still gets the screen. | |
| D7 | med | UX, information architecture | **Enrolled families have no direct way in.** The header's "For families" goes to `/new-families`, which is for prospective families and links to neither the family portal nor scheduling. "Family portal" is in the footer and the menu, and "Scheduling" is in the menu only. A current family needs two taps and has to know to open the menu. These are the people who come back most often. | On `/new-families`, add one text link in the title band: "Already enrolled? Family portal and scheduling." Add "Scheduling" to the footer's For families list. Consider pointing "For families" at a short choice (new or enrolled) at the top of `/new-families`. | |
| D8 | med | Brand fit, imagery | **Thirteen pages have no photo, including five donor pages.** `/respiteball`, `/luncheon`, `/respite-giving-society`, `/tax-credit`, and `/legacy-circle` open on a color band and stay text-only to the footer. So do `/lopez-luncheon`, both newsletter pages, the privacy policy, `/tourguestform`, and the three memorial pages (those last three are right to stay quiet). Haydn picked this concept for its photos of kids, and the Giving Society and Legacy Circle pages are where a donor decides. Without a face they read as a different, plainer site. Evidence: any of those URLs at 1440. | Give the five donor pages a title photo or one photo band each from `photos.md`. `wilderness-camp-group`, `katies-garden-group`, `staff-hug-boy`, `day-camp-hug`, and `petting-a-horse` aren't on any page yet; check each one's size and crop first. Leave the memorials, the privacy policy, and the two thank-you stubs as they are. | |
| D9 | med | Legibility, phone | **Montserrat Light is used below display size on phones.** At 390 the light (300) lead-in of every section heading is 22 px (on 38 pages), and parent quotes are set in Light at 22 px over several lines (`/`, `/colorado-gives-day`, and `/gift-confirmation`). White Light on crimson at that size is thin for a tired reader, and the brief limits the light weight to display sizes. Selectors: `h2 .lt`, `.quote p`. | Under 768 px, set `.quote p` to weight 400, and the `h2 .lt` lead-in to 400 (or keep 300 only at 24 px and up). The light-and-bold contrast still reads at 400 against 800. | |
| D10 | low | Calls to action | **On laptops the title band's button is below the first screen.** At 1366 by 768 and 1280 by 720 the title band's button ends at about 805 px (on a 720 px screen) and 864 px (on a 768 px screen), under the fold. The header still has "For families," the number, and Donate, so no task is blocked. | When D1 makes the photo taller, tighten the band: trim the title band's top padding and let the lede run wider (nine columns) so the button stays near 700 px at 1366 by 768. | |
| D11 | low | Legibility | **Some content text is 16 px.** Staff and board roles on `/our-team` (16 px serif), the labels under the impact figures on `/donate` and `/our-financials` (16 px under a large number), source lines, and the footer's address, hours, and preview note. Evidence: [`/our-financials`](design-review-evidence/financials-1440.webp). | Set roles and figure labels at the body size (18 to 20 px). The footer's link lists can stay at 16 px bold; lift the address, hours, and preview note to 17 or 18 px. | |
| D12 | low | Imagery | **The same photos repeat across pages** while much of the 64-photo inventory goes unused. `teens-shaving-cream` is the title of `/our-mission` and a band on `/programs`. `horse-camp-boy-helmet` is on `/activities` and the title of `/our-financials`. The Wilderness Camp wheelchair camper is on the home page and `/activities`. `garden-shed-volunteers` is on `/donate`, `/fundraise`, and `/volunteer`. `beam-signing` is on `/our-home` and `/campaign`, and the aerial is on `/our-home` and `/new-families`. | Give each page its own title photo. Not on any page yet: `dress-up-butterfly`, `prom-pink-dress`, `petting-a-horse`, `police-dog-visit`, `boy-garden-harvest`, `katies-garden-group`, `wilderness-camp-group`, and `volunteer-two-toddlers-slide`. | |
| D13 | low | Copy | **At least three headings we wrote are questions.** "Still have QUESTIONS?" (`/new-families`), "Ready to START?" (`/f-a-q`), and "Want to DO MORE?" (`/lopez-luncheon`) aren't in the crawl. Check "Have a story TO TELL?" (`/family-portal`) against the crawl too. The org's own question headings ("Will you help us provide this important care?", "Who can I invite?", "Weren't able to join us?", and "Interested in hosting a fundraiser?") stay as they wrote them. | Turn the three into statements: "Questions and answers," "Start as a new family," and "More ways to help." Leave the org's own. | |
| D14 | low | Layout | **The body's right edge is a near miss at 1280.** Body text ends at x 1213 and the container at 1223, 10 px apart, which reads as a mistake. At 1440 the gap is a clear 106 px (1270 and 1376). | Let the body fill its eight columns from 1101 to about 1320 px (`max-width: none` in that range), and keep the 68ch measure above it. | |
| D15 | low | Phone | **At 320 px the header is 194 px tall** in three rows ("For families" drops to its own row), a third of a small phone's first screen. Evidence: [320](design-review-evidence/header-320.webp). | Under 360 px, shrink the logo to about 104 px or drop the word "Menu" (keep it for screen readers) so "For families" stays on the first row. | |
| D16 | low | SEO and sharing | **Share images and descriptions.** On `og-give.jpg` the paint sits on the girl's hands and touches her chin, and on `og-families.jpg` it touches the girl's chin. About 20 meta descriptions run past 160 characters (`/our-mission` is 193), so search results will cut them. The 404's description is 21 characters. Evidence: [all seven](design-review-evidence/og-images.webp). | Recompose those two cards with the faces clear of the edge by about 30 px. Trim descriptions to 155 characters, with the fact that matters first. | |
| D17 | low | Imagery | **Two awkward crops that aren't faces.** The beam-signing band on `/our-home` and `/campaign` puts a bystander's legs in the left third of the frame. On `/tour` at 390 the sign above the door is cut to the bottom half of "Care." | Shift `beam-signing` right so the frame holds only the signer. On `/tour` at 390, lower the crop so the sign is either whole or out. | |

AI-slop hits go in this table too. None of the banned patterns defines a page here; see the audit below.

## AI-slop audit

Checked on the running preview, every page, at 1440 and 390.

| Banned pattern | Verdict (pass/hit) | Where | Finding |
| --- | --- | --- | --- |
| Generic purple, blue, or indigo gradients and glowing blobs | pass | No gradients anywhere except the brush-pass mask. | |
| Glassmorphism as the default layout (frosted panels, blur, translucent stacked cards) | pass | None. | |
| Stock landing skeleton (centered hero, three icon feature cards, CTA band) | pass | The home page is photo, band, photo, band, left-aligned, with no icons and no card row. | |
| Emoji or checkmark bullet lists | pass | Plain bullets with a crimson marker on `/campaign`, `/scheduling`, and `/hugmanawards`. | |
| Inter, or system fonts only, with no typographic point of view | pass | Montserrat light and bold with Noto Serif, both the org's own. | |
| Gratuitous sparkles or stars, floating-orb backgrounds | pass | None. | |
| Stock marketing copy ("Empower", "Unlock", "Seamless", "Elevate", "Revolutionize"), em-dash-heavy prose, or invented copy | pass | No em dashes or spaced en dashes on any page. "Empowered" appears once, in the org's own equity statement on `/our-mission`. Parent quotes match the crawl word for word and are attributed "Respite Care parent." Three connective headings are ours and are questions. | D13 |
| Default shadcn/Tailwind looks (uniform rounded cards with soft shadows, identical card grids, SaaS-starter chrome) | pass | No cards and no shadows. Lists are type between rules. | |
| Fake testimonials or stats, abstract 3D illustrations | pass | Figures are from the 2024-25 Impact Report with the source and year beside them. | |
| Animation unrelated to the organization (generic fades, orbiting rings, particle fields) | pass | One motion, the brush pass, on the org's own brush edge. | |
| Uppercase, letter-spaced eyebrow labels over every section | pass | The light lead-in over each heading is sentence case, untracked, and part of the heading (the brand's own "Providing PEACE OF MIND" play). Tracked caps appear only on menu and footer group labels and quote attributions. | |
| Numbered 01 to 04 circles or rings marking steps or paths | pass | `/new-families` marks its steps with words ("First," "Then," and "Next,"), each with its own heading. | |
| Rows of equal-width text cards, and paired pill buttons in every section | pass | One solid button per block plus one or two text links, on every page. `/family-portal` "Tell us YOUR STORY" has two solid buttons, one for each of two separate forms, which is fair. | |
| Ledes or intros wrapped in quote marks | pass | Quote marks are only on real quotes. | |
| Wordy pages (home over about 450 words, or purpose unclear in five seconds) | pass | The home page is 290 words. `/donate` is 1,025 words on an inner page, long but all the org's own; D5 covers how it reads. | D5 |

Standing checks from Haydn's earlier rounds:

| Check | Verdict | Note |
| --- | --- | --- |
| Nothing generic or "AI future" left | pass | |
| Balance and modern type: no dead gaps in a column | fail | D5 (empty heading columns), D4 |
| Every step has its own visible heading | pass | `/new-families`: five headed steps |
| No drifting or auto-scrolling marquees | pass | Community partners on `/respite-giving-society` are a static two-column list |
| Generous spacing, especially header to first heading | pass | Section rhythm is even at every width. On the home page the gap from the photo to the headline is right. |
| Phone first screen isn't jammed | pass | [390 first screen](design-review-evidence/home-first-390.webp). Headings stack below 1100 px. |
| Captions, crossfades, and scroll-linked photos never overlap | pass | No captions or crossfades |
| Accents never recolor the type they decorate | pass | The edge is a separate SVG |
| One grid, edges aligned at 1440, 1280, 1024, 768, 390, and 320 | pass, with D14 | Left edges land on two lines at every width (the gutter and column five). No sideways scroll at any of ten widths. |
| Text in a narrow measure or beside empty columns (Day 13) | fail | D4, D5 |
| Lonely headings, broken words | fail | D2 |
| Paint never covers a face; no text over a child | fail | D1. No text sits on any photo. |

## Science-led check

| Rule | Status | Where | Note |
| --- | --- | --- | --- |
| 1. Lead with real people and genuine smiles | partly met | Home, and 26 inner pages with a title photo | The home page opens on a boy laughing among bowling pins, and every photo is the org's own. It is undercut where paint or the crop removes the face on laptops (D1), and on the five donor pages with no photo (D8). |
| 2. Concrete impact of one gift | partly met | `/tax-credit`, `/seedsofgratitude` | The tax-credit example (a $1,000 gift costs $357 after tax) and "$1,000 per seed" are concrete. The org publishes no "what $50 funds" line, and none is invented. The average hourly rate ("only $5.00 per hour per child," with "our cost is significantly higher") could sit beside the Donate button as the nearest true thing. |
| 3. "Gift," not "Donate" | partly met | Buttons say "Donate" and "Donate now," the org's words | "The gift of time," "The gift of respite," and "One of the most valuable gifts you can give" carry the word in headings. Keep the org's button label; this is theirs to test. |
| 5. Precise numbers | met | `/donate`, `/our-financials` | 163, 58,032, 5,692, and 201, with the report and year. Not a stat strip on the home page. |
| 8. Three related claims | met | `/our-mission` "What we're MADE OF" | Peace of mind, Enrichment, and Opportunity, the org's own three. |
| 9. Rounded buttons and photo frames | partly met | Buttons | Buttons have a soft, hand-cut radius. Photos are full bleed with painted edges, which is the approved look and softer than a hard rectangle. |
| 13. Statement headlines | partly met | All pages | Most headings are statements. Three of ours are questions (D13); the rest of the questions are the org's own. |
| 15. Who it is (and isn't) for | met | Home hero, `/new-families`, `/f-a-q` | "For children and teens, ages 6 weeks to 18 years old" is on the first screen. The FAQ says who qualifies and that care is not in the home. |
| 17. Words match the picture | met, except D1 | Title bands | No text on any photo. "Join our team" over a staff member and child, "Our new home" over the building, and "Your time" over a volunteer all match. On laptops the match breaks when the face is gone. |
| 6. Specific social proof | met | Home, `/gift-confirmation`, `/colorado-gives-day` | Real parent quotes, exact, including "looooooves." |
| 11. Write as a person | not applicable | | The org writes as "we" and its words stay. |

## Brand rationale

The builder's rationale, as written in `HANDOFF.md`:

- **Type.** Montserrat, the face your own site uses, in the play it already makes: a light 300 lead-in over an 800 capital payload ("Respite Care gives / THE GIFT OF TIME"). Every page title and section heading uses that pair. Body text is Noto Serif, the body face on your current site, so families meet a familiar voice. It's at least 18px on phones and 20px on desktop. Both fonts are self-hosted with their OFL licenses in `public/fonts/`.
- **Color.** Your brand colors, each with one role (`src/styles/tokens.css`):
  - Crimson `#AA384C` is the paint that leads: the hero, page title bands, the Donate band, and primary buttons on white.
  - Teal-navy `#1D495B` is all text on light grounds, the dark bands, and the footer.
  - Mint `#D1E6D5` is relief bands only.
  - White is ground and text on color.
  - The slate blue `#7B92AC` isn't used, because white on it is only 3.2:1.
  - With "more contrast" on, crimson and navy deepen. Forced-colors mode hides the painted edges and gives buttons a border. Meaning never rests on color alone: links are underlined and buttons are labeled.
- **Layout.** One container and one 12-column grid on every page. Photos run full bleed, never cut into shapes, and nothing is laid over a photo. Each band joins the next with a hand-painted brush edge in the band's own color, reaching into the photo above it only across floor, grass, or sky, never a face. Inner pages use one row shape: a light-and-bold heading in the first four columns and the words in the next eight, at one reading measure.
- **Motion.** One: an edge marked to draw paints itself across the page in a single brush pass as it scrolls into view. It runs on the home page and nine inner pages. It's CSS only, on a registered `--pass` property and a `view()` timeline. It runs only where the browser supports scroll timelines and the visitor hasn't asked for less motion. Otherwise every edge is simply painted.
- **Style board.** No idea is borrowed from the shared board. The brush edge is Respite Care's own: the current site already joins its sections with white brush strokes, and this build gives them the brand's colors. I considered "two colours, two jobs" and didn't use it. Crimson leads both the family path and giving on your site, and splitting them would have put a fifth color on the page.

### Reviewer's swap-test verdict

- **Type: passes.** Light-over-bold-caps Montserrat is this org's own heading voice ("Providing PEACE OF MIND"), and Noto Serif is its body face. On another nonprofit it would be a borrowed mannerism. Two claims need work: the light weight is used below display size on phones (D9), and bold caps at 54 px in a four-column heading break words (D2).
- **Color: passes.** All four colors are the org's, each has one job, and the build checks every pair. Crimson leading both families and giving is a fair call and is explained.
- **Layout: split.** The painted edge passes and is the most specific thing on the site: the org already joins its sections with brush strokes, and nobody else in the series has it. Two sentences in this bullet are not true of the running site. "Never a face" fails on at least nine pages at laptop sizes (D1). And the inner-page row (heading in four columns, words in eight) would move onto any site unnoticed; it is the part that produces the empty columns and broken words (D2 and D5). The edges and photos carry the inner pages, so the pages without a photo (D8) pass the swap test least.
- **Motion: passes.** A brush pass on a brush edge means "this band is being painted in," and it would mean nothing elsewhere. It is one motion, tied to scroll, and it moves no text.
- **Style board: fine.** Borrowing nothing is the right call here and the reason is written down.

## Accessibility notes

- **Contrast.** `scripts/contrast.mjs` passes all 29 pairs, in the default palette and with more contrast on. The lowest text pair is crimson on mint at 4.73:1 (quote attributions, 16 px bold caps). Spot checks agree: white on crimson 6.21:1, and navy on mint 7.42:1. No thin gray text anywhere. The one legibility concern is weight, not color (D9).
- **Keyboard and focus.** Tab order on the home page is skip link, logo, four links, Menu, For families, the number, Donate, then the page in reading order. Every stop shows a 3 px ring (navy on light grounds, white on crimson and navy) and stays in view under the sticky header. The menu opens with Enter and closes with Escape. [Menu at 1440](design-review-evidence/menu-1440.webp), [menu at 390](design-review-evidence/menu-390.webp).
- **Headings.** One h1 on every page, and no skipped levels on any of the 40 pages.
- **Alt text.** Every photo has alt text that describes the scene and names no one. No child is named anywhere in page text, alt text, or file names as served.
- **Forms.** The site has no form fields. Every form is a link to the org's own form, labeled with where it goes ("This is Respite Care's own form, on Google Forms"), and nothing posts from the preview.
- **Tap targets.** At 390 every button, header link, footer link, and stand-alone text link is at least 48 px. The only smaller targets are links inside sentences, which is allowed.
- **Zoom.** At 200% (640 CSS px wide) the layout reflows to the phone layout with no sideways scroll.
- **Reduced motion.** With `prefers-reduced-motion: reduce` there are no animations and no mask; every edge is simply painted.
- **Forced colors.** Emulated in Chromium: the edges are hidden, buttons get a border, and the page reads in order. [Capture](design-review-evidence/forced-colors-new-families.webp). Chromium's emulation doesn't repaint the bands, so check once in Windows High Contrast before handoff.
- **Open issues:** D1 is also an accessibility problem in spirit (the alt text describes a face the sighted visitor can't see), and D6 makes the number hard to reach on a phone.

## Motion and aliveness

The brush pass works. On the home page three edges are marked to draw (under the Horse Camp, Wilderness Camp, and playground photos). Sampled every 130 px of scroll, each one's `--pass` runs from about 0% as the edge enters the screen to 110% by the time it reaches mid-screen, then holds. It reads as a band being painted in, so it does mean "a new section begins." [Mid-pass at 1440](design-review-evidence/motion-mid-1440.webp).

Nothing else moves: no transitions, no load animation, no hover motion beyond a thicker underline and a darker button, and no text moves while someone reads it. The site feels alive because of the photos and the paint, not the motion, which is right for this audience. The limit is that the motion is only as good as the photo above it, so D1 comes first.

## What works and should stay

- The home page at every width: [1440](design-review-evidence/home-1440.webp), [390](design-review-evidence/home-390.webp), [first screen at 1440](design-review-evidence/home-first-1440.webp).
- `/new-families` as a path: who we serve (ages, what qualifies, the sliding fee scale, CCCAP, FSSP, and Medicaid), then the form, then who to talk to, then a tour, then the FAQ. A tired parent gets ages, cost, and the number without leaving the page. [1440](design-review-evidence/new-families-1440.webp), [390](design-review-evidence/new-families-390.webp).
- Lists set in type between rules, never cards.
- One solid button per block, in the org's words ("Start as a new family," "Volunteer interest form," "Open ChildPilot," and "Sign up for a tour").
- Every outside form is labeled with where it goes.
- Titles are short and distinct, and each page family has its own share image.

## Fixes made

None by the reviewer. This thread reviews and doesn't change the site.

## Remaining / deferred

All 17 findings are open: 2 high, 7 medium, and 8 low. Don't ship with D1 or D2 open.
