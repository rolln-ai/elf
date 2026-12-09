# Design review: Roice-Hurst Humane Society

- Reviewer thread: `Elf Day: roicehurst design review` (not yet run; the builder filled in the Science-led check and Brand rationale below as its own account, for the reviewer to test)
- Preview URL: https://elf-roicehurst.vercel.app/
- Old site compared: https://rhhumanesociety.org/ (down on Dec 9, 2026; crawl in `docs/crawl/`, photos in `docs/photos/`)
- Reviewed at: (America/Denver)
- Status: open

## Scope

Visuals and brand fit, UX (including mobile), calls to action, accessibility, motion, how titles, headings, and share imagery show up in the design, and an AI-slop audit against `BUILD_STANDARD.md` ("No AI-slop design").

## Findings

| ID | Severity (high/med/low) | Area | Finding | Recommendation | Resolution |
| --- | --- | --- | --- | --- | --- |
| D1 |  |  |  |  | fixed / deferred (why) |

AI-slop hits go in this table too. A banned pattern that defines the page (the first screen, a page's main element, or a system used everywhere) is high. One that shows up in a single section is medium.

## AI-slop audit

Check the running preview against every banned pattern. Mark each one pass or hit, say where it shows up, and link the finding.

| Banned pattern | Verdict (pass/hit) | Where | Finding |
| --- | --- | --- | --- |
| Generic purple, blue, or indigo gradients and glowing blobs |  |  |  |
| Glassmorphism as the default layout (frosted panels, blur, translucent stacked cards) |  |  |  |
| Stock landing skeleton (centered hero, three icon feature cards, CTA band) |  |  |  |
| Emoji or checkmark bullet lists |  |  |  |
| Inter, or system fonts only, with no typographic point of view |  |  |  |
| Gratuitous sparkles or stars, floating-orb backgrounds |  |  |  |
| Stock marketing copy ("Empower", "Unlock", "Seamless", "Elevate", "Revolutionize"), em-dash-heavy prose, or invented copy |  |  |  |
| Default shadcn/Tailwind looks (uniform rounded cards with soft shadows, identical card grids, SaaS-starter chrome) |  |  |  |
| Fake testimonials or stats, abstract 3D illustrations |  |  |  |
| Animation unrelated to the organization (generic fades, orbiting rings, particle fields) |  |  |  |

## Science-led check

Check the preview against [docs/science-led-design.md](../../docs/science-led-design.md). Rule 1 (lead with people) always applies. For the others, mark each one met, partly met, or not applicable, and give the reason. Don't invent numbers or stories to satisfy a rule.

| Rule | Status | Where | Note |
| --- | --- | --- | --- |
| 1. Lead with real people and genuine smiles | met (builder's view) | Home first screen: Killian Odom, smiling, with Cypher. Each section after it pairs a named staff member or a volunteer with a pet. Inner pages open on a person and pet pair where Roice-Hurst has one (Adopt, Get help, Volunteer, Donate, About, Careers, Pack Walks) | Roice-Hurst has six staff photos with a pet and two volunteer photos. Pages without a fitting pair use one of their pet photos |
| 2. Concrete impact of one gift | not applied | Donate | Roice-Hurst publishes no per-gift outcome. The closest is "Raising just one litter of bottle baby kittens from birth to adoption can cost close to $1,000" on Kitten Season, which stays there. Nothing was invented |
| 3. "Gift," not "Donate" | partly met | The Donate page's main button is their own "Make Your Gift". The header and dock say "Donate" | The task fixes the header labels at Donate and Adopt |
| 5. Precise numbers | met | About and Animal Care Campus: "729 pets adopted, 874 spay/neuter surgeries performed on-site, 38,385 volunteer hours, 1,279 owned pets vaccinated, 1,156 Pet Pantry uses, and 1,039 nights of crisis boarding provided", in their sentence | No stat counters. The home page uses no numbers beyond "1963", "38 years", and "30 days", all theirs |
| 8. Three related claims | met | Home: "stay happy, healthy, and united with the families who love them" (their words) | |
| 9. Rounded buttons and photo frames | met | Pill buttons, 28 px photo corners, round "&" clasp, round name tags | |
| 13. Statement headlines | met | "Promoting bonds between pets and their people." "Not only find loving homes for pets, but keep them there." "Add a member to the family." "Get warm fuzzies." | All four are Roice-Hurst's own lines |
| 15. Who it is (and isn't) for | met | Lost and Found: stray dogs go to Mesa County Animal Services. Homeward Hounds: "Currently unavailable". Delta: sheltering is now Second Chance Humane Society. Volunteer: ages 12 to 15 need a chaperone | Their words in each case |
| 17. Words match the picture | met (builder's view) | A name tag appears only on a photo of that person and that pet. Give on red shows Leigh Ashman, who runs fundraising. Visit shows the front entrance. The Pancake aside shows Pancake and his adopter | |
| 16. Explicit recurring gift | met | Donate: "Set a Recurring Donation" is its own side of the "&" block, beside "Donate Supplies" | |

## Brand rationale

A short, specific reason for each choice, tied to this organization's identity, audience, content, and imagery. Apply the swap test: if a choice could move onto a generic SaaS site or another nonprofit's site without anyone noticing, it fails. Change it, or say why it stays.

- **Type:** Montserrat is the typeface in Roice-Hurst's own wordmark, so the whole site is set in it (self-hosted, variable weight). The one other face is an italic Playfair Display, used only for the joining word: the "&" in the clasp and the team roll, and "and" in the two headlines. It marks the bond the mission is about. Swap test: on another site the italic "and" would be decoration. Here it is the sentence "pets *and* their people".
- **Color:** Their brand navy (`#0f3580`), brand red (`#a02f36`), and the pale teal from their materials, on a warm paper ground. Red is kept for joining and acting: the seam, the clasp, the leash, the Donate button, and the Give section. Navy carries text and the mission.
- **Layout:** One center line runs down the home page. Each person and pet photo is split on it and closes on it. The five programs hang from it as a red leash with a ring at the end. The team roll, the "&" blocks on inner pages (dog fees & cat fees, lost & found, mission & vision), and the Visit block (history & today's hours) all face each other across the same line. The idea comes from their staff page, which lists every person with a pet. Swap test: a food bank or a museum has no reason to split a photo between two subjects.
- **Illustration and imagery:** No illustration. Their own photos, cropped so the gap between person and pet sits at the center. Their face mark (a lowercase r and h that make half a cat and half a dog) is the footer mark, and its two halves join there. A pet is named only where their site names it in that photo.
- **Motion:** Everything that moves is two halves meeting: a photo closing at its seam, the two halves of "Not only find loving homes for pets, / but keep them there." arriving from each side, name tags sliding together, the face mark joining. It is CSS scroll-driven animation inside `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. Without either, the page shows whole photos and still text, and that is the designed default.
- **Style-board idea:** none taken. The Day 8 direction was to give each site its own layout, so this one has no stacking cards, no arched frames, and no drifting photos.

## Accessibility notes

Contrast, keyboard and focus, headings, form labels, alt text, zoom, and `prefers-reduced-motion`.

## Motion and aliveness

Does the site feel custom and alive without being noisy or slow? What was changed after this review?

## Fixes made

## Remaining / deferred
