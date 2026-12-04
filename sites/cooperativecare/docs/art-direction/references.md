# References for Day 4 (Pueblo Cooperative Care Center)

Scanned Dec 4, 2026, from static HTML. Images were not viewed in this pass, so what a photo shows is taken from its caption or alt text. Modals that render only with JavaScript may be missing from these notes. Use these references to aim. Do not copy them.

## Feeding America (feedingamerica.org)

- The holiday stamp sits in a top bar: "2X Match Challenge. Donate before midnight for 2x the meals!", with a countdown and a "Give Today" button.
- The headline is a sentence ("End the Year by Connecting Families to Nourishing Meals") next to a named family photo captioned "Lovato Family, Colorado."
- An inline amount grid ($1,000 down to $25, plus custom) appears on the home page, with nothing pre-selected. Monthly has its own toggle and smaller amounts.
- The per-dollar line "Every $1 provides 20 meals" is in the hero.

**What PCCC takes:** a named photo caption, an inline amount chooser on the page instead of behind a click, and a match line set as one plain sentence near the button. **What it leaves:** the countdown and the urgency bar (the brief rules them out), the six-amount grid, which is too many choices, and any per-dollar claim, because PCCC hasn't published one.

## Second Harvest of Silicon Valley (shfb.org)

- The headline is a statement ("Together we can build a food-secure Silicon Valley") with one lead figure.
- The doors are split by need: Get Food (find food, CalFresh, nutrition) and Give Help (volunteer, donate, start a drive).
- The impact figures are animated counters that render as "0" in static HTML. Anyone with scripts off, and any crawler, sees zeros.

**What PCCC takes:** the doors, split by what the visitor came to do. **What it leaves:** count-up numbers. PCCC's figures are printed in the HTML and never count.

## World Central Kitchen (wck.org)

- The top line is news-like ("FIRST ALERT: ...").
- The page is editorial: big photographs and dated responses, framed by place.
- Impact is one large figure followed by a quote from a person.

**What PCCC takes:** a big figure followed by PCCC's own words ("Each service represents more than a number..."). **What it leaves:** sliders and the alert bar.

## Care and Share Food Bank (careandshare.org)

- The page markup holds a popup block with a CLOSE control and a Colorado Gives Day image. Whether it opens on load couldn't be confirmed from static HTML.
- The story is one named child, Xander, in his own words: "And that heaviness is love."
- The impact line is per-dollar: "Just $2 provides 5 meals."

**What PCCC takes:** one named person in their own words, used only where PCCC has published one. **What it leaves:** any modal on load. PCCC's current site opens a cookie modal. The rebuild opens nothing.

## GiveDirectly (givedirectly.org)

- The inline card has a once/monthly toggle and three amounts plus Other. The button repeats the choice: "Give $60 monthly."
- Monthly and the middle amount appear to be pre-selected.
- Named recipients appear with short quotes and a bold outcome line.
- The donate page returned 403 and wasn't read.

**What PCCC takes:** the whole give-card pattern. Monthly is the default, $25, **$50** and $100 plus Other are offered with the middle amount chosen, and the button label repeats the choice ("Give $50 monthly"). This is the give section on the home page and on /give/.

## Humans of New York (humansofnewyork.com)

- The site now redirects to brandonstanton.com. It wasn't followed in this pass.
- The known pattern is one face, one long caption in the person's own words, and no headline over it.

**What PCCC takes:** nothing yet. PCCC hasn't published a client in their own words. If PCCC sends one, with the person's consent, the story block on the home page is where it goes, as one photo and one caption.

## Summary for the build

| Pattern | Source | Where on the PCCC site |
| --- | --- | --- |
| Inline give card, monthly default, middle amount chosen, label repeats the choice | GiveDirectly, Feeding America | Home give field, /give/ |
| Doors by intent (help, give, volunteer) | Second Harvest | Home, under the hero |
| One big figure, then the org's own sentence | WCK | Home impact section |
| Named photo caption | Feeding America | Hero photo credit |
| Match as one sentence near the button (only if confirmed) | Feeding America | Give card |
| No modal on load, no counters, no countdown | Care and Share, Second Harvest (both counter-examples) | Everywhere |
