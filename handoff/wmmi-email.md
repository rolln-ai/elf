# Handoff email: Western Museum of Mining & Industry

Drafted Dec 23, 2026, from `templates/handoff-email.md`. **Not sent.** It waits until Haydn says in the thread that he likes the finished site.

**From:** haydn@rolln.ai. The preview's "About this preview" note offers help at this address.
**To:** info@wmmi.org, the general address the museum lists as the contact on its event pages. (Its contact page is a form; member@wmmi.org and marketing@wmmi.org are the other likely inboxes.)
**Cc:** none.
**Subject:** A reimagined Western Museum of Mining & Industry website, yours to use

Hi WMMI team,

We reimagined the Western Museum of Mining & Industry's website as part of a December project for Colorado nonprofits, using your own words and photos: https://wmmi.elf.rolln.ai/

It opens with your own line about docents and gold panning over a photo of a guide with a school group, your hours and address sit at the top of every page, and Museum Tickets is one tap away on a phone.

There's no pressure to use any of it. I'm not selling anything; I just wanted to do a little something to give back. If any of it is useful, the code is open source on GitHub (https://github.com/rolln-ai/elf/tree/main/sites/wmmi), and I'm happy to help refine it, or to host it for you for a year for free, at no cost to you. The other sites in the series are at https://elf.rolln.ai/.

Haydn

*[Attached: the two X cards as JPEGs, "WMMI website, before.jpg" and "WMMI website, after.jpg", from `handoff/wmmi-x-before.jpg` and `handoff/wmmi-x-after.jpg`. The side-by-side `handoff/wmmi-before-after.png` is a spare.]*

---

Notes for Haydn:

- **The GitHub link** points at `main` (the site merged in #77).
- **Nothing on the preview takes a form or a payment.**
  - Museum Tickets, the donation, membership, the Reynolds House tour, camps, Homeschool Days, and lectures each open their own FareHarbor item.
  - The contact, volunteer, tour, Out-Reach, Outreach Kit, and pumpkin patch forms link to the museum's live pages, and the newsletter links to their Emma signup.
  - Before any move to wmmi.org, those forms and the research archive files need new homes, or the links would point back at the new site. `sites/wmmi/HANDOFF.md` ("Cutover") has the steps, and a cutover build stops until they're settled.
- **The private volunteer calendar** (`/education/education-volunteer.html`) is public on wmmi.org and in its sitemap, though the page says it is private and it lists booked school groups. The rebuild leaves it out (410). It may be worth a line to the museum if they reply.
- **Things only WMMI can settle** are in HANDOFF.md under "Suggested edits":
  - three different mission statements (home, Mission & History, and Board);
  - the admission age (the Admission page says 3 and under is free, the Tickets page says under 3);
  - two people listed as Executive Director on the Team page;
  - three donation paths (two FareHarbor links and a Bloomerang form);
  - the regular hours shown only on the Featured Exhibit page;
  - typos such as "WWMI," "it's large red flywheel," and "Smithsonian Institute."

Checklist:

- [x] 4 to 6 sentences (6)
- [x] Says there's no pressure, that Haydn isn't selling anything, and that it's a small way to give back
- [x] Offers to host the site for a year for free, at no cost to them
- [x] The preview URL is the `*.elf.rolln.ai` host and returns 200
- [x] The GitHub link is the `main` tree URL (check it returns 200 after the merge)
- [x] The X cards are current (taken from the live site after the final deploy, Dec 23, 2026)
- [x] Signed "Haydn". Nothing sent from the thread
