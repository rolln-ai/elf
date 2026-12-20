// The concept's menu (concepts/gpt-alt/menu.js), and dated events that leave
// the page once they are over (Salida time). No tracking, no storage, and no
// network. Without this script the four header links show in a row, and every
// event still shows with its date.
(function () {
  'use strict';
  var format = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Denver', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  });
  // On the preview hosts only, ?date=2027-03-14 shows another day, for checking
  // events. On coloradofarmtotable.org the address never changes what counts as today.
  var PREVIEW = /(^|\.)elf\.rolln\.ai$|\.vercel\.app$|^localhost$|^127\.0\.0\.1$/i.test(location.hostname);
  function now() {
    var q = PREVIEW && /[?&]date=(\d{4}-\d{2}-\d{2})(?:T(\d{2}:\d{2}))?/.exec(location.search);
    if (q) return q[1] + 'T' + (q[2] || '12:00');
    var p = {};
    format.formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return p.year + '-' + p.month + '-' + p.day + 'T' + p.hour + ':' + p.minute;
  }
  // Stamps are Salida time, 2027-06-05T21:00, so they compare as text. An
  // event ([data-until]) leaves after its end; a list ([data-events]) goes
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

  // Below 58rem the four links fold behind the menu button, which closes on
  // Escape (focus goes back to the button), on a click outside the header,
  // and when a link is chosen.
  var toggle = document.getElementById('toggle');
  var links = document.getElementById('links');
  if (!toggle || !links) return;
  var mast = toggle.closest('header');
  var small = matchMedia('(max-width: 58rem)');
  function setMenu(open) {
    toggle.hidden = !small.matches;
    toggle.setAttribute('aria-expanded', String(open));
    links.hidden = small.matches && !open;
  }
  toggle.addEventListener('click', function () {
    setMenu(links.hidden);
    if (!links.hidden) links.querySelector('a').focus();
  });
  mast.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && small.matches && !links.hidden) { setMenu(false); toggle.focus(); }
  });
  document.addEventListener('click', function (e) { if (!mast.contains(e.target)) setMenu(false); });
  document.addEventListener('focusin', function (e) { if (small.matches && !links.hidden && !mast.contains(e.target)) setMenu(false); });
  small.addEventListener('change', function () { setMenu(false); });
  setMenu(false);
})();
