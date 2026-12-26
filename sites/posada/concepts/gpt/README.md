# In Pueblo

Posada ends its answer to “Who does Posada serve?” with two words that deserve a line of their own, *in Pueblo.* A sweep of green fits those words into the open sky above the Take Care Fair crowd, then the same curve makes room for the names of two places where Posada provides housing.

## Type

Playfair Display Medium gives Posada’s own sentence enough weight to read across a wide screen. Its italic sets the city and the community names apart from instructions. Posada’s Lato keeps the phone number, descriptions, and controls legible alongside those very different letterforms. Body copy runs from 18 px on phones to 19 or 20 px on desktop. Both Google Fonts families are self-hosted as Latin WOFF2 files from Fontsource, with their licenses in [assets](assets/).

## Color and contrast

I checked these pairs using WCAG relative luminance. Ratios also apply with the foreground and background reversed.

| CSS color | Role | Contrast |
| --- | --- | --- |
| `--green` #00563F | Opening, footer, help button, headings, and disclosure arrows | 8.74 to 1 with white, 7.93 to 1 with cream |
| `--cream` #FAF3E9 | Reading surface, opening Donate button, and place names | 7.93 to 1 with green, 6.77 to 1 with rust |
| `--rust` #8B3E26 | Communities field, links on cream, and button hover | 6.77 to 1 with cream, 7.46 to 1 with white |
| `--ink` #3A3A3A | Body on cream | 10.32 to 1 |
| White #FFFFFF | Reversed text and focus on green and rust | 8.74 and 7.46 to 1 respectively |

The focus outline on cream is rust. The two translucent rules in the header and footer are decorative.

## Layout and motion

One 12-column grid sets the header, headline, captions, program list, community photographs, giving section, and footer. The memorial runs to the edges. Two lines of type scale with viewport width and height on a laptop. The phone reflows the sentence and puts the phone link on a separate line in keyboard order. The three top actions stay visible without a menu. Secondary navigation moves into the page on narrow screens.

The memorial stays still. As the housing names enter the viewport, the rust edge recedes to show more of the playground approach and the courtyard lawn. The text and photographs stay fixed in their own boxes. Only the two caption backgrounds use a CSS view timeline. Reduced motion and browsers without that timeline get the final curve immediately. Native disclosures keep the programs usable without JavaScript.

## Inner pages

| Page | Treatment |
| --- | --- |
| Programs | Keep the call link first. Give Elko, Norman House, Rapid Rehousing, and Permanent Supportive Housing direct links and open text on who each serves. |
| Services | Put case management and the contact link first. Let each event photograph carry its own name and description below it. |
| Housing | Start with the housing options, then link to eight readable entries for Villa Andrea, Rio Sacramento of Pueblo, Monterey Apartments, both Castle Royal addresses, Sunset Senior Housing, Robert J. Myscofski Apartments, and Hudson Homes for Heroes. Use the curve only where the property photograph is identified. Share the repeated Castle Royal history across its two entries. |
| About Us and History | Give the mission the full measure of the opening, then set the history in readable paragraphs with the original Pueblo addresses in italic. |
| Our Team | Pair verified portraits with names, roles, and bios. Keep the board in a separate list. |
| Annual Reports | List 2020 through 2025 by year and link directly to Posada’s PDFs. |
| Get Involved | Put the volunteer phone link and room adoption above the four donation item lists. |
| Donate | Pair the Colorado Gives link with what a gift funds, then show the tax credit contact and other ways to give. |
| Contact | Put the address, hours, call link, and written contact option before any photograph. |

## Photographs and decisions

All four photographs come from [Posada’s inventory](../../docs/photos.md). The white horizontal logo has its transparent margins trimmed. The pictures retain their original colors.

- `fair-dove-in-flight.jpg` shows the memorial. Its caption uses the full event name from Services. The phone crop keeps the crowd and the bird together.
- `rio-sacramento-apartments.jpg` and `sunset-senior-lawn-gazebo.jpg` have confirmed property names. The housing link goes to the complete list.
- `fair-smiling-pair.jpg` returns to the fair beside Get Involved. Neither person is identified or assigned a role.

The [homepage FAQ](../../docs/crawl/body/home.md) supplies the exact headline. [Contact](../../docs/crawl/body/contact.md), [Programs](../../docs/crawl/body/programs.md), [Services](../../docs/crawl/body/services.md), [Housing](../../docs/crawl/fulltext/housing.txt), and [Get Involved](../../docs/crawl/body/get-involved.md) supply the other passages. Elko opens first so a family can read the shelter answer immediately. Multiple descriptions can stay open for comparison. Donate links straight to Colorado Gives. Posada gives examples of how contributions help but no unit price for a gift.

## Suggested edits for Posada

Confirm the office’s 9 a.m. to 1 p.m. footer hours against the 8 a.m. to 4 p.m. donation hours. This page uses the footer hours. Before reusing more content, verify the malformed “1,1970” nights count, the punctuation after “12 families,” “a independent tomorrow,” the tax credit name, and the Schulman/Shulman spelling. Give Annual Reports a descriptive URL, check the empty test and events pages, and replace the video placeholder title. This prototype keeps the existing annual reports destination.

## Verification

Open [index.html](index.html) from disk or a subdirectory. No account or build is required. Choose Norman Transitional Housing to reveal the age range, then scroll to Our Communities to see the curve settle. The external links are live destinations. The checks read their URLs without calling, submitting, or fetching them.

From the repository root, with the pinned Node and pnpm dependencies installed, run `timeout 180 node sites/posada/concepts/gpt/screens/shoot.mjs` in the foreground. The script checks Chromium at 1440×900, 1440×1110, 1280×720, 1024×768, 768×1024, 390×844, and 320×640. The mobile captures use emulation at 2× resolution. First screens retain full color. Full pages use indexed PNG, reduced motion, and a complete scroll before capture.

[Desktop opening](screens/desktop-first.png) · [Desktop page](screens/desktop-full.png) · [Phone opening](screens/mobile-first.png) · [Phone page](screens/mobile-full.png)
