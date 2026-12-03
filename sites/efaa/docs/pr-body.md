**Draft, not for merge.** Day 3 restart: Emergency Family Assistance Association (Boulder). Preview: https://efaa.elf.rolln.ai/ (noindexed). Red teams (design, security) running against the demo now.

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
- [x] **Impact-per-dollar ladder from EFAA's own numbers** (principle 2, 5, 14): $50 "can help feed a family for a week", $100 "will supplement a family for a month" (EFAA's healthy food appeal); every row also shows the yearly total and the exact Colorado credit. $50 monthly recommended (mid amount).
- [x] **Monthly by default** (playbook #8, principle 16): Monthly pre-selected, One time one tap; renewal stated in the button and the line under it; hands off to EFAA's real Blackbaud monthly form (`rgamt` pre-fill). Blackbaud embeds under a strict CSP on donate routes only.
- [x] **Matching, true and inline** (playbook "Urgency"): no 2026 year-end match exists on efaa.org (the page describes the 2025 Niveau match as met), so "doubled through December 31" is **not shown**. The verified live match is shown instead: Colorado Gives Foundation's $250K New Recurring Donation Match, 100% up to $100 per new recurring gift on ColoradoGives.org, Colorado Gives Day; inline, hides itself after Dec 8, no countdown.
- [x] **Colorado HCTC explained** (playbook #7): 25%, $100 minimum and $100,000 cap verified at doh.colorado.gov; worked examples in every row ($50/mo → $600/yr → $150 credit); EFAA's 2027 $500 change attributed to EFAA; how to claim.
- [x] **True social proof** (principle 6): named people in their own published words; Charity Navigator Four-Star 95% (verified today); 89% to programs from the annual report. Partner names kept in settings, not shown as a logo wall.
- [x] **One primary CTA per view; help first** (playbook #4): one filled blue button per view (Donate in the header; "Make a reservation" on the food bank page; "Apply to volunteer" on volunteer pages; "Give $50 monthly" on /donate/).
- [x] **Help pages**: hours, address, request form, phone and the Spanish link equally prominent; no third-party scripts, maps or signup.
- [x] **Spanish `/es/`**: EFAA's own Spanish pages; machine-assisted interface words listed in HANDOFF.md. Phone typo 303.442.3024 fixed.
- [x] **Removed** cookie modal, UserWay overlay, carousel, hero newsletter popup, GTM; Mailchimp signup in the footer, same list. Fonts self-hosted; site JS is two small files (plus Blackbaud on donate routes only).
- [ ] Mobile Lighthouse 95+: to be measured after the red-team fixes.

## URLs and redirects

706 old paths (Yoast sitemaps, REST, every crawled link, PDFs, feeds, shortlinks): **280 kept, 426 one-hop 301, 0 unmapped**. All 224 known URLs covered; 93 posts kept as real pages with images, dates and categories.

| Run | Requests | Failed | Chains | Homepage landings |
| --- | ---: | ---: | ---: | ---: |
| Local (`serve-local`) | 1007 | 0 | 0 | 0 |
| https://elf-efaa.vercel.app (before the alias redirect) | 1007 | 0 | 0 | 0 |
| https://efaa.elf.rolln.ai + alias host | 1716 | 0 | 0 | 0 |

PDFs stay on www.efaa.org for now (one 301 each); HANDOFF.md has the cutover step that copies them in (about 245 MB, too heavy for this repo).

## Open

- Story consent for Telma (2019), Johanna and Ricardo (2021), Que Jones: EFAA to reconfirm.
- Double the Donation widget not embedded yet; Adopt a Shelf (Gravity Forms) needs a Jotform rebuild.
- Token ledger (`usage.json`, `days:sync`) after the review rounds.

Docs: `sites/efaa/HANDOFF.md`, `docs/inventory.md`, `docs/url-map.csv`, `docs/redirect-check.md`, `docs/art-direction.md`.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
