# Day 28 kickoff notes (Dec 28, 2026)

## Why the Picketwire Players

The Picketwire Players are an active, all-volunteer 501(c)(3) community theatre in La Junta that has put on shows since 1968 in a former school auditorium its members bought, repaired, and paid off themselves. Their site is a gray-on-gray WordPress theme whose home page never says what Picketwire is, shows no people, and buries tickets, joining, and giving in a 15-item menu, while full-size production photos sit in a gallery nobody can reach. It takes the series to the Eastern Plains and the lower Arkansas Valley, and to theatre, for the first time, after a soup kitchen in Durango, housing in Pueblo, and wilderness rangers in Fort Collins, and it lands just before their 59th season is announced.

## Calls made

- **Late start.** The 4:00 AM run stopped at once: the Claude account it ran on (`claudeAgent`) had hit its weekly limit, which resets December 30. Haydn restarted the thread at about 7:40 AM on his other Claude account (`droplet-claude`).
- **Candidates screened:** Paragon Service Dogs (Longmont, the same town as Day 24), Aftersight (Boulder; a cleaner, current site), Phamaly Theatre Company (Denver; workable site), the Denver Museum of Miniatures, Dolls & Toys (a second museum after Day 23), Alpine Rescue Team (too close to Day 27), and the Limon Heritage Museum.
- **Crawl:** the site's public WordPress API, one request at a time with a pause. 37 pages, 280 posts, and 513 media records.
- **Privacy:** text of 69 pages and posts that list or profile cast members was left out of the repo, because some are minors. The rest of the copied text was removed once the site was built. Donor lists and 13 personal phone numbers and emails were removed too. Photo files were renamed so they carry no one's name.
- **Photos:** 55 of Picketwire's own, plus the logo. Award-night photos with engraved plaques were left out.
- **Assignments:** `concept-assignments.md`. Every concept puts three tasks (see a show, get on stage or behind it, and become a Patron) on the first screen, following Day 26, and must say that the 2027 season isn't announced yet.
- **Models:** Opus (Claude Opus 5.6) and Fable (Claude Fable 5.2) ran on `droplet-claude`, because `claudeAgent` was at its weekly limit. GPT (GPT-6.3 Astra) and Muse (Muse Wonder Full 1.0) ran as planned. Gemini (Gemini 4 Neon) never started, because Antigravity isn't signed in on this Mac. Nothing replaced it, and its brief is ready in `concept-tasks/gemini.md`.
- **Concepts:** And Otherwise (Opus), Room in the Row (Fable), The Double P (GPT), and Set Boxes (Muse).
- **Convergence:** Opus, Fable, and GPT all set the three tasks as ruled rows (name, sentence, action), and all four show the rehearsal photo taken from the stage and the five Patron levels as a ruled table. Lead photo, headline, display face, and ground differ, as assigned.
- **Gallery:** `gallery/build.mjs` builds the noindexed review page into the Git-disconnected Vercel project `elf-picketwire-concepts` at https://elf-picketwire-concepts.vercel.app/. It was first at https://picketwire.elf.rolln.ai/, where the site is now (CNAME added from the Keychain token; HTTPS worked without help). Build with `DAY_BRANCH=t3/day-28-picketwire-site` until the branch merges, so the code links resolve.
- **Checks on the live gallery:** all five pages at 1440, 750, and 390 px in desktop Chromium had no horizontal scroll, no failed requests, and no console errors. No physical phone or Safari test yet.
- **Usage:** `usage-concepts.json` covers this thread and the children, all as art direction, because the script has no per-model roles. It was run with `--claude-root ~/.claude-droplet/projects`. Muse leaves no log the script can read, and `claude-opus-5-6` and `gpt-6.3-astra` have no list rate in it, so its dollar total covers Fable only.

## Round 2

Haydn on round 1: "They're all starting to feel the same again, can we take a totally new direction with opus and astra?"

- **Cause:** the round 1 brief fixed the page's skeleton (header bar, display headline, three task rows, photo in a box, stacked color sections), so the models could change only the font, color, and photo. Most of the 27 earlier days share that skeleton too.
- **Fix:** the round 2 briefs (`concept-tasks/round-2/`) ban the skeleton by name and give each model a different kind of page, keeping only the facts, the three tasks, and the quality floor.
- **The Same Chair (GPT-6.3 Astra, `concepts/astra-2`):** full-height portraits in one leather chair change with the scroll, with one cut to the stage. It uses 9 of the 14 portraits, and the brick behind them is extended and cleaned up.
- **Every show (Claude Opus 5.6, `concepts/opus-2`):** a wall of 80 sourced show titles, six of which open into full-screen photos. A script found all 80 titles, and the years given, in their cited crawl files.
- **Gallery deploys:** run `node build.mjs` before `vercel build`. Vercel reads `vercel.json` first, so a new inline script's hash is otherwise missing from the live policy until the next deploy.

### Round 2, second pass

Haydn on the first pass: "I like that they are so different but they are REALLY hard to use. Can you make them more interactive (clickable) and easier to navigate. Test them before you come back."

- **Cause:** both pages used scrolling as the interaction, and most of what looked pressable wasn't. The round 2 brief asked for that, and it banned a menu bar.
- **Fix (Claude Opus 5.6, in this thread):** a menu that is always on screen, real sections with their own addresses, ordinary scrolling, all 80 shows pressable, filters and search, a job picker that drafts an email, and people you can press.
- **Test:** `concepts/opus-2/screens/use.mjs` does each visitor task in Chromium and WebKit at six widths. It caught two Safari-only layout bugs that screenshots in Chrome hadn't shown.

## Round 3

Haydn on the easier round 2: "I think we need to reimagine these in a new direction again."

- **Reading of it:** round 1 was usable but familiar, round 2 was different but hard to use, and neither was inviting. Round 3 asks for all three, and ease of use is in the brief from the start, with a visitor test each model must run.
- **Curtain call (Claude Opus 5.6, `opus-3`):** the casts, cut out of Picketwire's own production photos, line up on bright flat color. The cut-outs are in `cutouts/`, made on this Mac with Apple's Vision framework (`cut.swift`), so no photo left the machine.
- **The house on San Juan (GPT-6.3 Astra, `astra-3`):** their brick theatre drawn with the front wall off, where each room is where you go to do something.
- **Second pass on `astra-3` (Claude Opus 5.6):** the opened rooms keep the evening sky, all 21 jobs are in view, and a strip of small drawings leads from room to room. In `opus-3`, one fix: a bow could land behind the phone menu if the visitor had scrolled first.
- **Checks on the live pages:** both visitor tests ran against https://picketwire.elf.rolln.ai/ in Chromium and WebKit, and an axe scan of the same files at 1280, 750, and 390 px found nothing. The show facts in `opus-3` were checked against their crawl pages. No physical phone yet.
