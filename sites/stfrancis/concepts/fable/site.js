// Today's Day Center hours, in Denver time. Hours are from sfcdenver.org/need-help/.
// Without this script the page still shows the full hours table.
(function () {
  var HOURS = { 0: [7, 14], 1: [7, 15], 2: [7, 15], 3: [7, 13], 4: [7, 15], 5: [7, 15], 6: [7, 14] };
  var DAYS = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  var parts = {};
  try {
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Denver', weekday: 'short', day: 'numeric',
      hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
    }).formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });
  } catch (e) { return; }

  var day = DAYS[parts.weekday];
  if (day === undefined) return;
  var date = Number(parts.day);
  var now = Number(parts.hour) + Number(parts.minute) / 60;
  var open = HOURS[day][0];
  var close = HOURS[day][1];
  // The Day Center closes at 12pm on the 3rd Wednesday of each month for staff meetings.
  if (day === 3 && date >= 15 && date <= 21) close = 12;

  function label(h) { return (h > 12 ? h - 12 : h) + (h >= 12 ? 'pm' : 'am'); }

  var long, short;
  if (now < open) {
    long = 'Opens today at ' + label(open);
    short = 'Opens today at ' + label(open);
  } else if (now < close) {
    long = 'Open today until ' + label(close);
    short = 'Open until ' + label(close);
  } else {
    long = 'Closed for today. Opens tomorrow at 7am';
    short = 'Opens tomorrow at 7am';
  }

  document.querySelectorAll('[data-open-status]').forEach(function (el) { el.textContent = long; });
  document.querySelectorAll('[data-open-status-short]').forEach(function (el) { el.textContent = short; });

  document.querySelectorAll('tr[data-days]').forEach(function (row) {
    if (row.getAttribute('data-days').split(' ').indexOf(String(day)) === -1) return;
    row.classList.add('is-today');
    var tag = document.createElement('span');
    tag.className = 'sign__today';
    tag.textContent = 'Today';
    row.querySelector('th').prepend(tag);
  });
})();
