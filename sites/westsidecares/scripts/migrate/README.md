# One-time content migration (Dec 2, 2026)

`pages.py` wrote `src/content/settings/*.json`, `src/content/pages/*.json` and
`src/content/events/*.md` from Westside CARES's own published copy on
www.westsidecares.org (crawled Dec 2, 2026). The 29 News posts in
`src/content/news/` were converted from the WordPress REST API the same day.

These scripts are kept as a record of where every line came from. Don't
re-run them: the CMS (`/admin/`) owns that content now, and re-running would
overwrite staff edits.

After the art direction landed (Dec 2, 2026), `settings/home.json` was
rewritten by hand to the art direction's home page (their own sentences,
rearranged), `settings/hours.json` gained machine-readable open and close
times, the six service `summary` lines were replaced with each page's own
first sentence, and the History timeline was dropped in favor of their three
paragraphs. Those later edits are not in `pages.py`.
