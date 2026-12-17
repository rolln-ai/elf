// The phone menu, and events that leave the page once they are over (Denver
// time). No tracking, no storage, and no network. Without this script
// the menu still opens, and every event still shows with its date.
(function () {
  'use strict';
  var format = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Denver', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  });

  // On the preview hosts only, ?date=2027-03-14 shows another day, for checking
  // events. On any other host (elsistemacolorado.org above all) the address can never change
  // what counts as today.
  var PREVIEW = /(^|\.)elf\.rolln\.ai$|\.vercel\.app$|^localhost$|^127\.0\.0\.1$/i.test(location.hostname);
  function now() {
    var q = PREVIEW && /[?&]date=(\d{4}-\d{2}-\d{2})(?:T(\d{2}:\d{2}))?/.exec(location.search);
    if (q) return q[1] + 'T' + (q[2] || '12:00');
    var p = {};
    format.formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return p.year + '-' + p.month + '-' + p.day + 'T' + p.hour + ':' + p.minute;
  }

  // data-until leaves the page after that time. data-from appears only then.
  // A list with nothing left goes away, and on the Calendar the line and the link
  // for that (data-none) take its place.
  function update() {
    var stamp = now();
    document.querySelectorAll('[data-until]').forEach(function (el) { el.hidden = el.getAttribute('data-until') < stamp; });
    document.querySelectorAll('[data-from]').forEach(function (el) { el.hidden = el.getAttribute('data-from') > stamp; });
    document.querySelectorAll('[data-events]').forEach(function (list) {
      list.hidden = !list.querySelector('[data-event]:not([hidden])');
    });
    var dates = document.querySelector('.dates');
    document.querySelectorAll('[data-none]').forEach(function (el) { el.hidden = !dates || !dates.hidden; });
  }
  update();
  setInterval(update, 60000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) update(); });

  // The phone menu is a <details>, so it opens without this script. With it, the
  // menu also closes on Escape, after a click outside it, and when focus leaves.
  var menu = document.querySelector('.menu');
  if (!menu) return;
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); } });
  document.addEventListener('click', function (e) { if (menu.open && !menu.contains(e.target)) menu.open = false; });
  menu.addEventListener('focusout', function (e) { if (menu.open && e.relatedTarget && !menu.contains(e.relatedTarget)) menu.open = false; });
})();
