# Handoff email: Full Circle of Lake County

Draft only. Haydn sends it. Written from `templates/handoff-email.md` on Dec 8, 2026 (America/Denver). Not sent.

**From:** haydn@rolln.ai. The preview's "About this preview" note offers help at this address.
**To:** frc@fullcircleleadville.org. This is the contact address on Full Circle's own Contact page and footer; see `sites/fullcircle/HANDOFF.md`.
**Cc:** none.
**Subject:** A reimagined Full Circle of Lake County website, yours to use

Hi Full Circle team,

We reimagined Full Circle of Lake County's website as part of a December project for Colorado nonprofits, using your own words and photos: https://fullcircle.elf.rolln.ai/

It opens with your vision in English and Spanish, keeps every page and old link working, rebuilds your referral and mentor forms with the same Salesforce fields so they can drop straight in, and puts Get help, Mentor, and Donate at the top of every page.

There's no pressure to use any of it. I'm not selling anything; I just wanted to do a little something to give back. If any of it is useful, the code is open source on GitHub (https://github.com/rolln-ai/elf/tree/main/sites/fullcircle), and I'm happy to help refine it, or to host it for you for a year for free, at no cost to you. The other sites in the series are at https://elf.rolln.ai/.

Haydn

*[Attached: fullcircle-before-after.png. Your current homepage on the left, the rebuild on the right]*

---

Optional P.S., Haydn's call (it would make the email 7 sentences): "P.S. Maira Martinez's email is listed as Mairia@FullCircleLeadville.org on your Staff and Contact pages, so it may be worth checking that mail to it arrives."

Timing: today is Colorado Gives Day. The preview shows Full Circle's own Gives Day note only on Dec 8 (Mountain Time), and nothing here touches Full Circle's live site, Salesforce, or donate flow. Sending after Gives Day avoids landing in a busy inbox.

Checklist:

- [x] 4–6 sentences (6).
- [x] Says there's no pressure, that Haydn isn't selling anything, and that it's a small way to give back.
- [x] Offers to host the site for a year for free, at no cost to them.
- [ ] The preview URL is the `*.elf.rolln.ai` host and returns 200. **Needs the Cloudflare CNAME first:** `fullcircle.elf` → `732b5afdc5391b67.vercel-dns-016.com`, DNS only. Until then the same site is at https://elf-fullcircle-site.vercel.app/.
- [ ] The GitHub link is the folder on `main` and returns 200.
- [x] The before/after image is current and under 1 MB: `handoff/fullcircle-before-after.png`, 1600×568, 244 KB, captured Dec 8, 2026 after the design fix round. Its After label reads `elf-fullcircle-site.vercel.app` because `fullcircle.elf.rolln.ai` had no DNS yet; recapture (`pnpm capture fullcircle after https://fullcircle.elf.rolln.ai/ && pnpm capture fullcircle compare`) once the CNAME is in if the label matters.
- [x] Signed "Haydn". Nothing sent from a thread.

**X post:** drafted in chat only, per BUILD_STANDARD. Posted only after Haydn approves the exact text.
