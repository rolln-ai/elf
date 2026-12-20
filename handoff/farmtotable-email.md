# Handoff email: Colorado Farm to Table

Drafted Dec 20, 2026, from `templates/handoff-email.md`. **Not sent.** It waits until Haydn says in the thread that he likes the finished site.

**From:** haydn@rolln.ai. The preview's "About this preview" note offers help at this address.
**To:** info@coloradofarmtotable.org, the address in coloradofarmtotable.org's footer.
**Cc:** none.
**Subject:** A reimagined Colorado Farm to Table website, yours to use

Hi Colorado Farm to Table team,

We reimagined Colorado Farm to Table's website as part of a December project for Colorado nonprofits, using your own words and photos: https://farmtotable.elf.rolln.ai/

It opens with your own line, "Growing Healthy Food for Coloradans in Need," set around the broccoli harvest. Donate and Volunteer are one tap away on every page, T.J.'s tractor letter has its own place, and your old pages and posts are still at their old addresses.

There's no pressure to use any of it. I'm not selling anything; I just wanted to do a little something to give back. If any of it is useful, the code is open source on GitHub (https://github.com/rolln-ai/elf/tree/main/sites/farmtotable), and I'm happy to help refine it, or to host it for you for a year for free, at no cost to you. The other sites in the series are at https://elf.rolln.ai/.

Haydn

*[Attached: the two X cards as JPEGs, "Colorado Farm to Table website, before.jpg" and "Colorado Farm to Table website, after.jpg", from `handoff/farmtotable-x-before.jpg` and `handoff/farmtotable-x-after.jpg`. The side-by-side `handoff/farmtotable-before-after.png` is a spare.]*

---

Notes for Haydn:

- **The Form 990s (your call).** The five Form 990 PDFs linked from coloradofarmtotable.org/about contain contributor names and addresses on Schedule B, or completed e-file signature pages, or both. The preview withholds them. `sites/farmtotable/HANDOFF.md` ("Privacy notice for CFTT") explains this without quoting any value. If you want the email to mention it, one sentence that stays inside the 4 to 6 sentence limit could be: "One thing worth a look: the Form 990 PDFs on your About page include donor names and addresses and e-file signature pages, so you may want to swap in public-inspection copies." Otherwise, tell them separately.
- **Nothing on the preview takes a form.**
  - Donate opens Colorado Gives general giving, and the tractor block opens the tractor campaign.
  - Volunteer leads to the farm's own Volunteer page, whose Apply Here opens ChaffeeVolunteers.org.
  - The newsletter, contact, and board pages link to CFTT's own live pages.
  - Before any move to coloradofarmtotable.org, those need new homes, or the links would point back at the new site. `sites/farmtotable/HANDOFF.md` has the steps.
- **Things only CFTT can settle** are listed in `sites/farmtotable/HANDOFF.md` under "Suggested edits":
  - counts that differ from page to page (8 or nine counties, 2.6 or 2.8 million pounds, 1 in 7 or 1 in 8)
  - the "Massey 856" in T.J.'s letter, while the tractor in the photo is badged International
  - Laurie Kari still named on the volunteer openings page
  - which inbox board applications should go to
  - whether the equipment for sale is still for sale
  - the 2024 impact figures
  - typos such as "CFFT" and "T.J. McDaniels"

Checklist:

- [x] 4 to 6 sentences (6).
- [x] Says there's no pressure, that Haydn isn't selling anything, and that it's a small way to give back.
- [x] Offers to host the site for a year for free, at no cost to them.
- [x] The preview URL is the `*.elf.rolln.ai` host and returns 200.
- [ ] The GitHub link is the `main` tree URL, which returns 200 only after the site merges to `main`. Until then, use https://github.com/rolln-ai/elf/tree/t3/day-20-farmtotable/sites/farmtotable.
- [x] Before and after images are attached, current, and under 1 MB each: the X cards as JPEGs, about 290 and 320 KB. The after card was shot from the live site after the fix-round deploy on Dec 20, 2026.
- [ ] Sent, after Haydn confirms he likes the site.

X post (draft, not posted). Haydn posts it by hand with the two cards, Before first:

```
Colorado Farm to Table has grown vegetables in Salida and donated every harvest to those in need since 1996.

For the 20th day of Elf Days, we used AI to help rebuild their site around their own harvest photos, with clear ways to give, back T.J.'s new tractor, volunteer, and find the farm.

New site: farmtotable.elf.rolln.ai
Old site: coloradofarmtotable.org

Follow along all of the rebuilds: elf.rolln.ai
```

CFTT's site links Facebook and Instagram but no X account, so the post names them without a tag.
