// Fills in today's Day Center hours in Denver time. Hours from https://www.sfcdenver.org/need-help/.
// Without JavaScript the page shows the full week instead.
(function () {
  var parts = {};
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: 'America/Denver', weekday: 'long', day: 'numeric' })
      .formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });
  } catch (e) { return; }
  var day = parts.weekday, date = Number(parts.day);
  if (!day) return;
  var hours;
  if (day === 'Saturday' || day === 'Sunday') hours = '7am to 2pm';
  else if (day === 'Wednesday') hours = (date >= 15 && date <= 21) ? '7am to 12pm' : '7am to 1pm';
  else hours = '7am to 3pm';

  var label = document.querySelector('[data-today-label]');
  var big = document.querySelector('[data-today]');
  if (label) label.textContent = 'Open today, ' + day;
  if (big) { big.textContent = hours; big.hidden = false; }
  document.querySelectorAll('[data-today-short]').forEach(function (el) { el.textContent = hours; });
  document.querySelectorAll('[data-today-dock]').forEach(function (el) { el.textContent = 'Today ' + hours; });
})();
