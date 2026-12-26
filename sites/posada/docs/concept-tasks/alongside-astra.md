# Alongside: illustration and motion pass (GPT-6.3 Astra)

You are the illustrator and motion designer on a page that is already built. Its structure works and stays. Your job is to give it charm.

**The page:** `sites/posada/concepts/alongside/` (plain HTML, CSS, and a small script). Posada is a Pueblo, Colorado nonprofit that provides housing and support to people without homes. Look at `screens/*.png` first, then read `index.html`, `styles.css`, and `README.md`. Facts and voice are in `sites/posada/docs/brief.md`. What each photo shows, and what to be careful with, is in `sites/posada/docs/photos.md`.

## What Haydn asked for, in his words

> "give it a little more animatin/illustration flare. And the header looks like christmas, so maybe givee a fun underline animation instead of the color change 'indicusual and families'"

## 1. The headline

- "individuals and families" is rust italic next to green type, and it reads as Christmas. Make the whole headline green. Keep the italic.
- Give that phrase a fun, hand-drawn underline that draws itself once when the page opens. It should have personality: a real pen gesture with some weight change, not a plain wave or a CSS border.
- No red, rust, or terracotta for the underline, and nothing else that brings the Christmas pairing back to the first screen. Posada's own logo is green and terracotta, and it stays as it is.
- The phrase must stay on one line at every width from 320 px up, so the underline always fits it. It must not touch the descenders in a messy way or collide with the line below.

## 2. Illustration

- One drawn language, used in **three or four places at real size**, not a sprinkle of small icons. The headline's underline should be the first mark of that same hand, so the page feels drawn by one person.
- The idea has to come from Posada: "We walk alongside," the people they serve, their actual buildings (photos in `docs/photos/`), coats, haircuts, backpacks, or the fair in the park. Choose one idea and commit to it. Say in one sentence what it is.
- Put it where the page has room now. On desktop, the left column is empty under Our Communities, Volunteer, and Contact, and the seam before the footer is bare. Drawings can cross a section edge or stand on a rule. They can't push the page's content down much, cover text, or shrink any photo or button.
- Draw it as SVG by hand, with confident shapes and believable proportions. Bad anatomy, wobbly buildings, and clip-art hands are worse than no drawing. If you draw a real building, look at its photo and get the roofline, windows, and trees right.
- Draw people with dignity: ordinary neighbors, never a stereotype of homelessness, and no sad faces. Don't trace or caricature the people in the photos.
- Don't use hearts, doves, house-in-hand icons, stars, sparkles, confetti, blobs, or squiggle backgrounds. The dove photos are a memorial.

## 3. Motion

- Only the underline moves on load. Everything else is tied to scroll, and should mean something (people walking in step, for example). The photo rows already close ranks on scroll. Keep that, and make the new motion feel related.
- Nothing loops, bounces for attention, or parallaxes. No button lifts, no fade-up on every section, and no smooth scrolling.
- Text, photos, and buttons are never hidden, delayed, or moved by an animation. The three choices on the first screen are usable at once.
- With `prefers-reduced-motion: reduce`, with no JavaScript, or in a browser without scroll timelines, every drawing appears finished and still.

Haydn has rejected pages for piling up motifs ("messy and ai sloppy") and also for having none ("plain and boring"). The target is one idea, drawn well, at a size people notice.

## Rules

- Edit only files inside `sites/posada/concepts/alongside/`. Keep every word of copy, link, `id`, heading, and `data-topic`. Don't add copy.
- No libraries, no CDN, and no inline `<script>` or inline event handlers (the security policy blocks them). SVG can be inline or in `assets/`. Keep the added weight under 80 KB.
- Drawings are decorative: `aria-hidden="true"` and `focusable="false"` on inline SVG, or empty `alt`.
- Add colors as named tokens in `:root`. If the underline needs a new color, one is enough.
- Keep text contrast at WCAG AA or better. No sideways scroll, and no layout shift.
- Never use em dashes, in code comments either.
- Don't commit, push, deploy, or contact anyone. I'll review, test, and publish.

## Check your work by looking at it

Haydn reviews in a pane about **750 px wide**, so 758 px matters as much as desktop and phone. Use Playwright (`eval "$(fnm env)"; fnm use 24`) and look at screenshots at 390, 758, and 1440 px: the first screen before, during, and after the underline draws, and each drawing at the start, middle, and end of its scroll. Also check 320, 1024, and 1920 px for overflow, and check reduced motion. Look at each drawing enlarged and redraw anything that looks off. Keep temporary scripts and screenshots out of the repo, and don't update `screens/`.

## Report back

The idea in one sentence, what you drew and where, what moves and when, which files changed, what you checked, and anything you're not happy with.
