// Hide each dated event once its last day has passed (local time).
(function () {
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  document.querySelectorAll('[data-until]').forEach(function (el) {
    var p = el.getAttribute('data-until').split('-');
    var last = new Date(+p[0], +p[1] - 1, +p[2]);
    if (last < today) el.hidden = true;
  });
  var list = document.querySelector('.dates');
  if (list && !list.querySelector('li:not([hidden])')) {
    list.closest('.concerts-dates').querySelector('h3').hidden = true;
    list.hidden = true;
  }

  // Close the phone menu after a link is chosen, or with Escape.
  var menu = document.querySelector('.menu');
  if (menu) {
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) menu.open = false;
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.open) {
        menu.open = false;
        menu.querySelector('summary').focus();
      }
    });
  }
})();
