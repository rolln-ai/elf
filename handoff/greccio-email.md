# Handoff email: Greccio Housing

Drafted Dec 19, 2026, from `templates/handoff-email.md`. **Not sent.** It waits until Haydn says in the thread that he likes the finished site.

**From:** haydn@rolln.ai. The preview's "About this preview" note offers help at this address.
**To:** Info@greccio.org, the general address in greccio.org's footer and contact block.
**Cc:** none.
**Subject:** A reimagined Greccio Housing website, yours to use

Hi Greccio team,

We reimagined Greccio Housing's website as part of a December project for Colorado nonprofits, using your own words and photos: https://greccio.elf.rolln.ai/

It opens with "Stable, safe, and affordable housing" and the number to call to see if you qualify, puts Pay rent, Maintenance, and the habitability request one tap from every page, gives each property its own page with its unit sizes and income limits, and keeps your old pages and reports at their old addresses.

There's no pressure to use any of it. I'm not selling anything; I just wanted to do a little something to give back. If any of it is useful, the code is open source on GitHub (https://github.com/rolln-ai/elf/tree/main/sites/greccio), and I'm happy to help refine it, or to host it for you for a year for free, at no cost to you. The other sites in the series are at https://elf.rolln.ai/.

Haydn

*[Attached: the two X cards as JPEGs, "Greccio Housing website, before.jpg" and "Greccio Housing website, after.jpg", from `handoff/greccio-x-before.jpg` and `handoff/greccio-x-after.jpg`. The side-by-side `handoff/greccio-before-after.png` is a spare.]*

---

Notes for Haydn:

- **Nothing on the preview takes a form.** Donate opens Greccio's Colorado Gives page, and Pay rent and Maintenance open AppFolio's resident sign-in. The newsletter signup and volunteer application are links to Greccio's own live pages. Before any move to greccio.org, those need new homes, or the links would point back at the new site. `sites/greccio/HANDOFF.md` has the steps.
- **Things only Greccio can settle** are in `sites/greccio/HANDOFF.md` under "Suggested edits", among them:
  - which donate platform is current: Colorado Gives on the site, Give Lively in two 2023 newsletters
  - the resident and property counts, which differ from page to page
  - RentCafe.com on the habitability page against AppFolio everywhere else
  - where the winter photo was taken (it came from the Teller County post)
  - Wix leftovers: the Meet the Team template page and slugs like `/copy-of-teller-county`
  - the Enterprise Zone instructions asking for the last four digits of a Social Security number on a check
  - tracking IDs and plain-HTTP short links in the newsletter QR codes, and the audit PDFs' titles

Checklist:

- [x] 4 to 6 sentences (6).
- [x] Says there's no pressure, that Haydn isn't selling anything, and that it's a small way to give back.
- [x] Offers to host the site for a year for free, at no cost to them.
- [x] The preview URL is the `*.elf.rolln.ai` host and returns 200.
- [ ] The GitHub link is the `main` tree URL. It returns 200 only after the site merges to `main`; until then use https://github.com/rolln-ai/elf/tree/t3/day-19-greccio/sites/greccio.
- [x] Before and after images attached, current, and under 1 MB each: the X cards as JPEGs (about 175 and 250 KB), shot from the live sites after the fix-round deploy on Dec 19, 2026.
- [ ] Sent, after Haydn confirms he likes the site.

X post (draft, not posted; Haydn posts it by hand with the two cards, Before first):

```
Greccio Housing has provided safe, stable, and supportive affordable housing in Colorado Springs since 1990, and now in Teller County too.

For the 19th day of Elf Days, we used AI to help rebuild their site around the people who live there, with clear ways to see if you qualify, find a home, pay rent or request maintenance, and give.

New site: greccio.elf.rolln.ai
Old site: greccio.org

Follow along all of the rebuilds: elf.rolln.ai
```

Greccio's site links Facebook, Instagram, LinkedIn, and YouTube, but no X account, so the post names them without a tag.
