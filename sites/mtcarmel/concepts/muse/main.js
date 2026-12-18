// Hide dated events once their day has passed.
(function () {
  var now = new Date();
  now.setHours(0, 0, 0, 0);
  var rows = document.querySelectorAll('[data-end]');
  var left = 0;
  rows.forEach(function (row) {
    var end = new Date(row.getAttribute('data-end') + 'T23:59:59');
    if (now > end) {
      row.hidden = true;
    } else {
      left += 1;
    }
  });
  if (rows.length && left === 0) {
    var section = document.getElementById('upcoming');
    if (section) section.hidden = true;
  }
})();
