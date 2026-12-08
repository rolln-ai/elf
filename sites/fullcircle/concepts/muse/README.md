# The Round Signs on 7th Street

The homepage is the front of the building at 115 E 7th St., rebuilt so a phone can use it: grey clapboard siding is the page ground, red-orange trim is the rule for getting help, and the round painted signs nailed to the facade become the three doors in (Get help, Youth, and Mentor). It leads with Full Circle's own kids on bikes in the aspens and girls laughing on the ice, set in the round and arched shapes of those signs and of the eight-figure logo, because the current site leads with an empty building and hides every door in a menu.

Swap test: move this to another nonprofit and everything breaks. The siding, the trim color, the round bilingual signs, the seal that reads "since 1991," the aspen-gold donate field, and the staff ring in front of the rainbow mural all belong to this one long building in Leadville.

## Type

- **Zilla Slab (600 and 700)** for headings, sign medallions, and quoted stories. It is a sturdy slab serif, close in spirit to hand-painted wooden signs and mountain-town noticeboards, and it holds Spanish accents cleanly. It gives the round signs a painted, civic voice without using a novelty display face.
- **Archivo (400, 600, and 800)** for body text, navigation, and buttons. It is a plain, highly legible grotesque that stays readable at small sizes on a phone and in both English and Spanish. Extra-bold weights carry the pill buttons, so the three top actions read at a glance.
- **Caveat (600)** only for short handwritten notes: photo captions and the "115 E 7th St." tag. Full Circle's flyers and mural lettering are hand-done, and a handwritten note is used the way a person would label a snapshot. It never carries body copy, headings, or form labels.

Fonts load from Google Fonts in this prototype. In a full build they should be self-hosted as woff2 files, latin and latin-ext subsets, with the heading weight preloaded.

## Palette

All colors come from the building, the mural, the logo, and the aspen photo. Contrast ratios were computed with the WCAG relative-luminance formula and checked in the build script notes.

| Hex | Role | Checked contrast |
| --- | --- | --- |
| `#24182E` plum ink | All body text, rules, photo borders, and the footer ground | 15.66:1 on `#FBF6EC`, 13.8:1 on `#EDE8DD`, 16.87:1 on white |
| `#FBF6EC` warm paper | Page ground over faint clapboard lines | Ground only |
| `#EDE8DD` clapboard grey | The three sign planks (Get help, Youth, and Mentor) | 13.8:1 with ink text |
| `#5C2774` logo purple | Their one fixed brand color: Donate buttons, links, the Mentor medallion, and staff photo rings | 10.51:1 with white text, 9.76:1 on paper |
| `#3B174F` deep purple | The mentor story field, a darkened step of the logo purple | 14.77:1 with white text, 10.94:1 with `#FFD98A` |
| `#A63A12` trim red-orange | The building trim: Get help buttons, the top trim board, focus outlines, and the Visit sign | 6.49:1 with white text, 6.03:1 on paper |
| `#0F5F5C` mural teal | Youth medallion and the Refer a Youth button, from the mural mountain bands | 7.47:1 with white text, 6.93:1 on paper |
| `#E9A820` aspen gold | The Donate section field and the Spanish mission rule, from the bike photo | 8.1:1 with ink text |
| `#FFD98A` soft gold | The rotating seal ground and light text accents on deep purple | 10.94:1 on `#3B174F` |

Rules learned once: red-orange always means Get help, purple always means Donate or Mentor, and teal always means Youth referral. Every text pairing above clears WCAG AA for normal text (4.5:1). Gold never carries white text.

## Motion

- **The seal turns.** A round badge at the corner of the hero photo carries "Full Circle of Lake County, since 1991, Leadville" on a circular path around the real logo mark, rotating once every 26 seconds. It belongs here because the logo itself is eight figures holding hands in a ring, and the building's signs are round. It is decorative (`aria-hidden`) and never carries unique information.
- **Signs settle on their nail.** Each clapboard plank and the Visit card starts rotated about 2 degrees and settles to level when it scrolls into view (IntersectionObserver, one 0.7s ease). It imitates a painted sign finding its hang on the siding. Content is visible without JavaScript: the tilted state only applies when a `js` class is present.
- **Reduced motion.** With `prefers-reduced-motion: reduce`, the seal stops, signs appear level and fully opaque, smooth scrolling is off, and all animation and transition durations collapse. The script also checks the media query before observing anything.

## Inner pages

- **Get help.** The red-orange plank becomes the page: the Self Referral Form at the top, the two-business-day callback promise in their words, the phone number as a large tap target, and the call-ahead note. Partner agencies get their own form below, so a family never fills out the wrong one. The round "Get help / Pedir ayuda" medallion stays in the header area so the color rule holds.
- **Mentoring.** The deep-purple story field becomes the page ground. It opens with the free-throw story, then "Am I qualified?", responsibilities, and what Full Circle provides, each with its own heading, then the Become a Mentor application and the Report Mentor Hours link for current mentors. The Refer a Youth Google Form gets its own clearly labeled path for teachers and school staff.
- **Youth programs.** One plank per age band (4th and 5th grade, 6th grade, 7th and 8th grade, and high school), each stating plainly who it is for: referral-only for 4th and 5th, open to any Lake County student after that. High school names its three groups (W(rec)k-Less, Youth Action Squad, and Be Awesome). Photos rotate through the summit, the rink, the bikes, and the indoor circle.
- **Family and immigrant services.** The clapboard planks carry Active Parenting (English and Spanish, dinner and childcare provided), 1:1 coaching, home visiting, and the diaper program, then immigrant services with citizenship practice, legal referrals, DACA nights, Know Your Rights trainings, and driver's license workshops. The parent diaper quote anchors the page, attributed exactly as the site does.
- **Donate.** The aspen-gold field becomes the page: their headline "YOU Make HOPE Possible in Lake County!", one-time and monthly Colorado Gives paths with the monthly option explained in their words, the tax receipt note, and the 501(c)(3) line. It reads correctly after Colorado Gives Day because the primary button is a plain Donate that always works.
- **Spanish version.** A full mirror, not a widget: the same planks, medallions, and color rules, with the mission and vision in their published Spanish and every heading, button, and form label translated. The medallions flip their bilingual labels (Spanish large, English small). The prototype points Español links to `#` and labels them as prototype links; the full build must route them to the mirrored pages.

## Notes

- **Hours.** The site gives three conflicting sets. This concept shows the footer set (Monday to Thursday, 8:00am to 4:00pm, Friday closed) as the brief directs. Full Circle should confirm one set before launch.
- **Get help and mentor links.** The Self Referral Form and mentor application are Squarespace forms with no standalone URLs in the brief, so the prototype links to the live pages that host them (`/family-resource-center` and `/mentor-match` on fullcircleleadville.org). Donate, Refer a Youth, mentor hours, phone, and email use the real outbound URLs from the brief.
- **Numbers.** Figures appear only in sentences, never as a stat strip, and only with "this year" as the undated By the Numbers report phrases it. The full report is linked from the mentor section.
- **The mural words.** The brief reads partial letters ("you belong" in English and Spanish) in a photo and says not to quote them as text until confirmed, so the concept describes the mural visually and never prints those words as copy.
- **Staff without photos.** Linda Leal and Maira Martinez have no photos in the inventory, so they are named in text under the staff ring rather than given placeholder images. Only brief-listed staff and titles are used.
- **Photos.** 16 of the 24 approved photos plus the logo mark are copied into `assets/`, resized to a 1400px or 800px long edge (about 3.9 MB total). No template stock is used. The `screens/` PNGs are large by nature, so the folder total exceeds the asset budget on screenshots alone.
- **Accessibility calls.** Visible focus outlines in trim red-orange, a skip link, real alt text on every photo, decorative medallions and the rotating seal hidden from assistive technology, and heading order that never skips a level. The three top actions stay visible without opening a menu at 390px.
