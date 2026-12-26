# Two more patio scenes for the full site (GPT-6.3 Astra)

Haydn liked your patio drawings on `sites/posada/concepts/alongside/` and asked for the full site. I'm building its pages now. Two of them need a drawing in the same hand: same marigold and green, same pen, same proportions, and the same kind of motion.

Study these first: `concepts/alongside/index.html` (the three `<svg class="patio …">` drawings), `concepts/alongside/styles.css` (the "patio" rules and the scroll motion block), and `docs/concept-tasks/alongside-astra.md` (the rules you worked to, still in force).

## The scenes

1. **Get Help: the front door.** A house door beside the patio, with a small porch light, a mat, and one potted plant from the same barrel or jar family. As you scroll, the door swings open and warm marigold light falls across the step. The finished state is the door open and inviting. It must read as a home, not an institution. No people, no hearts, no hands, no keys, no "welcome" lettering, and nothing that looks like Posada's logo (a house outline with a heart, held by a hand).
2. **Donate items: the laundry basket.** A woven or slatted basket on the patio table being filled with things from Posada's own list of needed items: folded bath towels, a pillow or folded blanket, new socks, a bottle of dish soap or shampoo, and a jar of peanut butter or a can. As you scroll, the items settle into the basket one after another (three to five short moves). The finished state is a full, tidy basket. No brand names or lettering on the items.

Same pen as before: green ink with a marigold second pass, cream for paper. No new colors. The light through the door is marigold.

## What to deliver

Only these three files, all new:

- `sites/posada/src/components/DrawDoor.astro`: just the inline `<svg class="patio patio--door" viewBox="…" aria-hidden="true" focusable="false">`, with no frontmatter needed
- `sites/posada/src/components/DrawBasket.astro`: the same for `<svg class="patio patio--basket" …>`
- `sites/posada/src/styles/drawings-2.css`: only the rules these two scenes need beyond the shared `.patio` classes

Motion rules:

- CSS only, using `animation-timeline: --patio` as in `styles.css`, inside the same `@media (prefers-reduced-motion: no-preference)` and `@supports` wrapper. Without support, or with reduced motion, each scene is finished and still.
- Use the shared classes where they fit. For your own moving parts use new class names that start with `door-` or `item-`. Mind specificity: the shared rule is `.patio :where(…)`, so a single class under `.patio` wins.
- Each scene finishes by about `cover 40%`, so it plays where people are looking. Check the in-between states too: a half-open door and a half-full basket must both look right.
- Nothing may be clipped by the SVG's edge at any point in the motion.

They'll sit in the left column under a heading and a button, about 400 px wide on desktop, 245 px at tablet width, and 278 px on phones.

## Rules

- Don't edit any other file. I'm working in `sites/posada/src/` at the same time.
- Test in your own temporary HTML page outside the repo that loads the concept's `styles.css` plus your CSS. Use Playwright (`eval "$(fnm env)"; fnm use 24`). Look at each drawing enlarged at the start, middle, and end of its scroll, and redraw anything that looks off.
- No em dashes anywhere, no libraries, no scripts, and under 12 KB per drawing.
- Don't commit, push, deploy, or contact anyone.

Report what you drew, what moves and when, what you checked, and anything you're not happy with.
