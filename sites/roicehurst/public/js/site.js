// Roice-Hurst Humane Society. The site works without this file. It does three small things:
// 1. Events that have passed are hidden, even if the site has not been rebuilt since.
// 2. A link to a person on the staff page (/about/staff/#their-name) opens that person's bio.
// 3. The menu closes on Escape or a click outside it.
// Served from /js/ so the Content-Security-Policy can be script-src 'self'.
(function () {
  var d = new Date();
  var today = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  var items = document.querySelectorAll('[data-until]');
  var shown = 0;
  items.forEach(function (li) {
    if (li.getAttribute('data-until') < today) li.hidden = true; else shown++;
  });
  document.querySelectorAll('.month').forEach(function (m) {
    if (!m.querySelector('[data-until]:not([hidden])')) m.hidden = true;
  });
  var none = document.querySelector('.events-none');
  if (none && items.length && !shown) none.hidden = false;

  function openTarget() {
    var el = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    var bio = el && el.querySelector('details');
    if (bio) bio.open = true;
  }
  openTarget();
  window.addEventListener('hashchange', openTarget);

  var menu = document.querySelector('.menu');
  if (!menu) return;
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
  });
  document.addEventListener('click', function (e) {
    if (menu.open && !menu.contains(e.target)) menu.open = false;
  });
})();
