# In Pairs

This homepage is a photo album of pet-and-person pairs, taken from Roice-Hurst's own staff page, which already pairs every person with a pet by name. Each block leads with one of those real pairs and one clear action, so a visitor meets the bond the mission names before they meet a program, a form, or a fee.

## Type

Montserrat (400, 600, 700, 800, and 900) is the brand's own display face, so it carries every heading, button, and paragraph. Caveat appears only where a person might have labeled a printed photo by hand: the pair names under each picture. The ampersand between the two names is set in Montserrat 900 in deep red, so the join between pet and person is the loudest mark on the page.

## Palette

- Navy `#0f3580` and deep navy `#253b7b`, from the logo and the current theme, for headings, bands, and the Donate button.
- Deep red `#a02f36` for primary buttons, the header rule, the ampersand, and the leash line.
- A warm paper `#f8f1e5` stands in for an album page, and white is the print border. Ink is a darker navy `#16244a` so body text stays strong on paper.

Contrast pairs checked (WCAG ratio): navy on paper 10.2:1, ink on paper 13.5:1, white on navy 11.4:1, white on deep navy 10.6:1, white on red 7.1:1, navy on white 11.4:1, and red on white 7.1:1. The pink arrow on deep navy is decorative, sits beside full link text, and still measures 6.2:1.

## Layout

The page is a stack of pairs, not a grid of cards. The hero puts Leigh Ashman and Rune beside the mission headline on navy, with the photo first on phones and the copy below it on solid navy. Adopt, Volunteer or foster, and Give each pair one large print with one solid button and one or two text links, alternating sides and widths. Get help breaks the rhythm on purpose: a deep navy band where the five programs are a ruled index of large text links, because a person in trouble needs to scan names fast. Happy tails is an uneven two-print collage, and Visit closes with the shelter's own front door over a navy address block. Visible text is about 420 words. The header holds a solid Donate button plus Adopt, Get help, and Volunteer links, and the phone dock repeats Adopt as a text link beside a solid Donate button.

## Motion

Motion is about coming together, and it is CSS only. As each print enters the screen it settles from a slight tilt to straight, like a photo being set down, and the two handwritten names slide toward the red ampersand from opposite sides. A thin red leash line draws down the left edge of the screen as the reader scrolls, ending in a round clasp. All three effects sit behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with `animation-timeline` set in its own, more specific declaration after the shorthand. With reduced motion, or in a browser without scroll-driven animations, nothing moves: prints sit straight, names sit joined, and the leash reads as a plain red spine. The page is complete and unchanged in meaning without the motion.

## Inner pages

- Adopt: keep the pair treatment for staff matchmakers at the top, then the Shelterluv list, hours, and the fee and package facts. Each available pet keeps its own photo and name, with no text over faces.
- Get help: reuse the ruled program index as the top of each program page, so Pet Pantry, Crisis Boarding, the vaccine clinic, spay and neuter help, and behavior counseling are always one tap apart. Each page leads with who it is for, then its form or booking link.
- Volunteer and foster: pair each role with a named volunteer and pet where the source names them, then the Better Impact applications. Foster keeps the kitten photography and the foster mailbox.
- Donate: open with the newborn kitten print and the donor line, then the Neon form, then Jake's Fund told at full length with its Colorado Gives link, and the wish list last.

## Photos used

All photos are from `sites/roicehurst/docs/photos/`, copied into `assets/` as resized WebP files. The folder is about 1.2 MB before screenshots.

- `staff-leigh-ashman-and-rune-2400.jpg` (hero)
- `staff-killian-odom-and-cypher.jpg` (Adopt)
- `staff-caitlyn-murphy-and-spoinkey.jpg` (Get help)
- `volunteer-girl-and-dog-at-kiddie-pool.jpg` (Volunteer or foster, left unnamed because the source does not name her)
- `happytails-pancake-and-adopter.jpg` and `happytails-billie-jude-adventure-cat-with-owner.jpg` (Happy tails, named on that page)
- `donate-newborn-kitten-in-gloved-hands.jpg` (Give)
- `campus-shelter-front-entrance.jpg` (Visit)
- `brand/logo-wordmark-transparent-400.png` and `brand/favicon-rh-face-192.png`

## Judgment calls and suggested edits

- The headline is the verbatim mission, "Promoting bonds between pets and their people." The sentence under it is the opening of their own long description, shortened by cutting after "Colorado." No words were added.
- Program rows use short fragments of the program page's own sentences, cut to one line each. "Help to navigate behavior challenges with your pet" adds "with your pet" for sense, and the organization may want to approve that wording.
- "Please bring a dog leash or cat carrier" is the first half of their sentence, cut before "to meet the pet." Hours follow the Contact page, which the brief treats as current.
- Jake's Fund is described with their own clause about extraordinary veterinary costs. The full Jake story belongs on the Donate page, not the homepage, so only the fund's purpose appears here.
- The kitten caption, "A newborn kitten, in good hands," is a label written for this concept. It names no animal, and it should be replaced with the kitten's name if staff know it.
- Staff pair captions name people and pets exactly as the staff page and photo inventory name them. Roles are left off the homepage so the names stay personal, and they belong on the staff page itself.
- Suggested edits to their copy, kept out of this page: the spaced en dash in "not only find loving homes for pets, but to keep them there" (this concept does not use that headline), and the typos the brief lists ("initatives," "approprate," "neighboorhood," and "Don't's").
- Science-led choices: identifiable, smiling people lead every block (rule 1), buttons and photo frames are rounded (rule 9), handwritten type is saved for personal names (rule 10), and headings are statements that match their photos (rules 13 and 17). The button still says Donate, not Gift (rule 3), because the brief requires Donate at the top in the organization's own language.
