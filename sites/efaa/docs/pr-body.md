**Draft, not for merge.** Day 3 restart: Emergency Family Assistance Association (Boulder). Preview: https://efaa.elf.rolln.ai/ (noindexed). Both red teams have run and every finding is fixed (`docs/design-review.md`, `docs/security-review.md`, each with a "Fixes made" table).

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
- [x] **One primary CTA per view; help first** (playbook #4): one filled blue button per view (Donate in the header; "Make a reservation" on the food bank page; "Apply to volunteer" on volunteer pages; "Give $50 monthly" on /donate/).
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

From `python3 elf-usage.py` (4 threads), stored in `sites/efaa/usage.json` and synced into `src/content/days/03-efaa.json` (status `building`). Dollar figures are at public API list rates (pricing as of 2026-11-30), as a cost equivalent.

| Role | Model | Output | Cache read | USD |
| --- | --- | ---: | ---: | ---: |
| Art direction | Claude Fable 5.2 | 78,498 | 6,700,880 | $8.03 |
| Builder | Claude Opus 5.5 | 303,292 | 137,138,264 | $39.93 |
| Builder | Claude Haiku 5.5 | 5,509 | 81,268 | $0.01 |
| Design review | Claude Fable 5.2 | 59,696 | 8,953,157 | $7.99 |
| Security review | Claude Opus 5.5 | 44,999 | 7,878,519 | $3.59 |
| **Total** | | **491,994** | **160,752,088** | **$59.55** |

Handoff contact: info@efaa.org (footer of every efaa.org page, /hours-location/). X: @efaa_boulder, active (last post May 2026).

## Open

- Story consent for Telma (2019), Johanna and Ricardo (2021), Que Jones: EFAA to reconfirm.
- Adopt a Shelf (Gravity Forms) needs a Jotform rebuild; `/adopt-shelf-form/` 301s to Food & Goods meanwhile.
- Spanish interface strings and two stale campaign pages need EFAA's review (HANDOFF.md).
- Token ledger (`usage.json`, `days:sync`) after the review rounds.

Docs: `sites/efaa/HANDOFF.md`, `docs/inventory.md`, `docs/url-map.csv`, `docs/redirect-check.md`, `docs/art-direction.md`.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
