# Handoff email: Poudre Wilderness Volunteers

Drafted Dec 27, 2026, from `templates/handoff-email.md`. **Sent Dec 28, 2026** from haydn@rolln.ai at Haydn's request in the thread, with both cards attached.

**From:** haydn@rolln.ai.
**To:** poudrewildernessvolunteers@gmail.com, the contact address in the structured data on PWV's own contact page (https://pwv.org/contact-us). It is written there as "at gmail.com" and isn't in the visible text.
**Subject:** A reimagined PWV website, yours to use

Hi PWV team,

We reimagined PWV's website as part of a December project for Colorado nonprofits, using your own words and photos: https://pwv.elf.rolln.ai/

It opens with "Hike and ride with a purpose," then goes straight to volunteering, finding a trail, or donating, and all 62 trail descriptions are now pages that work on a phone.

There's no pressure to use any of it. I'm not selling anything; I just wanted to do a little something to give back. If any of it is useful, the code is open source on GitHub (https://github.com/rolln-ai/elf/tree/main/sites/pwv), and I'm happy to help refine it, or to host it for you for a year for free, at no cost to you. The other sites in the series are at https://elf.rolln.ai/.

Two things on your current site you may want to fix either way: the Brown's Shoe Fit link on Our Sponsors now leads to an unrelated site, and the photo on the 2021 "PWV's New Chair Looking Ahead" post shows children's names on their name tags.

Haydn

---

Notes for Haydn:

- **The GitHub link** points at `main` and works (PR #87 merged Dec 27, 2026).
- **Nothing on the preview takes a payment or sends a message.** Donate opens PWV's own Colorado Gives page.
- **Things only PWV can settle** are in `sites/pwv/docs/suggested-edits.md`, starting with trail rules that differ between its tables and PDFs.

Checklist:

- [x] Says there's no pressure, that Haydn isn't selling anything, and that it's a small way to give back.
- [x] Offers to host the site for a year for free, at no cost to them.
- [x] The preview URL is the `*.elf.rolln.ai` host and returns 200.
- [x] The GitHub link returns 200 (checked after the merge).
- [x] Sent Dec 28, 2026 over Gmail SMTP. Confirmed in Sent with both attachments, and the Gmail draft was deleted.

X post (draft, not posted). Haydn posts it by hand with `handoff/pwv-x-before.jpg` and `handoff/pwv-x-after.jpg`, Before first:

```
Poudre Wilderness Volunteers patrols and restores trails west of Fort Collins, with no paid staff.

For the 27th day of Elf Days, we used AI to help rebuild their site around what people come to do: volunteer, find a trail, or donate. 62 trail PDFs are now pages that work on a phone.

New site: pwv.elf.rolln.ai
Old site: pwv.org

Follow along all of the rebuilds: elf.rolln.ai
```
