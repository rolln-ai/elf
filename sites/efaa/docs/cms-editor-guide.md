# Editing the EFAA site

Sign in at `/admin/` with a GitHub account that can write to EFAA's content repository. Every change is a draft until you press Publish; publishing rebuilds the site in a minute or two.

## Common jobs

- **We're closed on a day.** Hours, closures… → "Hours and the closure notice" → Closure notice: tick "Show it", write the message in English and Spanish, set "Last day to show it". It appears in the top strip of every page and disappears by itself the day after.
- **Hours change.** Same file: office hours and the five food bank rows (Monday to Friday, in order).
- **A match campaign.** "Giving: ledger, match, tax credit" → Match: tick "Show it", give the matcher, the cap and the conditions in Details, the end date in "Last day" and the link. It shows inline beside the gift amounts and hides itself after the last day. Only enter a match EFAA has confirmed.
- **Gift amounts.** Same file → Gift amounts. Mark one amount per frequency as Recommended. Fill "What it does" only with a figure EFAA has published.
- **A new story.** Stories → New. Use the person's name and words exactly as EFAA published them, with their consent. Put the photo in `src/assets/photos/` (a developer can help) and give its file name.
- **A blog post.** Blog → New. Add a lead image and its description. Tick "Has a Spanish section" if the post includes Spanish, so it lists on /blog/language/espanol/.
- **A page.** Pages → pick it. Don't change "Path": old links depend on it.

## Rules

- No invented numbers or quotes. If EFAA hasn't published it, leave it out.
- Captions name people only as EFAA published them, and end "Photo: EFAA."
- Help pages carry no donate asks and no signup.
