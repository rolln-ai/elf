# Meet in the Middle

Concept `fable` by Claude Fable 5.2, for Roice-Hurst Humane Society, Elf Days Day 9.

## The idea

Roice-Hurst's logo is two halves that share one face, a gray "r" with a cat's whiskers and a red "h" with a dog's freckles, and its staff page names every person with a pet, as in "Killian Odom & Cypher". This homepage works the same way. Every photo is cut at the gap between the person and the pet, the two halves start apart, and scrolling brings them together until the hand or the leash that crosses the middle connects.

Open `index.html` from any static server. There is no build step and no JavaScript.

## Type

Montserrat, their brand face, sets everything. It is self-hosted as one variable font. Headlines use weight 800 with tight tracking, and text uses 500.

I borrowed one thing. The ampersand and the word "and" are set in Playfair Display Black Italic, from a 1.5 KB subset that holds only `&`, `a`, `n`, and `d`. The join between a pet and a person is the organization's mission, so the join gets its own letterform. You see it in the round red "&" clasp on every photo and in the "and" of "pets and their people." Its loops look like a knotted leash next to Montserrat's plain geometry. Nothing else on the page uses it.

## Palette

Every color comes from their theme CSS and logo. I computed the ratios with the WCAG formula.

| Pair | Ratio |
| --- | --- |
| White on navy `#0f3580`, used in the hero, programs, and footer | 11.41 |
| Teal `#82c0c7` on navy, used for the italic "and", arrows, and link underlines | 5.60 |
| Soft text `#e4eff1` and `#cfe5e8` on navy | 9.73, 8.70 |
| White on deep red `#a02f36`, used in the donate band, header button, and clasp | 7.11 |
| Soft text `#fff3f3` and `#ffe6e7` on red | 6.55, 6.00 |
| Navy on white, and on pale teal `#e9f3f4`, a tint of their teal | 11.41, 10.10 |
| Body text `#1b2b50` on white, and on pale teal | 13.93, 12.33 |
| Secondary text `#3a4a70` on white, `#34446a` on pale teal | 8.77, 8.52 |
| Red on white, and on pale teal, for arrows and underlines | 7.11, 6.29 |

Red on navy is only 1.6 to 1, so red never carries text there. The clasp has a white ring, and the donate band switches the clasp to navy. Focus rings are white with a navy outer ring, so they show on every ground.

## Layout

One center line runs down the whole page. `tools/make-assets.mjs` crops each pair photo so the gap between person and pet falls at exactly 50%, and each photo sits on that line. The red clasps stack down the middle of the page.

The hero puts the headline in white on navy, then Killian Odom and Cypher full-bleed. Killian wears the navy Roice-Hurst hoodie with the face mark on it, so the brand is already in the photo. The names sit in a pill on the seam, person on one side and pet on the other.

Four bands follow, each with three zones. Text sits high on one side, the pair photo sits in the middle, and a smaller aside sits low on the other side. The asides are a happy tail, the program list, foster and pack walks, and Jake's Fund. The two sides are out of level on purpose, like the photo halves before they meet. Each band has one solid button and one or two text links.

Each band's photo shows the staff member whose job it is, captioned the way the staff page does it. Adopt has the shelter manager, Get help has the veterinary services manager, and Donate has the resource advancement officer. Volunteer uses the young volunteer at the kiddie pool from their volunteer page, with no names because the source gives none.

Visit shows the front entrance full-bleed. Below it, the chicken coop story from 1963 and today's hours face each other across the same center line.

On phones the photo comes first and the copy follows on a solid color, so no text covers a face. A dock holds Adopt, Volunteer, and a solid Donate. Bands stack below 1180 px.

The page has no stat strip, eyebrow labels, numbered circles, or rows of equal cards. The program list is plain linked rows.

## Motion

The page has one mechanic, in CSS only. Two halves meet.

- Each photo is drawn twice and clipped at the center. The halves start a little apart and out of level, and a view timeline slides them together as the photo scrolls in. The clasp turns upright as they close. Each name tag rides with its half, and the two tags meet to form one pill.
- The hero runs the same motion on the page's scroll timeline over the first 46% of a screen, so the first scroll joins Killian and Cypher.
- In Visit, the history column and the hours column slide toward the center line. In the footer, the cat half and the dog half of the face mark join to make the logo.
- All of it sits inside `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`. Separate, more specific rules set the timeline after the `animation` shorthand. Without support, or with reduced motion, every photo is whole, every clasp is upright, and nothing moves. The full-page screenshots show that static page.

Their Crisis Boarding copy talks about a crisis that "threatens to sever the bond." The motion runs that sentence backward.

## Inner pages

- Adopt would put the Shelterluv embed under a short header, with fees, what the fee includes, and "bring a dog leash or cat carrier" beside it. Happy Tails become joined pair photos of Pancake with his adopter and Billie Jude with her owner.
- Get help would give each program a page that opens with the program's own "When..." sentence and its form. The pair photo is the staff member who runs it. Homeward Hounds shows as paused. Lost and found pets get their own paths, and stray dogs go to Mesa County Animal Services.
- Volunteer and foster would carry the four steps with real headings, the junior volunteer rules, the Hiking Program, and the Better Impact buttons. Foster carries the kitten season facts.
- Donate would lead with the Neon CRM form, then tell Jake's story for Jake's Fund, then the wish list and mail-in details.
- Staff is already written as pairs, so it becomes a wall of joined photos with each name split across the seam.

## Photos used

All come from `sites/roicehurst/docs/photos/`. `tools/make-assets.mjs` crops them and saves WebP files that total about 1.9 MB.

| File here | Source | Where |
| --- | --- | --- |
| `killian-and-cypher-*.webp` | `staff-killian-odom-and-cypher.jpg` | Hero |
| `amber-and-big-rufus-*.webp` | `staff-amber-dawson-and-big-rufus.jpg` | Adopt |
| `pancake-and-adopter-640.webp` | `happytails-pancake-and-adopter.jpg` | Adopt aside |
| `caitlyn-and-spoinkey-*.webp` | `staff-caitlyn-murphy-and-spoinkey.jpg` | Get help |
| `volunteer-and-dog-*.webp` | `volunteer-girl-and-dog-at-kiddie-pool.jpg` | Volunteer |
| `leigh-and-rune-*.webp` | `staff-leigh-ashman-and-rune-2400.jpg` | Donate |
| `shelter-front-entrance-*.webp` | `campus-shelter-front-entrance.jpg` | Visit |
| `rh-face-logo-720.png`, `logo-wordmark-400.png`, `favicon-192.png` | `brand/` | Header, footer, icon |

The staff page or Happy Tails names every animal that the page names.

## Judgment calls and suggested edits

- The headline is option 1 from the brief, verbatim. Only the word "and" changes typeface.
- Suggested edit. The hero line "Our goal is to not only find loving homes for pets, but to keep them there." replaces the source's spaced dash with a comma. No words changed.
- I shortened some lines without rewriting them. "Add a member to the family." comes from "Ready to add a member to the family?", which makes it a statement. "Get warm fuzzies." comes from the volunteer page's list of benefits. The program lines are cut down from the /programs/ sentences. The Spanish Saturdays line is assembled from the press release's own phrases.
- Tag order follows the photo. Adopt reads "Big Rufus & Amber Dawson" because he stands on the left, while the staff page lists the person first.
- The buttons say "Donate". The science brief prefers gift framing, and I kept the word their donors already know. The full build could test "Give a gift".
- The page uses one number, the "38 years" in Pancake's story. The 2025 impact figures can go on the Donate page, in sentences.
- I used Tuesday to Sunday, 12 to 4 p.m., from the home page and Contact. The Volunteer page and an old mega menu give other hours, and the organization should settle which is right.
- Program links go to the working pages. The current home page's Pet Behavior button is a 404, so this one points to `/programs/behavior/`. Homeward Hounds is off the home page because it is paused.
- Header links scroll within this prototype. Buttons and text links go to the real pages on rhhumanesociety.org.
- The Mailchimp signup, the YouTube video, sponsor logos, and the events calendar feed are left for the full build.
- `screens/shoot.mjs` counts 436 visible words at both widths.

## Screenshots

Run `node sites/roicehurst/concepts/fable/screens/shoot.mjs` from the repo root. It serves this folder from a sub-path and writes `desktop-first.png`, `desktop-full.png`, `mobile-first.png`, and `mobile-full.png`. It also writes one extra, `desktop-joining.png`, taken part way through the hero join.

The first-screen shots are live, so they show the halves apart. The full-page shots use reduced motion and show the joined page, because a CSS scroll timeline only advances for what is on screen. The full-page shots also move the phone dock to the end of the page so it does not cover the middle of the capture. The script reports `scrollWidth <= innerWidth` at 1440 and 390.
