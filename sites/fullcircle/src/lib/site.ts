import site from '../content/settings/site.json';
import nav from '../content/settings/nav.json';
import home from '../content/settings/home.json';
export { site, nav, home };

// The demo host is noindexed. Set INDEXABLE=1 at cutover (HANDOFF.md).
export const indexable = process.env.INDEXABLE === '1';
// The Salesforce referral and mentor forms post to Full Circle's real Salesforce.
// On the demo they are shown but switched off. Set FORMS_LIVE=1 at cutover.
export const formsLive = process.env.FORMS_LIVE === '1';
export const isExternal = (href: string) => /^https?:\/\//.test(href);
// Opening hours for the "Open now" note, as { weekday (0 = Sunday): [open, close] } in 24h decimal hours.
export const openHours = Object.fromEntries(
  site.hours.flatMap((h) =>
    h.opens && h.closes
      ? h.schema.map((d) => [
          ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].indexOf(d),
          [h.opens, h.closes].map((t) => Number(t.slice(0, 2)) + Number(t.slice(3, 5)) / 60),
        ])
      : [],
  ),
);
