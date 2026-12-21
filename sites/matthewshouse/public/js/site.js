// The concept's menu (concepts/gpt/site.js), the program directory, and dated
// things that leave the page once they are over (Fort Collins time): events,
// and the end-of-year campaign's callouts. No tracking, no storage, and no
// network. Without this script the four header links show in a row, every
// disclosure still opens, and the build has already hidden what had ended.
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var format = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Denver', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  });
  // On the preview hosts only, ?date=2027-03-14 shows another day, for checking
  // events and the campaign. On thematthewshouse.org the address never changes what counts as today.
  var PREVIEW = /(^|\.)elf\.rolln\.ai$|\.vercel\.app$|^localhost$|^127\.0\.0\.1$/i.test(location.hostname);
  function now() {
    var q = PREVIEW && /[?&]date=(\d{4}-\d{2}-\d{2})(?:T(\d{2}:\d{2}))?/.exec(location.search);
    if (q) return q[1] + 'T' + (q[2] || '12:00');
    var p = {};
    format.formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return p.year + '-' + p.month + '-' + p.day + 'T' + p.hour + ':' + p.minute;
  }
  // Stamps are Fort Collins time, 2027-06-05T21:00, so they compare as text.
  // A dated thing ([data-until]) leaves after its end. A list ([data-events])
  // goes when none are left, and its data-none line takes its place.
  function update() {
    var stamp = now();
    document.querySelectorAll('[data-until]').forEach(function (el) {
      el.hidden = el.getAttribute('data-until') < stamp;
    });
    document.querySelectorAll('[data-events]').forEach(function (list) {
      var shown = list.querySelectorAll('[data-until]:not([hidden])').length;
      list.hidden = shown === 0;
      var none = list.getAttribute('data-none');
      if (none) document.querySelectorAll(none).forEach(function (el) { el.hidden = shown > 0; });
    });
  }
  update();
  setInterval(update, 60000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) update(); });

  // A single wide photo slot follows the open program on a wide screen; on
  // phones each photo sits in its own disclosure, and several may stay open.
  var wide = matchMedia('(min-width: 62rem)');
  function setDirectory() {
    document.querySelectorAll('.directory details').forEach(function (item) {
      if (wide.matches) item.setAttribute('name', 'program');
      else item.removeAttribute('name');
    });
  }
  wide.addEventListener('change', setDirectory);
  setDirectory();

  // Below 62rem the four links fold behind the menu button, which closes on
  // Escape (focus goes back to the button), on a click outside the header,
  // when focus leaves the header, and when a link is chosen.
  var menu = document.querySelector('.menu');
  var header = document.querySelector('.site-header');
  var navigation = document.getElementById('navigation');
  if (!menu || !header || !navigation) return;
  function setMenu(open) { menu.setAttribute('aria-expanded', String(open)); }
  menu.addEventListener('click', function () {
    var opening = menu.getAttribute('aria-expanded') !== 'true';
    setMenu(opening);
    if (opening) navigation.querySelector('a').focus({ preventScroll: true });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { setMenu(false); menu.focus(); }
  });
  document.addEventListener('click', function (e) {
    if (!header.contains(e.target) || e.target.closest('a')) setMenu(false);
  });
  header.addEventListener('focusout', function (e) {
    if (e.relatedTarget && !header.contains(e.relatedTarget)) setMenu(false);
  });
})();
