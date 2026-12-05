# SafeHouse Denver rebuild: fact-verification notes

Checked 2026-12-03 (America/Denver). Read-only research; nothing was submitted or contacted.

Legend: **[V]** = I opened the URL myself (curl with a browser User-Agent unless noted). **[S]** = seen only in a search-engine excerpt, not opened. Quotes are verbatim from the page text, with HTML stripped.

---

## 1. SafeHouse figures and the 2024 fatality statistic

### Homepage stats: confirmed, year 2023
- URL: https://www.safehouse-denver.org/ [V] 2026-12-03
- Quote: "6,202 Crisis Line Calls In 2023, we worked with more than 6,000 people through our Crisis Line. If you or someone you know is in crisis call (303) 318-9989 . 7,761 Nights of Shelter In 2023, we provided more than 7,500 nights of shelter to survivors and their family members. 807 Survivors Served In 2023, served more than 800 survivors through our work at SafeHouse Denver."
- Note: the source text says "In 2023, served more than 800 survivors". The word "we" is missing there.

### "72 deaths, 24% increase": confirmed by the primary source, with a caveat
- SafeHouse URL: https://www.safehouse-denver.org/news/word-of-thanks [V] 2026-12-03 (post dated 2026-10-20)
- SafeHouse quote: "In 2024, Colorado recorded 72 domestic violence-related deaths, a 24% increase from the previous year."
- Primary source: Colorado Domestic Violence Fatality Review Board, *Annual Report 2025*, Colorado Office of the Attorney General. https://coag.gov/app/uploads/2025/10/CDVFRB-Full-Report-2025.pdf [V] 2026-12-03 (PDF, text extracted with pdftotext)
  - "In 2024, there were 54 DVF cases resulting in 72 deaths. These included 38 intimate partner victims, 26 perpetrators, and eight collateral victims. This represents a 24% increase in DVF victims and collateral fatalities from 2023 while overall homicides in Colorado declined by 16.7% over the same period"
  - "the number of victim DVFs rose sharply to 46 —a 24% increase in victim DVFs compared to the prior year." pdftotext rendered "46" followed by a footnote marker as "462".
- AG press release, Oct. 21, 2025: https://coag.gov/2025/colorado-domestic-violence-victim-fatalities-rise-in-2024/ [V] 2026-12-03
  - "The report identified 54 domestic violence fatality cases resulting in 72 deaths in 2024, a 24% increase from the prior year."
- Verdict: **72 deaths in 2024 is confirmed.** The report applies the 24% to victim and collateral deaths (46), not to all 72 deaths. The 72 includes 26 perpetrators. SafeHouse's sentence matches the AG press release, which is also loose on this point. Suggested precise wording: "In 2024, 72 people died in 54 domestic-violence fatality cases in Colorado. Deaths of victims and bystanders rose 24% from 2023 (Colorado Domestic Violence Fatality Review Board, 2025 report)."

---

## 2. Colorado Homeless Contribution Tax Credit (HCTC)

### State sources
DOLA's old URL https://cdola.colorado.gov/homeless-contribution-tax-credit returned **404** [V]. The program page is now on the Division of Housing site.

- https://doh.colorado.gov/hctc [V] 2026-12-03
  - "Created by Colorado House Bill 2022 - 1083 ( HB22-1083 ), the Colorado Homeless Contribution Income Tax Credit provides a tax credit to Colorado taxpayers that contribute to eligible homelessness related projects within Colorado."
  - "The Homeless Contribution Income Tax Credit is administered by the Division of Housing in the Department of Local Affairs."
  - "The amount of the Homeless Contribution Income Tax Credit is 25% for each contribution made to nonprofit organizations based in urban areas, and 30% for contributions made in an underserved, rural county."
  - "Individual taxpayers may receive up to $100,000 in credit per year."
- https://doh.colorado.gov/donor-communication-guide [V] 2026-12-03. This is DOLA's template for nonprofits; bracketed values are placeholders each organization fills in.
  - "Donors who give monetary gifts of [$100] or more OR in-kind gifts of over $5,000 are eligible to receive a [25% or 30%] state income tax credit."
  - "Monetary/Cash: $100+ In-Kind: Must be appraised at over $5,000 Does your organization have a different cash minimum set? Please inform your donors of the accurate amount if the minimum differs at your organizations."
  - "Cash gifts of $100 or more can qualify for HCTC, including cumulative gifts that total $100 or more by the end of the tax year." This is DOLA's *example phrasing* for organizations that allow cumulative gifts.
  - "Tax credit certificates will be issued on an [immediate/quarterly/annual] basis."
  - "Quarterly certificates will be available after the following dates: May 1st (Q1), August 1st (Q2), November 1st (Q3), February 1st (Q4)."
- Office of the State Auditor tax expenditure evaluation 2025-TE13 (Nov 2025): https://content.leg.colorado.gov/sites/default/files/2025-te13-homeless-contribution-income-tax-credit__accessible.pdf [V] 2026-12-03
  - "Repeal/Expiration Date: January 1, 2027" and "is available for Tax Years 2023 to 2026."
- **HB26-1015 extended the credit:** https://leg.colorado.gov/bills/hb26-1015 [V] 2026-12-03
  - "Under current law, the Colorado homeless contribution tax credit (credit) may only be claimed through state income tax year 2026. The act amends the credit to allow taxpayers to claim the credit through state income tax year 2030. (Note: This summary applies to this bill as enacted.)"
  - Bill history: "06/02/2026 Governor Governor Signed". Session law chapter 319, effective 08/12/2026.
  - The rate is unchanged. The bill summary mentions only the extension, and doh.colorado.gov still says 25% urban / 30% rural.
- tax.colorado.gov/homeless-contribution-tax-credit returned **403** to curl [V]. Not used.

### SafeHouse's own pages
- https://www.safehouse-denver.org/donate [V] 2026-12-03
  - "Homeless Contribution Tax Credit (HCTC) Get 25% of your donation back"
  - "The Colorado Homeless Contribution Income Tax Credit (HCTC) allows Colorado taxpayers to receive a 25% state income tax credit for qualifying donations to approved nonprofits like SafeHouse Denver. Most monetary donations of $100 or more qualify for the HCTC tax credit. This program was enacted through HB22-1083 and is administered by the Colorado Department of Local Affairs."
  - "The $75 donation and $103.20 donation were both made in the first quarter, so Jane must submit her contributions by April 30*. However, each donation is considered separately for the tax credit, so the $75 donation is not eligible for HCTC because it's less than $100." Also: "Jane has until July 31 to submit her second quarter contribution in the donor portal*." The asterisk footnote text does not appear in the HTML.
  - Also on this page: Colorado Gives Day gifts made through ColoradoGives.org are "not eligible for HCTC" because they go through an intermediary.
- https://www.safehouse-denver.org/news/the-colorado-homeless-contribution-tax-creditexplained [V] 2026-12-03 (post dated 2026-04-20)
  - "When you donate to approved nonprofits like SafeHouse Denver, you can receive 25% of your donation back as a Colorado state tax credit ."
  - "Here's how to receive the HCTC credit on your donations to SafeHouse Denver: Donate $500 or more. Receive a confirmation and simple filing instructions. Submit your application before the end of the quarter."
  - "Maximum credit per taxpayer per year: $100,000 ($1 million donation)"
  - The article does not mention HB22-1083 or DOLA.

### Differences to resolve with SafeHouse
1. **Minimum gift:** the donate page says $100, the article says $500. DOLA lets each organization set its own minimum, so ask SafeHouse which is current.
2. **Cumulative gifts:** SafeHouse says "each donation is considered separately". DOLA's template also offers cumulative-gift wording. Both are allowed; this is SafeHouse's own policy.
3. **Quarterly submission:** this is SafeHouse's process (immediate, quarterly or annual is the organization's choice). The state's quarterly certificate dates are May 1, Aug 1, Nov 1 and Feb 1. SafeHouse's deadlines (Apr 30, Jul 31) are consistent with that schedule.
4. **Administrator:** "Colorado Department of Local Affairs" is correct. The more precise wording is "Division of Housing, Colorado Department of Local Affairs".
5. **Sunset:** the credit would have ended after tax year 2026. HB26-1015 (signed 2026-06-02) extends it through tax year 2030 at the same 25%/30% rates. Any copy saying the credit ends in 2026 is out of date.

---

## 3. What-is-DV statistics (NCADV)

- SafeHouse: https://www.safehouse-denver.org/what-is-dv [V] 2026-12-03
  - "National Coalition Against Domestic Violence, an average of 24 people per minute are victims of rape, physical violence, or stalking by an intimate partner in the United States—more than 12 million people each year."
  - "It's reported that 1 in 3 women and 1 in 4 men have experienced abuse by an intimate partner."
- **NCADV no longer exists as a separate site.** https://ncadv.org/STATISTICS returns 301 to https://www.ncadv.org/, which shows only this [V] 2026-12-03: "National Coalition Against Domestic Violence has merged with the National Domestic Violence Hotline. To continue supporting those affected by domestic violence, visit the National Domestic Violence Hotline." https://www.ncadv.org/statistics returned 403.
- Last archived NCADV statistics page, Wayback snapshot of 2026-07-08: http://web.archive.org/web/20260708152510/https://ncadv.org/statistics [V] 2026-12-03
  - "On average, nearly 20 people per minute are physically abused by an intimate partner in the United States. During one year, this equates to more than 10 million women and men."
  - "1 in 3 women and 1 in 4 men have experienced some form of physical violence by an intimate partner."
  - The "24 people per minute" and "12 million" figures were **not** on that NCADV page.
- Current home of the 24-per-minute figure: https://www.thehotline.org/stakeholders/domestic-violence-statistics/ [V] 2026-12-03
  - "An average of 24 people per minute are victims of rape, physical violence or stalking by an intimate partner in the United States — more than 12 million women and men over the course of a single year." The page cites Black et al. (2011), CDC NISVS 2010 Summary Report.
  - "Over 1 in 3 women (35.6%) and 1 in 4 men (28.5%) in the US have experienced rape, physical violence, and/or stalking by an intimate partner in their lifetime." Same NISVS 2010 citation.
- Recommendation: attribute both statistics to the National Domestic Violence Hotline (citing CDC NISVS 2010), not to NCADV. Alternatively, use NCADV's last archived wording: "nearly 20 people per minute ... more than 10 million" and "1 in 3 women and 1 in 4 men have experienced some form of physical violence by an intimate partner".

---

## 4. National Domestic Violence Hotline

- https://www.thehotline.org/ [V] 2026-12-03
  - "Call 1.800.799.SAFE (7233)"; "Text “START” to 88788"; "Msg & data rates may apply. Text STOP to opt out."
  - "StrongHearts 844.762.8483 | Helpline for Native Americans and Alaska Natives". The link goes to https://strongheartshelpline.org/get-help#CallorChatOnline
  - "The Deaf Hotline Video phone: 855.812.1001 | Helpline for individuals who are deaf and hard of hearing". The link goes to https://www.thedeafhotline.org/
  - "National Teen Dating Abuse Helpline 866.331.9474"
  - English safety alert: "Security Alert Internet usage can be monitored and is impossible to erase completely. If you’re concerned your internet usage might be monitored, call us at 800.799.SAFE (7233). Learn more about digital security and remember to clear your browser history after visiting this website."
  - Quick exit text: "You can quickly leave this website by clicking the “X” in the top right or by pressing the Escape key twice. To browse this site safely, be sure to regularly clear your browser history."
  - "Click the red “X” in the upper-right corner or “Escape” button on your keyboard twice at any time to leave TheHotline.org immediately."
- Spanish site: https://espanol.thehotline.org/ [V] 2026-12-03. The "En Español" link on thehotline.org points here. https://www.thehotline.org/es/ is **not** a Spanish page; it redirects to /resources/escalation/.
  - "Estamos aquí para usted." The page uses formal *usted*, not "Estamos aquí para ti".
  - "Estamos aquí para atender a todas las personas afectadas por el abuso en las relaciones, las 24 horas del día, los 7 días de la semana, de manera confidencial."
  - "Llame 1.800.799.SAFE (7233)". The page uses "Llame", not "Llama al".
  - "Texto “START” al 88788"; "Envía STOP para optar por no participar."
  - "¡Alerta de seguridad! El uso de Internet puede ser monitoreado y es imposible de eliminar por completo. Si le preocupa que su uso de Internet pueda ser monitoreado, llámenos al 800.799.SAFE (7233)."
  - "Haga clic en el botón «X» o «Escape» en cualquier momento para salir de TheHotline.org inmediatamente."
  - "Obtenga más información sobre la seguridad digital y recuerde borrar el historial de su navegador después de visitar este sitio web."
  - "Por favor, llama al 9-1-1 si se siente en peligro inmediato o en una situación que amenaza la vida."
  - The page has no "salida rápida" wording. Its exit label is "salir".
- https://espanol.thehotline.org/plan-de-seguridad/internet/ [V] 2026-12-03
  - "El uso de su computadora y teléfono celular puede ser monitoreado sin que usted lo sepa."
  - "Su historial de búsqueda nunca se puede borrar por completo de una computadora o dispositivo, incluso si navega en modo «privado» o «incógnito»."

---

## 5. NNEDV Safety Net / techsafety.org wording

- https://nnedv.org/ header alert [V] 2026-12-03
  - "If you are in crisis, please contact the U.S. National Domestic Violence Hotline via phone (1-800-799-SAFE), chat (TheHotline.org), or text (START to 88788), or contact 911 if it is safe to do so. Click EXIT SITE to leave this website immediately. If your device is monitored, consider clearing your browser history after visiting this website."
- https://www.techsafety.org/agency-website-safety-tips [V] 2026-12-03. This is NNEDV Safety Net's guidance for agency websites.
  - "Options for minimizing the digital trail by using safer devices and browser privacy options."
  - "NOTE: Don't give a false sense of security. If any of your web content discusses clearing the digital trail, also include information about the risks of spyware and device monitoring. Spyware, also called Stalkerware, monitors all activity, including attempts to delete browsing history."
  - "Include a Quick Exit button that redirects the web browser to a reliable website, with neutral content (such as the weather or the news), that can load quickly. A Quick Exit button does not delete the current website from the browsing history, but it can be an option for a survivor to quickly pull up another website if someone enters the room when they’re visiting your s[ite]". The excerpt was cut off at this point.
  - "close the browser window by using keyboard shortcuts such as Alt+F4 (Windows), or Shift+Command+W (Mac)."
- https://www.techsafety.org/exit-from-this-website-quickly [V] 2026-12-03. The agency-tips page calls this "our internet safety page" and invites agencies to "link to or copy" it.
  - "This button is helpful only if someone is watching over your shoulder or enters a room and you need to quickly switch to another website. It will not prevent the other person from going through your browser history or from knowing you were on that website if they are monitoring your device or internet activity remotely."
  - "If you think your devices or internet search activities are being monitored, access this information from a device that isn’t being monitored ."
  - "Sign out of other accounts, such as Google or Facebook, before visiting these sites."
  - "Use your internet browser settings to increase your privacy, such as turning off browsing history or using the browser in-private mode."
  - "If it is safe to do so, delete the websites URLs that you don't want stored from the browser history."
  - "Use a Virtual Private Network (VPN) to increase the security of your internet browsing and activity."
- The phrase "Computer use can be monitored and is impossible to completely clear" was **not found** on any page I opened. The closest attributable wording is the Hotline's: "Internet usage can be monitored and is impossible to erase completely."

---

## 6. Quick-exit destination timing

curl, browser User-Agent, no redirects followed (`-o /dev/null -w`), 3 runs each from this Mac on 2026-12-03 [V]. Every request returned 200 with 0 redirects. HEAD responses showed no `Set-Cookie` header on any of the three URLs. Sizes are HTML only; subresources were not fetched.

| URL | size (bytes) | time_total run 1 / 2 / 3 (s) |
|---|---|---|
| https://www.weather.gov/bou/ | 62,460 | 0.428 / 0.379 / 0.297 |
| https://www.weather.gov/ | 122,408 | 0.335 / 0.258 / 0.266 |
| https://forecast.weather.gov/MapClick.php?lat=39.7392&lon=-104.9903 | 52,060 | 0.682 / 0.286 / 0.176 |

**Recommendation: https://www.weather.gov/bou/** (NWS Denver/Boulder office). It returned 200 with no redirect and no cookie, has a fixed local URL with no location parameters, is small, and gave consistent timings. weather.gov/ was fastest on average, but its HTML is twice the size and the page is national rather than Denver-specific. MapClick had the smallest HTML but the most variable first load (0.68 s), and it puts coordinates in the URL, which can show up in history. All three are within about 0.1 s of each other on warm runs, so any of them is acceptable. Browser paint time was not measured.

---

## 7. DonorPerfect forms and digital wallets

- DonorPerfect blog post "How Digital Wallets Build Trust With Donors, Help Drive Better Conversion Rates" [V] 2026-12-03. It was reached by redirect from https://www.donorperfect.com/nonprofit-technology-blog/fundraising-software/grow-online-fundraising-with-digital-wallets/ to https://www.donorperfect.com/nonprofit-technology-blog/donation-processing/how-digital-wallets-build-trust-with-donors-help-drive-better-conversion-rates/
  - "The brand new DonorPerfect Online Forms now accept payments from PayPal and Venmo! Donors can give on their desktop, tablet, or mobile device."
- **Apple Pay and Google Pay: not verified.** I found no DonorPerfect page I could open that says DonorPerfect Online Forms support Apple Pay or Google Pay. A search excerpt [S] for https://www.donorperfect.com/nonprofit-technology-blog/?p=31895 said wallets are supported through DonorPerfect's Givecloud integration, but that URL redirected to the blog index when opened, so I could not confirm it.
- https://form-renderer-app.donorperfect.io/give/safehouse-denver-inc/general-copy [V] 2026-12-03. HTTP 200, 139 KB, no redirect.
  - `<title>DonorPerfect Forms</title>`. The page is an Angular app (`ng-version="22.1.6"`), server-rendered with embedded form JSON.
  - Form name: "General Updated - 2025".
  - Frequency: "I Want To Give..." with options One-time (default) and Monthly.
  - Amounts: $25, $50, **$100 (preselected)**, $250, $500, plus an "other" amount ($1 to $999,999).
  - Components: Donation, Tributes, DonorCoversCosts, ContactName, ContactEmailPhone, ContactAddress, Billing, **CreditCardPayment with `"paypalOn":false`**, ImageUpload, SubmitButton.
  - No Apple Pay, Google Pay, Venmo, ACH or wallet components appear in the JSON.
- https://form-renderer-app.donorperfect.io/give/safehouse-denver-inc/become-a-monthly-donor [V] 2026-12-03. HTTP 200, 150 KB, no redirect.
  - Same title and app. Form name: "Become a Monthly Donor".
  - Frequency: "I want to make a monthly impact of..." with **Monthly preselected**, One-time also available.
  - The page has two amount sets in its JSON: [$25, $50, $100 (selected), $500] and [$5, $10, $15, $25 (selected), $50]. Which set is shown for which frequency is likely, but I did not verify it in a browser.
  - CreditCardPayment shows `"paypalOn":false`. No wallet options.
- Conclusion: DonorPerfect says its forms *can* take PayPal and Venmo, but **SafeHouse's two forms have PayPal turned off and accept credit cards only.** Apple Pay and Google Pay support is not verified.

---

## 8. X/Twitter account

- **Handle: @SafeHseDenver** (https://x.com/SafeHseDenver) [V] 2026-12-03. Page title: "SafeHouse Denver (@SafeHseDenver) / X". Bio: "SafeHouse Denver assists adults, children and youth in reclaiming their right to a life free from domestic violence. 24-Hour Crisis & Info Line: 303-318-9989". Recent posting activity could not be checked because the content is JavaScript-rendered.
- Where it was found: the 2018 Wayback snapshot of the old site, http://web.archive.org/web/20181106192200/https://safehouse-denver.org/ [V], links `twitter.com/SafeHseDenver`.
- **The handle is not linked anywhere on the current site.** I checked all 27 sitemap URLs plus 11 news posts on safehouse-denver.org [V]. The only social links are https://www.facebook.com/SafeHouseDenver/ , https://www.instagram.com/safehouse_denver/ and https://www.linkedin.com/company/safehouse-denver-inc- .
- The Linktree https://linktr.ee/SafeHouseDenver [V] lists Instagram, TikTok (https://tiktok.com/@safehouse_denver), Facebook, LinkedIn, ColoradoGives, Bonfire, an Amazon registry and others. It has **no X/Twitter link**.
- **Warning:** https://x.com/SafeHouseDenver [V] belongs to another account: "Safe House Gaming (@SafeHouseDenver)", described as "LAN/Console Gaming Center - Founded in Colorado." Do not link it.
- Facebook returned 400 to curl. The Instagram HTML had no X link; the bio could not be read without JavaScript.
- Recommendation: leave X out of the new site's footer unless SafeHouse confirms @SafeHseDenver is still active.

---

## 9. Contact emails on safehouse-denver.org

I searched all 27 sitemap pages and 11 news posts [V] 2026-12-03 for `@` addresses and `mailto:` links.

| Email | Page(s) |
|---|---|
| communityed@safehouse-denver.org | https://www.safehouse-denver.org/resources |
| hschreck@safehouse-denver.org | https://www.safehouse-denver.org/resources , https://www.safehouse-denver.org/community-events-and-initiatives |
| droberts@safehouse-denver.org | https://www.safehouse-denver.org/in-kind-donations |

- **No general, info, ED/CEO or communications address is published.** The only other match was the form placeholder "user@domain.com".
- https://www.safehouse-denver.org/contact-us has no email. It lists "General Information Line (303) 318-9959" and "24-Hour Crisis Line (303) 318-9989", and the page appears to use a form. https://www.safehouse-denver.org/contact returns 404.
- The CEO is named in https://www.safehouse-denver.org/news/in-service-to-hope-introducing-safehouse-ceo-sarah-marx-poulain [V], but no email is given for her.
- For the handoff, communityed@ is the closest thing to a general address. Otherwise, call the General Information Line, (303) 318-9959.

---

## 10. Colorado Gives Day 2026

- https://www.coloradogives.org/ [V] 2026-12-03: "All donations made online now through Colorado Gives Day on December 8 will be boosted by the $1 million+ Incentive Fund."
- The site does not state the weekday. December 8, 2026 is a **Tuesday** (`date` computation).
- https://www.coloradogives.org/organization/Safehousedenver [V] lists the match "Supporting: Colorado Gives Day 2026".
- Verdict: **Tuesday, December 8, 2026 is confirmed.**
