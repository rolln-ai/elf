# Handoff email: Respite Care

Draft, Dec 13, 2026, from `templates/handoff-email.md`. Not sent. It waits until Haydn confirms in the thread that he likes the finished site.

**From:** haydn@rolln.ai. The preview's "About this preview" note offers help at this address.
**To:** info@respitecareinc.org. This is the general email behind the envelope icon in the header of Respite Care's own site.
**Cc:** none.
**Subject:** A reimagined Respite Care website, yours to use

Hi Respite Care team,

We reimagined Respite Care's website as part of a December project for Colorado nonprofits, using your own words and photos: https://respitecare.elf.rolln.ai/

It opens on one of your kids laughing among the bowling pins and "the gift of time," puts Start as a new family up front, keeps your phone number and Donate one tap away on every page, brings back the Our Team page, and keeps your pages at their old addresses.

There's no pressure to use any of it. I'm not selling anything; I just wanted to do a little something to give back. If any of it is useful, the code is open source on GitHub (https://github.com/rolln-ai/elf/tree/t3/day-12-respitecare/sites/respitecare), and I'm happy to help refine it, or to host it for you for a year for free, at no cost to you. The other sites in the series are at https://elf.rolln.ai/.

Haydn

*[Attached: the two X cards as JPEGs, "Respite Care website, before.jpg" and "Respite Care website, after.jpg", from `handoff/respitecare-x-before.jpg` and `handoff/respitecare-x-after.jpg`. The side-by-side `handoff/respitecare-before-after.png` is a spare.]*

---

Notes for Haydn:

- **Forms don't go anywhere on the preview.** The contact form, the newsletter, and the Google Forms for families and volunteers say the preview takes no forms and link to the org's live pages. Donate and every money, application, or sign-in link go to the real services, pinned to one exact address each. HANDOFF.md says what has to change before any domain switch.
- **Three PDFs weren't in the crawl** (the brochure, the Impact Report, and the Gift Acceptance Policy). Their old addresses redirect to the matching pages for now.
- **Switch the GitHub link to `main` after the PR merges:** https://github.com/rolln-ai/elf/tree/main/sites/respitecare. If the email goes out before the merge, keep the `t3/day-12-respitecare` branch afterward.

Checklist:

- [x] 4 to 6 sentences (6).
- [x] Says there's no pressure, that Haydn isn't selling anything, and that it's a small way to give back.
- [x] Offers to host the site for a year for free, at no cost to them.
- [x] The preview URL is the `*.elf.rolln.ai` host and returns 200.
- [x] The GitHub link is the branch tree URL while the site isn't on `main`, and returns 200.
- [x] Before and after images attached, current, and under 1 MB each: the X cards as JPEGs (259 KB and 307 KB). The After card is from the final deploy on Dec 13, 2026, and the Before card is a fresh first screen of respitecareinc.org taken the same day.
- [ ] Sent, only after Haydn confirms he likes the finished site.

X post (draft, not posted; Haydn posts it by hand with the two cards, Before first):

```
@RespiteCareFTC has given families of children with developmental disabilities the gift of time since 1981.

For the 12th day of Elf Days, we used AI to help rebuild their site around their kids at play, with clear ways to start as a new family, see the care and age groups, volunteer, and give.

New site: respitecare.elf.rolln.ai
Old site: respitecareinc.org

Follow along all of the rebuilds: elf.rolln.ai
```

@RespiteCareFTC is the X account respitecareinc.org links in its footer (crawl: `sites/respitecare/docs/crawl/_links.txt`).
