// Hide dated events after their day has passed.
(function () {
  var now = new Date();
  document.querySelectorAll('[data-hide-after]').forEach(function (el) {
    var end = new Date(el.getAttribute('data-hide-after') + 'T23:59:59');
    if (!isNaN(end) && now > end) {
      el.hidden = true;
    }
  });
})();
