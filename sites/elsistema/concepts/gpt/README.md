# Concert Tees

The little bursts of color on the students’ black concert shirts grow big enough to frame a young violinist. When the group photo comes into view, the same marks print around the kids wearing the original design.

## Try it

Open [the homepage](index.html) directly, or serve this folder from the repo root with the following command.

```sh
python3 -m http.server 51783 --bind 127.0.0.1 --directory sites/elsistema/concepts/gpt
```

No account or build is needed. On the [local homepage](http://127.0.0.1:51783/), the cost, grade range, experience requirement, and both interest links fit before the first scroll. Open [After School Music](http://127.0.0.1:51783/#after-school) to compare rehearsal schedules, [Early Childhood Music](http://127.0.0.1:51783/#early-childhood) to find family registration, or [Contact](http://127.0.0.1:51783/#contact) for the two phone lines. Form, film, and donation links leave the prototype.

## Choices

**Families first.** The violinist’s concentration is the opening image. Her hands, instrument, and bow stay together, and the words stay clear of the picture. The next two photographs show a first rehearsal and the delight of playing a paper violin. The headline cuts the homepage meta description to the specific free program. Its Kindergarten to Grade 12 line distinguishes the orchestra from the free and low cost preschool classes. Both languages lead directly to ESC’s own after-school forms. The sticky Enroll link opens ESC’s program page for families who want to check the details.

**December giving.** Donate is the one solid header button. A gift takes one tap anywhere on the page, while families have the larger first-screen invitation. Gold consistently identifies monetary giving, and both Donate buttons lead to the same annual Zeffy form. Instruments have a separate text link. The dated appeal stays out. Volunteer is in the main navigation and has its own invitation beside the paper instruments.

**Type.** Self-hosted Latin Poppins echoes the weight and shapes of the wordmark. ExtraBold carries headlines, Bold and SemiBold distinguish controls, and Regular carries 18px phone and 19–20px desktop body copy. The opening paragraph is larger on wide screens. The [font license](assets/OFL.txt) ships with the four Google Fonts files.

**Layout.** One centered container up to 84rem wide holds a twelve-column grid. At 1440px, the outside edges sit at 90 and 1350px. The program images and text exchange the same six- and five-column positions. At 1024px each takes six columns. At 768px the programs use the middle ten columns. At 390px they take all twelve. Text measures stop at 64ch. A cutout can extend to the screen edge. On phones the violinist has her own space above the copy on black. The program disclosures keep schedules available without a wall of text.

**Motion.** A downward pass of ink prints the program corner marks as the photos come into view. Around the group photo, the left and right impressions follow each other. CSS view timelines affect only the decorative ink. Reduced motion and browsers without view timelines get the full print from the start. Text, faces, and links stay still. JavaScript handles only the navigation and Escape key.

## Color and contrast

| Token | Color | Job |
| --- | --- | --- |
| `--ink` | #121212 | Soft black of the concert shirt and dark type |
| `--white` | #FFFFFF | Reversed type |
| `--paper` | #FFFAF1 | Warm program reading surface |
| `--indigo` | #3E4989 | Program headings, program buttons, and the giving section |
| `--mint` | #9FCEC2 | Family invitation and participation surface |
| `--gold` | #DFA837 | Monetary giving |
| `--teal` | #86BBB3 | Dividers and print detail |
| `--crimson` | #BF2A3E | Decorative print detail |

The large print has a brighter red outer row (#DB3748) to recall the actual shirt ink. The marks carry no information. I used the WCAG relative luminance calculation for the following text, icon, control, and focus pairs, including hover states.

| Pair | Ratio | Use |
| --- | ---: | --- |
| White and ink | 18.73:1 | Header, opening, footer, volunteer button, hover, and two-tone focus ring |
| Ink and paper | 18.02:1 | Program copy, disclosures, rules, and hover |
| Indigo and paper | 8.02:1 | Program titles, links, button edges, and hover |
| White and indigo | 8.34:1 | Program buttons, appeal, skip link, and hover |
| Mint and ink | 10.78:1 | Location, interest button, volunteer section, menu edges, footer, and hover |
| Ink and gold | 8.74:1 | Donate text, heart, and header button edge |
| Indigo and gold | 3.89:1 | Donate button boundary on the appeal, UI only |
| Indigo and mint | 4.80:1 | Volunteer button boundary on hover |
| Teal and ink | 8.72:1 | Footer and navigation rules |

## How it carries through the site

| Page | Treatment |
| --- | --- |
| After School Music and ensembles | Keep both interest forms first. Expand the current disclosures into a readable rehearsal schedule, with Jumpstart clearly identified for beginners. Give private lessons and masterclasses their own space beside the parent commitment. |
| Early Childhood Music and partner preschools | Pair the paper instruments with a family class photo. Give caregivers and preschool partners separate registration links and show the partner names in text. |
| Summer Programs | Let the outdoor rehearsal fill the opening. Separate eligibility for the two programs and retire dated listings automatically. |
| Calendar | Show a chronological list with venue, time, and an add-to-calendar link. Consolidate recurring classes and hide past entries. |
| Donate and giving circles | Repeat the shirt photograph, put one Zeffy action first, and list the published annual and monthly levels together by name. |
| Instrument donation | Use the still life of resting cellos, then accepted instruments, condition, and the intake form. |
| Volunteer | Open with the paper violins, follow with classroom and concert roles, and put the background check beside the application. |
| Work With Us and Faculty | Use the conductor and rehearsal images, current openings, and readable teaching artist profiles. |
| Staff and Board | Lead with the mural photograph and give each person a role and visible bio, including people without portraits. |
| Partners | Group linked names by collaboration and include the Red Rocks film alongside the history of past partnerships. |
| Stories | Retain ESC’s exact speaker credits. Use a photograph only when the source explicitly pairs it with that speaker. |
| Contact | Put the two phone links, address, hours, and directions above the music center group photograph. |

## Photographs and artwork

All photography comes from [ESC’s supplied inventory](../../docs/photos.md). The two existing cutouts retain their transparency. The other three images were resized and encoded as WebP.

- [Opening violinist](assets/cutout-violin-girl.webp) from `cutout-violin-girl.webp`
- [First rehearsal](assets/first-day-violins.webp) from `first-day-violins.jpg`
- [Paper violin](assets/girl-paper-violin-delighted.webp) from `girl-paper-violin-delighted.jpg`
- [Concert shirts](assets/students-esc-shirts-group.webp) from `students-esc-shirts-group.jpg`
- [Volunteer-made instruments](assets/cutout-three-boys.webp) from `cutout-three-boys.webp`

The [reversed logo](assets/logo.png) uses ESC’s transparent `brand/ElSistemaCOSiteLogo.png` with dark lettering and mountains changed to white for black fabric. Confirm the reversed treatment with ESC before launch. The [print](assets/print.svg) is an original arrangement of six irregular marks drawn from the shirts. The smaller corner marks and interface icons are inline SVG.

## Copy and follow-up

- **Spanish form.** The [published Spanish form](https://docs.google.com/forms/d/1PThKCR6wVfyxXI64FfRBtKbCqJfMu4QxW6MXlB8lPUQ/edit?ts=646d0e23) is an `/edit` URL. It may lead to the editor or a permissions screen. I kept it exactly as supplied. Request the public responder URL from ESC before launch.
- The [shared brief](../../docs/brief.md) and [after-school page](../../docs/crawl/after-school-music.md) supply eligibility, instruments, and schedules. I used “to” in the grade range, added “or” for the instrument choice, adjusted capitalization and final punctuation for list fragments, and placed Jumpstart beside the grade-based options. The enrollment and masterclass details use ESC’s sentences.
- The [preschool page](../../docs/crawl/early-childhood-music.md), [volunteer page](../../docs/crawl/volunteer.md), and [homepage](../../docs/crawl/index.md) supply the remaining prose, shortened by cutting. I retained “after school,” “afterschool,” “low cost,” and “giving Monthly.” Ask ESC about standardizing the compounds and lowercasing “monthly” in a full build.
- All live destinations were checked against the supplied material only. No live page, form, or payment flow was opened or submitted.

## Verification

From the repository root with the pinned dependencies installed, run the [capture script](screens/shoot.mjs).

```sh
eval "$(fnm env)" && fnm use
node sites/elsistema/concepts/gpt/screens/shoot.mjs
```

The script serves a nested local path, blocks outside requests, and checks widths, form visibility, heading count, alt attributes, tap sizes, grid edges, keyboard disclosures, and reduced motion. It tests 1440, 1024, 768, 390, 375, and 320px. The first frames use normal motion. The full captures use reduced motion, scroll through every image, and return to the top. Mobile is Chromium viewport emulation at 2× for the screenshots. The first frames are lossless and the full-page PNGs use an indexed palette.

[Desktop opening](screens/desktop-first.png) · [Desktop page](screens/desktop-full.png) · [Phone opening](screens/mobile-first.png) · [Phone page](screens/mobile-full.png)
