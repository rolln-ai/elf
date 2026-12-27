# Day 27 kickoff notes (Dec 27, 2026)

## Why Poudre Wilderness Volunteers

Poudre Wilderness Volunteers is a real, active 501(c)(3) in Fort Collins with no paid staff, whose 300-odd members have served as volunteer wilderness rangers for the Forest Service's Canyon Lakes Ranger District for 30 years. Its Joomla site opens with a logo strip, a screen-tall donate graphic, and a badge stamped over a photo collage, hides the way to join under a "Learn more" button and a `/gi9/` menu (the old `/join` address returns 403), and locks its trail information in 63 PDFs, while its own photos of patrols, riders, trail crews, and Kids in Nature sit on inner pages. It moves the series to Fort Collins and to conservation and the outdoors after therapeutic riding in Longmont, a soup kitchen in Durango, and housing in Pueblo, and recruitment for new members opens next week.

## Calls made overnight

- **Candidates screened:** People House (Denver) again used stock and clip-art images; Ralston House and other child-advocacy sites lean on stock photos of children; Eagle Valley Humane Society repeats Day 9's cause; Growing Home turned out to be in Chicago. PWV had the clearest gap between strong photos and a weak site.
- **The day branch was created in this thread's own worktree** (55 GB free at start, above the 30 GB pruning threshold).
- **Crawl:** Playwright, 153 pages. Board-meeting event pages, iCal downloads, calendar views, and the members area were skipped. The 307 linked documents (63 public trail PDFs, newsletters, fact sheets) are listed in `url-map.csv` but not downloaded.
- **Privacy:** a member's personal email and phone and an old stock-committee phone in two news posts were replaced with "[personal contact removed]" in the committed crawl. Children's name tags in the two Kids in Nature photos were blurred before the first commit; the originals stay outside the repo. Named-people photos (board headshots, award photos, a memorial tribute) were left out.
- **Photos:** 60 of PWV's own photos plus the badge. Most people photos are only 800 px wide, so the concept task tells each model to respect true sizes and assigns wide-photo layouts only where a panorama exists.
- **Assignments:** each model got its own lead photo (a different program each), headline, display face, ground color, and first-screen structure (`concept-assignments.md`). Following Day 26, every concept must put three tasks (become a volunteer ranger, find a trail, donate) directly under the headline.
