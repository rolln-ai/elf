**Draft, not for merge.** Day 3 restart: Emergency Family Assistance Association (Boulder). Preview: https://efaa.elf.rolln.ai/ (noindexed). Both red teams have run and every finding is fixed (`docs/design-review.md`, `docs/security-review.md`, each with a "Fixes made" table).

## Polish pass: Haydn's four notes on the teal demo (Dec 3, 2026)

All four are fixed in the live build. The teal build before this pass is the tag [`efaa-v2-teal`](https://github.com/rolln-ai/elf/tree/efaa-v2-teal/sites/efaa) (`8ea93b3`). Notes: "Polish pass" in [`docs/v2/README.md`](https://github.com/rolln-ai/elf/blob/t3/day-03-efaa/sites/efaa/docs/v2/README.md). Captures: [`docs/v2/after-polish/`](https://github.com/rolln-ai/elf/tree/t3/day-03-efaa/sites/efaa/docs/v2/after-polish).

1. **Pathway cards** (https://efaa.elf.rolln.ai/ , under the hero): three cards with a button each: Get help, Give now (filled), See volunteer roles. Click anywhere on a card. The phone number is a tel: link. Hover: the card tints and the arrow moves. [1440](https://github.com/rolln-ai/elf/blob/t3/day-03-efaa/sites/efaa/docs/v2/after-polish/pathways-1440.png), [hover](https://github.com/rolln-ai/elf/blob/t3/day-03-efaa/sites/efaa/docs/v2/after-polish/pathways-hover-1440.png), [390](https://github.com/rolln-ai/elf/blob/t3/day-03-efaa/sites/efaa/docs/v2/after-polish/pathways-390.png)
2. **Our impact in 2025** (https://efaa.elf.rolln.ai/#impact-title): on the teal band, heading 60px and numbers 96px, bold lead captions, three trust badges, one source line. Scroll to it: the numbers count up once, one after another, as their gold rules draw in. [1440](https://github.com/rolln-ai/elf/blob/t3/day-03-efaa/sites/efaa/docs/v2/after-polish/impact-1440.png), [390](https://github.com/rolln-ai/elf/blob/t3/day-03-efaa/sites/efaa/docs/v2/after-polish/impact-390.png), [recording](https://github.com/rolln-ai/elf/blob/t3/day-03-efaa/sites/efaa/docs/v2/after-polish/impact-motion-1440.mp4)
3. **Video and story** (https://efaa.elf.rolln.ai/#watch-title): the video is the full width of the grid at 16:9 with EFAA's own poster and a labelled play control; press it and the youtube-nocookie player loads. The story under it sits on the same 12 columns, text starting on the same line as the deck, the quote mark hung. [1440](https://github.com/rolln-ai/elf/blob/t3/day-03-efaa/sites/efaa/docs/v2/after-polish/video-story-1440.png), [390](https://github.com/rolln-ai/elf/blob/t3/day-03-efaa/sites/efaa/docs/v2/after-polish/video-story-390.png)
4. **Services** (https://efaa.elf.rolln.ai/get-help/#services-title): six rows, each with the same 3:2 frame and a call to action. Financial assistance has EFAA's own photograph; Resources has the brand tile. Home cards (https://efaa.elf.rolln.ai/#programs-title) have a link line each. [get help](https://github.com/rolln-ai/elf/blob/t3/day-03-efaa/sites/efaa/docs/v2/after-polish/get-help-services-1440.png), [390](https://github.com/rolln-ai/elf/blob/t3/day-03-efaa/sites/efaa/docs/v2/after-polish/get-help-services-390.png), [home](https://github.com/rolln-ai/elf/blob/t3/day-03-efaa/sites/efaa/docs/v2/after-polish/services-1440.png)

Also: the same door buttons and video layout on https://efaa.elf.rolln.ai/es/ ; the history list (https://efaa.elf.rolln.ai/announcement/) and blog lists keep one rhythm; eleven history titles lose a stray `<year>` tag.

Verified on deploy `elf-efaa-mqsm1jftb-rolln.vercel.app` (`832e426`): redirects 706 paths, 1007 requests, 0 failed, 0 chains; 44 of 44 interaction checks (the earlier 22 plus 22 for this pass); every text run AA or better on seven pages at two widths (lowest 5.48:1); axe 0 violations of any level on those seven pages at 390 and 1440; mobile Lighthouse 100 / 100 / 100 on home, /es/ and donate, CLS 0, LCP 1.6 to 1.8 s. Quote typography and colour tokens unchanged.

## Palette 3, deep teal (Dec 3, 2026): shipped

Haydn chose palette 3. The navy and blue are replaced by EFAA's own teal, deepened to an ink (`#0F2F33`) for text and the band and to `#0E6B62` for the filled button and focus ring, with the exact seal gold `#B1841D` for rules and marks. Tokens only, plus the shadows and photo placeholder that were navy literals. The serif build with the navy palette is the tag [`efaa-v2-serif`](https://github.com/rolln-ai/elf/tree/efaa-v2-serif/sites/efaa) (`6a170f8`). Notes: [`docs/v2/README.md`](https://github.com/rolln-ai/elf/blob/t3/day-03-efaa/sites/efaa/docs/v2/README.md).

- Home: https://efaa.elf.rolln.ai/ : teal band, white serif quote, gold mark; Donate and "Give $50 monthly" are teal with white text (6.37:1). Hover either: it darkens (9.05:1). Tab through: the focus ring is teal on white and white on the band.
- Donate: https://efaa.elf.rolln.ai/donate/ : the chosen row is a pale teal tint with a teal border; "Recommended" is 5.48:1, the lowest text contrast on the site.
- Help page: https://efaa.elf.rolln.ai/get-help/food-bank/ : "Make a reservation" filled on the white card; today's row tinted.
- Inside page: https://efaa.elf.rolln.ai/about/who-we-are/
- Spanish: https://efaa.elf.rolln.ai/es/ and https://efaa.elf.rolln.ai/es/recibir-ayuda/banco-de-comida/
- Captures: [home 1440](https://github.com/rolln-ai/elf/blob/t3/day-03-efaa/sites/efaa/docs/v2/after-teal/home-1440.png), [1024](https://github.com/rolln-ai/elf/blob/t3/day-03-efaa/sites/efaa/docs/v2/after-teal/home-1024.png), [390](https://github.com/rolln-ai/elf/blob/t3/day-03-efaa/sites/efaa/docs/v2/after-teal/home-390.png), [donate](https://github.com/rolln-ai/elf/blob/t3/day-03-efaa/sites/efaa/docs/v2/after-teal/donate-1440.png), [food bank](https://github.com/rolln-ai/elf/blob/t3/day-03-efaa/sites/efaa/docs/v2/after-teal/food-bank-1440.png), [/es/](https://github.com/rolln-ai/elf/blob/t3/day-03-efaa/sites/efaa/docs/v2/after-teal/es-1440.png), [full home](https://github.com/rolln-ai/elf/blob/t3/day-03-efaa/sites/efaa/docs/v2/after-teal/home-full-1440.png)

Verified on deploy `elf-efaa-arhn0muot-rolln.vercel.app` (`8ea93b3`): redirects 706 paths, 1007 requests, 0 failed, 0 chains; every text run on seven pages at two widths is AA or better (`scripts/contrast.mjs`, lowest 5.48:1); axe 0 violations of any level on those seven pages at 390 and 1440; mobile Lighthouse 100 / 100 / 100 on home, donate and /es/, CLS 0, LCP 1.6 to 1.8 s; 22 of 22 interaction checks; the quote is still Source Serif 4 in two lines at 161 widths.

## v2 typography and colour analysis (Dec 3, 2026)

After Haydn on v2: "better but the header font still seems weirdly narrow", then "do a little color theory/analysis on their logo/primary colors vs. blue or other options." v2 before this change is the tag [`efaa-v2`](https://github.com/rolln-ai/elf/tree/efaa-v2/sites/efaa).

**Font (shipped).** League Gothic, a condensed face, is replaced by **Source Serif 4** semibold on the hero quote, all h1 to h3, door and card titles, proof numbers, gift amounts and the donate band headline. Body, buttons and nav stay Libre Franklin. Why: the "efaa" in the seal is a serif, the quote reads as Telma's words, and it looks like an organisation founded in 1918. Comps of four faces: [font-comps/README.md](https://github.com/rolln-ai/elf/blob/t3/day-03-efaa/sites/efaa/docs/v2/font-comps/README.md), [contact sheet](https://github.com/rolln-ai/elf/blob/t3/day-03-efaa/sites/efaa/docs/v2/font-comps/contact-sheet.png).

- Look at https://efaa.elf.rolln.ai/ at 1440, 1024 and 390: "Now, I can sleep / at night." in two lines with the gold mark hung outside the text edge. Drag the window from 320 to 1920: it stays two lines at every width (it now sizes itself to its column; v2 broke into three lines at about 1120).
- Section headings and numbers: https://efaa.elf.rolln.ai/#impact-title
- Spanish headings with accents: https://efaa.elf.rolln.ai/es/ and https://efaa.elf.rolln.ai/es/recibir-ayuda/banco-de-comida/
- Donate: https://efaa.elf.rolln.ai/donate/
- Captures: [1440](https://github.com/rolln-ai/elf/blob/t3/day-03-efaa/sites/efaa/docs/v2/after-font/home-1440.png), [1024](https://github.com/rolln-ai/elf/blob/t3/day-03-efaa/sites/efaa/docs/v2/after-font/home-1024.png), [390](https://github.com/rolln-ai/elf/blob/t3/day-03-efaa/sites/efaa/docs/v2/after-font/home-390.png)

**Colour analysis (written before the decision above).** [color-comps/README.md](https://github.com/rolln-ai/elf/blob/t3/day-03-efaa/sites/efaa/docs/v2/color-comps/README.md), [side by side](https://github.com/rolln-ai/elf/blob/t3/day-03-efaa/sites/efaa/docs/v2/color-comps/side-by-side.png), [sampled logo colours](https://github.com/rolln-ai/elf/blob/t3/day-03-efaa/sites/efaa/docs/v2/color-comps/logo-colors.png). EFAA's brand is one gold (`#B1841D`) and a teal (`#68B8B3`); it has no blue, so v2's navy and blue are the rebuild's own. Three palettes on the hero and give card, all AA: current navy (button 9.93:1), logo-forward slate and teal (5.15:1), deep teal (6.37:1). Recommended: deep teal, which Haydn chose.

Verified on deploy `elf-efaa-a4sddxlg0-rolln.vercel.app` (`6a170f8`): redirects 706 paths, 1007 requests, 0 failed, 0 chains; mobile Lighthouse 100 / 100 / 100 on home, donate and /es/ with CLS 0 and LCP 1.6 to 1.9 s; axe 0 violations on 6 pages at two widths; 22 of 22 interaction checks; the quote sets two lines at 161 widths with the web font and with the fallback.

## v2 design pass (Dec 3, 2026)

Redone after Haydn's review of v1 ("the quote is awkwardly spaced, there aren't nice animations or videos, the CTA feels separate from the header, it doesn't scream well organised non-profit I should help"). v1 is the tag [`efaa-v1`](https://github.com/rolln-ai/elf/tree/efaa-v1/sites/efaa). Notes: [`sites/efaa/docs/v2/README.md`](https://github.com/rolln-ai/elf/blob/t3/day-03-efaa/sites/efaa/docs/v2/README.md). Comps and the pick (C, the ink band): [`docs/v2/comps/`](https://github.com/rolln-ai/elf/tree/t3/day-03-efaa/sites/efaa/docs/v2/comps). After captures: [`docs/v2/after/`](https://github.com/rolln-ai/elf/tree/t3/day-03-efaa/sites/efaa/docs/v2/after).

**Independent review (Opus 5.5), then fixes.** 19 findings in [`design-review-v2.md`](https://github.com/rolln-ai/elf/blob/t3/efaa-v2-review/sites/efaa/docs/v2/design-review-v2.md). Finding 1 (live built from uncommitted work) was stale once `f55be65` was pushed; the other 18 are fixed. The fix for each is in the "Review fixes" table of [`docs/v2/README.md`](https://github.com/rolln-ai/elf/blob/t3/day-03-efaa/sites/efaa/docs/v2/README.md#review-fixes). The live demo is built from pushed commit `87e8849` with a clean tree.

What to look at:

- **Hero and quote:** https://efaa.elf.rolln.ai/ at 1440, 1024 and 390. Telma's words in two hand-set lines, white on an ink band, the opening mark hung in gold; her photo breaks out of the band; the give card sits on the band's edge. Pick $100, then One time: the label reads "Give $100 once" and the amounts become $50 / $100 / $250. Press it: EFAA's Blackbaud form opens on /donate/ in one step with $100 once filled in. Don't submit.
- **Header:** scroll the home page. The utility row leaves, the main row sticks and its bar condenses from 84px to 60px, nothing below it jumps. Get help (outline) and Donate (filled, on every page) stay in it. On a phone the header is 118px.
- **Proof band:** https://efaa.elf.rolln.ai/#impact-title : 7,921 / 95 / 589 / 89% count up from zero as they come into view, once; source and Charity Navigator links under them.
- **Services grid:** https://efaa.elf.rolln.ai/#programs-title : four cards with EFAA's photos; they rise in one after another. Hover one: only the photo eases in.
- **Video:** https://efaa.elf.rolln.ai/#watch-title : press play. EFAA's own video plays in the page from youtube-nocookie.com. Before play, the network panel shows no YouTube request.
- **Donate band:** https://efaa.elf.rolln.ai/#give : the ledger on ink; the family photo and the card end on the same line; the Colorado Gives match (until Dec 8) and the tax credit run under both.
- **Inside pages:** https://efaa.elf.rolln.ai/get-help/ and https://efaa.elf.rolln.ai/get-help/food-bank/ : the same band, the action in a white card, the photo sharp in a 5:4 frame with both heads whole. Also https://efaa.elf.rolln.ai/about/who-we-are/ : the intro is not repeated and the body starts right under the band.
- **Spanish:** https://efaa.elf.rolln.ai/es/ : help-first card (EFAA's sentence at 16px, the phone, Recibir Ayuda), Donar filled in the header, EFAA's Spanish video.
- **Reduced motion:** turn it on in the OS and reload. No reveals and no count-up; the numbers are the published ones from the start.

Verified on the final deploy (`87e8849`): redirects 706 paths, 1007 requests, 0 failed, 0 chains; mobile Lighthouse 100 performance, 100 accessibility, 100 best practices on home, food bank, donate, get help and /es/, CLS 0 to 0.003, LCP 1.1 to 1.6 s; axe 0 violations of any level on 12 pages at two widths; 22 of 22 interaction checks. Kept: every redirect, form, embed and link target, the security fixes and CSP (one narrow addition: the youtube-nocookie frame on `/` and `/es/`), the Spanish mirror, noindex, story above stats, monthly pre-selected.

## Test links

- Home, people first: https://efaa.elf.rolln.ai/ : Telma and her children with her words as the h1; three doors with help first; the donate ledger with Monthly pre-selected.
- Donate: https://efaa.elf.rolln.ai/donate/ : press "Give $50 monthly". EFAA's real Blackbaud monthly form opens under the button with $50 and Monthly pre-filled. Don't submit.
- One time: https://efaa.elf.rolln.ai/donate/?frequency=once&amount=100
- Food bank (help page, no third-party scripts): https://efaa.elf.rolln.ai/get-help/food-bank/
- Spanish: https://efaa.elf.rolln.ai/es/ and https://efaa.elf.rolln.ai/es/recibir-ayuda/banco-de-comida/
- A migrated post: https://efaa.elf.rolln.ai/blog/damage-cant-dampen-resolve-for-a-better-life/
- An old URL: https://efaa.elf.rolln.ai/recibir-ayuda/ → one 301 to /es/recibir-ayuda/
- QR-code donate page (own Blackbaud form): https://efaa.elf.rolln.ai/donate/qr/

## Must-haves (docs/research/science-led-design-principles.md, playbook)

- [x] **Identifiable person over statistics** (principle 1, 17; playbook top 10 #9): first screen is Telma's photo with her own words; 2025 figures sit below as one sentence.
- [x] **Impact-per-dollar ladder from EFAA's own numbers** (principle 2, 5, 14): $50 "can help feed a family for a week", $100 "will supplement a family for a month" (EFAA's healthy food appeal). Monthly rows show the yearly total, and one sentence explains the tax-year threshold (design review H4). $50 monthly is recommended (the mid amount).
- [x] **Monthly by default** (playbook #8, principle 16): Monthly pre-selected, One time one tap; renewal stated in the button and the line under it; hands off to EFAA's real Blackbaud monthly form (`rgamt` pre-fill). Blackbaud embeds under a strict CSP on donate routes only.
- [x] **Matching, true and inline** (playbook "Urgency"): no 2026 year-end match exists on efaa.org (the page describes the 2025 Niveau match as met), so "doubled through December 31" is **not shown**. The verified live match is shown instead: Colorado Gives Foundation's $250K New Recurring Donation Match, 100% up to $100 per new recurring gift on ColoradoGives.org, Colorado Gives Day; inline, hides itself after Dec 8, no countdown.
- [x] **Colorado HCTC explained** (playbook #7): 25%, $100 minimum and $100,000 cap verified at doh.colorado.gov; worked examples in every row ($50/mo → $600/yr → $150 credit); EFAA's 2027 $500 change attributed to EFAA; how to claim.
- [x] **True social proof** (principle 6): named people in their own published words; Charity Navigator Four-Star 95% (verified today); 89% to programs from the annual report. Partner names kept in settings, not shown as a logo wall.
- [x] **One primary CTA per view; help first** (playbook #4): one filled button per view (Donate in the header; "Make a reservation" on the food bank page; "Apply to volunteer" on volunteer pages; "Give $50 monthly" on /donate/).
- [x] **Help pages**: hours, address, request form, phone and the Spanish link equally prominent; no third-party scripts, maps or signup.
- [x] **Spanish `/es/`**: EFAA's own Spanish pages; machine-assisted interface words listed in HANDOFF.md. Phone typo 303.442.3024 fixed.
- [x] **Removed** cookie modal, UserWay overlay, carousel, hero newsletter popup, GTM; Mailchimp signup in the footer, same list. Fonts self-hosted; site JS is two small files (plus Blackbaud on donate routes only).
- [x] Mobile Lighthouse: Performance, Accessibility and Best practices 100 on home, food bank, donate, get-help and /es/ (`docs/lighthouse.md`). SEO 69 only because the demo is noindex on purpose.

## URLs and redirects

706 old paths (Yoast sitemaps, REST, every crawled link, PDFs, feeds, shortlinks): **280 kept, 426 one-hop 301, 0 unmapped**. All 224 known URLs covered; 93 posts kept as real pages with images, dates and categories.

| Run | Requests | Failed | Chains | Homepage landings |
| --- | ---: | ---: | ---: | ---: |
| Local (`serve-local`) | 1007 | 0 | 0 | 0 |
| https://elf-efaa.vercel.app (before the alias redirect) | 1007 | 0 | 0 | 0 |
| https://efaa.elf.rolln.ai + alias host (after both review rounds) | 1716 | 0 | 0 | 0 |

PDFs stay on www.efaa.org for now (one 301 each); HANDOFF.md has the cutover step that copies them in (about 245 MB, too heavy for this repo).

## Red-team rounds

- **Security** (11 findings, no high): fixed. The Markdown renderer escapes attributes and uses a scheme allow-list, with tests. Settings files are schema-checked. `same-origin` referrers and `noopener noreferrer` are applied everywhere. Private, wrapped and shortened links are cleaned and lint-blocked (62 links). The Blackbaud CSP is narrowed to 3 hosts. Build checks cover the CSP route list and post-cutover redirect loops. `/fundraise/` → `/donate/`. Double the Donation is embedded under its own CSP.
- **Design** (25 findings, 8 high): fixed. Inside pages are rebuilt: lead block, then one centred measure, with no stock or flyer photos. `/get-help/` is one row per service. Every help page has a filled action plus hours in the first view. Ticket forms render (Farm to Table $195 / $1,500). Per-row tax credits are gone from monthly rows. The match line now says where it applies. The header works at 320 and targets are 48px. Blog and home rows use real people photos only. Spanish strings are listed for EFAA's approval.

## Evidence

AFTER captures are in `src/content/days/efaa/captures/`, and the compare image is `handoff/efaa-before-after.png`.

## Token ledger

From `python3 elf-usage.py` (7 threads, re-run Dec 3 at 2:06 PM), stored in `sites/efaa/usage.json` and synced into `src/content/days/03-efaa.json` (status `building`). Dollar figures are at public API list rates (pricing as of 2026-11-30), as a cost equivalent. The last thread was still running when this was taken, so its row is a little short.

| Role | Model | Output | Cache read | USD |
| --- | --- | ---: | ---: | ---: |
| Art direction | Claude Fable 5.2 | 78,498 | 6,700,880 | $8.03 |
| Builder | Claude Opus 5.5 | 306,631 | 141,330,003 | $40.91 |
| Builder (v2 design, typography, colour, polish) | Claude Fable 5.2 | 322,256 | 61,812,183 | $37.90 |
| Builder | Claude Haiku 5.5 | 5,509 | 81,268 | $0.01 |
| Design review | Claude Opus 5.5 | 44,621 | 9,175,873 | $3.87 |
| Design review | Claude Fable 5.2 | 59,696 | 8,953,157 | $7.99 |
| Security review | Claude Opus 5.5 | 44,999 | 7,878,519 | $3.59 |
| **Total** | | **862,210** | **235,931,883** | **$102.29** |

| Thread | Role | USD |
| --- | --- | ---: |
| Builder `4313b77a` | Builder | $40.91 |
| v2 design pass `1a28b792` | Builder | $21.59 |
| Font, colour and polish `3d848af0` | Builder | $16.30 |
| Art direction `b7c138d7` | Art direction | $8.03 |
| Design review `7010c42a` | Design review | $7.99 |
| v2 review `015d72dd` | Design review | $3.87 |
| Security review `c82b8a65` | Security review | $3.59 |

Handoff contact: info@efaa.org (footer of every efaa.org page, /hours-location/). X: @efaa_boulder, active (last post May 2026).

## Open

- Story consent for Telma (2019), Johanna and Ricardo (2021), Que Jones: EFAA to reconfirm.
- Adopt a Shelf (Gravity Forms) needs a Jotform rebuild; `/adopt-shelf-form/` 301s to Food & Goods meanwhile.
- Spanish interface strings and two stale campaign pages need EFAA's review (HANDOFF.md).

Docs: `sites/efaa/HANDOFF.md`, `docs/inventory.md`, `docs/url-map.csv`, `docs/redirect-check.md`, `docs/art-direction.md`.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
