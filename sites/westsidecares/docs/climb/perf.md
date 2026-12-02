# The climb: performance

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
