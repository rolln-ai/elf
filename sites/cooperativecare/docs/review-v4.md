# v4: evaluating both Day 4 reviews

Dec 4, 2026, builder thread (Claude Opus 5.5). Haydn asked for both reviews to be evaluated and implemented, with one constraint: Elf Day nonprofits need several calls to action, so the site must support many CTAs rather than reduce to one. That answer is [cta-hierarchy.md](cta-hierarchy.md).

Inputs:
- the **Gemini Neon** design and best-practice review (`~/Documents/ElfDay/2026-12-04-day4-ccc-neon-review/review.md`);
- the **Fable** independent review ([design-review-independent.md](design-review-independent.md)).

Neon reviewed the v1 build, so several of its items were already fixed in v2 (`c7db303`) or v3 (`e6025aa`). Each row below was checked against the live site before deciding.

Key: **Accepted**, implemented as proposed. **Adapted**, the problem was fixed another way, with the reason given. **Rejected**, with the reason. **Already fixed**, the version it landed in.

## Neon review

| # | Recommendation | Decision | Why / what changed |
| --- | --- | --- | --- |
| 1 | One primary CTA; header and hero each repeat two equal filled buttons | **Adapted** | We keep multiple CTAs (Haydn), but each group has at most one filled button: Give a gift in the header, Get help in the hero; the rest are outlined or text links. This is enforced at build time. See [cta-hierarchy.md](cta-hierarchy.md). |
| 2a | Warm paper canvas instead of mint `#E8F5F5` | **Accepted** | The ground is now `#FAF6EE`, with white cards. |
| 2b | Retire the full-bleed aqua `#02D3C9` field | **Accepted** | The give field is now kraft `#F1E6D2`. Give buttons use a calmer aqua `#4FC9C1` (ink text 6.6:1) with a deep-teal edge. The bright brand aqua is kept for small accents only. |
| 2c | Soften the 2px navy borders to 1px hairlines | **Accepted** | Cards, section rules, and the give card now use 1px `rgba(12,51,73,.22)`. The hours sign keeps its 2px ink edge as the one deliberate exception, because it is the concept. |
| 3a | Mobile /give/: card above the fold | **Accepted** | On phones the card follows the heading: the card starts at 475px and the amount picker at 777px (was 1,140px). |
| 3b | /give/ repeats the stat wall | **Accepted** | The give field now lists what 2025 gifts supported (PCCC's own program names) and the estimated $4,870,561, instead of repeating the figures shown just below. |
| 3c | "It is the amount we suggest." | **Already fixed (v2)** | It is now a "Suggested" tag on $50. |
| 3d | 501(c)(3) and EIN trust line under the donate button | **Accepted** | It sits directly under "Continue to Colorado Gives". |
| 3e | Frame the card as "Plan your gift" | **Accepted** | Colorado Gives takes no amount or frequency in the link (tested Dec 4), so the card is headed "Plan your gift" and the summary says what to enter there. |
| 3f | One-time nudge toward monthly | **Already fixed (v2)** | The wording was corrected for the match terms (Neon 5.1). |
| 4a | Display weight 700 to 500–600 | **Accepted** | Now 600, with -0.02em tracking on h1. |
| 4b | Body text 16–17px | **Rejected** | 18px is the art direction's minimum, chosen for older clients reading on budget phones. |
| 4c | Short, specific H1s | **Adapted** | /get-help/ is now "Food, clothing, showers and more, Monday to Thursday." and /what-we-do/ is "Eight ways we help people in Pueblo County.", both built from PCCC's own facts. The home H1 stays PCCC's own sentence (the build standard bans invented copy); at 56px and weight 600 it is now 4 lines on desktop, down from 5. |
| 4d | `tabular-nums` on numbers | **Accepted** | Applied to impact figures, amounts, the summary line, phone links, the hours, and dates. |
| 4e | Align the stat ladder | **Superseded** | The ladder was removed (3b). |
| 5.1 | Match wording: first month only, while funds last | **Accepted, verified** | Colorado Gives Foundation's own page ([coloradogives.org/p/match](https://www.coloradogives.org/p/match)) says a new monthly gift set up between Nov. 1 and Dec. 8 has its first month matched, up to $100. Now: "Start a new monthly gift by then and your first month is matched up to $100 while matching funds last." |
| 5.2 | 2025 parts didn't add up to 53,975 | **Accepted** | All five categories now show everywhere (25,382 + 10,988 + 6,339 + 4,364 + 6,902 = 53,975), plus the estimated $4,870,561. |
| 5.3 | "CF&I, now known as EVRAZ Rocky Mountain Steel" is out of date | **Accepted, verified** | Atlas Holdings closed its purchase of EVRAZ North America on July 31, 2025, forming Orion Steel; the Pueblo mill is Rocky Mountain Steel ([Business Wire](https://www.businesswire.com/news/home/20250731856704/en/), [AIST](https://www.aist.org/evraz-north-america-receives-new-leadership,-and-a-new-name)). The text now reads "CF&I (later EVRAZ Rocky Mountain Steel, and since 2025 Rocky Mountain Steel)". This edits PCCC's text, so it is flagged in HANDOFF. |
| 5.4 | About links only to 2010–2016 PDFs | **Accepted** | The section now leads with PCCC's Colorado Gives profile and its IRS 990s on [ProPublica](https://projects.propublica.org/nonprofits/organizations/840913793) (checked live). The PDFs are folded into a "Historical archive, 2010 to 2016" disclosure. |
| 5.5 | 2018–2019 stories in the top nav | **Accepted** | Stories leave the top nav and are reached from About (`aria-current` on About), the footer, the home section, and the phone menu. The page heading owns the dates (v2). |
| 6a | Compact the phone header (179px with the preview bar) | **Adapted** | It keeps two rows, because the sticky Get help / Give a gift row is how phones keep both audience paths in reach. The preview bar is one line and the padding is tighter: 151px, down from 179px. Only one button in the row is filled. |
| 6b | /get-help/#showers cramped beside a 120px thumbnail | **Accepted** | Under 640px each row is thumbnail and name on one line, with the text at full width underneath. |
| 6c | Jump links on /get-help/ | **Accepted** | Added "Jump to a service", eight 44px links under the hero. |
| 6d | Home is too long on phones | **Accepted** | On phones the home services become a scannable index (thumbnail, name, "How to get it"), with the full text on /get-help/. Story cards set the photo beside the text and the doors go 16:9. Home on a phone is 12,616px, down from 14,880px. |
| 7a | Bullets in the mobile menu | **Accepted** | This was a real bug (`#menu ul` had no class). Fixed and checked by script. |
| 7b | Duplicate Get help / Give a gift in the drawer | **Accepted** | Removed; the sticky row above already shows them. |
| 7c | Tap targets under 44px | **Mostly already fixed (v2), now complete** | The sign and footer links were already 44–68px; the menu phone link (19px) is now 44px. Checked by script. |
| 8a | Hero crop cuts a face | **Already fixed (v3)** | Whole faces from 320 to 1440px, checked by script. |
| 8b | "I need help" door photo clips the girl's head | **Accepted** | The photo is now anchored to the top. |
| 8c | Trunk photo shows an upside-down apple box | **Rejected** | It is PCCC's own photo of a real donation, and nothing in it is wrong. |
| 8d | Blank "August 2019" story tiles | **Already fixed (v2)** | Six photo cards, then a text list. |
| 8e | Mid-word excerpt cuts | **Already fixed (v2)** | Cut at a word boundary with an ellipsis; checked by script. |
| 9a | `.impact__support` cascade bug | **Already fixed (v2)** | Verified live at 3 and 4 columns; now 5 columns at desktop. |
| 9b | og.png text overflow and 719 KB | **Accepted** | Now `og.jpg`, 86 KB, with the sign widened, the warm ground, and the v3 hero crop. |
| 10a | /give/goods/ reads as client copy | **Adapted** | Rewritten for donors ("What your donation goes to"), using only PCCC's published service descriptions. PCCC hasn't published a current wish list or a list of what it cannot accept, so the page asks donors to call before a large donation, and the gap is flagged. |
| 10b | Duplicate "Toilet paper" tile | **Accepted** | Replaced with PCCC's toilet paper drive photo. |
| 10c | "What to bring is set out under each service" isn't true | **Accepted** | The promise is gone. Only PCCC's published requirements are shown (a prescription or doctor's note, shower registration, calling for NOW). How and when to register for showers is not published, so it is flagged. |
| 10d | Typos | **Accepted, listed in HANDOFF** | "We recommended" became "We recommend", "out of pocket" became "out-of-pocket", the Voucher Program fragment was joined, "the cities lifeblood" became "the city’s lifeblood", "Girl's On the Run!" became "Girls on the Run!", and the comma-splice H1 was replaced. |
| 11 | The sign is blank when closed | **Accepted** | It now reads "Closed now. Opens Monday at 9am, except holidays.", or "today" or "tomorrow", in Denver time. |
| 12 | Missing `aria-current` | **Accepted** | Set from the URL: /stories/* marks About, and /get-help/ and /give/ mark their header button. Checked by script. |
| 13 | White plate behind the footer logo | **Rejected** | The art direction and slop list #15 say the 2018 logo is never recoloured or turned into a silhouette; full colour needs a white ground. |
| 14 | Oversized logo; site.js and logo not cached | **Accepted** | `logo-2x.png` is 460×128 (15 KB, was 1000×278). `site.js` now carries a content-hash query string and a one-year immutable cache; logo and icons are cached for 7 days. |
| 15 | "Other" should focus its field; $100 cramped at 390 | **Accepted** | Choosing Other moves focus into the amount field; the amounts are 20px on phones. |
| 16 | Contrast edge cases on aqua and teal | **Resolved** | There is no aqua ground any more, and no small text sits on teal. axe reports 0 violations. |
| 17 | Orphan em-dash; `scroll-margin` with a sticky header | **Already fixed (v2)** | |
| 18a | Footer GitHub link points at the feature branch | **Rejected for now** | The build standard says link the branch until merge (a `main` link would 404 today). Switch at merge. |
| 18b | `/admin/` placeholder repo | **Rejected** | It is intentional and documented: sign-in answers 503, so nobody can edit the Elf Day repo through it. PCCC sets `CMS_REPO` at handoff. |
| 18c | USDA statement on a personal Google Drive | **Flagged, not changed** | It is PCCC's own link. PCCC should decide whether to host it on their site. |

## Fable review

The 14 "small, safe" fixes were all implemented in v2 (`c7db303`) and are still in place:
- story cards are column flex with the button at the foot;
- excerpts are cut at a word boundary;
- story title sizes are 22 and 26px;
- "number—it" no longer breaks;
- the header and the phone CTA row are sticky;
- doors and story cards are whole-card links;
- the match line hides for one-time gifts;
- the hero is reframed (further in v3);
- the "other help" heading is short;
- the About photo is top-aligned;
- tap targets are 44px;
- the goods button is shorter on phones;
- the Blueprint goals are a list (EndTheHunger.org is now parked, so it is text);
- the Hygiene thumbnail sits on a mat.

Its ranked items 1–12 were covered in v2; see [design-review.md](design-review.md), "v2 fix pass".

Its five **decision items** were built in v2 at the manager's direction. They are **not changed further in v4**, apart from the factual match wording. They are set out for Haydn at the end of the PR description and in HANDOFF.

## Checks after v4 (cooperativecare.elf.rolln.ai)

- **Interactions:** 50/50 (`interactions.json`). New in v4: one filled button per CTA group, header and hero primaries, `aria-current` on six routes, and the menu (no bullets, no duplicates, 44px links).
- **Accessibility (axe-core 4.10.3):** 0 violations on 12 pages at 390 and 1440.
- **Redirects:** 163 old paths: 2 kept and 161 one-hop 301s, with 0 failed, 0 chains, and 0 404s.
- **Lighthouse (mobile):** 100/100/100 on home and /give/ (SEO 69 from the deliberate noindex).
- **Captures:** before and after at 390 and 1440 are in [v4-captures/](v4-captures/).
