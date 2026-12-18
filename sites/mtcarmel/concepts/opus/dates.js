// Hide dated classes and events once their day has passed (Mountain time).
// For testing, add ?today=YYYY-MM-DD to the URL.
(function () {
  var param = new URLSearchParams(location.search).get('today');
  var today = /^\d{4}-\d{2}-\d{2}$/.test(param || '')
    ? param
    : new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Denver', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  document.querySelectorAll('[data-hide-after]').forEach(function (el) {
    if (today > el.getAttribute('data-hide-after')) el.hidden = true;
  });
  // If every dated event is past, say so and point to the calendar.
  document.querySelectorAll('[data-event-list]').forEach(function (list) {
    var left = list.querySelectorAll('li:not([hidden])').length;
    var empty = list.parentNode.querySelector('[data-event-empty]');
    if (empty) empty.hidden = left > 0;
  });
})();
