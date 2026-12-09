# Marks on the Door Frame

Concept by Claude Fable 5.2 for Elf Days, Day 8 (Full Circle of Lake County). Homepage prototype only. Open `index.html` directly, or serve this folder from any path.

**This concept is late.** The Fable designer hit its usage limit at launch on Dec 8, 2026, and this was built just after midnight on Dec 9, once the limit reset. Haydn had already picked a direction and the Day 8 site had shipped, so this fills the empty Fable slot in the concept gallery. It was made from the same brief as the other four, without looking at their pages beyond their one-line ideas (to avoid repeating them).

## 1. The idea

Families pencil a child's height on a door frame, year after year. Full Circle's services, laid end to end, run from a parent's 3-month-old in the diaper program to a 4th grader with a mentor, through middle school and high school groups, to an adult of 18 who can become a mentor to the next 4th grader, so the homepage is that door frame: a growth chart down the left edge whose pencil marks are drawn as you scroll, with each age as a section and each section led by Full Circle's own photos and people.

Why it belongs to Full Circle and nobody else: their name is the idea. The page ends where the mentoring program begins ("And it comes full circle": mentors of 18 and up are matched with referred 4th and 5th graders), which is also how they describe their own start, "a two-generation mentoring project back in 1991." It also fixes their biggest wayfinding problem. Today a visitor has to know Full Circle's program names to find anything. Here a visitor only has to know how old they are, or how old their child is.

Swap test: the marks are theirs (3 months comes from the parent's diaper quote, 36 months from the home visiting program, 4th through 8th grade and high school from their groups, 18 from their mentor requirements). The three action colors come from their own pictures: aspen gold from the bike photo, purple from the logo, and cotton candy pink from every staff portrait. Move this to another nonprofit and the ruler has nothing true to mark.

The four other Day 8 concepts all built on the building at 115 E 7th St. (clapboard, round signs, and the mural). This one deliberately does not. The mural appears only because the staff are standing in front of it.

## 2. Type

- **Sofia Sans Extra Condensed** (800) for headings, buttons, and names. A tall, narrow face for a page about height: the headlines stand up straight against the frame the way a kid does when someone is holding the pencil. It is warm at large sizes, and it lets "Get help," "Become a mentor," and "Donate" sit side by side on a 390 px phone without shrinking.
- **Andada Pro** (400 to 840, roman and italic) for body text. Huerta Tipográfica drew Andada for bilingual text (Spanish and Guaraní), so accents and long Spanish words set evenly beside English. The italic carries the Spanish mission in the hero. It is a sturdy, low-contrast serif that stays readable at 17 px on a phone.
- **Reenie Beanie** for pencil only: the labels on the frame, the age written above each section, and the youth's own focus-group answers. It is never used for body copy, buttons, or form labels (science-led rule 10).

All three are self-hosted latin woff2 files in `fonts/` (about 130 KB total), under the SIL Open Font License. None was used on Days 1 to 7 or by another Day 8 concept.

## 3. Palette

| Color | Hex | Role |
| --- | --- | --- |
| Logo purple | `#5C2774` | Their one fixed brand color. Hero and mentor fields, the "Become a mentor" button, quote type. |
| Plum ink | `#2B1238` | Text, 2 px rules and outlines, footer field. |
| Wall cream | `#F7F1E3` | Page ground. |
| Frame white | `#FFFCF5` | The painted door frame. |
| Aspen gold | `#F6BC2F` | Help. The "Get help" button and field. Sampled from the aspens in their bike photo. |
| Cotton candy | `#F6C6D6` | Giving. The "Donate" button and field. Sampled from the cotton candy in their staff portraits. |
| Rink ice | `#DCEBF3` | Ground for the middle school section, behind the ice rink photo. |
| Pencil | `#55504A` | Graphite marks and hand labels. |

Contrast ratios checked (WCAG AA needs 4.5:1 for text):

| Pair | Ratio |
| --- | --- |
| White on logo purple | 10.51 |
| Aspen gold on logo purple (hand notes, step words) | 6.08 |
| Lilac `#F3E8F7` on logo purple (Spanish mission) | 8.86 |
| Plum on aspen gold | 9.75 |
| Plum on wall cream | 14.96 |
| Logo purple on wall cream | 9.33 |
| Pencil on wall cream | 7.08 |
| Pencil on frame white | 7.78 |
| Logo purple on frame white (current mark) | 10.26 |
| Pencil on rink ice | 6.54 |
| Plum on rink ice | 13.82 |
| Plum on cotton candy | 11.21 |
| Logo purple on cotton candy | 6.99 |
| Cream on plum (footer) | 14.96 |
| Cotton candy on plum (footer headings) | 11.21 |
| `#D9CDE0` on plum (footer note) | 11.04 |

Color is flat everywhere. There are no gradients, shadows, or blurs. Photos and buttons have rounded corners and a 2 px plum outline.

## 4. Motion

Everything that moves is about growing up, and each thing moves once.

- **The marks get drawn.** As each age comes into view, its pencil line is drawn across the door frame (one line each for 3 months, 36 months, 4th, 5th, 6th, 7th, and 8th grade, high school, and 18 and up), and the same line is drawn over that section's heading. Marks stay once drawn, like on a real frame. The age you are reading turns purple with a gold dot.
- **Photos stand up.** Each photo scales from 88% to full size from its bottom edge as it enters, the way a kid straightens up to be measured.
- **Small steps.** In the free-throw story, "bend, breathe, bounce, shoot." climbs as four steps, one word at a time. Those are the mentor's words from Full Circle's own report.
- **The circle closes.** At the end, a hand-drawn gold circle is drawn around "4th and 5th grade," the link that takes an adult mentor back to where the mentoring program starts.

With `prefers-reduced-motion: reduce`, and with JavaScript off, every mark, line, and circle is already drawn, photos are full size, the steps sit in their final staircase, and smooth scrolling is off. The current-age highlight still updates, since it is a state and not an animation. No animation library is used: it is about 60 lines of vanilla JS (IntersectionObserver) and CSS transitions.

## 5. Inner pages

The door frame stays on every page as the way to move between ages, and the mark for the page you are on is drawn and purple.

- **Get help.** The gold field becomes the whole page. The Self Referral Form is the first thing on it, rebuilt as a short form in English and Spanish, with the phone number beside it and "A member of our Family Resource Center Team will contact you within two business days to begin next steps." above the submit button. Stacy Contreras and Adriana Rodriguez are pictured by the form, so there is a face at the other end. The partner agency referral form gets its own tab.
- **Mentoring.** The purple "18 and up" page. "Am I qualified?", "Responsibilities," and "What we provide" become three plain lists from their own page, then the application form. "Report mentor hours" and "Refer a youth" are fixed at the top for current mentors and teachers. The closing circle links to the 4th and 5th grade page.
- **Youth programs.** One page per mark (4th and 5th grade, 6th to 8th grade, and high school), each opening with its pencil line and age, a photo of that group, a "Who it is for" line, and how to join. The frame shows a youth where they are now and what comes next. Angel Martinez is pictured as the person who runs them.
- **Family and immigrant services.** The "Any age" and "Birth to 36 months" pages. Parenting classes, home visiting, and the diaper program sit under the youngest marks. Immigrant services (citizenship test practice, legal referrals, DACA nights, Know Your Rights, and driver's license workshops) get a page of their own in the gold help color, with the newsletter signup for event dates.
- **Donate.** The pink field. It opens with the parent's quote ("Because of you, I could breathe again."), then their three things a steady gift pays for (diapers, trusted adults, and welcoming spaces), each beside the mark it belongs to on the frame, then the Colorado Gives buttons. A gift is shown against the age it reaches.
- **Spanish.** A full mirror at `/es/`, not a widget. The frame's marks read "3 meses," "4.º grado," "Preparatoria," and so on, and the hero swaps so that their Spanish mission leads and the English follows in italic. The "Español" link in the header goes to the same page in Spanish, not to the Spanish home. Spanish copy comes from their own Spanish pages where it exists, and anything new is translated and then checked by their bilingual staff before launch.

## 6. Notes

- **Late delivery.** See the note at the top. Nothing outside this folder was changed, so the gallery's `missing.json` still says Fable did not deliver. That is for the orchestrator or Haydn to update.
- **The H1 is their sentence, shortened.** Their full line is "Full Circle is built around the ideal that every youth and family in Lake County should know they have a supportive ally who's dedicated to ensuring they'll thrive." (/join-our-team). The page uses "Every youth and family in Lake County should know they have a supportive ally."
- **Copy I wrote.** Short labels and headings only: "Get help," "Any age," "Start at your age," the age headings, "Who it is for," "What a mentor does," "And it comes full circle," "Fill out the Self Referral Form, or call," link labels, and the footer column headings. "Leadville, Colorado, since 1991" and "since 1991" rest on their "Since 1991" mentoring line. "This year, 30 active mentors showed up week after week" restates their "30 active mentors showing up week after week." The "Who it is for" lines for middle school and high school merge their separate 6th grade and 7th and 8th grade eligibility sentences. The Youth Action Squad line is their long sentence trimmed. The closing line ("Full Circle matches its mentors with referred youth in 4th and 5th grade") restates their "How it works" paragraph.
- **Their wording left as written.** "after-school," "wide-variety," "arts & crafts," "5:30-8pm," "4-6 hours," and "friend, coach, advocate and listener" (no Oxford comma) are verbatim. The free-throw quote has an em dash in the original between "small steps" and "bend, breathe, bounce, shoot." The layout replaces it with a line break and the staircase, so the quote's words are unchanged and no em dash appears.
- **One number, in a sentence.** "57,668 diapers distributed to Lake County families this year" and "30 active mentors" are the only figures, each inside a sentence and linked to the By the Numbers report. The report gives no year, so the page says "this year" as they do. No stat strip.
- **"Donate," not "Gift."** Science-led rule 3 prefers "Gift," but the brief requires the label "Donate" at the top, and it matches the Colorado Gives button. Rule 3 is unapplied.
- **Hours.** The site gives three sets. The page shows the footer set (Monday to Thursday, 8:00am to 4:00pm, closed Friday) with their "call ahead" advice. Full Circle should confirm.
- **Español points to `#`.** It is a visible link in the header and footer. There is no Spanish page in this prototype. Their Spanish mission and vision are on the page as written, marked `lang="es"`.
- **Outbound links.** Donate goes to Colorado Gives. "Become a mentor" in the header jumps to the mentor section, whose button goes to their application at `/mentor-match`. "Get help" jumps to the help section, whose buttons are the phone number (`tel:`) and their Self Referral Form page. "Refer a youth" is the Google Form. "Report mentor hours" is the Salesforce form. Program links go to their live pages.
- **Photos.** Eleven of their 24 photos, plus the logo mark, resized to WebP at 1600 px or less. The 4th and 5th grade collage is used whole, as they made it, since it is the only photo they label with those grades. The middle school photo carries their own caption. The bike, skating, summit, and group photos are not labeled by grade on their site, so the alt text describes only what is visible. Staff are named only where the staff page names them.
- **The mural's words.** "PERTENECES" and part of "YOU BELONG" are visible behind the staff. The page does not quote them as text, per the brief.
- **Staff placement is my call.** Stacy Contreras and Adriana Rodriguez sit with Get help, Angel Martinez with the youth groups, Zulay Castrillon with mentoring, and Eudelia Contreras with Donate, matching their titles. The line about Angel ("grew up in Leadville and graduated from LCHS in 2017") is from his bio. No one is quoted.
- **Phone layout.** Below 760 px the door frame becomes a 16 px strip with the pencil lines but no labels, and the ages move into the hero as a list of links ("Start at your age"). The three actions stay pinned to the top while the name scrolls away. Text never sits on a photo at any width.
- **Screenshots.** `screens/shoot.mjs` makes all four. The door frame is fixed to the viewport, so for the two full-page shots only, the script runs the frame down the whole page (a full-page capture would otherwise paint it once and leave its column blank). The PNGs are palette-quantized to keep this folder near 5 MB. The script also checks every width from 320 to 1440 px in 10 px steps: no horizontal scroll.
- **Not done.** No Firecrawl reference scan was run for this concept (the build standard asks for one before a direction is approved). No real-device testing: the phone shots are viewport emulation in Chrome. The door-frame links on a phone are only 16 px wide, so the list in the hero is the usable control there.
