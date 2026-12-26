# Handoff email: Posada

Drafted Dec 26, 2026, from `templates/handoff-email.md`. **Not sent.** It waits until Haydn says in the thread to send it.

**From:** haydn@rolln.ai. The preview's "About this preview" note offers help at this address.
**To:** Lili.Avalos@posadapueblo.org, Lili Avalos, Development Director. It's the only email address on Posada's site, given there for tax credit questions.
**Cc:** none.
**Subject:** A reimagined Posada website, yours to use

Hi Lili and the Posada team,

We reimagined Posada's website as part of a December project for Colorado nonprofits, using your own words and photos: https://posada.elf.rolln.ai/

It opens with "We walk alongside individuals and families across Pueblo County," then goes straight to what people come for: calling about housing, giving, or volunteering.

There's no pressure to use any of it. I'm not selling anything; I just wanted to do a little something to give back. If any of it is useful, the code is open source on GitHub (https://github.com/rolln-ai/elf/tree/main/sites/posada), and I'm happy to help refine it, or to host it for you for a year for free, at no cost to you. The other sites in the series are at https://elf.rolln.ai/.

Haydn

*[Attached: the two X cards as JPEGs, "Posada website, before.jpg" and "Posada website, after.jpg", from `handoff/posada-x-before.jpg` and `handoff/posada-x-after.jpg`. The side-by-side `handoff/posada-before-after.png` is a spare.]*

---

Notes for Haydn:

- **The GitHub link** points at `main` (PR #85 merged Dec 26, 2026).
- **Nothing on the preview takes a payment or sends a message.**
  - Donate opens Posada's own Colorado Gives page, and the Back-to-School registry opens Posada's own Walmart page.
  - The message form says it sends nothing on the preview.
  - `/admin/` says the editor is not active, and sign-in is switched off. `sites/posada/HANDOFF.md` has the launch steps.
- **Things only Posada can settle** are in `sites/posada/docs/suggested-edits.md`. The first three matter most:
  - The footer says the office is open 9 a.m. to 1 p.m., and the donate page says 8:00 a.m. to 4:00 p.m.
  - "1,1970 nights of hotel stays" has an extra digit or comma, so the rebuild leaves the number out.
  - Three of the four Housing tabs carry text from the Services page.
- **If Posada wants to use the site,** ask them to confirm they have permission for each photo that shows a guest's or a child's face. All the photos came from Posada's own site.

Checklist:

- [x] 4 to 6 sentences (6).
- [x] Says there's no pressure, that Haydn isn't selling anything, and that it's a small way to give back.
- [x] Offers to host the site for a year for free, at no cost to them.
- [x] The preview URL is the `*.elf.rolln.ai` host and returns 200.
- [x] The GitHub link is the `main` tree URL and returns 200 (checked after the merge).
- [x] Before and after images are attached, current, and under 1 MB each: the X cards as JPEGs (199 KB before, 247 KB after), both made on Dec 26, 2026. The only change deployed since is the GitHub link in the preview note at the bottom of each page.
- [ ] Sent, after Haydn says to send it.

X post (draft, not posted). Haydn posts it by hand with the two cards, Before first:

```
Posada has helped people without housing in Pueblo since 1987.

For the 26th day of Elf Days, we used AI to help rebuild their site around what people come to do, with clear ways to get help, find housing, donate, and volunteer.

New site: posada.elf.rolln.ai
Old site: posadapueblo.org

Follow along all of the rebuilds: elf.rolln.ai
```

posadapueblo.org links Facebook but no X account, so the post names Posada without a tag.
