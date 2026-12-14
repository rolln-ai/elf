// Meals on Wheels of Boulder: this week's menu, events that have ended, today
// on the monthly menu, and the page menu. Everything runs in Denver time.
// No tracking, no storage, no network. Without this script each page still
// shows the week it was built with, every event, and a menu that opens.
(function () {
  'use strict';
  var ZONE = 'America/Denver';
  var SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var format = new Intl.DateTimeFormat('en-US', {
    timeZone: ZONE, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  });

  // On the preview hosts only, ?date=2027-01-06 shows another day, for
  // checking the menu and events. On any other host (mowboulder.org above
  // all) the address can never change what counts as today.
  var PREVIEW = /(^|\.)elf\.rolln\.ai$|\.vercel\.app$|^localhost$|^127\.0\.0\.1$/i.test(location.hostname);
  function now() {
    var q = PREVIEW && /[?&]date=(\d{4}-\d{2}-\d{2})(?:T(\d{2}:\d{2}))?/.exec(location.search);
    if (q) return { date: q[1], stamp: q[1] + 'T' + (q[2] || '12:00') };
    var p = {};
    format.formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    var date = p.year + '-' + p.month + '-' + p.day;
    return { date: date, stamp: date + 'T' + p.hour + ':' + p.minute };
  }
  function utc(date) { var a = date.split('-').map(Number); return new Date(Date.UTC(a[0], a[1] - 1, a[2])); }
  function iso(d) { return d.toISOString().slice(0, 10); }
  function addDays(date, n) { var d = utc(date); d.setUTCDate(d.getUTCDate() + n); return iso(d); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  // Home: this week's entrées (next week's on a weekend). With nothing on
  // the menu for that week, a plain link to Menus instead.
  function updateWeek(today) {
    document.querySelectorAll('[data-week]').forEach(function (box) {
      var days;
      try { days = JSON.parse(box.getAttribute('data-week')); } catch (e) { return; }
      var dow = utc(today.date).getUTCDay();
      var monday = addDays(today.date, dow === 0 ? 1 : dow === 6 ? 2 : 1 - dow);
      var byDate = {};
      days.forEach(function (d) { byDate[d.date] = d; });
      var items = [];
      for (var i = 0; i < 5; i++) { var date = addDays(monday, i); if (byDate[date]) items.push(byDate[date]); }
      var list = box.querySelector('[data-week-list]');
      var label = box.querySelector('[data-week-label]');
      var none = box.querySelector('[data-week-none]');
      var foot = box.querySelector('[data-week-foot]');
      if (!list || !label || !none) return;
      var key = monday + ':' + today.date;
      if (box.getAttribute('data-shown') === key) return;
      box.setAttribute('data-shown', key);
      if (!items.length) { list.hidden = true; label.hidden = true; none.hidden = false; if (foot) foot.hidden = true; return; }
      list.textContent = '';
      items.forEach(function (it) {
        var li = el('li');
        // A day with no delivery (a holiday) is never marked as today.
        var isToday = it.date === today.date && it.delivery !== false;
        if (isToday) { li.className = 'is-today'; li.setAttribute('aria-current', 'date'); }
        var day = el('span', 'day', SHORT[utc(it.date).getUTCDay()] + ' ');
        day.appendChild(el('b', null, String(Number(it.date.slice(8)))));
        if (isToday) day.appendChild(el('span', 'today-tag', 'Today'));
        var dish = el('span', 'dish', it.dish);
        if (it.dishEs) { var es = el('span', 'dish-es', it.dishEs); es.lang = 'es'; dish.appendChild(es); }
        if (it.note) dish.appendChild(el('span', 'dish-note', it.note));
        li.appendChild(day); li.appendChild(document.createTextNode(' ')); li.appendChild(dish);
        list.appendChild(li);
      });
      var m = Number(monday.slice(5, 7)) - 1;
      label.textContent = 'Week of ' + MONTHS[m] + ' ' + Number(monday.slice(8));
      list.hidden = false; label.hidden = false; none.hidden = true; if (foot) foot.hidden = false;
    });
  }

  // Menus: mark today in the month, unless meals don't go out that day.
  function updateToday(today) {
    document.querySelectorAll('[data-day]').forEach(function (li) {
      var is = li.getAttribute('data-day') === today.date && !li.hasAttribute('data-no-delivery');
      li.classList.toggle('is-today', is);
      if (is) li.setAttribute('aria-current', 'date'); else li.removeAttribute('aria-current');
      var tag = li.querySelector('.today-tag');
      if (tag) tag.hidden = !is;
    });
  }

  // Events move from Coming up to Past once they have ended.
  function updateEvents(today) {
    document.querySelectorAll('[data-until]').forEach(function (item) {
      var past = item.getAttribute('data-until') < today.stamp;
      item.hidden = item.hasAttribute('data-past') ? !past : past;
    });
    document.querySelectorAll('[data-events]').forEach(function (group) {
      var none = group.querySelector('[data-events-none]');
      if (none) none.hidden = !!group.querySelector('[data-until]:not([hidden])');
    });
  }

  function update() { var t = now(); updateWeek(t); updateToday(t); updateEvents(t); }
  update();
  setInterval(update, 60000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) update(); });

  // The page menu closes on Escape, on a press outside it, and when the
  // keyboard leaves it, so focus never lands on a link under the open panel.
  var menu = document.querySelector('[data-nav]');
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
