# Science-led pass: WeeCycle

On Dec 1, 2026 Haydn asked that Elf Day designs lead with tested, evidence-backed ideas. He also said WeeCycle leading with people is exactly right. The brief is `docs/science-led-design.md` at the root of the Elf Day repo: 18 principles from Science Says, committed by the hub thread. This note records how each principle applies to WeeCycle's pages.

The site's standing rules still hold: WeeCycle's own words only, no invented copy, orange only for money (D8), the D13 donation links, noindex on the preview, and Lighthouse 100s. That splits the rules three ways:

- **Applied:** design and interface changes, plus WeeCycle's own words placed where a rule calls for them.
- **Already met:** the pages already follow the rule.
- **For WeeCycle to decide:** following the rule would change WeeCycle's own wording, so the evidence is listed here for them to approve.

DNS, redirects and the sitemap were not touched.

## Applied on Dec 1

| Rule | Change | Pages |
| --- | --- | --- |
| 1. Lead with real people | The two named staff contacts on Contact, Lindsey Zaback and Jennifer Perry, now show their own team photos. "Who to contact" now comes before the form, so people come first. | `/contact/` |
| 1, 6, 17. Named, specific, slightly imperfect proof | Cassandra's words from WeeCycle's own Colorado Gives Day page now sit under the poverty statistics on Donate: "My husband is a painter and work gets slower in the winter… it's really stressful…", credited "Cassandra, Mobile Baby Essentials Distribution Client". She is a CMS story entry (`src/content/stories/cassandra.md`), so staff can edit or replace her. | `/donate/` |
| 7. Use the name once | After a form is sent, the heading reads "Thank you, Ana" with the first name typed on the form. The name lives only in that browser tab's session storage, never in the URL, and is cleared once shown. The EZ tax credit form doesn't do this, because it holds sensitive details. | `/forms/<form>/sent/` |
| 9. Rounded buttons and photo frames | Buttons, inputs and the menu button go from 6px to 8px corners, matching the hub. Photos that sit inside the page now have 12px corners: the home journey stage, Lauren's photo, team portraits and the contact faces. Photos that bleed to the screen edge stay square. | Site-wide |
| 12. Thank, don't apologize | The two friction pages now open "Thank you for your patience". On a form that isn't connected yet, the page then gives WeeCycle's email and phone. On missing fields, it says "Some fields need another look". | `/forms/<form>/unavailable/`, `/forms/<form>/invalid/` |

## Already met

| Rule | Where |
| --- | --- |
| 1. People first | Every page with a photo hero opens on people: the home hero, the Donate handover, Get Help's drive-through, Get Involved's volunteers, the Volunteer page, About's staff at the van, and Gear Drop Off's volunteer sorting clothes. The home journey ends with Taysia, and Volunteer has Lauren. |
| 2, 5. Concrete gifts, precise numbers | Our Village rows name what each amount does in WeeCycle's words. For example, $12 is "a week's supply of diapers" and $25 is "a seasonal wardrobe for 8 children". Impact figures are WeeCycle's exact numbers, such as 945,577 pounds, not rounded. |
| 13. Statement headlines | No hero or section heading is a question. The only question-shaped headings are FAQ entries and the partner question on `/partner-login/`, both WeeCycle's own FAQ wording. |
| 15. Who it is and isn't for | Get Help says "Colorado families with infants and toddlers", "No documentation is required." and "All items are given free of charge but not intended for resale." The partner waitlist is stated on Contact and Partner Login. |
| 16. Honest about recurring gifts | Our Village says "Update, pause or cancel at anytime" next to the monthly amounts. |
| 17. Words match the picture | Each hero headline describes the people in its photo. No large type sits over a face; captions sit under photos. |
| 18. Name the gap | Lauren's words ("no child should go without essentials, and no parent should have to fear they can't provide them") and the Our Village intro ("the agonizing choices parents face") already do this, each next to a way to act. |

## For WeeCycle to decide

These would change WeeCycle's own wording, so they are proposals, not edits.

| Rule | Proposal | Evidence in the brief |
| --- | --- | --- |
| 3. "Gift", not "Donate" | Relabel the main buttons: "Donate Today" to "Give a Gift Today", and the header's "Donate" to "Give". Keep the `/donate/` address and the D13 links. WeeCycle already uses "gift" in its own copy: "What your gift will do", "make a gift through one of these giving opportunities", and "Make a Gift" on its Word of Thanks page. | Up to 68.8% more likely to give, 22.9–94% more given |
| 14. Recommend a mid-level gift | Mark one middle Our Village amount ($25 or $50) as the suggested monthly gift, and preselect the same amount in the Qgiv form. weecycle.org's old Our Village embed preselected an amount (Qgiv amount id 1615676), but I couldn't tell which one from Qgiv's public page. | Up to 58% higher sales when the recommended option is mid-priced |
| 4, 16. Share, framed around someone else | Bring back WeeCycle's own "Grow the Movement" sample email and text ("I thought you might be interested in WeeCycle"). Today `/share-weecycle-with-a-friend/` redirects to Get Involved, and redirects stay as they are in this pass. Qgiv's own thank-you screen could link to it. | 60% more likely to refer, 86% more referrals with an altruistic ask |
| 10. Handwritten thank-yous | A photocopied handwritten note after a gift, with no coupon. This is an offline practice for WeeCycle. | About twice the later giving |
| 11. "I", not "we" | When staff answer form emails, write as one person ("I'm happy to help you get a crib this week"). The site's own copy stays WeeCycle's institutional voice. | 19% more satisfied |
| 16. "At no cost" vs "free" | Get Help's "free of charge" is WeeCycle's wording; the Distribution Calendar's page title says "free diapers…" because families search for that. Changing either is WeeCycle's call; I'd keep "free" in the title for search. | Described as raising conversions; the evidence is about offers, not aid |

## Checks

Recorded in [art-direction-modernization-build-notes.md](art-direction-modernization-build-notes.md), "Addendum: science-led pass".
