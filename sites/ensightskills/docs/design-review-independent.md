# Independent design review: Ensight Skills Center (Elf Days, Day 5)

Dec 5, 2026. Reviewer: Claude Fable 5.2, independent of the builder. Visual review only. No code or design was changed.

Reviewed: branch head `6a47b7b`, production deploy `dpl_9PGPx2MJNn83nDhJUuNZfbbGoGFB`, demo https://ensightskills.elf.rolln.ai/, draft PR https://github.com/rolln-ai/elf/pull/29.

## Verdict

**Ship after fixes.** The Reading Window direction is right for this organization and is carried through with discipline. It should be kept as it is. Five things break standing rules or are plainly visible defects, and they are all small, contained fixes (one CSS line, one component, one spacing pass, and two card groups). Nothing here calls for a new direction.

## How this was captured (please read)

- At the start of the review the live demo answered `curl` (pinned to Vercel's IP) with 200. I saved the live Home HTML at that point.
- Automated Chrome, both headless and a regular window, was stopped by the Vercel Security Checkpoint ("Failed to verify your browser, Code 21"). After those attempts the checkpoint also began returning 403 to plain `curl` from this Mac (public IP `184.96.194.55`). I did not try to get past it and did not touch the project's firewall settings.
- I then built commit `6a47b7b` locally with `pnpm install --frozen-lockfile && pnpm build` and served `.vercel/output/static`. The built `index.html` is byte-identical to the Home HTML I saved from the live site (57,236 bytes, no diff), and it references the same hashed CSS and image files. All screenshots below come from that build.
- Widths: 1440×900 and 390×844 for 13 pages, plus 768 and 1100 for Home and Donate. I waited for `document.fonts.ready`, scrolled each page to load lazy images, and waited for every image to finish. Both Atkinson faces loaded, no image was broken, and no page scrolled sideways at any width.
- Pages: Home, Programs, Get services, Donate, Volunteer, About, Team members, Supporters, Patients and families, Contact, Blog, and two posts.
- **Not verified, because they need the live host:** the PayPal card on Donate (the iframe was an empty white box in my capture), click-to-play on the video, and the 404 page. Someone with a normal browser should look at those three on the live demo.
- For the manager: this Mac may stay challenged for a while. If agents need to keep testing this host, the project needs the same dev-box bypass rule the other projects have, with the current IP.

Evidence is in [captures/independent-review](captures/independent-review/).

## Must fix (ranked)

### 1. Giving ladder: "$100" and "$250" break onto two lines

On Home and on Donate, at every width, the last two amounts render as "$10" over "0" and "$25" over "0". This is the most visible defect on the site, and it sits on the money path. See [giving-ladder-1440.jpg](captures/independent-review/giving-ladder-1440.jpg).

Cause: `src/styles/global.css` line 218 sets the amount column to `6ch`, and that `ch` is measured in the 20px body face, while the amount is set in 2rem Mono. Fix: `white-space: nowrap` on `.ladder__amt`, and size the first column to its content (`max-content` or `auto`) instead of `6ch`. Check "$2,500" too if it ever joins the ladder.

While there: the "Give $25" label is underlined text. The whole row is a link, which is good, but a small yellow pill for "Give $25" would make each rung read as a button at rest, not only on hover.

### 2. Video: the play button sits on faces

Standing rule: overlays never cover faces. At 1440 the yellow "Play the video" pill touches the nose and mouth of the woman on the left. At 390 the pill wraps to two lines and sits between the two women, overlapping both. See [video-1440.jpg](captures/independent-review/video-1440.jpg).

Fix: anchor the pill to the bottom-left corner of the poster, or move it onto the caption bar under the poster (next to "Ensight Skills Center and Curtis Strong Center Video"). Add `white-space: nowrap` to its label. The poster frame also crops the left face at the edge; if another frame of the video shows both faces whole, use it.

### 3. Video: make it larger

Standing rule: the org's own video is prominent. At 1440 the poster is 645px wide in a 1,224px container, so it reads as a thumbnail beside a text block. At 390 it is 338×190. The art direction also promised a typoscope frame here and the poster has none (the black section swallows it).

Fix: give the poster 7 or 8 of 12 columns at desktop, or run it full container width with the title and buttons beneath. Give it a white or yellow 3px edge so the reading-window frame is visible on black.

### 4. Phone hero: get all three hero buttons into the first 390×844 view

Measured at 390×844: Get services ends at y=826 and is fully visible. Volunteer and Donate run from y=838 to y=894, so they are cut by 50px. Header Volunteer and Donate are in view, so the standing rule is already met. Do not remove or hide the header Volunteer.

The page needs about 60px back. This recipe gets about 66px without shrinking the type, touching the photo crop, or covering a face:

| Change | Saves |
| --- | --- |
| Hero caption on one line under 640px. "Ensight and Curtis Strong Center staff and supporters" wraps to two lines at 390. Shorten it on phones to "Ensight and Curtis Strong Center staff", or drop the yellow bold on phones so it fits. | about 23px |
| Hero buttons 48px tall on phones, to match the header buttons (they are 56px now). | 16px |
| Gap from photo frame to kicker from 31px to 20px, and lede to buttons from 25px to 16px. | about 20px |
| Preview strip padding from 42px tall to 34px. | 8px |

That puts the bottom of Volunteer and Donate at about y=828, with 16px to spare. If more room is wanted, fold the kicker into the frame caption on phones (another 32px). Do not put three buttons on one 358px row; the labels would be crowded.

### 5. Cards that are not CTAs: Volunteer roles and "Ways you can give"

Standing rule: cards are obvious CTAs on a consistent grid, and media rows carry an image or brand tile.

- **Volunteer** ([volunteer-1440-sheet.jpg](captures/independent-review/volunteer-1440-sheet.jpg)): five bordered role cards with no link, no button, and no image. The only action is one band at the bottom. The fifth card sits alone under its own "Operations support" kicker and leaves a hole in the grid. This is the page the Volunteer button in every header leads to, so it should be the strongest of the inner pages. Fix: give each role a button ("Ask about driving", "Ask about mentoring", and so on, as `tel:` or `mailto:` with a subject line), put all five on one grid with the group name as a small label inside the card, and fill the sixth cell with the contact card.
- **Donate, "Ways you can give"**: six bordered boxes with no action. Either give each one a button ("Call about planned giving", "Email about in-kind gifts") or restyle them as a plain two-column list with rules so they stop looking like dead cards.

## Nice to have (ranked)

6. **Blog rows all show the same brand tile.** Ten identical black tiles on Blog and three on Home ([blog-1440-sheet.jpg](captures/independent-review/blog-1440-sheet.jpg)). The posts have their own pictures in the body (the year-end post has four), but `PostRow.astro` only looks at a frontmatter `image`, which is empty. Pull the first body image into `image` at build time. The tile then becomes the fallback it was meant to be. This is the closest the site comes to looking templated, so it is first in this list.
7. **Widths from about 760 to 1100: the stacked hero pushes the words below the fold.** At 1100×900 the photo fills the first view and the h1 starts at the bottom edge, with hero buttons at y=1094 ([home-1100-first.jpg](captures/independent-review/home-1100-first.jpg)). The header CTAs keep the rule satisfied, but the hero no longer reads as one composition on a small laptop or a landscape tablet. Keep the two-column hero down to about 900px, or cap the stacked photo at roughly 45vh.
8. **Phone numbers break in the middle.** The Denver number wraps as "303-" and "757-4500" in the footer at 1440 and in the Denver sign at 390. The post sidebar breaks "970-407-" and "9999". Add `white-space: nowrap` to `tel:` links.
9. **Fort Collins sign has dead space.** At 1440 the 1101 panel stretches to match the two panels beside it and leaves about 120px of empty black under "Map and directions". Pin the map link to the bottom as a yellow button, or let the hours take the room as a small day-by-day table.
10. **Inner heroes with an empty right half.** Programs, Team members, Contact, and Blog have a text-only hero at 1440. Programs has six good photos lower on the page; put one (the exam or the video magnifier) in the hero so the page leads with a person like Home, Get services, Donate, Volunteer, and About do.
11. **Body column jumps sideways.** On About and Programs the intro text starts about 290px to the right of the hero text above it and the cards below it. Align it to the same left edge, or centre it on purpose with a wider measure.
12. **Brand tile overuse elsewhere.** About's "More about Ensight" grid is four tiles out of six, and three team members without photos get a full-height black tile each (430px tall on a phone). Use a shorter tile ratio for no-photo people, or set those three as a compact list under the photo grid. On phones, a two-up team grid would cut that page from 9,790px to roughly half.
13. **Impact on phones.** The six figures stack in one column, about 1,100px of scroll at 48px figures. Two columns of three would be bigger in feel and half the height. At 1440 the grid stops short of the right edge of the container; let it fill the width and take the figures to the full 96px the type scale allows.
14. **Card labels.** Home cards use specific labels ("About assessments"). The same cards on Get services say "Learn more" five times. Use the specific labels in both places.
15. **Post typography.** In the year-end post, section heads such as "What Your Giving Has Built" and the first FAQ questions are bold body-size lines, while later FAQ questions are large h2s. This comes from the source markup. Mapping the bold-only paragraphs to h3 would make long posts easier to scan.
16. **Home is long on a phone.** 16,440px, about 19 screens. The six program cards take about 3,000px of that. A compact phone card (photo at left, about 120px, text at right) would keep every card and its button while cutting the scroll.
17. **Quote caption.** "On reading with a video magnifier also know as a CCTV." If "know" is Ensight's own typo, leave it or ask them. If it came in during the build, correct it to "known".

## Slop audit (BUILD_STANDARD banned patterns)

| Pattern | Finding |
| --- | --- |
| Purple, blue, or indigo gradients; glowing blobs | None. No gradients at all. The only indigo on the site is inside Ensight's own social graphics in a blog post, which is their content. |
| Glassmorphism | None. No blur, no translucency, no shadows. |
| Centered hero, three icon cards, CTA band | No. The hero is a two-column photo composition, and the cards are six photo cards with real destinations. |
| Emoji or checkmark bullets | None. |
| Inter or system-only type | No. Atkinson Hyperlegible Next and Mono, self-hosted, both confirmed loaded. Not condensed. |
| Sparkles, stars, floating orbs | None. |
| "Empower, Unlock, Seamless, Elevate" copy; em-dash-heavy invented prose | Pass. "Empower" appears only in Ensight's own mission statement and logo tagline. Headlines are Ensight's words ("We are here to help!", "Interested in volunteering?"). |
| Default shadcn or Tailwind SaaS chrome | No. 3px ink rules, black frames, and signage panels are specific to this build. |
| Fake testimonials or stats; abstract 3D art | None. Quotes and figures are sourced to Ensight, and the impact section links its source. |
| Unrelated motion | None seen. |

**Slop findings:** none that fail the audit. The one thing that edges toward template feel is the repeated brand tile (items 6 and 12). Fixing item 6 removes most of it.

**Variety:** black, yellow, Mono figures, and address signage read nothing like Day 4's navy and teal. I did not re-capture Days 1 to 3 for a side-by-side.

## What already works (please do not undo)

- **Home hero at 1440.** One connected composition: kicker, three-line headline, yellow strip under "can help.", Ensight's own lede, three buttons, and the phone number, beside the team photo in its black frame. Every face is clear and nothing is laid over the photo. Volunteer, Get services, and Donate are in the header and in the hero. See [home-1440-first.jpg](captures/independent-review/home-1440-first.jpg).
- **Home hero at 390.** Photo first with all seven faces whole, a two-row header with Volunteer and Donate in the first view, and Get services leading the hero. Keep the two-row header. See [home-390-first.jpg](captures/independent-review/home-390-first.jpg).
- **Home hero at 768.** Photo, headline, lede, three buttons, and phone number all fit one screen.
- **Colour.** Logo black, logo yellow, and white, with stone and the pale yellow wash used sparingly. Yellow is never text on white. Contrast is very high everywhere.
- **Type.** 20px body (19px on phones), nothing under 15px anywhere, and the Mono voice for kickers, figures, and phone numbers gives the site a character of its own. Slashed zeros in phone numbers suit a low-vision audience.
- **Typoscope frames and captions.** Consistent on every photo, with the caption on the frame and never on the image.
- **Reading-guide underline.** One phrase per page headline, never more.
- **1101 sign and the office panels.** Big yellow house number, hours with today's status, phone in Mono, and a map link. Used on Home, Get services, and Contact. This is the best single element on the site.
- **Impact section.** Black field, six yellow Mono figures, a plain label under each, a closing line in Ensight's words, and a linked source. Confident at 1440.
- **Quotes.** One large lead quote with a client photo and five shorter ones behind yellow rules. Real words, no invented names.
- **Program cards.** Consistent three-column grid at 1440 and one column at 390, each with a photo or tile, Ensight's one-line description, and a visible button.
- **Team page.** Leads with real faces in consistent frames.
- **Get services.** Front-desk photo, three numbered steps, and a separate yellow panel for eye care teams with the referral form.
- **Tap targets.** Header and hero buttons are 48px or taller at every width.

## Ranked list, short form

Must fix:

1. Giving ladder amounts wrap ("$10 / 0", "$25 / 0") on Home and Donate.
2. Video play button covers faces at 1440 and 390, and wraps on phones.
3. Video poster is too small and has no visible frame.
4. Phone hero is 50px short of showing Volunteer and Donate in the first 390×844 view (recipe above, header Volunteer stays).
5. Volunteer role cards and Donate "Ways you can give" cards have no CTA and no image or tile.

Nice to have:

6. Blog rows repeat one brand tile; use each post's own first image.
7. Stacked hero at 760 to 1100 pushes the headline below the fold.
8. Phone numbers break mid-number.
9. Dead space in the Fort Collins sign at desktop.
10. Text-only heroes on Programs, Team members, Contact, and Blog.
11. Intro text column misaligned on About and Programs.
12. Brand tile overuse on About and Team members.
13. Impact figures: two-up on phones, full width at desktop.
14. "Learn more" labels on Get services cards.
15. Post subheads set as bold paragraphs.
16. Home length on phones.
17. "also know as a CCTV" caption wording.

Verify on the live host: PayPal card on Donate, video click-to-play, and the 404 page.
