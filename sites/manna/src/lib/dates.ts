// Today's date in Durango (America/Denver) as YYYY-MM-DD, for hiding past events and news at build time.
// public/js/site.js does the same check in the browser, so items also disappear between rebuilds.
export const todayMT = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Denver',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
}).format(new Date());

export const isCurrent = (item: { until?: string }) => !item.until || item.until >= todayMT;
