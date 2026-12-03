// The only script on every page.
//  1. The top strip: "Open today" / "Closed today" from the CMS hours, in
//     Denver time. EFAA is closed on weekends and the first Wednesday of
//     each month; a current closure notice replaces the hours.
//  2. Date-limited notices ([data-until], e.g. the Colorado Gives Day match)
//     hide once their last day has passed, so an older build is never stale.
//  3. Food bank hours tables mark today's row.
(function () {
  'use strict';
  var now;
  try {
    var parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Denver', year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short' }).formatToParts(new Date());
    now = {};
    parts.forEach(function (p) { now[p.type] = p.value; });
  } catch (e) {
    return;
  }
  var today = now.year + '-' + now.month + '-' + now.day;
  var dow = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(now.weekday);
  var day = parseInt(now.day, 10);
  var firstWednesday = dow === 3 && day <= 7;
  var weekday = dow >= 1 && dow <= 5;

  [].forEach.call(document.querySelectorAll('[data-until]'), function (el) {
    if (el.getAttribute('data-until') < today) el.hidden = true;
  });

  var strip = document.querySelector('[data-strip]');
  if (strip) {
    var d = JSON.parse(strip.getAttribute('data-strip'));
    var es = strip.getAttribute('data-lang') === 'es';
    var lead = strip.querySelector('[data-strip-lead]');
    if (lead) {
      lead.textContent = '';
      if (d.alert && d.alert.text && (!d.alert.until || today <= d.alert.until)) {
        var al = document.createElement('strong');
        al.textContent = d.alert.text;
        lead.appendChild(al);
      } else {
        var open = weekday && !firstWednesday;
        lead.className = open ? 'is-open' : 'is-closed';
        var b = document.createElement('strong');
        b.textContent = open ? (es ? 'Abierto hoy' : 'Open today') : (es ? 'Cerrado hoy.' : 'Closed today.');
        lead.appendChild(b);
        if (open) lead.appendChild(document.createTextNode(' ' + d.office + (es ? '. Banco de Comida ' : '. Food bank ') + d.food[dow - 1] + '.'));
      }
    }
  }

  // Escape closes the phone menu and returns focus to its button.
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    [].forEach.call(document.querySelectorAll('details.menu[open]'), function (d) {
      d.open = false;
      d.querySelector('summary').focus();
    });
  });

  if (weekday) {
    [].forEach.call(document.querySelectorAll('table[data-week] tr[data-dow="' + dow + '"]'), function (tr) {
      tr.classList.add('is-today');
      var th = tr.querySelector('th');
      var tag = document.createElement('span');
      tag.className = 'today';
      tag.textContent = document.documentElement.lang === 'es' ? 'Hoy' : 'Today';
      th.appendChild(tag);
    });
  }
})();
