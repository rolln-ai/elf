// The menu, and dated things that leave the page once they are over (Trinidad
// time). No tracking, no storage, and no network. Without this script the menu
// still opens, and every event still shows with its date.
(function () {
  'use strict';
  var format = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Denver', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  });

  // On the preview hosts only, ?date=2027-03-14 shows another day, for checking
  // events. On any other host (mtcarmelcenter.org above all) the address can never
  // change what counts as today.
  var PREVIEW = /(^|\.)elf\.rolln\.ai$|\.vercel\.app$|^localhost$|^127\.0\.0\.1$/i.test(location.hostname);
  function now() {
    var q = PREVIEW && /[?&]date=(\d{4}-\d{2}-\d{2})(?:T(\d{2}:\d{2}))?/.exec(location.search);
    if (q) return q[1] + 'T' + (q[2] || '12:00');
    var p = {};
    format.formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return p.year + '-' + p.month + '-' + p.day + 'T' + p.hour + ':' + p.minute;
  }

  // Stamps are Trinidad time, 2027-01-13T20:00, so they compare as text.
  // data-until leaves the page after that time; data-from appears only then.
  // A list ([data-events]) shows its first data-show entries that are left, one
  // per data-program when it asks (data-one), and goes away when none are left;
  // then its data-none line takes its place.
  function update() {
    var stamp = now();
    document.querySelectorAll('[data-until]').forEach(function (el) { el.hidden = el.getAttribute('data-until') < stamp; });
    document.querySelectorAll('[data-from]').forEach(function (el) { el.hidden = el.getAttribute('data-from') > stamp; });
    document.querySelectorAll('[data-events]').forEach(function (list) {
      var max = Number(list.getAttribute('data-show')) || Infinity;
      var one = list.hasAttribute('data-one');
      var seen = {}, shown = 0;
      list.querySelectorAll('[data-event]').forEach(function (ev) {
        var over = ev.getAttribute('data-until') < stamp;
        var program = ev.getAttribute('data-program');
        var dup = one && program && seen[program];
        ev.hidden = over || dup || shown >= max;
        if (!ev.hidden) { shown++; if (program) seen[program] = true; }
      });
      // A month heading with nothing left under it goes too.
      list.querySelectorAll('[data-month]').forEach(function (m) {
        m.hidden = !m.querySelector('[data-event]:not([hidden])');
      });
      list.hidden = shown === 0;
      var none = list.getAttribute('data-none');
      if (none) document.querySelectorAll(none).forEach(function (el) { el.hidden = shown > 0; });
    });
  }
  update();
  setInterval(update, 60000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) update(); });

  // The menu is a <details>, so it opens without this script. With it, the menu
  // also closes on Escape, after a click outside it, and when focus leaves.
  var menu = document.querySelector('.menu');
  if (!menu) return;
  var toggle = menu.querySelector('summary');
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.open) { menu.open = false; toggle.focus(); } });
  document.addEventListener('click', function (e) { if (menu.open && !menu.contains(e.target)) menu.open = false; });
  menu.addEventListener('focusout', function (e) { if (menu.open && e.relatedTarget && !menu.contains(e.relatedTarget)) menu.open = false; });
})();
