# The climb, v3: references

Gathered Wednesday, Dec 2, 2026 (America/Denver) for Haydn's feedback (t73u): the signposts read as cheesy; he wants "a fun scroller that goes with you as you go through the whole site", and the spacing (Neighbors section especially) fixed.

Method: X full-archive search (posts since Mar 2026 on scroll-driven design, scroll-linked SVG paths, scrollytelling, Awwwards/Codrops SOTD posts), ranked by engagement, then Firecrawl scrapes of the linked sites and award pages. Raw scan: `x-scan/round1.txt`, `x-scan/round2.txt`.

## What to take (the short version)

1. **One continuous line, owned by the page, not a widget.** The best scroll-path work (Ezra timeline, Codrops seam demos) treats the path as part of the layout grid: it lives in a margin or behind sections, and section content "lights up" when the line reaches it. No labels on the line.
2. **The marker is exactly where you've scrolled to.** getPointAtLength on a single SVG path; reverse on scroll-up; no easing lag that makes it feel detached; no pinning or scroll-jacking.
3. **Transitions live at the seams.** Altitude changes should happen at section edges (ridgeline edges, tree line, snow line), the way Codrops' Seam Transitions grows a forest down into the next section. That is where the mountain should show up, not in clip-art props.
4. **Restraint and a tight palette win SOTDs.** Two-color systems (Vero ivory + ink, Alethia forest + acid, Santioni two reds). For Westside CARES: existing greens, cream, crimson accent, serif. One illustrative voice, ink-line, no stickers or signboards.
5. **Native CSS scroll-driven animations are now Baseline (Oct 2026).** `animation-timeline: scroll()/view()` lets most of this run off the main thread with zero JS and no CSP change; JS only for the marker position, with a static fallback.
6. **Timing should match reading pace.** Codrops' kinetic-type tutorial: motion should carry the message, never compete with it; respect prefers-reduced-motion.

## References

| # | Reference | Found via (X post, engagement) | URL(s) | Takeaway for Westside CARES |
|---|---|---|---|---|
| 1 | Scroll-driven Animations: Road to Baseline (Chrome DevRel demo) | @ChromiumDev, Oct 28 2026, 623 likes, 37k views: https://x.com/ChromiumDev/status/2115459056521425189 | https://scroll-driven-animations.style/demos/baseline-newly-available/css/ | A 12-year timeline drawn purely with `animation-timeline`. Proof the whole-page trail can be CSS-first (stroke-dashoffset on `scroll()`), main-thread-free, CSP-safe. Use `@supports (animation-timeline: scroll())` and fall back to a small rAF script. |
| 2 | CSS scroll-driven micro-interactions (jhey) | @jh3yy, Aug 28 2026, 1,187 likes, 45k views: https://x.com/jh3yy/status/2093465874321563782 | (post demo) | `view-timeline` per element: each section can own a tiny entry animation tied to its own visibility instead of a global timer. Progressive enhancement: the page is complete without it. |
| 3 | Seam Transitions (Codrops demo, "Canopy") | @codrops, Oct 30 2026, 75 likes, 4.9k views: https://x.com/codrops/status/2116144602465931717 | https://tympanus.net/Demos/SeamTransitions/ | "What if the line between two sections wasn't just a line?" A pine forest bleeds down into the next section as you scroll. Direct model for altitude: each section boundary is a contour, ridge, tree line or snow line; the journey reads through the seams, not through props. |
| 4 | Ezra timeline: SVG path + getPointAtLength | @UxMamba, Nov 15 2026: https://x.com/UxMamba/status/2121866485455069278 | (post video) | "No animation library, just an SVG path, getPointAtLength and a little CSS. The comet stays exactly where you've scrolled to, and every milestone lights up as you pass." This is the mechanic: a single path, a small marker locked to scroll, sections acknowledging arrival with a subtle state change (not a sign). |
| 5 | The Tuscan Journey Begins (MONOGRID for Weekend Max Mara), Awwwards SOTD | @awwwards, Sep 13 2026, 41 likes, 6k views: https://x.com/awwwards/status/2099046134249361591 | https://www.awwwards.com/sites/the-tuscan-journey-begins | A landscape journey as the spine of a brand site. Lesson: the landscape is the wayfinding; copy sections sit on it as calm editorial panels. |
| 6 | Santioni Spirits "Notturno Experience" (Active Theory + Plan8), SOTD then Site of the Month Oct 2026 | @awwwards, Oct 5 and Nov 9 2026, 64 + 60 likes: https://x.com/awwwards/status/2107018602658304360 | https://www.awwwards.com/sites/santioni-spirits | Illustrated universe held together by a strict two-color palette (#592223 / #C82924). Illustration works when it is one consistent hand and one palette; it turns cheesy when it mixes icon styles. |
| 7 | Ten Years Away (Studio375 scroll-driven interactive comic), Codrops case study | @codrops, Jul 8 2026: https://x.com/codrops/status/2074811166509998422 | https://tympanus.net/codrops/2026/07/08/ten-years-away-designing-an-interactive-comic-for-studio375s-tenth-anniversary/ | Chapters (one per year) as a scroll story drawn by one illustrator. Each section of the Westside CARES page can be a "stage" of the climb (trailhead, switchbacks, tree line, saddle, summit) with consistent line art. |
| 8 | Still (Ming Jyun Hung), ink-wash generative garden, Codrops | @codrops, Sep 9 2026, 46 likes: https://x.com/codrops/status/2097697091216691683 | https://tympanus.net/codrops/2026/09/09/still-from-akira-to-ink-wash-building-a-generative-garden-in-webgpu/ | Japanese print / ink-wash shading: flat tones, fine outline, hatching for shadow. Good stylistic target for the ridgelines (no gradients-on-everything, no glossy blobs). Take the look, not the WebGPU. |
| 9 | Alethia (++hellohello), Awwwards SOTD | @sensegraphy, Aug 5 2026: https://x.com/sensegraphy/status/2084898165518377234 | https://www.alethia.earth | Deep forest + one accent, scroll storytelling for an environmental org. Shows an earnest mission org can be quiet and premium; data and mission statements set large, with lots of air. |
| 10 | Kinetic typography on scroll (Codrops tutorial) | @codrops, Nov 10 2026: https://x.com/codrops/status/2120089205338423328 | https://tympanus.net/codrops/2026/11/10/kinetic-typography-gsap/ | Motion should carry the message, never compete; easing and pace tuned to reading speed; explicit prefers-reduced-motion path. Apply to the mission/vision/values and the Kristy Milligan pull quote (a gentle line-by-line reveal at most). |
| 11 | Scroll-Based Layout Animations (Codrops, updated Oct 31 2026) | @codrops, 59 likes: https://x.com/codrops/status/2116473151584436394 | https://tympanus.net/codrops/2023/07/20/scroll-based-layout-animations/ , https://tympanus.net/Development/ScrollBasedLayoutAnimations/ | Grid-first: layouts switch at scroll thresholds but always land on a strict grid. Reminder for the spacing pass: the grid comes first, motion second. |

## Explicit anti-patterns (what made v2 cheesy)

- Wooden signposts with labels, cairns, waving figures: theme-park props. Drop them.
- A self-contained animation in one band; Haydn wants it to travel with the reader through the entire page.
- Decorative elements that compete with real content or copy.
- Clip-art figure styles; if there is a figure, it is a tiny, abstract marker (a dot with a soft halo, or a minimal 2-stroke walker at most), in the site's ink.
- Mixed illustration styles, glows, gradient blobs, emoji-like icons, generic "AI" hero tropes.
