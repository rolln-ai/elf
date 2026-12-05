# Design review: builder self-review (first pass)

Dec 5, 2026, by the builder thread (Claude Opus 5.5) against https://ensightskills.elf.rolln.ai/ at 1440×900 and 390×844. This self-review comes **before** the separate design-review thread, which should start from the live site, not from this file.

## Brand rationale

- **Audience first.** Most of Ensight's visitors have low vision or are helping someone who does. Every choice is tested against that reader before it is tested against taste.
- **Type.** Atkinson Hyperlegible Next and Mono, designed by the Braille Institute for low vision readers. Letters that are easily confused (I l 1, O 0, b d p q) are drawn to differ. Body text is 20px (19px on phones) at a 1.6 line height. Headings are heavy and tight, so the hierarchy reads at low acuity.
- **Colour.** Only the logo's colours: black `#0B0B0B`, yellow `#FCD40C`, and white, plus two quiet supports (sun-wash and stone). Black on yellow is 13.7:1, and body text is 19.7:1.
  - Yellow is never text on white.
  - There are no greys for body copy, no gradients, and no shadows.
- **The idea, "Reading Window."** Ensight's clients use typoscopes (black cards with a slot that frame one line) and yellow reading guides. Here, photos sit in a thick black frame with a caption bar, like a typoscope. The key phrase of each page heading gets a yellow underline, like a reading guide, which draws once on load. See [art-direction.md](art-direction.md).
- **Style board.** Entry 02, "the name on the building", becomes the **1101** address sign for Fort Collins (Ensight's street number in yellow on black), with matching signs for Greeley (1900) and Denver. Entry 06 is proposed: "reading window" ([style-board-entry.md](style-board-entry.md)).
- **Variety against Days 1 to 4.**
  - Day 1 used a warm serif and Day 2 a slab.
  - Day 3 was a WeeCycle-style playful sans.
  - Day 4 used Besley and Figtree in navy and aqua.

  Day 5 is a black and yellow, hyperlegible, high-contrast system with no serif and no tint palette.

## Haydn's standing checks

| Check | Result |
| --- | --- |
| Lead with people | Home hero: Ensight's 2026 staff and supporters photo, uncropped faces, no overlay. Program cards each have Ensight's own photo of a client or clinician (the Curtis Strong Center card uses a logo tile). Get services leads with the front desk. |
| CTAs under the lede; Volunteer in header and hero | Hero: Get services (black), Volunteer (outline), and Donate (yellow) directly under the lede. Header on desktop and tablet: Volunteer, Get services, Donate. Phone header: logo and Menu, then Volunteer and Donate on a second row; the menu opens with all three buttons first. |
| Whole-card clickable cards, consistent grid | Program cards and post rows use a stretched title link. The whole card is the target, hover and focus fill it with yellow, and the "About …" label is a visual button. All cards are on one 3-column grid (1 column on phones), with equal heights per row. |
| Big impact section | Six figures on black in Atkinson Mono, 6,944 down to 302, with Ensight's closing sentence and a source link. No rounding. |
| Own video, prominent | "Ensight Skills Center and Curtis Strong Center Video" takes half the width on a black band, right after the programs. It loads on click only. |
| Colorado Gives Day only if Ensight uses it, never a modal | Ensight's Nov 23 appeal uses it. Its own line appears once, inline in the give section, and hides on Dec 9. |
| Style board 01 or 02 | 02, as the 1101 sign. |
| No slop purple | No purple, gradients, glass, blobs, or emoji anywhere. |
| Reduced motion | The reading-guide draw is the only animation. It is off under `prefers-reduced-motion`. Forced-colors mode keeps every border and focus ring. |
| Generous spacing under the header | At least 64px from the header to the hero on desktop. |

## Measured (Dec 5, live host)

- **Lighthouse, mobile:** Performance, Accessibility, and Best Practices score 100 on Home, a program page, and a migrated post.
  - SEO is 69 only because the demo is noindexed on purpose.
  - The Donate page loses Best Practices points for PayPal's own third-party cookies inside its frame.
- **axe-core 4.11** (WCAG 2.0, 2.1, and 2.2 A and AA, WCAG 2 AAA rules, and best practices) at 1440 and 390 on 14 pages: 0 violations. The pages were Home, Get services, Donate, About, Staff, Contact, Programs, Volunteer, Blog, a post, Low Vision Rehabilitation, a category archive, a date archive, and the 404 page.
- **Copy check:** 664 pages, 0 findings.

## Science-led check

| Rule | Where |
| --- | --- |
| Real people, genuine smiles | Hero, program cards, video poster, volunteer photo |
| Precise numbers | 6,944; 4,989; 415; 402; 351; 302, exactly as Ensight published them |
| Concrete impact of a gift | Ensight's own ladder: "$25 helps put a talking watch or high-contrast kitchen tools into a client's hands", and so on |
| Suggest the middle gift | $50 of $25, $50, $100, and $250 is highlighted, as Ensight's appeal lists it |
| Social proof near the ask | Clients' quotes sit two sections above the give section, and the figures sit right above it |
| One primary action per screen | Get services is the black primary everywhere. Donate is always yellow. |
| Legibility for low vision | 20px body, hyperlegible type, 13.7:1 to 19.7:1 contrast, 48px targets, visible 3px focus rings, and no text on photos |

## Copy that Ensight did not write (for Ensight to approve)

All page text is Ensight's own, from ensightskills.org (pages, posts, and the Nov 23 and Jul 15 appeals). These pieces of interface text are new:

- **Home:**
  - the kicker "Colorado low vision specialists · 25 years"
  - "Questions? Call Fort Collins 970-407-9999"
  - "Drivers, mentors, readers, bilingual translators, and office help. Whatever your interests and abilities, Ensight offers a way to make a difference." (a summary of Ensight's own volunteer roles)
  - "Offices in Fort Collins and Greeley, and appointments at several Denver locations."
  - card buttons such as "About assessments"
  - the video plate "Play the video"
- **Get services:** the step titles ("Call or email us", "Complete the intake", and "Your low vision assessment") and the section headings ("How to start", "Who we serve", "Costs and insurance", and "Where we see clients"). The step text is Ensight's.
- **Give section:**
  - "Gifts go through Ensight’s PayPal giving page, where you enter the amount. To set up a recurring gift or a gift in honor of a loved one, reach out to our team…"
  - the ladder source line
- **Volunteer:** the role card labels ("Ask about driving", "Ask about mentoring", "Ask about reading", "Ask about outreach and translating", and "Ask about office help") and the "Questions" band.
- **Donate, "Ways you can give":** the band labels ("Online" and "Email our team") and the card buttons ("Give on PayPal", "Ask about monthly giving", "Ask about planned giving", "Ask about sponsorships", "Ask about in-kind gifts", and "Ask about tribute gifts"). The six titles and descriptions are Ensight's.
- **Signs:** "Open today, except holidays." / "Closed today." (worked out in the browser).
- **Other pages:** the 404 and 410 pages, the archive titles ("Posts from February 2011"), the preview banner, and the notes in the URL map.

## Open items for the design-review thread

1. **Fixed Dec 5 (phone CTAs):** under 560px the header has two rows. The logo and Menu sit on the first, and Volunteer and Donate share the second (y 104 to 152 on a 390×844 phone). After the independent review, all three hero buttons also fit the first view: Get services at y 724 to 772, and Volunteer and Donate at y 782 to 830. Volunteer is visible at the top of every page on phones. The photo caption is one line, and the kicker drops "· 25 years" on phones. See [captures/home-390-first-view.jpg](captures/home-390-first-view.jpg).
2. The Curtis Strong Center card has no photo. curtisstrongcenter.org blocked our crawler. Ask Ensight for a Greeley photo.
3. Migrated posts keep their WordPress structure (some tiny thumbnails and old embeds). The pages are clean and accessible but plain next to the designed pages.
4. Site search is not rebuilt (HANDOFF, open questions).

## Design-review thread

The independent review is [design-review-independent.md](design-review-independent.md) (Claude Fable 5.2, verdict "ship after fixes"). Fixes are in commit `5974a04`, deployed as `dpl_HN2V3TMNDbb7WoBNjotfDiQ5ghEx`. The Reading Window direction, the 1440 hero, and the two-row phone header are unchanged.

| # | Finding | Fix |
| --- | --- | --- |
| 1 | Ladder amounts wrap ("$10" over "0") | The amount column is sized to its content (`auto`, at least 4ch of the Mono face) and never wraps. All four amounts are one 32px line at every width. "Give $25" is now a yellow pill at rest. |
| 2 | Play button on faces | The play control is a labelled plate on the frame's caption bar, under the picture, and never wraps. Its hit area still stretches over the poster, so a tap anywhere on the picture plays. The plate hides once the player loads. |
| 3 | Video too small, no frame | The video runs the full container width (about 1,190px at 1440) in a typoscope frame with a 3px white edge, under the section heading and Ensight's mission. It is still click-to-play. |
| 4 | Phone hero 50px short | Fable's recipe: the caption is one line on phones ("Ensight staff and supporters"), the hero buttons are 48px, the gaps are tighter, and the preview strip is slimmer. Volunteer and Donate now end at y 830 of 844. Header Volunteer is unchanged. |
| 5 | Cards with no CTA | Volunteer roles and Donate's "Ways you can give" are whole-card links on the three-column card grid. Each has a black band with the brand mark and a label, and a visible button. Roles start an email about that role; one-time gifts go to PayPal, and the other five ways start an email to Ensight's team. On Volunteer, the contact card fills the sixth cell. No roles or gift types were added. |
| 6 | Blog rows repeat the tile | Post rows use a 360×240 thumbnail of each post's first picture (made at build time). The tile is the fallback only. |
| 7 | Stacked hero at 760 to 1100 | The side-by-side hero now holds down to 900px (two equal columns from 900 to 1100). At 1100×900 and 1024×768 the headline and hero buttons are in the first view (buttons at y 491 and 480). |
| 8 | Phone numbers break | Every `tel:` link is `white-space: nowrap`. |
| 13 | Impact figures | Two columns on phones, with 40px figures. At desktop the grid already fills the container with 96px figures. |

Skipped as asked: 9 to 12 and 14 to 16. Item 17 ("also know as a CCTV") is Ensight's wording and stays listed in HANDOFF.

Not yet checked by a person on the live host: the PayPal card on Donate (it is an embedded PayPal page). Click-to-play was tested in a local build of this commit: clicking the poster loads the youtube-nocookie player and moves focus to it.

Checks after the fixes: axe 0 violations on Home, Donate, Get services, Volunteer, Blog, and a post at 1440 and 390; copy check 664 pages, 0 findings.
