// The menu, and dated events that leave the page once they are over (Colorado
// Springs time). No tracking, no storage, and no network. Without this script
// the menu links show in a row, and every event still shows with its date.
(function () {
  'use strict';
  var format = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Denver', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  });
  // On the preview hosts only, ?date=2027-03-14 shows another day, for checking
  // events. On greccio.org the address can never change what counts as today.
  var PREVIEW = /(^|\.)elf\.rolln\.ai$|\.vercel\.app$|^localhost$|^127\.0\.0\.1$/i.test(location.hostname);
  function now() {
    var q = PREVIEW && /[?&]date=(\d{4}-\d{2}-\d{2})(?:T(\d{2}:\d{2}))?/.exec(location.search);
    if (q) return q[1] + 'T' + (q[2] || '12:00');
    var p = {};
    format.formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return p.year + '-' + p.month + '-' + p.day + 'T' + p.hour + ':' + p.minute;
  }
  // Stamps are Colorado Springs time, 2027-01-13T20:00, so they compare as text.
  // An event ([data-until]) leaves after its end; a list ([data-events]) goes
  // when none are left, and its data-none line takes its place.
  function update() {
    var stamp = now();
    document.querySelectorAll('[data-events]').forEach(function (list) {
      var shown = 0;
      list.querySelectorAll('[data-until]').forEach(function (ev) {
        ev.hidden = ev.getAttribute('data-until') < stamp;
        if (!ev.hidden) shown++;
      });
      list.hidden = shown === 0;
      var none = list.getAttribute('data-none');
      if (none) document.querySelectorAll(none).forEach(function (el) { el.hidden = shown > 0; });
    });
  }
  update();
  setInterval(update, 60000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) update(); });

  // The concept's menu: below 68rem the main links fold behind a button (CSS
  // shows it only when scripts run) that closes on Escape, on a click outside
  // it, and when focus leaves the header.
  var trigger = document.querySelector('button[aria-controls="navigation"]');
  if (!trigger) return;
  var navigation = document.getElementById('navigation');
  function setMenu(open) {
    trigger.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('open', open);
  }
  var narrow = matchMedia('(max-width: 68rem)');
  narrow.addEventListener('change', function () { setMenu(false); });
  trigger.addEventListener('click', function () { setMenu(!navigation.classList.contains('open')); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navigation.classList.contains('open')) { setMenu(false); trigger.focus(); }
  });
  document.addEventListener('click', function (e) { if (!trigger.contains(e.target) && !navigation.contains(e.target)) setMenu(false); });
  document.addEventListener('focusin', function (e) { if (!e.target.closest('header')) setMenu(false); });
})();
