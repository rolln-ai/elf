// Hide dated notices once their event has ended (the Community Christmas Party, Dec 19, 2026).
document.querySelectorAll('[data-hide-after]').forEach(function (el) {
  var end = Date.parse(el.getAttribute('data-hide-after'));
  if (!isNaN(end) && Date.now() > end) el.hidden = true;
});
