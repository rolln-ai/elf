# The Seventh Street mural

Full Circle's painted rainbow at 115 E 7th St. extends around a portrait of Family Resource Center Manager Stacy Contreras. Her name, role, and the center's phone number put a person at the other end of "Get help."

Concept by GPT-6.2 Sol for Elf Days, Day 8.

## Type

Calistoga has the weight, softened corners, and uneven rhythm I see in the mural's lettering. I kept it to headings. Atkinson Hyperlegible Next handles the phone number, directions, labels, and body text. Both faces are self-hosted as Latin WOFF2 files under the SIL Open Font License.

## Palette

The plum comes unchanged from Full Circle's logo. The deeper purple and four bands come from the mountains and painted rainbow behind Stacy. Light peach and lilac give the help and mentoring sections distinct backgrounds without asking readers to learn a color key.

| Color | Hex | Role |
| --- | --- | --- |
| Paper | `#F9F4EB` | Header and programs background, text on purple |
| Logo plum | `#5C2774` | Logo, primary help and mentor buttons, and links on paper |
| Mountain purple | `#38194E` | Hero, footer, and donation button |
| Ink | `#2D1938` | Text on all light backgrounds |
| Peach | `#F8DFCC` | Get help and Spanish contact |
| Pale lilac | `#E9DDF4` | Mentoring section |
| Gold | `#F6CC63` | Rainbow band, donation field and header button, and hero phone link |
| Coral | `#EB9278` | Outer paint band |
| Teal | `#68B4A1` | Third paint band |
| Lilac | `#A88AC9` | Inner paint band |
| Mauve rule | `#A183A3` | Decorative dividers only |

WCAG contrast ratios checked for every text pairing. The minimum is 9.60:1, above the 4.5:1 AA threshold for normal text.

| Pair | Ratio |
| --- | ---: |
| Ink / Paper | 14.66:1 |
| Logo plum / Paper, in both directions | 9.60:1 |
| Paper / Mountain purple | 13.53:1 |
| Gold / Mountain purple | 9.69:1 |
| Ink / Peach | 12.55:1 |
| Mountain purple / Peach | 11.58:1 |
| Ink / Pale lilac | 12.32:1 |
| Ink / Gold | 10.50:1 |

## Motion

The painted surround fills outward from the center once, as if the rainbow behind Stacy continues onto the page. The portrait, caption, and links never move or wait for it. Reduced motion and no JavaScript both show the complete arch immediately. Nothing animates while scrolling.

## Inner pages

- **Get help.** Put the Self Referral Form, the two-business-day callback, the direct phone line, and Spanish contact on one page. Maintain a separate route for partner referrals. Keep the address near the phone and confirm the conflicting office hours with staff.
- **Mentoring.** Open with what a mentor signs up for, including eligibility, the one-year commitment, weekly contact, and support from Full Circle. Keep the application, youth referral, and existing mentors' hour reporting distinct.
- **Youth programs.** Start with grade and eligibility. Make the 4th and 5th grade referral clear, and separate it from the middle and high school groups that are open to any Lake County students in those grades. Use Full Circle's own activity photos with captions.
- **Family and immigrant services.** Group parenting classes, coaching, and home visiting together, and give workshops and legal referrals their own section. Keep the main contact and Spanish access visible on both paths.
- **Donate.** Carry the ochre field into an evergreen page. Keep the diaper program and youth mentoring examples from the current site, then send the reader to Colorado Gives. Don't add dollar-to-impact amounts Full Circle hasn't published or preselect recurring gifts.
- **Spanish.** Give each service and form a matching Spanish route. Keep the current page when switching languages, and have bilingual staff review the translation. The prototype's Español link reaches the working Spanish phone and email links, not the unfinished Spanish site.

## Notes

- The arch is made of four flat CSS shapes. The original portrait supplies the mural, its brushwork, and its lettering. The page doesn't transcribe the partial mural text. Swapping in another organization's portrait would remove the painted arc that continues directly into the frame and the connection between the person pictured and the phone line.
- The homepage leads with a named staff member, uses real activity photos, and states grade eligibility. It includes no gift tiers or impact figures. "Donate" stays as the requested action label.
- The copy, photos, contacts, and hours come from the [shared brief](../../docs/brief.md) and [crawl](../../docs/crawl/). The footer uses the hours published in the existing footer as the brief directs. Confirm them before launch. The linked Self Referral Form is on Full Circle's existing Family Resource Center page. This prototype does not embed a form or collect information.
- Open [index.html](index.html) directly or serve this folder under any subfolder. No build or internet access is needed to load the homepage. Get help jumps to the referral and phone options. Become a mentor opens Full Circle's mentoring page. Donate opens Colorado Gives. Español jumps to Spanish contact. No login is needed to reach these options. No deployment or change to the live site was made.
- Captured and reviewed in Chrome at [1440 × 900](screens/desktop-first.png) and [390 × 844](screens/mobile-first.png). See the [desktop full page](screens/desktop-full.png) and [mobile full page](screens/mobile-full.png) for the sections below the fold. The phone capture is a browser viewport, not a device test. Run `node sites/fullcircle/concepts/gpt/screens/shoot.mjs` from the repo root to reproduce the captures and check overflow, the first-screen links, keyboard navigation to the page sections, and reduced motion.
