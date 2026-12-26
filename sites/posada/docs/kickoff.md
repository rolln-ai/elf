# Day 26 kickoff notes (Dec 26, 2026)

## Why Posada

Posada is a real, active 501(c)(3) in Pueblo, incorporated in February 1987, that shelters families and young adults and owns eight affordable housing communities across Pueblo County. Its Wix site leads with a stock hands-in photo, has no "Get help" path for someone who needs housing, buries Volunteer under four donation lists, hides its housing details behind flip cards a keyboard can't open, and uses Donate buttons that fail contrast, while its own photos of the Take Care Fair, staff, families, and homes sit lower down. It moves the series to Pueblo and to housing and homelessness after a mining museum in Colorado Springs, therapeutic riding in Longmont, and a soup kitchen in Durango.

## Calls made overnight

- **Posada was Day 25's first choice** but answered automated requests with a 403 then. On Dec 26 it served plain requests and headless Chrome normally, so the before captures and crawl ran cleanly.
- **People House (Denver)** was the other finalist; its home page uses stock and clip-art images rather than its own photos.
- **The day branch was created in this thread's own worktree** to save about 2.5 GB of disk (54 GB free at start).
- **The crawl** used Playwright, since Wix renders text in tabs and flip cards that a plain fetch misses: `crawl/body/` is the visible text and `crawl/fulltext/` is every page's whole text, including the eight housing communities and the staff and board bios.
- **Photos:** 43 of Posada's own photos are committed at 2400 px max, plus six logo files. Stock photos, flyers, annual report covers, screenshots, and the 18 staff and board headshots are left out (see `photos.md`). The annual report PDFs are linked, not downloaded.
- **Assignments:** each model got its own lead photo, headline, display face, ground color, and first-screen structure (`concept-assignments.md`), following the Days 19 to 25 lesson that a shared brief seeds convergence.
