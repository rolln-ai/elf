# Banded for Freedom (Rocky Mountain Raptor Program)

Concept key: `gemini`  
Model: Gemini 4 Neon

## The idea

Built from the stepped foothill color strata of RMRP's diamond logo and the widening flight bays of a 74-day rehabilitation stay, this homepage treats color bands as real wayfinding from roadside rescue through recovery and release. It puts the smiling people who care for northern Colorado's raptors and the Raptor Hotline on the first screen, avoids raptor clichés (no flying silhouettes, spreading wings, floating feathers, diamond-cropped photos, or pink-to-violet gradient washes), and keeps every section anchored to one shared 12-column grid.

## Typography

- **Display (`Fraunces`, 500 to 700, plus italic 400 to 500):** Chosen directly from the bold bracketed serif wordmark ("Rocky Mountain RAPTOR Program") and warm italic tagline ("a second chance at freedom") in RMRP's logo. It carries the organic warmth and Colorado craft of the mark without falling back to a neutral hairline editorial look.
- **Body and UI (`Open Sans`, 400, 600, 700):** Retained from RMRP's live site for open, legible apertures on phones outdoors (`18px` mobile, `19.5px` desktop, `line-height: 1.6`, `62ch` measure). Phone numbers (`970-222-0322`) and monthly gift amounts use `tabular-nums`. Headings keep `overflow-wrap: normal` so long words never break mid-word.
- **Wordmark motif:** The dotted baseline rule beneath "Program" in RMRP's logo reappears quietly as a 64 px dotted marker under each rehabilitation stage heading.

## Palette and contrast

Every color comes directly from RMRP's diamond emblem (alpenglow pink sky, alpine lavender, mountain violet, deep foothill blue, and dark slate border) and the live site's header blue (`#779FC6`, lifted to a readable sky tint because white on `#779FC6` fails at 2.78:1). Each token has one job:

| Role token | Hex | Job |
| --- | --- | --- |
| `--surface-canvas` | `#FAF8FB` | Primary page canvas, header ground, and 1987 Club ledger card |
| `--surface-foothill` | `#004C7E` | Primary solid button fill, hero anchor band, and care-span bar fill |
| `--surface-foothill-hover` | `#00385E` | Primary button hover state |
| `--surface-violet` | `#3F356E` | Educational Ambassadors section ground and featured `$50` care-span bar |
| `--surface-alpenglow` | `#F8DCE4` | Urgent Raptor Hotline block, mobile hotline bar, and Help Raptors giving band |
| `--surface-sky` | `#DAE8F5` | Become a Volunteer band (derived from live header blue `#779FC6`) |
| `--surface-lavender` | `#EAE0F6` | Events band |
| `--surface-ink` | `#181E27` | Footer surface and primary dark ink |
| `--ink-muted` | `#444C59` | Supporting lead prose on canvas |
| `--ink-link` | `#004370` | Underlined text links on light and tinted surfaces |
| `--ink-on-dark` | `#FFFFFF` | Primary text on Foothill Blue, Dusk Violet, and Midnight Slate |
| `--ink-on-dark-soft` | `#E8F0F7` | Supporting copy on dark brand bands |
| `--ink-accent-on-dark` | `#F5B8C8` | Italic tagline and focus rings on dark bands |

### Verified WCAG AA contrast pairs

All text pairs exceed 7.8:1 (WCAG AAA) and UI boundaries exceed 3:1:

- `#181E27` on `#FAF8FB` (body ink on canvas): **15.86:1**
- `#444C59` on `#FAF8FB` (muted ink on canvas): **8.20:1**
- `#004370` on `#FAF8FB` (links on canvas): **8.52:1**
- `#FFFFFF` on `#004C7E` (primary buttons and Foothill Blue band): **8.99:1**
- `#E8F0F7` on `#004C7E` (supporting text on Foothill Blue): **7.81:1**
- `#FFFFFF` on `#00385E` (primary button hover): **12.16:1**
- `#181E27` on `#F8DCE4` (text on Alpenglow Pink): **13.04:1**
- `#3D3744` on `#F8DCE4` (notes on Alpenglow Pink): **8.94:1**
- `#004370` on `#F8DCE4` (links on Alpenglow Pink): **8.03:1**
- `#181E27` on `#DAE8F5` (text on Sky Tint): **13.43:1**
- `#004370` on `#DAE8F5` (links on Sky Tint): **8.27:1**
- `#FFFFFF` on `#3F356E` (text on Dusk Violet): **10.79:1**
- `#E9E5F5` on `#3F356E` (supporting text on Dusk Violet): **8.73:1**
- `#FAF8FB` on `#3F356E` (light CTA button on Dusk Violet): **10.22:1**
- `#181E27` on `#EAE0F6` (text on Alpine Lavender): **13.15:1**
- `#004370` on `#EAE0F6` (links on Alpine Lavender): **8.10:1**
- `#FFFFFF` on `#181E27` (footer headings and links): **16.75:1**
- `#D5DCE6` on `#181E27` (footer prose and Land Acknowledgment): **12.13:1**
- `#F5B8C8` on `#181E27` (tagline accent and focus ring on dark): **10.03:1**
- `#7E788C` on `#FAF8FB` (button borders and UI rules): **4.02:1**
- `#004C7E` on `#FFFFFF` (care-span bars inside ledger rows): **8.99:1**

## Layout, grid, and top actions

- **One shared grid:** Every section uses the same `1320px` max container and 12-column grid at `1440px` and `1024px`, 8 columns at `768px`, and 1 column at `390px`, verified with zero horizontal overflow at all four widths (`scrollWidth === innerWidth`).
- **Top actions choice:** On desktop, **Donate** is the single solid button in the sticky header because December donors need a one-click path on every screen, paired right beside **Raptor Hotline 970-222-0322** as a prominent underlined `tel:` link and the full Alpenglow Pink **Contact Our Raptor Hotline** block on the first screen. On phones (`<= 680px`), the sticky header flips priority for someone standing over an injured bird right now: **Call 970-222-0322** becomes the single solid tap-to-call button in the sticky hotline bar beside **When to take action**, while **Donate** sits one tap away as a bold underlined link in the top row beside the logo and menu.
- **No split-hero cliché or card grids:** Desktop opens with a full-width two-line headline across all 12 columns, followed by the uncropped staff-and-kestrel photograph (7 columns) paired with two snug, content-sized Foothill color strata (5 columns). On phones, the photograph comes first with zero text over faces, followed by the headline on solid Foothill Blue and the complete Alpenglow Pink hotline block cleanly inside the first `390x844` screen.
- **Scale held down the page:** Volunteer comes second right under the first screen, followed by staggered full-measure rehabilitation stages (never numbered 01 to 03 circles), the concrete 1987 Club care-span ledger (highlighting the mid-level `$50 Monthly` tier), an asymmetric 6 / 3 / 3 Educational Ambassadors gallery aligned to one shared photo height, Events with an auto-hiding Dec 20, 2026 notice, and a quiet utility footer carrying the full verbatim Land Acknowledgment. Visible copy inside `<main>` is 447 words.

## Motion and reduced motion

All motion is CSS-only, gated behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with `animation-timeline` declared separately after animation properties and `overflow: clip` on all ancestors so timelines never freeze. No text moves while someone reads it.

1. **Widening flight-bay frames (`.flight-bay-frame`):** As each rehabilitation stage photograph enters view, its horizontal aperture widens gently from `inset(0 6.5% 0 6.5% round 20px)` to full width, echoing RMRP's 6,000 square feet of flight enclosures whose sliding doors extend flight space as a bird recovers.
2. **74-day care-span bars (`.care-span-fill`):** Inside the 1987 Club ledger, each monthly gift's proportional bar (`$10` first hour through `$100` entire stay) grows smoothly along the horizontal track as the ledger enters view.
3. **Foothill strata progress ribbon (`.foothill-progress`):** A 4 px ribbon along the bottom edge of the sticky header tracks scroll progress (`scroll(root)`) across RMRP's pink, violet, and deep foothill blue bands.

**With `prefers-reduced-motion: reduce` (or without CSS scroll-timeline support):** Every rehabilitation photo renders at full width with no clipping, every care-span bar renders statically at its exact proportional length, and the header ribbon displays as a static full-width three-color brand stripe.

## How this system extends to inner pages

- **Raptor in distress and its three how-to pages (`/raptoremergency/`, `/rehabilitation/when-to-take-action/`, `/rehabilitation/how-to-handle-an-injured-raptor/`, `/transporting-an-injured-raptor-to-rmrp/`):** Keep the persistent sticky `Call 970-222-0322` header bar on every page. Use the Alpenglow Pink surface for immediate action signs ("Wing is drooping to the ground", "Blood is seen", downy young on the ground) and a contrasting Sky Tint block for "When to Observe" so a caller can separate urgent rescues from normal fledgling behavior in seconds. Keep injury photos inside collapsible content warnings or clearly labeled diagnostic panels, never as surprise hero banners. Place Wyoming Game and Fish, Nebraska Humane Society, and Animal Help Now links right near the top.
- **Rehabilitation and its stages (`/rehabilitation/`, `/rehabilitation/triage/`, `/enclosures-for-recovery/`, `/rehabilitation/release/`, `/rehabilitation/research/`):** Reuse the staggered 12-column stage rows and dotted baseline motif, adding quiet inline four-letter species and case tags (such as `AMKE14-091` and `GHOW15-005`) on real patient case stories and keeping the three stage pages linked in a clear bottom progression band without numbered circles.
- **Educational Ambassadors and each bird's page (`/education/educational-ambassadors/` and individual bios):** Replace the baked-in purple name-plate PNGs with clean photographs on the Dusk Violet surface, pairing each bird's name, common name, scientific name, arrival story, and direct SOAR sponsorship tiers below on Warm Chalk. Keep memorial birds (including Watson, 1994 to 2024) on a dedicated quiet memorial page.
- **Education and program requests (`/education/`, `/education/program-fees/`, `/education/tours/`, `/contact-us/educational-program-information-request/`):** Lead with booking lead time ("schedule at least 10 weeks in advance"), starting fees (`$250` for a 1-hour local program; private tours `$100` for 2 people and `$15` per additional person), Title 1 scholarship underwriting, and a clean single-column request form on Warm Chalk.
- **Donate, giving clubs, SOAR, and wish list (`/donate/`, `/donate/the-1987-club/`, `/soar-program/`, `/giving-clubs/`, `/donate/wish-list/`, `/donate/other-ways-to-help/`):** Reuse the 1987 Club care-span ledger with the mid-level `$50 Monthly` highlight and the Virtuous donation form on `/donate/`. Present SOAR's four sponsorship levels (`$25`, `$75`, `$125`, `$200`) and the giving societies (Aerie Society, Legacy of Freedom, Freedom's Refuge) in structured two-column comparison rows instead of cramped card grids, and keep Watson's Wish List retailers and the clear note not to order rodents directly prominent on `/donate/wish-list/`.
- **Volunteer and its three tracks (`/volunteer/` plus Education & Outreach, Rehabilitation & Research, and Support tracks):** Keep the Sky Tint band and smiling volunteer photography, stating eligibility up front ("Volunteers must be over 18", application, interview, background check, tetanus vaccine for animal and maintenance roles, and minimum one-year commitment with 7am to 12pm shifts for rehab) before linking to each track's application.
- **About and history (`/about/`, `/about/our-history/`, `/about/our-staff/`, `/about/annual-report/`):** Tell the chronological arc from the 1979 CSU veterinary student club and 1987 founding through the 2007 Vine Drive former woodworking shop and cola bottling plant to the planned Wildlife Nature Park, pairing clean staff portraits with bios and keeping annual reports downloadable without a heavy flip-book embed.
- **Events and the Gala (`/events/`, `/gala-and-auction/`, `/eggstravaganza/`):** Lead with the 34th Annual Gala (March 13, 5 to 10 p.m., CSU Lory Student Center Grand Ballroom) and Eggstravaganza entries, automatically hiding past dated programs by local date so stale events (like the 2024 open house) never linger.
- **Contact (`/contact-us/`):** Separate the Raptor Hotline (`970-222-0322`) visually at the top from office hours (Monday to Friday, 9am to 5pm, `970-484-7756`, `give@rmrp.org`), clearly distinguishing the physical facility at 720 E. Vine Drive (not open to the public daily; no mail) from the mailing address at 2519 S. Shields Street, 1K-115.

## Photos used

All images live in `./assets/`, resized and compressed from `sites/rmrp/docs/photos/` (1.8 MB total):

- `logo-dark-text.png` (from `brand/logo-dark-text.png`): header wordmark on light ground.
- `logo-white-text.png` (from `brand/logo-white-text-glow-2000.png`): footer wordmark on Midnight Slate.
- `hero-staff-kestrel.webp` (from `people-heather-flint-kestrel.jpg`): hero photograph leading with a smiling staff member and American kestrel.
- `volunteer-screech-owl.webp` (from `people-volunteer-lauren-cedar-screech-owl.jpg`): Volunteer band showing a smiling volunteer holding a red-phase eastern screech owl.
- `rehab-owl-bandaged.webp` (from `rehab-great-horned-owl-bandaged.jpg`): Triage stage photograph of a bandaged great horned owl in critical care.
- `rehab-wing-exam.webp` (from `people-rehab-wing-exam.jpg`, cropped slightly from the top-right to exclude the background cabinet contact sheet while keeping the staff member and spread wing centered): Recovery stage photograph.
- `rehab-hawk-wild.webp` (from `bird-red-tailed-hawk-mound.jpg`): Release stage photograph of a perched red-tailed hawk outdoors.
- `ambassador-eowyn.webp` (from `bird-swainsons-hawk-eowyn.jpg`): Educational Ambassador Eowyn (Swainson's hawk).
- `ambassador-aurora.webp` (from `bird-merlin-aurora.jpg`): Educational Ambassador Aurora (Merlin).
- `ambassador-azulito.webp` (from `bird-kestrel-azulito.jpg`): Educational Ambassador Azulito (American kestrel).
- `event-owl-egg.webp` (from `eggstravaganza-owl-egg-2014.jpg`): Eggstravaganza painted ostrich egg representing the Annual Gala auction.

## Judgment calls and suggested edits for RMRP

- **Consistent impact figures:** The live site lists four different release rates (`75% of treatable cases` on `/about/`, `80% or more` on `/rehabilitation/`, `more than 80%` on `/help-raptors/`, and `nearly 75%` on `/giving-clubs/`) and two education counts (`more than 225 days` on `/about/` and `200 days` on `/giving-clubs/`). This concept uses `/about/` "At a glance" consistently (`~300 raptors`, `75%`, `more than 225 days`). Recommend RMRP align all pages to one verified annual figure.
- **Address and email consistency:** Recommend standardizing the physical address as `720 E. Vine Drive` (removing `720B East Vine Drive` on `/contact-us/`) and general contact email as `give@rmrp.org` across `/about/our-facilities/`.
- **Stale pages and typos to fix on the live site:** Remove or update "Colorado Gives Day 2023" and the May 10, 2024 open house date, and correct live-site typos ("health of of birds of prey" on `/about/`, "can can help" on `/raptoremergency/`, "sponosorship" on `/soar-program/`, "semonstrated" on `/gala-and-auction/freedom-flight-award/`, "Eggstavaganza Archive" in the menu, and "bailing twine" next to "baling twine" on `/donate/other-ways-to-help/`).
- **Verbatim punctuation preserved:** RMRP's verbatim phrases (`"rehabilitation and research, and life-changing conservation education"` and `"flight reconditioning, strength and stamina"`) are kept as published; RMRP may wish to add Oxford commas in a future copy edit.
