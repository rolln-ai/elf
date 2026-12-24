# Handoff email: Colorado Therapeutic Riding Center

Drafted Dec 24, 2026, from `templates/handoff-email.md`. **Not sent.** It waits until Haydn says in the thread that he likes the finished site.

**From:** haydn@rolln.ai. The preview's "About this preview" note offers help at this address.
**To:** development@ctrcinc.org, the giving and sponsorship address on ctrcinc.org. (Its contact page is a form; volunteer@ctrcinc.org is the other public address.)
**Cc:** none.
**Subject:** A reimagined Colorado Therapeutic Riding Center website, yours to use

Hi CTRC team,

We reimagined Colorado Therapeutic Riding Center's website as part of a December project for Colorado nonprofits, using your own words and photos: https://ctrc.elf.rolln.ai/

It opens with your own mission line over Dakota's high five with her volunteer, your address and phone sit at the top of every page, and Donate, Volunteer, and Ride with us are one tap away on a phone.

There's no pressure to use any of it. I'm not selling anything; I just wanted to do a little something to give back. If any of it is useful, the code is open source on GitHub (https://github.com/rolln-ai/elf/tree/main/sites/ctrc), and I'm happy to help refine it, or to host it for you for a year for free, at no cost to you. The other sites in the series are at https://elf.rolln.ai/.

Haydn

*[Attached: the two X cards as JPEGs, "Colorado Therapeutic Riding Center website, before.jpg" and "Colorado Therapeutic Riding Center website, after.jpg", from `handoff/ctrc-x-before.jpg` and `handoff/ctrc-x-after.jpg`. The side-by-side `handoff/ctrc-before-after.png` is a spare.]*

---

Notes for Haydn:

- **The GitHub link** points at `main` (the site merged in #79).
- **Nothing on the preview takes a form or a payment.**
  - Donate, Paint the Pony, Planned Giving, the Volunteer Application, and the Volunteer Portal each open CTRC's own NeonCRM pages.
  - Background screening opens Sterling Volunteers, Participant and Instructor-in-Training applications open CTRC's own JotForm pages, and the newsletter opens CTRC's Constant Contact signup.
  - Contact and Careers link to ctrcinc.org on the preview host only; on an `INDEXABLE=1` cutover build, both switch automatically to direct phone and email instructions so neither becomes self-referential.
  - OAuth on `/api/auth` and `/api/callback` stays disabled (`503`) on all demo hosts. `sites/ctrc/HANDOFF.md` ("Own the CMS and auth" and "Cutover to ctrcinc.org") has the steps.
- **Things only CTRC can settle** are in `sites/ctrc/HANDOFF.md` under "Suggested edits":
  - southeast vs. southwest Longmont (`/about/` says southeast, `/contact/` says southwest; the rebuild uses the street address consistently);
  - mission punctuation (missing Oxford comma and hyphens on the home page, extra comma after "and" on `/about/`);
  - the live home page "Ride With Us" typo ("We invite you grab life by the reins and Donate for Roses");
  - broken Avada shortcode and raw image-URL meta descriptions on `/becomeasupporter/` and `/rider/` (fixed here);
  - whether the COVID-19 indoor mask note on `/volunteer-faqs/` is still current;
  - the "PLATNIUM" heading typo on `/horsehero/` (fixed here).

Checklist:

- [x] 4 to 6 sentences (6).
- [x] Says there's no pressure, that Haydn isn't selling anything, and that it's a small way to give back.
- [x] Offers to host the site for a year for free, at no cost to them.
- [x] The preview URL is the `*.elf.rolln.ai` host and returns 200.
- [x] The GitHub link is the `main` tree URL and returns 200 (merged in #79 on Dec 24, 2026).
- [x] Before and after images are attached, current, and under 1 MB each: the X cards as JPEGs (228 KB and 196 KB), both shot from the live sites on Dec 24, 2026, the after card after the fix-round deploy.
- [ ] Sent, after Haydn confirms he likes the site.

X post (draft, not posted). Haydn posts it by hand with the two cards, Before first:

```
Colorado Therapeutic Riding Center in Longmont has served children and adults with disabilities through equine-assisted activities since 1980, on a 39-acre farm with a therapy herd and a retired horse sanctuary.

For the 24th day of Elf Days, we used AI to help rebuild their site around their riders, volunteers, and horses, with clear ways to ride, volunteer, meet the herd, and give.

New site: ctrc.elf.rolln.ai
Old site: ctrcinc.org

Follow along all of the rebuilds: elf.rolln.ai
```

ctrcinc.org links Facebook, Instagram, LinkedIn, YouTube, and TikTok, but no X account, so the post names them without a tag.
