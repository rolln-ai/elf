// Respite Care: events that have ended, date-bound notes, and the page menu.
// Everything runs in Denver time. No tracking, no storage, no network.
// Without this script each page still shows what was true when it was built,
// and the menu still opens.
(function () {
  'use strict';
  var ZONE = 'America/Denver';
  var format = new Intl.DateTimeFormat('en-US', {
    timeZone: ZONE, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  });

  // On the preview hosts only, ?date=2027-01-06 shows another day, for
  // checking events. On any other host (respitecareinc.org above all) the
  // address can never change what counts as today.
  var PREVIEW = /(^|\.)elf\.rolln\.ai$|\.vercel\.app$|^localhost$|^127\.0\.0\.1$/i.test(location.hostname);
  function now() {
    var q = PREVIEW && /[?&]date=(\d{4}-\d{2}-\d{2})(?:T(\d{2}:\d{2}))?/.exec(location.search);
    if (q) return q[1] + 'T' + (q[2] || '12:00');
    var p = {};
    format.formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return p.year + '-' + p.month + '-' + p.day + 'T' + p.hour + ':' + p.minute;
  }

  // Events move from Coming up to Past once they have ended. Anything marked
  // data-show-until disappears after that time; data-show-from appears then.
  function update() {
    var stamp = now();
    document.querySelectorAll('[data-until]').forEach(function (item) {
      var past = item.getAttribute('data-until') < stamp;
      item.hidden = item.hasAttribute('data-past') ? !past : past;
    });
    document.querySelectorAll('[data-events]').forEach(function (group) {
      var none = group.querySelector('[data-events-none]');
      var any = !!group.querySelector('[data-until]:not([hidden])');
      if (none) none.hidden = any;
      if (group.hasAttribute('data-hide-empty')) group.hidden = !any;
    });
    document.querySelectorAll('[data-show-until]').forEach(function (el) {
      el.hidden = el.getAttribute('data-show-until') < stamp;
    });
    document.querySelectorAll('[data-show-from]').forEach(function (el) {
      el.hidden = el.getAttribute('data-show-from') > stamp;
    });
  }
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
