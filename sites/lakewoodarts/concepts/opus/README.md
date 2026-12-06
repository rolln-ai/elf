# Lakewood Arts, Day 6 concept pitches (Opus)

Phase 1 only: concept pitches with rough static hero comps. Nothing here is the site build.

- [Concept C: Look Closely](concept-c/README.md): a search-and-find homepage built from real co-op artists and their work.
- [Concept D: Open Studio](concept-d/README.md): the homepage is a sheet of paper you can paint on, with a toy tool dock for navigation.
- [References](refs/README.md): 10 captured reference sites and what each concept takes from them.

Assets in `assets/` are LAC's own photos and logo, pulled from lakewoodarts.org pages and sitemap image entries at 500px.

## Fact notes for the build

- LAC's About page and its logo both say **established 1988** ("founded in 1988, is Lakewood's oldest art organization"). The brief said 1986, and the comps use 1988.
- The gallery address on /contact is **6501 W. Colfax Ave, CO 80214**. 470 S Allison Pkwy is the Lakewood Cultural Center, where Artist's Choice runs through January 2, 2027.
- Hours come from the site's structured data: Wed and Thu 12 to 6, Fri 12 to 9, Sat and Sun 12 to 5. Phone (303) 980-0625.
- Search and Find appears on the homepage as a call for art in the Acorn Gallery (registration deadline October 30). Its show dates aren't published, so confirm them before stating dates.
- The logo is only available as a 259px JPG. A build needs a vector or a larger file from LAC.

Scripts: `scripts/ref-shots.mjs` (reference scan) and `scripts/shot.mjs` (comp renderer). Run both from the repo root with `node`.
