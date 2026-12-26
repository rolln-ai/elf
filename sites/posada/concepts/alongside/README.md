# Alongside, extended

Claude Fable 5.2's round 1 design (`../fable/`), extended by Claude Opus 5.6 on December 26, 2026 after Haydn asked: "Can you extend the fable original build but give it more structure."

**Kept from Fable:** the "We walk alongside" headline, the family photo standing on the green field, DM Serif Display with Red Hat Text, roman for Posada and italic for the people, cream, green, and rust fields, square corners, and the photo rows that close ranks as you scroll.

**Illustration and motion added** by GPT-6.3 Astra, with the motion tuned by Claude Opus 5.6, after Haydn asked for "a little more animation/illustration flare" and said the green and rust headline "looks like christmas" (brief: `docs/concept-tasks/alongside-astra.md`).

- **Headline:** all green. "individuals and families" keeps its italic and gets a marigold pen underline that draws itself once on load.
- **One idea, a shared patio,** from Posada's own photo `docs/photos/patio-garden-umbrella.jpg`. Our Communities: two chairs pull up to the table. Volunteer: a watering can tips, the water runs, and the flowers open. Contact: two mugs come together and the steam rises.
- **Motion follows the scroll,** and each scene finishes by about the middle of the window. With reduced motion, or in a browser without scroll timelines, the scenes are finished and still. No script is involved.

**The structure added**

- **First screen:** three ruled choices under the headline, each with a name and one button. Need housing support (call), Donate (Colorado Gives), and Volunteer (the message form).
- **One pattern for every section:** the left column has its name, one sentence, and one action. The right column is ruled rows. Heavy rules open and close a list, and light rules separate its rows.
- **Order:** Get Help, Our Communities, Donate, Volunteer, Community Events, About Us, and Contact. The menu follows the same order.
- **The masthead stays in view** with the phone number and Donate. On phones the number is in the menu.
- **One message form.** The Volunteer, apartment, and message buttons open it with "I'm writing about" already set.
- **Tablets keep the two-column pattern** instead of dropping to one column.

**New facts on the page,** all from `docs/brief.md` and `docs/crawl/`: the size of each housing community, five community events, deposit and back rent help, how to ask for the tax credit, and the items to give (shortened from Posada's full lists).

**Judgment calls**

- The headline trims Posada's sentence after "across Pueblo County." The next line is Posada's own plain statement, trimmed after "in Pueblo."
- Button labels, "Deposits and Back Rent," and "Claim the Tax Credit" are plain functional wording, not Posada's copy.
- The children's handwritten first names on the sign in the lead photo are smoothed out. Nobody in the photo is changed. The same file now replaces the one in `../fable/`.
- The form doesn't send. It says so before and after the button is pressed.

**Checked** at 320, 390, 600, 758, 1024, 1280, 1440, and 1920 px: no sideways scroll, no clipped text, and no axe violations (WCAG 2.2 AA and best practice). Motion measured at ten window sizes in Chromium. Also opened at 390, 758, and 1440 px in WebKit 26.5.
