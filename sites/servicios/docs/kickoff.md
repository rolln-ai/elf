# Day 30 kickoff notes (December 30, 2026)

## Why Servicios de La Raza

It is a bilingual 501(c)(3), founded in Denver in 1972, that runs food and clothing banks, counseling, health enrollment, free testing, victim support, re-entry, job training, and youth programs, and it owns a strong library of photos of its own people. Its homepage hides that behind a slogan. On phones it shows no logo, menu, or Donate button at the top, three counters are stuck at "0," and the services sit in an accordion. It also moves the series to a new cause, culturally rooted human services, and back to Denver after Fort Collins, La Junta, and Nederland. See [brief.md](brief.md).

## Calls made

- **Not People House.** It was the other strong Denver candidate (low-cost counseling, a dated site), but nearly all its photos are stock, and the series needs the org's own photography.
- **Crawl:** the sitemap, the rendered page HTML (its page builder keeps text out of the REST body), and the REST API, one request at a time with a pause. 39 live pages, 24 team pages, 212 events, and 900 media items. The copied text and the original photos stay out of Git (`docs/crawl/`, `docs/photo-pool/`).
- **Photos:** 46 kept, out of 286 candidates. Three youth photos were dropped because a teen's name and school were readable on a name tag, and one HIV-testing photo because it showed an identifiable person. A youth-conference speaker photo was withdrawn after the first commit because her memorial T-shirt shows a full name and dates; the Opus thread caught it, and Muse's youth chapter now uses the danza photo. See [photos.md](photos.md).
- **The live counters:** the home page's real numbers (171,966 people reached; 100% low-income) are in the page code but display as 0. The brief allows the first one once, in a sentence, and bans stat strips. The undefined "95% success rate" is out.
- **Concepts:** five models, each with a different kind of page, lead photo, headline line, ground color, and type suggestion, because a shared skeleton made Day 28's set "all starting to feel the same again." The truck mural, the strongest graphic asset, went to one model only (GPT), and the strongest quote to another (Muse). The briefs are in [concept-tasks/](concept-tasks/).
- **Gemini didn't run.** The Antigravity provider reported "Provider is not authenticated", so the gemini concept was never started and no other model took its place. Four concepts are in the gallery.
- **Usage:** about 48.0 million tokens and $22.55 at public list rates, counted at 04:53 MST while this thread was still working ([usage-concepts.json](../usage-concepts.json)). Opus 5.6 and gpt-6.3-astra have no list rate in `elf-usage.py`, so their tokens are counted but carry no dollars, and Muse leaves no local log.
