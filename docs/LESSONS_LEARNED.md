# Lessons learned

What day one (WeeCycle, December 1, 2026) taught us, written as rules for the next build. The required items are also in [BUILD_STANDARD.md](../BUILD_STANDARD.md). This file explains why. Add to it after each day, and keep it practical.

## Design

- **Opus or Fable for design, never Grok.** Art direction, visual builds, and design reviews run on Claude Opus 5.5 or Fable 5.2 (Fable when it's under its weekly cap). Haydn set this rule on day one.
- **Scrape strong references first.** Run a Firecrawl reference scan of current best-in-class sites before picking a direction, and give the screenshots and pattern notes to the art-direction thread. Pull at least one fitting idea from the style board (`style-board/`) and name it in the brand rationale.
- **The AI-slop audit is required, and it isn't enough on its own.** WeeCycle passed its first audit and still drew these review rounds from Haydn, in order:
  1. Leftover slop: parts still felt generic, a kind of default "future" look.
  2. "Not balanced" and "more modern fonts": a new type pairing and an even weight across both columns.
  3. "Could use more modernization": a second pass on the home page and its rhythm.
  4. "Why doesn't Cleaned have a header?": every journey step needs its own visible heading.
  5. No drifting partner marquees. A static, alphabetical index reads better and doesn't move.
  6. Generous spacing, especially between the header and the first heading.
  7. The phone hero felt jammed. The fix was a smaller headline, clearer gaps, and stacking the two path cards below about 1100 px (tablet width).

  These are now standing checks in BUILD_STANDARD ("Checks every design review runs"). Run them before Haydn sees a preview.
- **Check captions and crossfades for overlaps.** Journey captions stacked on top of each other, and scroll-linked photos crossfaded through one another. Show one active step, one caption, and one photo at a time.
- **Accents don't recolor the type.** The underline under "wee ones" is a mark under the words, not a color change on them. Tie its color to scroll if you like, and keep it static with `prefers-reduced-motion`.

## Scope and inventory

- **Inventory everything up front, before the first preview is called done:** every form, every embed (donation widget, calendar, map, video, newsletter), and every outside link, including the shop. Shop was missing from WeeCycle's header until late in the day.
- **The CMS covers what staff actually change:** events and distribution dates, news, partners, and home page copy. Past events hide automatically by date.
- **Target Colorado Front Range nonprofits,** from Fort Collins and Boulder through Denver to Colorado Springs and Pueblo, not only Denver. Candidates are in [upcoming-days.md](upcoming-days.md).

## URLs and redirects

- **Preserve every existing path.** Each old URL either still works or gets one 301 to the most relevant new page. Never send everything to the home page.
- **Check before handoff:** no 404s and no redirect chains (one hop at most). Record the run in `docs/redirect-check.md`.

## Hosting, repo, and deploys

- **Host demos at `https://<slug>.elf.rolln.ai/`,** not `*.vercel.app`. Demos stay noindex (meta tag and `X-Robots-Tag`) on every host.
- **Every demo carries a DemoNote ("About this preview")** that links the short main-branch repo path (`https://github.com/rolln-ai/elf/tree/main/sites/<slug>`), offers help (haydn@rolln.ai), and links https://elf.rolln.ai/. The hub's day page carries the same note.
- **Merge to `main` before sharing public GitHub links,** so nobody gets a buried `t3/` branch URL.
- **Vercel projects here are Git-disconnected.** Pushing deploys nothing. Deploy by hand with `vercel build --prod`, then `vercel deploy --prebuilt --prod`, from the right folder and linked to the right project. A hub deploy (repo root, project `elf-day-hub`) must never overwrite a site project, and its output must contain nothing from `sites/`. Keep the site projects Git-disconnected too.
- **Every T3 Code thread starts in full access.** Threads started in approval-required mode stalled on their first shell command and had to be relaunched, which split their usage across two thread ids.
- **Don't switch the live org domain** (weecycle.org or any other) until the organization agrees. Avoid any cutover before Colorado Gives Day, December 8, 2026.

## Captures and handoff

- **Recapture from the live demo after the final deploy:** the before/after set, the email compare image, a 16:9 X version, and an after-only phone shot. A capture taken at 3 PM is stale after the evening's fixes, so don't attach it.
- **Handoff emails:** tight (4–6 sentences), no pressure to use any of it, not selling anything, just giving back, with the before/after image attached. Drafts only, until Haydn says to send.
- **X posts:** lead with using AI to help (not "I'm rebuilding"), tag the organization, include images, and keep it human and not selling. Draft the text in chat and post only after Haydn says yes. Never use a send or draft card that could publish by accident. The current X connection lacks media-upload and delete scope, so image posts go out by hand.

## Token ledger

- **Every day page shows a per-role, per-model token ledger:** art direction, builder, design review, security review, and hub work for that day. It comes from `usage.json` (`elf-usage.py`, then `pnpm days:sync <slug>`). Model names come from session metadata and are never guessed.
- **Pass every thread with its role, including relaunched and earlier ones.** Day one had three art-direction passes, two builder thread ids, and four design reviews. Hub turns count toward a day only when they were for that day's content. See `token-tracking.md`, "Attributing hub work to a day".

## Day 3 (SafeHouse Denver, December 3, 2026)

- **Rate-limit every form before email is switched on.** Day 2 and Day 3 both shipped a contact form with no rate limit (security finding W2 / Day 3 #1). Build it into the template: the form endpoint refuses requests without a same-origin `Origin` header, keeps a best-effort per-IP limit in the function, and HANDOFF says not to set an email provider key until a Vercel Firewall rule exists (path `/api/forms/`, `POST`, 5 per 10 minutes per IP, deny 429).
- **Turn off provider tracking on form mail.** SendGrid adds open and click tracking unless each request disables it (`tracking_settings`). For any form a person in crisis might use, disable it and tell the organization the provider holds message bodies.
- **Clean metadata on mirrored files.** Re-hosted .docx and .pdf files can carry staff names in their author fields. Check and clean them when copying files from the old site.
- **`rel="noopener noreferrer"` on every outbound link, including Markdown.** Astro's Markdown renderer adds no `rel`; a small rehype step in `astro.config.mjs` does it.
- **New Vercel variables can be forced "sensitive"** on the rolln team, which pull back as placeholders and break `vercel build`. Put safe defaults (like `SITE_URL`) in code instead of a project variable.
- **Fresh hostnames and local Chromium.** Right after DNS is added, headless Chromium on the build machine can still resolve the new host as missing. Map it with `--host-resolver-rules` for tests; curl and public DNS already see it.
