# The climb: performance

**Final: no climb.** Haydn had the scroll animation removed, and the static band from `9d5dca4` is back. The v4, v3b, v3, v1 and v2 measurements below are history.

## Live, after the deploy (`dpl_AhQ4UPvU9ReF4eVwTMaaswRWaKmx`), Wednesday, Dec 2, 2026, about 6 PM

https://westsidecares.elf.rolln.ai/, Lighthouse 13.6.0, three runs each:

| | Mobile | Desktop |
| --- | --- | --- |
| Performance | 99, 100, 100 | 100, 100, 100 |
| LCP | 1.80, 1.69, 1.69 s | 0.40, 0.36, 0.33 s |
| CLS | 0, 0.0007, 0 | 0, 0, 0.0032 |
| TBT | 0 ms | 0 ms |
| FCP | 1.09, 0.98, 0.98 s | 0.29, 0.29, 0.30 s |
| Accessibility, best practices | 100, 100 | 100, 100 |
| SEO | 69 (`is-crawlable`: the preview's intended `noindex`) | 69 |

- **axe-core 4.14.1 and 4.10.3:** 0 violations at 1440 and 390.
- **Redirects:** `check-redirects.mjs` with `--alias https://elf-westsidecares.vercel.app` found 1,070 paths, 2,702 requests, 0 failed, 0 chains, 0 platform 308s ([../redirect-check.md](../redirect-check.md)).

## Final static home page, measured Wednesday, Dec 2, 2026 (America/Denver), on localhost

The build is served by `node scripts/serve-local.mjs` (port 4330), with Lighthouse 13.6.0 and Playwright's Chromium, three runs each. It is not deployed.

### Lighthouse, home page

| | Mobile, simulated | Mobile, real throttling | Desktop |
| --- | --- | --- | --- |
| Performance | 96, 96, 96 | 100, 100, 100 | 100, 100, 100 |
| LCP | 2.85 s ×3 | 1.64, 1.63, 1.64 s | 0.54 s ×3 |
| CLS | 0.0007 ×3 | 0.0415 ×3 | 0.0016 ×3 |
| TBT | 18, 0, 0 ms | 0 ms | 0 ms |
| FCP | 0.83, 0.79, 0.79 s | 0.80, 0.79, 0.80 s | 0.21 s |
| Accessibility, best practices | 100, 100 | 100, 100 | 100, 100 |
| SEO | 69 | 69 | 69 |

SEO 69 is the preview's intended `noindex`. The simulated mobile LCP is Lighthouse's estimate; real throttling measures 1.64 s. The 0.0415 CLS under real throttling was the same before any v4 work.

### Other checks

- **axe-core 4.14.1 and 4.10.3:** 0 violations at 1440, 1024, 390 and 320. Live v3b has `region` at every width and `scrollable-region-focusable` at 390 and 320.
- **No scroll animation:** scrolling the whole page runs no animation at 1440. At 390 the only motion is the phone dock's existing 0.2 s slide-in (document clock, not a scroll timeline). Reduced motion and no-JS show the same page.
- **Redirects:** `node scripts/check-redirects.mjs http://localhost:4330` found 1,070 paths, 1,629 requests, 0 failed, 0 platform 308s. The script fails any chain, so 0 failed means 0 chains. [../redirect-check.md](../redirect-check.md) still records the live-host run.
- **Build checks:** `pnpm check` 0 errors, 0 warnings (3 existing deprecation hints). `node scripts/tests/status.test.mjs`: 9 cases pass.
- **Config:** `vercel.json` is identical to `9d5dca4`, so the CSP and every redirect are unchanged.
- **Page height:** 6,188 px at 1440, 6,401 at 1024, 7,570 at 390, 8,295 at 320. No sideways scroll.

---

## v4 after the review, measured Wednesday, Dec 2, 2026 (America/Denver), on localhost

The build is served by `node scripts/serve-local.mjs` (port 4330), with Lighthouse 13.6.0 and Playwright's Chromium, three runs each. It is not deployed, so these are local numbers. Compare them with the first v4 and the v3b local numbers in the next section, not with the live-host numbers further down.

### Lighthouse, home page

| | Mobile, simulated | Mobile, real throttling | Desktop |
| --- | --- | --- | --- |
| Performance | 95, 95, 96 | 100, 100, 100 | 100, 100, 100 |
| LCP | 3.00, 2.93, 2.85 s | 1.66, 1.66, 1.65 s | 0.54 s ×3 |
| CLS | 0.0007, 0.0007, 0 | 0.0415 ×3 | 0.0016 ×3 |
| TBT | 0 ms | 0 ms | 0 ms |
| FCP | 0.80, 0.79, 0.77 s | 0.79, 0.80, 0.79 s | 0.21 s |
| Accessibility, best practices | 100, 100 | 100, 100 | 100, 100 |

The same as the first v4 build. The simulated mobile LCP is still Lighthouse's estimate rather than the page; the next section explains why. The 0.0415 CLS under real throttling is the same in v3b.

### Main thread and scroll

- **Load:** no long tasks in 8 of 8 loads (390×844, 2x, CPU slowed 4x). The first v4 build had one 56 to 60 ms task in about 3 of 8.
- **Scroll:** `scripts/trail-perf.mjs`, three twelve-second scrolls of the whole page. 0 long tasks on load and while scrolling, 0 layout shift, 722 frames, 95th-percentile gap 16.7 ms, longest 16.8 ms.

### Accessibility

axe-core 4.14.1 and 4.10.3, the whole home page, injected with the CSP bypassed in the test browser only:

| Width | v3b (live) | v4 now |
| --- | --- | --- |
| 1440 | `region` (`.demo-note`) | 0 |
| 1024 | `region` | 0 |
| 390 | `region`, `scrollable-region-focusable` (hero row) | 0 |
| 320 | `region`, `scrollable-region-focusable` | 0 |

### Checks (`scripts/trail-check.mjs`)

All pass in Chromium at 1920, 1440, 1280, 1100, 1024, 390 and 320, WebKit at 1440 and Firefox at 1440:

| Width | Trail | To the words | To the hours panel | Far range under the caption at full drift |
| --- | --- | --- | --- | --- |
| 1920 | 433 px across, ends 6.0 px under the summit | 24 px | 265 px | 39 px |
| 1440 | 433 px, 6.0 px | 24 px | 202 px | 39 px |
| 1280 | 396 px, 6.0 px | 61 px | 181 px | 31 px |
| 1100 | 340 px, 6.0 px | 68 px | 158 px | 22 px |
| 1024, 390, 320 | not shown | | | 18, 19, 19 px |

Also checked at every row:

- **Ranges and trail:** drift within ±32 px (±8 on phones). Where the trail is shown, it is 100% undrawn at the top of the page and complete by the end.
- **Closing ridge:** the same color as the footer, with no gap.
- **Accessibility:** the three layers are `aria-hidden` and nothing in them is focusable.
- **Reduced motion:** no animation runs and the trail is solid.
- **Overflow:** no sideways scroll.

### Other checks

- `pnpm check`: 0 errors, 0 warnings (3 existing deprecation hints). `node scripts/tests/status.test.mjs`: 9 cases pass.
- `vercel.json` untouched.
- Page height (still picture): 6,195 px at 1440, 6,406 at 1024, 7,661 at 390, 8,314 at 320.

---

## v4 as first built (`8ea0617`, superseded)

### v4 first build, measured Wednesday, Dec 2, 2026 (America/Denver), on localhost

v4 is not deployed, so both builds were measured locally, side by side. Both are `pnpm build` served by `node scripts/serve-local.mjs`. v4 is this branch on port 4330. v3b is commit `461c2ab` (the deployed v3b) in a separate worktree on port 4331. Lighthouse 13.6.0 with Playwright's Chromium, three runs each. Local numbers are not comparable with the live-host numbers further down. Compare v4 with the v3b column only.

### Lighthouse, home page, default (simulated) throttling

| | v3b mobile | v4 mobile | v3b desktop | v4 desktop |
| --- | --- | --- | --- | --- |
| Performance | 98, 98, 98 | 95, 95, 95 | 100, 100, 100 | 100, 100, 100 |
| LCP | 2.49, 2.40, 2.40 s | 3.00, 3.00, 3.00 s | 0.52, 0.52, 0.52 s | 0.58, 0.58, 0.58 s |
| CLS | 0.0007 ×3 | 0, 0, 0.0007 | 0.0016 ×3 | 0.0016, 0.0016, 0 |
| TBT | 0, 0, 0 ms | 21, 0, 0 ms | 0 ms | 0 ms |
| FCP | 0.82, 0.80, 0.80 s | 0.79, 0.77, 0.79 s | 0.22 s | 0.21, 0.21, 0.30 s |
| Accessibility, best practices | 100, 100 | 100, 100 | 100, 100 | 100, 100 |

**The mobile LCP gap is Lighthouse's estimate, not the page.** The LCP element is the same in both (the first hero portrait, 21 KB AVIF). The requests are the same files in the same order. The measured LCP is 84 ms for v3b and 98 ms for v4 on an unthrottled local load. The simulated (Lantern) figure rebuilds the load from the request graph and the main-thread tasks, and it moved from 2.4 to 3.0 s. With real throttling (`--throttling-method=devtools`, mobile, three runs each, alternating builds) there is no difference:

| Real throttling, mobile | v3b | v4 |
| --- | --- | --- |
| Performance | 100, 100, 100 | 100, 100, 100 |
| LCP | 1.67, 1.67, 1.63 s | 1.66, 1.67, 1.66 s |
| FCP | 0.83, 0.83, 0.82 s | 0.80, 0.81, 0.82 s |
| TBT | 0 ms | 0 ms |
| CLS | 0.0415 ×3 | 0.0415 ×3 |

The 0.0415 CLS under real throttling is the same in both builds, so v4 did not cause it. It was not investigated here.

### Main thread

Chromium traces of six loads each (390×844, 2x, CPU slowed 4x):

- Style recalculation totals 18 to 27 ms for v4 and 20 to 30 ms for v3b. Layout totals 23 to 25 ms for both. Paint totals 4 to 11 ms for v4 and 5 to 6 ms for v3b (the two filled SVG ranges).
- **One long task on load, in some runs.** In 3 of 8 v4 loads (and 2 to 5 of 8 in each diagnostic variant below), one task of 56 to 60 ms appears: the site's existing script evaluating (22 ms) and the first full layout (20 ms) landing in the same task. v3b showed none in 8 loads, and v4 with the range switched off showed none in 8. The style and layout work itself is the same size in both builds, so this is when the work happens, not more work. Removing the containment, the motion, the trail's length calc, or any single layer did not remove it. Lighthouse TBT was 21 ms in one of three mobile runs and 0 in the rest. It is not a scroll cost (below).

### Scripted scroll, phone profile

`scripts/trail-perf.mjs`, 390×844 at 2x, CPU slowed 4x, a twelve-second scroll of the whole page, three runs each:

| | v3b | v4 |
| --- | --- | --- |
| Long tasks during the scroll | 0, 0, 0 | 0, 0, 0 |
| Long tasks on load | 0, 0, 0 | 1, 0, 1 (see above) |
| Layout shift | 0 | 0 |
| Frames in 12 s | 722 | 722 |
| 95th-percentile frame gap | 16.7 to 16.8 ms | 16.7 to 16.8 ms |
| Longest frame gap | 16.8 ms | 16.8 ms |

Same caveat as before: this traces the main thread. The drift is a `transform` on a scroll timeline. The trail is `stroke-dashoffset`, which repaints a small SVG while it draws. Not run on a physical phone.

### Checks (`scripts/trail-check.mjs`)

| Browser, window | Trail to the band's words | Far range under the caption (at full drift) | Drift | Band trail | Closing trail at the end of the page | Sideways |
| --- | --- | --- | --- | --- | --- | --- |
| Chromium 1920×1080 | 24 px | 39 px | -25.5 to +32 px (already part-way in at the top) | 0% to 100% drawn | complete | 0 |
| Chromium 1440×900 | 18 px | 39 px | ±32 px | 0% to 100% | complete | 0 |
| Chromium 1024×800 | 94 px | 18 px | ±32 px | 0% to 100% | complete | 0 |
| Chromium 390×844 | 25 px | 19 px | ±8 px | 0% to 100% | complete | 0 |
| Chromium 320×568 | 20 px | 19 px | ±8 px | 0% to 100% | complete | 0 |
| WebKit 1440×900 | 18 px | 39 px | ±32 px | 0% to 100% | complete | 0 |
| Firefox 1440×900 | 18 px | 39 px | ±32 px | 0% to 100% | complete | 0 |

Also checked at every row: the three layers are `aria-hidden`, nothing in them is focusable, and with reduced motion no animation runs and both trails are drawn solid. All pass.

### Weight

| | v3b | v4 |
| --- | --- | --- |
| Home page HTML, gzipped | 21.8 KB | 21.6 KB |
| Scripts, images, fonts, third-party requests added | | none |

### Other checks

- `pnpm check`: 0 errors, 0 warnings (3 existing deprecation hints). `node scripts/tests/status.test.mjs`: 9 cases pass.
- `vercel.json` is untouched, so the Content-Security-Policy and every redirect are unchanged. The ranges use inline SVG and one inline style (the band's mask), which the existing `style-src 'unsafe-inline'` already allows. No new origins.
- Page height: 6,208 px at 1440 (v3b 6,236) and 7,668 px at 390 (v3b 7,689). Still over the Day 2 phone target of 7,500.

### Tradeoffs

- The occasional 56 to 60 ms load task on a 4x-slowed phone profile (above).
- Lighthouse's simulated mobile score is 95 locally instead of 98. Real throttling shows the same LCP. Re-measure on the live host after review before treating either number as final.
- `hypot()` and container query units are required for the trail to draw exactly. A browser with scroll timelines but without them would compute no dash, and the line would show complete and still. That is the still picture, so nothing breaks.

---

## v3b (superseded by v4)

### v3b, measured Wednesday, Dec 2, 2026 (America/Denver)

"Before" is the first v3 build (`7fc67ed`, deployment `dpl_MhFyVyEwSBpghADQRdRAsjZTaaQT`), measured about 2:45 PM. "After" is v3b (`dbde732`, deployment `dpl_79ooxEKEKuaWaBUcES3ww6jTE7rx`, `elf-westsidecares-gg9e2rnpu-rolln.vercel.app`), measured about 3:25 PM. Both on the live host, https://westsidecares.elf.rolln.ai/, Lighthouse 13.6.0, three runs each.

### Lighthouse, home page, live host

| | Mobile before | Mobile after | Desktop before | Desktop after |
| --- | --- | --- | --- | --- |
| Performance score | 100, 100, 100 | 100, 100, 100 | 100, 100, 100 | 100, 100, 100 |
| LCP | 1.74, 1.57, 1.57 s | 1.57, 1.57, 1.54 s | 0.40, 0.36, 0.36 s | 0.36, 0.36, 0.36 s |
| CLS | 0, 0, 0 | 0, 0, 0.0007 | 0.0018, 0.0016, 0 | 0.0016, 0.0016, 0.0016 |
| Total blocking time | 0 ms | 0 ms | 0 ms | 0 ms |
| First contentful paint | 0.99, 0.97, 0.98 s | 0.98, 0.98, 1.00 s | 0.30, 0.29, 0.29 s | 0.29, 0.29, 0.29 s |
| Accessibility | 100 | 100 | 100 | 100 |
| Best practices, console errors | 100, none | 100, none | 100, none | 100, none |

No regression against v3, or against v2 at `15f66f1` (mobile LCP 1.55, 1.54, 1.58 s; desktop 0.44, 0.30, 0.35 s; see the next section).

### Scripted scroll, phone profile

`scripts/trail-perf.mjs` on the v3b build: 390×844 at 2x, CPU slowed 4x, a twelve-second scroll of the whole page, three runs. Long tasks 0, 0, 0 on load and 0, 0, 0 during the scroll. Layout shift 0. 722 frames in 12 s, 95th-percentile frame gap 16.7 to 16.8 ms, longest 16.8 ms. The same as v3 and v2. The same caveat applies: this traces the main thread, and the trail's animations are compositor-eligible `transform` and `opacity` on scroll timelines, so it shows that the trail adds no main-thread work, not how smooth the compositor is. Not run on a physical phone.

### The marker is continuous

`scripts/trail-check.mjs` scrolls the page in 6 px steps and finds every visible marker at each step.

| Browser, window | Steps | Exactly one marker | None | More than one | Biggest move in 6 px of scroll | Marker's height on screen |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| Chromium 1440×900 (also run on the live host) | 890 | 890 | 0 | 0 | 74 px | 186 to 709 px |
| WebKit 1440×900 | 890 | 886 | 0 | 4 | 68 px | 185 to 709 px |
| Firefox 1440×900 | 890 | 890 | 0 | 0 | 73 px | 186 to 709 px |
| Chromium 1920×1300 | 829 | 829 | 0 | 0 | 71 px | 578 to 1,021 px |
| Chromium 1024×800 | 937 | 936 | 0 | 1 | 65 px | up to 631 px |
| Chromium 390×844 | 1,124 | 277 | 847 | 0 | 21 px | up to 611 px |
| Chromium 320×568 | 1,294 | 323 | 971 | 0 | 19 px | up to 420 px |

- 74 px in 6 px of scroll is the climb: the dot crosses 1,390 px of page in 128 px of scrolling. There is no larger move anywhere, so no jump.
- "More than one" is a hand-off frame where the outgoing and incoming dots are a few pixels apart.
- On phones "none" is by design: there is no line beside the text, so the dot shows for about a quarter of the scroll.
- At 1024 and on phones the footer is taller than the window, so at the very end the summit and its dot have scrolled off the top.

### Weight

| | v2 | v3 | v3b |
| --- | --- | --- | --- |
| Home page HTML, gzipped | 20.3 KB | 20.7 KB | 22.1 KB |
| Scripts on the home page | 3 | 2 | 2 |
| Images, fonts, third-party requests added | none | none | none |

### Checks

- `pnpm check`: 0 errors, 0 warnings. `node scripts/tests/status.test.mjs`: 9 cases pass.
- Live host: six paths answer 200. `X-Robots-Tag: noindex, nofollow` present. The `Content-Security-Policy` header is identical to `vercel.json`, which is unchanged.
- `pnpm check:redirects https://westsidecares.elf.rolln.ai --alias https://elf-westsidecares.vercel.app`: 1,070 paths, 2,702 requests, 0 failed, 0 platform 308s ([../redirect-check.md](../redirect-check.md)).
- Sideways scroll: 0 at 1440, 1024, 390 and 320.
- Review targets, measured: history sentence to footer 176 px at 1440 (limit 180) and 104 px at 390 (limit 120); rail at x 24 and 1416 at 1440, and 248 and 1672 at 1920 (content edge 280); the remark's first baseline and the first sentence's are the same to a tenth of a pixel at 1440 and 1920.

### Tradeoffs

- **The desktop dot rests between 78% and 60% of the screen height, not 72% to 34%.** With the line at 34% the last leg does not reach the mountain before the page ends on a window taller than about 800 px. The climbs carry the on-screen movement instead (256 px each).
- **After each climb the dot eases back down the screen** for 360 px of scrolling. It is the cost of climbs that large.
- **Short windows.** At 1280×720 the dot gets to within 21 px of the top of the screen at the end of a climb.
- **Very tall windows.** If the footer is shorter than about 40% of the window height plus 100 px (roughly a 1,500 px tall window at 1440 wide), the last climb has no room and the dot stops at the mountain's foot.
- **Phones.** The dot is absent for about three quarters of the scroll, by the review's design. The last climb finishes before the page ends, because the footer is longer than the screen.
- **Page height.** 6,236 px at 1440 (6,329 in v3) and 7,689 px at 390 (7,734 in v3), preview banner and note included. Still over the Day 2 phone target of 7,500.
- **Crimson.** The dot uses the giving color for something that is not a giving action.

---

## First v3 build (superseded by v3b)

The section below was written for the first v3 build. Its "How it works" and "Tradeoffs" describe that build: the dot fixed at 60% of the screen, a solid line behind it, and legs on phones.

## v3, measured Wednesday, Dec 2, 2026 (America/Denver)

"Before" is the v2 build as deployed at `15f66f1`. "After" is the v3 build, `7fc67ed`, deployment `dpl_MhFyVyEwSBpghADQRdRAsjZTaaQT` (`elf-westsidecares-3l1uje6ik-rolln.vercel.app`). Both were measured on the live host, https://westsidecares.elf.rolln.ai/, with Lighthouse 13.6.0, three runs each, about 2:25 PM (before) and 2:45 PM (after).

### Lighthouse, home page, live host

| | Mobile before | Mobile after | Desktop before | Desktop after |
| --- | --- | --- | --- | --- |
| Performance score | 100, 100, 100 | 100, 100, 100 | 100, 100, 100 | 100, 100, 100 |
| LCP | 1.55, 1.54, 1.58 s | 1.74, 1.57, 1.57 s | 0.44, 0.30, 0.35 s | 0.40, 0.36, 0.36 s |
| CLS | 0.0007, 0.0007, 0 | 0, 0, 0 | 0, 0.0032, 0.0016 | 0.0018, 0.0016, 0 |
| Total blocking time | 0 ms | 0 ms | 0 ms | 0 ms |
| First contentful paint | 1.00, 0.99, 0.97 s | 0.99, 0.97, 0.98 s | 0.29, 0.28, 0.28 s | 0.30, 0.29, 0.29 s |
| Accessibility | 100 | 100 | 100 | 100 |
| Best practices, console errors | 100, none | 100, none | 100, none | 100, none |

No regression. Median mobile LCP is 1.55 s before and 1.57 s after; one after run was 1.74 s, which is inside the run-to-run spread on this network. The trail has no images and the first screen's markup is unchanged apart from a 1.5 px line in the margin.

### Scripted scroll, phone profile

`scripts/trail-perf.mjs`: 390×844 at 2x, CPU slowed 4x, a twelve-second scroll of the whole home page, three runs each. v2 is the live site before the redeploy; v3 is the local build.

| | v2 | v3 |
| --- | --- | --- |
| Long tasks during load | 0, 0, 0 | 0, 0, 0 |
| Long tasks during the scroll | 0, 0, 0 | 0, 0, 0 |
| Layout shift, load plus scroll | 0, 0, 0 | 0, 0, 0 |
| Frames in 12 s | 722 | 722 |
| 95th-percentile frame gap | 16.7 ms | 16.7 to 16.8 ms |
| Longest frame gap | 16.8 ms | 16.8 ms |

This measures the main thread. The trail's animations are scroll-driven CSS on `transform` and `opacity`, which the browser can run off the main thread, so a main-thread trace cannot show their smoothness directly. It does show that the trail adds no main-thread work. It is headless Chromium on a Mac mini, not a phone, and it has not been run on a physical device.

### Weight

| | v2 | v3 |
| --- | --- | --- |
| Home page HTML, gzipped | 20.3 KB | 20.7 KB |
| Scripts on the home page | 3 | 2 (the 1.5 KB climb script is gone) |
| Images, fonts, third-party requests added | none | none |

### How it works, for whoever tunes it

- No JavaScript. Each piece of the line declares a `view-timeline` measured against one line across the screen, 60% of the way down (`view-timeline-inset: 60% 40%`).
- The dot is `position: sticky; top: 60%` inside each piece, so the browser's own scroller places it. Only its sideways move across a hillside is animated.
- Animated properties: `transform` and `opacity` only.
- All of it sits inside `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`. Outside those, the page shows the finished line.
- `main` and the footer wrapper have `overflow-x: clip` on the home page, because the moving clipping windows are wider than the page while they travel. Sideways scroll is 0 at 1440, 1024, 390 and 320.

### Checks

- `pnpm check`: 0 errors, 0 warnings. `node scripts/tests/status.test.mjs`: 9 cases pass.
- Live host: `/`, `/get-help/`, `/get-help/food/`, `/volunteer/`, `/give-help/`, `/about/` answer 200. `X-Robots-Tag: noindex, nofollow` present. The `Content-Security-Policy` header is identical to `vercel.json`, which this pass did not touch.
- `pnpm check:redirects https://westsidecares.elf.rolln.ai --alias https://elf-westsidecares.vercel.app`: 1,070 paths, 2,702 requests, 0 failed, 0 platform 308s ([../redirect-check.md](../redirect-check.md)).
- Chromium, WebKit and Firefox (Playwright builds) at 1440 and 390: all three support the timelines, show exactly one dot at a time, and put the dot on the summit at the same pixel at the end of the page.

### Tradeoffs

- **Page height.** The home page is 6,329 px at 1440 (6,310 in v2) and 7,734 px at 390 (7,666 in v2, both with the preview banner and note, before the phone dock's 72 px). The summit above the footer adds its own height; removing the signposts and the doubled footer gap gives most of it back. The Day 2 phone target was 7,500.
- **Phones: the line is close to the text.** It sits 6 px from the screen edge, 10 px from the copy. On a 16 px margin there is nowhere else for it to go.
- **Phones: the last climb ends early.** The footer is taller than a phone screen, so the dot reaches the summit while the ridge is still in view, a few hundred pixels before the page ends.
- **Very tall, short pages.** If the footer is shorter than about 40% of the window height, the last climb has no room to run and the browser shows the dot part-way up the ridge at the page end. Not seen at any tested size (up to 1920×1400).
- **Home only.** Inner pages get no trail.

---

# History: v1 and v2 measurements

Measured Wednesday, Dec 2, 2026 (America/Denver), on local production builds (`pnpm build`), before and after the change. "Before" is commit `9d5dca4`. "After" is the build revised for the design review (the first round, `657ecb0`, measured the same). For the Lighthouse and scroll-trace runs both builds were served by `python3 -m http.server`, which does not compress, so the two columns are comparable with each other but not with the live host. (`scripts/serve-local.mjs`, which gzips and applies `vercel.json`, was used for the screenshots and the redirect check.) Live-host Lighthouse is at the end of this file.

## Lighthouse, mobile profile, home page

Lighthouse 13.6.0, default mobile emulation (Moto G Power, simulated slow 4G, 4x CPU), three runs each.

| | Before (3 runs) | After (3 runs) |
| --- | --- | --- |
| Performance score | 92, 93, 93 | 93, 93, 93 |
| LCP | 3.30 s, 3.23 s, 3.23 s | 3.23 s, 3.23 s, 3.23 s |
| CLS | 0, 0.0007, 0 | 0.0007, 0, 0.0007 |
| Total blocking time | 0, 13, 0 ms | 0, 0, 0 ms |
| First contentful paint | 1.08 s, 1.06 s, 1.06 s | 1.06 s, 1.06 s, 1.06 s |
| Accessibility score | 100 | 100 |

No change. The 0.0007 shift shows up in both builds, so it is not from the climb. The local LCP is higher than the 2.0 s measured on the live host because this server sends everything uncompressed.

## Scripted scroll, phone profile

`scripts/climb-perf.mjs`: 390×844 at 2x, CPU slowed 4x, a five-second scroll from the top of the home page to the bottom of the mountain band, three runs each. Long tasks are tasks over 50 ms (PerformanceObserver `longtask`).

| | Before | After |
| --- | --- | --- |
| Long tasks during load | 0, 0, 0 | 0, 0, 0 |
| Long tasks during the scroll | 0, 0, 0 | 0, 0, 0 |
| Layout shift, load plus scroll | 0, 0, 0 | 0, 0, 0 |
| Frames in 5 s | 302 | 302 |
| 95th-percentile frame gap | 16.7 to 16.8 ms | 16.7 to 16.8 ms |
| Longest frame gap | 16.8 ms | 16.8 ms |

Every frame landed on the 60 Hz tick in both builds. This is headless Chromium on a Mac mini with a throttled CPU, not a phone. It has not been run on a physical device.

## Weight

| | Size | Gzipped |
| --- | --- | --- |
| Layer markup (inline SVG and links) | 5.4 KB | 1.6 KB |
| Script (`/_astro/Climb.astro_astro_type_script_*.js`, home page only) | 3.2 KB | 1.5 KB |
| CSS, inlined with the page's styles | about 5 KB | about 1.2 KB |
| Images, fonts, third-party requests | none | none |

One extra request on the home page (the script, a deferred module). Other pages are unchanged.

## How the script behaves

- It animates only `transform` and `opacity`.
- One passive `scroll` listener, bound only while the layer is within a quarter of a screen of the viewport (IntersectionObserver), and removed when it leaves.
- One `requestAnimationFrame` per scroll event at most. The loop stops when the walkers have caught up with the scroll position.
- One `getBoundingClientRect` read per frame, before any write. Sizes are measured on start and on resize, never in the loop.
- The easing is time-based, so it settles the same at 60 and 120 Hz.
- With `prefers-reduced-motion: reduce` it binds nothing, starts no timer and writes nothing.

## Checks

- `pnpm check`: 0 errors, 0 warnings.
- `node scripts/tests/status.test.mjs`: 9 cases pass.
- `pnpm check:redirects http://localhost:4330` (local `serve-local.mjs`): 1,070 paths, 1,629 requests, 0 failed, 0 platform 308s. `vercel.json` is unchanged, including the CSP and its hash.
- The design review ran axe on the first round: 0 violations.
- Chromium, WebKit and Firefox (Playwright builds) render the layer the same at 1440 and 390. No sideways scroll at 320, 390 or 1440.

## Live host, after the deploy

https://westsidecares.elf.rolln.ai/ (deployment `elf-westsidecares-jypdcghwv-rolln.vercel.app`), Dec 2, 2026, about 2:10 PM America/Denver. Lighthouse 13.6.0, default mobile emulation, three runs.

| | Before the climb ([../lighthouse.md](../lighthouse.md), 3:50 AM the same day) | After (3 runs) |
| --- | --- | --- |
| Performance score | 99 | 100, 100, 100 |
| LCP | 2.0 s | 1.93 s, 1.57 s, 1.69 s |
| CLS | 0 to 0.001 | 0, 0, 0.0007 |
| Total blocking time | 0 ms | 0, 0, 0 ms |
| First contentful paint | not recorded | 1.05 s, 0.96 s, 0.97 s |
| Accessibility | 100 | 100, 100, 100 |
| Best practices | 100 | 100, 100, 100 |
| Console errors (a CSP block would show here) | none | none |

The before figure is a single earlier run from a different hour, so the small LCP gain is network variance, not the climb. The fair reading is "no regression".

Also on the live host: `/`, `/get-help/`, `/volunteer/` and `/give-help/` answer 200. `X-Robots-Tag: noindex, nofollow` is present. The `Content-Security-Policy` header is byte-for-byte the one in `vercel.json`, with the same single hash. `pnpm check:redirects https://westsidecares.elf.rolln.ai --alias https://elf-westsidecares.vercel.app`: 1,070 paths, 2,702 requests, 0 failed, 0 platform 308s, the same totals as [../redirect-check.md](../redirect-check.md), so that record is unchanged.

## The 72 px of page height that appears mid-scroll on phones

The design review saw the phone home page grow by 72 px partway down. It is not from the climb. `Header.astro` adds `padding-bottom` to the body when the Get Help / Give Help dock appears (`html.dock-on body`), so the dock never covers the footer. Measured at 390×844 after scrolling 1,400 px:

| | At load | After the dock appears | Body padding |
| --- | --- | --- | --- |
| Before, `9d5dca4` | 7,519 px | 7,591 px | 72 px |
| After | 7,561 px | 7,633 px | 72 px |

The padding is added at the bottom of the page, below everything on screen, so nothing visible moves and it registers no layout shift. Left as it is.

## Tradeoffs

- **Phone page height.** The layer adds 42 px to the phone home page: 7,519 to 7,561 px here (preview banner and note included). The Day 2 art direction's target was 7,500. The boards need 44 px of height plus a post above the ridge, and I did not shrink tap targets or restyle the band to win it back.
- **Desktop spacing.** The stucco gap between the portrait caption and the ridge grows from 128 px to 152 px at 1440, to make room for the boards.
- **Video format.** The scroll-throughs are WebM (VP8) because the only ffmpeg on this Mac is Playwright's, which has no H.264 or GIF encoder. GitHub plays WebM inline.
