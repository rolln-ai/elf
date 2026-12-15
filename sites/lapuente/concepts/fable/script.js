// The Community Christmas Party notice shows only until the party ends
// (December 19, 2026, 3:00 PM in Alamosa). It is hidden in the HTML by default,
// so nothing stale appears if this script does not run.
(function () {
  var party = document.getElementById('party');
  if (!party) return;
  var ends = new Date('2026-12-19T15:00:00-07:00');
  if (new Date() < ends) party.hidden = false;
})();
