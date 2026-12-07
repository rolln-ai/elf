# Design review

Round 1 (Opus 5.5 AI-slop and design review, run by the manager) is pending on the first full preview, deploy `dpl_DTYSewpHxJnN2wewigHsHeXyEgxx` at https://lyg.elf.rolln.ai/. Findings and fixes will be listed here.

## Builder's own pass before review

- All six job panels showed at once because `.job-panel { display: grid }` beat the `hidden` attribute. Fixed with `[hidden] { display: none !important }`, and the interaction test now checks the computed display.
- "CHICKENS" broke onto two lines in the six-tile row. The tile title size now fits it at 320 and 1440.
- LYG's horticultural therapy story used a cartoon from another artist, and the phytonutrients story used an iStock photo. Both images are removed from the site.
- Inline `--cols` on card grids beat the phone breakpoints. Grids now cap columns through `--c`.
