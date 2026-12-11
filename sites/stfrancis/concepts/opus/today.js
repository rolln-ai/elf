// Today's Day Center hours, in Denver time, from the hours on /need-help/.
// Without JavaScript the full week stays on the page and nothing claims "today".
(function () {
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function denverNow() {
    var parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Denver', weekday: 'short', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
    }).formatToParts(new Date());
    var get = function (t) { var p = parts.find(function (x) { return x.type === t; }); return p ? p.value : ''; };
    var wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
    return { day: wd, date: parseInt(get('day'), 10), minutes: parseInt(get('hour'), 10) * 60 + parseInt(get('minute'), 10) };
  }

  // Closing hour (24h) for a weekday; Wednesday closes at noon on the 3rd Wednesday.
  function closes(day, date) {
    if (day === 3) return (date >= 15 && date <= 21) ? 12 : 13;
    if (day === 0 || day === 6) return 14;
    return 15;
  }
  function label(h) { return h === 12 ? '12pm' : (h > 12 ? (h - 12) + 'pm' : h + 'am'); }
  function hours(day, date) { return '7am to ' + label(closes(day, date)); }

  var now = denverNow();
  if (now.day < 0) return;
  var close = closes(now.day, now.date) * 60;
  var lead, span, short, markDay = now.day;

  if (now.minutes < close) {
    lead = (now.minutes < 7 * 60 ? 'Opens today, ' : 'Open today, ') + DAYS[now.day];
    span = hours(now.day, now.date);
    short = ' today, ' + span;
  } else {
    var next = (now.day + 1) % 7;
    lead = 'Closed now. Open tomorrow, ' + DAYS[next];
    span = hours(next, now.date + 1);
    short = ' tomorrow, from 7am';
    markDay = next;
  }

  var el = document.querySelector('[data-today]');
  if (el) {
    el.innerHTML = '<span class="now-lead"></span><span class="now-hours"></span>';
    el.firstChild.textContent = lead;
    el.lastChild.textContent = span;
    el.hidden = false;
  }
  var row = document.querySelector('[data-week] [data-day="' + markDay + '"]');
  if (row) { row.classList.add('is-today'); row.setAttribute('aria-current', 'date'); }
  document.querySelectorAll('[data-today-short]').forEach(function (n) { n.textContent = short; });
  document.querySelectorAll('[data-today-dock]').forEach(function (n) { n.textContent = short.replace(' today, ', 'Today, ').replace(' tomorrow, ', 'Tomorrow, '); });
})();
