// Concrete Couch. The site works without this file. It does two small things:
// 1. Events that have passed are hidden, even if the site has not been rebuilt
//    since, and the next dates move up to take their place.
// 2. The menu closes on Escape or a click outside it.
// Served from /js/ so the Content-Security-Policy can be script-src 'self'.
(function () {
  var d = new Date();
  var today = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  document.querySelectorAll('[data-until]').forEach(function (li) {
    if (li.getAttribute('data-until') < today) li.hidden = true;
  });
  // A list that shows only its next few dates: the first few that have not
  // passed are on screen, and the rest wait.
  document.querySelectorAll('.rows').forEach(function (ul) {
    var live = Array.prototype.filter.call(ul.children, function (li) { return !li.hidden; });
    var show = Number(ul.getAttribute('data-show')) || live.length;
    live.forEach(function (li, i) {
      li.classList.toggle('later', i >= show);
      li.classList.toggle('first', i === 0);
    });
  });
  // a week, or a whole list, with nothing left in it
  document.querySelectorAll('[data-group]').forEach(function (g) {
    if (!g.querySelector('[data-until]:not([hidden])')) g.hidden = true;
  });
  document.querySelectorAll('[data-none]').forEach(function (p) {
    var list = document.getElementById(p.getAttribute('data-none'));
    if (list && !list.querySelector('[data-until]:not([hidden])')) p.hidden = false;
  });

  var menu = document.querySelector('.menu');
  if (!menu) return;
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
  });
  document.addEventListener('click', function (e) {
    if (menu.open && !menu.contains(e.target)) menu.open = false;
  });
})();
