# What reads as AI slop in v3

Looked at live on December 3, 2026: <https://safehousedenver.elf.rolln.ai/> at 1440×900 and 390×844. Shots: [home 1440](v3-live/v3-home-1440.png), [home 390](v3-live/v3-home-390.png), [in danger 1440](v3-live/v3-in-danger-1440.png), [in danger 390](v3-live/v3-in-danger-390.png).

Haydn's note: "I like the dark background but that looks like ai slop." The dark ground stays. Everything below goes, in every mockup.

| # | What | Why it reads as generated |
| --- | --- | --- |
| 1 | **The house as a container.** A flat purple triangle sits on top of the choice list to make it "a house". | It is a concept illustrated literally. The roof carries no information, costs 120px of the first screen, and at 390 it is the largest object on the page. A designer would have cut it at the first review. |
| 2 | **The flat purple triangle itself.** | One primitive shape in one mid-purple, with no drawing in it. It looks like a placeholder, and it is not SafeHouse's house: their mark has a square body with two cut-out figures. |
| 3 | **The amber call row.** Yellow-orange on dark plum, at the foot of the list. | Purple ground plus amber accent is the stock "warm accent on dark" pair. It is also the only saturated thing on the page, so it looks like a promo banner, not a phone number. |
| 4 | **The amber outline pill at the top** with the same number. | A glowing outlined capsule is the default dark-mode button. It repeats the amber row 700px above it. |
| 5 | **The number three times on one phone screen**: top pill (1440), amber row, sticky bar. | Repeating the CTA is what a template does when it does not trust its layout. |
| 6 | **Lexend.** | A rounded geometric sans with single-storey friendliness. With plum it produces the "calm wellness app" look exactly. It also has nothing to do with SafeHouse's own wordmark, which is a wide, high-contrast serif. |
| 7 | **Pills and rounded cards everywhere**: Leave this site, Donate, the English/Español toggle, Menu, the call pill, the rounded bottom of the list. | Five different rounded capsules in the header alone. Radius on everything is the house style of component kits. |
| 8 | **Arrow on every row** (→), plus a × on Leave this site and a + on the safety line. | Decorative glyphs that say "this is clickable" on things that are already obviously links. Five identical arrows in a column is a component-library list. |
| 9 | **Dark plum ground** (`#1e1226`-ish) with a slightly lighter plum card and lilac kicker text. | Tinted-dark-purple with tone-on-tone cards is the meditation-app palette. It reads as a mood, not as a place. |
| 10 | **Hero question on the left, big tagline on the right.** Two headings of nearly the same size ("What do you need right now?" and "You will be heard, believed and supported.") side by side. | The page has two h1s competing. The right one is the generic reassuring-headline slot. |
| 11 | **The dead right column.** At 1440 there are about 340px of nothing between the 911 line and the small note. | Space left over by a two-column template, not space that was composed. |
| 12 | **Lilac eyebrow over a bold heading** ("24-Hour Crisis Line" above the tagline). | Small coloured kicker plus big bold line is the most common generated section header. |
| 13 | **Tone-on-tone bordered list**: 1px lighter-purple border, slightly lighter fill, even 60px rows. | A settings screen. Every row has the same weight, including "I want to give", which is only distinguished by being dimmed. |
| 14 | **One weight doing everything.** Lexend semibold for the question, the tagline, the rows, the nav and the buttons. | No typographic contrast: no italic, no size jump, no second voice. Hierarchy comes only from size steps of the same shape. |
| 15 | **The logo shrunk to a white silhouette** in the corner. | The one thing that is actually SafeHouse's is the smallest and least legible element on the page. |
| 16 | **Sticky bar that is another rounded outline pill** on a plum slab (390). | A floating capsule inside a bar inside a page: three nested containers for one phone number. |

## Rules for the mockups

No house container. No triangle. No amber. No Lexend. No radius at all. No arrows or icon glyphs. No plum ground and no tone-on-tone cards. No glow, shadow or gradient. One typeface family with real contrast inside it (or one display face and one text face). The number once in the page, plus the sticky bar on a phone. One filled element per screen: the call.
