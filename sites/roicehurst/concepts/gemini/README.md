# Roice-Hurst Humane Society: "Side by Side" (Gemini 4 Neon)

## The idea

Roice-Hurst Humane Society's mission is "Promoting bonds between pets and their people," and its own staff directory pairs every person with an animal. This concept builds the entire homepage around paired frames and converging halves (finding loving homes and keeping pets in them), anchored by real Grand Junction photography, bold brand navy and deep red, and direct paths to adopt, get pet support, volunteer, and give.

## Typography

- **Display, headings, navigation, and buttons:** Montserrat (weights 600, 700, and 800, self-hosted in `fonts/`). Montserrat is Roice-Hurst's existing brand display typeface and echoes the rounded geometric feel of its wordmark.
- **Body copy and metadata:** Nunito Sans (weights 400, 600, and 700, self-hosted in `fonts/`). Its warm, open terminals complement Montserrat and the rounded wordmark while keeping longer sentences easy to read at mobile sizes.
- **Hierarchy:** One `<h1>` ("Not only find loving homes for pets, but keep them there."), logical `<h2>` and `<h3>` section headings, and no uppercase tracked eyebrow labels.

## Palette and contrast

Every color comes from Roice-Hurst's own brand assets (navy `#0f3580`, deep red `#a02f36`, and soft teal `#82c0c7`), paired with warm Western Slope alabaster (`#fbf8f3`) and deep shelter navy (`#0a2252`) instead of neutral gray. Verified WCAG contrast ratios:

| Foreground | Background | Ratio | Usage |
| --- | --- | --- | --- |
| `#ffffff` | `#0f3580` (Brand Navy) | 11.41:1 (AAA) | Hero headline, body copy, and links on dark |
| `#a6dde3` (Light Teal) | `#0f3580` (Brand Navy) | 7.64:1 (AAA) | Hero location, hours, and hover accents |
| `#ffffff` | `#a02f36` (Deep Red) | 7.11:1 (AAA) | Donate buttons and Jake's Fund giving band |
| `#a02f36` (Deep Red) | `#ffffff` (White) | 7.11:1 (AAA) | Primary "Give a gift" button on the red band |
| `#0f3580` (Brand Navy) | `#fbf8f3` (Warm Cream) | 10.77:1 (AAA) | Section headings, nav links, and ledger titles |
| `#172742` (Body Ink) | `#fbf8f3` (Warm Cream) | 14.11:1 (AAA) | Body copy on cream surfaces |
| `#3c4e6b` (Muted Ink) | `#fbf8f3` (Warm Cream) | 7.95:1 (AAA) | Secondary copy, captions, and ledger notes |
| `#0f3580` (Brand Navy) | `#e6f2f4` (Soft Teal Wash) | 9.98:1 (AAA) | Adopt section headings and links |
| `#ffffff` | `#0a2252` (Deep Shelter Navy) | 15.40:1 (AAA) | Footer text and links |

## Layout

1. **Header and mobile phone dock:** Desktop shows the official wordmark, three plain links (`Adopt`, `Get help`, and `Volunteer`), and one solid deep red `Donate` button. Phones get a clean top bar with a keyboard-accessible `Menu` drawer plus a fixed bottom action dock holding one text link (`Adopt`) and one solid button (`Donate`).
2. **Side-by-side split hero:** On desktop (1440 px), solid Brand Navy carries the headline, short supporting sentence, one primary white button (`See available pets`), one text link (`Get help for your pet`), and hours/phone, meeting Leigh Ashman and Rune across a 5 px deep red bond seam. On phones (390 px), the unobstructed photo comes first on top with the solid navy block directly beneath so text never touches faces.
3. **More than a shelter (Animal Resource Center ledger):** Pairs Killian Odom and Cypher on the left with a clean five-row hairline ledger for the five active programs (`Pet Pantry`, `Crisis Boarding`, `Low-Cost Vaccine Clinics`, `Spay/Neuter Assistance`, and `Pet Behavior Counseling`), avoiding card grids, numbered circles, and the paused Homeward Hounds program. Includes a clear callout directing Mesa County stray dog reports to Mesa County Animal Services (`970-242-6707`).
4. **Adopt (Dogs and cats side by side):** Sits on a soft teal wash (`#e6f2f4`), pairing Caitlyn Murphy and Spoinkey (cat) with Amber Dawson and Big Rufus (senior dog) beside adoption fees, what is included, and a direct link to `Sábados en Español`.
5. **Western Colorado roots and volunteer community:** Opens with a wide Grand Valley vineyard adoption event panorama, then pairs Roice-Hurst's 1963 origin, 2025 totals (inline in prose, never a stat strip), and CEO Zebulon Miracle's quote (with Juniper) alongside candid volunteer and community photos for volunteering, fostering, and Pop-Up Pack Walks.
6. **Give and Jake's Fund:** A full-bleed deep red (`#a02f36`) band pairing the newborn tabby kitten in gloved hands with concrete gift impact language ("Give a gift"), Jake's Fund, and the wish list.
7. **Visit us and footer:** Grounded by the real 362 28 Road entrance photo, clean shelter hours, Delta County note, and a deep navy footer with the quiet preview notice linking to `https://elf.rolln.ai/`.

## Motion and reduced motion

All scroll motion is pure CSS (`animation-timeline: view()` and `scroll()`), gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with `animation-timeline` declared in separate higher-specificity rules after every `animation` shorthand:

- **Bond progress seam:** A 3 px deep red hairline along the sticky header edge grows across the viewport via `scroll(root block)`.
- **Paired convergence:** On desktop (`>= 1061 px`), the left story anchor and right program ledger in "More than a shelter" start parted by 24 px and draw together into alignment as the section enters the viewport, echoing the mission of keeping pets united with their families.
- **Gate aperture reveal:** Feature photographs gently widen from a subtly inset rounded clip-path into their full rounded frames as they enter view.
- **Candid snapshot settle:** The volunteer and community snapshots gently level from a slight natural tilt (`-2.6 deg` and `+2.6 deg`) into crisp upright alignment on scroll.

With `prefers-reduced-motion: reduce` or in browsers without CSS scroll-driven animations, every element renders immediately in its settled, full-contrast static layout.

## Inner pages direction

- **Adopt (`/adopt/`):** Keep the soft teal top band, clarify on-site versus foster versus J&M Aquatics locations in three short blocks, embed the Shelterluv feed cleanly without nested chrome, present the dog and cat fee tables with the kitten pair discount, and highlight Pets for Patriots and the "bring a leash or carrier" reminder.
- **Get help (`/programs/` and individual program pages):** Use the hairline ledger structure as a clean hub with eligibility in plain language, direct links to Gravity Forms and ClinicHQ vaccine booking, a clear note that Homeward Hounds is currently paused, a fixed link to `/programs/behavior/` (replacing the live 404), and a prominent Mesa County Animal Services stray dog notice.
- **Volunteer and foster (`/volunteer/`, `/foster/`):** Lead with real volunteer pairs (such as Leonard with Jack and the kiddie pool photo), clarify the four onboarding steps with clear headings, explain the Junior Volunteer (ages 12 to 15 with chaperone) and Hiking programs cleanly, and surface the Better Impact links without conflicting shelter hours.
- **Donate (`/donate/`):** Lead on deep red with gift framing, embed the Neon CRM form beside concrete impact notes (such as bottle-baby kitten costs and Jake's Fund), keep the check mailing address (`PO Box 4040, Grand Junction, CO 81502`) obvious, and fix the live site's mislabeled Non-Cash Gifts link so it points to `/support/smartgiving/` alongside Amazon/Chewy wish lists (updating deprecated `smile.amazon.com` links).

## Photos used

All photographs are local copies from `sites/roicehurst/docs/photos/`, resized and compressed as WebP in `assets/`:

- `hero-leigh-rune.webp` (`staff-leigh-ashman-and-rune-2400.jpg`): Hero portrait of Leigh Ashman and Rune.
- `programs-killian-cypher.webp` (`staff-killian-odom-and-cypher.jpg`): Animal Resource Center anchor portrait of Killian Odom and Cypher.
- `adopt-caitlyn-spoinkey.webp` (`staff-caitlyn-murphy-and-spoinkey.jpg`): Adopt diptych portrait of Caitlyn Murphy, RVT, and Spoinkey.
- `adopt-amber-big-rufus.webp` (`staff-amber-dawson-and-big-rufus.jpg`): Adopt diptych portrait of Amber Dawson and Big Rufus.
- `valley-vineyard-event.webp` (`corporate-vineyard-adoption-event-booth.jpg`): Grand Valley vineyard off-site adoption event panorama.
- `staff-zebulon-juniper.webp` (`staff-zebulon-miracle-and-juniper.png`): CEO Zebulon Miracle and Juniper beside his quote.
- `volunteer-kiddie-pool.webp` (`volunteer-girl-and-dog-at-kiddie-pool.jpg`): Young volunteer with a black shelter dog at a kiddie pool.
- `community-concert-dog.webp` (`corporate-concert-crowd-with-border-collie.jpeg`): Benefit concert crowd with a border collie at golden hour.
- `give-newborn-kitten.webp` (`donate-newborn-kitten-in-gloved-hands.jpg`): Newborn tabby kitten cradled in teal-gloved hands.
- `visit-shelter-front.webp` (`campus-shelter-front-entrance.jpg`): Front entrance of the shelter at 362 28 Road.
- Brand marks: `rh-wordmark.png`, `rh-face-logo.png`, and `favicon.png` from `docs/photos/brand/`.

## Judgment calls and suggested edits to org copy

- **Headline punctuation (suggested edit):** Roice-Hurst's site joins the two halves of its "more than a shelter" goal with a spaced en dash. In this concept's hero `<h1>`, it is set on two lines with a comma and no dash: `"Not only find loving homes for pets, / but keep them there."`
- **Conflicting hours:** The live site lists Tuesday to Sunday 12 to 4 p.m. on the home and Contact pages, "by appointment only" in an old mega-menu block, and "8am-5pm any day" on Volunteer. This concept uses the primary shelter hours (`Tuesday to Sunday, 12 to 4 p.m., closed Mondays`) consistently and recommends removing the stale mega-menu hours.
- **Broken and stale links fixed in the prototype:** The live homepage's Pet Behavior button points to a 404 (`/behaviorcounseling`); this concept links directly to `https://rhhumanesociety.org/programs/behavior/` and uses canonical HTTPS paths for all programs. Paused `Homeward Hounds` is omitted from active homepage programs.
- **Copy typos spotted in the brief for a future full build:** `"initatives"`, `"approprate"`, `"neighboorhood"`, and `"Don't's"` on inner pages should be proposed as edits during handoff.
- **Gift framing:** The top header and phone dock use `Donate` for instant recognition alongside `Adopt`, while the giving band uses `Give a gift` to align with science-led gift framing.
