# The Eyepiece

A child looking at the survey instrument on the hill gives us the shape of the whole visit. Two tiny views of a generator and a fluorescent mineral sit inside the mission, then the same circle becomes a working lens that visitors can slide across the exhibits.

## Using the concept

Open [index.html](index.html) directly or serve this folder under any static path. No account, build step, remote font, or network request is needed to view it. The museum and booking links leave the preview.

**Museum Tickets** is the only filled header button because the largest audience is deciding whether to visit. Donate stays beside it. The hours and address link directly to WMMI, and Field trips goes to the school tour page. The phone also gives Plan your visit its own text link beside Field trips. It opens a local admission panel with the address, rates, tickets, directions, and hearing guidance. Escape closes any open dialog.

## Type, color, and layout

Unbounded at 250 gives the mission wide, open counters like the eyepiece and enough room for little views between words. The exhibit names use 280. DM Sans keeps the familiar shape of the museum's visitor information and fits both the hours and street address into short lines. Body text is 18 px on phones and 19 to 20 px on desktop. The Latin variable files come from Google Fonts via Fontsource, with both SIL licenses in [fonts](fonts/).

| Role | Token | Value |
| --- | --- | --- |
| Reading surface | `--paper` | #FFFFFF |
| Reading text | `--ink` | #222222 |
| Museum identity, actions, and the exhibit room | `--maroon` | #7D0C00 |
| Footer and button hover | `--deep` | #4A0700 |
| Support area and highlights on dark fields | `--cream` | #E9E3B8 |

WCAG relative luminance ratios are symmetric. These cover normal and hover text, icons, controls, boundaries, and focus indicators. Copper, logo black, and logo maroon stay in the original logo.

| Pair | White | Cream |
| --- | ---: | ---: |
| Ink | 15.91:1 | 12.23:1 |
| Maroon | 10.91:1 | 8.39:1 |
| Deep maroon | 15.89:1 | 12.22:1 |

Photo controls have opaque surfaces. The eyepiece has both a white rim and an ink edge. Focus uses maroon on light fields, cream on dark fields, and double outlines on photographs. Forced colors retain control boundaries.

All sections use the same frame, 92% of the viewport up to 1640 px and 90% on phones, with twelve columns. At 1440 px the frame starts at 58 px, at 1024 it starts at 41, at 768 it starts at 31, and at 390 it starts at 20, rounded. The hillside alone runs past the frame. The wide exhibit photo uses six columns, with one clear column before the five-column list. Below 1000 px the picture follows its own title. School and support photos trade the five-column position and share the outer edges. The body measure caps at 65ch.

## Motion and interaction

Scroll moves one optical center across the selected exhibit. A clipped second copy samples the same point at higher magnification. The surrounding picture, words, and camera all stay still. The school group never passes under the lens. Tap or drag across the middle of the exhibit picture or focus the lens and use arrow keys to take control. The magnifier button switches it off and on. Selecting a different exhibit opens its own view. On wide screens one stays open so the image and index stay together.

The CSS view timeline runs only with support and no motion preference. Reduced motion keeps the lens fixed until the visitor moves it. With scripting disabled the photographs and native disclosures work on their own, and the admission and photo links have direct destinations.

## Extending the idea

| Destination | Treatment |
| --- | --- |
| Plan your visit and tickets | Expand the admission panel into the page. Keep hours and directions together, followed by rates, access notes, and one FareHarbor action. |
| Exhibits and campus | Give each indoor machine and outdoor stop a full photograph with the same adjustable lens. Put seasonal conditions beside the stamp mill. |
| Reynolds House | Start outside the picket fence. Move the lens across the dining room details and keep the reservation link with the tour information. |
| Education | Lead school groups to the tour inquiry. Group in-reach, out-reach, and kits by where the lesson happens. Give STEAM Camp and Homeschool Days their own pages with eligibility and registration. Use the lens on specimens. |
| Events, lectures, and rentals | Use a date list with linked event names and a separate venue index. Show an empty room before booking information. |
| Research library | Put access terms and the catalogue first. Use the lens to read a row of publication spines. |
| Donate, Membership, Volunteer, and Legacy gifts | Give each page one distinct action with its own cost, eligibility, or contact. Keep artifact gifts separate from financial gifts. Show the people who make the visit possible. |
| Mission and history, Team, and Contact | Put the history in readable text beside the collection. Use only confirmed names on Team and direct departmental links on Contact. Keep people outside the magnifier. |

## Photography and copy decisions

All pictures come from the [museum inventory](../../docs/photos.md). The original stacked mark is unchanged. The opening view crops `homeschool-surveying-campus.jpg` to the group on desktop and keeps the hill on phones. The expand control shows the whole photograph. The two decorative details are crops of `red-generator.jpg` and `fluorescent-minerals-close.jpg`. The exhibit views use `corliss-engine-hall.jpg`, `gold-panning-hands.jpg`, `fluorescent-minerals-close.jpg`, and `stamp-mill-tramway.jpg`. The remaining pictures are `inreach-girl-minerals.jpg` and `docent-kids-machine-hall.jpg`. The learning picture shows an in-reach activity. It does not promise that activity on every field trip.

- The [homepage](https://wmmi.org/) supplies the shortened mission and stamp mill text. The [campus page](https://wmmi.org/plan-your-visit/outdoor-exhibits-and-historic-campus.html) supplies the gold and mineral descriptions. The [school page](https://wmmi.org/education/school-trips.html) supplies the 35-ton engine and the shortened sentence about customization. The school-tour context stays with the engine so the copy makes no daily demonstration promise.
- The [exhibits page](https://wmmi.org/plan-your-visit/exhibits.html) supplies regular hours. The address and phone are from WMMI's footer. The [donation page](https://wmmi.org/get-involved/donations.html) supplies the support heading and paragraph. No testimonials, gift amounts, or individual names were added.
- **Suggested clarification.** [Admission](https://wmmi.org/plan-your-visit/) includes age three with a paid adult. [Tickets](https://wmmi.org/plan-your-visit/tickets.html) says under three. This preview follows Admission and the supplied brief. Confirm the cutoff before publishing and make both pages agree. The [brief](../../docs/brief.md) also flags differing mission statements. The assigned line uses the homepage wording exactly.

## Verification

From the repository root with the pinned dependencies installed, run `timeout 180 node sites/wmmi/concepts/gpt/screens/shoot.mjs`. Playwright serves a nested path from local files and blocks external requests. The first screens are lossless PNGs. The full captures use indexed PNGs to keep the folder small. They use reduced motion, scroll through the page to load the photographs, and return to the top. Mobile is Chromium touch emulation at 390 × 844 and twice the pixel density.

The script checks control size, shared margins, overflow, dialogs, keyboard selection, and lens behavior. The optional `--inspect` pass also writes temporary intermediate frames and additional widths for visual review. I checked 1440 × 900 and 1440 × 1110, tablet layouts, the 390 phone, and intermediate lens positions. The checks cover the local concept only. No external pages were loaded and no transactions or inquiries were submitted.
