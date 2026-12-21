# Handoff email: The Matthews House

Drafted Dec 21, 2026, from `templates/handoff-email.md`. **Not sent.** It waits until Haydn says in the thread that he likes the finished site.

**From:** haydn@rolln.ai. The preview's "About this preview" note offers help at this address.
**To:** info@thematthewshouse.org, the address in thematthewshouse.org's footer.
**Cc:** none.
**Subject:** A reimagined The Matthews House website, yours to use

Hi Matthews House team,

We reimagined The Matthews House's website as part of a December project for Colorado nonprofits, using your own words and photos: https://matthewshouse.elf.rolln.ai/

It opens with your own line, "Support for youth, young adults, and families in Northern Colorado," The Landing's 24/7 line is one tap away on every page, and your old pages and posts are still at their old addresses.

There's no pressure to use any of it. I'm not selling anything; I just wanted to do a little something to give back. If any of it is useful, the code is open source on GitHub (https://github.com/rolln-ai/elf/tree/main/sites/matthewshouse), and I'm happy to help refine it, or to host it for you for a year for free, at no cost to you. The other sites in the series are at https://elf.rolln.ai/.

Haydn

*[Attached: the two X cards as JPEGs, "The Matthews House website, before.jpg" and "The Matthews House website, after.jpg", from `handoff/matthewshouse-x-before.jpg` and `handoff/matthewshouse-x-after.jpg`. The side-by-side `handoff/matthewshouse-before-after.png` is a spare.]*

---

Notes for Haydn:

- **The Form 990s (your call).** thematthewshouse.org's footer links "View Our 990" on every page, and its media library holds the 2023 and 2025 public-inspection PDFs. Nobody on this project opened them, and the preview doesn't link, copy, or serve them. `sites/matthewshouse/HANDOFF.md` ("Privacy notice for The Matthews House") asks them to check both files for e-file pages, PINs, and Schedule B names and addresses before linking them again. If you want the email to mention it, one sentence that stays inside the 4 to 6 sentence limit could be: "One thing worth a look: please check the Form 990 PDFs your footer links for e-file signature pages or donor names and addresses before linking them again." Otherwise, tell them separately.
- **Two Google files.** Their site linked a Giving Guide on Google Drive and a Google Sheets resource list. Nobody opened either. HANDOFF.md ("Two Google files to check") suggests they check the sharing settings. The Giving Guide's full address is in `main`'s history (the squash commit of #72, in a guard test that #73 replaced with a made-up address) and in the Day 21 branches; the resource list's address is in the Day 21 branches only.
- **Nothing on the preview takes a form.**
  - Donate opens their Qgiv page, and the open volunteer positions open InitLive.
  - The program referral form (Community Care Link), the contact form, and the newsletter sign-up link to their own live pages.
  - Before any move to thematthewshouse.org, those need new homes, or the links would point back at the new site. HANDOFF.md has the steps.
- **Things only The Matthews House can settle** are listed in HANDOFF.md under "Suggested edits":
  - counts that differ from page to page (1,600 or over 1,800 youth reported homeless, 400+ or 303 young people served, 1,200+ or 835 families);
  - 2004 or 2005 for the founding conversation;
  - "over $250" or "$250 or more" for the tax credit;
  - The House's drop-in hours ("12 am") and The Landing's hours, which differ between /contact/ and /shelter/;
  - `/my-family/`, in their menu but answering 404;
  - andy@thematthewhouse.org, missing an "s", on the Experiential Education Expansion post.

Checklist:

- [x] 4 to 6 sentences (6).
- [x] Says there's no pressure, that Haydn isn't selling anything, and that it's a small way to give back.
- [x] Offers to host the site for a year for free, at no cost to them.
- [x] The preview URL is the `*.elf.rolln.ai` host and returns 200.
- [x] The GitHub link is the `main` tree URL and returns 200 (the site merged Dec 21, 2026).
- [x] Before and after images are attached, current, and under 1 MB each: the X cards as JPEGs, about 470 and 330 KB. Both were shot from the live sites on Dec 21, 2026, the after card after the fix-round deploy.
- [ ] Sent, after Haydn confirms he likes the site.

X post (draft, not posted). Haydn posts it by hand with the two cards, Before first:

```
The Matthews House has worked with youth and families in Fort Collins and Loveland since 2006, and in 2025 it opened The Landing, Northern Colorado's first youth shelter.

For the 21st day of Elf Days, we used AI to help rebuild their site so the shelter line is one tap away on every page, with clear ways to give, volunteer, and refer someone.

New site: matthewshouse.elf.rolln.ai
Old site: thematthewshouse.org

Follow along all of the rebuilds: elf.rolln.ai
```

thematthewshouse.org links Facebook, Instagram, and YouTube but no X account, so the post names them without a tag.
