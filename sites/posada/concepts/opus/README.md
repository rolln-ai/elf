# Person-Centered (opus, Claude Opus 5.6)

Posada's headline promises "person-centered services," so this page takes the phrase literally: each big photo starts off to one side and slides until the person in it stands on the page's center line. Posada's own words, and the names of its programs and homes, run edge to edge around those people, with every name set to the same full width whether it is long or short, because Posada "recognizes the inherent dignity and worth of every person."

Open `index.html` in a browser. There is no build step.

## Type

- **Display: Lato Black 900, in capitals.** The POSADA wordmark is drawn in the same letterforms, so the headlines look like the logo's louder sibling. Every line is sized to fill the full measure, like a wood-type poster. The assigned headline breaks into three nearly equal lines on desktop and five on phones without changing a word.
- **Text: Literata.** A sturdy serif made for reading on screens. It keeps some of the bookish warmth of Playfair Display, Posada's display face, but stays readable at 18 to 20 px. It also separates "read this" from "see this" more clearly than Lato on Lato would.
- **Buttons and navigation:** Lato 700 and 900. All three font files are self-hosted from Google Fonts (Latin subset).

Each line of display type carries its own measured width in ems (`--m` on phones, `--d` from 700 px), and CSS divides the container width by it. No JavaScript measures anything. **If the words change, those numbers must be measured again;** a full build should do that at build time.

## Palette

| Role | Color | Used for |
| --- | --- | --- |
| `--terracotta` | `#C27B5D` | first screen, Ways to Donate |
| `--green` | `#00563F` | get-help section, footer, display type on cream |
| `--cream` | `#FAF3E9` | programs, volunteer band, buttons on dark or terracotta |
| `--rust` | `#8B3E26` | Take Care Fair band |
| `--slate` | `#7A94A4` | Our Communities |
| `--night` | `#1E1E1E` | text on terracotta, slate, and cream |

Checked WCAG ratios: night on terracotta 4.99, night on slate 5.24, night on cream 15.13, green on cream (and cream on green) 7.93, cream on rust 6.77. The cream button's edge on terracotta is 3.03. The white logo on terracotta is 3.34, and logos are exempt from the text rule. There is no white or cream text on terracotta or slate.

## Layout and grid

- One container (up to 1600 px) sets the left and right edges of every display line, photo, and band. Everything smaller sits on the shared center line. The three housing photos take four columns each.
- The first screen is a grid of header, photo, and terracotta band that fills the viewport. The headline also has a height limit, so both faces and the whole headline show at 1440×900, 1366×768, and 1280×720.
- Photos have square edges. Color fields are solid.
- No horizontal scroll and no clipped type at 1920, 1440, 1366, 1280, 1024, 768, 390, 360, or 320 px.
- About 370 words of visible text, including the navigation and footer.

## Motion

One motion, CSS only: the haircut photo and the clothing-table photo slide sideways inside their frames until the people are centered, then hold. They finish as the photo reaches the middle of the screen. Text never moves.

It runs behind `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`. Without either, the photos simply sit centered, which is also the state in the full-page screenshots.

## Inner pages

- **Programs and Services:** each program's name at full width, then its own page section with who it serves, how it works, and the call line.
- **Housing:** the wall of names becomes the index. Each name links to its community's facts and photos, in open text instead of flip cards.
- **About Us and History:** the mission leads, and the history reads as short paragraphs with plain year headings.
- **Our Team:** each portrait cropped so the face sits on its own center line, with the name set to the portrait's width.
- **Annual Reports:** a plain list of years, each linking to Posada's own PDF.
- **Get Involved:** volunteer skills and adopt-a-room first, then the four item lists.
- **Donate:** Colorado Gives first, then the tax credit steps.
- **Contact:** the phone number at full width, then the form, address, and hours.

## Photos used

`fair-smiling-pair`, `staff-group-holding-bowls` (cropped to remove rounded corners saved into the file), `fair-haircut-under-trees`, `stand-down-clothing-room`, `rio-sacramento-apartments`, `castle-royal-units`, and `sunset-senior-lawn-gazebo`. Only the three housing photos have captions, taken from Posada's file names. Nobody is named or given a role.

## Judgment calls

- The header uses the white logo because the color logo's wordmark is the same terracotta as the ground.
- Program descriptions are shortened from Posada's own sentences. "In 2025, Posada sheltered 40 families. Of those 138 people, 84 were children" restates its impact line.
- The call to give says "Donate," as the brief asks, not "Give a gift."
- Jolene Hausman's and LaTanya Yarbrough's stories are left for Our Team.
- The dove photos aren't used, since a sliding photo would be wrong for a memorial.
- "Volunteer" and "Give items" both go to Get Involved, where Posada lists both.

## Suggested edits for Posada

- The site uses both "Elko Family Shelter" and "Elko Family Emergency Shelter," and both "Norman House" and "Norman Transitional Housing." This page shows both Elko names.
- "Robert Myscofski Apartments" in the communities list is "Robert J Myscofski" on its own card.
- Office hours conflict: 9 a.m. to 1 p.m. in the footer (used here), and 8:00 a.m. to 4:00 p.m. on the Donate page.
- The tax credit is called the "Colorado unhoused Contribution Income Tax Credit" on Get Involved. The state's name is the Homeless Contribution Tax Credit.

## Checks not run

No automated accessibility scan (axe isn't installed in this repo), and no test on a physical phone. Contrast was calculated, and header overlap, tap-target size, tab order, and closing the menu with Escape were tested in Chromium.
