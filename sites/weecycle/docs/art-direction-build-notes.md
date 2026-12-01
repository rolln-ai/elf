# Art direction: build notes

What the build thread did with [art-direction.md](art-direction.md). First measured on deploy `dpl_EFEfQauVjJpKmCH2fKAyurupTTCv`. The phone rows and Lighthouse were re-measured on deploy `dpl_5rkDXAcjiYoBfaHvk5jz2pUKHvZZ` after the [design review](design-review.md#resolutions) fixes (Nov 30, 2026, America/Denver). Preview: https://elf-weecycle.vercel.app/.

## Acceptance checks (section 2.6)

| Check | Result |
| --- | --- |
| 0 elements with `border-style: dashed`, including pseudo-elements | **Pass.** 0 on all 13 pages (home, Get Help, Distribution Calendar, Partners, Get Involved, Gear Donations, Volunteer, Donate, About, Programs, Contact, Partner Login, Used Car Seat). Leader lines use `stroke-dashoffset` only, as allowed. |
| 0 heart shapes outside the logo, favicon and share-image logo | **Pass.** `HeartLoop`, the heart masks in `PageHero`, the heart icons and the campaign heart art are gone. |
| 0 rotated elements | **Pass.** 0 on all 13 pages. The FAQ "+" now swaps to "−" instead of rotating. |
| 0 `.eyebrow` elements | **Pass.** The campaign's "This holiday season" is a plain Label without a dash. |
| Only the six tokens (plus documented darker steps). No green. | **Pass.** Computed colors across all pages: paper, ink, plum, orange, orange-deep, teal, peach, the 18% ink hairline and 6% ink image placeholder, and paper at 20%/85% on the ink section. The only other values are browser defaults on the menu button, which is hidden on desktop. |
| At most one filled button per viewport (apart from header Donate and the mobile bar) | **Pass by design.** Home has three filled buttons (campaign Donate today, journey Donate, Join Our Village), each in its own section and screen. Interior pages have one, or none where the action is a list (Get Involved's three doors, Gear's hours). |
| Home has 6 sections or fewer | **Pass.** 6. |
| Phone home height ≤ 7,500px | **Miss: 8,780px** at 390×844, DPR 2, after force-loading all 9 images (method in [design-review.md](design-review.md#resolutions)). Before the D2 cuts it was 9,677px. The 8,157px first reported here was read before lazy images loaded and was wrong. The art director decides whether to move the target (D2). |
| First Donate today on a phone above 1,000px | **Pass: 984px** (was 1,232). The opening photo now sits beside heading lines two to four on phones (D1). |
| Home statement ≥ 140px at 1440, ≥ 52px at 390 | **Pass.** 151.2px and 56px. Impact figures are 230px and 62px. |
| No photo repeats within a page; no interior hero repeats a home journey photo | **Pass.** Checked per page. Home journey photos: `gear-drive-strollers`, `warehouse-diapers`, `distribution-table`, `stroller-market`, `toddler-wagon-diapers`. Interior heroes: `drive-thru-distribution`, `volunteer-group`, `sorting-clothes`, `young-volunteers`, `handing-diapers`, `team-at-van`, `van-market`. |
| About and Programs each have one primary action | **Pass.** About: Donate (orange), with Get Involved as a text link. Programs: Find Help & Support (teal), with Donate Gear as a text link. |
| Mobile Lighthouse ≥ 90 on `/`, `/donate/`, `/get-help/partners/`, `/about-us/`; CLS 0; LCP ≤ 2.5s | **Pass.** 100/100/100 on all four. LCP 1.0 to 1.4s. CLS 0 on all four. |

## Tensions and choices

- **Donate today above 1,000px on phones.** First built in the doc's phone order (statement, doors, photo), which put Donate today at 1,232px. The design review (D1) moved the photo into the free space beside heading lines two to four. Order is unchanged and Donate today is at 984px.
- **The journey stage (D5).** On wide screens with scroll-driven animation, all five photos now share one sticky frame and hand off to each other on their own chapter timelines. Photos keep their aspect ratios inside the frame instead of being cropped. The left edge, bottom edge and caption line hold still.
- **Taysia's label.** The doc lists "Taysia, Mobile Baby Essentials client" as a leader label on the `toddler-wagon-diapers` photo. A label on the photo would imply the photo shows Taysia's family, which we don't know. Her name sits under her quote instead, and the photo has a neutral caption ("At a WeeCycle Mobile Baby Essentials distribution.").
- **Chapter 2** has no title of its own. It continues "We Collect" with WeeCycle's cleaning sentence. No new chapter name was written.
- **Partner count label.** "Over 160 partner organizations statewide" is taken from the Donate page sentence "With over 160 partner organizations statewide…".
- **Leader lines** are plum with a thin paper halo so they read on both light and dark parts of a photo.
- **`gear-drive-strollers`** (600×600) is shown at its native size in chapter 1, never upscaled.
- **The ink section's figures** go from weight 200 to 900 as they enter, in CSS. The digits are static text.
- **The action bar's "Get involved"** was orange at first, to match the orange door. After design review D8, Haydn kept orange for money only. The door is now ink and the bar button paper. Teal "Get help" matches the family door.
- **Programs green, partner green pills, and tinted bands** are all removed. "Accepting new clients" is an ink Label in the partner index.
- **Share images** were regenerated. Each is the page's own H1 in Catamaran 900 (the home card keeps the two-tone statement), the logo, and one uncropped photo. There is no frame, eyebrow or mask. Card titles now match the page H1s instead of the summaries the old cards used.

## Kept

- 708-path URL map: 1,400 of 1,400 requests passed against `dpl_5rkDXAcjiYoBfaHvk5jz2pUKHvZZ` ([redirect-check.md](redirect-check.md)).
- Security fixes S1 to S12: git disconnected, OAuth unset with `public_repo` scope, Decap 3.18.0 vendored with an admin CSP of `script-src 'self'`, satori pinned, JSON-LD escaping, URL validation and the donation-host allowlist, `local_backend` off on Vercel, the path-to-regexp override, and the host-scoped `X-Robots-Tag`. The public CSP is unchanged: no new fonts, scripts or libraries.
- Noindex: the robots meta tag and the `X-Robots-Tag` header on `*.vercel.app`.
- Live Qgiv links: Donate Today → `/for/weecycle/`, Join Our Village and every ledger row → `/for/ourvillage/`, campaign Donate today and journey Donate (while the campaign is on) → `/for/v5thab/`.
- D3 partner filters (disclosure, URL state, description clamp; the disclosure now starts closed so phones don't shift), D11 headings, peach focus rings on ink, the skip link and the "Get help / Get involved" bar.
- CMS: every section still reads from the same collections and settings files. The journey labels come from the site, gear and help settings.

## Open questions for WeeCycle (unchanged, from section 6)

- Process order: the journey shows Collect, Partner, Distribute; WeeCycle lists Partner, Collect, Distribute.
- 945,577 (home, "pounds of gear diverted") vs 945,576 (About, "Gear Distributed (lbs)") for 2024, and whether 2025 is final for the home ledger. Both figures are shown as WeeCycle publishes them; nothing was changed.
- A larger photo of a gear drop-off would strengthen chapter 1.
