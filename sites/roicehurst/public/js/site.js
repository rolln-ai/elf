// Roice-Hurst Humane Society. The site works without this file. It does two small things:
// 1. Events that have passed are hidden, even if the site has not been rebuilt since.
// 2. The menu closes on Escape or a click outside it.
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

  var menu = document.querySelector('.menu');
  if (!menu) return;
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
  });
  document.addEventListener('click', function (e) {
    if (menu.open && !menu.contains(e.target)) menu.open = false;
  });
})();
