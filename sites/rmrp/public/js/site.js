// The phone menu, and events that leave the page once they are over (Fort
// Collins time). No tracking, no storage, and no network. Without this script
// the menu's links simply show, and every event still shows with its date.
(function () {
  'use strict';
  var format = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Denver', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  });

  // On the preview hosts only, ?date=2027-03-14 shows another day, for checking
  // events. On any other host (rmrp.org above all) the address can never change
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
  // A list with nothing left shows its own "none" line, or goes away.
  function update() {
    var stamp = now();
    document.querySelectorAll('[data-until]').forEach(function (el) { el.hidden = el.getAttribute('data-until') < stamp; });
    document.querySelectorAll('[data-from]').forEach(function (el) { el.hidden = el.getAttribute('data-from') > stamp; });
    document.querySelectorAll('[data-events]').forEach(function (list) {
      var left = list.querySelector('[data-event]:not([hidden])');
      var none = list.querySelector('[data-none]');
      if (none) none.hidden = !!left; else list.hidden = !left;
    });
  }
  update();
  setInterval(update, 60000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) update(); });

  var button = document.getElementById('menu'), nav = document.getElementById('nav');
  if (!button || !nav) return;
  button.hidden = false;
  nav.setAttribute('data-active', '');
  function set(open) { button.setAttribute('aria-expanded', String(open)); }
  function isOpen() { return button.getAttribute('aria-expanded') === 'true'; }
  button.addEventListener('click', function () { set(!isOpen()); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen()) { set(false); button.focus(); } });
  document.addEventListener('click', function (e) { if (isOpen() && !nav.contains(e.target) && !button.contains(e.target)) set(false); });
  nav.addEventListener('focusout', function (e) { if (isOpen() && e.relatedTarget && !nav.contains(e.relatedTarget) && e.relatedTarget !== button) set(false); });
})();
