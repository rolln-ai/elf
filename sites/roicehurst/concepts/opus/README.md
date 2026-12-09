# The Ampersand (Roice-Hurst Humane Society, Day 9, opus)

Roice-Hurst's staff page doesn't list people. It lists pairs ("Zebulon Miracle & Juniper," "Leigh Ashman & Rune"), and its mission is "Promoting bonds between pets and their people," so this homepage is built from pairs: every big photo is a person and a pet, split at the seam between them by a red bar taken from the logo's "h," and scrolling closes the gap until the two halves lock into one picture.

The ampersand is the bond. It sits on each seam as a red clasp, joins every name in the team roll, and the help section's headline is set as two halves of one sentence ("Not only find loving homes for pets, / but keep them there.") that travel toward each other.

Open `index.html` from any static server (or straight from disk). Everything is in this folder except the two Google Fonts.

## Type

- **Montserrat** (800 for headlines, 700 for links, labels, and buttons): the brand's own display face, used big and tight so it reads as theirs, not as a neutral sans.
- **Nunito** (400 to 700) for body text. Its rounded terminals echo the rounded geometric wordmark and the org's warm, a little playful voice ("Cat Executive Officer Emeritus"). It is a kin face to the wordmark, not a replacement for Montserrat.
- The **Montserrat ampersand** is the concept's one graphic device: red clasps on photo seams, and the joint in every "Person & Pet" name.

## Palette and contrast

All brand colors from the site's theme CSS, plus two grounds.

| Color | Use |
| --- | --- |
| Navy `#0f3580` | hero ground, headings, body text, navy buttons, footer, phone dock |
| Deep red `#a02f36` | Donate, the seam stem and clasps, the leash, the second half of the "keep them there" line, the Give section ground |
| Teal `#82c0c7` | the Volunteer section ground, the hero caption's "&," link underlines in the program list |
| Sand `#f5eee4` | page ground (Grand Valley sandstone, warm rather than gray) |
| Paper `#fffcf7` | the Adopt section and the Visit panel |

Contrast pairs checked (WCAG 2 formula):

| Pair | Ratio | Where |
| --- | --- | --- |
| white on navy | 11.41 | hero, footer, dock |
| navy on sand | 9.90 | most body text |
| navy on paper | 11.14 | Adopt, Visit |
| navy on teal | 5.60 | Volunteer section text and links |
| red on sand | 6.17 | "but keep them there.", "Meet the team," ampersands |
| red on paper | 6.94 | caption ampersands |
| white on red | 7.11 | Give section, Donate buttons, clasps |
| red on white | 7.11 | white Donate button in the Give section |
| teal on navy | 5.60 | hero caption "&" |
| navy on white | 11.41 | hero "See available pets" button |

Focus rings are 3px and switch to white on navy and red grounds.

## Layout

1. **Header** (sticky on desktop): the wordmark, Adopt, Get help, Volunteer, Visit as text links, and one solid red **Donate**. On phones, the wordmark and a Menu (a plain `<details>`, no JS), plus a fixed navy dock with **Donate** (solid) and "Adopt a pet" (text link).
2. **Hero** on navy: headline (mission, verbatim) and one founding line, a white **See available pets** button, and two text links. The pair photo of Leigh Ashman & Rune sits right, captioned with her title as the staff page does. On phones the photo comes first and all copy sits below it on solid navy, so no text touches a face.
3. **Get help**: the two-line "keep them there" headline, then Amber Dawson & Big Rufus (sticky on desktop) beside the program list hung on a red leash: Pet Pantry, Crisis Boarding, Low-Cost Vaccine Clinic, Spay/Neuter Assistance, and Pet Behavior Counseling. One navy **Get help with my pet** button, plus Rehoming help and Lost or found a pet.
4. **Adopt** on paper: Killian Odom & Cypher bleeding off the left edge, the home page's own Adopt words, the leash-or-carrier tip, **See available pets**, and a call link.
5. **Volunteer** on teal: the home page's volunteer and foster lines, **Become a volunteer**, Foster a pet, and Pack Walks. The photo (a young volunteer offering cupped hands to a dog in a kiddie pool) bleeds off the right edge, and its seam falls exactly where the hands meet the dog's nose.
6. **Meet the team**: a big typographic roll of ten staff pairings exactly as the staff page heads them, with three small pill photos inline. One **Meet everyone** button to /about/staff/.
7. **Give** on red: the kitten in gloved hands, "Support the pets and people who need it most.", the 2025 impact sentence verbatim (in a sentence, never a stat strip), a white **Donate** button, and links to Jake's Fund and the wish list.
8. **Visit**: the real front entrance full-bleed, with a panel for address, hours, Sábados en Español, and one history line ("Joe Roice donated the first shelter, a chicken coop on his land."). On phones the panel sits below the photo.
9. **Footer** on navy: the face mark, phone, email, social links, and the "About this preview" note.

Every block has one solid button plus at most two text links. Path items stack below 1100px. Visible words: 443 at 1440 and 442 at 390, header, footer, and the preview note included.

## Motion

All CSS, scroll-driven, inside `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`. Each `animation-timeline` is set in its own declaration after the `animation` shorthand.

- **The bond closes.** Every pair photo arrives as two halves, the person's half a little up and left and the pet's half a little down and right, with the red stem showing in the gap. As the photo rises into view (`view()` timeline on the figure, `entry 10%` to `cover 40%`), the halves slide into register, the stem fades, and the red "&" clasp turns upright and settles. The hero uses the page scroll (`scroll(root)`, first 55vh), so the first screen shows the split and the first scroll closes it.
- **Two halves of one sentence.** "Not only find loving homes for pets," starts shifted left and "but keep them there." starts shifted right; they meet as the heading comes into view.
- **The leash pays out.** A red line with a handle at the top grows down the program list, and each program's tag fills from sand to red as it reaches the middle of the screen.
- **Names close on their ampersand.** In the team roll, each person's name and pet's name move toward the "&" between them as that pair enters. Distances are kept smaller than the space between pairs so nothing overlaps.

With reduced motion, or in a browser without scroll-driven animations, every photo is whole (the stem is hidden, and a 1px overlap of the halves hides the seam), the headline lines sit in place, the leash is full, and every tag is filled. That static page is the designed default, not a fallback.

## Inner pages

- **Adopt:** a pair hero of a counselor and a current adoptable pet, then the Shelterluv embed, visiting hours, the leash-or-carrier tip, the $85 to $300 fee range with the full package list, Pets for Patriots, and J&M Aquatics as an off-site partner. Each adoption counselor's own "Name & Pet" pair could head their section.
- **Get help:** the leash list as the page itself, with each program as a tag that opens to its page and form (Gravity Forms, ClinicHQ for vaccines). Delta owners get a clear note that Pet Pantry and spay/neuter help reach them. Lost and found splits by species and county, and says plainly that stray dogs go to Mesa County Animal Services (970-242-6707). Homeward Hounds is listed as paused, as the org says.
- **Volunteer and foster:** volunteer and foster pairs as heroes, the full task list in their words, junior volunteers (12 to 15 with an adult), the Hiking Program, Pack Walks with the week's location, and the Better Impact links. Kitten season gets its own pair (a foster and a litter) when photos exist.
- **Donate:** the Neon CRM form high on the page, then Jake's Fund told with the pairing device (Jake & Linda Bailey, as the site tells it), the wish list, the 2027 Calendar, and the check-by-mail address.

## Photos used (all from `docs/photos/`, resized to WebP in `assets/`)

| File | Source photo | Where |
| --- | --- | --- |
| `pair-leigh-rune.webp` | `staff-leigh-ashman-and-rune-2400.jpg` | hero (seam 56.5%) |
| `pair-amber-big-rufus.webp` | `staff-amber-dawson-and-big-rufus.jpg` | Get help (seam 42%, along the leash) |
| `pair-killian-cypher.webp` | `staff-killian-odom-and-cypher.jpg` | Adopt (seam 58.5%) |
| `pair-volunteer-pool.webp` | `volunteer-girl-and-dog-at-kiddie-pool.jpg` | Volunteer (seam 51%, at hands and nose) |
| `team-zebulon-juniper.webp` | `staff-zebulon-miracle-and-juniper.png` | team roll pill |
| `team-caitlyn-spoinkey.webp` | `staff-caitlyn-murphy-and-spoinkey.jpg` | team roll pill |
| `team-aubrey-andy.webp` | `staff-aubrey-romero-and-andy.png` | team roll pill |
| `give-kitten-gloved-hands.webp` | `donate-newborn-kitten-in-gloved-hands.jpg` | Give |
| `visit-shelter-entrance.webp` | `campus-shelter-front-entrance.jpg` | Visit |
| `rh-wordmark.png`, `rh-face.png`, `favicon.png` | `brand/` | header, footer, favicon |

Animals are named only where the staff page names the animal in that photo. The volunteer and the kitten are not named. The folder is about 1.4 MB plus screenshots.

## Judgment calls

- **Seams are chosen per photo.** The split only works where a clean vertical line falls between the person and the pet. Photos where they overlap (Zebulon hugging Juniper, Caitlyn holding Spoinkey) are used whole, as pills in the team roll.
- **The hero starts split on purpose.** It is the concept's signature, and it closes in the first scroll. With reduced motion the hero is whole.
- **Team roll:** ten of the seventeen staff pairings, to stay under about 450 words. "Meet everyone" links to the full staff page. Dr. Macy Plano and Coraline appear without a pet pairing on the source, so they aren't in the roll.
- **"Donate," not "Give a gift":** the science-led doc suggests gift framing, but the task and the org's own button say Donate, so the label stays. Worth testing "Give" on the build.
- **Hours** follow the Contact page (Tuesday to Sunday, 12 to 4 p.m., closed Mondays), not the older "by appointment" block.
- **Pet Behavior Counseling** links to `/programs/behavior/`, the live page, not the home page's 404 button.
- **Homeward Hounds** is left out because it is paused.
- **Lost or found** links to `/resources/lost/` and never suggests bringing a found dog to the shelter.
- **Screenshots:** the `-first` shots show the real scroll-driven state at the top of the page (the hero split). The `-full` shots turn the scroll-driven animations off so each section shows its settled, joined state, since one tall capture can't show every section at its own scroll position. The phone dock is hidden in the `-full` shots so it doesn't float mid-page.

## Copy changes and suggested edits for the org

- **Headline for Get help:** the source joins "Our goal is to not only find loving homes for pets" and "but to keep them there." with a spaced en dash. Here it is set as two lines, "Not only find loving homes for pets, / but keep them there.", with a comma in place of the dash, as the brief allows. Suggested edit: drop the dash on the live site too.
- **Program lines are shortened** from /programs/ (for example, Crisis Boarding to "Up to 30 days while the family gets back on their feet."). No words were added.
- **Volunteer and Adopt copy** is the home page's own ("Ready to add a member to the family?", "Lend your time and talent to shelter pets!").
- **Mission capitalization:** the live home page sets it in title case ("Promoting Bonds Between Pets and Their People"). Here it is in sentence case, as on /about/.

## Files

`index.html`, `styles.css`, `assets/`, `concept.json`, `README.md`, and `screens/` (`desktop-first.png`, `desktop-full.png`, `mobile-first.png`, `mobile-full.png`, and `shoot.mjs`). Run the screenshots from the repo root with `node sites/roicehurst/concepts/opus/screens/shoot.mjs`.
