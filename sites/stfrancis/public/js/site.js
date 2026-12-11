// St. Francis Center: today's Day Center hours in Denver time, tours and
// events that have ended, and the menu. No tracking, no storage, no network.
// Without this script every page still shows the full hours table, every
// listed date, and a menu that opens and closes.
(function () {
  'use strict';
  var ZONE = 'America/Denver';
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var data = null;
  try { data = JSON.parse(document.body.getAttribute('data-hours')); } catch (e) { data = null; }
  var format = new Intl.DateTimeFormat('en-US', {
    timeZone: ZONE, weekday: 'long', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  });

  function denver(date) {
    var p = {};
    format.formatToParts(date).forEach(function (x) { p[x.type] = x.value; });
    return {
      weekday: DAYS.indexOf(p.weekday), name: p.weekday, day: Number(p.day),
      date: p.year + '-' + p.month + '-' + p.day,
      stamp: p.year + '-' + p.month + '-' + p.day + 'T' + p.hour + ':' + p.minute,
      clock: p.hour + ':' + p.minute
    };
  }
  function text(t) {
    var h = Number(t.slice(0, 2)), m = t.slice(3);
    if (h === 12 && m === '00') return 'noon';
    return (h % 12 === 0 ? 12 : h % 12) + (m === '00' ? '' : ':' + m) + (h < 12 ? ' am' : ' pm');
  }
  function set(selector, value) {
    document.querySelectorAll(selector).forEach(function (el) {
      if (el.textContent !== value) el.textContent = value;
    });
  }
  // A day in the closures list (hours.json), or null. Each has a date and,
  // when St. Francis Center gave one, a reason in its own words.
  function closureOn(d) {
    var list = data.closed || [];
    for (var i = 0; i < list.length; i++) if (list[i].date === d.date) return list[i];
    return null;
  }
  // The Day Center's hours on one Denver day, or null when it is closed.
  function hoursOn(d) {
    if (closureOn(d)) return null;
    for (var i = 0; i < data.rows.length; i++) {
      var row = data.rows[i];
      if (row.days.indexOf(d.weekday) === -1) continue;
      var close = row.close;
      // The Day Center closes early on the third Wednesday of each month.
      if (data.third && d.weekday === 3 && d.day >= 15 && d.day <= 21 && data.third < close) close = data.third;
      return { open: row.open, close: close };
    }
    return null;
  }

  function updateHours() {
    if (!data || !data.rows) return;
    var now = new Date();
    var today = denver(now);
    if (today.weekday < 0) return;
    var tomorrow = denver(new Date(now.getTime() + 24 * 60 * 60 * 1000));
    var open = hoursOn(today), next = hoursOn(tomorrow);
    var later = next ? 'Opens tomorrow at ' + text(next.open) : 'Closed tomorrow';

    set('[data-today-label]', 'Today, ' + today.name);
    set('[data-today-hours]', open ? text(open.open) + ' to ' + text(open.close) : 'Closed today');
    set('[data-today-short]', !open ? 'Closed today' : today.clock < open.open ? 'Opens today at ' + text(open.open)
      : today.clock < open.close ? 'Open until ' + text(open.close) : later);

    // A closed day says so in words, with the reason, wherever today's hours show.
    var shut = closureOn(today);
    var why = shut && shut.note ? shut.note : '';
    document.querySelectorAll('[data-today-note]').forEach(function (el) {
      if (el.textContent !== why) el.textContent = why;
      el.hidden = !why;
    });
    document.querySelectorAll('[data-closed-today]').forEach(function (el) {
      set('[data-closed-note]', why ? ': ' + why : '');
      el.hidden = !shut;
    });
    document.querySelectorAll('[data-closure]').forEach(function (el) {
      var date = el.getAttribute('data-closure');
      el.hidden = date <= today.date; // today's is said above the table; past ones go
    });
    document.querySelectorAll('[data-closures]').forEach(function (list) {
      list.hidden = !list.querySelector('[data-closure]:not([hidden])');
    });

    document.querySelectorAll('tr[data-days]').forEach(function (row) {
      var is = !shut && row.getAttribute('data-days').split(' ').indexOf(String(today.weekday)) !== -1;
      row.classList.toggle('is-today', is);
      var flag = row.querySelector('[data-today-flag]');
      if (flag) flag.hidden = !is;
    });
  }

  // Tours and events leave the page once they have ended.
  function updateDates() {
    var stamp = denver(new Date()).stamp;
    document.querySelectorAll('[data-dates]').forEach(function (group) {
      var left = 0;
      group.querySelectorAll('[data-until]').forEach(function (item) {
        var past = item.getAttribute('data-until') <= stamp;
        item.hidden = past;
        if (!past) left += 1;
      });
      var none = group.querySelector('[data-dates-none]');
      if (none) none.hidden = left > 0;
    });
  }

  function update() { updateHours(); updateDates(); }
  update();
  setInterval(update, 60000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) update(); });

  // The menu closes on Escape, on a press outside it, and when the keyboard
  // leaves it, so focus never goes to a link hidden under the open panel.
  var menu = document.querySelector('[data-menu]');
  if (menu) {
    var summary = menu.querySelector('summary');
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.open) { menu.open = false; summary.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (menu.open && !menu.contains(e.target)) menu.open = false;
    });
    menu.addEventListener('focusout', function (e) {
      if (menu.open && e.relatedTarget && !menu.contains(e.relatedTarget)) menu.open = false;
    });
  }
})();
