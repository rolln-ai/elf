# Handoff email: Bikes Together

Drafted Dec 22, 2026, from `templates/handoff-email.md`. **Not sent.** It waits until Haydn says in the thread that he likes the finished site.

**From:** haydn@rolln.ai. The preview's "About this preview" note offers help at this address.
**To:** info@bikestogether.org, the address on bikestogether.org's contact page and footer.
**Cc:** none.
**Subject:** A reimagined Bikes Together website, yours to use

Hi Bikes Together team,

We reimagined Bikes Together's website as part of a December project for Colorado nonprofits, using your own words and photos: https://bikestogether.elf.rolln.ai/

It opens with your own line, "Bike Shop + Learning Community + Social Change," your January 20 reopening at 2617 W Holden Pl sits at the top of every page, and Learn + Repair is one tap away on a phone.

There's no pressure to use any of it. I'm not selling anything; I just wanted to do a little something to give back. If any of it is useful, the code is open source on GitHub (https://github.com/rolln-ai/elf/tree/t3/day-22-bikestogether/sites/bikestogether), and I'm happy to help refine it, or to host it for you for a year for free, at no cost to you. The other sites in the series are at https://elf.rolln.ai/.

Haydn

*[Attached: the two X cards as JPEGs, "Bikes Together website, before.jpg" and "Bikes Together website, after.jpg", from `handoff/bikestogether-x-before.jpg` and `handoff/bikestogether-x-after.jpg`. The side-by-side `handoff/bikestogether-before-after.png` is a spare.]*

---

Notes for Haydn:

- **The GitHub link.** It points at the day branch, which returns 200 today. If the site merges to `main` before you send, switch it to https://github.com/rolln-ai/elf/tree/main/sites/bikestogether.
- **Nothing on the preview takes a form or a payment.**
  - Donate opens their Colorado Gives page.
  - The class gift voucher links to their live Wix store page; there's no cart here.
  - The newsletter sign-up links to their own site, and the closed volunteer Google Form isn't linked at all.
  - Before any move to bikestogether.org, the store, the newsletter, and the four PDFs need new homes, or the links would point back at the new site. `sites/bikestogether/HANDOFF.md` ("Cutover") has the steps.
- **Two things only they can check.**
  - The à la carte service prices on /services were paired with their services by list order, because the old page set names and prices in separate columns.
  - The new shop's hours aren't posted anywhere yet, so the preview shows none. When they add them in the CMS, /contact and the footer show them.
- **Refurbished bike prices are hidden on the preview.** The shop is closed until January 20, and a December 22 price list would read as current stock. The price field is in the CMS, and HANDOFF.md says how to turn it on.
- **Things only Bikes Together can settle** are in HANDOFF.md under "Suggested edits":
  - three different reopening dates (the pop-up and /move, /contact, and the footer), and the footer's November hours at 1060 Osage St;
  - the /donate mailing address, still 1060 Osage St;
  - the Bike Streets listing at the old address;
  - volunteer counts that differ between /engage-with-us and the 2025 impact sheet;
  - a dozen typos, including "'As-Is' bikes are need a little love," "90-day warrantee," and "Priority is giving to minorities."

Checklist:

- [x] 4 to 6 sentences (6)
- [x] Says there's no pressure, that Haydn isn't selling anything, and that it's a small way to give back
- [x] Offers to host the site for a year for free, at no cost to them
- [x] The preview URL is the `*.elf.rolln.ai` host and returns 200
- [x] The GitHub link is the branch tree URL until the site is on `main`, and it returns 200
- [x] The X cards are current (taken from the live site after the final deploy, Dec 22, 2026)
- [x] Signed "Haydn". Nothing sent from the thread
