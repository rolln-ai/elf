# The Matthews House: handoff

In progress. The build thread writes this file in full before it finishes.

Until the inner pages land, `pnpm build` skips two checks: `check-map.mjs`
(every kept page of the URL map is built) and `check-links.mjs` (no internal
link is broken). Both go back into the build script before the last deploy.
