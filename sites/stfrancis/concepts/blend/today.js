// Today's Day Center hours, in Denver time, from sfcdenver.org/need-help/.
// Without this script the page still shows "Open seven days a week" and the full table.
(function () {
  var CLOSE = { Sunday: 14, Monday: 15, Tuesday: 15, Wednesday: 13, Thursday: 15, Friday: 15, Saturday: 14 };
  var DAY_NUMBER = { Sunday: 0, Monday: 1, Tuesday: 2, Wednesday: 3, Thursday: 4, Friday: 5, Saturday: 6 };
  var format = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Denver', weekday: 'long', day: 'numeric',
    hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
  });

  function time(h) { return h === 12 ? 'noon' : (h > 12 ? h - 12 : h) + (h > 12 ? ' pm' : ' am'); }
  function set(selector, text) {
    document.querySelectorAll(selector).forEach(function (el) {
      if (el.textContent !== text) el.textContent = text;
    });
  }

  function update() {
    var parts = {};
    format.formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });
    var weekday = parts.weekday;
    if (!(weekday in CLOSE)) return;
    var close = CLOSE[weekday];
    // The Day Center closes at noon on the third Wednesday of each month.
    if (weekday === 'Wednesday' && Number(parts.day) >= 15 && Number(parts.day) <= 21) close = 12;
    var now = Number(parts.hour) + Number(parts.minute) / 60;

    set('[data-today-label]', 'Today, ' + weekday);
    set('[data-today-hours]', '7 am to ' + time(close));
    set('[data-today-short]', now < 7 ? 'Opens today at 7 am' : now < close ? 'Open until ' + time(close) : 'Opens tomorrow at 7 am');

    var number = String(DAY_NUMBER[weekday]);
    document.querySelectorAll('tr[data-days]').forEach(function (row) {
      row.classList.toggle('is-today', row.getAttribute('data-days').split(' ').indexOf(number) !== -1);
    });
  }

  update();
  setInterval(update, 60000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) update(); });
})();
