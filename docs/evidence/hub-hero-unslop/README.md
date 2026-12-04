# Hub hero: flip-counter out, people polaroid back (Dec 4, 2026)

Captured with headless Chrome (Playwright, `scripts/shoot-hero.mjs`) from a local `astro preview` of this branch. The 390 shots are viewport emulation, not a physical phone.

- `before-1440.png`, `before-390.png`: main at `152d8d7` (what elf.rolln.ai served after PR #18).
- `after-1440.png`, `after-390.png`: this branch.
- `after-960.png`: this branch at tablet width.
- `after-1440-wall-count.png`: the totals sentence under the workshop wall.
- `after-efaa-day-1440.png`: the EFAA day page, which also picks up the polaroid.

## Design review of the hero and nav before this change

| No-slop check | Before | After |
| --- | --- | --- |
| Flip-counter gimmick | Failed. A cream card of split-flap tiles sat in the hero and took the eye from the sign and the gift. At 390 it filled the first screen and pushed the gift off it. | Removed from the hero. The totals are one sentence under the wall, linked to "About the numbers" in the footer. |
| Stat cards in the hero | Failed. Three labelled figures in a box is the dashboard pattern. | No cards in the hero. |
| Lead with people | Failed. EFAA had no `people` photo, so the scene had no person in it. | Telma and her two children are pinned by the window, with EFAA's own caption wording. |
| Type hierarchy | Weak. The lede was one five-line paragraph of one weight. The org name on the tag ran to five lines at weight 800 and covered the mountains. | The first sentence is the lede. The second is a smaller, quieter aside. The org name sets in three lines at weight 700. |
| Nav chrome | Passable but heavy. Semibold links competed with the sign, and the bow rotated on hover. | Lighter, quieter links with a hairline underline on hover. Smaller brand mark, no hover rotation. |
| Gradients, glass, emoji, sparkles, pills | Pass. The only gradients are the lamp's light and the materials (kraft, oak, enamel). | Unchanged. Nothing added. |
| Centered hero with three cards | Pass. The hero is a room: sign, lamp, window, ledge, elf, tree. | Unchanged. |
| Typefaces | Pass. Fraunces for display, Atkinson Hyperlegible Next for text. | Unchanged. No new faces. |
| Motion | Pass. Lamp sway and tree drift, both finite and off under reduced motion. | No new motion. The odometer roll and the bow rotation are gone from the hub. |

## What changed

- `src/pages/index.astro`: the `.tally` card and its Odometer tiles are gone. The lede is split into a lead sentence and an aside. The tag's org name is smaller and balanced, and its buttons no longer wrap. A `.wall-count` sentence sits under the wall.
- `src/components/SiteHeader.astro`: lighter nav links, smaller brand mark, tighter bar.
- `src/components/SiteFooter.astro`: the "About the numbers" note has an `id` so the totals sentence can link to it.
- `src/content/days/03-efaa.json` and `src/content/days/efaa/people/lead.webp`: EFAA's photo of Telma with her daughter and son, cropped from `sites/efaa/src/assets/photos/telma-and-children.jpg`.
- `src/content.config.ts`: `people.caption` is a new optional field. The polaroid shows it, and falls back to the org's name (WeeCycle is unchanged).
- `src/pages/days/[slug].astro`: the day-page polaroid uses the same caption. `Odometer.astro` stays because the day page's "What it took" receipt still uses it.

The polaroid CSS is the Day 1 treatment as it stood at `2a35d14`. Only the caption size changed, so a two-line caption fits.

## To confirm with EFAA

`sites/efaa/HANDOFF.md` asks EFAA to reconfirm story consent for Telma (her story is from 2019) before launch. The hub now shows her photo and first name too, so that check covers this page as well.
