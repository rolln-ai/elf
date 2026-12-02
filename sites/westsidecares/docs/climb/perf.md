# The climb: performance

Measured Wednesday, Dec 2, 2026 (America/Denver), on local production builds (`pnpm build`), before and after the change. "Before" is commit `9d5dca4`. Both builds were served by the same plain static server (`python3 -m http.server`, no compression), so the two columns are comparable with each other but not with the live-host figures in [../lighthouse.md](../lighthouse.md), where Vercel compresses and caches.

## Lighthouse, mobile profile, home page

Lighthouse 13.6.0, default mobile emulation (Moto G Power, simulated slow 4G, 4x CPU), three runs each.

| | Before (3 runs) | After (3 runs) |
| --- | --- | --- |
| Performance score | 92, 93, 93 | 92, 93, 93 |
| LCP | 3.30 s, 3.23 s, 3.23 s | 3.30 s, 3.23 s, 3.23 s |
| CLS | 0, 0.0007, 0 | 0.0007, 0.0007, 0 |
| Total blocking time | 0, 13, 0 ms | 0, 0, 0 ms |
| First contentful paint | 1.08 s, 1.06 s, 1.06 s | 1.06 s, 1.06 s, 1.06 s |
| Accessibility score | 100 | 100 |

No change. The 0.0007 shift shows up in both builds, so it is not from the climb. The local LCP is higher than the 2.0 s measured on the live host because this server sends everything uncompressed. Lighthouse has to be re-run on the live host after the deploy.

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
| Layer markup (inline SVG and links) | 5.0 KB | 1.5 KB |
| Script (`/_astro/Climb.astro_astro_type_script_*.js`, home page only) | 2.7 KB | 1.3 KB |
| CSS, inlined with the page's styles | about 4 KB | about 1 KB |
| Images, fonts, third-party requests | none | none |

One extra request on the home page (the script, a deferred module). Other pages are unchanged.

## How the script behaves

- It animates only `transform` and `opacity`.
- One passive `scroll` listener, bound only while the layer is within a quarter of a screen of the viewport (IntersectionObserver), and removed when it leaves.
- One `requestAnimationFrame` per scroll event at most. The loop stops when the walkers have caught up with the scroll position.
- One `getBoundingClientRect` read per frame, before any write. Sizes are measured on start and on resize, never in the loop.
- With `prefers-reduced-motion: reduce` it binds nothing and writes nothing.

## Checks

- `pnpm check`: 0 errors, 0 warnings.
- `node scripts/tests/status.test.mjs`: 9 cases pass.
- `pnpm check:redirects http://localhost:4330` (local `serve-local.mjs`): 1,070 paths, 1,629 requests, 0 failed, 0 platform 308s. `vercel.json` is unchanged, including the CSP and its hash.
- Chromium, WebKit and Firefox (Playwright builds) render the layer the same at 1440 and 390. No sideways scroll at 320, 390 or 1440.

## Tradeoffs

- **Phone page height.** The layer adds 36 px to the phone home page: 7,519 to 7,555 px here (preview banner and note included). The Day 2 art direction's target was 7,500. The boards need 44 px of height plus a post above the ridge, and I did not shrink tap targets or restyle the band to win it back.
- **Desktop spacing.** The stucco gap between the portrait caption and the ridge grows from 128 px to 152 px at 1440, to make room for the boards.
- **Video format.** The scroll-throughs are WebM (VP8) because the only ffmpeg on this Mac is Playwright's, which has no H.264 or GIF encoder. GitHub plays WebM inline.
