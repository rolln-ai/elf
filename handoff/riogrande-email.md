# Handoff email: Rio Grande Headwaters Restoration Project

From `templates/handoff-email.md`. **Draft only, not queued or sent.** It waits until Haydn says in the thread that he likes the finished site.

**From:** haydn@rolln.ai
**To:** Info@RioGrandeHeadwaters.org, the address on the Restoration Project's own site.
**Subject:** A reimagined Rio Grande Headwaters Restoration Project website, yours to use

Hi Daniel and team,

We reimagined the Rio Grande Headwaters Restoration Project website as part of a December project for Colorado nonprofits, using your own words and photos: https://riogrande.elf.rolln.ai/

It opens with your mission and three things a visitor can do (give to flood recovery, ask about a streambank, or volunteer), then shows the damage you repair, how, and a real project for each, and every page keeps its old address.

There's no pressure to use any of it. I'm not selling anything; I just wanted to do a little something to give back. If any of it is useful, the code is open source on GitHub (https://github.com/rolln-ai/elf/tree/t3/day-31-riogrande/sites/riogrande), and I'm happy to help refine it, or to host it for you for a year for free, at no cost to you. The other sites in the series are at https://elf.rolln.ai/.

Haydn

*[Attached: Rio Grande Headwaters Restoration Project website, before.jpg and after.jpg]*

---

Notes for Haydn:

- **Nothing on the preview takes a payment or sends a message.** Donate opens their ColoradoGives page. The newsletter sign-up is an email link for now (there are no forms).
- **Worth mentioning if they reply:** the PDFs (plans and 201 inventory report cards) are hosted by their GoDaddy site, so cancelling GoDaddy would break those links. The 2007 Strategic Plan link already returns "410 Gone." Both are in `sites/riogrande/docs/suggested-edits.md` and the HANDOFF cutover steps.
- **GitHub link:** points at the day branch until the merge. Switch it to `main` after merging.
- **One privacy note for them, sent privately:** it's in the private notes folder as `riogrande-notes-for-the-org.md`, not in this repository. Attach it or paste it below the signature. The history cleanup for the withdrawn photo needs your go-ahead first (see PR #97).

Checklist:

- [x] Says there's no pressure, that Haydn isn't selling anything, and that it's a small way to give back.
- [x] Offers to host the site for a year for free, at no cost to them.
- [ ] The preview URL is the `*.elf.rolln.ai` host and returns 200 (it did at 9:00 MST on December 31; recheck before sending).
- [ ] The GitHub link returns 200 (switch to `main` after the merge, then check).
- [x] Both X cards made from the final preview: `handoff/riogrande-x-before.jpg` and `handoff/riogrande-x-after.jpg`.
- [x] Signed "Haydn". Nothing sent from the thread.
