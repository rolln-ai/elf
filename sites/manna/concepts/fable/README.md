# No Cost

Day 25 concept for Manna, the Durango Soup Kitchen. Key `fable`, by Claude Fable 5.2.

## The big idea

Manna writes that its take-out window has "a rotating menu," so the homepage is set like a menu, with an item on the left, a line of dots, and a price on the right. Every line ends in Manna's own words where the price would go ("no cost," "barrier-free," "free"), and the only dollar amounts on the page are what a gift does.

A printed menu is the plainest way I know to say "choose what you like," and choice is what Manna keeps promising. The Food Market is "free choice." At the window, "once one dish is gone, we bring out another, giving you options throughout the day." A soup kitchen that hands you a menu treats you as a guest.

## How to look at it

Open `index.html` in a browser. It has no build step and no outside requests. Fonts, photos, CSS, and one small script all live in this folder, and every URL is relative.

Scroll slowly through the crimson field in Chrome or Edge to see the motion.

## Type

**Gloock, Regular 400, for display.** This was assigned. It is a high-contrast serif of the kind restaurants print menus in, and its sharp "M" and "a" sit comfortably beside the classic serif of the Manna wordmark in the header. I set it large. The headline runs up to 80 px, and the menu lines and gift amounts run up to 80 px too, so a cream page with a serif does not read as a quiet editorial layout.

**Rubik, 400 to 600, for text.** Manna's body face is Tondo, a soft rounded sans that Google Fonts does not carry. Rubik has the same slightly rounded corners and a tall x-height, and its numerals are easy to tell apart in "9am to 1pm" and "(970) 385-5095." I skipped Nunito because the `opus` key uses it for display. Body text is 18 px on phones and 20 px on desktop.

Both fonts are self-hosted in `fonts/` as Latin woff2 subsets, 53 KB together.

The headline size uses both width and height, `clamp(2.25rem, min(5.3vw, 8.3vh), 5rem)`. On a 1440 by 900 screen the headline is 75 px and 389 px of the lead photo shows. On 1280 by 720 it is 60 px and 274 px of the photo shows, enough for the shopper's face and the shelf she is reaching for.

## Palette

All colors come from brief section 6. Each field sets a short list of role tokens, so one color has one job inside that field.

| Field | Ground | Text | Display type | Leader dots | Price | Button |
| --- | --- | --- | --- | --- | --- | --- |
| First screen and Resource Center | cream `#FBF6EC` | ink `#1F1A17` | crimson `#970F3F` | orange `#FA9D1C` | crimson | crimson with white text |
| Menu | crimson `#970F3F` | white | cream | orange | orange | orange with ink text |
| Garden | dark olive `#4F5210` | white | cream | none | none | orange with ink text |
| Gifts | orange `#FA9D1C` | ink | deep crimson `#5E0A27` | crimson | none | deep crimson with white text |
| Footer | deep crimson `#5E0A27` | white | cream | none | none | none |

Contrast, measured in the browser by `tools/check.mjs`, which walks every text node and compares it with the solid field behind it:

| Pair | Ratio | Where | Needs |
| --- | --- | --- | --- |
| ink on cream | 16.0:1 | body text, header links | 4.5:1 |
| crimson on cream | 7.94:1 | headline, Volunteer button, hero price | 4.5:1 |
| white on crimson | 8.55:1 | Donate button, menu body text | 4.5:1 |
| cream on crimson | 7.94:1 | menu items, statement | 3:1 |
| orange on crimson | 4.03:1 | "no cost," "barrier-free," and "free," never under 36 px | 3:1, large text |
| ink on orange | 8.13:1 | gift sentences, orange buttons | 4.5:1 |
| deep crimson on orange | 6.40:1 | gift amounts and heading | 3:1 |
| white on dark olive | 8.25:1 | garden text | 4.5:1 |
| cream on dark olive | 7.65:1 | "Manna's Garden" | 3:1 |
| white on deep crimson | 13.56:1 | footer text, gift button | 4.5:1 |
| cream on deep crimson | 12.59:1 | footer headings | 3:1 |
| orange on deep crimson | 6.40:1 | tagline | 3:1 |

Orange never carries white text, and olive never carries body text on cream. Orange text on crimson passes only as large text, so I use it only for the prices, which are 36 px at their smallest.

The orange dots on cream measure about 2:1. They are decoration. The item and its price sit on the same line and read without them, and screen readers skip them.

Focus rings are 3 px and take the field's text color (ink on cream and orange, white on crimson, olive, and deep crimson). In forced-colors mode the leaders fall back to a dotted border in the system text color.

## Layout and grid

Every section uses one container (`min(100% - 2 * pad, 81rem)`) and one 12-column grid. Content sits in one of four widths.

- All 12 columns for photos, menu lines, and gift lines.
- Columns 2 to 11 for the headline and the centered statements.
- Columns 3 to 10 for ledes.
- Columns 4 to 9 for body text, about 60 characters.

The first screen follows the assignment. It is one centered stack on cream with the headline, then the take-out line, then the photo, and the photo is wider than the text. The page keeps that shape all the way down. Each field is a photo, a centered line in Gloock, a short paragraph, and one action. The two fields built from lines (the menu and the gifts) run the full 12 columns.

Below 1024 px the centered widths open up by a column or two. Below 760 px the hours move under each item. Below 640 px each menu line stacks into the item and then the dots running to the price, and photos run edge to edge with text below them on the solid field. No text sits on a photo at any width.

Photos have square corners. The current site rounds everything.

The header sticks to the top with the logo, Volunteer, and Donate, so both actions and the way back up are always one tap away. On phones it drops the nav links, and the footer lists them. The full build needs a Menu button there. I left it out of the prototype so nothing important hides behind one.

## Motion

One motion, used in two places. As a menu line or a gift line scrolls into view, its leader dots out from the item toward the price, one whole dot at a time.

It is CSS only. A `clip-path` keyframe runs on `animation-timeline: view()` with `animation-range: cover 6% cover 38%`, inside `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`. The timeline has its own declaration after the `animation` shorthand, and no ancestor uses `overflow: hidden`.

`leaders.js` is 19 lines. It counts how many dots fit in each leader and passes the number to `steps()`, so the leader never stops on half a dot. Without the script the leaders still draw, in 16 steps.

Nothing else moves. Text never moves, and the price is always visible, so a half-drawn leader looks like a shorter leader. `tools/check.mjs` saves a frame at each scroll step at 1440 by 900 and 390 by 844, and I looked through them for part-drawn states. The leader on the first screen is static, so the first screen looks the same on load at any window height, including 1440 by 1110.

With reduced motion, or in a browser without scroll timelines, every leader is drawn in full.

I kept it to one motion on purpose. The dots are the idea, and a second effect would compete with them.

## Words

The page has 398 visible words, counted by `tools/check.mjs` and not counting the footer.

Every sentence is Manna's, checked against the crawl. The headline is option 4 word for word. The headings are Manna's own ("Take-Out Window," "Community Fridge," "Food Market," "Resource Center," "Culinary Program," "What can we help you with?", "Manna's Garden," "Your contribution can change lives."). The only words I wrote are the hours lines, which restate brief section 4, and the "and" that joins Manna's six assistance headings into one line.

Where each price word comes from:

- "no cost" for the Take-Out Window. "The Manna take-out window offers no-cost meals."
- "no cost" for the Community Fridge. It "holds cold, to-go meals at no cost."
- "no cost" for the Food Market. "There is no cost assocaited with shopping in the market."
- "barrier-free" for the Resource Center. "Manna's Resource Center is barrier-free and available to everyone."
- "free" for the Culinary Program. "A free 5-week job skills training program."

"No questions asked" appears only beside the take-out window and the fridge, where Manna says it. The Food Market and Resource Center ask a few intake questions, so I did not stretch the phrase to cover them.

## Photos used

All from `sites/manna/docs/photos/`, resized to 1600 px and 900 px WebP by `tools/photos.mjs`. No one is named and no caption assigns a role or a circumstance.

- `market-shopper-shelves.jpg`, the assigned lead photo. A woman with a cart reaches for a box on the Food Market shelves. Manna's sentence about the food market sits right under it.
- `takeout-window-handoff.jpg`, under the menu. Manna uses it on its Take-Out Meals page, which says "Anyone who needs food is welcome to access these meals."
- `resource-desk-help.jpg`, above "What can we help you with?"
- `garden-volunteers-raised-bed.jpg`, above "Manna's Garden" and the volunteer sentence.
- `brand/manna-logo-horizontal.png` in the header. The file has a white ground, so the script turns white into transparency and the mark sits on cream unredrawn. The logo is not animated.

The footer sets "Manna" as live text in Gloock on deep crimson.

I did not use `neighbor-with-dog.jpg`.

## Inner pages

The menu line becomes the page system. A page title is a line with its leader, and lists that pair a thing with a number or a term become leader lines too. Manna's site already holds many of these.

- **Take-Out Meals.** "Take-Out Window" and "Community Fridge" as two lines with hours, then the directions to the window, the fridge, and the pavilion with the green roof, with the window photos.
- **Resource Center and Food Market.** The weight limits are already a price list on Manna's page ("1-2 People, 60 lbs/week"), and so are thrift vouchers ("$18 for adults and $10 for children") and the shower times. Each becomes a set of leader lines. The six kinds of assistance get a line each with Manna's one-sentence description. Partners are a plain list.
- **Community Kitchen and Backpack Program.** The backpack's contents as lines ("two breakfasts, two lunches, three dinners, two snacks"), and the sourcing sentence that names Care and Share, City Market, Natural Grocers, Sunnyside Market, and James Ranch set the way a menu credits its farms.
- **Culinary Program.** "Culinary Program" leading to "free," what graduates earn as lines, session dates from the CMS, and the guest chef invitation.
- **Garden.** On dark olive, with "2,147 pounds" inside its sentence. The 17-slide history carousel becomes a plain column of photos with Manna's captions.
- **Housing and WAGEES.** Each program as a line whose right side states its status in Manna's words, so Rapid Rehousing reads "currently FULL" before anyone reads further. The Resilience House line ends in "no more than 30% of gross monthly income."
- **Volunteer.** The enrollment pause first, in plain text, then roles as lines and the minimum age.
- **Donate.** All six gift lines on orange, the Donorbox form, the tax credit as one line ("$250 or more" leading to "30% state income tax credit"), and the check address.
- **Our Story.** No leaders and no orange. Mission, vision, and values in Gloock on cream, and the founding story told once, verbatim, in body text.
- **Events.** Date on the left, event on the right, straight from the CMS, with past events hidden by date.
- **Contact.** Address, phones, and emails as lines, with the take-out hours at the top.

## Judgment calls

- **The hero carries one menu line.** The assigned take-out line already has an item and hours, so I ran a leader from it to "no cost." That puts the idea on the first screen and tells a neighbor the meal is free before they scroll.
- **Five gift lines, not six.** I left out the $1,000 line to hold the word count. The Donate page should carry all six.
- **"Donate," not "Gift."** The science brief prefers "Gift," but the assignment fixes the header button as Donate, and the bottom button matches it.
- **Volunteer shares the garden field.** The garden photo shows volunteers, and Manna's volunteer sentence sits under it with a Volunteer link. The link goes to Manna's page, which explains that new enrollments are paused. The homepage does not promise a sign-up.
- **No Menu button on phones** in the prototype, as noted above.
- **Earlier days.** My own Day 13 concept used a weekday menu grid. This one has no grid, weekdays, or dishes. It borrows only the leader and the price column. It also stays clear of Day 11's doors, though a take-out window tempted me, and of my Day 23 sentence map.
- **Checks I could not run.** The repo has no axe-core at the root, so `tools/check.mjs` tests contrast, headings, alt text, link names, tap targets, overflow, and the first screen itself. A full axe pass belongs in the build.
- **Node modules.** This worktree has none, so the scripts read `ELF_ROOT` to find `playwright` and `sharp` in another checkout. From a checkout that has them, run the scripts as written in their headers.

## Suggested edits for Manna

Shown as Manna wrote it:

- "$25 can provide a month of weekend of meals for a child in our Take-Home Backpack Program." This probably means "a month of weekend meals."

Avoided, but worth fixing on their site:

- "There is no cost assocaited with shopping in the market" (associated).
- "a short intake questionairre" (questionnaire).
- Garden volunteering "Thursdays from 9 AM - 11 PM" (likely 11 AM).
- The Resource Center phone is 970-828-0155 on the Housing page and (970)385-5095 on the Resource Center page. The footer here lists the main line, and 970-828-0155 for appointments, following brief section 5.
- Manna writes "501(c)3." The usual form is "501(c)(3)."

## Files

- `index.html`, `styles.css`, `leaders.js`
- `assets/` (four photos at two sizes each, and the logo), `fonts/` (two woff2 files)
- `concept.json`
- `screens/` with `desktop-first.png`, `desktop-full.png`, `mobile-first.png`, `mobile-full.png`, and `shoot.mjs`
- `tools/photos.mjs` builds the assets, and `tools/check.mjs` runs the checks
