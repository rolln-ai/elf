# References for Day 5 (Ensight Skills Center)

Scanned Dec 5, 2026. Firecrawl is not installed on this machine, so the scan used headless Chrome (Playwright) at 1440×900 and 390×844 (`scripts/ref-shots.mjs`). Screenshots were taken locally and are not committed, because several are mostly cookie banners. Perkins, Mencap, and One Medical returned bot walls and were dropped. The aim was sites that serve people with low vision, or that lead with people and large type, without looking like a SaaS health template.

## Vision Australia (visionaustralia.org)

- A child on a swing fills the first screen. The headline sits in a solid navy panel at the left edge, not over her face, with a yellow highlight behind each line of the headline.
- Four plain door cards sit under the photo: find services, technology, refer a patient, how you can support.
- The yellow highlight is a sight-loss move: it raises contrast the way a highlighter does on paper.

**What Ensight takes:** the yellow mark under the words, and a "refer a patient" door beside "get services". **What it leaves:** the headline panel overlapping the photo. Ensight's type sits beside the photo, never on it.

## RNIB (rnib.org.uk)

- "Switch colour mode" sits in the header, and a black, white, and magenta palette is used at very high contrast.
- Wordmark-led, with a strapline ("See differently") under it.

**What Ensight takes:** black and white at full contrast as the base, and one loud colour used only to point. **What it leaves:** the colour-mode switch. A site built at AAA contrast with a strong focus ring does not need a widget, and the old site's contrast and text-size widget goes (see inventory).

## Maggie's (maggies.org)

- Two real people in a warm room fill the first view, then two plain action cards: "Find a centre" and "Arrange a call".
- The cards say what happens next in one sentence each.

**What Ensight takes:** people first, then doors that say what happens next. **What it leaves:** the big "WELCOME" set over faces.

## Be My Eyes (bemyeyes.com)

- Headline in a white card on the left, and on the right one photo of a woman with a white cane, in its own frame.

**What Ensight takes:** a framed photo beside the words, so the type never fights the photo. **What it leaves:** the app-store chrome.

## Lighthouse Guild (lighthouseguild.org)

- "Empowering Vision. Transforming Lives." with a purple Donate button and purple panels.

**What Ensight leaves:** all of it. Purple panels and an "Empowering ... Transforming ..." headline are the generic low-vision-nonprofit look this rebuild avoids. Ensight's own logo is black, yellow, and white.

## LightHouse for the Blind San Francisco (lighthouse-sf.org)

- Orange pill buttons in a black header ("Begin Your Journey", "Donate Now", "Contact Us") above a dark hero.

**What Ensight takes:** three named actions in the header, each a full button. **What it leaves:** the dark, empty first view.

## Guide Dogs UK (guidedogs.org.uk)

- A seasonal ask ("Sponsor a Puppy this Christmas") in a navy panel beside a photo, then a plain statement of who they are.

**What Ensight takes:** a dated, honest seasonal ask (Ensight's own year-end appeal) beside a photo. **What it leaves:** a slider.

## NHS and GOV.UK (nhs.uk, gov.uk)

- Body text at 19px, bold focus states (a yellow fill under black text), link underlines everywhere, and short sentences.

**What Ensight takes:** the focus style (yellow fill, black underline), 19px or larger body text, underlined links, and no grey body copy.

## Parsley Health (parsleyhealth.com)

- A large, calm portrait at full height beside a serif headline and two buttons.

**What Ensight takes:** the photo can be big. **What it leaves:** the wellness-clinic pastel and the thin serif, which is hard to read with low vision.

## Sightsavers, Scope, APH (sightsavers.org, scope.org.uk, aph.org)

- All three open with cookie or location modals over the first screen. APH's first screen is a close-up of a braille device.

**What Ensight leaves:** any modal or overlay on load, and a product as the hero.

## The low-vision clinic itself

The strongest reference is not a website. Two everyday low-vision aids drive the concept:

- **The typoscope** (reading window): a matte black card with a slot cut in it. It hides the glare around a line of print so the eye can find it. On the site it becomes the black frame around Ensight's photos.
- **The yellow reading guide:** a yellow strip laid under a line of text to hold the eye on that line. On the site it becomes the underline under the key words of a headline.

Both are common, low-tech low-vision aids (Ensight's own posts talk about high-contrast tools and reading aids), and both are already in Ensight's logo colours. The site does not claim Ensight uses these two in particular.
