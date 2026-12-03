# EFAA v2: independent design review

Reviewed live on December 3, 2026 at <https://efaa.elf.rolln.ai/> (deploy `last-modified` 18:20 GMT). The reviewer did not build this site.

- Branch reviewed: `t3/efaa-v2-review`, cut from `origin/t3/day-03-efaa` at `7e7b74b`. Note finding 1: the code that is live is not in that commit.
- Method: Playwright (Chromium 1255) at 320, 390, 1024 and 1440, plus reduced motion, JavaScript off, keyboard, and 200% zoom (640 CSS px at 2x). Pages: home, `/es/`, `/donate/`, `/get-help/`, `/get-help/food-bank/`, `/about/who-we-are/`. Also axe-core, mobile Lighthouse, header checks with curl, and source checks against the 2025 annual report, efaa.org and Charity Navigator.
- Evidence: [review-evidence/](review-evidence/). Probe script: [review.mjs](review-evidence/review.mjs). Raw results: [review-results.json](review-evidence/review-results.json). Lighthouse: [lighthouse/](review-evidence/lighthouse/). Screenshots: [shots/](review-evidence/shots/). After the probe ran, the full-page and first-view shots were converted from PNG to JPEG to keep the repo small.

## Verdict

v2 answers all four of Haydn's complaints. The hero quote is now set correctly at every width. The give card sits on the edge of the ink band and overlaps the photo, so it reads as part of the hero. The motion is restrained and turns off under reduced motion, and the video is a proper click-to-load facade. The proof band now makes EFAA look like an organisation worth giving to, and every number in it checks out against the annual report.

There is one high finding, and it is about process, not the design: the live site was built from uncommitted work. There are no high design findings. Most of what is left is spacing on secondary pages and a few motion details.

## Haydn's four complaints

| # | Complaint | v2 | Evidence |
| --- | --- | --- | --- |
| 1 | "The quote is awkwardly spaced" | **Fixed.** Two hand-broken lines at every width ("Now, I can sleep / at night."). The gold opening mark hangs in the margin (mark at x=62, text at 100 at 1440; 54/83 at 1024; 25/44 at 390 and 320). The attribution and deck share that left edge. Leading is 1.0, with no collision between the descender in "sleep" and the ascenders in "night". The quote has no widow or orphan, the deck wraps to 2 lines on desktop and 3 on a phone, and the card never overlaps the quote. | [1440](review-evidence/shots/home-1440-fold.jpg), [1024](review-evidence/shots/home-1024-fold.jpg), [390](review-evidence/shots/home-390-fold.jpg), [320](review-evidence/shots/home-320-fold.jpg), `quote` in results |
| 2 | "No nice animations or videos" | **Fixed, with notes** (findings 5, 6, 12). | Motion inventory below; [video playing](review-evidence/shots/home-1440-video-playing.png) |
| 3 | "CTA feels separate from the header" | **Fixed on desktop.** Header Donate and the card's Give button use the same blue (`#123f8c`), and Get help is the outlined partner in both places. The card straddles the band edge and laps the photo, so band, photo and card read as one object. On a phone the card falls below the first screen (y=765 at 320, 825 at 390), so header Donate is the only ask in view. That is acceptable. | [1440](review-evidence/shots/home-1440-fold.jpg), [390](review-evidence/shots/home-390-fold.jpg) |
| 4 | "Doesn't scream well-organised non-profit" | **Largely fixed.** The page now runs: doors (I need help / I want to give / I want to volunteer), a sourced impact band, a services grid, the video, a story, a give band, stories, hours and partners. Charity Navigator, "Since 1918" and the Tax ID sit in one line under the numbers. This is the GiveDirectly / Feeding America pattern done with EFAA's own material. | [proof band](review-evidence/shots/crop-home-1440-proof.png), [full page](review-evidence/shots/home-1440-full.jpg) |

## Credibility: source check

| Claim on page | Source | Result |
| --- | --- | --- |
| 7,921 residents, including 2,778 children | 2025 Annual Report PDF, p.1 letter and impact page | ✅ |
| 95 households housed, 204 children in EFAA housing | Annual report impact page | ✅ |
| 589 volunteers, 24,615 hours, 11.8 FTE | Annual report impact page | ✅ |
| 89% to programs ($8,941,291 of $10,096,051) | Annual report financial page | ✅ |
| Charity Navigator Four-Star | charitynavigator.org/ein/840454115, meta description: "earned a 4/4 Star rating" | ✅ |
| Charity Navigator "95%" | The score loads client-side and is not in the static HTML. The builder's note in `donate.json` says it was read on the page on Dec 3 | ⚠️ not independently confirmed (finding 15) |
| Since 1918 | efaa.org home slider ("slide-5-since-1918") | ✅ |
| 17 partner names | efaa.org partner slider: the same 17 names (Daniels Fund … Daily Camera) | ✅ Text, not logos, and none invented |
| Donate impact lines ($50 a week of food, $100 a month) | EFAA healthy food appeal, cited on the page | ✅ |
| ES hero: "Más de 7,000 niños viven en la pobreza…" | efaa.org/inicio crawl (`docs/crawl/text/inicio.txt`) | ✅ |

No invented or unsourced claims were found.

## Motion inventory (home, 1440)

| Motion | Where | Verdict |
| --- | --- | --- |
| `rise` keyframe, 0.56s, on load | hero quote, attribution, deck, give card | Fine, but generic (finding 5) |
| Fade-up reveal, 0.52s, staggered, once | section heads, stats, creds, service cards, watch block, give band, partners | Generic (finding 5). Content above the fold is never hidden, nothing is hidden with JS off (0 hidden), and nothing is left hidden after scrolling |
| Count-up, 1.1s ease-out, once | four stat numbers | Final value is in the HTML, it runs once (second pass unchanged), the block width stays 312px, and CLS is 0. It flashes the final value before resetting (finding 6) |
| Sticky main bar after the utility row scrolls away; `head__bar` height and shadow transition | header | Smooth. The bar sticks but measured the same height scrolled and at top (124px), so it doesn't condense (finding 13). It is static at 200% zoom, which is correct |
| Chip `pick`, 0.22s; label, impact line and button update; `aria-live` text | hero card and give band | ✅ $50→$100: "Give $100 monthly", "$100 will supplement a family for a month. $1,200 a year.", and the live region says the same. One time swaps the chips to $50/$100/$250. Submitting goes to `/donate/?frequency=once&amount=100`, which preselects once/$100 |
| Button hover: −1px lift, darker blue, shadow | all `.btn` | Acceptable |
| Card hover: −3px lift, shadow, image zoom 0.5s | service and story cards | Template-like (finding 12) |
| Link underline `background-size` sweep, 0.16s | text links | Fine |
| Video play button scale | video poster | Fine |
| Reduced motion | whole page | ✅ No element moves (>20ms), 0 reveals hidden, stats final on arrival, `scroll-behavior: auto` |

Nothing scroll-jacks, and there are no carousels, modals, toasts or marquees.

## Video

✅ Self-hosted poster (webp, 1280×720, lazy). No YouTube, Google or ytimg request before the click (0 requests and 0 iframes). The link is a real `<a href>` to youtube.com, so it works with JS off and on a modifier-click. Its accessible name is "Play the video: Life happens. EFAA is here when you need it.", with a 3px white focus outline. Pressing Enter swaps in a `youtube-nocookie.com/embed/…?autoplay=1&rel=0` iframe with a title, and focus moves into the iframe. The CSP has `frame-src https://www.youtube-nocookie.com` only, `img-src 'self' data:`, and `script-src 'self'` plus one hash. The note "Plays from YouTube (youtube-nocookie.com) once you press play" sits under the poster.

## Regressions

- **Donate and forms:** the donate page form posts (GET) to `host.nxt.blackbaud.com/donor-form`. ColoradoGives links work. The Mailchimp signup posts to `efaa.us6.list-manage.com`, as the CSP `form-action` allows. Nothing was submitted.
- **Links:** 69 external targets were checked from home, `/es/`, donate, get-help and food bank. Only one failed: a ColoradoGives Zendesk article returned 403 to the bot (finding 16).
- **Spanish:** the switcher is present in the header on every page and `/es/` renders in full.
- **Indexing and headers:** `x-robots-tag: noindex, nofollow` plus a meta robots tag on every page checked. CSP, HSTS, `X-Frame-Options: DENY`, nosniff, a referrer policy and a permissions policy are present.
- **Accessibility:** axe found 0 serious or critical issues on all six pages at 390 and 1440. There are moderate ones only: `landmark-unique` (home, get-help, food bank) and `heading-order` (who we are) (finding 14). Skip link first, and a visible 3px focus on every stop. Chip radios show a 3px label outline on keyboard focus ([shot](review-evidence/shots/home-390-chip-keyboard-focus.png)). Header CTAs are 44px tall. No horizontal overflow at any width or at 200% zoom.
- **Mobile Lighthouse:** home P99 / A100 / BP100, LCP 2.0s, CLS 0, TBT 0ms. Donate P100 / A100 / BP100, LCP 1.4s, CLS 0, TBT 0ms. The only flags are responsive-image savings of 61–104 KiB (finding 17).

## AI-slop audit (BUILD_STANDARD + slop-list-safehouse-v3)

| Check | Result |
| --- | --- |
| Purple/blue/indigo gradients, glow blobs | Pass. Flat EFAA ink, no gradient |
| Glassmorphism | Pass. The card background is opaque white, with no backdrop filter |
| Stock skeleton (centred hero → 3 icon cards → CTA band) | Pass. Left-set quote with a photo, and photographs instead of icons. The doors-then-cards order is conventional but holds real content |
| Emoji or checkmark bullets | Pass |
| Inter or system fonts only | Pass. League Gothic with Libre Franklin |
| Sparkles, stars, orbs | Pass |
| Stock marketing copy | Pass. All copy is EFAA's own ("Change doesn't happen overnight", and so on) |
| Uniform `rounded-2xl` cards with soft shadows | Pass, mostly. The radius is small, and one shadow sits on the hero card. The hover lift-and-shadow on cards edges toward a template (finding 12) |
| Fake testimonials or stats | Pass. All sourced, see above |
| Motion with nothing to do with the organisation | **Partial** (finding 5). Count-up, chip feedback and the video belong to EFAA's content. The fade-up reveals and the hero `rise` could go on any site |
| Drifting marquees | Pass. Partners are a static list |
| Dead gaps in a column | **Fail** in two places (findings 7, 8) |
| Phone first screen not jammed | Pass, with a note (finding 11) |
| Slop v3: no amber or plum, no pills, no arrows on every row, no repeated CTA ×3, no eyebrow kickers, no tiny logo | Pass. Gold is the logo gold, used only for the quote mark and short rules. The rule above inner-page titles is a short gold bar, a mild kicker device used consistently. The phone number appears in the util row and the help card, not three times in one view |

## Findings

**High**

1. **The live v2 is not committed.** `origin/t3/day-03-efaa` ends at `7e7b74b` (comps only). The deployed motion, count-up, video facade and new header come from uncommitted edits in the builder worktree: 15 modified files under `sites/efaa/src` and `public/js`, plus untracked `docs/v2/after/` and `docs/v2/evidence/`. No sha reproduces what Haydn sees, and the work could be lost or overwritten. **Fix:** commit and push the builder worktree, then redeploy from that sha and record it in `docs/v2/README.md`.

**Medium**

2. **Spanish hero card text is cramped** (`/es/` at 1440 and 1024). Two lines of 13px text at a 15.6px line height sit about 6px above the 38px phone number ([crop](review-evidence/shots/crop-es-1440-card.png)). It reads as squeezed against the number. **Fix:** set the line height to 1.4, put a 12–16px gap above the number, or shorten the eligibility line to one sentence.
3. **Food bank hero photo is soft and badly cropped** (`/get-help/food-bank/`, 1024 and 1440). A 2000×1333 landscape photo is cropped to a tall portrait box with `object-fit: cover`. `sizes="43vw"` then picks the 480w file, and only about a third of its width is shown, so it is upscaled about 3×. The crop also cuts off the mother's head and half of her son ([shot](review-evidence/shots/foodbank-1024-fold.jpg)). **Fix:** use a landscape box for this photo, or an art-directed portrait crop with `object-position` on the pair. Set `sizes` to the cropped width × the aspect ratio, or supply a dedicated portrait source.
4. **The home page's two donate forms send donors to different places.** The hero card submits to `/donate/` and preselects the amount there, then Blackbaud is a third step. The give band and the donate page go straight to Blackbaud. The hero adds a click. **Fix:** send the hero card straight to the same Blackbaud URL the ledger builds, or make the button say "Continue".
5. **Generic fades.** The fade-up reveal runs on every section head, stat, card, the give band and partners, and the hero has an on-load `rise`. It is subtle (0.52s, once, off under reduced motion), but by BUILD_STANDARD this is "generic fades … that could be dropped onto another site". Read strictly as a system used everywhere, that would be high. I rate it medium because it is restrained and Haydn asked for motion. **Fix:** keep the motion that carries EFAA's content (count-up, chip feedback, video). Drop the reveal from section heads, partners and cards. Replace the hero `rise` with something specific to EFAA, such as the gold quote mark settling in once, or no entrance at all.
6. **Count-up flashes the final number first.** Samples show "7,921" painted, then "1,925" about 120ms later, then counting back up. The observer fires at 60% visibility, after the real number has already been seen. **Fix:** on init, for stats below the fold, set the start value (0 or about 60% of the final) only once `reveal-on` is active. Or start counting at `threshold: 0` with a root margin, so the number is never seen at its final value before the run.
7. **Dead ink column under the home give card** at 1440. The card ends at about y=950 in the band, and the left column (copy, ColoradoGives note, photo) runs about 250px further down ([crop](review-evidence/shots/crop-home-1440-give.png)). **Fix:** make the form card `position: sticky; top: 140px` within the band, or move the Johanna and Ricardo photo below both columns as a full-width image.
8. **Inner pages repeat the deck and leave a gap** (`/about/who-we-are/` at 1440). The deck in the band ("EFAA provides stabilizing services…") is repeated word for word as the first bold paragraph below. There is also about 190px of empty white between the band and the body ([shot](review-evidence/shots/inside-1440-fold.jpg)). **Fix:** remove the duplicate first paragraph when it matches the deck, and cut the top padding after the band to the photo overhang plus one spacing step.

**Low**

9. **The hero card has no heading.** Its legend is 13px grey ("Help families every month, all year long."), the smallest text in the hero. The card could still read as UI rather than an ask. **Fix:** set it at 16–18px in ink, at the weight of the attribution.
10. **Header CTA styling changes between pages.** Donate is filled on EN pages but outlined on `/es/`, `/get-help/` and the food bank. That is defensible on help pages, but on `/es/` Spanish-speaking donors get only an outline, and `/es/` has no "Ways to give" nav item. **Fix:** keep Donate filled everywhere except the donate page, or write down why the help-first pages swap emphasis.
11. **Phone chrome stack.** At 390 and 320 there are 163px of header before the photo: the preview strip (wraps to 2 lines), the util row, and the main bar. At 320 the util row drops the phone number and keeps only "Get help". **Fix:** shorten the preview strip to one line on phones ("Preview · efaa.org"), and keep the tap-to-call number at 320 by dropping "Get help" from the util row, since the help door is in the page.
12. **Hover lift, shadow and image zoom on cards** (−3px, soft shadow, 0.5s zoom) is the SaaS-kit hover. **Fix:** hover should only underline the title and darken the border, with no lift or zoom.
13. **The header doesn't condense.** The comps README says `.is-stuck` condenses the bar, but the measured height is identical at top and scrolled (124px with the util row; the bar itself is unchanged). **Fix:** either cut the bar from about 84px to 64px when stuck, with the 0.22s transition it already declares, or drop the claim from the docs.
14. **axe moderate issues:** `landmark-unique` on home, get-help and food bank (two landmarks with the same name, probably the hours sections), and `heading-order` on who we are. **Fix:** give each `section`/`nav` a unique `aria-labelledby`, and don't skip from h1 to h3.
15. **Charity Navigator "95%"** could not be confirmed from the static page, only the 4-star rating. **Fix:** recheck it in a browser and keep the date in `donate.json` (already there). Consider dropping the percentage, since it changes with each 990.
16. **The ColoradoGives Zendesk receipts article** returns 403 to automated requests. It is probably bot protection. **Fix:** click-test it manually, and if it fails for people too, link the ColoradoGives help centre root instead.
17. **Image weight:** Lighthouse flags 61–104 KiB of savings on mobile home and donate, from oversized `srcset` picks. **Fix:** tighten `sizes` on the hero photo and service cards.
18. **The Andrew "Que" Jones quote** breaks "…EFAA was there for / me, and now…", which splits the phrase across lines. **Fix:** use `text-wrap: balance`, or a hand break after "point,".
19. **The video play button sits between the two faces in the poster.** **Fix:** move it to the lower left, or set the poster's `object-position` so the button lands on the gold field.

## Test links

- Home, quote and give card: <https://efaa.elf.rolln.ai/>. Logged out. Expect two quote lines with the hanging gold mark. Click $100 to see the button change to "Give $100 monthly".
- Spanish home (finding 2): <https://efaa.elf.rolln.ai/es/> at 1440 wide. Check the hero card's text above the phone number.
- Donate prefill (finding 4): <https://efaa.elf.rolln.ai/donate/?frequency=once&amount=100>. Expect One time and $100 already selected.
- Food bank photo (finding 3): <https://efaa.elf.rolln.ai/get-help/food-bank/> at 1024 wide.
- Who we are (finding 8): <https://efaa.elf.rolln.ai/about/who-we-are/>.
- Video: <https://efaa.elf.rolln.ai/#watch-title>. Tab to the poster and press Enter. The player loads and starts.
