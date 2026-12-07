# SafeHouse Denver v2: independent design review

Reviewed Dec 3, 2026 by Fable 5.2 in a separate thread. I did not build v2. Review only: no code changed, nothing deployed.

- Reviewed: <https://safehousedenver.elf.rolln.ai/> (branch `t3/day-03-safehousedenver-v2` at `66195f2`)
- Against: <https://www.safehouse-denver.org/>, Day 1 <https://weecycle.elf.rolln.ai/>, Day 2 <https://westsidecares.elf.rolln.ai/>
- Inputs read: `BUILD_STANDARD.md`, [`art-direction-v2.md`](art-direction-v2.md), [`style-board-v2.md`](style-board-v2.md), `docs/research/nonprofit-conversion-playbook.md` section F
- Method: Playwright (Chromium) at 1440×900 and 390×844 on 12 pages, plus 320, 720×450 (200% zoom), 360×225 (400%), dark scheme, keyboard; axe-core WCAG 2.2 AA; mobile Lighthouse on home and donate
- Evidence: [`design-review-evidence/`](design-review-evidence/). Raw measurements in [`audit.json`](design-review-evidence/audit.json) and [`audit2.json`](design-review-evidence/audit2.json)

## Verdict

**No high findings. 5 medium, 9 low.** v2 does what Haydn asked: it reads as SafeHouse Denver's own site, tidied, and it cannot be mistaken for Day 1, Day 2 or v1. The safety behaviour all works. The medium items are a hero crop, button hierarchy, one dark-mode phone bug, one focus state, and a flat lower half of the home page.

## Findings

| # | Sev | Finding | Fix |
|---|---|---|---|
| 1 | Medium | **Hero crop at 1440 cuts her head at the brow.** The hero is 1440×432 with `object-position: 50% 72%`, which removes 134px from the top. The original shows her whole head with wall above it. The art direction says her face stays; the top of it does not. See [v2](design-review-evidence/v2-home-1440-first.png) against [original](design-review-evidence/ref-original-1440-first.png). The 390 crop is fine. | Make the hero about 490px tall at 1440 (34vw) with `object-position: 50% 12%`, so the head and all the lettering fit. Take the 58px back from the band's top padding so the crisis number and Call button stay on the first screen at 1440×900. |
| 2 | Medium | **More than one filled purple control per first screen.** At 1440 the header Donate is filled purple on every page. On help, services, careers and about it sits with a filled purple Call 24/7 in the aside ([help](design-review-evidence/v2-help-1440-first.png)). On donate it sits with "Continue to give $100" and the filled "One time" tab ([donate](design-review-evidence/v2-donate-1440-first.png)). The active language pill uses the same fill, so it reads as another button at both widths. | Header Donate becomes an outline button on pages that have their own filled action in the first screen (help pages, donate, appeal). Active language segment uses `--lilac-strong` with ink text, not brand purple. |
| 3 | Medium | **Dark scheme at 390: the Menu button runs off the right edge.** The logo gets a white pad in dark mode and grows from 95px to 107px, so Menu spans x 314 to 391 in a 390 viewport. Its right border is clipped and the gutter is gone ([screenshot](design-review-evidence/v2-home-390-dark-first.png)). In light mode the same row leaves an 11px right gutter against 20px on the left. | Let the header row shrink: drop the language pill's padding or the logo to 84px between 376 and 420px, and keep a 20px gutter on both sides. Retest in both schemes. |
| 4 | Medium | **Quick exit focus is hard to see.** The focus style is a 3px `#221C25` outline plus a 3px white ring. On the dark preview strip the outline is invisible, and the white ring is 1px thicker than the button's resting 2px white border ([focused](design-review-evidence/v2-home-1440-focus-quick-exit.png)). This is the first control a keyboard user needs. | Give `.quick-exit:focus-visible` its own style: 3px white outline at 3px offset with a dark gap, or a fill swap to white with dark text. |
| 5 | Medium | **Below the hero, the home page is three grids of flat boxes.** Three doors, six service cards, three news cards, all three-across, with no image until the news covers ([full page](design-review-evidence/v2-home-1440-full.jpg)). It is clean and it is theirs, but it is plainer than the original's lower half, and "identical card grids" is on the banned list. Service cards are also half empty at 1440. | Break one grid. Set "What we do" as two columns of link rows (the component already exists) or a list with the crisis card beside it. Use the hand-drawn tick marks from the hero somewhere below it, as the art direction does for quotes. |
| 6 | Low | **At 320 the phone number in the call bar breaks across lines** as "(303) 318-" / "9989" ([screenshot](design-review-evidence/v2-home-w320-first.png)). | `white-space: nowrap` on the number; stack label over number below 360px. |
| 7 | Low | **Dark scheme: the logo sits in a white rectangle** ([desktop](design-review-evidence/v2-home-1440-dark-full.jpg)). It looks pasted on. | Use a transparent logo with a light wordmark for dark, or keep the header band white in dark. |
| 8 | Low | **News post titles are sentence case; every other page title is uppercase** ([post](design-review-evidence/v2-post-1440-first.png)). The art direction lists page titles as uppercase. | Decide and write it down. Sentence case for long post titles is reasonable; add it to the type table. |
| 9 | Low | **`/es/` keeps English nav and "Donate"**, and shows two "Borrador" chips inside the first band ([screenshot](design-review-evidence/v2-es-1440-first.png)). The page works and `lang="es"` is set. | Translate the five header labels on `/es/`. One "Borrador" note under the band is enough. |
| 10 | Low | **Contact page lead runs about 1,150px wide** (over 100 characters a line). Other page bands hold the lead to the reading column ([screenshot](design-review-evidence/v2-contact-1440-first.png)). | Cap band leads at 44rem everywhere. |
| 11 | Low | **At 200% zoom there is no sticky crisis line.** At 720×450 the desktop number is hidden (below 860px) and the call bar is unfixed by design. The preview note text also touches the quick exit with no gap ([screenshot](design-review-evidence/v2-home-zoom200-first.png)). Quick exit itself stays visible and uncovered. | Keep the number in the header row at these sizes, and add 12px to the note's reserved right space. |
| 12 | Low | **Footer "General Information Line" number is a 104×20px target.** Inline links in sentences are exempt, but this one stands alone. | Pad to 44px tall. |
| 13 | Low | **Menu control changes form by width**: a bordered button at 390, an underlined text link at 375 and below. | One treatment at all phone widths. |
| 14 | Low | **Doc and build disagree**: art direction says "the 2025 figures" band; the page says "In 2023". Careers shows a crisis card with a filled Call button on a thin jobs page. | Correct the doc. Drop the aside on careers. |

## What passes

**1. Distinctness.** Pass. White ground (`rgb(255,255,255)` on all 24 loads), one family (Open Sans is the only computed font), uppercase 800 headings, square corners (radius 0, 2px on buttons, one pill), flat purple bands, no hairline section rules. Day 1 and Day 2 are tinted paper with sentence-case display type and rounded buttons ([Day 1](design-review-evidence/ref-day1-weecycle-1440-first.png), [Day 2](design-review-evidence/ref-day2-westsidecares-1440-first.png)). The hero is their exact photograph with the baked-in lettering. It is sharp: 1600px file at 1440 @1x, 2500px @2x, 780px and 1170px at 390 @2x and @3x. At 390 all of "I'M A SURVIVOR." fits, which the original gets wrong. No text of ours sits on the photo.

**2. Brand.** Pass. Their logo at 60px, `#8A4A95` bands and buttons, the highlighted-word heading. axe reports 0 contrast failures in light and dark, which agrees with the computed pairs in the art direction.

**3. Safety.** Pass.
- Quick exit is visible, fixed top right and uncovered at first paint and mid-scroll on all 12 pages at 390 and 1440, at 320, at 200% and 400% zoom, and with the phone menu open.
- Esc twice and Shift three times both go to `weather.gov/bou/`. Esc twice works with the menu open. One Esc does nothing.
- Tab order starts: quick-exit skip link, skip to content, crisis line, quick exit.
- Crisis line (303) 318-9989 is fixed top right at 1440 and a fixed bottom bar at 390, as a `tel:` link on every page. It turns to an outline on donate and contact.
- Safety strip is on every page. The preview note is static and covers nothing.

**4. Calls to action.** Donate one-pager is intact. "Continue to give $100" is at y 626 of 900 at 1440 and y 684 of 844 at 390, above the call bar. `/es/` returns 200 with Spanish content. See finding 2 for the hierarchy issue.

**5. Slop, motion, imagery, network.** Pass. AI-slop audit against every banned pattern in `BUILD_STANDARD.md`:

| Banned pattern | Result |
|---|---|
| Purple gradients, glow, blobs | None. 0 gradient backgrounds computed on any page |
| Glass, backdrop blur | None (0) |
| Centred hero, three icon cards, CTA band | Not present. Hero is their photo; doors have no icons and are left aligned. See finding 5 for the card grids |
| Emoji or check bullets | None. One "✓" marks the selected donate tab, which is state, not a bullet |
| Inter or system fonts | Open Sans, chosen because it is the lettering in their photo |
| Sparkles, orbs | None |
| Invented marketing copy | None found. "Empower" appears in three content files (services, resources, about); the services sentence is word for word in the crawl of their site, the other two were not checked |
| Uniform rounded shadowed cards | Square, no shadows. One box-shadow per page, the focus ring |
| Fake stats or testimonials | Figures are theirs and sourced on the page |
| Unrelated animation | None |

Motion: 0 `@keyframes`, 0 running animations, 0 scroll timelines. The only transitions are colour and background on hover. No high finding. No victim stock imagery: the hero and their own news covers are the only photographs. Network: 0 third-party hosts, 0 cookies, empty local and session storage on all 24 loads. CSP is `default-src 'self'`.

Swap test: the photo, the purple, the capitals in the photo's own face and the highlight box come from their site and would be wrong anywhere else. The lower home grids (finding 5) are the one part that would survive a swap.

**6. Consistency.** Page band, lilac note, link rows, disclosures and footer are the same on help, services, donate, news post, `/es/`, contact and careers at both widths. No horizontal overflow on any page at 320, 390 or 1440. Exceptions are findings 8, 10, 13 and 14.

**7. Accessibility and speed.** axe: 0 violations of any impact on 12 pages × 2 widths, and on home, help and donate in dark at both widths. One `h1` per page. No text under 15px. Focus is visible on white, lilac and purple grounds ([band](design-review-evidence/v2-home-1440-focus-band-call.png)); see finding 4 for the exception. Buttons and nav targets are 44px or taller; see finding 12.

| Mobile Lighthouse | Perf | A11y | Best practices | SEO | LCP | CLS | Weight |
|---|---|---|---|---|---|---|---|
| Home | 100 | 100 | 100 | 69 | 1.1 s | 0 | 121 KiB |
| Donate | 100 | 100 | 100 | 69 | 1.0 s | 0.002 | 72 KiB |

SEO is 69 only because the demo is `noindex`, which the build standard requires. Reports: [home](design-review-evidence/lighthouse-home-mobile.json), [donate](design-review-evidence/lighthouse-donate-mobile.json).

## Does the build honour the art direction and style board?

Yes, with three gaps: the 1440 hero crop loses part of her face (finding 1), page titles are not all uppercase (finding 8), and the "2025 figures" wording (finding 14). Palette, type scale, square corners, band and card kinds, hero sources, safety furniture and the dark tokens all match what is written. Style board entry 04's three-up check passes.

## Not tested

Physical phones (390 and 320 are viewport emulation), Safari and Firefox, screen-reader announcement of the quick exit, the back button after exit, form submission, and the donate hand-off to DonorPerfect.
