# Design review (builder's self-review)

This is the builder's own pass on deploy `dpl_7JYFMwMtcHaAbFbYmm4MLLauksMK`, checked against the brief, `BUILD_STANDARD.md`, `docs/research/slop-list-safehouse-v3.md`, and `docs/science-led-design.md`. The independent Opus design review has not run yet. Its findings will be answered below.

## Brief checks

| Ask | Where it stands |
| --- | --- |
| Lead with a real LAC artist photo, short copy, and CTAs in the first view at 1440 and 390, with no face covered | The easel print starts at 212px at 1440 and 537px at 390, below the lede and the two buttons. Ink shapes sit behind the frame, never across it |
| Plain headline | "A home for Lakewood's artists, and anyone who wants to make something." |
| Emphasis is a mark, not recoloring | One vermilion stroke under "make something." The words stay teal |
| Volunteer and Donate in the header at 390, not only in the menu, and in the hero | Both are in the header row at every width and again under the lede |
| Real donate destination, unchanged | `https://square.link/u/3ncaRKSH` everywhere |
| Membership "from $25" only if LAC's page says so | It does: Student $25 |
| CTA cards on one grid, whole card clickable, visible arrow, hover and focus states | The four paths, the doors, and the closing actions are each a single link. Each lifts onto a flat offset, and the path and door arrows slide 4px |
| Every media row has an image or a brand tile | Event rows show a date tile in one of four inks. Shop items without photos show a price tile |
| Impact section big, with real figures only | "What happens at 6501 West Colfax." 1988, 30+, $3, and Free, each sourced from LAC's pages |
| Headline breaks at 1440, 960, and 390, with no orphan "to" | Checked in `interactions.json`. At 390: "...anyone who wants / to make something." |
| Press: real button, keyboard, touch never traps scroll, reduced motion, photo always visible | All pass in `interactions.json` |
| Duotones keep faces warm, with the color original on request | Vermilion and teal duotones, plus hover and the "Original" button |
| Clearly different from Days 1 to 5 | Paper and flat ink, a wide wood-type face, an operable hero, and posters in place of cards |

## Slop audit

| Pattern | Here |
| --- | --- |
| Purple-blue gradients, glassmorphism, glows, blobs, or sparkles | None. There are no gradients at all. The only soft texture is paper grain |
| Centered hero with three cards | No. The hero is a two-column sheet with four paths and the press |
| "Empower" or "Unlock" copy | None. Copy is LAC's own or plain description |
| Inter-only, or one weight doing everything | Dela Gothic One for display, Familjen Grotesk for text, and Space Mono for slugs |
| Icon rows from Lucide or Heroicons, or emoji bullets | None. Emoji in LAC's calls page headings were removed |
| Radius on everything | No radius, except the round "Pull a print" sticker and the poster discs |
| Decorative arrows on every row | Arrows appear only on the path and door cards, where the brief asks for them. Rows, lists, and the closing actions have none |
| Small colored kicker over a bold heading | No colored kickers. Posters carry the venue in teal mono, and inner pages carry a mono breadcrumb. Both are information, not decoration |
| Tone-on-tone cards | None. Cards are a flat ink or paper, with a teal trim rule |
| shadcn look | No component-kit shadows or rings. Raised things sit on a flat second-ink offset |
| Literal illustration of the concept | The press is real: four plates separated from LAC's photo, not a drawn press |

## Science-led check

- **1. Real people, real smiles.** The hero and every section photo are LAC's own pictures of its artists, members, and visitors. There is no stock and no generated person.
- **3. "Gift" not "Donate".** Not applied. The brief and Haydn's standing rule ask for a "Donate" button. LAC also uses that word.
- **5. Precise numbers.** Only LAC's published figures are used, with no rounding added.
- **6. Specific social proof.** Robyn Cochran Ragland's quote, word for word, with her name and role.
- **9. Round buttons and frames.** Deliberately not applied. A press sheet is square-cut, and the slop list and brief rule out radius on everything.
- **13. Statement headlines.** Every section head is a statement.
- **14. Recommend a mid-level gift.** Not applied. LAC publishes no gift ladder, and inventing one would break the "real figures only" rule.
- **15. Who it is for.** The headline says it: "Lakewood's artists, and anyone who wants to make something."
- **17. Words and picture agree.** Each section photo matches its section: the class photo sits by classes, Barb by Open Studio, and the gallery entrance by Visit.

## Found and fixed in this pass

- **Poster type over ink shapes.** At 390, poster titles printed across the overlapping shapes and lost contrast. The shapes now have their own band at the top of each poster, so type never prints on them. On the sky poster, the band is a pasted-in paper panel, so the sun and vermilion keep their own color.
- **Redirects without noindex.** `vercel build` put redirects ahead of the header rules, so a 301 went out without `X-Robots-Tag`. `scripts/finalize-output.mjs` fixes the route order, and all 533 old URLs now carry noindex.
- **Captions that claimed too much.** "LAC members at the new gallery space", "Members at an LAC event", and "Colorado artists" on the Community Walls poster were guesses. They were rewritten to describe only what the photo or source shows.

## Open for the reviewer

- **The figures band.** It uses "$3" and "Free". Both are real, but neither is a count of people served. LAC publishes no attendance or student numbers.
- **Search and Find, and the Community Walls show.** Their end dates are unknown, so both posters stay up until someone sets one.
- **Two-ink section photos.** Each one is warm, but six on one page may be too many. Some pages could use the full-color original by default.
