# Westside CARES climb v3: independent design review

- **Reviewed:** https://westsidecares.elf.rolln.ai/ (dpl_MhFyVyEwSBpghADQRdRAsjZTaaQT), branch `t3/day-02-westsidecares` at 7fc67ed / 16552cd, draft PR #11.
- **Method:** Playwright on Chromium (scroll-driven animations supported) at 1440×900, 1024×800, 390×844 and 320×568.
  - Each width was scrolled with the wheel in 60 px steps while recording video.
  - 21 evenly spaced screenshots per width, plus full-page captures.
  - The trail's position was measured against the nearest text in the DOM.
  - Reduced-motion, no-JS and both combined were captured at 1440 and 390.
  - Keyboard check: 80 Tab presses.
  - Scroll smoothness: 390 px mobile profile with the CPU slowed 4×.
  - Lighthouse 12 on mobile and desktop.
  - 30 old URLs from `docs/redirect-check.csv`, sampled at random.

## Verdict: SHIP AFTER FIXES

v3 fixes what the owner called cheesy, and the spacing pass works. Neighbors in particular is now a proper two-column composition with a real pull quote. Under the hood it is CSS-only, safe for the CSP, and passes every check.

The problem is the other half of the brief, "a fun scroller that goes with you". On the live page the companion is:

- an 11 px dot,
- on a 1.5 px grey hairline,
- 22 px from the screen edge at 1440,
- parked at the same height on screen the whole time.

At desktop width it reads as a page frame with a scroll indicator. On phones it reads as a border. At the summit it reads as a line chart. Nothing on the page makes the reader feel they are going up: every hillside the dot crosses runs downhill as it travels. The base is sound, so this needs the fixes below, not a rework.

## 1. AI-slop check

| Pattern | Found? |
|---|---|
| Generic gradients or glows | **None in the trail layer.** The band's existing green-to-sage gradient (bottom-right of the hours card) predates v3. It is the only gradient on the page and it's acceptable. |
| Blob shapes | None |
| Emoji-like icons or clip-art | None |
| Mixed illustration styles | None: one ink line and one flat-green triangle |
| Uniform card grids | None. Sections are rows on hairlines; the hero has two door cards, which is fine. |
| Centered-everything | None. Everything is left-aligned on a 12-column grid. |
| Filler copy | None. No new words were added. |
| Glassmorphism or stock tropes | None |

**Result: clean.** The one near-miss is the evenly spaced green triangles on a falling hairline. They read more like chart tick marks or a fence than trees; see fix 6.

## 2. Cheesiness and the journey

- **Cheesiness: none left.** No props, signs, mascots, waving figures or twee details. The owner's complaint is answered.
- **Too timid? Yes.**
  - At 1440 the dot sits 1,300+ px from where the eye reads, and it never moves on screen except during a seam crossing (about 128 px of scroll each).
  - Stuck at 60% of the screen height, it behaves like fixed UI, not a companion.
  - The difference between the walked line (solid) and the line ahead (dotted) is too faint to notice at normal scroll speed. The dotted part looks like dust.
- **Does it feel like climbing? Not yet.**
  - Every seam is drawn falling in the direction the dot travels, so each crossing visually *descends*. That is the opposite of the story. (art-direction §v3.3 admits it: "The line cannot literally rise".)
  - The altitude story (forest, then tree line, then bare ground) is real but only visible if you look for the triangles.
  - The summit is a dark polyline with visible straight facets over a hairline, with a dot on its highest point. That reads as a **stock chart with a data point**, not a mountain top.
- **Against the references:**
  - *Ezra timeline* (#4): matched on mechanics ("exactly where you've scrolled to"). Missing its "milestones light up as you pass": nothing on the page acknowledges the dot arriving.
  - *Codrops Seam Transitions* (#3): the seams are in the right place, but the Canopy demo's forest is a *mass* that bleeds into the next section. Here it's a hairline with spikes.
  - *Chrome scroll-driven demo* (#1): matched technically, and well done.
  - *Tuscan Journey / Santioni* (#5, #6): those make the landscape the wayfinding, in one confident hand. v3's landscape is too faint to do any wayfinding.

## 3. Spacing and grid

- **Neighbors (1440): fixed.**
  - Three sentences on hairlines in columns 1–6; the pull quote in Newsreader italic in columns 8–12 with a hung opening mark and its attribution underneath. It is a real pull quote now.
  - The right half is no longer empty. The two columns end about 90 px apart (left at y 581, quote at 490), which is fine for top alignment.
  - Nit: the quote column has no top hairline to match the rows' first rule, so the two columns don't share a visible top edge.
- **Vertical rhythm: consistent.** A single `--section` gap (`clamp(56px, 9vw, 128px)`) separates sections, and the title, sentence and first-block gaps match across Get Help, Neighbors, Give Help and Communities at every width.
- **Gutters:** 56 px at 1440 and 16 px on phones, consistent.
- **Trail clearances (measured):**

  | Width | Line x | Gap to text | Notes |
  |---|---|---|---|
  | 1440 | 22 / 1418 | 34 px | The line hugs both viewport edges, so it reads as a frame around the page |
  | 1024 | 16 / 1008 | 13 px to the Get Help / Give Help row links | Tight but readable |
  | 390 / 320 | 6 / 384 (314 at 320) | Text at 16 px | The row link boxes start at x≈4, under the line. The 11 px dot plus its 3 px ring spans x −2.5 to 14.5, leaving 1.5 px before text. At 320 in Give Help the ring visibly touches "Donate" and "There are many ways…". The phone line reads as a border, as the builder suspected. |

- **Summit band (1440):**
  - About 275 px from the last content ("History") down to the footer hairline. The ridge fills about 140 px of it, leaving about 135 px empty above.
  - The communities' right column is empty from "Subscribe…" down to the footer (about 430 px).
  - Not terrible, but it reads as a gap before the footer, not as a finale.
- **Page height:** 6,329 px at 1440, 6,486 at 1024, 7,702 at 390, 8,448 at 320. That's reasonable for this content.
- **The band (1440/1024):** the right leg runs down over the green, 34 px clear of the hours card. Fine.

## 4. Engineering

| Check | Result |
|---|---|
| `prefers-reduced-motion` | **Pass.** Still picture: the whole line solid, pines standing, dot on the summit, 0 running animations. |
| No JS | **Pass.** The layer needs no script; the scroll-driven CSS still runs (about 55 animations) and looks the same as with JS on. Reduced motion plus no JS gives the still picture. |
| Keyboard / screen reader | **Pass.** Every `.trail` has `aria-hidden="true"` and contains nothing focusable. 80 Tabs visited 72 distinct elements in order, never inside the trail. No focus traps. Section wrappers add no roles. |
| CSP | **Unchanged.** The live header matches `vercel.json` exactly (`script-src 'self' 'sha256-/x7W…'`, `style-src 'self' 'unsafe-inline'`). The trail adds nothing. |
| Horizontal overflow | **None.** Page width equals viewport width at all four widths. |
| CLS | **0.000** during a full wheel scroll at every width. Lighthouse shows 0.001 on mobile and 0.002 on desktop. |
| Throttled mobile scroll (390, DPR 3, CPU 4×) | **Pass.** 393 frames: median and 95th percentile both 16.7 ms, worst 16.8 ms. No long animation frames, no frames over 50 ms. |
| Console errors | None at any width |
| Lighthouse mobile | Performance 100, Accessibility 100, Best Practices 100, SEO 69. LCP 1.8 s, TBT 0 ms. |
| Lighthouse desktop | Performance 100, Accessibility 100, Best Practices 100, SEO 69. LCP 0.4 s, TBT 0 ms. |
| Redirects | **30/30 pass.** Random sample of path rows expecting 301 (as published and without the trailing slash): each a single 301 to the expected target, ending in 200. |

SEO 69 comes from one audit, "Page is blocked from indexing". That's the intended `X-Robots-Tag: noindex` on `*.elf.rolln.ai`, not a defect.

## Fixes (prioritized)

1. **must: Phones, remove the "border".**
   - Below 700 px, hide the margin legs (`.trail__leg { display: none }`). Keep the seams, which are full-width and sit in empty gaps, and keep the summit.
   - The dot then appears only while it crosses a seam and on the summit climb. Those are the moments with no text beside them.
   - If a leg must stay: draw it at x 4 px, 1 px wide, ink at 35% opacity; shrink the dot to 8 px with a 2 px ring; and add `padding-left: 20px` to row links in left stages. Hiding the legs is better.

2. **must: Make the seams climb, not descend.**
   - Redraw each seam so the line rises in the direction of travel. The leg runs down to the seam's *bottom* corner, the line rises diagonally to the opposite *top* corner, and the next leg drops from there. The route becomes an N shape instead of a Z.
   - The seam dot's run (`.trail__run`, view-timeline) should move up the screen as it crosses: screen y from 60% to about 60% minus the seam height. Give the next leg a 0.3 s CSS transition on the dot's offset so it doesn't snap back to the 60% line.
   - If that snap can't be hidden, try fix 3 instead.

3. **must: Make the companion rise on screen across the whole page.**
   - Drive the dot's height on screen from 72% at the trailhead to 34% at the summit with a `scroll(root)` timeline. Use `translate` on each leg's dot (legs are vertical, so it stays on the line) and the same offset in the seam runs, through one shared custom property.
   - The reader then sees their companion literally go *up* the screen as they read down. That is the single strongest "climbing" cue available without a figure.

4. **must: The summit should read as a mountain, not a chart.**
   - Fill the ridge silhouette with the band's flat green (the same `RIDGE` the band's mask uses), 140 px tall at desktop and 72 px on phones, standing on the footer hairline. The mountain the reader started on comes back at the end.
   - Smooth the polyline (Catmull-Rom, or `stroke-linejoin: round` plus a 1.5 px stroke), and drop the separate hairline under it.
   - The dotted line ahead becomes a paper-coloured 1 px dashed path over the green that turns solid as the dot passes, so the route ends on the green ridge itself.

5. **should: Give the companion presence without making it a figure.**
   - Desktop: dot 14 px, phone: 10 px, with the 3 px stucco ring kept.
   - Colour it in the site's crimson, the one accent already used for "Make a gift" and "Give Help". One accent on an ink line follows the two-colour lesson from the references, and the eye finds it at 1440.
   - Behind it, mark the walked route with **footsteps instead of a solid line**: alternating 2×6 px ink ticks, offset ±3 px from the centre line, every 22 px. This is the restrained version of "someone is walking here": no face, no limbs, unmistakably a walk.
   - The route ahead stays a 1 px dotted line, but at 45% ink so it's visible.

6. **should: Make the seams read as forest, not tick marks.**
   - Cluster the pines in irregular groups (for example 3, then 5, then 2). Vary heights 10–24 px at desktop with some overlap. Put 60% of them *below* the line, so the forest hangs down into the next section the way the Codrops Canopy demo does.
   - Thin them one seam later, as now.
   - Above the tree line, replace the bare hairline with two or three stacked contour lines 6 px apart, tightening at each seam (8, then 6, then 4 px) as the slope steepens. A topographic map is a mountain shorthand that isn't clip-art.

7. **should: Have sections acknowledge the dot (the Ezra lesson).**
   - When the dot reaches a section heading's height, that heading's 1 px top hairline (the existing first row rule) draws in from the trail side over 120 px of scroll, using `scaleX` on a view-timeline.
   - Nothing else changes. This is the "milestone lights up" in the references without adding labels.

8. **should: Tighten the summit band.**
   - Put the ridge's highest point `--gap-block` (about 48 px) below the last communities line, not the full section gap. Target: no more than 180 px from "History" to the footer hairline at 1440, and no more than 120 px at 390.

9. **could: A typographic altimeter.**
   - A tiny tabular-figure readout beside the dot, aria-hidden: 11 px sans, ink at 60%.
   - It counts up from the street's elevation at 2808 W Colorado Ave to the summit's elevation. Use an `@property --alt` integer on the same `scroll()` timeline plus `counter-reset`, so it needs no JS.
   - It makes "going up" explicit using numbers, not pictures. Verify the real elevations first, and drop it if it reads as gimmicky at 320.

10. **could: An arrival moment at the summit.**
    - In the last 2% of the summit timeline, the dot's ring grows once from 3 px to 8 px and fades out, and the dot rests on the peak.
    - Driven by scroll and reversible, nothing on a timer. It's the payoff for scrolling the whole page.

11. **could: Neighbors polish.**
    - Add a 1 px hairline over the quote column (columns 8–12) at the same y as the first row rule (y 249 at 1440), so both columns share a top edge.
    - Nudge the quote down about 10 px so its first baseline lines up with the first row's.

12. **could: Desktop rail position.**
    - From 1280 px up, set `--rail` to `content edge − 32 px` so the line belongs to the content block rather than the viewport edge. At 1440 that is x 24 / 1416, nearly the same today, but it scales correctly on wide screens.
    - Recheck at 1920. Not checked in this review.

## Evidence (reviewer's captures, in the scratchpad, not committed)

- Screenshots: `/private/tmp/claude-501/-Users-hstrauss--t3-worktrees-elf-t3-6c770caf-88c62299e1e6a56c/6d7e8fa5-c48a-478f-8994-0a1965475506/scratchpad/pw/shots/` contains `{1440,1024,390,320}-s00…s20.png`, `*-full.png`, the reduced-motion and no-JS frames (`rm-*`, `nojs-*`, `rm-nojs-*`), and contact sheets `sheet-*.png`.
- Scroll videos: `/private/tmp/claude-501/-Users-hstrauss--t3-worktrees-elf-t3-6c770caf-88c62299e1e6a56c/6d7e8fa5-c48a-478f-8994-0a1965475506/scratchpad/pw/video/{1440,1024,390,320}/*.webm`
- Lighthouse: `/private/tmp/claude-501/-Users-hstrauss--t3-worktrees-elf-t3-6c770caf-88c62299e1e6a56c/6d7e8fa5-c48a-478f-8994-0a1965475506/scratchpad/pw/lh-mobile.json` and `/private/tmp/claude-501/-Users-hstrauss--t3-worktrees-elf-t3-6c770caf-88c62299e1e6a56c/6d7e8fa5-c48a-478f-8994-0a1965475506/scratchpad/pw/lh-desktop.json`

## Where to see each issue

- Home page: https://westsidecares.elf.rolln.ai/ (no account needed).
  - At 1440: the line sits along both screen edges, and at the very bottom the summit reads as a chart.
  - At 320: scroll to Give Help, Donate. The dot's ring touches the row text.
- Neighbors: https://westsidecares.elf.rolln.ai/#neighbors (if that anchor doesn't exist, scroll to about 45% of the page). Expected: text rows on the left, the italic pull quote on the right.
- Reduced motion: turn on "Reduce motion" in your OS settings and load the home page. Expected: one solid line and a single dot on the summit.

The scratchpad is temporary. Copy anything you want to keep into `docs/climb/evidence-v3/` when you commit this review.
