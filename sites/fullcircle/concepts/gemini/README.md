# The Circle on Seventh

Model: Gemini 4 Neon (concept key: `gemini`)

## 1. The idea

The Circle on Seventh translates Full Circle's grey clapboard building at 115 E 7th St., its red-orange trim, and its round painted bilingual medallions into a warm, direct community front door for Leadville and Lake County. Real mountain youth photos and Full Circle's mural-wall staff portraits lead the site, anchored by a tactile circular program dial where visitors turn through 4th grade, middle school, high school, and mentoring since 1991.

## 2. Type

Three Google Fonts families (none used on Days 1 to 7, all with full Spanish diacritic support for `á`, `é`, `í`, `ó`, `ú`, `ñ`, `¡`, and `¿`):

- **Young Serif** (display headings, pull quotes, medallion titles, and staff names): a sturdy, warm, round-terminal old-style serif whose soft curves echo both the hand-painted wooden medallions bolted to 115 E 7th St. and the circular eight-figure emblem, without feeling stiff or corporate.
- **Onest** (body copy, navigation, and buttons): an open, civic-minded sans serif with generous counters and crisp readability at small sizes on phones, making phone numbers, eligibility details, and bilingual text effortless to scan.
- **IBM Plex Mono** (kickers, street address, hours, phone numbers, and eligibility badges): gives practical operational facts like `115 E 7th St.` and `Monday to Thursday, 8:00am to 4:00pm` the crisp legibility of alpine trail and community noticeboard signage.

## 3. Palette

Every color comes directly from Full Circle's fixed logo purple, the 115 E 7th St. building exterior, the round bilingual facade signs, the indoor rainbow mountain mural, and the golden aspens in their own photos. Flat solid fills and crisp ink rules are used throughout, with zero gradients or glowing blobs.

| Token | Hex | Role | Measured WCAG contrast |
| --- | --- | --- | --- |
| `--snow` | `#FAF7F2` | Primary page ground (warm Leadville snow paper) | 16.48:1 with `--ink` (AAA) |
| `--snow-bright` | `#FFFFFF` | Cards, ledger panels, and bilingual plaque | 17.61:1 with `--ink` (AAA) |
| `--clapboard` | `#EAEDF1` | Get help section and footer (grey clapboard siding) | 14.99:1 with `--ink` (AAA) |
| `--lilac-wash` | `#F3EDF7` | Mentoring section wash (quiet tint of logo purple) | 15.32:1 with `--ink` (AAA) |
| `--dusk` | `#1F112B` | Donate and parent quote section (mountain dusk and mural peaks) | 16.75:1 with `--dusk-text` `#FAF7F2` (AAA), 11.49:1 with `--dusk-muted` `#D6CBE0` (AAA) |
| `--ink` | `#21132B` | Primary text, borders, and crisp 2px ink rules | 16.48:1 on `--snow` (AAA) |
| `--ink-muted` | `#4E3E59` | Secondary copy, captions, and eyebrows | 9.11:1 on `--snow` (AAA), 8.29:1 on `--clapboard` (AAA), 8.47:1 on `--lilac-wash` (AAA) |
| `--plum` | `#5C2774` | Full Circle's fixed logo purple; Become a mentor, Donate header button, links | 10.51:1 with `#FFFFFF` (AAA), 9.84:1 on `--snow` (AAA), 9.15:1 on `--lilac-wash` (AAA) |
| `--plum-deep` | `#431A56` | Plum button hover state | 13.81:1 with `#FFFFFF` (AAA) |
| `--vermilion` | `#B53516` | 115 E 7th St. red-orange trim; Get help button and clapboard accent rail | 6.02:1 with `#FFFFFF` (AA+), 5.64:1 on `--snow` (AA+), 5.13:1 on `--clapboard` (AA) |
| `--teal` | `#165E64` | Bilingual mission medallion ring; Español control, Spanish vision border, middle school stage | 7.45:1 with `#FFFFFF` (AAA), 6.97:1 on `--snow` (AAA), 7.01:1 on `#F4F9F9` (AAA) |
| `--gold` | `#F2C249` | Aspen leaves and mural sun; Donate CTA fill on `--dusk`, parent quote lead, mentoring medallion fill (never text on white) | 10.73:1 on `--dusk` (AAA), 10.55:1 with `--ink` (AAA) |

## 4. Motion

- **The turning circle dial (`#programs`):** Selecting any of the four painted medallions rotates the SVG pointer arc and gently turns the central Full Circle emblem into alignment, physically embodying "coming full circle" and the bolted circular signs on Seventh Street. Full keyboard arrow, Home, and End navigation works on the tablist.
- **Scroll-tied emblem turn:** The circular eight-figure mark in the header rotates slowly as the visitor scrolls down the page, reinforcing the circular motif without distracting from reading.
- **Calm vertical settle:** Content blocks rise 14px into place on scroll, and buttons and mural portraits lift 1px to 3px on hover with solid borders.
- **Reduced motion (`prefers-reduced-motion: reduce`):** Smooth scrolling is disabled, all transitions collapse to instant state changes, the scroll-tied header emblem stays still, scroll-revealed sections render immediately at full opacity, and clicking a medallion switches the active stage without turning the center emblem.

## 5. Inner pages

In a full build, the same visual grammar (snow ground, clapboard front-desk blocks, painted medallions, and mural-wall portraits) extends across six core routes:

- **Get help (`/get-help` or `/family-resource-center`):** Opens with the vermilion clapboard header rail, the two-business-day callback promise, direct `(719) 486-2400` phone button, and an embedded, plain-language Self Referral Form above the fold, plus a clean tab or link for the Partner Agency Staff Referral Form and verified hours.
- **Mentoring (`/mentors` and `/mentor-match`):** Features the 1991 history, the four program goals, qualifications and time commitment (1 year, 4 to 6 hours per month, weekly contact), what Full Circle provides, the free-throw story, the Become a Mentor application form, the Google Form for referring a 4th or 5th grader, and the current-mentor Salesforce hours link right near the top.
- **Youth programs (`/youth-programs`):** Expands the circular dial into full pages or anchored chapters for 4th and 5th Grade SEL Adventure Groups (with clear referral eligibility), 6th through 8th Grade Middle School Adventure Groups, and High School (W(rec)k-Less, Youth Action Squad, and Be Awesome), paired with the Google Calendar of Events and CASEL's five competencies.
- **Family and immigrant services (`/family-immigrant-services`):** Splits cleanly into Immigrant Services (citizenship testing practice, legislation updates, DACA Information Nights, Know Your Rights, Driver's License Information Workshops, and legal/housing/food referrals with Adriana Rodriguez's team), Active Parenting (6-week bilingual classes with dinner and childcare), 1:1 Parent Coaching, and Growing Great Kids home visiting.
- **Donate (`/donate-here`):** Uses the deep mountain dusk ground with the five-band flat mural stripe, the diaper-program parent quote, concrete resource breakdowns from the annual report, direct one-time and monthly Colorado Gives buttons, 501(c)(3) tax receipt wording, and a link to the 2025 financial audit PDF.
- **Spanish version (`/es/`):** Mirrors every route above in full, reviewed Spanish rather than leaving placeholder pages behind. In this homepage prototype, the header `Español` button links to `#espanol`, which displays Full Circle's published Spanish Misión and Visión alongside the full language-access commitment and direct phone number, so no unverified Spanish copy is invented.

## 6. Notes

- **Hours discrepancy:** The live site prints three conflicting sets of hours (footer: Monday to Thursday 8:00am to 4:00pm, Friday closed; home page: Monday to Friday 8:30am to 5pm; Family Resource Center: Friday 8am to 2pm and a Wednesday typo "1 9m-4 pm"). Per the brief, this prototype uses the footer hours everywhere and flags the conflict for staff confirmation before launch.
- **Mural text:** The staff portraits visibly show hand-lettered mural words behind the team, but per the brief those letters are not quoted as HTML copy.
- **Staff names and bios:** Linda Leal and Maira Martinez (whose bio also spells her name "Saira") have no photos on the live site, so they are named respectfully beneath the 8-tile mural and facade grid rather than given placeholder avatars. Outdated program contacts from older live pages are omitted; program questions route to `(719) 486-2400`.
- **Fonts:** Loaded via Google Fonts stylesheet in this static prototype (`Young Serif`, `Onest`, and `IBM Plex Mono`). A production build should self-host the WOFF2 files locally for privacy and zero third-party font requests.
- **Prototype checks:** Verified with Playwright in Chrome at 1440px, 1280px, 1100px, 960px, 768px, 640px, 480px, and 390px with zero horizontal overflow, working keyboard and click tab switching on the circle dial, and all assets plus screenshots kept well under 8 MB.
