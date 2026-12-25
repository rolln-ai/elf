# Handoff email: Manna Soup Kitchen

Drafted Dec 25, 2026, from `templates/handoff-email.md`. **Not sent.** It waits until Haydn says in the thread that he likes the finished site.

**From:** haydn@rolln.ai. The preview's "About this preview" note offers help at this address.
**To:** director@mannasoupkitchen.com, Marissa Hunt, Co-Executive Director. Manna's site gives it for volunteer, tour, board, and tax-credit questions, more than any other address.
**Cc:** none. (marketing@mannasoupkitchen.com, Joseph Kuzma, Development Director, is the other natural choice.)
**Subject:** A reimagined Manna Soup Kitchen website, yours to use

Hi Manna team,

We reimagined Manna Soup Kitchen's website as part of a December project for Colorado nonprofits, using your own words and photos: https://manna.elf.rolln.ai/

It opens on your take-out window with "Anyone who needs food is welcome." Every service is set like a menu ending in your own words, "no cost," and your hours, address, and phone are one tap away on a phone.

There's no pressure to use any of it. I'm not selling anything; I just wanted to do a little something to give back. If any of it is useful, the code is open source on GitHub (https://github.com/rolln-ai/elf/tree/t3/day-25-manna/sites/manna), and I'm happy to help refine it, or to host it for you for a year for free, at no cost to you. The other sites in the series are at https://elf.rolln.ai/.

Haydn

*[Attached: the two X cards as JPEGs, "Manna Soup Kitchen website, before.jpg" and "Manna Soup Kitchen website, after.jpg", from `handoff/manna-x-before.jpg` and `handoff/manna-x-after.jpg`. The side-by-side `handoff/manna-before-after.png` is a spare.]*

---

Notes for Haydn:

- **The GitHub link** points at the `t3/day-25-manna` branch tree until PR #82 merges; switch it to `https://github.com/rolln-ai/elf/tree/main/sites/manna` after the merge.
- **Nothing on the preview takes a form or a payment.**
  - Donate opens Manna's own giving page; the culinary donation, Amazon wish lists, garden workday signups, merch, and newsletter open Manna's own third-party pages. `scripts/check-destinations.mjs` pins all 11 of those exact URLs and fails the build on anything else.
  - OAuth on `/api/auth` and `/api/callback` stays disabled (`503`) on every demo host, and `/admin/` says the editor is not active. `sites/manna/HANDOFF.md` has the activation and cutover steps.
- **Things only Manna can settle** are in `sites/manna/docs/suggested-edits.md` and the "Suggested edits" section of `sites/manna/HANDOFF.md`, including the dashes in board and staff bios changed for display, and the Christmas Brunch (Dec 25, 2026), left off because its delivery sign-up had no link and its start time differed between the home page (9am) and the calendar (11am).

Checklist:

- [x] 4 to 6 sentences (6).
- [x] Says there's no pressure, that Haydn isn't selling anything, and that it's a small way to give back.
- [x] Offers to host the site for a year for free, at no cost to them.
- [x] The preview URL is the `*.elf.rolln.ai` host and returns 200.
- [x] The GitHub link is the branch tree URL and returns 200 (site not yet on `main`).
- [x] Before and after images are attached, current, and under 1 MB each: the X cards as JPEGs (267 KB before, 238 KB after). The before card was shot from mannasoupkitchen.org on Dec 25, 2026 at about 7:55 AM, and the after card from the live preview after the Fable fix deploy.
- [ ] Sent, after Haydn confirms he likes the site.

X post (draft, not posted). Haydn posts it by hand with the two cards, Before first:

```
Manna Soup Kitchen in Durango serves free take-out meals every weekday, with no ID or proof of need, alongside a resource center, a free food market, and an onsite garden.

For the 25th day of Elf Days, we used AI to help rebuild their site around the take-out window, with every service set like a menu ending in "no cost."

New site: manna.elf.rolln.ai
Old site: mannasoupkitchen.org

Follow along all of the rebuilds: elf.rolln.ai
```

mannasoupkitchen.org links Facebook, Instagram, LinkedIn, and YouTube, but no X account, so the post names them without a tag.
