# Nonprofit conversion playbook for Elf Day (prepared Dec 2, 2026)

Purpose: feed Day 3 (SafeHouse Denver, build starts 2 AM MT Dec 3) and later days. It builds on, and does not repeat, `/workspace/elf-day/science-led-design-principles.md` (Science Says, 18 principles), `BUILD_STANDARD.md` and `design-references/`. Where this playbook agrees with or contradicts those, it says so.

**How to read the evidence tags**
- **[V]** = I opened the primary page and read the number there.
- **[S]** = number comes from a search-result excerpt of the source; I did not open the full page. Treat as likely but re-check before quoting publicly.
- Lifts are *relative* changes on that org's own traffic. Many NextAfter tests have tiny base rates (0.05%–1%) and come from large Christian/political acquisition funnels, so lifts won't transfer 1:1 to a local DV shelter. Use them as direction and as A/B-test candidates, not promises.
- No number in this file is mine. If a claim has no number, none was published.

**The org (verified Dec 2 from its public site, https://www.safehouse-denver.org/):** the Denver DV org is "SafeHouse Denver". Squarespace site, `lang=en-US`, no Spanish switch on the homepage. 24-hour crisis line (303) 318-9989, info line (303) 318-9959. 2023 figures on its homepage: 6,202 crisis-line calls, 7,761 nights of shelter, 807 survivors served. Existing pages worth reusing: `/im-experiencing-abuse`, `/someone-i-know-is-experiencing-abuse`, `/what-is-dv`, `/donate` (already has a $50 to $5,000 impact ladder, monthly "Sustainers of Hope", Colorado HCTC tax-credit explainer, matching gifts, workplace giving, planned giving), `/in-kind-donations`, `/get-help`, `/resources`. Confirm with Haydn that "Denver Safe House" means this org.

---

## TOP 10: do this in the build (Denver Safe House first; most apply to every day)

1. **Hotline first, always reachable.** Sticky tap-to-call for the 24/7 crisis line on every page (mobile bottom bar), plus a "call 911 if in immediate danger" line. Test that it is visible and tappable on phones. Sources: [UXPA, With Safety in Mind](https://uxpamagazine.org/with-safety-in-mind/) [V]; [thehotline.org](https://www.thehotline.org/) pattern [V]; [Refuge](https://www.refuge.org.uk/) puts the helpline above everything else [V].
2. **Quick-exit on every page, built to spec** (details in the DV section): labelled button, top right, sticky, instant blank overlay, `location.replace()` to a neutral fast page, Esc×2 and Shift×3 shortcuts, screen-reader skip link, never covered by a banner or modal. [CHI 2023 evaluation](https://dl.acm.org/doi/full/10.1145/3544548.3581078) [V]; [GOV.UK](https://design-system.service.gov.uk/components/exit-this-page/) [V]. In Scotland's 2020 data, more than 1 in 10 domestic-abuse-content visitors clicked it, mobile more than desktop [V]: [Scottish Gov Design System](https://designsystem.gov.scot/components/hide-this-page).
3. **Zero third-party scripts, embeds, cookies, or tracking pixels on help pages.** No Meta Pixel, no Google Analytics/GTM, no embedded YouTube/Maps, self-hosted fonts, no cookie banner needed. Sensitive-support sites that ship these hand "this person sought help" to ad platforms ([Computer Weekly, Jun 2024](https://www.computerweekly.com/news/366587398/Invasive-tracking-endemic-on-sensitive-support-websites) [V]); NNEDV's Safety Net says to avoid cookies and third-party analytics and be cautious with widgets ([techsafety.org](https://www.techsafety.org/agency-website-safety-tips) [V]).
4. **Three doors at the top, help first.** "I need help" / "Someone I know needs help" / "Support SafeHouse", with a persistent one-word **Donate** in the header. Refuge's homepage uses exactly this three-door split ([Refuge](https://www.refuge.org.uk/) [V]); SafeHouse already has the matching pages. NN/g: about 25% of nonprofit homepages tested had no Donate CTA, and "Donate"/"Donate Now" were understood immediately while "Contribute" was confused ([NN/g, 5 Tips](https://www.nngroup.com/articles/donations-nonprofit-charity-online/) [V]). Haydn's Dec 2 call on Westside ("Donate now" not "Make a gift") is consistent with this.
5. **One-page donate flow, no account, express wallet on top.** Amount, frequency, and Apple Pay / Google Pay / PayPal on one screen; card form under it. Lifts: Apple Pay availability +22.3% conversion across Stripe-eligible checkouts ([Stripe](https://stripe.com/blog/testing-the-conversion-impact-of-50-plus-global-payment-methods) [V]); Apple Pay +2%, Google Pay +2.6% (+4% on Chrome) ([Fundraise Up](https://fundraiseup.com/blog/impact-of-apple-pay-and-google-pay/) [V]); 18% (24% in a later Baymard survey) of shoppers abandoned over forced account creation ([Baymard](https://baymard.com/blog/cart-abandonment-rate) [V]; [Baymard guest checkout](https://baymard.com/research-articles/make-guest-checkout-prominent) [V]). A 3-step form cut conversion 51.9% in one valid NextAfter test ([NextAfter](https://www.nextafter.com/experiments/how-a-multi-step-donation-process-impacted-donations-for-an-acquisition-offer/) [V]). If steps are unavoidable, label "Step 1 of 2".
6. **Impact attached to each amount, with a recommended mid amount pre-selected.** SafeHouse's own ladder ($50 = 1 hour of crisis line, $100 = 1 night of shelter, $500 = a week of extended stay) is the content; use it. Evidence: specific per-gift impact copy was part of an 89.1% conversion lift ([NextAfter](https://www.nextafter.com/experiments/how-a-radical-redesign-of-an-instant-donation-page-impacts-donor-conversion/) [V]); pre-selecting $100 lifted conversion 46.6% for one org ([NextAfter](https://www.nextafter.com/experiments/does-defaulting-to-100-on-the-gift-array-effect-donor-conversion/) [V]) but a $35 default cut conversion 51% for another ([NextAfter search result](https://www.nextafter.com/experiments/how-the-suggested-gift-amount-impacts-donor-conversion-and-revenue/) [S]), so treat the default as a test, with $100 as the first hypothesis. $100 also matches the Colorado HCTC threshold (see 7). Restyled frequency toggle plus emphasized amounts and custom field: +16.2% average gift, +13.03% recurring conversion ([GoFundMe Pro](https://pro.gofundme.com/c/research/emphasizing-frequency-and-custom-amounts-boosts-donations/) [V]).
7. **Say the real money facts up front.** Show the total, say gifts are tax-credit eligible (Colorado HCTC: 25% state credit; per SafeHouse most monetary gifts of $100+ qualify; fees excluded; gifts through ColoradoGives.org are not eligible, per [/donate](https://www.safehouse-denver.org/donate) [V]), and say services are 100% free to survivors (their words). Baymard: 40% of abandoners cite extra costs, 12% could not see total cost up front, 19% did not trust the site with card data ([Baymard](https://baymard.com/blog/cart-abandonment-rate) [V]). Fee-cover: keep optional and unchecked (evidence is mixed, see Donate section).
8. **Monthly: visible, honest, and upsold before payment, not silently defaulted.** M+R: monthly = 31% of online revenue; 90% of orgs offer it ([M+R 2025](https://2025.mrbenchmarks.com/key-findings.html) [V]). Express checkout plus a pre-payment monthly upsell: +5.07% mobile / +8.99% desktop recurring conversion, overall conversion −0.97% mobile ([Fundraise Up](https://fundraiseup.com/donor-experience-hub/express-checkout-with-a-monthly-upsell/) [V]). Monthly-default tests show huge recurring lifts but suppress one-time gifts (see Donate section), so ship the toggle + upsell now and A/B the default after launch. Explicit renewal wording, per Science Says #16.
9. **Hero = plain facts and a human, empowering voice. No scroll animation, no stock "victim" imagery.** Wikipedia's tests: fact-rich copy beat slogans and personal appeals by up to 300%, plain buttons beat designed ones, no pop-ups or animations ([Meta-Wiki](https://meta.wikimedia.org/wiki/Fundraising_2013/Wikipedia_fundraising_design_needs) [V]). Use SafeHouse's own precise figures (6,202 / 7,761 / 807), consistent with Science Says #5. Imagery per [Shelter's framework](https://design.shelter.org.uk/digital-framework/dealing-with-sensitive-content) [V]: avoid sensational/stereotyped images; empowering over victim framing.
10. **Accessible, fast, low-friction for everything else.** WCAG 2.x AA, real labels, contrast, keyboard-first quick exit; mobile LCP budget; Spanish route for crisis info; volunteer and in-kind pages that show specifics and avoid staff emails. 95.9% of top home pages had detected WCAG failures, 83.9% low contrast, 51.0% unlabeled inputs ([WebAIM Million 2026](https://webaim.org/projects/million/) [S]); mobile = 53% of nonprofit visits but converts 8% vs 11% desktop ([M+R](https://2025.mrbenchmarks.com/website-performance.html) [S]).

---

## 1. Baselines to know

| Metric | Number | Source |
|---|---|---|
| Main donation page conversion, 2024 median | 11% desktop, 8% mobile | [M+R Benchmarks 2025 PDF](https://2025.mrbenchmarks.com/benchmarks2025_files/2025+M%2BR+Benchmarks.pdf) [V] |
| Monthly share of online revenue | 31% (up 5% YoY while one-time flat) | M+R key findings [V] |
| Monthly offered / one-time pre-selected / monthly pre-selected | 90% / 64% / 35% | [M+R key findings](https://2025.mrbenchmarks.com/key-findings.html) [V] |
| Language encouraging recurring on form / recurring upsell lightbox | 78% / 41% | M+R key findings [V] |
| Mobile share of visits | 53% | [M+R Website Performance](https://2025.mrbenchmarks.com/website-performance.html) [S] |
| Documented ecommerce cart abandonment | 70.22% (50 studies, 2006 to 2025) | [Baymard](https://baymard.com/blog/cart-abandonment-rate) [V] |
| Donation process time vs ecommerce checkout (NN/g study) | 4:15 vs 3:58 | [NN/g](https://www.nngroup.com/articles/donations-nonprofit-charity-online/) [V] |

Use these as the "are we in range" check once any form is live. Elf Day previews don't take real gifts; build the form UI as a faithful front end and note in `HANDOFF.md` that payment stays on the org's processor.

## 2. Donate flow

**Single page vs multi-step**
- Valid NextAfter results lean single-step: 3-step form −51.9% ([link](https://www.nextafter.com/experiments/how-a-multi-step-donation-process-impacted-donations-for-an-acquisition-offer/) [V]); a mobile 3-step test −21.1% but not valid ([link](https://www.nextafter.com/experiments/how-splitting-a-donation-form-into-smaller-steps-impacts-mobile-donor-conversion/) [V]); merging a signup and donation into one step +30.9% (a forced-gift funnel, so not a clean form test) ([link](https://www.nextafter.com/experiments/how-a-one-step-donation-page-vs-a-two-step-donation-page-impacts-donor-conversion-metrics-during-a-high-urgency-campaign/) [V]).
- NN/g saw no user preference between 2-step and incremental flows as long as each was clear, and urged mimicking ecommerce checkout ([NN/g](https://www.nngroup.com/articles/donations-nonprofit-charity-online/) [V]).
- Baymard: an ideal checkout can be 12 to 14 form elements; the average US checkout shows 23.48 ([Baymard](https://baymard.com/blog/cart-abandonment-rate) [V]). Ask only for name, email, payment (and address only if needed for the HCTC/receipt).
- Christian Appalachian Project: landing-page conversion 6% to 25% after moving to a modern wallet-enabled flow (vendor case study, causal share unclear) ([Fundraise Up](https://fundraiseup.com/case-studies/Christian-Appalachian-Project/) [V]).

**Default amounts and impact framing**
- See Top-10 #6. Also: Wikipedia found adding big tiers ($500/$1,000) did not raise large gifts, while adding $3/$5 raised donation count (lower average, usually more money) ([Meta-Wiki](https://meta.wikimedia.org/wiki/Fundraising_2013/Wikipedia_fundraising_design_needs) [V]). Counter-view: a higher or lower suggested ask changed conversion in both directions in NextAfter tests (+31% for a $10 ask, −11.8% for a $50 ask) [S], so don't copy numbers; test against the org's median gift.
- "Recommended" label on a mid-priced option beat the top option by up to 58% (Science Says, already in the repo).
- charity:water's monthly page: "$20 a month … 6 people", "100% goes directly", named community, member quotes ([charity:water](https://www.charitywater.org/donate/the-spring) [V]). Refuge: each amount tied to a specific act (£5 child support, £30 taxi to a refuge, £52 safe night) ([Refuge](https://www.refuge.org.uk/) [V]).

**Monthly default / upsell**
- NextAfter monthly-default tests: recurring conversion +795.9% (0.05% to 0.41%) ([Heritage](https://www.nextafter.com/experiments/how-defaulting-the-monthly-tab-on-an-instant-donation-page-affects-recurring-conversion-rate/) [V]); +1,354.8%, overall transactions +10% not significant ([Time of Grace](https://www.nextafter.com/experiments/how-does-pre-selecting-monthly-on-a-tabbed-form-impact-recurring-gifts-in-paid-media/) [V]); +187.7% with an impact callout but one-time gifts −34.2% ([Focus on the Family](https://www.nextafter.com/experiments/how-defaulting-a-form-to-monthly-adding-a-monthly-callout-affects-donor-conversion-2/) [V]); +896.3% but one-time −52.4% and overall donor conversion −24.9% (not significant) ([MAF](https://www.nextafter.com/experiments/how-defaulting-a-fuel-crisis-donation-page-to-monthly-affects-recurring-and-one-time-donor-conversion/) [V]).
- Takeaway: defaults move people to monthly but can lose one-time donors. For a local shelter with mostly one-time year-end givers, the safer launch is the pre-payment upsell (Fundraise Up, above) and a monthly-first test later. Donorbox claims "up to 35%" more monthly conversions from pre-selecting monthly ([Donorbox](https://donorbox.org/nonprofit-blog/donation-page-best-practices) [S], vendor claim).
- Fundraise Up's AI-chosen default: +26.76% recurring conversion, +4.12% ARPU ([source](https://fundraiseup.com/donor-experience-hub/smart-donation-frequency-defaults/) [V]); not reproducible by hand, ignore for the build.

**Wallet pay and guest checkout:** see Top-10 #5. Stripe: Express Checkout Element showing Apple Pay earlier averaged about 2x conversion vs showing it at the end ([Stripe](https://stripe.com/blog/testing-the-conversion-impact-of-50-plus-global-payment-methods) [V]); Link for returning customers +14% [S] ([Stripe Sessions](https://stripe.com/sessions/2024/a-look-under-stripes-hood-using-data-to-demystify-payments)); Shop Pay "up to 50%" vs guest checkout is Shopify's claim about checkout completion, not donation conversion [S] ([Shopify](https://www.shopify.com/blog/shop-pay-checkout)). Treat the last as marketing.

**Fee coverage (mixed evidence, so keep optional)**
- Adding "donor pays fees" cut conversion from 12.0% to 7.4% (−38.5%) and revenue −20.5%, though about 60% opted in ([NextAfter, 2022](https://www.nextafter.com/experiments/how-introducing-donor-fees-impacts-conversion/) [V]).
- Removing a tip/fee option at Save the Children: conversion −5.2% (not valid) but revenue per visitor −37% ([NextAfter, 2025](https://www.nextafter.com/experiments/how-removing-the-cover-the-processing-fee-feature-impacted-donor-conversion-rates/) [V]).
- Build: optional checkbox after the amount, unchecked, plain wording; fee amounts are not HCTC-eligible per SafeHouse's explainer, so show the eligible amount clearly.

**Urgency and social proof, ethically**
- Reviews: five reviews = 270% higher purchase likelihood than none; effect larger for pricier items; ratings peak at 4.0 to 4.7 ([Northwestern Spiegel](https://spiegel.medill.northwestern.edu/how-online-reviews-influence-sales/) [V]). Nonprofit translation: a few named, real, consented quotes beat none; do not fake a perfect score (also Science Says #6).
- Urgency only for real deadlines (matching campaign end, tax-credit calendar). The FTC lists resetting countdowns, fake low-stock and fake "limited time" as deceptive dark patterns ([FTC, Bringing Dark Patterns to Light](https://search.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf) [S]). For a DV org, no crisis-style countdowns at all.
- Wikipedia's "if everyone reading this gave $3, we'd be done in an hour" style honest math raised donations ([Meta-Wiki](https://meta.wikimedia.org/wiki/Fundraising_2013/Wikipedia_fundraising_design_needs) [V]).

## 3. CTA hierarchy and copy
- Order of priority on a crisis-service site: (1) get help now, (2) leave safely, (3) Donate, (4) volunteer/in-kind. Donate stays visible in the header but never visually outranks the hotline on help pages.
- Copy: "Donate" / "Donate now" button; "gift" language in headlines and impact lines ("Your gift of $100 covers one night of shelter"). This reconciles Haydn's "Donate now" decision with Science Says #3 ("Gift" +68.8% probability): the button uses the word people parse instantly (NN/g [V]; NextAfter found a clearer, more prominent "Donate to TGC" beat "Give" by 25.3% and 27.8% ([link](https://www.nextafter.com/experiments/how-redesigning-the-main-donate-button-on-the-homepage-affects-traffic/) [S])), the surrounding copy keeps the gift framing. Call it out in the day's design rationale.
- Don't put long value-proposition text inside the button; keep it to the verb (NextAfter results [S]).
- Statement headlines, not questions (Science Says #13).

## 4. Hero patterns
- Facts beat slogans (Wikipedia, [V]). Lead with one plain sentence about what the org does and for whom, then precise numbers. NN/g: the top donor question is what the org does and how; users took about 6 minutes on average to find it, 1 minute would be reasonable ([NN/g](https://www.nngroup.com/articles/donations-nonprofit-charity-online/) [V]).
- Photos: Science Says #1 (genuine smiles, real people) holds for most nonprofits, but see the DV section for why it is overridden on Denver Safe House.
- Inspiration from Haydn's references, applied lightly: tcosta.com is a restrained, type-led personal site (headline, one paragraph, one link) ([tcosta.com](https://tcosta.com/) [V]); Frost UI ([ui.modimihir.com](https://ui.modimihir.com/)) offers a Dock, Drawer, Forms group (12), Overlays, Navigation. For Day 3: use its Forms/Drawer ideas for the donate flow and mobile safety sheet; skip the glass dock on help pages (BUILD_STANDARD bans default glassmorphism, Day 3 bans scroll animation, and any floating bar must never cover the quick-exit button).

## 5. Trust signals
- NN/g: donors look at watchdog ratings (Charity Navigator etc.), testimonials, name recognition, years in operation; and want to see how donations are used, even if the program share is lower than hoped ([NN/g](https://www.nngroup.com/articles/donations-nonprofit-charity-online/) [V]).
- SafeHouse already has: serving survivors since 1977, "100% free of charge to survivors," "the only agency in the City and County of Denver offering a full continuum of care" (their words, [/in-kind-donations](https://www.safehouse-denver.org/in-kind-donations) [V]). Only add a seal if the org actually holds it; do not invent.
- Security cues near card entry (Baymard: 19% distrusted card security [V]). Say "Secure checkout" plainly; don't use fake lock badges.

## 6. Get help vs give help split
- Separate pages and separate tone: help pages are calm, no ask, no tracking, no email capture; give pages carry impact, tax credit, matching and monthly.
- Cross-linking rule: a donor can reach "I need help" in one tap; a help page never shows a donate banner above the fold. GOV.UK warns that a visible exit button may make users who don't see themselves as at risk think the page isn't for them ([GOV.UK](https://design-system.service.gov.uk/components/exit-this-page/) [V]); keep the exit control on all pages (survivors may land anywhere, per [techsafety.org](https://www.techsafety.org/agency-website-safety-tips) [V]) but make it compact on donor pages.
- For Westside CARES (already built): its get-help/give-help split with Haydn's green/red headers matches this; keep button heights equal (done).

## 7. Volunteer and in-kind flows
- Volunteer: show role, time commitment, location and requirements before the form; collect minimum fields, defer screening and training to after the first yes; confirm next steps and timing. Support is from UX case studies and the Samaritans' volunteer-journey research, found via search only [S] ([Samaritans Digital](https://samaritans-digital.github.io/what-the-users-said.html), [NE Helps](https://nehelps.org/blog/create-a-volunteer-application-form-that-works-for-your-nonprofit/)). No published lift numbers; do not claim any.
- In-kind: SafeHouse's list is already specific (gift cards by retailer, pantry items). Turn it into a scannable "what we need now" list with a short form, matching Science Says #2 (concrete, narrow beats vague). Its page currently publishes a staff member's name and direct email; per Safety Net guidance (use web forms rather than email addresses, and get consent for names and photos) route this through a role-based form and don't republish personal details ([techsafety.org](https://www.techsafety.org/agency-website-safety-tips) [V]).
- Do not publish a physical drop-off address for a confidential shelter unless the org already does (not checked; ask).

## 8. Email capture
- M+R's 2025 data gives list growth of 3% a year, not a sign-up conversion benchmark [S]; I found no trustworthy sign-up lift number, so none is claimed.
- Rule for these sites: capture email on donor/news/volunteer pages only, never on help pages (safety), via a short inline field plus a thank-you step. The current SafeHouse homepage loads a Constant Contact signup widget script from `static.ctctcdn.com` (found by fetching the homepage HTML Dec 2); on the rebuild, put it only on non-help pages or use a first-party form that posts to the org's list.
- After a gift, ask to share publicly (Science Says #4) only on the donor thank-you, never on any page a survivor could reach.

## 9. Mobile and performance
- Deloitte/Google: a 0.1 s improvement in four mobile-speed metrics was associated with +8.4% retail conversion and +9.2% average order value ([Deloitte, Milliseconds Make Millions](https://www.deloitte.com/content/dam/assets-zone2/ie/en/docs/services/consulting/2023/Milliseconds%5FMake%5FMillions%5Freport.pdf) [S]). Retail data, direction only.
- Mobile converts lower than desktop (8% vs 11%) and Apple/Google Pay matter most on mobile with gifts under $80 (Fundraise Up [V]); so wallet buttons first on phones.
- Westside scored 99/100/100 mobile Lighthouse; hold Day 3 to the same bar. For DV also: low-bandwidth and prepaid-phone friendly, small JS, no autoplay video.
- Don't prompt "Add to home screen" or install a PWA on a DV site: an icon on the phone's home screen would reveal the visit (my inference from the safety model; confirm with the org).

## 10. Accessibility
- WebAIM Million 2026: see Top-10 #10 [S]. Fix the basics: contrast, labels, focus order, tap targets.
- GOV.UK's research found Esc did not activate the exit control consistently for some users, screen-reader users on iOS can have the screen curtain on, and colour must not be the only cue; keyboard users need a fast jump to the button ([GOV.UK research summary](https://github.com/alphagov/govuk-design-system/discussions/2908) [V]).
- Run the AI-slop audit and a real screen-reader pass; the Belvedere audit found icon-only buttons without names are the common gap, so give every icon button an accessible name.

---

## DENVER SAFE HOUSE: domestic-violence section

### A. Quick exit: spec
1. **Placement:** top right, visible on first paint, sticky while scrolling, on every page (including donate, in-kind, news). Labelled text button (e.g. "Exit this page"), not an icon alone. CHI 2023 found labelled buttons or banners significantly better than text links or icons; colour and contrast did not affect usability; never put it in a menu, and make sure cookie notices or pop-ups never cover it ([CHI 2023](https://dl.acm.org/doi/full/10.1145/3544548.3581078) [V]). Scotland uses red and plain wording ([source](https://designsystem.gov.scot/components/hide-this-page) [V]).
2. **Action:** call `window.location.replace(neutralUrl)` on the current tab so Back doesn't return to the site (CHI: "overwrite the current URL" is the most secure implementation [V]); optionally also open a neutral page in a new tab (Scotland does Google in the current tab and BBC Weather in a new one [V]). Don't fill history with many tabs: it can draw attention (CHI [V]).
3. **Destination:** a fast, neutral, non-personalised page. GOV.UK says avoid sites with personalised "frequently visited" content ([GOV.UK](https://design-system.service.gov.uk/components/exit-this-page/) [V]); NNEDV suggests weather or news ([techsafety.org](https://www.techsafety.org/agency-website-safety-tips) [V]). Candidate for Denver: the National Weather Service Denver/Boulder page (my suggestion; confirm it loads fast).
4. **Instant feedback:** a full-screen blank overlay the moment it's activated, for slow connections (GOV.UK [V]); set `rel="nofollow noreferrer"`; don't leave the original page's session data lying around.
5. **Keyboard:** the Hotline uses "Escape button on your keyboard twice" ([thehotline.org](https://www.thehotline.org/) [V]); Scotland uses Esc ([V]); GOV.UK deliberately chose Shift×3 because Esc first closes dialogs, popovers and fullscreen and isn't treated as a user gesture ([research summary](https://github.com/alphagov/govuk-design-system/discussions/2908) [V]). **Build both:** Esc×2 and Shift×3, and make sure modals/drawers on the site don't swallow them. Show the progress dots or a hint near the button.
6. **Assistive tech:** a hidden first-in-tab-order "Exit this page" skip link with the same action; visually-hidden text announcing the Esc shortcut (Scotland's markup [V]); a short explainer near the button, and a separate "how to clear your history" page, because the button can't hide the search that brought someone there (CHI [V]).
7. **Don't overpromise:** it doesn't delete history; stalkerware sees everything; say so (Safety Net: "Don't give a false sense of security" [V]). GOV.UK user research found survivors had a false sense of security about what happens to their data, and didn't read long explainer text ([research summary](https://github.com/alphagov/govuk-design-system/discussions/2908) [V]), so keep it to two sentences and link out.
8. **Safety alert header on every page**, not only the home page (techsafety.org [V]): "visiting any website leaves a trail", emergency number, quick-exit and keyboard-close options. Safety Net's example pages are NNEDV (header) and the Hotline (pop-up). Make the alert non-blocking so it never covers the exit control.

### B. Safety and privacy
- **No tracking pixels, GA/GTM, session replay, ad tags, chat widgets, embedded video or maps on help pages** (Computer Weekly [V]; techsafety.org [V]). Self-host fonts and images, and set `Referrer-Policy: no-referrer`. If analytics are wanted for the donor side, use server logs or a privacy-first, cookieless tool on non-help routes only, disclosed in the privacy policy (Safety Net: don't use cookies, obscure IPs, be selective with analytics [V]). A non-blocking audit with a tracker scanner (e.g. EFF's [Online Privacy for Nonprofits](https://www.eff.org/pages/online-privacy-nonprofits) [S] and [Digital Defense Fund](https://digitaldefensefund.org/ddf-guides/running-a-private-website) [S] point to Blacklight-type checks) should be in the review.
- On my fetch of the current SafeHouse homepage HTML, I found no Google Analytics, GTM or Meta Pixel strings; it is a Squarespace site with a Constant Contact widget. Not a full audit (cookies and network calls were not inspected).
- Contact: web form with a "how can we safely respond?" question instead of email addresses; hotline, text and chat preferred (techsafety.org [V]). Offer the web form only if staff can respond safely.
- **Links and files leave trails:** external links, videos and PDFs show in browser/account history and downloads (techsafety.org [V]); host files on-site and say so.
- **Photos:** informed consent for every named person or photo; strip EXIF geotags before upload, especially anything taken inside a shelter (techsafety.org [V]). Never publish shelter location or interior shots that could identify it.
- **Incognito tips:** a single "Browse more safely" page: private windows, using a safer device, clearing history, and a stalkerware warning, in the Safety Net style, linked from the safety alert (techsafety.org [V]). Keep claims modest: private browsing isn't a guarantee ([sysseder summary](https://www.sysseder.com/2026/07/escaping-without-trace-mechanics-and.html) [S], secondary blog).
- **No donate banner, newsletter popup, chat bubble or cookie banner on help pages.** A cookie banner is a thing that can cover the exit button (CHI [V]) and wouldn't exist if there are no trackers.

### C. 24/7 hotline prominence
- Number in the header on every page, a tap-to-call button on mobile, repeated at the foot of long pages (SafeHouse's current site repeats the crisis line at top and bottom [V]). Add text/chat options only if the org actually offers them; list the national backups from the Hotline's own homepage (1.800.799.SAFE (7233); text START to 88788; StrongHearts 844.762.8483; Deaf Hotline video phone 855.812.1001) ([thehotline.org](https://www.thehotline.org/) [V]), since Safety Net recommends including other ways to seek help.
- "If you are in immediate danger, call 911" above the fold on help pages (SafeHouse already says this [V]).
- Describe what happens when you call, in one short block: you reach a trained advocate; you'll be "heard, believed and supported" (SafeHouse's own wording, [/im-experiencing-abuse](https://www.safehouse-denver.org/im-experiencing-abuse) [V]). Reducing the unknown lowers the barrier to calling; no lift number is published for this, so none is claimed.
- Test the hotline link on real phones (UXPA [V]).

### D. Language access (Spanish)
- The Hotline serves callers in English and Spanish with interpretation in 170+ languages, and agencies funded by VAWA/VOCA are expected under Title VI to take reasonable steps for meaningful language access, including key web crisis info and vital documents in the main languages; use qualified interpreters, not family or children ([ACF Language Action Plan](https://acf.gov/sites/default/files/documents/main/2024-ACF-LAP_Final_07222024.pdf) [S]; [Virginia DSS shelter language-access guide](https://www.dss.virginia.gov/media/vdss/family-services/documents/domestic-violence/promising-practices-guide-ppg-/Shelter_5_-_Language_Access_Entry.pdf) [S]; [API-GBV guide](https://api-gbv.org/wp-content/uploads/2019/03/InterpretationResourceGuide-API-GBV-2016-formatted-2019.pdf) [S]). I did not verify SafeHouse's own interpreter line.
- Build: an "Español" switch in the top bar on every page (set `lang="es"` on the translated pages), first-priority Spanish content = crisis line, "I'm experiencing abuse", safety alert, quick exit label, safety planning, how to call. **Any Spanish copy must be reviewed by a native speaker from the org; don't machine-translate and ship.** Don't invent Spanish copy in the build; flag as "needs translation" with placeholders if the org hasn't provided it (BUILD_STANDARD: reuse the org's own copy).
- Make the language switch discreet but findable; it should not be behind the exit-flow or a modal.

### E. Trauma-informed copy and imagery
- **Voice:** plain, calm, no jargon; "you are not alone" and agency over victimhood ("empowering vs disempowering" in [Shelter's framework](https://design.shelter.org.uk/digital-framework/dealing-with-sensitive-content) [V]). Reuse SafeHouse's own voice: "We are survivors devoted to reclaiming hope," "You will be heard, believed and supported" [V]. Their site says DV affects "adults, youth, men, women and nonbinary individuals, across all relationships": keep that inclusive.
- **Content notes:** if a page discusses abuse in detail, say so in neutral, specific terms; Shelter advises against the labels "trigger warning/content warning" and vague notes, because of anticipatory distress and sensationalising ([Shelter](https://design.shelter.org.uk/digital-framework/dealing-with-sensitive-content) [V]). Link support resources next to sensitive content.
- **Imagery:** no stock "bruised/cowering woman," no shadows-and-fists, no depictions of violence. Shelter chose photos of home interiors over posed victim stock ([Shelter](https://design.shelter.org.uk/digital-framework/dealing-with-sensitive-content) [V]). Prefer calm environments, objects, hands, light, the city of Denver, abstract/illustrative shapes, and real staff or supporters only with explicit consent. **This overrides Science Says #1 (lead with smiling faces) for help pages;** it can still apply to donor/volunteer pages if the org has consented photos.
- **Names and sharing:** Science Says #7 (use names) and #4 (public share) must never apply to anyone who asked for help. Survivor stories: anonymous, consented, and never identifying (the Hotline uses anonymous quotes, e.g. "— Anonymous Chatter" [V]).
- **Numbers:** use real figures calmly (6,202 calls, 7,761 nights, 807 survivors from the org's own homepage [V]). SafeHouse's homepage also cites a 24% year-over-year rise in Colorado DV-related deaths; if reused, keep it factual, not a fear lever, and confirm the citation with the org.
- **Design tone:** quiet, steady, high-contrast, generous spacing; no scroll-triggered animation, no autoplay media, honor `prefers-reduced-motion` (required by BUILD_STANDARD, and Day 3 bans scroll animation anyway). Day 3 must still look very different from Days 1 and 2 (no mountains, no green band).

### F. Quick check list for the DV reviewers
- [ ] Exit visible on first paint at 390 px and 1440 px on all pages, never overlapped by any sticky element or drawer.
- [ ] Esc×2 and Shift×3 work with a drawer open; skip link first in tab order; screen-reader announces it.
- [ ] Back button after exit does not return to the site.
- [ ] Network tab on every help page shows only first-party requests; no cookies set.
- [ ] No staff emails or personal names without consent; no EXIF; no shelter location.
- [ ] Spanish switch present; "needs translation" items listed in HANDOFF.
- [ ] Crisis number tappable on mobile on every page; 911 line on help pages.

---

## 11. Reconciling with the existing Elf Day docs

| Existing guidance | Playbook position for Day 3 |
|---|---|
| Science Says #3: say "Gift" not "Donate" (+68.8%) | Button says "Donate" / "Donate now" (NN/g, NextAfter, and Haydn's Dec 2 Westside call); headlines and impact copy use "gift". |
| #1: lead with smiling faces | Not on DV help pages (safety, consent, trauma-informed imagery). |
| #4: invite public sharing | Donor thank-you only; never near help content. |
| #7: use names once | Never for anyone who asked for help. |
| #14: recommend a mid-level gift | Yes, with SafeHouse's $100 = one night of shelter as the first test. |
| #16: explicit renewal, not quiet auto-renew | Yes; toggle plus pre-payment monthly upsell. |
| #5: precise numbers | Yes; SafeHouse's own figures. |
| BUILD_STANDARD: reuse org's own copy | Impact ladder, tax-credit text, in-kind needs, and safety planning already exist on safehouse-denver.org; rearrange and tighten, don't write new claims. |

## 12. Gaps and things I could not verify
- NSPCC: I did not open an NSPCC page; the DV evidence here uses the Hotline, Refuge, GOV.UK, Scottish Government, Shelter and NNEDV Safety Net instead.
- Classy: the Classy content on the web is now hosted under GoFundMe Pro; I used the GoFundMe Pro test, and only its 3-month Giving Tuesday and donation-page posts came back in search (not opened).
- CXL: only surfaced via search ([CXL urgency article](https://cxl.com/blog/creating-urgency/)); not opened, no numbers used from it. The 6,700-experiment ecommerce meta-analysis ([Browne & Jones](https://qwern.net/doc/economics/advertising/2017-browne.pdf)) also came from a search excerpt [S]; I didn't use its numbers.
- Donorbox and Deloitte and WebAIM figures are [S]. Re-open before quoting externally.
- Not researched: international (non-US) caveats beyond the UK DV examples; Colorado-specific legal rules on DV program confidentiality.
- Domain-specific tests on DV-shelter donation pages don't appear to exist publicly; every donation-lift number above comes from other cause areas.
